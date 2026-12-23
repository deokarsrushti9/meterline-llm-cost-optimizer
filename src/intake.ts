import type { Line } from './engine.ts';
const TASKS = ['chat','classification','summarisation','code','rag','agentic'];
const QUALITY = ['frontier','good','cheapest'];
export type Parsed = { ok: true; lines: (Line & { inferred: string[] })[] } | { ok: false; error: string };

/** Validates raw LLM JSON. Any failure means: show the manual form. */
export function parseIntake(raw: string, knownModels: string[]): Parsed {
  const fail = (error: string): Parsed => ({ ok: false, error });
  let data: unknown;
  try { data = JSON.parse(raw); } catch { return fail('Not valid JSON'); }
  const lines = (data as { lines?: unknown } | null)?.lines;
  if (!Array.isArray(lines) || lines.length === 0 || lines.length > 20) return fail('Expected 1-20 lines');
  for (const l of lines) {
    const count = (v: unknown) => typeof v === 'number' && Number.isFinite(v) && v >= 0;
    const share = (v: unknown) => count(v) && (v as number) <= 1;
    if (!l || !knownModels.includes(l.model) || !TASKS.includes(l.task) || !QUALITY.includes(l.quality)
      || ![l.requests, l.inputTokens, l.outputTokens].every(count)
      || ![l.repeatedShare, l.batchShare].every(share)
      || !Array.isArray(l.inferred)) return fail('A line failed schema validation');
  }
  return { ok: true, lines };
}
