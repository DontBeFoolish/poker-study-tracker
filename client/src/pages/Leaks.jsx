import { useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { leakSort, toDateStr, validDateOrEmpty, validDateOrToday } from '../lib/calc.js';
import { CardHead, Empty, Field } from '../components/ui.jsx';

function blankForm() {
  return { date: toDateStr(), status: 'open', title: '', cost: '', evidence: '', drill: '', reviewDate: '', notes: '' };
}

function payloadOf(leak, statusOverride) {
  return {
    date: leak.date,
    title: leak.title,
    evidence: leak.evidence || '',
    cost: leak.cost || '',
    drill: leak.drill || '',
    status: statusOverride || leak.status,
    reviewDate: leak.reviewDate || '',
    notes: leak.notes || '',
  };
}

export default function Leaks() {
  const { user, data, saveLeak, deleteLeak, updateProfile, showToast } = useApp();
  const [form, setForm] = useState(blankForm);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);
  const formRef = useRef(null);

  const list = useMemo(() => data.leaks.slice().sort(leakSort(user.focusLeakId)), [data.leaks, user.focusLeakId]);
  const focus = data.leaks.find((l) => l.id === user.focusLeakId) || null;

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function resetForm() {
    setForm(blankForm());
    setEditingId(null);
  }

  function startEdit(l) {
    setEditingId(l.id);
    setForm({
      date: l.date,
      status: l.status,
      title: l.title,
      cost: l.cost || '',
      evidence: l.evidence || '',
      drill: l.drill || '',
      reviewDate: l.reviewDate || '',
      notes: l.notes || '',
    });
    if (formRef.current && formRef.current.scrollIntoView) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (busy) return;
    const title = form.title.trim();
    if (!title) {
      showToast('Give the leak a short, specific title.', 'error');
      return;
    }
    const rec = {
      date: validDateOrToday(form.date),
      title,
      evidence: form.evidence.trim(),
      cost: form.cost.trim(),
      drill: form.drill.trim(),
      status: ['open', 'watching', 'fixed'].includes(form.status) ? form.status : 'open',
      reviewDate: validDateOrEmpty(form.reviewDate),
      notes: form.notes.trim(),
    };
    setBusy(true);
    try {
      await saveLeak(rec, editingId);
      showToast(editingId ? 'Leak updated.' : 'Leak saved.');
      resetForm();
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not save the leak.', 'error');
    } finally {
      setBusy(false);
    }
  }

  async function onFocus(l) {
    try {
      await updateProfile({ focusLeakId: l.id });
      showToast('Weekly focus set.');
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not change the focus.', 'error');
    }
  }

  async function onToggleFixed(l) {
    const nextStatus = l.status === 'fixed' ? 'open' : 'fixed';
    try {
      await saveLeak(payloadOf(l, nextStatus), l.id);
      showToast(nextStatus === 'fixed' ? 'Marked fixed.' : 'Reopened.');
      if (editingId === l.id) resetForm();
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not update the leak.', 'error');
    }
  }

  async function onDelete(l) {
    if (!window.confirm(`Delete the leak "${l.title}"?`)) return;
    try {
      await deleteLeak(l.id);
      if (editingId === l.id) resetForm();
      showToast('Leak deleted.');
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not delete the leak.', 'error');
    }
  }

  return (
    <>
      <div className="card">
        <CardHead title="This week's leak focus" right={focus ? <span className="badge focus">Focus</span> : <span className="badge">None set</span>} />
        {focus ? (
          <>
            <p style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{focus.title}</p>
            {focus.cost ? (
              <p className="small muted" style={{ marginBottom: 4 }}>
                Estimated cost: {focus.cost}
              </p>
            ) : null}
            {focus.evidence ? (
              <p className="small">
                <strong>Evidence:</strong> {focus.evidence}
              </p>
            ) : null}
            {focus.drill ? (
              <p className="small">
                <strong>Fix / drill:</strong> {focus.drill}
              </p>
            ) : null}
            <p className="small muted" style={{ margin: 0 }}>
              Review date: {focus.reviewDate || 'not set'} · status: {focus.status}. Change the focus from any leak in the journal below.
            </p>
          </>
        ) : (
          <p className="small muted" style={{ margin: 0 }}>
            Add a leak below, then press <strong>Focus</strong> on the one you will work on this week. One leak, one drill, one week.
          </p>
        )}
      </div>

      <div className="card" ref={formRef}>
        <CardHead title={editingId ? 'Edit leak' : 'Log a leak'} right={<span className="muted small">One leak focus per week, with evidence and a drill.</span>} />
        <form onSubmit={onSubmit} autoComplete="off" noValidate>
          <div className="form-grid">
            <Field label="Date noticed">
              <input type="date" value={form.date} onChange={(e) => update('date', e.target.value)} required />
            </Field>
            <Field label="Status">
              <select value={form.status} onChange={(e) => update('status', e.target.value)}>
                <option value="open">Open</option>
                <option value="watching">Watching</option>
                <option value="fixed">Fixed</option>
              </select>
            </Field>
            <Field label="Title">
              <input
                type="text"
                maxLength={120}
                placeholder="e.g. Calling 3-bets OOP with dominated broadways"
                value={form.title}
                onChange={(e) => update('title', e.target.value)}
                required
              />
            </Field>
            <Field label="Estimated cost">
              <input type="text" maxLength={80} placeholder="e.g. 4 bb/100 or $1.50/hr" value={form.cost} onChange={(e) => update('cost', e.target.value)} />
            </Field>
            <Field label="Pattern / evidence" className="span2">
              <textarea
                rows="2"
                placeholder="Hand numbers, spots and what happened. Evidence, not 'I suck at poker'."
                value={form.evidence}
                onChange={(e) => update('evidence', e.target.value)}
              />
            </Field>
            <Field label="Drill / fix" className="span2">
              <textarea
                rows="2"
                placeholder="The specific drill or rule that targets this leak. What is the pass bar?"
                value={form.drill}
                onChange={(e) => update('drill', e.target.value)}
              />
            </Field>
            <Field label="Review date">
              <input type="date" value={form.reviewDate} onChange={(e) => update('reviewDate', e.target.value)} />
            </Field>
            <Field label="Notes">
              <input type="text" maxLength={300} value={form.notes} onChange={(e) => update('notes', e.target.value)} />
            </Field>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn primary" disabled={busy}>
              {busy ? 'Saving…' : editingId ? 'Update leak' : 'Save leak'}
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
        <CardHead title="Leak journal" right={<span className="muted small">Sorted with the weekly focus first, then open and watching leaks</span>} />
        {list.length === 0 ? (
          <Empty>No leaks logged yet. Write observable patterns with hand evidence, not vague self-criticism.</Empty>
        ) : (
          list.map((l) => {
            const isFocus = l.id === user.focusLeakId;
            return (
              <div key={l.id} className={`leak ${isFocus ? 'is-focus' : ''} ${l.status === 'fixed' ? 'fixed' : ''}`.trim()}>
                <div className="leak-head">
                  <div>
                    {isFocus ? <span className="badge focus">Weekly focus</span> : null}{' '}
                    <span className={`badge ${l.status}`}>{l.status}</span> <strong className="leak-title">{l.title}</strong>
                  </div>
                  <div className="actions">
                    <button type="button" className="btn ghost sm" onClick={() => startEdit(l)}>
                      Edit
                    </button>
                    {l.status !== 'fixed' && !isFocus ? (
                      <button type="button" className="btn ghost sm" onClick={() => onFocus(l)}>
                        Focus
                      </button>
                    ) : null}
                    <button type="button" className="btn ghost sm" onClick={() => onToggleFixed(l)}>
                      {l.status === 'fixed' ? 'Reopen' : 'Mark fixed'}
                    </button>
                    <button type="button" className="btn danger sm" onClick={() => onDelete(l)}>
                      Del
                    </button>
                  </div>
                </div>
                <div className="leak-meta">
                  <span>Noticed: {l.date}</span>
                  {l.cost ? <span>Est. cost: {l.cost}</span> : null}
                  <span>Review: {l.reviewDate || '—'}</span>
                </div>
                {l.evidence ? (
                  <p>
                    <strong>Evidence:</strong> {l.evidence}
                  </p>
                ) : null}
                {l.drill ? (
                  <p>
                    <strong>Drill / fix:</strong> {l.drill}
                  </p>
                ) : null}
                {l.notes ? (
                  <p className="muted">
                    <strong>Notes:</strong> {l.notes}
                  </p>
                ) : null}
              </div>
            );
          })
        )}
      </div>
    </>
  );
}
