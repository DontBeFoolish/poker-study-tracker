import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  addDays,
  bankrollSeries,
  byDateDesc,
  computeWeekAuto,
  curriculumTotals,
  currentBankroll,
  currentWeekStart,
  fmtMoney,
  fmtSignedMoney,
  ledgerSigned,
  leakSort,
  lessonHours,
  moveUpStatus,
  num,
  parseDate,
  round2,
  sessionBB,
  sessionBB100,
  sessionHourly,
  stageIsComplete,
  stageStats,
  stats,
  studyStatsForWeek,
  toCSV,
  toDateStr,
  totalStudyHours,
  validDateOrEmpty,
  validDateOrToday,
  weekEnd,
  weekStart,
} from '../client/src/lib/calc.js';

const seed = JSON.parse(readFileSync(fileURLToPath(new URL('../server/src/seed.json', import.meta.url)), 'utf8'));

function user(overrides = {}) {
  return {
    email: 'p@example.com',
    focusLeakId: null,
    settings: { startingBankroll: 500, currentStake: '5NL', weeklyHandsGoal: 4400, weeklySessionsGoal: 3, weeklyStudyHoursGoal: 4, ...overrides },
  };
}

function emptyData() {
  return { sessions: [], ledger: [], leaks: [], drills: [], progress: { lessons: {}, gates: {} }, reviews: [] };
}

