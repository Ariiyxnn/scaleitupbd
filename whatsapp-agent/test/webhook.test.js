// Starts the real server and checks Meta's verification handshake and signature check.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';

const PORT = 39123;
const srv = spawn(process.execPath, ['src/server.js'], { env: { ...process.env, PORT: String(PORT), VERIFY_TOKEN: 'vt', APP_SECRET: 'sec', ADMIN_KEY: 'k' }, stdio: 'pipe' });
await new Promise((r) => srv.stdout.once('data', r));
after(() => srv.kill());
const base = `http://127.0.0.1:${PORT}`;

test('webhook verification echoes the challenge only with the right token', async () => {
  assert.equal(await (await fetch(`${base}/webhook?hub.mode=subscribe&hub.verify_token=vt&hub.challenge=123`)).text(), '123');
  assert.equal((await fetch(`${base}/webhook?hub.mode=subscribe&hub.verify_token=no&hub.challenge=1`)).status, 403);
});

test('POST without a valid Meta signature is rejected; with one it is accepted', async () => {
  const body = JSON.stringify({ entry: [] });
  assert.equal((await fetch(`${base}/webhook`, { method: 'POST', body })).status, 401);
  const sig = 'sha256=' + crypto.createHmac('sha256', 'sec').update(body).digest('hex');
  assert.equal((await fetch(`${base}/webhook`, { method: 'POST', body, headers: { 'x-hub-signature-256': sig } })).status, 200);
});

test('health is public, connect page needs the admin key', async () => {
  assert.equal((await (await fetch(`${base}/health`)).json()).ok, true);
  assert.equal((await fetch(`${base}/connect`)).status, 403);
  assert.match(await (await fetch(`${base}/connect?key=k`)).text(), /whatsapp_business_app_onboarding/);
});
