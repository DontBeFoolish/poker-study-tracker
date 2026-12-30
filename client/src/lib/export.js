import { leakTitle, sortByDateAsc, toCSV, toDateStr } from './calc.js';

export function download(filename, text, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadJSONBackup(payload) {
  const stamp = toDateStr();
  download(`poker-study-backup-${stamp}.json`, `${JSON.stringify(payload, null, 2)}\n`, 'application/json');
}

export function exportSessionsCSV(data) {
  const rows = data.sessions
    .slice()
    .sort(sortByDateAsc)
    .map((s) => [s.date, s.stake, s.tables, s.hands, s.minutes, s.result, s.energy, s.tilt, s.focus, s.reviewed, leakTitle(data, s.leakId), s.notes]);
  download(
    `poker-sessions-${toDateStr()}.csv`,
    toCSV(
      ['date', 'stake', 'tables', 'hands', 'minutes', 'result_usd', 'energy_1_5', 'tilt_1_5', 'focus_1_5', 'hands_reviewed', 'leak_focus', 'notes'],
      rows
    ),
    'text/csv;charset=utf-8'
  );
  return data.sessions.length;
}

export function exportLeaksCSV(data) {
  const rows = data.leaks
    .slice()
    .sort(sortByDateAsc)
    .map((l) => [l.date, l.title, l.status, l.evidence, l.cost, l.drill, l.reviewDate, l.notes]);
  download(
    `poker-leaks-${toDateStr()}.csv`,
    toCSV(['date', 'title', 'status', 'pattern_evidence', 'estimated_cost', 'drill', 'review_date', 'notes'], rows),
    'text/csv;charset=utf-8'
  );
  return data.leaks.length;
}

export function exportDrillsCSV(data) {
  const rows = data.drills
    .slice()
    .sort(sortByDateAsc)
    .map((d) => [d.date, d.type, d.name, d.minutes, d.score === null || d.score === undefined ? '' : d.score, d.notes]);
  download(
    `poker-drills-${toDateStr()}.csv`,
    toCSV(['date', 'type', 'name', 'minutes', 'score_0_100', 'notes'], rows),
    'text/csv;charset=utf-8'
  );
  return data.drills.length;
}

export function exportReviewsCSV(data) {
  const rows = data.reviews
    .slice()
    .sort((a, b) => (a.weekOf < b.weekOf ? -1 : 1))
    .map((r) => [r.weekOf, r.hands, r.sessions, r.studyHours, r.result, r.processScore, r.biggestWin, r.biggestLeak, r.nextFocus, r.notes]);
  download(
    `poker-weekly-reviews-${toDateStr()}.csv`,
    toCSV(['week_of', 'hands', 'sessions', 'study_hours', 'result_usd', 'process_1_5', 'biggest_win', 'biggest_leak', 'next_focus', 'notes'], rows),
    'text/csv;charset=utf-8'
  );
  return data.reviews.length;
}
