import { useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import seed from '../seed.js';
import {
  byDateDesc,
  clamp,
  fmtNum,
  fmtSigned,
  fmtSignedMoney,
  int,
  leakSort,
  leakTitle,
  num,
  round2,
  sessionBB100,
  sessionHourly,
  stakeLabel,
  stats,
  toDateStr,
  validDateOrToday,
} from '../lib/calc.js';
import { CardHead, Empty, Field } from '../components/ui.jsx';

function blankForm(currentStake) {
  return {
    date: toDateStr(),
    stake: currentStake,
    tables: '3',
    hands: '',
    minutes: '90',
    result: '',
    energy: '3',
    focus: '3',
    tilt: '1',
    reviewed: '3',
    leakId: '',
    notes: '',
  };
}

export default function Sessions() {
  const { user, data, saveSession, deleteSession, showToast } = useApp();
  const [form, setForm] = useState(() => blankForm(user.settings.currentStake));
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState('all');
  const formRef = useRef(null);

  const leaksSorted = useMemo(() => data.leaks.slice().sort(leakSort(user.focusLeakId)), [data.leaks, user.focusLeakId]);
  const all = useMemo(() => data.sessions.slice().sort(byDateDesc), [data.sessions]);
  const list = filter === 'all' ? all : all.filter((s) => s.stake === filter);
  const st = stats(list, seed);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function resetForm() {
    setForm(blankForm(user.settings.currentStake));
    setEditingId(null);
  }

  function startEdit(s) {
    setEditingId(s.id);
    setForm({
      date: s.date,
      stake: s.stake,
      tables: String(s.tables),
      hands: String(s.hands),
      minutes: String(s.minutes),
      result: String(s.result),
      energy: String(s.energy),
      focus: String(s.focus),
      tilt: String(s.tilt),
      reviewed: String(s.reviewed),
      leakId: s.leakId || '',
      notes: s.notes || '',
    });
    if (formRef.current && formRef.current.scrollIntoView) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (busy) return;
    const hands = int(form.hands, 0);
    const minutes = int(form.minutes, 0);
    if (!(hands > 0)) {
      showToast('Enter hands played (at least 1).', 'error');
      return;
    }
    if (!(minutes > 0)) {
      showToast('Enter minutes played (at least 1).', 'error');
      return;
    }
    if (form.result === '' || !Number.isFinite(parseFloat(form.result))) {
      showToast('Enter the session result in dollars (negative for a loss).', 'error');
      return;
    }
    const rec = {
      date: validDateOrToday(form.date),
      stake: seed.stakes.some((s) => s.name === form.stake) ? form.stake : user.settings.currentStake,
      tables: clamp(int(form.tables, 3), 1, 12),
      hands,
      minutes,
      result: round2(num(form.result, 0)),
      energy: clamp(int(form.energy, 3), 1, 5),
      tilt: clamp(int(form.tilt, 1), 1, 5),
      focus: clamp(int(form.focus, 3), 1, 5),
      reviewed: Math.max(0, int(form.reviewed, 0)),
      leakId: form.leakId || '',
      notes: form.notes.trim(),
    };
    setBusy(true);
    try {
      await saveSession(rec, editingId);
      showToast(editingId ? 'Session updated.' : 'Session saved.');
      resetForm();
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not save the session.', 'error');
    } finally {
      setBusy(false);
    }
  }

  async function onDelete(s) {
    if (!window.confirm(`Delete the session on ${s.date} (${fmtSignedMoney(s.result)})?`)) return;
    try {
      await deleteSession(s.id);
      if (editingId === s.id) resetForm();
      showToast('Session deleted.');
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not delete the session.', 'error');
    }
  }

  return (
    <>
      <div className="card" ref={formRef}>
        <CardHead
          title={editingId ? 'Edit session' : 'Log a session'}
          right={<span className="muted small">Mark 3 hands during play; review them right after.</span>}
        />
        <form onSubmit={onSubmit} autoComplete="off" noValidate>
          <div className="form-grid">
            <Field label="Date">
              <input type="date" value={form.date} onChange={(e) => update('date', e.target.value)} required />
            </Field>
            <Field label="Stake">
              <select value={form.stake} onChange={(e) => update('stake', e.target.value)} required>
                {seed.stakes.map((s) => (
                  <option key={s.name} value={s.name}>
                    {stakeLabel(s)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Tables">
              <input type="number" min="1" max="12" step="1" value={form.tables} onChange={(e) => update('tables', e.target.value)} required />
            </Field>
            <Field label="Hands played">
              <input type="number" min="1" step="1" placeholder="e.g. 380" value={form.hands} onChange={(e) => update('hands', e.target.value)} required />
            </Field>
            <Field label="Minutes">
              <input type="number" min="1" step="1" value={form.minutes} onChange={(e) => update('minutes', e.target.value)} required />
            </Field>
            <Field label="Result ($)">
              <input
                type="number"
                step="0.01"
                placeholder="negative for a loss"
                value={form.result}
                onChange={(e) => update('result', e.target.value)}
                required
              />
            </Field>
            <Field label="Energy (1–5)">
              <select value={form.energy} onChange={(e) => update('energy', e.target.value)}>
                <option value="1">1 — drained</option>
                <option value="2">2</option>
                <option value="3">3 — okay</option>
                <option value="4">4</option>
                <option value="5">5 — sharp</option>
              </select>
            </Field>
            <Field label="Focus (1–5)">
              <select value={form.focus} onChange={(e) => update('focus', e.target.value)}>
                <option value="1">1 — distracted</option>
                <option value="2">2</option>
                <option value="3">3 — okay</option>
                <option value="4">4</option>
                <option value="5">5 — locked in</option>
              </select>
            </Field>
            <Field label="Tilt (1–5, 5 = high)">
              <select value={form.tilt} onChange={(e) => update('tilt', e.target.value)}>
                <option value="1">1 — calm</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4 — stop and breathe</option>
                <option value="5">5 — end session</option>
              </select>
            </Field>
            <Field label="Hands reviewed">
              <input type="number" min="0" max="100" step="1" value={form.reviewed} onChange={(e) => update('reviewed', e.target.value)} />
            </Field>
            <Field label="Leak focus this session">
              <select value={form.leakId} onChange={(e) => update('leakId', e.target.value)}>
                <option value="">— none —</option>
                {leaksSorted.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title} ({l.status})
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Notes" className="span2">
              <textarea
                rows="2"
                placeholder="One thing you did well, one thing to fix, any table or opponent notes."
                value={form.notes}
                onChange={(e) => update('notes', e.target.value)}
              />
            </Field>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn primary" disabled={busy}>
              {busy ? 'Saving…' : editingId ? 'Update session' : 'Save session'}
            </button>
            {editingId ? (
              <button type="button" className="btn ghost" onClick={resetForm} disabled={busy}>
                Cancel edit
              </button>
            ) : null}
            <span className="muted small">Saved to your account and synced across devices.</span>
          </div>
        </form>
      </div>

      <div className="card">
        <CardHead
          title="Session log"
          right={
            <div className="inline-controls">
              <label className="inline-label">
                Stake{' '}
                <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option value="all">All stakes</option>
                  {seed.stakes.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          }
        />
        <div className="muted small" style={{ marginBottom: 8 }}>
          {list.length} session(s) · {st.hands.toLocaleString('en-US')} hands · {fmtNum(st.hours, 1)} h · result {fmtSignedMoney(st.result)} ·{' '}
          {fmtSigned(st.bb100, 1)} bb/100 · {fmtSignedMoney(st.hourly)}/hr
          {all.length !== list.length ? ' (filtered)' : ''}
        </div>
        <div className="table-wrap">
          {list.length === 0 ? (
            <Empty>{data.sessions.length ? 'No sessions for this stake.' : 'No sessions yet. Log one above after you play.'}</Empty>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Stake</th>
                  <th className="num">Tables</th>
                  <th className="num">Hands</th>
                  <th className="num">Min</th>
                  <th className="num">Result</th>
                  <th className="num">bb/100</th>
                  <th className="num">$/hr</th>
                  <th className="num">E/F/T</th>
                  <th className="num">Rev</th>
                  <th>Leak focus</th>
                  <th>Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.map((s) => (
                  <tr key={s.id} className={s.tilt >= 4 ? 'tilt-high' : ''}>
                    <td className="nowrap">{s.date}</td>
                    <td>{s.stake}</td>
                    <td className="num">{s.tables}</td>
                    <td className="num">{s.hands.toLocaleString('en-US')}</td>
                    <td className="num">{s.minutes}</td>
                    <td className={`num ${s.result >= 0 ? 'pos' : 'neg'}`}>{fmtSignedMoney(s.result)}</td>
                    <td className="num">{fmtSigned(sessionBB100(s, seed), 1)}</td>
                    <td className="num">{fmtSignedMoney(sessionHourly(s))}</td>
                    <td className="num" title="Energy / Focus / Tilt">
                      {s.energy}/{s.focus}/{s.tilt}
                    </td>
                    <td className="num">{s.reviewed}</td>
                    <td>{leakTitle(data, s.leakId)}</td>
                    <td className="notes-cell">{s.notes}</td>
                    <td className="actions">
                      <button type="button" className="btn ghost sm" onClick={() => startEdit(s)}>
                        Edit
                      </button>
                      <button type="button" className="btn danger sm" onClick={() => onDelete(s)}>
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
