import { Router } from 'express';
import { z } from 'zod';
import { AppError, ah } from '../errors.js';
import { GATE_COUNTS, LESSON_IDS } from '../curriculum.js';
import { DEFAULT_SETTINGS, STAKE_NAMES } from '../constants.js';
import { publicUser, settingsOf } from '../models/User.js';
import { Session } from '../models/Session.js';
import { LedgerEntry } from '../models/LedgerEntry.js';
import { Leak } from '../models/Leak.js';
import { DrillLog } from '../models/DrillLog.js';
import { Progress } from '../models/Progress.js';
import { WeeklyReview } from '../models/WeeklyReview.js';
import {
  gateProgressSchema,
  lessonProgressSchema,
  ledgerSchema,
  leakSchema,
  drillSchema,
  profileSchema,
  reviewSchema,
  sessionSchema,
} from '../schemas.js';
import { isDateStr, isObjectId, parse } from '../validate.js';
import {
  presentDrill,
  presentLedger,
  presentLeak,
  presentProgress,
  presentReview,
  presentSession,
} from '../presenters.js';

const router = Router();

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------
function round2(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

/** Monday (YYYY-MM-DD) of the week containing dateStr, computed in UTC. */
function weekStartOf(dateStr) {
  const d = new Date(`${dateStr}T00:00:00.000Z`);
  const diff = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - diff);
  return d.toISOString().slice(0, 10);
}

function idOr404(id, label = 'Record') {
  if (!isObjectId(id)) throw new AppError(404, `${label} not found`);
  return id;
}

async function findOwnedLeak(userId, leakId) {
  if (!leakId) return null;
  if (!isObjectId(leakId)) throw new AppError(400, 'Leak focus not found');
  const leak = await Leak.findOne({ _id: leakId, userId });
  if (!leak) throw new AppError(400, 'Leak focus not found');
  return leak;
}

const LEAK_ORDER = { open: 0, watching: 1, fixed: 2 };

function sortLeaks(list) {
  return list.slice().sort((a, b) => {
    const oa = LEAK_ORDER[a.status] ?? 9;
    const ob = LEAK_ORDER[b.status] ?? 9;
    if (oa !== ob) return oa - ob;
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return String(a._id).localeCompare(String(b._id));
  });
}

/** Keep the weekly focus on a non-fixed leak, or pick the next open/watching one. */
async function pickFocusLeak(user) {
  const leaks = await Leak.find({ userId: user._id });
  const current = user.focusLeakId ? leaks.find((l) => String(l._id) === String(user.focusLeakId)) : null;
  if (current && current.status !== 'fixed') return user.focusLeakId;
  const next = sortLeaks(leaks.filter((l) => l.status !== 'fixed'))[0] || null;
  const nextId = next ? next._id : null;
  const changed = String(user.focusLeakId || '') !== String(nextId || '');
  user.focusLeakId = nextId;
  if (changed && user.isNew === false) await user.save();
  return nextId;
}

async function loadBootstrap(user) {
  await pickFocusLeak(user);
  const [sessions, ledger, leaks, drills, progress, reviews] = await Promise.all([
    Session.find({ userId: user._id }).sort({ date: -1, createdAt: -1 }),
    LedgerEntry.find({ userId: user._id }).sort({ date: -1, createdAt: -1 }),
    Leak.find({ userId: user._id }).sort({ date: -1, createdAt: -1 }),
    DrillLog.find({ userId: user._id }).sort({ date: -1, createdAt: -1 }),
    Progress.findOne({ userId: user._id }),
    WeeklyReview.find({ userId: user._id }).sort({ weekOf: -1 }),
  ]);
  return {
    user: publicUser(user),
    sessions: sessions.map(presentSession),
    ledger: ledger.map(presentLedger),
    leaks: leaks.map(presentLeak),
    drills: drills.map(presentDrill),
    progress: presentProgress(progress),
    reviews: reviews.map(presentReview),
  };
}

// ---------------------------------------------------------------------------
// Bootstrap (everything the app needs on load)
// ---------------------------------------------------------------------------
router.get(
  '/bootstrap',
  ah(async (req, res) => {
    res.json(await loadBootstrap(req.user));
  })
);

