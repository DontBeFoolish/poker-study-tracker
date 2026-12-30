// Pure calculation and formatting helpers. Kept free of React/DOM so they can
// be unit-tested directly and so every number matches the poker study plan.

export const TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'sessions', label: 'Sessions' },
  { id: 'bankroll', label: 'Bankroll' },
  { id: 'leaks', label: 'Leaks' },
  { id: 'drills', label: 'Drills' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'library', label: 'Library' },
  { id: 'review', label: 'Weekly Review' },
  { id: 'resources', label: 'Resources' },
  { id: 'settings', label: 'Settings / Data' },
];

export const TAB_IDS = TABS.map((t) => t.id);

// ---------------------------------------------------------------------------
// Numbers
// ---------------------------------------------------------------------------
export function num(v, fallback = 0) {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : fallback;
}

export function int(v, fallback = 0) {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : fallback;
}

export function clamp(n, lo, hi) {
  return Math.min(hi, Math.max(lo, n));
}

export function round2(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

export function sum(arr, fn) {
  let t = 0;
  for (let i = 0; i < arr.length; i++) t += fn(arr[i]);
  return t;
}

// ---------------------------------------------------------------------------
// Dates (all local time, YYYY-MM-DD strings)
// ---------------------------------------------------------------------------
export function toDateStr(d) {
  const dt = d || new Date();
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

export function parseDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s || ''))) return null;
  const p = String(s).split('-').map(Number);
  const dt = new Date(p[0], p[1] - 1, p[2]);
  if (dt.getFullYear() !== p[0] || dt.getMonth() !== p[1] - 1 || dt.getDate() !== p[2]) return null;
  return dt;
}

export function validDateOrToday(s) {
  return parseDate(s) ? s : toDateStr();
}

export function validDateOrEmpty(s) {
  return parseDate(s) ? s : '';
}

export function addDays(dateStr, days) {
  const d = parseDate(dateStr) || new Date();
  d.setDate(d.getDate() + days);
  return toDateStr(d);
}

export function weekStart(dateStr) {
  const d = parseDate(dateStr) || new Date();
  const diff = (d.getDay() + 6) % 7; // Monday = 0
  d.setDate(d.getDate() - diff);
  return toDateStr(d);
}

export function weekEnd(ws) {
  return addDays(ws, 6);
}

export function currentWeekStart() {
  return weekStart(toDateStr());
}

export function fmtShort(dateStr) {
  const d = parseDate(dateStr);
  return d ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '—';
}

export function fmtRange(ws) {
  const a = parseDate(ws);
  const b = parseDate(weekEnd(ws));
  if (!a || !b) return ws;
  return `${a.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${b.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
}

export function fmtDateTime(iso) {
  const d = iso ? new Date(iso) : null;
  if (!d || Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// ---------------------------------------------------------------------------
// Money / number formatting
// ---------------------------------------------------------------------------
export function fmtMoney(x, digits = 2) {
  let n = Number.isFinite(x) ? x : 0;
  if (Math.abs(n) < 0.0000001) n = 0;
  const sign = n < 0 ? '-' : '';
  return `${sign}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
}

export function fmtSignedMoney(x, digits = 2) {
  const n = Number.isFinite(x) ? x : 0;
  return `${n > 0 ? '+' : ''}${fmtMoney(n, digits)}`;
}

