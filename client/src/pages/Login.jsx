import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { AuthLayout } from './AuthLayout.jsx';

export default function LoginPage() {
  const { login, authNotice } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    if (busy) return;
    setError('');
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }
    setBusy(true);
    try {
      await login(email.trim(), password);
      navigate('/app/dashboard', { replace: true });
    } catch (err) {
      setError(err && err.message ? err.message : 'Sign-in failed.');
      setBusy(false);
    }
  }

  return (
    <AuthLayout
      title="Sign in"
      subtitle="Your sessions, bankroll, leaks, drills and curriculum progress live in your account — open the same URL on any device."
    >
      {authNotice ? <div className="alert warn">{authNotice}</div> : null}
      {error ? <div className="alert danger">{error}</div> : null}
      <form onSubmit={onSubmit} autoComplete="on" noValidate>
        <div className="form-grid one-col">
          <label className="field">
            <span>Email</span>
            <input type="email" name="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn primary block" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </div>
      </form>
      <p className="auth-switch">
        First time here? <Link to="/register">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
