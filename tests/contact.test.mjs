// Run with node --import tsx --test tests/contact.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';

Object.assign(process.env, {
  NODE_ENV: 'test', DATABASE_URL: 'postgres://localhost:1/unused',
  ADMIN_EMAIL: 'team@example.invalid', EMAIL_FROM: 'sender@example.invalid',
  NEXTAUTH_URL: 'http://localhost', NEXT_PUBLIC_APP_URL: 'http://localhost',
});
for (const key of ['ADMIN_PASSWORD','ADMIN_NAME','GITHUB_ID','GITHUB_SECRET','NEXTAUTH_SECRET',
  'S3_ENDPOINT','S3_ACCESS_KEY_ID','S3_SECRET_ACCESS_KEY','S3_BUCKET','RESEND_API_KEY']) {
  process.env[key] = 'test';
}
globalThis.prismaGlobal = {
  admin: { findFirst: async () => null },
  email_history: { create: async ({ data }) => data },
};
const { POST } = await import('../app/api/contact/route.ts');
const { env } = await import('../src/lib/env.ts');
const id = crypto.randomUUID();
const lead = { name: 'Example', email: 'office@example.invalid', service: 'Medical Coding', message: '<example>' };
function submit(body = lead) {
  return POST(new Request('http://localhost/api/contact', {
    method: 'POST', headers: { 'Idempotency-Key': id }, body: JSON.stringify(body),
  }));
}

for (const [scenario, expected, count] of [
  ['invalid', 400, 0], ['unconfigured', 503, 0], ['rejected', 503, 1],
  ['accepted', 201, 2], ['receipt failure', 201, 2], ['history failure after receipt', 201, 2],
]) {
  test(scenario, async t => {
    const calls = [];
    t.mock.method(globalThis, 'fetch', async (_, options) => {
      calls.push({ key: options.headers['Idempotency-Key'], ...JSON.parse(options.body) });
      const fail = scenario === 'rejected' || (scenario === 'receipt failure' && calls.length === 2);
      return new Response('', { status: fail ? 503 : 200 });
    });
    if (scenario === 'unconfigured') {
      env.RESEND_API_KEY = undefined;
      t.after(() => { env.RESEND_API_KEY = 'test'; });
    }
    if (scenario === 'history failure after receipt') {
      t.mock.method(globalThis.prismaGlobal.email_history, 'create', async ({ data }) => {
        if (calls.length === 2) throw new Error('history unavailable');
        return data;
      });
    }
    const response = await submit(scenario === 'invalid' ? {} : lead);
    assert.equal(response.status, expected);
    assert.equal(calls.length, count);
    if (count) {
      assert.deepEqual(calls[0].to, [env.ADMIN_EMAIL]);
      assert.match(calls[0].html, /Medical Coding/);
      assert.match(calls[0].html, /&lt;example&gt;/);
      assert.equal(calls[0].key, 'inquiry/' + id);
    }
    if (count === 2) {
      assert.deepEqual(calls[1].to, [lead.email]);
      assert.equal(calls[1].key, 'receipt/' + id);
    }
  });
}