export function fmtNum(x, digits = 1) {
  return (Number.isFinite(x) ? x : 0).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function fmtSigned(x, digits = 1) {
  const n = Number.isFinite(x) ? x : 0;
  return `${n > 0 ? '+' : ''}${fmtNum(n, digits)}`;
}

export function fmtHours(h) {
  return String(Math.round((Number.isFinite(h) ? h : 0) * 100) / 100);
}

// ---------------------------------------------------------------------------
// Stakes
// ---------------------------------------------------------------------------
export function stakeInfo(seed, name) {
  return (seed.stakes || []).find((s) => s.name === name) || seed.stakes[0];
}

export function stakeLabel(s) {
  return `${s.name} · $${s.bb.toFixed(2)} BB · $${s.buyin.toFixed(0)} buy-in`;
}

// ---------------------------------------------------------------------------
// Sessions and bankroll
// ---------------------------------------------------------------------------
export function sessionBB(s, seed) {
  return s.result / stakeInfo(seed, s.stake).bb;
}

export function sessionBB100(s, seed) {
  return s.hands > 0 ? (sessionBB(s, seed) / s.hands) * 100 : 0;
}

export function sessionHourly(s) {
  return s.minutes > 0 ? s.result / (s.minutes / 60) : 0;
}

export function stats(list, seed) {
  const hands = sum(list, (s) => s.hands);
  const minutes = sum(list, (s) => s.minutes);
  const result = sum(list, (s) => s.result);
  const bb = sum(list, (s) => sessionBB(s, seed));
  return {
    count: list.length,
    hands,
    minutes,
    hours: minutes / 60,
    result,
    bb,
    bb100: hands > 0 ? (bb / hands) * 100 : 0,
    hourly: minutes > 0 ? result / (minutes / 60) : 0,
  };
}

export function byDateDesc(a, b) {
  if (a.date !== b.date) return a.date < b.date ? 1 : -1;
  return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
}

export function sortByDateAsc(a, b) {
  if (a.date !== b.date) return a.date < b.date ? -1 : 1;
  return String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
}

export function ledgerSigned(e) {
  return e.type === 'withdrawal' ? -Math.abs(e.amount) : num(e.amount, 0);
}

export function currentBankroll(user, data) {
  return num(user.settings.startingBankroll, 0) + sum(data.ledger, ledgerSigned) + sum(data.sessions, (s) => s.result);
}

export function sessionsInRange(data, startStr, endStr) {
  return data.sessions.filter((s) => s.date >= startStr && s.date <= endStr);
}

export function drillsInRange(data, startStr, endStr) {
  return data.drills.filter((d) => d.date >= startStr && d.date <= endStr);
}

let lessonHoursMap = null;
let lessonHoursSeed = null;
export function lessonHours(seed, id) {
  if (lessonHoursSeed !== seed) {
    lessonHoursSeed = seed;
    lessonHoursMap = {};
    seed.stages.forEach((st) => st.lessons.forEach((l) => { lessonHoursMap[l.id] = l.hours; }));
  }
  return lessonHoursMap[id] || 0;
}

export function lessonsDoneInRange(data, seed, startStr, endStr) {
  const out = [];
  Object.entries(data.progress.lessons || {}).forEach(([id, v]) => {
    if (v && v.done && v.date && v.date >= startStr && v.date <= endStr) {
      out.push({ id, hours: lessonHours(seed, id) });
    }
  });
  return out;
}

export function doneLessonCount(progress) {
  return Object.values(progress.lessons || {}).filter((v) => v && v.done).length;
}

export function totalStudyHours(data, seed) {
  const drillMins = sum(data.drills, (d) => d.minutes);
  let lessonHrs = 0;
  Object.entries(data.progress.lessons || {}).forEach(([id, v]) => {
    if (v && v.done) lessonHrs += lessonHours(seed, id);
  });
  return drillMins / 60 + lessonHrs;
}

export function studyStatsForWeek(data, seed, ws) {
  const we = weekEnd(ws);
  const dr = drillsInRange(data, ws, we);
  const ls = lessonsDoneInRange(data, seed, ws, we);
  const drillMins = sum(dr, (d) => d.minutes);
  const lessonHrs = sum(ls, (l) => l.hours);
  return {
    drillMins,
    drillCount: dr.length,
    lessonCount: ls.length,
    lessonHrs,
    totalHours: drillMins / 60 + lessonHrs,
  };
}

export function moveUpStatus(user, data, seed) {
  const cur = stakeInfo(seed, user.settings.currentStake);
  const idx = seed.stakes.findIndex((s) => s.name === cur.name);
  const next = idx >= 0 && idx + 1 < seed.stakes.length ? seed.stakes[idx + 1] : null;
  const prev = idx > 0 ? seed.stakes[idx - 1] : null;
  const total = currentBankroll(user, data);
  const buyinsNow = cur.buyin > 0 ? total / cur.buyin : 0;
  const atStake = data.sessions
    .filter((s) => s.stake === cur.name)
    .slice()
    .sort((a, b) => {
      if (a.date !== b.date) return a.date < b.date ? -1 : 1;
      return String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
    });
  // Trailing window: the most recent up to 50,000 hands at the current stake.
  let remaining = 50000;
  let hands = 0;
  let bb = 0;
  let result = 0;
  for (let i = atStake.length - 1; i >= 0 && remaining > 0; i--) {
    const s = atStake[i];
    if (s.hands <= 0) continue;
    const take = Math.min(s.hands, remaining);
    const part = s.result * (take / s.hands);
    hands += take;
    bb += part / cur.bb;
    result += part;
    remaining -= take;
  }
  const trailingWR = hands > 0 ? (bb / hands) * 100 : 0;
  const thresholdNext = next ? next.buyin * 50 : null;
  const dropThreshold = cur.buyin * 30;
  return {
    cur,
    next,
    prev,
    total,
    buyinsNow,
    handsAtStake: sum(atStake, (s) => s.hands),
    trailingHands: hands,
    trailingWR,
    trailingResult: result,
    thresholdNext,
    dropThreshold,
    bankrollOk: next ? total >= thresholdNext : true,
    handsOk: hands >= 30000,
    wrOk: hands > 0 && trailingWR > 0,
    drop: total < dropThreshold,
  };
}

export function computeWeekAuto(user, data, seed, ws) {
  const we = weekEnd(ws);
  const ss = sessionsInRange(data, ws, we);
  const st = stats(ss, seed);
  const study = studyStatsForWeek(data, seed, ws);
  return {
    ws,
    we,
    sessions: ss,
    stats: st,
    study,
    avgFocus: ss.length ? sum(ss, (s) => s.focus) / ss.length : 0,
    avgTilt: ss.length ? sum(ss, (s) => s.tilt) / ss.length : 0,
    avgEnergy: ss.length ? sum(ss, (s) => s.energy) / ss.length : 0,
  };
}

export function curriculumTotals(progress, seed) {
  let lessonsDone = 0;
  let hoursDone = 0;
  let gatesDone = 0;
  let gatesTotal = 0;
  seed.stages.forEach((st) => {
    st.lessons.forEach((l) => {
      if (progress.lessons[l.id] && progress.lessons[l.id].done) {
        lessonsDone += 1;
        hoursDone += l.hours;
      }
    });
    st.gateItems.forEach((item, i) => {
      gatesTotal += 1;
      if (progress.gates[st.id] && progress.gates[st.id].checked && progress.gates[st.id].checked[i]) gatesDone += 1;
    });
  });
  return {
    lessonsDone,
    lessonsTotal: seed.totals.lessons,
    hoursDone,
    hoursTotal: seed.totals.lesson_hours,
    gatesDone,
    gatesTotal,
  };
}

export function stageStats(progress, st) {
  const lessonsDone = st.lessons.filter((l) => progress.lessons[l.id] && progress.lessons[l.id].done).length;
  const gateDone = st.gateItems.filter((item, i) => progress.gates[st.id] && progress.gates[st.id].checked && progress.gates[st.id].checked[i]).length;
  return { lessonsDone, lessonsTotal: st.lessons.length, gateDone, gatesTotal: st.gateItems.length };
}

export function stageIsComplete(progress, st) {
  const s = stageStats(progress, st);
  return s.lessonsDone === s.lessonsTotal && s.gateDone === s.gatesTotal;
}

export function bankrollSeries(user, data) {
  const start = num(user.settings.startingBankroll, 0);
  const events = [];
  data.ledger.forEach((e) => events.push({ date: e.date, delta: ledgerSigned(e), tie: 0 }));
  data.sessions.forEach((s) => events.push({ date: s.date, delta: s.result, tie: 1 }));
  events.sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    return a.tie - b.tie;
  });
  let bal = start;
  const pts = [{ date: events.length ? events[0].date : toDateStr(), value: bal, kind: 'start' }];
  events.forEach((e) => {
    bal += e.delta;
    pts.push({ date: e.date, value: bal, kind: e.tie === 0 ? 'ledger' : 'session' });
  });
  return { pts, start, eventCount: events.length };
}

export function leakById(data, id) {
  return data.leaks.find((l) => l.id === id) || null;
}

export function leakTitle(data, id) {
  const l = leakById(data, id);
  return l ? l.title : '';
}

const LEAK_ORDER = { open: 0, watching: 1, fixed: 2 };
export function leakSort(focusLeakId) {
  return (a, b) => {
    const fa = a.id === focusLeakId ? -1 : 0;
    const fb = b.id === focusLeakId ? -1 : 0;
    if (fa !== fb) return fa - fb;
    if (LEAK_ORDER[a.status] !== LEAK_ORDER[b.status]) return LEAK_ORDER[a.status] - LEAK_ORDER[b.status];
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return 0;
  };
}

// ---------------------------------------------------------------------------
// CSV
// ---------------------------------------------------------------------------
export function csvCell(v) {
  let s = v === null || v === undefined ? '' : String(v);
  if (/[",\r\n]/.test(s)) s = `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function toCSV(header, rows) {
  const lines = [header, ...rows].map((r) => r.map(csvCell).join(','));
  return `\ufeff${lines.join('\r\n')}\r\n`;
}
