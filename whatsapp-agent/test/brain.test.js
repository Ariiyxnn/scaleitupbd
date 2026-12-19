// Offline tests of the conversation rules, with fake AI / WhatsApp / sheet.
import { test } from 'node:test';
import assert from 'node:assert/strict';
process.env.BATCH_MS = '20';
const { createBrain } = await import('../src/brain.js');
const { systemPrompt, fallback } = await import('../src/agent.js');

const blankLead = { name: '', business: '', business_type: '', need: '', link: '', preferred_time: '' };
function setup(answers) {
  const sent = [], sheet = [], seenHistories = [];
  let i = 0;
  const brain = createBrain({
    think: async (h) => { seenHistories.push(h); const a = answers[Math.min(i++, answers.length - 1)]; if (a instanceof Error) throw a; return a; },
    fallback, sendText: async (to, t) => sent.push({ to, t }), readAndType: () => {}, logToSheet: async (r) => sheet.push(r)
  });
  return { brain, sent, sheet, seenHistories };
}
const ans = (o) => ({ reply: 'ok', language: 'en', stage: 'chatting', lead: blankLead, handoff: { needed: false, reason: '' }, ...o });

test('replies once to a burst of messages, merged into one turn', async () => {
  const { brain, sent, seenHistories } = setup([ans({ reply: 'Hi! How can we help?' })]);
  const a = brain.incoming({ from: '8801700000001', text: 'hi', messageId: 'm1' });
  const b = brain.incoming({ from: '8801700000001', text: 'price koto?', messageId: 'm2' });
  await Promise.all([a, b]);
  assert.equal(sent.length, 1);
  assert.equal(seenHistories[0].length, 1);
  assert.equal(seenHistories[0][0].text, 'hi\nprice koto?');
});

test('ignores duplicate webhook deliveries', async () => {
  const { brain, sent } = setup([ans({})]);
  await brain.incoming({ from: '1', text: 'hello', messageId: 'dup' });
  const r = await brain.incoming({ from: '1', text: 'hello', messageId: 'dup' });
  assert.equal(r.skipped, 'duplicate');
  assert.equal(sent.length, 1);
});

test('logs a qualified lead once, then a demo request once', async () => {
  const { brain, sheet } = setup([
    ans({ stage: 'qualified', lead: { ...blankLead, name: 'Rafi', business: 'Rafi Cafe', business_type: 'restaurant', need: 'too many order messages' } }),
    ans({ stage: 'qualified' }),
    ans({ stage: 'demo_requested', lead: { ...blankLead, preferred_time: 'tomorrow 4pm' } }),
    ans({ stage: 'demo_requested' })
  ]);
  for (const [n, t] of [[1, 'a'], [2, 'b'], [3, 'c'], [4, 'd']]) await brain.incoming({ from: '8801711111111', profile: 'Rafi', text: t, messageId: 'q' + n });
  assert.equal(sheet.length, 2);
  assert.match(sheet[0].service, /WhatsApp lead/);
  assert.equal(sheet[0].contact, '+8801711111111');
  assert.match(sheet[1].service, /DEMO CALL.*tomorrow 4pm/);
  assert.match(sheet[1].business, /Rafi Cafe \(restaurant\)/);
});

test('handoff pauses the assistant and alerts the sheet', async () => {
  const { brain, sent, sheet } = setup([ans({ reply: 'A team member will reply here soon.', handoff: { needed: true, reason: 'angry customer' } })]);
  await brain.incoming({ from: '2', text: 'this is a scam!!', messageId: 'h1' });
  const r = await brain.incoming({ from: '2', text: 'hello??', messageId: 'h2' });
  assert.equal(sent.length, 1);
  assert.match(sheet[0].service, /HUMAN NEEDED.*angry customer/);
  assert.equal(r.skipped, 'paused (human handling)');
});

test('owner replying from the phone pauses the assistant; admin can turn it back on', async () => {
  const { brain, sent } = setup([ans({})]);
  brain.ownerMessage({ to: '8801722222222', text: 'Hi, Faisal here' });
  const r = await brain.incoming({ from: '8801722222222', text: 'ok thanks', messageId: 'o1' });
  assert.equal(r.skipped, 'paused (human handling)');
  assert.match(brain.admin('bot on 8801722222222'), /back on/);
  await brain.incoming({ from: '8801722222222', text: 'one more question', messageId: 'o2' });
  assert.equal(sent.length, 1);
  assert.match(brain.admin('bot status'), /Chats in memory: 1/);
});

test('AI failure sends a safe fallback in Bangla and hands off', async () => {
  const { brain, sent, sheet } = setup([new Error('quota')]);
  await brain.incoming({ from: '3', text: 'দাম কত?', messageId: 'f1' });
  assert.match(sent[0].t, /টিমের/);
  assert.match(sheet[0].service, /AI unavailable/);
});

test('system prompt carries the knowledge and the no-price rule', () => {
  const p = systemPrompt(new Date('2026-12-19T08:00:00Z'));
  assert.match(p, /Narayanganj/);
  assert.match(p, /Do NOT quote any taka/);
  assert.match(p, /\+880 1863-615267/);
});

test('test mode: ONLY_NUMBERS limits who gets replies', async () => {
  process.env.ONLY_NUMBERS = '8801601227435';
  try {
    const { brain, sent } = setup([ans({ reply: 'Hi!' })]);
    const r = await brain.incoming({ from: '8801711111111', text: 'hi', messageId: 'tm1' });
    assert.equal(r.skipped, 'test mode');
    await brain.incoming({ from: '+880 1601-227435', text: 'hi', messageId: 'tm2' });
    assert.equal(sent.length, 1);
  } finally { delete process.env.ONLY_NUMBERS; }
});
