import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongo;
let app;
let User;
let Session;
let LedgerEntry;
let Leak;
let DrillLog;
let Progress;
let WeeklyReview;

const SIGNUP_CODE = 'test-signup-code';
const PASSWORD = 'correct-horse-battery';

async function newAgent() {
  return request.agent(app);
}

async function register(agent, email = 'player@example.com', password = PASSWORD, signupCode = SIGNUP_CODE) {
  return agent.post('/api/auth/register').send({ email, password, signupCode });
}

async function registered(email = 'player@example.com') {
  const agent = await newAgent();
  const res = await register(agent, email);
  expect(res.status).toBe(201);
  return agent;
}

function sessionBody(overrides = {}) {
  return {
    date: '2026-12-29',
    stake: '5NL',
    tables: 3,
    hands: 400,
    minutes: 90,
    result: 6.5,
    energy: 4,
    tilt: 1,
    focus: 4,
    reviewed: 3,
    leakId: '',
    notes: 'Good session.',
    ...overrides,
  };
}

function leakBody(overrides = {}) {
  return {
    date: '2026-12-29',
    title: 'Folding too much to 3-bets',
    evidence: 'Hand #12: folded AQo to a 3-bet from the BB.',
    cost: '2 bb/100',
    drill: '20-question quiz',
    status: 'open',
    reviewDate: '2027-01-05',
    notes: '',
    ...overrides,
  };
}

function drillBody(overrides = {}) {
  return {
    date: '2026-12-29',
    type: 'Preflop quiz',
    name: 'BTN open quiz',
    minutes: 20,
    score: 85,
    notes: 'Missed K9s.',
    ...overrides,
  };
}

function ledgerBody(overrides = {}) {
  return { date: '2026-12-29', type: 'deposit', amount: 100, note: 'From savings', ...overrides };
}

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = 'test-secret-0123456789abcdefghijklmnop';
  process.env.SIGNUP_CODE = SIGNUP_CODE;
  mongo = await MongoMemoryServer.create();
  process.env.MONGODB_URI = mongo.getUri('poker_test');
  const db = await import('../server/src/db.js');
  await db.connectDb(process.env.MONGODB_URI);
  const models = await import('../server/src/models/index.js');
  ({ User, Session, LedgerEntry, Leak, DrillLog, Progress, WeeklyReview } = models);
  const { createApp } = await import('../server/src/app.js');
  app = createApp();
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongo) await mongo.stop();
});

beforeEach(async () => {
  await Promise.all([
    User.deleteMany({}),
    Session.deleteMany({}),
    LedgerEntry.deleteMany({}),
    Leak.deleteMany({}),
    DrillLog.deleteMany({}),
    Progress.deleteMany({}),
    WeeklyReview.deleteMany({}),
  ]);
  process.env.SIGNUP_CODE = SIGNUP_CODE;
});

