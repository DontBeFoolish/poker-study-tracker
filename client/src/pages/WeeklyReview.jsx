import { useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import seed from '../seed.js';
import {
  clamp,
  computeWeekAuto,
  currentWeekStart,
  fmtNum,
  fmtRange,
  fmtSigned,
  fmtSignedMoney,
  int,
  round2,
  validDateOrToday,
  weekStart,
} from '../lib/calc.js';
import { CardHead, Empty, Field, Stat } from '../components/ui.jsx';

function ReviewForm({ week, existing, wk }) {
  const { saveWeeklyReview, showToast } = useApp();
  const [process, setProcess] = useState(existing ? String(existing.processScore) : '3');
  const [win, setWin] = useState(existing ? existing.biggestWin : '');
  const [leak, setLeak] = useState(existing ? existing.biggestLeak : '');
  const [focus, setFocus] = useState(existing ? existing.nextFocus : '');
  const [notes, setNotes] = useState(existing ? existing.notes : '');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    if (busy) return;
    const nextFocus = focus.trim();
    if (!nextFocus) {
      showToast("Write next week's ONE focus and drill.", 'error');
      return;
    }
    const rec = {
      hands: wk.stats.hands,
      sessions: wk.stats.count,
      studyHours: Math.round(wk.study.totalHours * 100) / 100,
      result: round2(wk.stats.result),
      processScore: clamp(int(process, 3), 1, 5),
      biggestWin: win.trim(),
      biggestLeak: leak.trim(),
      nextFocus,
      notes: notes.trim(),
    };
    setBusy(true);
    try {
      await saveWeeklyReview(week, rec);
      showToast(existing ? 'Weekly review updated.' : 'Weekly review saved.');
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not save the weekly review.', 'error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h2>Write the review</h2>
      <form onSubmit={onSubmit} autoComplete="off" noValidate>
        <div className="form-grid">
          <Field label="Process adherence (1–5)">
            <select value={process} onChange={(e) => setProcess(e.target.value)}>
              <option value="1">1 — broke the rules</option>
              <option value="2">2</option>
              <option value="3">3 — mixed</option>
              <option value="4">4</option>
              <option value="5">5 — followed the plan</option>
            </select>
          </Field>
          <Field label="Biggest win / what to repeat" className="span2">
            <textarea rows={2} value={win} onChange={(e) => setWin(e.target.value)} />
          </Field>
          <Field label="Biggest leak (with evidence)" className="span2">
            <textarea rows={2} value={leak} onChange={(e) => setLeak(e.target.value)} />
          </Field>
          <Field label="Next week's ONE focus + drill" className="span2">
            <textarea
              rows={2}
              placeholder="e.g. Stop calling 3-bets OOP with KJo/AJo — 20-question drill Monday, then fold in play."
              value={focus}
              onChange={(e) => setFocus(e.target.value)}
            />
          </Field>
          <Field label="Other notes" className="span2">
            <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </Field>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn primary" disabled={busy}>
            {busy ? 'Saving…' : existing ? 'Update weekly review' : 'Save weekly review'}
          </button>
        </div>
      </form>
    </>
  );
}

export default function WeeklyReview() {
  const { user, data, deleteWeeklyReview, showToast } = useApp();
  const [week, setWeek] = useState(() => currentWeekStart());
  const topRef = useRef(null);

  const wk = computeWeekAuto(user, data, seed, week);
  const existing = data.reviews.find((r) => r.weekOf === week) || null;
  const formKey = `${week}|${existing ? existing.savedAt : ''}`;
  const history = useMemo(() => data.reviews.slice().sort((a, b) => (a.weekOf < b.weekOf ? 1 : -1)), [data.reviews]);

  function openWeek(r) {
    setWeek(r.weekOf);
    if (topRef.current && topRef.current.scrollIntoView) {
      topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  async function onDelete(r) {
    if (!window.confirm(`Delete the weekly review for ${fmtRange(r.weekOf)}?`)) return;
    try {
      await deleteWeeklyReview(r.weekOf);
      showToast('Weekly review deleted.');
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not delete the review.', 'error');
    }
  }

  return (
    <>
      <div className="card" ref={topRef}>
        <CardHead
          title="Weekly review"
          right={
            <label className="inline-label">
              Week of{' '}
              <input
                type="date"
                value={week}
                onChange={(e) => setWeek(weekStart(validDateOrToday(e.target.value)))}
                aria-label="Week starting"
              />
            </label>
          }
        />
        <p className="muted small">Week {fmtRange(week)} · sessions and drills are pulled automatically from your logs.</p>
        <div className="grid stats">
          <Stat label="Hands" value={wk.stats.hands.toLocaleString('en-US')} sub={`goal ${user.settings.weeklyHandsGoal.toLocaleString('en-US')}`} />
          <Stat label="Sessions" value={wk.stats.count} sub={`goal ${user.settings.weeklySessionsGoal}`} />
          <Stat
            label="Study time"
            value={`${fmtNum(wk.study.totalHours, 1)} h`}
            sub={`${wk.study.drillCount} drill(s) · ${wk.study.lessonCount} lesson(s) finished`}
          />
          <Stat
            label="Result"
            value={fmtSignedMoney(wk.stats.result)}
            tone={wk.stats.result >= 0 ? 'pos' : 'neg'}
            sub={wk.stats.hands ? `${fmtSigned(wk.stats.bb100, 1)} bb/100` : 'no hands'}
          />
          <Stat
            label="Avg focus / tilt"
            value={wk.stats.count ? `${fmtNum(wk.avgFocus, 1)} / 5 · ${fmtNum(wk.avgTilt, 1)} / 5` : '—'}
            valueSm
            sub={`energy ${wk.stats.count ? `${fmtNum(wk.avgEnergy, 1)} / 5` : '—'}`}
          />
        </div>
        <details className="mini-details">
          <summary>Weekly review questions</summary>
          <ol style={{ paddingLeft: 20, margin: '6px 0' }}>
            {(seed.weeklyQuestions || []).map((q, i) => (
              <li key={i} style={{ marginBottom: 4 }}>
                {q}
              </li>
            ))}
          </ol>
        </details>
      </div>

      <div className="card">
        <ReviewForm key={formKey} week={week} existing={existing} wk={wk} />
      </div>

      <div className="card">
        <CardHead title="Saved reviews" />
        {history.length === 0 ? (
          <Empty>No weekly reviews saved yet. Pick a week above, answer the questions, and save the one focus for next week.</Empty>
        ) : (
          history.map((r) => (
            <div key={r.id} className="review-item">
              <div className="review-head">
                <div>
                  <strong>{fmtRange(r.weekOf)}</strong> <span className="muted small">week of {r.weekOf}</span>
                </div>
                <div className="actions">
                  <button type="button" className="btn ghost sm" onClick={() => openWeek(r)}>
                    Open week
                  </button>
                  <button type="button" className="btn danger sm" onClick={() => onDelete(r)}>
                    Del
                  </button>
                </div>
              </div>
              <div className="leak-meta">
                <span>Hands: {r.hands.toLocaleString('en-US')}</span>
                <span>Sessions: {r.sessions}</span>
                <span>Study: {fmtNum(r.studyHours, 1)} h</span>
                <span>Result: {fmtSignedMoney(r.result)}</span>
                <span>Process: {r.processScore}/5</span>
              </div>
              {r.biggestWin ? (
                <p>
                  <strong>Repeat:</strong> {r.biggestWin}
                </p>
              ) : null}
              {r.biggestLeak ? (
                <p>
                  <strong>Leak:</strong> {r.biggestLeak}
                </p>
              ) : null}
              {r.nextFocus ? (
                <p>
                  <strong>Next focus:</strong> {r.nextFocus}
                </p>
              ) : null}
              {r.notes ? (
                <p className="muted">
                  <strong>Notes:</strong> {r.notes}
                </p>
              ) : null}
            </div>
          ))
        )}
      </div>
    </>
  );
}
