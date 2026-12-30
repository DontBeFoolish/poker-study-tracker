import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import seed from '../seed.js';
import {
  bankrollSeries,
  byDateDesc,
  computeWeekAuto,
  currentBankroll,
  currentWeekStart,
  doneLessonCount,
  fmtMoney,
  fmtNum,
  fmtRange,
  fmtSigned,
  fmtSignedMoney,
  moveUpStatus,
  sessionBB100,
  stakeInfo,
  stats,
  totalStudyHours,
} from '../lib/calc.js';
import { Alert, Bar, CardHead, Empty, Stat } from '../components/ui.jsx';
import BankrollChart from '../components/BankrollChart.jsx';

export default function Dashboard() {
  const { user, data } = useApp();
  const navigate = useNavigate();

  const settings = user.settings;
  const total = currentBankroll(user, data);
  const st = stats(data.sessions, seed);
  const cur = stakeInfo(seed, settings.currentStake);
  const mu = moveUpStatus(user, data, seed);
  const buyins = cur.buyin > 0 ? total / cur.buyin : 0;
  const lessonsDone = doneLessonCount(data.progress);
  const studyHrs = totalStudyHours(data, seed);
  const wk = computeWeekAuto(user, data, seed, currentWeekStart());
  const series = bankrollSeries(user, data);
  const recent = data.sessions.slice().sort(byDateDesc).slice(0, 6);

  const gH = settings.weeklyHandsGoal;
  const gS = settings.weeklySessionsGoal;
  const gT = settings.weeklyStudyHoursGoal;

  return (
    <>
      {mu.drop ? (
        <Alert kind="danger">
          <strong>Move-down rule triggered.</strong> Your bankroll ({fmtMoney(total)}) is below 30 buy-ins at {cur.name} ({fmtMoney(mu.dropThreshold)}). Drop
          to {mu.prev ? mu.prev.name : 'a lower stake'} or stop and review before playing {cur.name} again.
        </Alert>
      ) : null}
      {!mu.drop && mu.next && mu.bankrollOk && mu.handsOk && mu.wrOk ? (
        <Alert kind="ok">
          <strong>Move-up numbers look met.</strong> Bankroll ≥ 50 buy-ins for {mu.next.name}, 30k+ hands at {cur.name}, and a positive trailing win
          rate. Confirm the stage gates and move-up checklist before changing stakes.
        </Alert>
      ) : null}
      {!data.sessions.length ? (
        <Alert kind="info">
          Start with the <strong>Curriculum</strong> tab (Stage 1), log each play session on <strong>Sessions</strong>, and keep one leak focus on{' '}
          <strong>Leaks</strong>. Everything is saved to your account and synced across your devices.
        </Alert>
      ) : null}

      <div className="grid stats">
        <Stat
          label="Bankroll"
          value={fmtMoney(total)}
          sub={`${buyins.toFixed(1)} buy-ins at ${cur.name} · started ${fmtMoney(settings.startingBankroll)}`}
        />
        <Stat
          label="Session result"
          value={fmtSignedMoney(st.result)}
          tone={st.result >= 0 ? 'pos' : 'neg'}
          sub={st.hands > 0 ? `${fmtSigned(st.bb100, 1)} bb/100 over ${st.hands.toLocaleString('en-US')} hands` : 'No hands logged yet'}
        />
        <Stat
          label="Play time"
          value={`${fmtNum(st.hours, 1)} h`}
          sub={`${st.count} session(s) · ${fmtSignedMoney(st.hourly)}/hr`}
        />
        <Stat
          label="Study time"
          value={`${fmtNum(studyHrs, 1)} h`}
          sub={`${lessonsDone} / ${seed.totals.lessons} lessons done · ${data.drills.length} drill(s)`}
        />
      </div>

      <div className="two-col">
        <div className="card">
          <CardHead title="Stake and move-up status" right={<span className="badge">{cur.name}</span>} />
          {mu.next ? (
            <>
              <p className="small" style={{ marginBottom: 8 }}>
                Next: <strong>{cur.name} → {mu.next.name}</strong>. Threshold {fmtMoney(mu.thresholdNext, 0)} (50 buy-ins).{' '}
                {mu.thresholdNext - total > 0 ? (
                  <>
                    You need <strong>{fmtMoney(mu.thresholdNext - total)}</strong> more.
                  </>
                ) : (
                  'Bankroll threshold reached.'
                )}
              </p>
              <div className="rule-bars">
                <div className="rule-bar-row">
                  <div className="rule-bar-label">
                    <span>Bankroll vs 50 buy-ins for {mu.next.name}</span>
                    <span>
                      {fmtMoney(total, 0)} / {fmtMoney(mu.thresholdNext, 0)}
                    </span>
                  </div>
                  <Bar pct={total / mu.thresholdNext} tone={mu.bankrollOk ? 'good' : ''} />
                </div>
                <div className="rule-bar-row">
                  <div className="rule-bar-label">
                    <span>Hands at {cur.name} (trailing up to 50k)</span>
                    <span>{mu.trailingHands.toLocaleString('en-US')} / 30,000 min</span>
                  </div>
                  <Bar pct={mu.trailingHands / 30000} tone={mu.handsOk ? 'good' : ''} />
                </div>
                <div className="rule-bar-row">
                  <div className="rule-bar-label">
                    <span>Trailing win rate over that sample</span>
                    <span>{mu.trailingHands > 0 ? `${fmtSigned(mu.trailingWR, 1)} bb/100` : '—'}</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <p className="small">
              You are at the highest stake in this tracker ({cur.name}). Keep the same rules: 50 buy-ins for the next stake, 100k+ hands, and a
              positive measured win rate.
            </p>
          )}
          <ul className="checklist">
            <li className={mu.bankrollOk ? 'ok' : 'todo'}>
              <span className="mark">{mu.bankrollOk ? '✓' : '•'}</span>
              <span>
                <strong>Bankroll:</strong> {mu.next ? '≥ 50 buy-ins for the next stake' : 'n/a — top tracked stake'}
              </span>
            </li>
            <li className={mu.handsOk && mu.wrOk ? 'ok' : 'todo'}>
              <span className="mark">{mu.handsOk && mu.wrOk ? '✓' : '•'}</span>
              <span>
                <strong>Skill sample:</strong> 30k–50k hands at this stake with a positive measured win rate (not just a good session)
              </span>
            </li>
            <li className="todo">
              <span className="mark">•</span>
              <span>
                <strong>Gates:</strong> the relevant stage gates ticked on the Curriculum tab
              </span>
            </li>
          </ul>
          <p className="muted small" style={{ margin: 0 }}>
            If the bankroll drops below 30 buy-ins ({fmtMoney(mu.dropThreshold, 0)} at {cur.name}), move down a stake. See Bankroll for the full
            rules and shot policy.
          </p>
        </div>

        <div className="card">
          <CardHead title="This week" right={<span className="muted small">{fmtRange(wk.ws)}</span>} />
          <div className="rule-bars">
            <div className="rule-bar-row">
              <div className="rule-bar-label">
                <span>Hands</span>
                <span>
                  {wk.stats.hands.toLocaleString('en-US')} / {gH.toLocaleString('en-US')}
                </span>
              </div>
              <Bar pct={gH > 0 ? wk.stats.hands / gH : 0} tone={wk.stats.hands >= gH && gH > 0 ? 'good' : ''} />
            </div>
            <div className="rule-bar-row">
              <div className="rule-bar-label">
                <span>Sessions</span>
                <span>
                  {wk.stats.count} / {gS}
                </span>
              </div>
              <Bar pct={gS > 0 ? wk.stats.count / gS : 0} tone={wk.stats.count >= gS ? 'good' : ''} />
            </div>
            <div className="rule-bar-row">
              <div className="rule-bar-label">
                <span>Study time (drills + lessons finished)</span>
                <span>
                  {fmtNum(wk.study.totalHours, 1)} / {fmtNum(gT, 1)} h
                </span>
              </div>
              <Bar pct={gT > 0 ? wk.study.totalHours / gT : 0} tone={wk.study.totalHours >= gT && gT > 0 ? 'good' : ''} />
            </div>
          </div>
          <p className="muted small" style={{ margin: 0 }}>
            Result this week:{' '}
            <strong className={wk.stats.result >= 0 ? 'pos' : 'neg'}>{fmtSignedMoney(wk.stats.result)}</strong>
            {wk.stats.count ? ` · avg focus ${fmtNum(wk.avgFocus, 1)}/5 · avg tilt ${fmtNum(wk.avgTilt, 1)}/5` : ''}
          </p>
        </div>
      </div>

      <div className="card">
        <CardHead title="Bankroll curve" right={<span className="muted small">Starting bankroll + ledger + session results, in date order</span>} />
        <BankrollChart series={series} />
      </div>

      <div className="card">
        <CardHead
          title="Recent sessions"
          right={
            <button type="button" className="btn ghost sm" onClick={() => navigate('/app/sessions')}>
              Open sessions
            </button>
          }
        />
        {recent.length === 0 ? (
          <Empty>No sessions yet.</Empty>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Stake</th>
                  <th className="num">Hands</th>
                  <th className="num">Result</th>
                  <th className="num">bb/100</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((s) => (
                  <tr key={s.id}>
                    <td>{s.date}</td>
                    <td>{s.stake}</td>
                    <td className="num">{s.hands.toLocaleString('en-US')}</td>
                    <td className={`num ${s.result >= 0 ? 'pos' : 'neg'}`}>{fmtSignedMoney(s.result)}</td>
                    <td className="num">{fmtSigned(sessionBB100(s, seed), 1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
