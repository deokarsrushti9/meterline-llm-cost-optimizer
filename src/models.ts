import type { Model, Tier } from './engine.ts';
const t = (n: Tier) => ({ chat: n, classification: n, summarisation: n, code: n, rag: n, agentic: n });
const batch = { batchMultiplier: 0.5, batchStacksWithCache: true };
// Prices: see PRICING_SOURCES.md. Tiers: see MODEL_TIERS.md.
export const MODELS: Model[] = [
  { id: 'gpt-6.3-astra', input: 8, output: 40, cacheWrite: 10, cacheRead: 0.4, ...batch, tiers: t(3) },
  { id: 'gpt-6.2-sol', input: 2, output: 10, cacheWrite: 2.5, cacheRead: 0.1, ...batch, tiers: t(2) },
  { id: 'gpt-6-luna', input: 0.1, output: 0.5, cacheWrite: 0.125, cacheRead: 0.01, ...batch, tiers: { ...t(1), classification: 2 } },
  { id: 'claude-opus-5-5', input: 4, output: 20, cacheWrite: 5, cacheRead: 0.2, ...batch, tiers: t(3) },
  { id: 'claude-sonnet-5-5', input: 2, output: 10, cacheWrite: 2.5, cacheRead: 0.1, ...batch, tiers: t(2) },
  { id: 'claude-haiku-5-5', input: 0.1, output: 0.5, cacheWrite: 0.125, cacheRead: 0.01, ...batch, tiers: { ...t(1), classification: 2 } },
];