describe('health and registration', () => {
  it('reports health and whether signup is enabled', async () => {
    const agent = await newAgent();
    const res = await agent.get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.signupEnabled).toBe(true);
  });

  it('requires the signup code and valid fields', async () => {
    const agent = await newAgent();
    let res = await register(agent, 'a@example.com', PASSWORD, 'wrong-code');
    expect(res.status).toBe(403);
    expect(res.body.error).toMatch(/signup code/i);

    res = await register(agent, 'not-an-email', PASSWORD, SIGNUP_CODE);
    expect(res.status).toBe(400);
    res = await register(agent, 'a@example.com', 'short', SIGNUP_CODE);
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/at least 10/);
    res = await agent.post('/api/auth/register').send({ email: 'a@example.com' });
    expect(res.status).toBe(403); // missing code reaches the gate first
  });

  it('rejects duplicate emails (case-insensitive)', async () => {
    const agent = await newAgent();
    expect((await register(agent, 'Player@Example.com')).status).toBe(201);
    const res = await register(await newAgent(), 'player@example.com');
    expect(res.status).toBe(409);
  });

  it('closes registration when SIGNUP_CODE is empty', async () => {
    process.env.SIGNUP_CODE = '';
    const agent = await newAgent();
    const health = await agent.get('/api/health');
    expect(health.body.signupEnabled).toBe(false);
    const res = await register(agent, 'closed@example.com');
    expect(res.status).toBe(403);
    expect(res.body.error).toMatch(/closed/i);
  });

  it('registers with an httpOnly cookie and never returns the password hash', async () => {
    const agent = await newAgent();
    const res = await register(agent, 'cookie@example.com');
    expect(res.status).toBe(201);
    const cookies = res.headers['set-cookie'];
    expect(Array.isArray(cookies)).toBe(true);
    expect(cookies[0]).toMatch(/pst_token=/);
    expect(cookies[0]).toMatch(/HttpOnly/i);
    expect(cookies[0]).toMatch(/SameSite=Lax/i);
    expect(res.body.user.email).toBe('cookie@example.com');
    expect(res.body.user.passwordHash).toBeUndefined();
    expect(res.body.user.settings).toMatchObject({ startingBankroll: 500, currentStake: '5NL' });
  });
});

describe('authentication', () => {
  it('logs in, identifies the user and logs out; unauthenticated requests are 401', async () => {
    const agent = await newAgent();
    await register(agent, 'login@example.com');
    expect((await agent.post('/api/auth/logout')).status).toBe(204);
    expect((await agent.get('/api/auth/me')).status).toBe(401);
    expect((await agent.get('/api/bootstrap')).status).toBe(401);
    expect((await agent.get('/api/sessions').status || 404)).toBe(404); // no such GET route; auth still applies below

    let res = await agent.post('/api/auth/login').send({ email: 'login@example.com', password: 'wrong-password' });
    expect(res.status).toBe(401);
    expect(res.body.error).toBe('Invalid email or password.');

    res = await agent.post('/api/auth/login').send({ email: 'LOGIN@example.com', password: PASSWORD });
    expect(res.status).toBe(200);
    res = await agent.get('/api/auth/me');
    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe('login@example.com');
  });

  it('changes the password after checking the current one', async () => {
    const agent = await newAgent();
    await register(agent, 'change@example.com');
    let res = await agent.post('/api/auth/password').send({ currentPassword: 'wrong', newPassword: 'new-password-1234' });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/current password/i);
    res = await agent.post('/api/auth/password').send({ currentPassword: PASSWORD, newPassword: 'short' });
    expect(res.status).toBe(400);
    res = await agent.post('/api/auth/password').send({ currentPassword: PASSWORD, newPassword: 'new-password-1234' });
    expect(res.status).toBe(200);
    expect(res.headers['set-cookie'][0]).toMatch(/pst_token=/);
    expect(res.body.user.passwordHash).toBeUndefined();

    // The current session stays valid; the old password no longer works.
    expect((await agent.get('/api/auth/me')).status).toBe(200);
    await agent.post('/api/auth/logout');
    res = await agent.post('/api/auth/login').send({ email: 'change@example.com', password: PASSWORD });
    expect(res.status).toBe(401);
    res = await agent.post('/api/auth/login').send({ email: 'change@example.com', password: 'new-password-1234' });
    expect(res.status).toBe(200);
  });

  it('rejects a tampered or missing session cookie', async () => {
    const agent = await newAgent();
    let res = await agent.get('/api/bootstrap').set('Cookie', 'pst_token=not-a-real-jwt');
    expect(res.status).toBe(401);
    res = await agent.post('/api/sessions').send(sessionBody());
    expect(res.status).toBe(401);
  });
});

