// Talk to the assistant in your terminal before connecting WhatsApp:
//   GEMINI_API_KEY=xxx npm run chat
// Uses the real AI; nothing is sent to WhatsApp, and sheet rows are printed instead of saved.
import readline from 'node:readline/promises';
process.env.BATCH_MS = '0';
const { createBrain } = await import('../src/brain.js');
const { think, fallback } = await import('../src/agent.js');
const brain = createBrain({
  think: async (h) => { const o = await think(h); console.log(`   (model ${o.model}, stage ${o.stage}${o.handoff.needed ? ', HANDOFF: ' + o.handoff.reason : ''})`); return o; },
  fallback, readAndType: () => {},
  sendText: async (_to, t) => console.log('\nScaleItUp: ' + t + '\n'),
  logToSheet: async (r) => console.log('   [sheet row] ' + JSON.stringify(r))
});
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
console.log('Type as a customer. Ctrl+C to quit.\n');
let n = 0;
for (;;) {
  const t = await rl.question('You: ');
  const r = await brain.incoming({ from: '8801700000000', profile: 'Test', text: t, messageId: 'cli' + n++ });
  if (r?.skipped) console.log(`   (assistant silent: ${r.skipped})`);
}
