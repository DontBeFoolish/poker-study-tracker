function iso(value) {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'string') return value;
  return '';
}

export function presentSession(doc) {
  return {
    id: String(doc._id),
    date: doc.date,
    stake: doc.stake,
    tables: doc.tables,
    hands: doc.hands,
    minutes: doc.minutes,
    result: doc.result,
    energy: doc.energy,
    tilt: doc.tilt,
    focus: doc.focus,
    reviewed: doc.reviewed,
    leakId: doc.leakId ? String(doc.leakId) : '',
    notes: doc.notes || '',
    createdAt: iso(doc.createdAt),
  };
}

export function presentLedger(doc) {
  return {
    id: String(doc._id),
    date: doc.date,
    type: doc.type,
    amount: doc.amount,
    note: doc.note || '',
    createdAt: iso(doc.createdAt),
  };
}

export function presentLeak(doc) {
  return {
    id: String(doc._id),
    date: doc.date,
    title: doc.title,
    evidence: doc.evidence || '',
    cost: doc.cost || '',
    drill: doc.drill || '',
    status: doc.status,
    reviewDate: doc.reviewDate || '',
    notes: doc.notes || '',
    createdAt: iso(doc.createdAt),
  };
}

export function presentDrill(doc) {
  return {
    id: String(doc._id),
    date: doc.date,
    type: doc.type || 'Other',
    name: doc.name,
    minutes: doc.minutes,
    score: doc.score === null || doc.score === undefined ? null : doc.score,
    notes: doc.notes || '',
    createdAt: iso(doc.createdAt),
  };
}

export function presentReview(doc) {
  return {
    id: String(doc._id),
    weekOf: doc.weekOf,
    hands: doc.hands,
    sessions: doc.sessions,
    studyHours: doc.studyHours,
    result: doc.result,
    processScore: doc.processScore,
    biggestWin: doc.biggestWin || '',
    biggestLeak: doc.biggestLeak || '',
    nextFocus: doc.nextFocus || '',
    notes: doc.notes || '',
    savedAt: iso(doc.savedAt),
  };
}

export function presentProgress(progress) {
  const lessons = {};
  const gates = {};
  if (progress) {
    (progress.lessons || []).forEach((l) => {
      lessons[l.lessonId] = { done: !!l.done, note: l.note || '', date: l.date || '' };
    });
    (progress.gates || []).forEach((g) => {
      const checked = {};
      (g.checked || []).forEach((i) => {
        checked[String(i)] = true;
      });
      gates[g.stageId] = { checked, notes: g.notes || '' };
    });
  }
  return { lessons, gates };
}