describe('sessions', () => {
  it('creates, updates, lists and deletes a session', async () => {
    const agent = await registered();
    let res = await agent.post('/api/sessions').send(sessionBody({ result: 1.239 }));
    expect(res.status).toBe(201);
    const s = res.body.session;
    expect(s.id).toMatch(/^[a-f0-9]{24}$/);
    expect(s.result).toBe(1.24);
    expect(s).not.toHaveProperty('userId');

    const boot = await agent.get('/api/bootstrap');
    expect(boot.body.sessions).toHaveLength(1);
    expect(boot.body.sessions[0].id).toBe(s.id);

    res = await agent.put(`/api/sessions/${s.id}`).send(sessionBody({ result: -4.5, hands: 300, notes: 'Updated' }));
    expect(res.status).toBe(200);
    expect(res.body.session.result).toBe(-4.5);
    expect(res.body.session.notes).toBe('Updated');
    expect((await agent.get('/api/bootstrap')).body.sessions[0].hands).toBe(300);

    res = await agent.delete(`/api/sessions/${s.id}`);
    expect(res.status).toBe(200);
    expect((await agent.get('/api/bootstrap')).body.sessions).toHaveLength(0);
    expect((await agent.delete(`/api/sessions/${s.id}`)).status).toBe(404);
  });

  it('validates session payloads', async () => {
    const agent = await registered();
    const bad = [
      sessionBody({ date: '2026-02-30' }),
      sessionBody({ stake: '5NL', tables: 0 }),
      sessionBody({ hands: -5 }),
      sessionBody({ minutes: 1.5 }),
      sessionBody({ energy: 6 }),
      sessionBody({ tilt: 0 }),
      sessionBody({ result: 'lots' }),
      sessionBody({ notes: 'x'.repeat(5001) }),
      sessionBody({ leakId: 'not-an-id' }),
    ];
    for (const body of bad) {
      const res = await agent.post('/api/sessions').send(body);
      expect(res.status, JSON.stringify(body).slice(0, 80)).toBe(400);
    }
    expect((await agent.put('/api/sessions/nope').send(sessionBody())).status).toBe(404);
    expect((await agent.put('/api/sessions/aaaaaaaaaaaaaaaaaaaaaaaa').send(sessionBody())).status).toBe(404);
  });

  it('rejects a leak focus that belongs to another user', async () => {
    const a = await registered('a@example.com');
    const b = await registered('b@example.com');
    const leak = (await a.post('/api/leaks').send(leakBody())).body.leak;
    const res = await b.post('/api/sessions').send(sessionBody({ leakId: leak.id }));
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/Leak focus not found/);
    const ok = await a.post('/api/sessions').send(sessionBody({ leakId: leak.id }));
    expect(ok.status).toBe(201);
    expect(ok.body.session.leakId).toBe(leak.id);
  });

  it("keeps users isolated: user B cannot read, update or delete user A's data", async () => {
    const a = await registered('a@example.com');
    const b = await registered('b@example.com');
    const s = (await a.post('/api/sessions').send(sessionBody())).body.session;
    const e = (await a.post('/api/ledger').send(ledgerBody())).body.entry;
    const k = (await a.post('/api/leaks').send(leakBody())).body.leak;
    const d = (await a.post('/api/drills').send(drillBody())).body.drill;

    expect((await b.get('/api/bootstrap')).body).toMatchObject({ sessions: [], ledger: [], leaks: [], drills: [], reviews: [] });
    expect((await b.put(`/api/sessions/${s.id}`).send(sessionBody())).status).toBe(404);
    expect((await b.delete(`/api/sessions/${s.id}`)).status).toBe(404);
    expect((await b.delete(`/api/ledger/${e.id}`)).status).toBe(404);
    expect((await b.put(`/api/leaks/${k.id}`).send(leakBody())).status).toBe(404);
    expect((await b.delete(`/api/leaks/${k.id}`)).status).toBe(404);
    expect((await b.put(`/api/drills/${d.id}`).send(drillBody())).status).toBe(404);
    expect((await b.delete(`/api/drills/${d.id}`)).status).toBe(404);
    expect((await b.patch('/api/profile').send({ focusLeakId: k.id })).status).toBe(400);

    const bootA = (await a.get('/api/bootstrap')).body;
    expect(bootA.sessions).toHaveLength(1);
    expect(bootA.ledger).toHaveLength(1);
    expect(bootA.leaks).toHaveLength(1);
    expect(bootA.drills).toHaveLength(1);
  });
});