// ---------------------------------------------------------------------------
// Sessions
// ---------------------------------------------------------------------------
router.post(
  '/sessions',
  ah(async (req, res) => {
    const data = parse(sessionSchema, req.body);
    if (data.leakId) await findOwnedLeak(req.user._id, data.leakId);
    const doc = await Session.create({
      ...data,
      leakId: data.leakId || null,
      result: round2(data.result),
      userId: req.user._id,
    });
    res.status(201).json({ session: presentSession(doc) });
  })
);

router.put(
  '/sessions/:id',
  ah(async (req, res) => {
    const id = idOr404(req.params.id, 'Session');
    const data = parse(sessionSchema, req.body);
    if (data.leakId) await findOwnedLeak(req.user._id, data.leakId);
    const doc = await Session.findOneAndUpdate(
      { _id: id, userId: req.user._id },
      { ...data, leakId: data.leakId || null, result: round2(data.result) },
      { returnDocument: 'after', runValidators: true }
    );
    if (!doc) throw new AppError(404, 'Session not found');
    res.json({ session: presentSession(doc) });
  })
);

router.delete(
  '/sessions/:id',
  ah(async (req, res) => {
    const id = idOr404(req.params.id, 'Session');
    const doc = await Session.findOneAndDelete({ _id: id, userId: req.user._id });
    if (!doc) throw new AppError(404, 'Session not found');
    res.json({ ok: true });
  })
);

// ---------------------------------------------------------------------------
// Ledger
// ---------------------------------------------------------------------------
router.post(
  '/ledger',
  ah(async (req, res) => {
    const data = parse(ledgerSchema, req.body);
    const amount = data.type === 'adjustment' ? round2(data.amount) : Math.abs(round2(data.amount));
    if (amount === 0) throw new AppError(400, 'Amount cannot be zero');
    const doc = await LedgerEntry.create({ ...data, amount, userId: req.user._id });
    res.status(201).json({ entry: presentLedger(doc) });
  })
);

router.delete(
  '/ledger/:id',
  ah(async (req, res) => {
    const id = idOr404(req.params.id, 'Ledger entry');
    const doc = await LedgerEntry.findOneAndDelete({ _id: id, userId: req.user._id });
    if (!doc) throw new AppError(404, 'Ledger entry not found');
    res.json({ ok: true });
  })
);

// ---------------------------------------------------------------------------
// Leaks
// ---------------------------------------------------------------------------
router.post(
  '/leaks',
  ah(async (req, res) => {
    const data = parse(leakSchema, req.body);
    const doc = await Leak.create({ ...data, userId: req.user._id });
    if (doc.status !== 'fixed' && !req.user.focusLeakId) {
      req.user.focusLeakId = doc._id;
      await req.user.save();
    }
    const focusLeakId = await pickFocusLeak(req.user);
    res.status(201).json({ leak: presentLeak(doc), focusLeakId: focusLeakId ? String(focusLeakId) : null });
  })
);

router.put(
  '/leaks/:id',
  ah(async (req, res) => {
    const id = idOr404(req.params.id, 'Leak');
    const data = parse(leakSchema, req.body);
    const doc = await Leak.findOneAndUpdate(
      { _id: id, userId: req.user._id },
      data,
      { returnDocument: 'after', runValidators: true }
    );
    if (!doc) throw new AppError(404, 'Leak not found');
    const focusLeakId = await pickFocusLeak(req.user);
    res.json({ leak: presentLeak(doc), focusLeakId: focusLeakId ? String(focusLeakId) : null });
  })
);

router.delete(
  '/leaks/:id',
  ah(async (req, res) => {
    const id = idOr404(req.params.id, 'Leak');
    const doc = await Leak.findOneAndDelete({ _id: id, userId: req.user._id });
    if (!doc) throw new AppError(404, 'Leak not found');
    if (String(req.user.focusLeakId || '') === String(id)) {
      req.user.focusLeakId = null;
      await req.user.save();
    }
    const focusLeakId = await pickFocusLeak(req.user);
    res.json({ ok: true, focusLeakId: focusLeakId ? String(focusLeakId) : null });
  })
);

// ---------------------------------------------------------------------------
// Drills
// ---------------------------------------------------------------------------
router.post(
  '/drills',
  ah(async (req, res) => {
    const data = parse(drillSchema, req.body);
    const doc = await DrillLog.create({ ...data, userId: req.user._id });
    res.status(201).json({ drill: presentDrill(doc) });
  })
);