describe('seed sanity', () => {
  it('has the expected plan shape', () => {
    expect(seed.stakes.map((s) => s.name)).toEqual(['2NL', '5NL', '10NL', '25NL', '50NL', '100NL', '200NL']);
    expect(seed.stages).toHaveLength(10);
    expect(seed.stages.reduce((n, s) => n + s.lessons.length, 0)).toBe(72);
    expect(seed.stages.reduce((n, s) => n + s.gateItems.length, 0)).toBe(45);
    expect(seed.totals.lessons).toBe(72);
    expect(seed.totals.lesson_hours).toBeCloseTo(108, 5);
    expect(seed.totals.hands_12_week_target).toBe(50000);
    expect(seed.roadmap).toHaveLength(13); // week 0 through week 12
    expect(seed.roadmap.map((r) => r.week)).toEqual(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']);
  });
});

describe('date helpers', () => {
  it('formats and parses local dates strictly', () => {
    expect(toDateStr(new Date(2026, 0, 5))).toBe('2026-01-05');
    expect(parseDate('2026-01-05')).toBeInstanceOf(Date);
    expect(parseDate('2026-02-30')).toBeNull();
    expect(parseDate('2026-13-01')).toBeNull();
    expect(parseDate('nope')).toBeNull();
    expect(validDateOrEmpty('bad')).toBe('');
    expect(validDateOrEmpty('2026-01-05')).toBe('2026-01-05');
    expect(validDateOrToday('bad')).toBe(toDateStr());
  });

  it('finds week starts on Monday and adds days across month boundaries', () => {
    expect(weekStart('2026-12-29')).toBe('2026-12-28'); // Tuesday -> Monday
    expect(weekStart('2026-12-28')).toBe('2026-12-28');
    expect(weekStart('2027-01-03')).toBe('2026-12-28'); // Sunday -> previous Monday
    expect(weekEnd('2026-12-28')).toBe('2027-01-03');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(currentWeekStart()).toBe(weekStart(toDateStr()));
  });
});

describe('number and money formatting', () => {
  it('handles parse fallbacks, negatives and rounding', () => {
    expect(num('12.5')).toBe(12.5);
    expect(num('abc', 7)).toBe(7);
    expect(round2(1.005 + 0)).toBe(1.01);
    expect(fmtMoney(1234.5)).toBe('$1,234.50');
    expect(fmtMoney(-3)).toBe('-$3.00');
    expect(fmtMoney(0)).toBe('$0.00');
    expect(fmtSignedMoney(2.5)).toBe('+$2.50');
    expect(fmtSignedMoney(-2.5)).toBe('-$2.50');
    expect(fmtSignedMoney(0)).toBe('$0.00');
  });
});

describe('session stats', () => {
  const s1 = { date: '2026-12-01', stake: '5NL', hands: 1000, minutes: 120, result: 25 }; // 50 BB = 5 bb/100
  const s2 = { date: '2026-12-02', stake: '5NL', hands: 500, minutes: 60, result: -10 }; // -20 BB

  it('computes BB, bb/100 and hourly for a session', () => {
    expect(sessionBB(s1, seed)).toBe(500); // $25 at $0.05/BB
    expect(sessionBB100(s1, seed)).toBe(50); // 500 BB / 1,000 hands
    expect(sessionHourly(s1)).toBe(12.5);
    expect(sessionBB100({ ...s1, hands: 0 }, seed)).toBe(0);
    expect(sessionHourly({ ...s1, minutes: 0 })).toBe(0);
  });

  it('aggregates counts, hands, hours, result, bb/100 and hourly', () => {
    const st = stats([s1, s2], seed);
    expect(st.count).toBe(2);
    expect(st.hands).toBe(1500);
    expect(st.hours).toBe(3);
    expect(st.result).toBe(15);
    expect(st.bb).toBe(300);
    expect(st.bb100).toBeCloseTo(20, 6);
    expect(st.hourly).toBe(5);
    expect(stats([], seed)).toMatchObject({ count: 0, hands: 0, result: 0, bb100: 0, hourly: 0 });
  });

  it('sorts sessions newest first', () => {
    const list = [s1, s2].sort(byDateDesc);
    expect(list.map((s) => s.date)).toEqual(['2026-12-02', '2026-12-01']);
  });
});

describe('bankroll', () => {
  it('signs ledger entries and sums starting bankroll + ledger + sessions', () => {
    expect(ledgerSigned({ type: 'deposit', amount: 100 })).toBe(100);
    expect(ledgerSigned({ type: 'withdrawal', amount: 40 })).toBe(-40);
    expect(ledgerSigned({ type: 'adjustment', amount: -5 })).toBe(-5);
    const data = {
      ...emptyData(),
      ledger: [
        { date: '2026-12-01', type: 'deposit', amount: 100 },
        { date: '2026-12-02', type: 'withdrawal', amount: 30 },
      ],
      sessions: [{ date: '2026-12-03', result: 12.5 }, { date: '2026-12-04', result: -2.5 }],
    };
    expect(currentBankroll(user(), data)).toBe(580);
  });

  it('builds a date-ordered curve with ledger before sessions on the same day', () => {
    const data = {
      ...emptyData(),
      ledger: [{ date: '2026-12-02', type: 'deposit', amount: 100 }],
      sessions: [
        { date: '2026-12-01', result: -10 },
        { date: '2026-12-02', result: 20 },
      ],
    };
    const series = bankrollSeries(user({ startingBankroll: 500 }), data);
    expect(series.eventCount).toBe(3);
    expect(series.start).toBe(500);
    expect(series.pts.map((p) => p.value)).toEqual([500, 490, 590, 610]);
    expect(series.pts.map((p) => p.kind)).toEqual(['start', 'session', 'ledger', 'session']);
    const empty = bankrollSeries(user({ startingBankroll: 500 }), emptyData());
    expect(empty.eventCount).toBe(0);
    expect(empty.pts).toHaveLength(1);
    expect(empty.pts[0].value).toBe(500);
  });
});

describe('move-up / move-down rules', () => {
  it('reports thresholds for the current stake', () => {
    const mu = moveUpStatus(user(), emptyData(), seed);
    expect(mu.cur.name).toBe('5NL');
    expect(mu.next.name).toBe('10NL');
    expect(mu.thresholdNext).toBe(500); // 50 x $10
    expect(mu.dropThreshold).toBe(150); // 30 x $5
    expect(mu.bankrollOk).toBe(true); // 500 >= 500
    expect(mu.handsOk).toBe(false);
    expect(mu.drop).toBe(false);
  });

  it('uses a trailing window of at most 50k hands and flags the move-down rule', () => {
    const sessions = [
      { date: '2026-10-01', stake: '5NL', hands: 30000, minutes: 100, result: 300, createdAt: '1' }, // +200 bb ... 100 bb/100
      { date: '2026-11-01', stake: '5NL', hands: 30000, minutes: 100, result: -600, createdAt: '2' }, // -1200 bb
      { date: '2026-12-01', stake: '10NL', hands: 10000, minutes: 100, result: 500, createdAt: '3' }, // other stake excluded
    ];
    const data = { ...emptyData(), sessions };
    const mu = moveUpStatus(user(), data, seed);
    // Bankroll = 500 + 300 - 600 + 500 = 700. The 10NL session is excluded from the 5NL sample.
    // Trailing 50k of the 60k 5NL hands: all of Nov (-600 = -12,000 bb) plus 20k of Oct
    // (300 * 20/30 = +200 = +4,000 bb) = -8,000 bb / 50,000 hands = -16 bb/100.
    expect(mu.trailingHands).toBe(50000);
    expect(mu.trailingResult).toBe(-400);
    expect(mu.bankrollOk).toBe(true);
    expect(mu.handsOk).toBe(true);
    expect(mu.trailingWR).toBeCloseTo(-16, 6);
    expect(mu.wrOk).toBe(false);

    const low = moveUpStatus(user(), { ...emptyData(), ledger: [{ date: '2026-12-01', type: 'withdrawal', amount: 400 }] }, seed);
    expect(low.total).toBe(100);
    expect(low.drop).toBe(true);
  });

  it('handles the top stake with no next stake', () => {
    const mu = moveUpStatus(user({ currentStake: '200NL' }), emptyData(), seed);
    expect(mu.next).toBeNull();
    expect(mu.thresholdNext).toBeNull();
    expect(mu.bankrollOk).toBe(true);
    expect(mu.drop).toBe(true); // 500 < 30 x 200
    const fifty = moveUpStatus(user({ currentStake: '50NL' }), emptyData(), seed);
    expect(fifty.next.name).toBe('100NL');
    expect(fifty.thresholdNext).toBe(5000);
  });
});

describe('study time and weekly auto stats', () => {
  const firstLesson = seed.stages[0].lessons[0];
  const secondLesson = seed.stages[1].lessons[0];
  const data = {
    ...emptyData(),
    sessions: [
      { date: '2026-12-28', stake: '5NL', hands: 500, minutes: 60, result: 5, focus: 4, tilt: 1, energy: 5, createdAt: 'a' },
      { date: '2027-01-03', stake: '5NL', hands: 300, minutes: 30, result: -3, focus: 2, tilt: 3, energy: 3, createdAt: 'b' },
      { date: '2027-01-04', stake: '5NL', hands: 900, minutes: 90, result: 9, focus: 5, tilt: 1, energy: 4, createdAt: 'c' }, // next week
    ],
    drills: [
      { date: '2026-12-29', minutes: 30, score: 80 },
      { date: '2027-01-05', minutes: 15, score: 90 },
    ],
    progress: {
      lessons: {
        [firstLesson.id]: { done: true, date: '2026-12-30', note: '' },
        [secondLesson.id]: { done: true, date: '2027-01-06', note: '' },
      },
      gates: {},
    },
  };

  it('looks up lesson hours from the seed', () => {
    expect(lessonHours(seed, firstLesson.id)).toBe(firstLesson.hours);
    expect(lessonHours(seed, 'nope')).toBe(0);
  });

  it('counts lesson hours and drill minutes toward study time', () => {
    expect(totalStudyHours(data, seed)).toBeCloseTo(firstLesson.hours + secondLesson.hours + 45 / 60, 6);
    const w = studyStatsForWeek(data, seed, '2026-12-28');
    expect(w.drillCount).toBe(1);
    expect(w.lessonCount).toBe(1);
    expect(w.drillMins).toBe(30);
    expect(w.lessonHrs).toBe(firstLesson.hours);
    expect(w.totalHours).toBeCloseTo(firstLesson.hours + 0.5, 6);
    const empty = studyStatsForWeek(data, seed, '2025-01-06');
    expect(empty.totalHours).toBe(0);
  });

  it('computes the weekly review snapshot', () => {
    const wk = computeWeekAuto(user(), data, seed, '2026-12-28');
    expect(wk.we).toBe('2027-01-03');
    expect(wk.sessions).toHaveLength(2);
    expect(wk.stats.hands).toBe(800);
    expect(wk.stats.result).toBe(2);
    expect(wk.avgFocus).toBeCloseTo(3, 6);
    expect(wk.avgTilt).toBeCloseTo(2, 6);
    expect(wk.avgEnergy).toBeCloseTo(4, 6);
  });
});

describe('curriculum totals and leaks ordering', () => {
  it('counts lessons, hours, gates and stage completion', () => {
    const st = seed.stages[0];
    const data = { ...emptyData() };
    st.lessons.forEach((l) => {
      data.progress.lessons[l.id] = { done: true, note: '', date: '2026-12-29' };
    });
    st.gateItems.forEach((_, i) => {
      data.progress.gates[st.id] = { checked: { ...(data.progress.gates[st.id] || { checked: {} }).checked, [i]: true }, notes: '' };
    });
    const t = curriculumTotals(data.progress, seed);
    expect(t.lessonsDone).toBe(st.lessons.length);
    expect(t.hoursDone).toBeCloseTo(st.lessonHours, 6);
    expect(t.gatesDone).toBe(st.gateItems.length);
    expect(t.gatesTotal).toBe(45);
    expect(t.lessonsTotal).toBe(72);
    expect(t.hoursTotal).toBeCloseTo(108, 6);
    expect(stageStats(data.progress, st)).toEqual({
      lessonsDone: st.lessons.length,
      lessonsTotal: st.lessons.length,
      gateDone: st.gateItems.length,
      gatesTotal: st.gateItems.length,
    });
    expect(stageIsComplete(data.progress, st)).toBe(true);
    expect(stageIsComplete(emptyData().progress, st)).toBe(false);
  });

  it('sorts the focused leak first, then open, watching, fixed, then newest', () => {
    const leaks = [
      { id: 'a', status: 'fixed', date: '2026-12-01' },
      { id: 'b', status: 'watching', date: '2026-12-05' },
      { id: 'c', status: 'open', date: '2026-12-02' },
      { id: 'd', status: 'open', date: '2026-12-04' },
    ];
    expect(leaks.slice().sort(leakSort(null)).map((l) => l.id)).toEqual(['d', 'c', 'b', 'a']);
    expect(leaks.slice().sort(leakSort('a')).map((l) => l.id)).toEqual(['a', 'd', 'c', 'b']);
  });
});

describe('CSV escaping', () => {
  it('writes a BOM, CRLF rows and quotes cells with commas/quotes/newlines', () => {
    const csv = toCSV(['name', 'notes'], [['Plain', 'no, "quotes"\nhere'], ['x', null]]);
    expect(csv.startsWith('\ufeffname,notes\r\n')).toBe(true);
    expect(csv).toContain('Plain,"no, ""quotes""\nhere"\r\n');
    expect(csv.endsWith('x,\r\n')).toBe(true);
  });
});