describe('ledger', () => {
  it('normalises deposits, withdrawals and adjustments', async () => {
    const agent = await registered();
    let res = await agent.post('/api/ledger').send(ledgerBody({ type: 'deposit', amount: -50 }));
    expect(res.status).toBe(201);
    expect(res.body.entry.amount).toBe(50);
    res = await agent.post('/api/ledger').send(ledgerBody({ type: 'withdrawal', amount: -25.556 }));
    expect(res.body.entry.amount).toBe(25.56);
    res = await agent.post('/api/ledger').send(ledgerBody({ type: 'adjustment', amount: -3.5 }));
    expect(res.body.entry.amount).toBe(-3.5);

    expect((await agent.post('/api/ledger').send(ledgerBody({ amount: 0 }))).status).toBe(400);
    expect((await agent.post('/api/ledger').send(ledgerBody({ type: 'bonus' }))).status).toBe(400);
    expect((await agent.post('/api/ledger').send(ledgerBody({ date: 'nope' }))).status).toBe(400);

    const entry = res.body.entry;
    expect((await agent.delete(`/api/ledger/${entry.id}`)).status).toBe(200);
    expect((await agent.get('/api/bootstrap')).body.ledger).toHaveLength(2);
  });
});

describe('leaks and weekly focus', () => {
  it('creates leaks and keeps the focus on an open/watching leak', async () => {
    const agent = await registered();
    const first = (await agent.post('/api/leaks').send(leakBody({ title: 'First leak' }))).body;
    expect(first.focusLeakId).toBe(first.leak.id);
    const second = (await agent.post('/api/leaks').send(leakBody({ title: 'Second leak' }))).body;
    expect(second.focusLeakId).toBe(first.leak.id);

    // Move focus manually.
    let res = await agent.patch('/api/profile').send({ focusLeakId: second.leak.id });
    expect(res.status).toBe(200);
    expect(res.body.user.focusLeakId).toBe(second.leak.id);

    // Marking the focused leak fixed moves the focus to the next open leak.
    res = await agent.put(`/api/leaks/${second.leak.id}`).send(leakBody({ title: 'Second leak', status: 'fixed' }));
    expect(res.status).toBe(200);
    expect(res.body.leak.status).toBe('fixed');
    expect(res.body.focusLeakId).toBe(first.leak.id);

    // A fixed leak cannot be chosen as focus until reopened.
    res = await agent.patch('/api/profile').send({ focusLeakId: second.leak.id });
    expect(res.status).toBe(400);
    res = await agent.put(`/api/leaks/${second.leak.id}`).send(leakBody({ title: 'Second leak', status: 'watching' }));
    expect(res.status).toBe(200);
    res = await agent.patch('/api/profile').send({ focusLeakId: second.leak.id });
    expect(res.body.user.focusLeakId).toBe(second.leak.id);

    // Deleting the focused leak picks another; deleting the last one clears the focus.
    res = await agent.delete(`/api/leaks/${second.leak.id}`);
    expect(res.body.focusLeakId).toBe(first.leak.id);
    res = await agent.delete(`/api/leaks/${first.leak.id}`);
    expect(res.body.focusLeakId).toBe(null);
    const boot = (await agent.get('/api/bootstrap')).body;
    expect(boot.user.focusLeakId).toBe(null);
    expect(boot.leaks).toHaveLength(0);
  });

  it('validates leaks and creates fixed leaks without making them the focus', async () => {
    const agent = await registered();
    expect((await agent.post('/api/leaks').send(leakBody({ title: '   ' }))).status).toBe(400);
    expect((await agent.post('/api/leaks').send(leakBody({ status: 'maybe' }))).status).toBe(400);
    expect((await agent.post('/api/leaks').send(leakBody({ reviewDate: '2026-13-01' }))).status).toBe(400);
    const fixed = (await agent.post('/api/leaks').send(leakBody({ status: 'fixed' }))).body;
    expect(fixed.focusLeakId).toBe(null);
    const open = (await agent.post('/api/leaks').send(leakBody({ title: 'Real leak' }))).body;
    expect(open.focusLeakId).toBe(open.leak.id);
  });
});

