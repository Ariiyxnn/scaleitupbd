// Conversation rules: memory per customer, batching quick messages, pausing when a human takes over,
// and logging leads / handoffs to the sheet. No HTTP here, so it can be tested with fakes.

const HISTORY_MAX = 24;          // messages kept per customer (memory only; resets on restart)
const BATCH_MS = Number(process.env.BATCH_MS ?? 4000); // wait for a customer's burst of messages
const PAUSE_H = () => Number(process.env.PAUSE_HOURS || 12);

export function createBrain(deps) {
  const chats = new Map(); // wa_id -> state
  const seen = new Set();  // message ids already handled (Meta retries webhooks)

  const chat = (id) => {
    if (!chats.has(id)) chats.set(id, { history: [], lead: {}, logged: new Set(), pausedUntil: 0, pending: [], waiters: [], timer: null, profile: '' });
    return chats.get(id);
  };
  const paused = (c) => Date.now() < c.pausedUntil;

  function remember(id) {
    if (seen.has(id)) return false;
    seen.add(id);
    if (seen.size > 5000) seen.delete(seen.values().next().value);
    return true;
  }

  // A customer message arrived (text already extracted / transcribed).
  function incoming({ from, profile, text, messageId }) {
    if (messageId && !remember(messageId)) return { skipped: 'duplicate' };
    const c = chat(from);
    if (profile) c.profile = profile;
    c.history.push({ role: 'user', text });
    trim(c);
    if (process.env.BOT_ENABLED === 'false') return { skipped: 'bot disabled' };
    // Test mode: while ONLY_NUMBERS is set, the assistant answers only those numbers.
    const only = (process.env.ONLY_NUMBERS || '').split(',').map(n => n.replace(/\D/g, '')).filter(Boolean);
    if (only.length && !only.includes(String(from).replace(/\D/g, ''))) return { skipped: 'test mode' };
    if (paused(c)) return { skipped: 'paused (human handling)' };
    c.pending.push(messageId);
    clearTimeout(c.timer);
    return new Promise((resolve) => {
      c.waiters.push(resolve); // every message in the burst gets the same single answer
      c.timer = setTimeout(() => {
        const waiters = c.waiters.splice(0);
        respond(from).then((r) => waiters.forEach(w => w(r)), (e) => waiters.forEach(w => w({ error: e.message })));
      }, BATCH_MS);
    });
  }

  async function respond(from) {
    const c = chat(from);
    const lastId = c.pending.at(-1);
    c.pending = [];
    if (lastId) deps.readAndType?.(lastId);
    // Gemini wants alternating turns: merge consecutive user messages.
    const merged = [];
    for (const m of c.history) {
      const prev = merged.at(-1);
      if (prev && prev.role === m.role) prev.text += '\n' + m.text; else merged.push({ ...m });
    }
    while (merged.length && merged[0].role !== 'user') merged.shift();

    let out;
    try { out = await deps.think(merged); }
    catch (e) { console.error('AI failed:', e.message); out = deps.fallback(merged.at(-1)?.text); }

    await deps.sendText(from, out.reply);
    c.history.push({ role: 'model', text: out.reply });
    trim(c);

    // Merge what we learned about the lead.
    for (const [k, v] of Object.entries(out.lead || {})) if (v && String(v).trim()) c.lead[k] = String(v).trim();
    if (!c.lead.name && c.profile) c.lead.whatsapp_name = c.profile;

    const row = () => ({
      name: c.lead.name || c.profile || '',
      business: [c.lead.business, c.lead.business_type && `(${c.lead.business_type})`].filter(Boolean).join(' '),
      contact: '+' + from,
      link: c.lead.link || '',
    });

    if (out.handoff?.needed) {
      c.pausedUntil = Date.now() + PAUSE_H() * 3600e3;
      await deps.logToSheet({ ...row(), service: `HUMAN NEEDED (WhatsApp): ${out.handoff.reason || 'see chat'} | last msg: ${merged.at(-1)?.text?.slice(0, 150) || ''}` });
    } else if (out.stage === 'demo_requested' && !c.logged.has('demo')) {
      c.logged.add('demo'); c.logged.add('qualified');
      await deps.logToSheet({ ...row(), service: `WhatsApp: DEMO CALL requested | need: ${c.lead.need || '-'} | time: ${c.lead.preferred_time || '-'}` });
    } else if (out.stage === 'qualified' && !c.logged.has('qualified')) {
      c.logged.add('qualified');
      await deps.logToSheet({ ...row(), service: `WhatsApp lead | need: ${c.lead.need || '-'}` });
    }
    return out;
  }

  // The owner replied from the WhatsApp Business app on the phone: step back for this chat.
  function ownerMessage({ to, text = '' }) {
    const c = chat(to);
    c.pausedUntil = Date.now() + PAUSE_H() * 3600e3;
    if (text) { c.history.push({ role: 'model', text: `[team member] ${text}` }); trim(c); }
    return 'paused';
  }

  // Commands the team sends to the business number from a personal number listed in ADMIN_NUMBERS:
  //   "bot on 8801XXXXXXXXX"  -> assistant answers that customer again
  //   "bot off 8801XXXXXXXXX" -> assistant stays quiet for that customer
  //   "bot status"            -> counts
  function admin(text) {
    const m = text.trim().toLowerCase().match(/^bot\s+(on|off|status)\s*\+?(\d{8,15})?/);
    if (!m) return 'Commands: "bot on 8801XXXXXXXXX", "bot off 8801XXXXXXXXX", "bot status"';
    if (m[1] === 'status') { const s = stats(); return `Chats in memory: ${s.chats}. Paused for a human: ${s.paused}.`; }
    if (!m[2]) return `Add the customer's number, e.g. "bot ${m[1]} 8801712345678"`;
    const c = chat(m[2]);
    c.pausedUntil = m[1] === 'on' ? 0 : Date.now() + 3650 * 24 * 3600e3;
    return m[1] === 'on' ? `Assistant is back on for +${m[2]}.` : `Assistant is off for +${m[2]} until you turn it on.`;
  }

  function trim(c) { if (c.history.length > HISTORY_MAX) c.history.splice(0, c.history.length - HISTORY_MAX); }

  function stats() {
    let p = 0; for (const c of chats.values()) if (paused(c)) p++;
    return { chats: chats.size, paused: p };
  }

  return { incoming, ownerMessage, admin, remember, stats, _chats: chats };
}
