import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createApp, rateLimit } from '../server/app.js';
import { createNotifier, MAX_ATTEMPTS } from '../server/notifier.js';

function memoryStore() {
  const rows = [];
  return {
    rows,
    async save(lead) {
      if (rows.some((row) => row.fingerprint === lead.fingerprint)) return { created: false };
      rows.push({ ...lead, id: rows.length + 1, attempts: 0, sent: false });
      return { created: true };
    },
    pending: async (max) => rows.filter((row) => !row.sent && row.attempts < max),
    markSent: async (id) => {
      rows[id - 1].sent = true;
    },
    markFailed: async (id) => {
      rows[id - 1].attempts += 1;
    },
  };
}

const valid = { name: 'Ana Test', email: 'ANA@example.com', interest: 'Sand', plan: 'pair', message: 'Hi', consent: true, elapsedMs: 8000 };

async function serve(t, options = {}) {
  const store = options.store ?? memoryStore();
  const notifier = createNotifier({ store, send: options.send ?? (async () => {}) });
  const server = createApp({ store, notifier, limiter: options.limiter }).listen(0, '127.0.0.1');
  t.after(() => server.close());
  await new Promise((resolve) => server.once('listening', resolve));
  const post = (body, raw) =>
    fetch(`http://127.0.0.1:${server.address().port}/api/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: raw ?? JSON.stringify(body),
    });
  return { store, notifier, post };
}

test('stores a valid lead, normalises the email and notifies once', async (t) => {
  const sent = [];
  const { store, notifier, post } = await serve(t, { send: async (lead) => sent.push(lead.email) });
  assert.equal((await post(valid)).status, 201);
  await notifier.flush();
  assert.equal(store.rows[0].email, 'ana@example.com');
  assert.deepEqual(sent, ['ana@example.com']);
});

test('a repeated submission is stored once', async (t) => {
  const { store, post } = await serve(t);
  await post(valid);
  assert.equal((await post(valid)).status, 200);
  assert.equal(store.rows.length, 1);
});

test('rejects invalid input with field errors', async (t) => {
  const { store, post } = await serve(t);
  const response = await post({ ...valid, email: 'nope', consent: false, interest: { $ne: null } });
  assert.equal(response.status, 422);
  assert.deepEqual(Object.keys((await response.json()).errors).sort(), ['consent', 'email', 'interest']);
  assert.equal(store.rows.length, 0);
});

test('accepts only plans from the catalogue and keeps different plans apart', async (t) => {
  const { store, post } = await serve(t);
  assert.equal((await post({ ...valid, plan: 'free' })).status, 422);
  await post(valid);
  await post({ ...valid, plan: 'studio' });
  assert.deepEqual(store.rows.map((row) => row.plan), ['pair', 'studio']);
});

test('silently drops honeypot and instant submissions', async (t) => {
  const { store, post } = await serve(t);
  assert.equal((await post({ ...valid, website: 'spam' })).status, 202);
  assert.equal((await post({ ...valid, elapsedMs: 100 })).status, 202);
  assert.equal((await post({ ...valid, elapsedMs: undefined })).status, 202);
  assert.equal(store.rows.length, 0);
});

test('keeps the lead when email fails and sends it on a later flush', async (t) => {
  let down = true;
  const send = async () => {
    if (down) throw new Error('smtp down');
  };
  const { store, notifier, post } = await serve(t, { send });
  assert.equal((await post(valid)).status, 201);
  await notifier.flush();
  assert.equal(store.rows[0].sent, false);
  assert.ok(store.rows[0].attempts >= 1 && store.rows[0].attempts < MAX_ATTEMPTS);
  down = false;
  await notifier.flush();
  assert.equal(store.rows[0].sent, true);
});

test('reports a database failure instead of pretending success', async (t) => {
  const store = {
    ...memoryStore(),
    save: async () => {
      throw new Error('db down');
    },
  };
  const { post } = await serve(t, { store });
  assert.equal((await post(valid)).status, 500);
});

test('limits repeated requests and rejects bad or huge bodies', async (t) => {
  const { post } = await serve(t, { limiter: rateLimit({ max: 2 }) });
  assert.equal((await post(null, '{broken')).status, 400);
  assert.equal((await post({ ...valid, message: 'x'.repeat(20_000) })).status, 413);
  const blocked = await post(valid);
  assert.equal(blocked.status, 429);
  assert.ok(Number(blocked.headers.get('retry-after')) > 0);
});