router.put(
  '/drills/:id',
  ah(async (req, res) => {
    const id = idOr404(req.params.id, 'Drill');
    const data = parse(drillSchema, req.body);
    const doc = await DrillLog.findOneAndUpdate(
      { _id: id, userId: req.user._id },
      data,
      { returnDocument: 'after', runValidators: true }
    );
    if (!doc) throw new AppError(404, 'Drill not found');
    res.json({ drill: presentDrill(doc) });
  })
);

router.delete(
  '/drills/:id',
  ah(async (req, res) => {
    const id = idOr404(req.params.id, 'Drill');
    const doc = await DrillLog.findOneAndDelete({ _id: id, userId: req.user._id });
    if (!doc) throw new AppError(404, 'Drill not found');
    res.json({ ok: true });
  })
);

// ---------------------------------------------------------------------------
// Curriculum progress
// ---------------------------------------------------------------------------
const lessonPatchSchema = z
  .object({
    done: z.boolean().optional(),
    note: z.string().max(10000).optional(),
    date: z.union([z.literal(''), z.string().refine(isDateStr, 'Use a valid YYYY-MM-DD date')]).optional(),
  })
  .refine((v) => v.done !== undefined || v.note !== undefined, 'Nothing to update');

router.put(
  '/progress/lessons/:lessonId',
  ah(async (req, res) => {
    const lessonId = req.params.lessonId;
    if (!LESSON_IDS.has(lessonId)) throw new AppError(404, 'Unknown lesson');
    const body = parse(lessonPatchSchema, req.body);
    let progress = await Progress.findOne({ userId: req.user._id });
    if (!progress) progress = new Progress({ userId: req.user._id, lessons: [], gates: [] });
    let entry = progress.lessons.find((l) => l.lessonId === lessonId);
    if (!entry) {
      progress.lessons.push({ lessonId, done: false, note: '', date: '' });
      entry = progress.lessons[progress.lessons.length - 1];
    }
    if (body.done !== undefined) {
      entry.done = body.done;
      if (body.done) entry.date = body.date || entry.date || todayStr();
      else entry.date = '';
    }
    if (body.note !== undefined) entry.note = body.note;
    await progress.save();
    res.json({ lesson: { lessonId, done: entry.done, note: entry.note || '', date: entry.date || '' } });
  })
);

router.put(
  '/progress/gates/:stageId',
  ah(async (req, res) => {
    const stageId = req.params.stageId;
    if (!(stageId in GATE_COUNTS)) throw new AppError(404, 'Unknown stage');
    const count = GATE_COUNTS[stageId];
    const body = parse(gateProgressSchema, req.body);
    let progress = await Progress.findOne({ userId: req.user._id });
    if (!progress) progress = new Progress({ userId: req.user._id, lessons: [], gates: [] });
    let gate = progress.gates.find((g) => g.stageId === stageId);
    if (!gate) {
      progress.gates.push({ stageId, checked: [], notes: '' });
      gate = progress.gates[progress.gates.length - 1];
    }
    const current = new Set((gate.checked || []).map(Number).filter((i) => Number.isInteger(i) && i >= 0 && i < count));
    if (body.checked) {
      for (const [key, value] of Object.entries(body.checked)) {
        if (!/^\d+$/.test(key)) continue;
        const idx = Number(key);
        if (idx < 0 || idx >= count) continue;
        if (value === true) current.add(idx);
        else if (value === false) current.delete(idx);
      }
    }
    if (body.notes !== undefined) gate.notes = body.notes;
    gate.checked = Array.from(current).sort((a, b) => a - b);
    await progress.save();
    const checkedMap = {};
    for (const idx of gate.checked) checkedMap[String(idx)] = true;
    res.json({ stageId, gate: { checked: checkedMap, notes: gate.notes || '' } });
  })
);

