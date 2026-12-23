import { useState } from 'react';
import type { Line } from './engine.ts';
import { parseIntake } from './intake.ts';
import { MODELS } from './models.ts';
type Draft = Record<string, unknown> & { inferred: string[] };

export default function Intake({ onAccept }: { onAccept: (l: Line[]) => void }) {
  const [text, setText] = useState('');
  const [draft, setDraft] = useState<Draft[]>([]);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  async function send() {
    setBusy(true); setMsg(''); setDraft([]);
    try {
      const r = await fetch('/api/intake', { method: 'POST', body: JSON.stringify({ text }), signal: AbortSignal.timeout(20000) });
      const data = await r.json();
      if (r.ok) setDraft(data.lines); else setMsg(data.error);
    } catch { setMsg('AI intake is unavailable. Please use the form.'); }
    setBusy(false);
  }
  function accept() {
    const p = parseIntake(JSON.stringify({ lines: draft }), MODELS.map(m => m.id));
    if (!p.ok) return setMsg('Please check the values: shares are 0 to 1 and names must match.');
    onAccept(p.lines); setDraft([]); setMsg('Added to the form below.');
  }
  return (
    <section>
      <label>Describe your workload
        <textarea rows={4} maxLength={2000} value={text} onChange={e => setText(e.target.value)} />
      </label>
      <button disabled={busy || !text.trim()} onClick={send}>{busy ? 'Reading…' : 'Fill the form'}</button>
      <p role="status">{msg}</p>
      {draft.map((line, i) => (
        <fieldset key={i}>
          <legend>Review line {i + 1}</legend>
          {Object.entries(line).filter(([k]) => k !== 'inferred').map(([k, v]) => (
            <label key={k}>{k}{line.inferred.includes(k) && ' (inferred)'}
              <input value={String(v)} onChange={e => setDraft(draft.map((d, j) => j !== i ? d :
                { ...d, [k]: typeof v === 'number' ? Number(e.target.value) : e.target.value }))} />
            </label>
          ))}
        </fieldset>
      ))}
      {draft.length > 0 && <button onClick={accept}>Use these values</button>}
    </section>
  );
}