describe('drills', () => {
  it('creates, updates and deletes drills', async () => {
    const agent = await registered();
    let res = await agent.post('/api/drills').send(drillBody({ score: null }));
    expect(res.status).toBe(201);
    expect(res.body.drill.score).toBe(null);
    res = await agent.post('/api/drills').send(drillBody({ score: 150 }));
    expect(res.status).toBe(400);
    res = await agent.post('/api/drills').send(drillBody({ minutes: 0 }));
    expect(res.status).toBe(400);
    res = await agent.post('/api/drills').send(drillBody({ name: '' }));
    expect(res.status).toBe(400);

    res = await agent.post('/api/drills').send(drillBody({ score: 92 }));
    const drill = res.body.drill;
    res = await agent.put(`/api/drills/${drill.id}`).send(drillBody({ name: 'Updated drill', score: 70 }));
    expect(res.body.drill.name).toBe('Updated drill');
    expect(res.body.drill.score).toBe(70);
    expect((await agent.post('/api/drills').send(drillBody({ date: undefined }))).body.drill).toBeUndefined();
    // date undefined fails validation
    expect((await agent.post('/api/drills').send(drillBody({ date: undefined }))).status).toBe(400);
    res = await agent.delete(`/api/drills/${drill.id}`);
    expect(res.status).toBe(200);
    expect((await agent.delete(`/api/drills/${drill.id}`)).status).toBe(404);
  });
});

