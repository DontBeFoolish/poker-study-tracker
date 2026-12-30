import { Suspense, lazy, useEffect } from 'react';
import { Navigate, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { useApp } from './context/AppContext.jsx';
import { TABS, TAB_IDS } from './lib/calc.js';
import LoginPage from './pages/Login.jsx';
import RegisterPage from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Sessions from './pages/Sessions.jsx';
import Bankroll from './pages/Bankroll.jsx';
import Leaks from './pages/Leaks.jsx';
import Drills from './pages/Drills.jsx';
import Curriculum from './pages/Curriculum.jsx';
import WeeklyReview from './pages/WeeklyReview.jsx';
import Resources from './pages/Resources.jsx';
import Settings from './pages/Settings.jsx';

const Library = lazy(() => import('./pages/Library.jsx'));

const PAGES = {
  dashboard: Dashboard,
  sessions: Sessions,
  bankroll: Bankroll,
  leaks: Leaks,
  drills: Drills,
  curriculum: Curriculum,
  library: Library,
  review: WeeklyReview,
  resources: Resources,
  settings: Settings,
};

function pillText(status) {
  if (status === 'saving') return 'Saving…';
  if (status === 'error') return 'Save failed — retry';
  if (status === 'saved') return 'Saved to cloud';
  return 'Saved to cloud';
}

function AppShell() {
  const { user, saveStatus, logout } = useApp();
  const { tab } = useParams();
  const navigate = useNavigate();
  const active = TAB_IDS.includes(tab) ? tab : 'dashboard';

  useEffect(() => {
    if (!TAB_IDS.includes(tab)) navigate('/app/dashboard', { replace: true });
  }, [tab, navigate]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [active]);

  const Page = PAGES[active] || Dashboard;

  async function handleLogout() {
    await logout();
    navigate('/login', { replace: true });
  }

  return (
    <>
      <header className="top">
        <div className="brand">
          <span className="suit">♠</span> Poker Study Tracker
          <span className="sub">6-max No-Limit Hold&apos;em cash · 100bb · micro-stakes → low-stakes</span>
        </div>
        <div className="top-right">
          <span
            className={`pill ${saveStatus === 'saving' || saveStatus === 'saved' ? 'flash' : ''} ${saveStatus === 'error' ? 'err' : ''}`.trim()}
            title={
              saveStatus === 'error'
                ? 'The last change could not be saved. Check your connection and try again.'
                : 'Your data is stored in your account and synced across devices.'
            }
          >
            {pillText(saveStatus)}
          </span>
          <span className="top-email" title={user.email}>
            {user.email}
          </span>
          <button type="button" className="btn ghost sm top-logout" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </header>

      <nav className="tabs" role="tablist" aria-label="Tracker sections">
        {TABS.map((t) => (
          <NavLink
            key={t.id}
            to={`/app/${t.id}`}
            className={({ isActive }) => `tab-btn ${isActive ? 'active' : ''}`.trim()}
            role="tab"
            aria-selected={active === t.id}
          >
            {t.label}
          </NavLink>
        ))}
      </nav>

      <main key={active} className="panel active">
        <Suspense fallback={<div className="card muted small">Loading…</div>}>
          <Page />
        </Suspense>
      </main>

      <footer className="foot">
        Educational study tool, not gambling advice. Play only with money you can afford to lose. No guaranteed profit — rake, variance and
        skill gaps can all lose money. Check your local law, age rules and poker-site terms.
      </footer>
    </>
  );
}

export default function App() {
  const { phase, bootError, user, toast, retryBoot } = useApp();

  if (phase === 'booting') {
    return (
      <div className="boot">
        <div className="boot-card">
          <span className="boot-suit">♠</span>
          <h1>Poker Study Tracker</h1>
          <p>Loading your study data…</p>
          <p className="muted small">Free hosting can take up to a minute to wake up.</p>
        </div>
      </div>
    );
  }

  if (phase === 'booterror') {
    return (
      <div className="boot">
        <div className="boot-card">
          <h1>Can&apos;t reach the server</h1>
          <p>{bootError}</p>
          <button type="button" className="btn primary" onClick={retryBoot}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  const toastEl = (
    <div className={`toast ${toast ? 'show' : ''} ${toast && toast.type === 'error' ? 'error' : ''}`.trim()} role="status" aria-live="polite">
      {toast ? toast.message : ''}
    </div>
  );

  if (!user) {
    return (
      <>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
        {toastEl}
      </>
    );
  }

  return (
    <>
      <Routes>
        <Route path="/app/:tab" element={<AppShell />} />
        <Route path="*" element={<Navigate to="/app/dashboard" replace />} />
      </Routes>
      {toastEl}
    </>
  );
}
