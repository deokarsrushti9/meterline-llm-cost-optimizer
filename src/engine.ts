export type Task = 'chat'|'classification'|'summarisation'|'code'|'rag'|'agentic';
export type Quality = 'frontier'|'good'|'cheapest';
export type Tier = 1|2|3; // 3 = frontier
export interface Model {
  id: string; input: number; output: number; // USD per 1M tokens
  cacheRead?: number; cacheWrite?: number;
  batchMultiplier?: number; batchStacksWithCache?: boolean;
  tiers: Record<Task, Tier>;
}
export interface Line {
  model: string; requests: number; inputTokens: number; outputTokens: number;
  task: Task; quality: Quality; repeatedShare: number; batchShare: number;
}
export const ASSUMPTIONS = { easyShare: 0.3, cacheHitRate: 0.9, committedDiscount: 0.2 };

function cost(l: Line, m: Model, cache: boolean, batch: boolean): number {
  const inTok = l.requests * l.inputTokens / 1e6;
  const out = l.requests * l.outputTokens / 1e6 * m.output;
  const plain = inTok * m.input + out;
  let cached = plain;
  if (cache && m.cacheRead !== undefined) {
    const h = ASSUMPTIONS.cacheHitRate;
    const prefix = h * m.cacheRead + (1 - h) * (m.cacheWrite ?? m.input);
    cached = Math.min(plain, inTok * ((1 - l.repeatedShare) * m.input + l.repeatedShare * prefix) + out);
  }
  if (!batch || m.batchMultiplier === undefined) return cached;
  const batched = m.batchStacksWithCache ? cached * m.batchMultiplier : Math.min(cached, plain * m.batchMultiplier);
  return cached * (1 - l.batchShare) + batched * l.batchShare;
}

/** Order: model choice, then caching, then batch, then committed discount.
 *  Each saving is measured on what the previous step left, so nothing counts twice. */
export function analyse(l: Line, models: Model[]) {
  const current = models.find(m => m.id === l.model);
  if (!current) throw new Error(`Unknown model: ${l.model}`);
  const need: Tier = l.quality === 'cheapest' ? 1 : l.quality === 'good' ? 2 : 3;
  // "must stay frontier" may only route easy requests down one tier
  const floor = l.quality === 'frontier' ? 2 : need;
  const best = models.filter(m => m.tiers[l.task] >= floor)
    .sort((a, b) => cost(l, a, true, true) - cost(l, b, true, true))[0] ?? current;
  const share = l.quality === 'frontier' ? ASSUMPTIONS.easyShare : 1;
  const mix = (cache: boolean, batch: boolean, s: number) =>
    cost(l, best, cache, batch) * s + cost(l, current, cache, batch) * (1 - s);
  const before = cost(l, current, false, false);
  const s = mix(true, true, share) < cost(l, current, true, true) ? share : 0;
  const model = mix(false, false, s);
  const cached = mix(true, false, s);
  const batched = mix(true, true, s);
  const routed = l.quality === 'frontier';
  return {
    current: before,
    recommended: s ? best.id : current.id,
    savings: {
      downgrade: routed ? 0 : before - model,
      routing: routed ? before - model : 0,
      caching: model - cached,
      batch: cached - batched,
    },
    optimised: batched,
    withCommitted: batched * (1 - ASSUMPTIONS.committedDiscount),
  };
}

/** Cheapest three models that meet the line's quality requirement. */
export function topThree(l: Line, models: Model[]) {
  const need: Tier = l.quality === 'cheapest' ? 1 : l.quality === 'good' ? 2 : 3;
  return models.filter(m => m.tiers[l.task] >= need)
    .map(m => ({ model: m, monthly: cost(l, m, true, true) }))
    .sort((a, b) => a.monthly - b.monthly).slice(0, 3);
}