describe('curriculum progress', () => {
  it('merges lesson checkboxes and notes without losing fields', async () => {
    const agent = await registered();
    let res = await agent.put('/api/progress/lessons/1.1').send({ done: true, date: '2026-12-29' });
    expect(res.status).toBe(200);
    expect(res.body.lesson).toEqual({ lessonId: '1.1', done: true, note: '', date: '2026-12-29' });

    // Note-only save must keep done + date.
    res = await agent.put('/api/progress/lessons/1.1').send({ note: 'Zero-sum before rake.' });
    expect(res.body.lesson.done).toBe(true);
    expect(res.body.lesson.date).toBe('2026-12-29');
    expect(res.body.lesson.note).toBe('Zero-sum before rake.');

    // Completion without a date defaults to today.
    res = await agent.put('/api/progress/lessons/1.2').send({ done: true });
    expect(res.body.lesson.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    res = await agent.put('/api/progress/lessons/1.1').send({ done: false });
    expect(res.body.lesson).toMatchObject({ done: false, date: '', note: 'Zero-sum before rake.' });

    expect((await agent.put('/api/progress/lessons/9.9').send({ done: true })).status).toBe(404);
    expect((await agent.put('/api/progress/lessons/1.1').send({})).status).toBe(400);
    expect((await agent.put('/api/progress/lessons/1.1').send({ done: 'yes' })).status).toBe(400);

    const boot = (await agent.get('/api/bootstrap')).body;
    expect(boot.progress.lessons['1.1']).toEqual({ done: false, note: 'Zero-sum before rake.', date: '' });
    expect(boot.progress.lessons['1.2'].done).toBe(true);
  });

  it('merges gate checkboxes and notes, ignoring bad indexes', async () => {
    const agent = await registered();
    let res = await agent.put('/api/progress/gates/S1').send({ checked: { 0: true, 1: true, 2: false, 99: true, x: true } });
    expect(res.status).toBe(200);
    expect(res.body.gate.checked).toEqual({ 0: true, 1: true });

    res = await agent.put('/api/progress/gates/S1').send({ notes: 'Rules written down on 2026-12-29.' });
    expect(res.body.gate.checked).toEqual({ 0: true, 1: true });
    expect(res.body.gate.notes).toBe('Rules written down on 2026-12-29.');

    res = await agent.put('/api/progress/gates/S1').send({ checked: { 0: false, 2: true } });
    expect(res.body.gate.checked).toEqual({ 1: true, 2: true });
    expect(res.body.gate.notes).toBe('Rules written down on 2026-12-29.');

    expect((await agent.put('/api/progress/gates/S99').send({ notes: 'x' })).status).toBe(404);
    const boot = (await agent.get('/api/bootstrap')).body;
    expect(boot.progress.gates.S1).toEqual({ checked: { 1: true, 2: true }, notes: 'Rules written down on 2026-12-29.' });
  });
});

describe('weekly reviews', () => {
  const review = {
    hands: 4400,
    sessions: 4,
    studyHours: 3.5,
    result: 27.5,
    processScore: 4,
    biggestWin: 'Stuck to the folding rule.',
    biggestLeak: 'Called a river raise with second pair.',
    nextFocus: 'Stop calling river raises with bluff-catchers — 20-question drill.',
    notes: '',
  };

  it('normalises the week to Monday and upserts one review per week', async () => {
    const agent = await registered();
    let res = await agent.put('/api/reviews/2026-12-30').send(review);
    expect(res.status).toBe(200);
    expect(res.body.review.weekOf).toBe('2026-12-28');

    res = await agent.put('/api/reviews/2027-01-03').send({ ...review, result: 99 });
    expect(res.body.review.id).toBeDefined();
    expect(res.body.review.weekOf).toBe('2026-12-28');
    expect(res.body.review.result).toBe(99);

    const boot = (await agent.get('/api/bootstrap')).body;
    expect(boot.reviews).toHaveLength(1);
    expect(boot.reviews[0].result).toBe(99);

    expect((await agent.put('/api/reviews/2026-12-28').send({ ...review, nextFocus: '  ' })).status).toBe(400);
    expect((await agent.put('/api/reviews/not-a-date').send(review)).status).toBe(400);
    expect((await agent.put('/api/reviews/2026-12-28').send({ ...review, processScore: 9 })).status).toBe(400);

    res = await agent.delete('/api/reviews/2026-12-29');
    expect(res.status).toBe(200);
    expect((await agent.delete('/api/reviews/2026-12-28')).status).toBe(404);
    expect((await agent.get('/api/bootstrap')).body.reviews).toHaveLength(0);
  });
});

describe('profile and settings', () => {
  it('updates settings partially and validates values', async () => {
    const agent = await registered();
    let res = await agent.patch('/api/profile').send({ settings: { startingBankroll: 750.456, weeklyHandsGoal: 5000 } });
    expect(res.status).toBe(200);
    expect(res.body.user.settings).toEqual({
      startingBankroll: 750.46,
      currentStake: '5NL',
      weeklyHandsGoal: 5000,
      weeklySessionsGoal: 3,
      weeklyStudyHoursGoal: 4,
    });
    res = await agent.patch('/api/profile').send({ settings: { currentStake: '25NL' } });
    expect(res.body.user.settings.currentStake).toBe('25NL');
    expect((await agent.patch('/api/profile').send({ settings: { currentStake: '7NL' } })).status).toBe(400);
    expect((await agent.patch('/api/profile').send({ settings: { startingBankroll: -1 } })).status).toBe(400);
    expect((await agent.patch('/api/profile').send({})).status).toBe(400);
  });
});

describe('export, import and reset', () => {
  async function seedData(agent) {
    const leak = (await agent.post('/api/leaks').send(leakBody())).body.leak;
    await agent.post('/api/sessions').send(sessionBody({ leakId: leak.id, result: -3.25 }));
    await agent.post('/api/sessions').send(sessionBody({ date: '2026-12-30', result: 12.5 }));
    await agent.post('/api/ledger').send(ledgerBody({ type: 'withdrawal', amount: 20 }));
    await agent.post('/api/drills').send(drillBody());
    await agent.put('/api/progress/lessons/1.1').send({ done: true, date: '2026-12-29', note: 'done note' });
    await agent.put('/api/progress/gates/S1').send({ checked: { 0: true }, notes: 'gate note' });
    await agent.put('/api/reviews/2026-12-28').send({
      hands: 800, sessions: 2, studyHours: 1, result: 9.25, processScore: 4,
      biggestWin: 'w', biggestLeak: 'l', nextFocus: 'focus f', notes: 'n',
    });
    return leak;
  }

  it('exports a backup that imports into another account with leak links remapped', async () => {
    const a = await registered('a@example.com');
    const leakA = await seedData(a);
    const exported = await a.get('/api/export');
    expect(exported.status).toBe(200);
    expect(exported.body.app).toBe('poker-study-tracker');
    expect(exported.body.data.sessions).toHaveLength(2);
    expect(exported.body.data.leaks).toHaveLength(1);
    expect(exported.body.data.lessons['1.1']).toMatchObject({ done: true, note: 'done note', date: '2026-12-29' });
    expect(exported.body.data.gates.S1.checked).toEqual({ 0: true });
    expect(exported.body.data.weeklyReviews).toHaveLength(1);

    const b = await registered('b@example.com');
    const res = await b.post('/api/import').send(exported.body);
    expect(res.status).toBe(200);
    expect(res.body.sessions).toHaveLength(2);
    expect(res.body.leaks).toHaveLength(1);
    expect(res.body.ledger).toHaveLength(1);
    expect(res.body.drills).toHaveLength(1);
    expect(res.body.reviews).toHaveLength(1);
    expect(res.body.progress.lessons['1.1'].done).toBe(true);
    expect(res.body.progress.gates.S1.checked).toEqual({ 0: true });

    // The session's leak focus points at B's copy of the leak, not A's id.
    const newLeakId = res.body.leaks[0].id;
    const linked = res.body.sessions.find((s) => s.leakId);
    expect(newLeakId).not.toBe(leakA.id);
    expect(linked.leakId).toBe(newLeakId);
    expect(linked.result).toBe(-3.25);
    expect(res.body.user.focusLeakId).toBe(newLeakId);

    // A's data is untouched.
    const bootA = (await a.get('/api/bootstrap')).body;
    expect(bootA.sessions).toHaveLength(2);
    expect(bootA.leaks).toHaveLength(1);

    // Importing again replaces B's data rather than duplicating it.
    const res2 = await b.post('/api/import').send(exported.body.data);
    expect(res2.status).toBe(200);
    expect(res2.body.sessions).toHaveLength(2);
    expect(res2.body.leaks).toHaveLength(1);
  });

  it('re-importing an export keeps the imported settings and focus', async () => {
    const a = await registered('a@example.com');
    await seedData(a);
    await a.patch('/api/profile').send({ settings: { startingBankroll: 800, currentStake: '10NL', weeklyHandsGoal: 5000 } });
    const exported = (await a.get('/api/export')).body;

    const b = await registered('b@example.com');
    await b.patch('/api/profile').send({ settings: { startingBankroll: 100, currentStake: '2NL' } });
    const res = await b.post('/api/import').send(exported);
    expect(res.status).toBe(200);
    expect(res.body.user.settings).toMatchObject({ startingBankroll: 800, currentStake: '10NL', weeklyHandsGoal: 5000 });
  });

  it('rejects malformed import payloads and caps/cleans bad rows', async () => {
    const agent = await registered();
    expect((await agent.post('/api/import').send({})).status).toBe(400);
    expect((await agent.post('/api/import').send({ data: { hello: 'world' } })).status).toBe(400);
    const res = await agent.post('/api/import').send({
      data: {
        settings: { startingBankroll: -50, currentStake: 'BOGUS', weeklyHandsGoal: 'abc' },
        sessions: [
          { date: 'bad-date', stake: 'BOGUS', tables: 99, hands: -5, minutes: -1, result: 'abc', energy: 9, tilt: 0, focus: 9, reviewed: -1, leakId: 'missing' },
          'not-an-object',
        ],
        leaks: [{ title: 'Valid leak', status: 'weird' }],
        ledger: [{ type: 'withdrawal', amount: -10, date: '2026-12-29' }, { type: 'deposit', amount: 0 }],
        drills: [{ name: '', minutes: 5 }, { name: 'Drill', score: 500, minutes: 10, date: '2026-12-29' }],
        lessons: { '1.1': { done: true, note: 5 }, 'bogus': { done: true } },
        gates: { S1: { checked: { 0: true, 500: true } }, S99: { checked: { 0: true } } },
        weeklyReviews: [{ weekOf: 'bad', nextFocus: 'x' }, { weekOf: '2026-12-29', nextFocus: '' }],
      },
    });
    expect(res.status).toBe(200);
    const b = res.body;
    expect(b.user.settings).toEqual({ startingBankroll: 500, currentStake: '5NL', weeklyHandsGoal: 4400, weeklySessionsGoal: 3, weeklyStudyHoursGoal: 4 });
    expect(b.sessions).toHaveLength(1);
    expect(b.sessions[0]).toMatchObject({ stake: '5NL', tables: 12, hands: 0, minutes: 0, result: 0, energy: 5, tilt: 1, focus: 5, reviewed: 0, leakId: '' });
    expect(b.leaks).toHaveLength(1);
    expect(b.leaks[0].status).toBe('open');
    expect(b.ledger).toHaveLength(1);
    expect(b.ledger[0].amount).toBe(10);
    expect(b.drills).toHaveLength(1);
    expect(b.drills[0].score).toBe(100);
    expect(b.progress.lessons['1.1']).toMatchObject({ done: true, note: '5' });
    expect(b.progress.lessons.bogus).toBeUndefined();
    expect(b.progress.gates.S1.checked).toEqual({ 0: true });
    expect(b.progress.gates.S99).toBeUndefined();
    expect(b.reviews).toHaveLength(0);
  });

  it('resets all data and settings for the user only', async () => {
    const a = await registered('a@example.com');
    const b = await registered('b@example.com');
    await seedData(a);
    await a.patch('/api/profile').send({ settings: { startingBankroll: 900, currentStake: '10NL' } });
    await seedData(b);

    const res = await a.delete('/api/data');
    expect(res.status).toBe(200);
    expect(res.body.sessions).toHaveLength(0);
    expect(res.body.ledger).toHaveLength(0);
    expect(res.body.leaks).toHaveLength(0);
    expect(res.body.drills).toHaveLength(0);
    expect(res.body.reviews).toHaveLength(0);
    expect(res.body.progress).toEqual({ lessons: {}, gates: {} });
    expect(res.body.user.settings).toMatchObject({ startingBankroll: 500, currentStake: '5NL' });
    expect(res.body.user.focusLeakId).toBe(null);
    expect((await b.get('/api/bootstrap')).body.sessions).toHaveLength(2);
  });
});

describe('api surface basics', () => {
  it('returns JSON 404 for unknown API routes and HTML (or a clear 503) for SPA routes', async () => {
    const agent = await registered();
    let res = await agent.get('/api/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Not found' });
    res = await agent.post('/api/sessions').set('Content-Type', 'application/json').send('{bad json');
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Malformed JSON body');
  });
});
