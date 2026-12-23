import { useEffect, useState } from 'react';
import { analyse, topThree, ASSUMPTIONS, type Line } from './engine.ts';
import { MODELS } from './models.ts';
import Intake from './Intake.tsx';

const blank: Line = { model: 'claude-opus-5-5', requests: 40000, inputTokens: 2000, outputTokens: 300, task: 'chat', quality: 'good', repeatedShare: 0.5, batchShare: 0 };
const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const NUMBERS = [['requests', 'Requests per month'], ['inputTokens', 'Input tokens per request'], ['outputTokens', 'Output tokens per request'], ['repeatedShare', 'Repeated prefix (0 to 1)'], ['batchShare', 'Can wait 24h (0 to 1)']] as const;
const CHOICES = {
  model: MODELS.map(m => m.id),
  task: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'],
  quality: ['frontier', 'good', 'cheapest'],
};

function load(): Line[] {
  try {
    const v = JSON.parse(localStorage.getItem('lines') ?? '');
    if (Array.isArray(v) && v.every(l => CHOICES.model.includes(l?.model))) return v;
  } catch { /* first visit or bad data */ }
  return [blank];
}

export default function App() {
  const [lines, setLines] = useState(load);
  useEffect(() => { try { localStorage.setItem('lines', JSON.stringify(lines)); } catch { /* storage blocked */ } }, [lines]);
  const set = (i: number, key: string, value: string | number) =>
    setLines(lines.map((l, j) => j === i ? { ...l, [key]: value } : l));
  const results = lines.map(l => analyse(l, MODELS));
  const spend = results.reduce((a, r) => a + r.current, 0);
  const optimised = results.reduce((a, r) => a + r.optimised, 0);
  const saved = spend - optimised;
  const levers = (['downgrade', 'routing', 'caching', 'batch'] as const)
    .map(k => [k, results.reduce((a, r) => a + r.savings[k], 0)] as const);

  return (
    <main>
      <h1>What is your LLM bill hiding?</h1>
      <p>OpenAI and Anthropic models only for now.</p>
      <Intake onAccept={setLines} />
      {lines.map((l, i) => (
        <fieldset key={i}>
          <legend>Workload {i + 1}</legend>
          {(['model', 'task', 'quality'] as const).map(k => (
            <label key={k}>{k}
              <select value={l[k]} onChange={e => set(i, k, e.target.value)}>
                {CHOICES[k].map(o => <option key={o}>{o}</option>)}
              </select>
            </label>
          ))}
          {NUMBERS.map(([k, name]) => (
            <label key={k}>{name}
              <input type="number" min={0} step="any" value={l[k]}
                max={k.endsWith('Share') ? 1 : k === 'inputTokens' ? 100000 : undefined}
                onChange={e => {
                  const max = k.endsWith('Share') ? 1 : k === 'inputTokens' ? 100000 : 1e12;
                  set(i, k, Math.min(max, Math.max(0, Number(e.target.value))));
                }} />
            </label>
          ))}
          {lines.length > 1 && <button onClick={() => setLines(lines.filter((_, j) => j !== i))}>Remove</button>}
        </fieldset>
      ))}
      <button onClick={() => setLines([...lines, blank])}>Add workload</button>

      <section aria-live="polite">
        <h2>Today {usd(spend)}/mo → optimised {usd(optimised)}/mo</h2>
        <h2>{usd(saved * 12)} saved per year</h2>
        {saved < 50 && <p>Your setup is already close to efficient. There is little to gain.</p>}
        {saved > 1000 && <p><strong>Meterline could take a further assumed {ASSUMPTIONS.committedDiscount * 100}% off list price.</strong></p>}
        {levers.map(([k, v]) => (
          <label key={k}>{k}: {usd(v)}<meter min={0} max={spend || 1} value={Math.max(0, v)} /></label>
        ))}
        {lines.map((l, i) => (
          <article key={i}>
            <h3>Workload {i + 1}: {l.model} → {results[i].recommended}</h3>
            <p>{l.quality === 'frontier'
              ? `Frontier required, so at most ${ASSUMPTIONS.easyShare * 100}% of easy requests are routed elsewhere.`
              : 'Cheapest listed model that meets your quality level, then caching and batch.'}</p>
            <h4>Top eligible options</h4>
            <ol>{topThree(l, MODELS).map(({ model: m, monthly }) => (
              <li key={m.id}>{m.id}: {usd(monthly)}/mo, ${m.input} in / ${m.output} out per 1M, tier {m.tiers[l.task]} of 3.
                {m.id === l.model ? ' Your current model.' : m.tiers[l.task] < 3 ? ' Cheaper, but test quality on your own prompts.' : ' Frontier tier.'}</li>
            ))}</ol>
          </article>
        ))}
      </section>
    </main>
  );
}
