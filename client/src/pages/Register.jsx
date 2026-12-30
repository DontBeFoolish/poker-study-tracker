import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { api } from '../api.js';
import { AuthLayout } from './AuthLayout.jsx';

export default function RegisterPage() {
  const { register } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [signupCode, setSignupCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [health, setHealth] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api
      .health()
      .then((h) => {
        if (!cancelled) setHealth(h);
      })
      .catch(() => {
        if (!cancelled) setHealth(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    if (busy) return;
    setError('');
    if (!email.trim()) {
      setError('Enter your email address.');
      return;
    }
    if (password.length < 10) {
      setError('Password must be at least 10 characters.');
      return;
    }
    if (password !== confirm) {
      setError('The two passwords do not match.');
      return;
    }
    if (!signupCode.trim()) {
      setError('Enter the signup code from your server settings.');
      return;
    }
    setBusy(true);
    try {
      await register(email.trim(), password, signupCode.trim());
      navigate('/app/dashboard', { replace: true });
    } catch (err) {
      setError(err && err.message ? err.message : 'Registration failed.');
      setBusy(false);
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="One account keeps your tracker synced across your phone and computer. Registration is protected by a signup code."
    >
      {health && health.signupEnabled === false ? (
        <div className="alert warn">
          Registration is currently closed on this server. An admin can enable it by setting <code>SIGNUP_CODE</code> in the server environment.
        </div>
      ) : null}
      {error ? <div className="alert danger">{error}</div> : null}
      <form onSubmit={onSubmit} autoComplete="on" noValidate>
        <div className="form-grid one-col">
          <label className="field">
            <span>Email</span>
            <input type="email" name="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label className="field">
            <span>Password (at least 10 characters)</span>
            <input
              type="password"
              name="new-password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={10}
              required
            />
          </label>
          <label className="field">
            <span>Confirm password</span>
            <input
              type="password"
              name="confirm-password"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              minLength={10}
              required
            />
          </label>
          <label className="field">
            <span>Signup code</span>
            <input
              type="text"
              name="signup-code"
              autoComplete="off"
              value={signupCode}
              onChange={(e) => setSignupCode(e.target.value)}
              required
            />
          </label>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn primary block" disabled={busy}>
            {busy ? 'Creating account…' : 'Create account'}
          </button>
        </div>
      </form>
      <p className="auth-switch">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
