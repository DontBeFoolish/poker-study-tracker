export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request(path, { method = 'GET', body } = {}) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      credentials: 'same-origin',
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('Cannot reach the server. Check your connection and try again.', 0);
  }
  if (res.status === 204) return null;
  const text = await res.text();
  let payload = null;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = null;
    }
  }
  if (!res.ok) {
    const message = (payload && payload.error) || `Request failed (${res.status})`;
    throw new ApiError(message, res.status);
  }
  return payload;
}

export const api = {
  health: () => request('/health'),
  register: (body) => request('/auth/register', { method: 'POST', body }),
  login: (body) => request('/auth/login', { method: 'POST', body }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  changePassword: (body) => request('/auth/password', { method: 'POST', body }),
  bootstrap: () => request('/bootstrap'),

  createSession: (body) => request('/sessions', { method: 'POST', body }),
  updateSession: (id, body) => request(`/sessions/${id}`, { method: 'PUT', body }),
  deleteSession: (id) => request(`/sessions/${id}`, { method: 'DELETE' }),

  addLedger: (body) => request('/ledger', { method: 'POST', body }),
  deleteLedger: (id) => request(`/ledger/${id}`, { method: 'DELETE' }),

  createLeak: (body) => request('/leaks', { method: 'POST', body }),
  updateLeak: (id, body) => request(`/leaks/${id}`, { method: 'PUT', body }),
  deleteLeak: (id) => request(`/leaks/${id}`, { method: 'DELETE' }),

  createDrill: (body) => request('/drills', { method: 'POST', body }),
  updateDrill: (id, body) => request(`/drills/${id}`, { method: 'PUT', body }),
  deleteDrill: (id) => request(`/drills/${id}`, { method: 'DELETE' }),

  updateLesson: (lessonId, patch) => request(`/progress/lessons/${encodeURIComponent(lessonId)}`, { method: 'PUT', body: patch }),
  updateGate: (stageId, patch) => request(`/progress/gates/${encodeURIComponent(stageId)}`, { method: 'PUT', body: patch }),

  saveReview: (weekOf, body) => request(`/reviews/${weekOf}`, { method: 'PUT', body }),
  deleteReview: (weekOf) => request(`/reviews/${weekOf}`, { method: 'DELETE' }),

  updateProfile: (body) => request('/profile', { method: 'PATCH', body }),

  exportData: () => request('/export'),
  importData: (body) => request('/import', { method: 'POST', body }),
  resetData: () => request('/data', { method: 'DELETE' }),
};
