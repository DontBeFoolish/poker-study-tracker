import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import seed from '../seed.js';
import { curriculumTotals, fmtNum, stageIsComplete, stageStats, toDateStr } from '../lib/calc.js';
import { useDebouncedField } from '../lib/hooks.js';
import { Bar, CardHead, Empty, MdLite } from '../components/ui.jsx';

function StageProgress({ progress, stage }) {
  const s = stageStats(progress, stage);
  const total = s.lessonsTotal + s.gatesTotal;
  const done = s.lessonsDone + s.gateDone;
  return (
    <>
      <span className="small">
        {s.lessonsDone}/{s.lessonsTotal} lessons · {s.gateDone}/{s.gatesTotal} gates
      </span>
      <Bar pct={total ? done / total : 0} tone={s.lessonsDone === s.lessonsTotal && s.gateDone === s.gatesTotal ? 'good' : ''} />
    </>
  );
}

function LessonItem({ lesson, prog, onToggleDone, onNote }) {
  const done = !!(prog && prog.done);
  const serverNote = (prog && prog.note) || '';
  const note = useDebouncedField(serverNote, (v) => onNote(lesson.id, v), 800);

  return (
    <div className={`lesson ${done ? 'done' : ''}`.trim()}>
      <div className="lesson-top">
        <input
          type="checkbox"
          checked={done}
          onChange={(e) => onToggleDone(lesson.id, e.target.checked)}
          aria-label={`Mark lesson ${lesson.id} complete`}
          title="Mark complete"
        />
        <details className="lesson-det">
          <summary>
            <span className="lesson-id">{lesson.id}</span>
            <span className="lesson-title">{lesson.title}</span>
            <span className="badge type">{lesson.type}</span>
            <span className="badge time">{lesson.hours} h</span>
            {done ? <span className="badge fixed">done</span> : null}
          </summary>
          <div className="lesson-body">
            <p>
              <strong>Learn:</strong> <MdLite text={lesson.learn} />
            </p>
            <p>
              <strong>Drill:</strong> <MdLite text={lesson.drill} />
            </p>
            <p>
              <strong>Done when:</strong> <MdLite text={lesson.doneWhen} />
            </p>
            {lesson.resources && lesson.resources.length ? (
              <>
                <p>
                  <strong>Resources:</strong>
                </p>
                <ul className="link-list">
                  {lesson.resources.map((r) => (
                    <li key={r.url}>
                      {/^https?:/i.test(r.url) ? (
                        <a href={r.url} target="_blank" rel="noopener noreferrer">
                          {r.title}
                        </a>
                      ) : (
                        <>
                          {r.title}{' '}
                          <span className="muted small">
                            — project script <code>{r.url}</code>, run it from a terminal
                          </span>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            <label className="field" style={{ marginTop: 8 }}>
              <span>Your notes / evidence (auto-saves)</span>
              <textarea
                rows={2}
                placeholder="What clicked, what confused you, hands or drills that prove it."
                value={note.value}
                onChange={note.onChange}
                onFocus={note.onFocus}
                onBlur={note.onBlur}
              />
            </label>
            <p className="small muted" style={{ margin: '6px 0 0' }}>
              Completed: <span>{done && prog.date ? prog.date : '—'}</span>
            </p>
          </div>
        </details>
      </div>
    </div>
  );
}

function GateNotes({ stageId, serverNotes, onSave, placeholder }) {
  const field = useDebouncedField(serverNotes, (v) => onSave(stageId, v), 800);
  return (
    <textarea
      rows={2}
      placeholder={placeholder}
      value={field.value}
      onChange={field.onChange}
      onFocus={field.onFocus}
      onBlur={field.onBlur}
      aria-label={`Gate notes for ${stageId}`}
    />
  );
}

export default function Curriculum() {
  const { data, updateLesson, updateGate } = useApp();
  const progress = data.progress;
  const t = curriculumTotals(progress, seed);
  const stagesDone = seed.stages.filter((st) => stageIsComplete(progress, st)).length;
  const next = useMemo(() => {
    for (const st of seed.stages) {
      for (const l of st.lessons) {
        if (!(progress.lessons[l.id] && progress.lessons[l.id].done)) return { stage: st, lesson: l };
      }
    }
    return null;
  }, [progress]);

  const [openStages, setOpenStages] = useState(() => {
    const first = seed.stages.find((st) => !stageIsComplete(progress, st));
    return new Set(first ? [first.id] : []);
  });

  function onStageToggle(stageId, e) {
    const isOpen = e.currentTarget.open;
    setOpenStages((prev) => {
      if (prev.has(stageId) === isOpen) return prev;
      const nextSet = new Set(prev);
      if (isOpen) nextSet.add(stageId);
      else nextSet.delete(stageId);
      return nextSet;
    });
  }

  function expandAll() {
    setOpenStages(new Set(seed.stages.map((s) => s.id)));
  }

  function collapseAll() {
    setOpenStages(new Set());
  }

  function handleToggleDone(lessonId, done) {
    updateLesson(lessonId, { done, date: done ? toDateStr() : '' });
  }

  function handleNote(lessonId, v) {
    updateLesson(lessonId, { note: v });
  }

  function handleGateCheck(stageId, idx, checked) {
    updateGate(stageId, { checked: { [String(idx)]: !!checked } });
  }

  function handleGateNotes(stageId, v) {
    updateGate(stageId, { notes: v });
  }

  return (
    <>
      <div className="card">
        <CardHead
          title="Curriculum progress"
          right={
            <span className="muted small">
              {seed.stages.length} stages · {seed.totals.lessons} lessons · {seed.totals.lesson_hours} lesson hours ·{' '}
              {seed.totals.hands_12_week_target.toLocaleString('en-US')}-hand 12-week target
            </span>
          }
        />
        <div className="rule-bars">
          <div className="progress-row">
            <div className="progress-label">
              <span>Lessons complete</span>
              <span>
                {t.lessonsDone} / {t.lessonsTotal} · {fmtNum(t.hoursDone, 1)} / {fmtNum(t.hoursTotal, 1)} h
              </span>
            </div>
            <Bar pct={t.lessonsTotal ? t.lessonsDone / t.lessonsTotal : 0} tone={t.lessonsDone === t.lessonsTotal ? 'good' : ''} />
          </div>
          <div className="progress-row">
            <div className="progress-label">
              <span>Stage gates ticked (evidence required)</span>
              <span>
                {t.gatesDone} / {t.gatesTotal}
              </span>
            </div>
            <Bar pct={t.gatesTotal ? t.gatesDone / t.gatesTotal : 0} tone={t.gatesDone === t.gatesTotal ? 'good' : ''} />
          </div>
          <div className="progress-row">
            <div className="progress-label">
              <span>Stages fully complete</span>
              <span>
                {stagesDone} / {seed.stages.length}
              </span>
            </div>
            <Bar pct={seed.stages.length ? stagesDone / seed.stages.length : 0} tone={stagesDone === seed.stages.length ? 'good' : ''} />
          </div>
        </div>
        {next ? (
          <p style={{ margin: 0 }}>
            <strong>Next lesson:</strong> <span className="badge">{next.lesson.id}</span> {next.lesson.title}{' '}
            <span className="muted small">
              — {next.stage.name} · {next.lesson.hours} h
            </span>
          </p>
        ) : (
          <p style={{ margin: 0 }}>
            <strong>All lessons ticked.</strong> Keep the game sharp: weekly reviews, solver reps, and a fresh leak focus.
          </p>
        )}
      </div>

      <div className="card">
        <CardHead title="12-week starter roadmap" right={<span className="muted small">Study + play plan from week 0 to week 12</span>} />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Week</th>
                <th>Lessons</th>
                <th className="num">Lesson h</th>
                <th className="num">Cumulative hands</th>
                <th>Play</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {seed.roadmap.map((w) => (
                <tr key={w.week}>
                  <td className="nowrap">
                    <strong>Week {w.week}</strong>
                  </td>
                  <td className="nowrap">{w.lesson_ids.join(', ')}</td>
                  <td className="num">{w.lesson_hours}</td>
                  <td className="num">{w.cum_hands.toLocaleString('en-US')}</td>
                  <td>{w.play}</td>
                  <td>{w.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="curr-tools">
        <button type="button" className="btn ghost sm" onClick={expandAll}>
          Expand all stages
        </button>
        <button type="button" className="btn ghost sm" onClick={collapseAll}>
          Collapse all stages
        </button>
        <span className="muted small">
          Tick a lesson only when its “Done when” evidence exists. Notes save automatically. The full written guide is in the Library tab.
        </span>
      </div>

      {seed.stages.map((st) => {
        const g = (progress.gates && progress.gates[st.id]) || { checked: {}, notes: '' };
        return (
          <details
            key={st.id}
            className="stage"
            open={openStages.has(st.id)}
            onToggle={(e) => onStageToggle(st.id, e)}
          >
            <summary>
              <span className="stage-sum">
                <span className="stage-id">{st.id}</span>
                <span className="stage-name">{st.name}</span>
                <span className="badge">{st.window}</span>
              </span>
              <span className="stage-prog">
                <StageProgress progress={progress} stage={st} />
              </span>
            </summary>
            <div className="stage-body">
              <p>
                <MdLite text={st.summary} />
              </p>
              <p className="checkpoint">
                <strong>Checkpoint:</strong> <MdLite text={st.checkpoint} />
              </p>
              <p className="small muted">
                <strong>Play alongside:</strong> {st.playTarget} · <strong>Stage lesson hours:</strong> {st.lessonHours}
              </p>
              <h4>Stage gates — tick only when the evidence exists</h4>
              <div className="gate-list">
                {st.gateItems.map((item, i) => {
                  const checked = !!(g.checked && g.checked[i]);
                  return (
                    <label key={i} className="check-row">
                      <input type="checkbox" checked={checked} onChange={(e) => handleGateCheck(st.id, i, e.target.checked)} />
                      <span>{item}</span>
                    </label>
                  );
                })}
              </div>
              <label className="field" style={{ marginTop: 8 }}>
                <span>Gate evidence / notes (auto-saves)</span>
                <GateNotes
                  stageId={st.id}
                  serverNotes={g.notes || ''}
                  onSave={handleGateNotes}
                  placeholder="Hand counts, dates, links to hand histories or your playbook that prove the gates above."
                />
              </label>
              <h4>Lessons ({st.lessons.length})</h4>
              <div className="lesson-list">
                {st.lessons.map((l) => (
                  <LessonItem
                    key={l.id}
                    lesson={l}
                    prog={progress.lessons[l.id]}
                    onToggleDone={handleToggleDone}
                    onNote={handleNote}
                  />
                ))}
              </div>
            </div>
          </details>
        );
      })}
    </>
  );
}
