// Talking to the outside world: WhatsApp Cloud API and the existing ScaleItUp leads Google Sheet.
const GRAPH = () => `https://graph.facebook.com/${process.env.GRAPH_VERSION || 'v25.0'}`;
const TOKEN = () => process.env.WHATSAPP_TOKEN;
const PHONE_ID = () => process.env.PHONE_NUMBER_ID;

async function graph(path, { method = 'POST', body, token = TOKEN() } = {}) {
  const r = await fetch(`${GRAPH()}/${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Graph ${path}: ${j.error?.message || r.status}`);
  return j;
}

export const wa = {
  sendText: (to, text) => graph(`${PHONE_ID()}/messages`, {
    body: { messaging_product: 'whatsapp', recipient_type: 'individual', to, type: 'text', text: { preview_url: true, body: text } }
  }),
  // Blue ticks + "typing..." while the AI thinks. Harmless if it fails.
  readAndType: (messageId) => graph(`${PHONE_ID()}/messages`, {
    body: { messaging_product: 'whatsapp', status: 'read', message_id: messageId, typing_indicator: { type: 'text' } }
  }).catch(() => {}),
  // Download a voice note or other media as base64.
  media: async (mediaId) => {
    const meta = await graph(mediaId, { method: 'GET' });
    const r = await fetch(meta.url, { headers: { Authorization: `Bearer ${TOKEN()}` } });
    if (!r.ok) throw new Error(`media download ${r.status}`);
    return { mime: (meta.mime_type || 'audio/ogg').split(';')[0], data: Buffer.from(await r.arrayBuffer()).toString('base64') };
  },
  graph
};

// Same Apps Script web app the website uses. type 'lead' rows land in the Leads tab and email the owner.
export async function logToSheet(row) {
  const url = process.env.SHEET_URL;
  if (!url) return false;
  try {
    await fetch(url, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ type: 'lead', utm: 'whatsapp-agent', referrer: 'WhatsApp', device: 'WhatsApp', ...row }),
      redirect: 'follow'
    });
    return true;
  } catch (e) {
    console.error('sheet log failed:', e.message);
    return false;
  }
}

// Voice notes are common in Bangladesh: turn them into text with Gemini before the agent reads them.
export async function transcribe({ mime, data }) {
  const key = process.env.GEMINI_API_KEY;
  const { models } = await import('./agent.js');
  const model = (await models(key))[0];
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    signal: AbortSignal.timeout(30000),
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [
        { text: 'Transcribe this WhatsApp voice note exactly, in the language spoken (Bangla in Bangla script). Output only the transcript.' },
        { inlineData: { mimeType: mime, data } }
      ] }]
    })
  });
  const j = await r.json();
  const t = j.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
  if (!t) throw new Error('no transcript');
  return t;
}
