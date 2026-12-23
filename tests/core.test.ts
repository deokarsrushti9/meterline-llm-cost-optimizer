import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyse, topThree, type Line, type Model } from '../src/engine.ts';
import { parseIntake } from '../src/intake.ts';

// Fixture prices, NOT real provider prices
const all = (t: 1|3) => ({ chat: t, classification: t, summarisation: t, code: t, rag: t, agentic: t });
const big: Model = { id: 'big', input: 10, output: 30, cacheRead: 1, batchMultiplier: 0.5, batchStacksWithCache: true, tiers: all(3) };
const small: Model = { ...big, id: 'small', input: 1, output: 3, cacheRead: 0.1, tiers: all(1) };
const line: Line = { model: 'big', requests: 1e6, inputTokens: 1000, outputTokens: 100, task: 'chat', quality: 'cheapest', repeatedShare: 0, batchShare: 0 };
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6, `${a} != ${b}`);

test('current cost', () => near(analyse(line, [big]).current, 13000));
test('downgrade', () => near(analyse(line, [big, small]).savings.downgrade, 11700));
test('caching', () => near(analyse({ ...line, repeatedShare: 1 }, [big]).savings.caching, 10000 - 1900));
test('batch', () => near(analyse({ ...line, batchShare: 0.5 }, [big]).savings.batch, 3250));
test('levers are not double-counted', () => {
  const r = analyse({ ...line, repeatedShare: 0.8, batchShare: 0.5 }, [big, small]);
  const sum = Object.values(r.savings).reduce((a, b) => a + b, 0);
  near(r.current - sum, r.optimised);
  assert.ok(sum < r.current);
});
test('frontier never fully downgrades', () => {
  const r = analyse({ ...line, quality: 'frontier' }, [big, small]);
  assert.equal(r.savings.downgrade, 0);
  assert.equal(r.savings.routing, 0); // small is below the routing floor
});
test('rejects non-JSON', () => assert.equal(parseIntake('oops', ['big']).ok, false));
test('rejects out-of-range share', () =>
  assert.equal(parseIntake(JSON.stringify({ lines: [{ ...line, batchShare: 2, inferred: [] }] }), ['big']).ok, false));
test('accepts valid output', () =>
  assert.equal(parseIntake(JSON.stringify({ lines: [{ ...line, inferred: ['requests'] }] }), ['big']).ok, true));
test('top three only lists eligible models, cheapest first', () => {
  const r = topThree({ ...line, quality: 'frontier' }, [big, small]);
  assert.deepEqual(r.map(x => x.model.id), ['big']);
});