// ---------------------------------------------------------------------------
// Weekly reviews
// ---------------------------------------------------------------------------
router.put(
  '/reviews/:weekOf',
  ah(async (req, res) => {
    const rawWeek = req.params.weekOf;
    if (!isDateStr(rawWeek)) throw new AppError(400, 'Use a valid YYYY-MM-DD week');
    const weekOf = weekStartOf(rawWeek);
    const data = parse(reviewSchema, req.body);
    const doc = await WeeklyReview.findOneAndUpdate(
      { userId: req.user._id, weekOf },
      { ...data, weekOf, userId: req.user._id, savedAt: new Date() },
      { returnDocument: 'after', upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );
    res.json({ review: presentReview(doc) });
  })
);

router.delete(
  '/reviews/:weekOf',
  ah(async (req, res) => {
    const rawWeek = req.params.weekOf;
    if (!isDateStr(rawWeek)) throw new AppError(400, 'Use a valid YYYY-MM-DD week');
    const weekOf = weekStartOf(rawWeek);
    const doc = await WeeklyReview.findOneAndDelete({ userId: req.user._id, weekOf });
    if (!doc) throw new AppError(404, 'Weekly review not found');
    res.json({ ok: true });
  })
);

// ---------------------------------------------------------------------------
// Profile (settings + weekly focus)
// ---------------------------------------------------------------------------
router.patch(
  '/profile',
  ah(async (req, res) => {
    const body = parse(profileSchema, req.body);
    if (body.settings) {
      const next = { ...settingsOf(req.user), ...body.settings };
      next.startingBankroll = round2(next.startingBankroll);
      req.user.settings = next;
    }
    if (body.focusLeakId !== undefined) {
      if (body.focusLeakId === null) {
        req.user.focusLeakId = null;
      } else {
        const leak = await findOwnedLeak(req.user._id, body.focusLeakId);
        if (leak.status === 'fixed') throw new AppError(400, 'Reopen the leak before focusing on it.');
        req.user.focusLeakId = leak._id;
      }
    }
    await req.user.save();
    await pickFocusLeak(req.user);
    res.json({ user: publicUser(req.user) });
  })
);

// ---------------------------------------------------------------------------
// Export / import / reset
// ---------------------------------------------------------------------------
router.get(
  '/export',
  ah(async (req, res) => {
    const data = await loadBootstrap(req.user);
    const lessons = {};
    for (const [id, v] of Object.entries(data.progress.lessons)) {
      lessons[id] = { done: !!v.done, note: v.note || '', date: v.date || '' };
    }
    const gates = {};
    for (const [sid, g] of Object.entries(data.progress.gates)) {
      const checked = {};
      for (const [idx, on] of Object.entries(g.checked || {})) if (on) checked[idx] = true;
      gates[sid] = { checked, notes: g.notes || '' };
    }
    res.json({
      app: 'poker-study-tracker',
      version: 2,
      exportedAt: new Date().toISOString(),
      data: {
        version: 1,
        activeTab: 'dashboard',
        settings: data.user.settings,
        focusLeakId: data.user.focusLeakId,
        ledger: data.ledger.map(({ id, date, type, amount, note }) => ({ id, date, type, amount, note })),
        sessions: data.sessions.map(({ id, date, stake, tables, hands, minutes, result, energy, tilt, focus, reviewed, leakId, notes, createdAt }) => ({
          id, date, stake, tables, hands, minutes, result, energy, tilt, focus, reviewed, leakId: leakId || '', notes, createdAt,
        })),
        leaks: data.leaks.map(({ id, date, title, evidence, cost, drill, status, reviewDate, notes, createdAt }) => ({
          id, date, title, evidence, cost, drill, status, reviewDate, notes, createdAt,
        })),
        drills: data.drills.map(({ id, date, type, name, minutes, score, notes, createdAt }) => ({
          id, date, type, name, minutes, score, notes, createdAt,
        })),
        lessons,
        gates,
        weeklyReviews: data.reviews.map(({ id, weekOf, hands, sessions, studyHours, result, processScore, biggestWin, biggestLeak, nextFocus, notes, savedAt }) => ({
          id, weekOf, hands, sessions, studyHours, result, processScore, biggestWin, biggestLeak, nextFocus, notes, savedAt,
        })),
      },
    });
  })
);

// ---- Import helpers -------------------------------------------------------
const arr = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object' && !Array.isArray(x)) : []);
const int = (v, fallback = 0) => {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : fallback;
};
const num = (v, fallback = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
};
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const str = (v, max) => String(v === null || v === undefined ? '' : v).slice(0, max);
const cleanDate = (v) => (isDateStr(String(v || '')) ? String(v) : todayStr());
const cleanOptDate = (v) => (isDateStr(String(v || '')) ? String(v) : '');
router.post(
  '/import',
  ah(async (req, res) => {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new AppError(400, 'Unrecognised backup file');
    const incoming = body.data && typeof body.data === 'object' && !Array.isArray(body.data) ? body.data : body;
    if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) {
      throw new AppError(400, 'Unrecognised backup file');
    }
    if (
      !Array.isArray(incoming.sessions) &&
      !Array.isArray(incoming.leaks) &&
      !Array.isArray(incoming.drills) &&
      !Array.isArray(incoming.ledger) &&
      !Array.isArray(incoming.weeklyReviews) &&
      !incoming.lessons &&
      !incoming.gates &&
      !incoming.settings
    ) {
      throw new AppError(400, 'Unrecognised backup file — no tracker data found');
    }

    const userId = req.user._id;
    const settingsIn = incoming.settings && typeof incoming.settings === 'object' ? incoming.settings : {};
    const nonNeg = (v, fallback) => {
      if (v === '' || v === null || v === undefined || typeof v === 'boolean') return fallback;
      const n = Number(v);
      return Number.isFinite(n) && n >= 0 ? n : fallback;
    };
    const settings = {
      startingBankroll: round2(nonNeg(settingsIn.startingBankroll, DEFAULT_SETTINGS.startingBankroll)),
      currentStake: STAKE_NAMES.includes(settingsIn.currentStake) ? settingsIn.currentStake : DEFAULT_SETTINGS.currentStake,
      weeklyHandsGoal: Math.round(nonNeg(settingsIn.weeklyHandsGoal, DEFAULT_SETTINGS.weeklyHandsGoal)),
      weeklySessionsGoal: Math.max(1, Math.round(nonNeg(settingsIn.weeklySessionsGoal, DEFAULT_SETTINGS.weeklySessionsGoal))),
      weeklyStudyHoursGoal: nonNeg(settingsIn.weeklyStudyHoursGoal, DEFAULT_SETTINGS.weeklyStudyHoursGoal),
    };

    const rawLeaks = arr(incoming.leaks).slice(0, 5000);
    const rawSessions = arr(incoming.sessions).slice(0, 50000);
    const rawLedger = arr(incoming.ledger).slice(0, 20000);
    const rawDrills = arr(incoming.drills).slice(0, 20000);
    const rawReviews = arr(incoming.weeklyReviews).slice(0, 5000);

    // Replace everything for this user.
    await Promise.all([
      Session.deleteMany({ userId }),
      LedgerEntry.deleteMany({ userId }),
      Leak.deleteMany({ userId }),
      DrillLog.deleteMany({ userId }),
      WeeklyReview.deleteMany({ userId }),
      Progress.deleteMany({ userId }),
    ]);

    // Leaks first so sessions can remap their old leak ids.
    const leakIdMap = new Map();
    const createdLeaks = [];
    for (const l of rawLeaks) {
      const title = str(l.title, 160).trim();
      if (!title) continue;
      const doc = await Leak.create({
        userId,
        date: cleanDate(l.date),
        title,
        evidence: str(l.evidence, 5000),
        cost: str(l.cost, 160),
        drill: str(l.drill, 5000),
        status: ['open', 'watching', 'fixed'].includes(l.status) ? l.status : 'open',
        reviewDate: cleanOptDate(l.reviewDate),
        notes: str(l.notes, 600),
      });
      if (l.id) leakIdMap.set(String(l.id), doc._id);
      createdLeaks.push(doc);
    }

    const sessions = [];
    for (const s of rawSessions) {
      sessions.push({
        userId,
        date: cleanDate(s.date),
        stake: STAKE_NAMES.includes(s.stake) ? s.stake : settings.currentStake,
        tables: clamp(int(s.tables, 3), 1, 12),
        hands: Math.max(0, int(s.hands, 0)),
        minutes: Math.max(0, int(s.minutes, 0)),
        result: round2(num(s.result, 0)),
        energy: clamp(int(s.energy, 3), 1, 5),
        tilt: clamp(int(s.tilt, 1), 1, 5),
        focus: clamp(int(s.focus, 3), 1, 5),
        reviewed: Math.max(0, int(s.reviewed, 0)),
        leakId: s.leakId && leakIdMap.has(String(s.leakId)) ? leakIdMap.get(String(s.leakId)) : null,
        notes: str(s.notes, 5000),
      });
    }
    if (sessions.length) await Session.insertMany(sessions);

    const ledger = [];
    for (const e of rawLedger) {
      const type = ['deposit', 'withdrawal', 'adjustment'].includes(e.type) ? e.type : 'adjustment';
      const amount = type === 'adjustment' ? round2(num(e.amount, 0)) : Math.abs(round2(num(e.amount, 0)));
      if (amount === 0) continue;
      ledger.push({ userId, date: cleanDate(e.date), type, amount, note: str(e.note, 300) });
    }
    if (ledger.length) await LedgerEntry.insertMany(ledger);

    const drills = [];
    for (const d of rawDrills) {
      const name = str(d.name, 160).trim();
      if (!name) continue;
      const hasScore = d.score !== '' && d.score !== null && d.score !== undefined;
      drills.push({
        userId,
        date: cleanDate(d.date),
        type: str(d.type, 80).trim() || 'Other',
        name,
        minutes: Math.max(0, int(d.minutes, 0)),
        score: hasScore ? clamp(int(d.score, 0), 0, 100) : null,
        notes: str(d.notes, 3000),
      });
    }
    if (drills.length) await DrillLog.insertMany(drills);

    // Progress
    const lessons = [];
    if (incoming.lessons && typeof incoming.lessons === 'object' && !Array.isArray(incoming.lessons)) {
      for (const [lessonId, v] of Object.entries(incoming.lessons)) {
        if (!LESSON_IDS.has(lessonId) || !v || typeof v !== 'object') continue;
        const done = !!v.done;
        lessons.push({
          lessonId,
          done,
          note: str(v.note, 10000),
          date: done ? cleanDate(v.date) : '',
        });
      }
    }
    const gates = [];
    if (incoming.gates && typeof incoming.gates === 'object' && !Array.isArray(incoming.gates)) {
      for (const [stageId, g] of Object.entries(incoming.gates)) {
        if (!(stageId in GATE_COUNTS) || !g || typeof g !== 'object') continue;
        const count = GATE_COUNTS[stageId];
        const checked = new Set();
        if (g.checked && typeof g.checked === 'object') {
          for (const [idx, on] of Object.entries(g.checked)) {
            const n = Number(idx);
            if (on && Number.isInteger(n) && n >= 0 && n < count) checked.add(n);
          }
        }
        gates.push({ stageId, checked: Array.from(checked).sort((a, b) => a - b), notes: str(g.notes, 10000) });
      }
    }
    if (lessons.length || gates.length) {
      await Progress.create({ userId, lessons, gates });
    }

    // Weekly reviews (one per week; last one wins)
    const byWeek = new Map();
    for (const r of rawReviews) {
      const rawWeek = String(r.weekOf || '');
      if (!isDateStr(rawWeek) || !str(r.nextFocus, 5000).trim()) continue;
      const weekOf = weekStartOf(rawWeek);
      byWeek.set(weekOf, {
        userId,
        weekOf,
        hands: Math.max(0, int(r.hands, 0)),
        sessions: Math.max(0, int(r.sessions, 0)),
        studyHours: Math.max(0, num(r.studyHours, 0)),
        result: round2(num(r.result, 0)),
        processScore: clamp(int(r.processScore, 3), 1, 5),
        biggestWin: str(r.biggestWin, 5000),
        biggestLeak: str(r.biggestLeak, 5000),
        nextFocus: str(r.nextFocus, 5000).trim(),
        notes: str(r.notes, 5000),
        savedAt: r.savedAt && !Number.isNaN(new Date(r.savedAt).getTime()) ? new Date(r.savedAt) : new Date(),
      });
    }
    if (byWeek.size) await WeeklyReview.insertMany(Array.from(byWeek.values()));

    // Focus
    req.user.settings = settings;
    req.user.focusLeakId = incoming.focusLeakId && leakIdMap.has(String(incoming.focusLeakId))
      ? leakIdMap.get(String(incoming.focusLeakId))
      : null;
    await req.user.save();
    await pickFocusLeak(req.user);

    res.json(await loadBootstrap(req.user));
  })
);

router.delete(
  '/data',
  ah(async (req, res) => {
    const userId = req.user._id;
    await Promise.all([
      Session.deleteMany({ userId }),
      LedgerEntry.deleteMany({ userId }),
      Leak.deleteMany({ userId }),
      DrillLog.deleteMany({ userId }),
      WeeklyReview.deleteMany({ userId }),
      Progress.deleteMany({ userId }),
    ]);
    req.user.settings = { ...DEFAULT_SETTINGS };
    req.user.focusLeakId = null;
    await req.user.save();
    res.json(await loadBootstrap(req.user));
  })
);

export default router;
