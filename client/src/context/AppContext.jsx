import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api, ApiError } from '../api.js';
import { toDateStr } from '../lib/calc.js';

const AppContext = createContext(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

function bootstrapToData(b) {
  return {
    sessions: b.sessions,
    ledger: b.ledger,
    leaks: b.leaks,
    drills: b.drills,
    progress: b.progress,
    reviews: b.reviews,
  };
}

export function AppProvider({ children }) {
  // phase: 'booting' | 'booterror' | 'anon' | 'ready'
  const [phase, setPhase] = useState('booting');
  const [bootError, setBootError] = useState('');
  const [authNotice, setAuthNotice] = useState('');

  const [user, setUserState] = useState(null);
  const userRef = useRef(null);

  const [data, setDataState] = useState(null);
  const dataRef = useRef(null);

  const [saveStatus, setSaveStatus] = useState('idle'); // idle | saving | saved | error
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const statusTimer = useRef(null);
  const pendingCount = useRef(0);
  const lastMutation = useRef(0);
  const lastRefresh = useRef(0);
  const gen = useRef(0);
  const lessonQueues = useRef({});
  const gateQueues = useRef({});

  const setUserBoth = useCallback((next) => {
    userRef.current = next;
    setUserState(next);
  }, []);

  const setData = useCallback((updater) => {
    const next = typeof updater === 'function' ? updater(dataRef.current) : updater;
    dataRef.current = next;
    setDataState(next);
  }, []);

  const showToast = useCallback((message, type = 'ok') => {
    setToast({ id: Date.now() + Math.random(), message, type });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const resetQueues = useCallback(() => {
    lessonQueues.current = {};
    gateQueues.current = {};
  }, []);

  const applyBootstrap = useCallback((b, { bump = false } = {}) => {
    if (bump) {
      gen.current += 1;
      resetQueues();
    }
    setUserBoth(b.user);
    const next = bootstrapToData(b);
    dataRef.current = next;
    setDataState(next);
  }, [resetQueues, setUserBoth]);

  const handleAuthLoss = useCallback((err) => {
    if (err instanceof ApiError && err.status === 401) {
      gen.current += 1;
      resetQueues();
      setUserBoth(null);
      dataRef.current = null;
      setDataState(null);
      pendingCount.current = 0;
      setSaveStatus('idle');
      setAuthNotice('Your session expired — sign in again.');
      setPhase('anon');
      return true;
    }
    return false;
  }, [resetQueues, setUserBoth]);

  const track = useCallback(async (fn) => {
    pendingCount.current += 1;
    lastMutation.current = Date.now();
    setSaveStatus('saving');
    let failed = false;
    try {
      return await fn();
    } catch (err) {
      // 4xx responses are validation/permission problems, not a lost save.
      failed = !(err instanceof ApiError && err.status >= 400 && err.status < 500);
      throw err;
    } finally {
      pendingCount.current = Math.max(0, pendingCount.current - 1);
      if (pendingCount.current === 0) {
        if (failed) {
          setSaveStatus('error');
        } else {
          setSaveStatus((s) => (s === 'error' ? s : 'saved'));
          if (statusTimer.current) clearTimeout(statusTimer.current);
          statusTimer.current = setTimeout(() => {
            if (pendingCount.current === 0) setSaveStatus((s) => (s === 'saved' ? 'idle' : s));
          }, 1600);
        }
      }
    }
  }, []);

  const loadBootstrap = useCallback(async () => {
    const b = await api.bootstrap();
    applyBootstrap(b);
    setAuthNotice('');
    setPhase('ready');
  }, [applyBootstrap]);

  // Initial session check
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const b = await api.bootstrap();
        if (cancelled) return;
        applyBootstrap(b);
        setPhase('ready');
      } catch (err) {
        if (cancelled) return;
        if (err instanceof ApiError && err.status === 401) {
          setPhase('anon');
        } else {
          setBootError(err && err.message ? err.message : 'Could not reach the server.');
          setPhase('booterror');
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [applyBootstrap]);

  const retryBoot = useCallback(async () => {
    setPhase('booting');
    setBootError('');
    try {
      const b = await api.bootstrap();
      applyBootstrap(b);
      setPhase('ready');
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) setPhase('anon');
      else {
        setBootError(err && err.message ? err.message : 'Could not reach the server.');
        setPhase('booterror');
      }
    }
  }, [applyBootstrap]);

  // Refresh from the cloud when returning to the tab/window so phone <-> laptop stay in sync.
  useEffect(() => {
    if (phase !== 'ready') return undefined;
    const maybeRefresh = () => {
      if (document.visibilityState !== 'visible') return;
      const now = Date.now();
      if (now - lastRefresh.current < 8000) return;
      if (now - lastMutation.current < 12000 || pendingCount.current > 0) return;
      lastRefresh.current = now;
      api
        .bootstrap()
        .then((b) => {
          if (pendingCount.current === 0) applyBootstrap(b);
        })
        .catch((err) => handleAuthLoss(err));
    };
    document.addEventListener('visibilitychange', maybeRefresh);
    window.addEventListener('focus', maybeRefresh);
    return () => {
      document.removeEventListener('visibilitychange', maybeRefresh);
      window.removeEventListener('focus', maybeRefresh);
    };
  }, [phase, applyBootstrap, handleAuthLoss]);

  // -------------------------------------------------------------------------
  // Auth actions
  // -------------------------------------------------------------------------
  const login = useCallback(async (email, password) => {
    await api.login({ email, password });
    const b = await api.bootstrap();
    applyBootstrap(b, { bump: true });
    setAuthNotice('');
    setPhase('ready');
  }, [applyBootstrap]);

  const register = useCallback(async (email, password, signupCode) => {
    await api.register({ email, password, signupCode });
    const b = await api.bootstrap();
    applyBootstrap(b, { bump: true });
    setAuthNotice('');
    setPhase('ready');
  }, [applyBootstrap]);

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch {
      /* signing out locally still works */
    }
    gen.current += 1;
    resetQueues();
    setUserBoth(null);
    dataRef.current = null;
    setDataState(null);
    pendingCount.current = 0;
    setSaveStatus('idle');
    setPhase('anon');
  }, [resetQueues, setUserBoth]);

  // -------------------------------------------------------------------------
  // Sessions, ledger, leaks, drills (request/response, no optimistic writes)
  // -------------------------------------------------------------------------
  const saveSession = useCallback(async (rec, existingId) => {
    const res = await track(() => (existingId ? api.updateSession(existingId, rec) : api.createSession(rec)));
    setData((d) => ({
      ...d,
      sessions: existingId ? d.sessions.map((s) => (s.id === existingId ? res.session : s)) : [res.session, ...d.sessions],
    }));
    return res.session;
  }, [setData, track]);

  const deleteSession = useCallback(async (id) => {
    await track(() => api.deleteSession(id));
    setData((d) => ({ ...d, sessions: d.sessions.filter((s) => s.id !== id) }));
  }, [setData, track]);

  const addLedger = useCallback(async (rec) => {
    const res = await track(() => api.addLedger(rec));
    setData((d) => ({ ...d, ledger: [res.entry, ...d.ledger] }));
    return res.entry;
  }, [setData, track]);

  const deleteLedger = useCallback(async (id) => {
    await track(() => api.deleteLedger(id));
    setData((d) => ({ ...d, ledger: d.ledger.filter((e) => e.id !== id) }));
  }, [setData, track]);

  const saveLeak = useCallback(async (rec, existingId) => {
    const res = await track(() => (existingId ? api.updateLeak(existingId, rec) : api.createLeak(rec)));
    setData((d) => ({
      ...d,
      leaks: existingId ? d.leaks.map((l) => (l.id === existingId ? res.leak : l)) : [res.leak, ...d.leaks],
    }));
    if (userRef.current) setUserBoth({ ...userRef.current, focusLeakId: res.focusLeakId });
    return res.leak;
  }, [setData, setUserBoth, track]);

  const deleteLeak = useCallback(async (id) => {
    const res = await track(() => api.deleteLeak(id));
    setData((d) => ({ ...d, leaks: d.leaks.filter((l) => l.id !== id) }));
    if (userRef.current) setUserBoth({ ...userRef.current, focusLeakId: res.focusLeakId });
  }, [setData, setUserBoth, track]);

  const saveDrill = useCallback(async (rec, existingId) => {
    const res = await track(() => (existingId ? api.updateDrill(existingId, rec) : api.createDrill(rec)));
    setData((d) => ({
      ...d,
      drills: existingId ? d.drills.map((x) => (x.id === existingId ? res.drill : x)) : [res.drill, ...d.drills],
    }));
    return res.drill;
  }, [setData, track]);

  const deleteDrill = useCallback(async (id) => {
    await track(() => api.deleteDrill(id));
    setData((d) => ({ ...d, drills: d.drills.filter((x) => x.id !== id) }));
  }, [setData, track]);

  // -------------------------------------------------------------------------
  // Curriculum progress (optimistic, queued per lesson / per stage)
  // -------------------------------------------------------------------------
  const queueLesson = useCallback((lessonId, patch) => {
    const myGen = gen.current;
    setData((d) => {
      const cur = (d.progress.lessons && d.progress.lessons[lessonId]) || { done: false, note: '', date: '' };
      const next = { ...cur };
      if (patch.done !== undefined) {
        next.done = patch.done;
        next.date = patch.done ? patch.date || cur.date || toDateStr() : '';
      }
      if (patch.note !== undefined) next.note = patch.note;
      return { ...d, progress: { ...d.progress, lessons: { ...d.progress.lessons, [lessonId]: next } } };
    });
    const entry = lessonQueues.current[lessonId] || { tail: Promise.resolve(), pending: 0 };
    entry.pending += 1;
    lessonQueues.current[lessonId] = entry;
    const payload = { ...patch };
    entry.tail = entry.tail.then(async () => {
      try {
        const res = await track(() => api.updateLesson(lessonId, payload));
        entry.pending -= 1;
        if (myGen !== gen.current) return;
        if (entry.pending === 0) {
          setData((d) => ({
            ...d,
            progress: { ...d.progress, lessons: { ...d.progress.lessons, [lessonId]: res.lesson } },
          }));
        }
      } catch (err) {
        entry.pending = Math.max(0, entry.pending - 1);
        if (myGen !== gen.current) return;
        handleAuthLoss(err);
        showToast((err && err.message) || 'Could not save lesson progress.', 'error');
        if (entry.pending === 0) {
          try {
            const b = await api.bootstrap();
            if (myGen === gen.current && pendingCount.current === 0) applyBootstrap(b);
          } catch {
            /* keep local state */
          }
        }
      }
    });
    return entry.tail;
  }, [applyBootstrap, handleAuthLoss, setData, showToast, track]);

  const queueGate = useCallback((stageId, patch) => {
    const myGen = gen.current;
    setData((d) => {
      const cur = (d.progress.gates && d.progress.gates[stageId]) || { checked: {}, notes: '' };
      let checked = cur.checked || {};
      if (patch.checked) {
        checked = { ...checked };
        Object.entries(patch.checked).forEach(([k, v]) => {
          if (v) checked[k] = true;
          else delete checked[k];
        });
      }
      const next = { ...cur, checked };
      if (patch.notes !== undefined) next.notes = patch.notes;
      return { ...d, progress: { ...d.progress, gates: { ...d.progress.gates, [stageId]: next } } };
    });
    const entry = gateQueues.current[stageId] || { tail: Promise.resolve(), pending: 0 };
    entry.pending += 1;
    gateQueues.current[stageId] = entry;
    const payload = { ...patch };
    entry.tail = entry.tail.then(async () => {
      try {
        const res = await track(() => api.updateGate(stageId, payload));
        entry.pending -= 1;
        if (myGen !== gen.current) return;
        if (entry.pending === 0) {
          setData((d) => ({
            ...d,
            progress: { ...d.progress, gates: { ...d.progress.gates, [stageId]: res.gate } },
          }));
        }
      } catch (err) {
        entry.pending = Math.max(0, entry.pending - 1);
        if (myGen !== gen.current) return;
        handleAuthLoss(err);
        showToast((err && err.message) || 'Could not save stage notes.', 'error');
        if (entry.pending === 0) {
          try {
            const b = await api.bootstrap();
            if (myGen === gen.current && pendingCount.current === 0) applyBootstrap(b);
          } catch {
            /* keep local state */
          }
        }
      }
    });
    return entry.tail;
  }, [applyBootstrap, handleAuthLoss, setData, showToast, track]);

  // -------------------------------------------------------------------------
  // Weekly reviews
  // -------------------------------------------------------------------------
  const saveWeeklyReview = useCallback(async (weekOf, rec) => {
    const res = await track(() => api.saveReview(weekOf, rec));
    setData((d) => {
      const exists = d.reviews.some((r) => r.weekOf === res.review.weekOf);
      return {
        ...d,
        reviews: exists
          ? d.reviews.map((r) => (r.weekOf === res.review.weekOf ? res.review : r))
          : [res.review, ...d.reviews],
      };
    });
    return res.review;
  }, [setData, track]);

  const deleteWeeklyReview = useCallback(async (weekOf) => {
    await track(() => api.deleteReview(weekOf));
    setData((d) => ({ ...d, reviews: d.reviews.filter((r) => r.weekOf !== weekOf) }));
  }, [setData, track]);

  // -------------------------------------------------------------------------
  // Profile (settings + leak focus)
  // -------------------------------------------------------------------------
  const updateProfile = useCallback(async (patch) => {
    const res = await track(() => api.updateProfile(patch));
    setUserBoth(res.user);
    return res.user;
  }, [setUserBoth, track]);

  // -------------------------------------------------------------------------
  // Backup / restore / reset
  // -------------------------------------------------------------------------
  const exportBackup = useCallback(async () => {
    return api.exportData();
  }, []);

  const importBackup = useCallback(async (payload) => {
    const b = await track(() => api.importData(payload));
    applyBootstrap(b, { bump: true });
  }, [applyBootstrap, track]);

  const resetAllData = useCallback(async () => {
    const b = await track(() => api.resetData());
    applyBootstrap(b, { bump: true });
  }, [applyBootstrap, track]);

  const value = useMemo(() => ({
    phase,
    bootError,
    authNotice,
    setAuthNotice,
    user,
    data,
    saveStatus,
    toast,
    showToast,
    retryBoot,
    login,
    register,
    logout,
    saveSession,
    deleteSession,
    addLedger,
    deleteLedger,
    saveLeak,
    deleteLeak,
    saveDrill,
    deleteDrill,
    updateLesson: queueLesson,
    updateGate: queueGate,
    saveWeeklyReview,
    deleteWeeklyReview,
    updateProfile,
    exportBackup,
    importBackup,
    resetAllData,
  }), [
    phase, bootError, authNotice, user, data, saveStatus, toast, showToast, retryBoot,
    login, register, logout, saveSession, deleteSession, addLedger, deleteLedger,
    saveLeak, deleteLeak, saveDrill, deleteDrill, queueLesson, queueGate,
    saveWeeklyReview, deleteWeeklyReview, updateProfile, exportBackup, importBackup, resetAllData,
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
