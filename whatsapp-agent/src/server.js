// ScaleItUp WhatsApp assistant: Meta webhook -> Gemini -> reply, leads to Google Sheet.
// No dependencies: Node 20+ only.
import http from 'node:http';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { think, fallback } from './agent.js';
import { wa, logToSheet, transcribe } from './services.js';
import { createBrain } from './brain.js';

const env = process.env;
const here = dirname(fileURLToPath(import.meta.url));
const ADMINS = (env.ADMIN_NUMBERS || '').split(',').map(s => s.replace(/\D/g, '')).filter(Boolean);

const brain = createBrain({ think, fallback, sendText: wa.sendText, readAndType: wa.readAndType, logToSheet });

function validSignature(raw, header) {
  if (!env.APP_SECRET) return true; // allowed only for local testing; README says to set it
  if (!header) return false;
  const want = 'sha256=' + crypto.createHmac('sha256', env.APP_SECRET).update(raw).digest('hex');
  return want.length === header.length && crypto.timingSafeEqual(Buffer.from(want), Buffer.from(header));
}

async function textOf(msg) {
  switch (msg.type) {
    case 'text': return msg.text?.body || '';
    case 'button': return msg.button?.text || '';
    case 'interactive': return msg.interactive?.button_reply?.title || msg.interactive?.list_reply?.title || '';
    case 'audio':
      try { return '[voice note] ' + await transcribe(await wa.media(msg.audio.id)); }
      catch (e) { console.error('voice note:', e.message); return '[The customer sent a voice note that could not be heard. Politely ask them to type it.]'; }
    case 'image': return '[The customer sent a photo' + (msg.image?.caption ? ` with caption: ${msg.image.caption}` : '') + ']';
    case 'document': return '[The customer sent a document' + (msg.document?.filename ? `: ${msg.document.filename}` : '') + ']';
    case 'location': return `[The customer shared a location: ${msg.location?.name || ''} ${msg.location?.address || ''}]`;
    case 'sticker': case 'reaction': return '';
    default: return `[The customer sent a ${msg.type} message]`;
  }
}

async function handle(payload) {
  for (const entry of payload.entry || []) {
    for (const change of entry.changes || []) {
      const v = change.value || {};
      // Owner answered from the phone app (coexistence): pause the assistant for that chat.
      if (change.field === 'smb_message_echoes') {
        for (const e of v.message_echoes || []) brain.ownerMessage({ to: e.to, text: e.text?.body || '' });
        continue;
      }
      if (change.field !== 'messages') continue;
      if (env.PHONE_NUMBER_ID && v.metadata?.phone_number_id && v.metadata.phone_number_id !== env.PHONE_NUMBER_ID) continue;
      const names = Object.fromEntries((v.contacts || []).map(c => [c.wa_id, c.profile?.name || '']));
      for (const msg of v.messages || []) {
        if (msg.from && ADMINS.includes(msg.from)) {
          if (brain.remember(msg.id)) await wa.sendText(msg.from, brain.admin(msg.text?.body || '')).catch(e => console.error(e.message));
          continue;
        }
        const text = await textOf(msg);
        if (!text) continue;
        brain.incoming({ from: msg.from, profile: names[msg.from], text, messageId: msg.id })
          .then?.(r => r?.error && console.error('reply failed:', r.error));
      }
    }
  }
}

function send(res, code, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type, 'X-Robots-Tag': 'noindex' });
  res.end(body);
}
const isAdmin = (url) => env.ADMIN_KEY && url.searchParams.get('key') === env.ADMIN_KEY;

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  try {
    // Meta checks the webhook once with a GET.
    if (req.method === 'GET' && url.pathname === '/webhook') {
      if (url.searchParams.get('hub.mode') === 'subscribe' && url.searchParams.get('hub.verify_token') === env.VERIFY_TOKEN)
        return send(res, 200, url.searchParams.get('hub.challenge') || '');
      return send(res, 403, 'forbidden');
    }
    if (req.method === 'POST' && url.pathname === '/webhook') {
      const chunks = []; for await (const c of req) chunks.push(c);
      const raw = Buffer.concat(chunks);
      if (!validSignature(raw, req.headers['x-hub-signature-256'])) return send(res, 401, 'bad signature');
      send(res, 200, 'ok'); // answer Meta fast, work after
      let payload; try { payload = JSON.parse(raw.toString('utf8')); } catch { return; }
      handle(payload).catch(e => console.error('handle:', e));
      return;
    }
    if (url.pathname === '/' || url.pathname === '/health')
      return send(res, 200, JSON.stringify({ ok: true, bot: env.BOT_ENABLED !== 'false', ...brain.stats() }), 'application/json');

    // One-time page to link the WhatsApp Business app number (coexistence). Needs ?key=ADMIN_KEY.
    if (req.method === 'GET' && url.pathname === '/connect') {
      if (!isAdmin(url)) return send(res, 403, 'forbidden');
      const html = readFileSync(join(here, '..', 'public', 'connect.html'), 'utf8')
        .replaceAll('{{APP_ID}}', env.META_APP_ID || '').replaceAll('{{CONFIG_ID}}', env.META_CONFIG_ID || '')
        .replaceAll('{{KEY}}', env.ADMIN_KEY).replaceAll('{{GRAPH_VERSION}}', env.GRAPH_VERSION || 'v27.0');
      return send(res, 200, html, 'text/html; charset=utf-8');
    }
    if (req.method === 'POST' && url.pathname === '/connect/complete') {
      if (!isAdmin(url)) return send(res, 403, 'forbidden');
      const chunks = []; for await (const c of req) chunks.push(c);
      const { code, waba_id, phone_number_id } = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
      const steps = [];
      const v = env.GRAPH_VERSION || 'v27.0';
      const tok = await fetch(`https://graph.facebook.com/${v}/oauth/access_token?client_id=${env.META_APP_ID}&client_secret=${env.APP_SECRET}&code=${encodeURIComponent(code)}`).then(r => r.json());
      if (!tok.access_token) return send(res, 400, JSON.stringify({ error: tok.error?.message || 'token exchange failed' }), 'application/json');
      steps.push('token ok');
      const call = (path, body) => wa.graph(path, { body, token: tok.access_token }).then(r => { steps.push(`${path}: ok`); return r; }, e => steps.push(`${path}: ${e.message}`));
      if (waba_id) await call(`${waba_id}/subscribed_apps`);
      if (phone_number_id) {
        await call(`${phone_number_id}/smb_app_data`, { messaging_product: 'whatsapp', sync_type: 'smb_app_state_sync' });
        await call(`${phone_number_id}/smb_app_data`, { messaging_product: 'whatsapp', sync_type: 'history' });
      }
      // The token is shown once so the owner can store it as WHATSAPP_TOKEN in Render. Never logged.
      return send(res, 200, JSON.stringify({ steps, waba_id, phone_number_id, business_token: tok.access_token }), 'application/json');
    }
    send(res, 404, 'not found');
  } catch (e) {
    console.error(e);
    if (!res.headersSent) send(res, 500, 'error');
  }
});

const port = Number(env.PORT || 3000);
server.listen(port, () => console.log(`WhatsApp assistant listening on :${port}`));
