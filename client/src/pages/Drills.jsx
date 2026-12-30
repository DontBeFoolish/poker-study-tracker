import { useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import seed from '../seed.js';
import { byDateDesc, clamp, currentWeekStart, fmtNum, int, studyStatsForWeek, sum, toDateStr, validDateOrToday } from '../lib/calc.js';
import { CardHead, Empty, Field, Stat } from '../components/ui.jsx';

function blankForm() {
  return { date: toDateStr(), type: seed.drillTypes[0], name: '', minutes: '20', score: '', notes: '' };
}

export default function Drills() {
  const { data, saveDrill, deleteDrill, showToast } = useApp();
  const [form, setForm] = useState(blankForm);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);
  const formRef = useRef(null);

  const scored = data.drills.filter((d) => d.score !== null && d.score !== undefined);
  const totalMins = sum(data.drills, (d) => d.minutes);
  const avgScore = scored.length ? sum(scored, (d) => d.score) / scored.length : null;
  const thisWeek = studyStatsForWeek(data, seed, currentWeekStart()).drillMins;
  const list = useMemo(() => data.drills.slice().sort(byDateDesc), [data.drills]);

  const typeOptions = useMemo(() => {
    const set = new Set(seed.drillTypes);
    if (form.type && !set.has(form.type)) return [...seed.drillTypes, form.type];
    return seed.drillTypes;
  }, [form.type]);

  const byType = useMemo(() => {
    const map = {};
    data.drills.forEach((d) => {
      const t = d.type || 'Other';
      if (!map[t]) map[t] = { count: 0, mins: 0, scores: [] };
      map[t].count += 1;
      map[t].mins += d.minutes;
      if (d.score !== null && d.score !== undefined) map[t].scores.push(d.score);
    });
    return Object.keys(map)
      .sort((a, b) => map[b].mins - map[a].mins)
      .map((t) => ({
        type: t,
        count: map[t].count,
        mins: map[t].mins,
        avg: map[t].scores.length ? fmtNum(sum(map[t].scores, (x) => x) / map[t].scores.length, 0) : '—',
      }));
  }, [data.drills]);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function resetForm() {
    setForm(blankForm());
    setEditingId(null);
  }

  function startEdit(d) {
    setEditingId(d.id);
    setForm({
      date: d.date,
      type: d.type || 'Other',
      name: d.name,
      minutes: String(d.minutes),
      score: d.score === null || d.score === undefined ? '' : String(d.score),
      notes: d.notes || '',
    });
    if (formRef.current && formRef.current.scrollIntoView) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (busy) return;
    const name = form.name.trim();
    const minutes = int(form.minutes, 0);
    if (!name) {
      showToast('Name the drill.', 'error');
      return;
    }
    if (!(minutes > 0)) {
      showToast('Enter drill minutes (at least 1).', 'error');
      return;
    }
    const rec = {
      date: validDateOrToday(form.date),
      type: form.type || 'Other',
      name,
      minutes,
      score: form.score === '' ? null : clamp(int(form.score, 0), 0, 100),
      notes: form.notes.trim(),
    };
    setBusy(true);
    try {
      await saveDrill(rec, editingId);
      showToast(editingId ? 'Drill updated.' : 'Drill saved.');
      resetForm();
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not save the drill.', 'error');
    } finally {
      setBusy(false);
    }
  }

  async function onDelete(d) {
    if (!window.confirm(`Delete the drill "${d.name}"?`)) return;
    try {
      await deleteDrill(d.id);
      if (editingId === d.id) resetForm();
      showToast('Drill deleted.');
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not delete the drill.', 'error');
    }
  }

  return (
    <>
      <div className="grid stats">
        <Stat label="Drills logged" value={data.drills.length} sub={`${fmtNum(totalMins / 60, 1)} h total`} />
        <Stat label="Average score" value={avgScore === null ? '—' : `${fmtNum(avgScore, 0)}%`} sub={`${scored.length} scored drill(s)`} />
        <Stat label="Drill minutes this week" value={thisWeek} sub="10–15 min before sessions adds up" />
      </div>

      <div className="two-col">
        <div className="card" ref={formRef}>
          <CardHead title={editingId ? 'Edit drill' : 'Log a drill'} />
          <form onSubmit={onSubmit} autoComplete="off" noValidate>
            <div className="form-grid">
              <Field label="Date">
                <input type="date" value={form.date} onChange={(e) => update('date', e.target.value)} required />
              </Field>
              <Field label="Type">
                <select value={form.type} onChange={(e) => update('type', e.target.value)}>
                  {typeOptions.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Drill name" className="span2">
                <input
                  type="text"
                  maxLength={120}
                  placeholder="e.g. BTN open + SB vs BTN 3-bet quiz"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  required
                />
              </Field>
              <Field label="Minutes">
                <input type="number" min="1" step="1" value={form.minutes} onChange={(e) => update('minutes', e.target.value)} required />
              </Field>
              <Field label="Score (0–100, optional)">
                <input type="number" min="0" max="100" step="1" value={form.score} onChange={(e) => update('score', e.target.value)} />
              </Field>
              <Field label="Notes" className="span2">
                <textarea
                  rows="2"
                  placeholder="What did you miss? What will you repeat?"
                  value={form.notes}
                  onChange={(e) => update('notes', e.target.value)}
                />
              </Field>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn primary" disabled={busy}>
                {busy ? 'Saving…' : editingId ? 'Update drill' : 'Save drill'}
              </button>
              {editingId ? (
                <button type="button" className="btn ghost" onClick={resetForm} disabled={busy}>
                  Cancel edit
                </button>
              ) : null}
            </div>
          </form>
        </div>

        <div className="card">
          <CardHead title="By drill type" />
          <div className="table-wrap">
            {byType.length === 0 ? (
              <Empty>No drills yet.</Empty>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th className="num">Count</th>
                    <th className="num">Minutes</th>
                    <th className="num">Avg score</th>
                  </tr>
                </thead>
                <tbody>
                  {byType.map((t) => (
                    <tr key={t.type}>
                      <td>{t.type}</td>
                      <td className="num">{t.count}</td>
                      <td className="num">{t.mins}</td>
                      <td className="num">{t.avg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <details className="mini-details">
            <summary>Drill catalogue — how to do each drill and the pass bar</summary>
            {(seed.drillsCatalog || []).length === 0 ? (
              <Empty>No drill catalogue.</Empty>
            ) : (
              seed.drillsCatalog.map((d) => (
                <div key={d.name} className="drill-cat-item">
                  <strong>{d.name}</strong> <span className="muted small">— trains: {d.trains}</span>
                  <p className="small" style={{ margin: '3px 0 0' }}>
                    {d.how}
                  </p>
                  <p className="small muted" style={{ margin: '2px 0 0' }}>
                    <strong>Pass:</strong> {d.pass}
                  </p>
                </div>
              ))
            )}
          </details>
        </div>
      </div>

      <div className="card">
        <CardHead title="Drill log" />
        <div className="table-wrap">
          {list.length === 0 ? (
            <Empty>No drills logged yet. Start with a 10–15 minute preflop or pot-odds drill before your next session.</Empty>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Drill</th>
                  <th className="num">Min</th>
                  <th className="num">Score</th>
                  <th>Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.map((d) => (
                  <tr key={d.id}>
                    <td className="nowrap">{d.date}</td>
                    <td>{d.type}</td>
                    <td>{d.name}</td>
                    <td className="num">{d.minutes}</td>
                    <td className="num">{d.score === null || d.score === undefined ? '—' : `${d.score}%`}</td>
                    <td className="notes-cell">{d.notes}</td>
                    <td className="actions">
                      <button type="button" className="btn ghost sm" onClick={() => startEdit(d)}>
                        Edit
                      </button>
                      <button type="button" className="btn danger sm" onClick={() => onDelete(d)}>
                        Del
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}
