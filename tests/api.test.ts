import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../api/intake.ts';
Object.assign(process.env, { ANTHROPIC_API_KEY: 'x', UPSTASH_REDIS_REST_URL: 'https://r.test', UPSTASH_REDIS_REST_TOKEN: 'x' });
const req = (text: string) => new Request('https://a.test', { method: 'POST', body: JSON.stringify({ text }) });
const fake = (count: number, input: unknown) => {
  let llm = 0;
  const f = (async (u: string) => {
    if (u.startsWith('https://r.test')) return Response.json({ result: count });
    llm++;
    return Response.json({ content: [{ type: 'tool_use', input }] });
  }) as typeof fetch;
  return { f, calls: () => llm };
};
test('long input never reaches the LLM', async () => {
  const x = fake(1, {});
  assert.equal((await handle(req('a'.repeat(2001)), x.f)).status, 400);
  assert.equal(x.calls(), 0);
});
test('over the limit never reaches the LLM', async () => {
  const x = fake(5000, {});
  assert.equal((await handle(req('hi'), x.f)).status, 429);
  assert.equal(x.calls(), 0);
});
test('invalid LLM output falls back', async () =>
  assert.equal((await handle(req('hi'), fake(1, { lines: 'no' }).f)).status, 502));
test('a spent daily budget blocks the LLM', async () => {
  let llm = 0;
  const f = (async (u: string) => {
    if (!u.startsWith('https://r.test')) llm++;
    return Response.json({ result: u.includes('spend') ? 4_002_000 : 1 });
  }) as typeof fetch;
  assert.equal((await handle(req('hi'), f)).status, 429);
  assert.equal(llm, 0);
});
