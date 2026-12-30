import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { api } from '../api.js';
import seed from '../seed.js';
import { curriculumTotals, fmtNum, int, num, round2, stakeLabel } from '../lib/calc.js';
import { downloadJSONBackup, exportDrillsCSV, exportLeaksCSV, exportReviewsCSV, exportSessionsCSV } from '../lib/export.js';
import { CardHead, Field } from '../components/ui.jsx';

function PasswordForm() {
  const { showToast } = useApp();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    if (busy) return;
    if (!current) {
      showToast('Enter your current password.', 'error');
      return;
    }
    if (next.length < 10) {
      showToast('New password must be at least 10 characters.', 'error');
      return;
    }
    if (next !== confirm) {
      showToast('The two new passwords do not match.', 'error');
      return;
    }
    setBusy(true);
    try {
      await api.changePassword({ currentPassword: current, newPassword: next });
      setCurrent('');
      setNext('');
      setConfirm('');
      showToast('Password updated.');
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not change the password.', 'error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} autoComplete="off" noValidate>
      <div className="form-grid">
        <Field label="Current password">
          <input type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} required />
        </Field>
        <Field label="New password (at least 10 characters)">
          <input type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} minLength={10} required />
        </Field>
        <Field label="Confirm new password">
          <input type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} minLength={10} required />
        </Field>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn ghost" disabled={busy}>
          {busy ? 'Updating…' : 'Change password'}
        </button>
      </div>
    </form>
  );
}

function SettingsForm({ settings }) {
  const { updateProfile, showToast } = useApp();
  const [form, setForm] = useState({
    start: String(settings.startingBankroll),
    stake: settings.currentStake,
    hands: String(settings.weeklyHandsGoal),
    sessions: String(settings.weeklySessionsGoal),
    study: String(settings.weeklyStudyHoursGoal),
  });
  const [busy, setBusy] = useState(false);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (busy) return;
    const start = num(form.start, NaN);
    if (!Number.isFinite(start) || start < 0) {
      showToast('Starting bankroll must be 0 or more.', 'error');
      return;
    }
    const payload = {
      startingBankroll: round2(start),
      currentStake: seed.stakes.some((s) => s.name === form.stake) ? form.stake : '5NL',
      weeklyHandsGoal: Math.max(0, int(form.hands, 4400)),
      weeklySessionsGoal: Math.max(1, int(form.sessions, 3)),
      weeklyStudyHoursGoal: Math.max(0, num(form.study, 4)),
    };
    setBusy(true);
    try {
      await updateProfile({ settings: payload });
      showToast('Settings saved.');
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not save settings.', 'error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} autoComplete="off" noValidate>
      <div className="form-grid">
        <Field label="Starting bankroll ($)">
          <input type="number" step="0.01" min="0" value={form.start} onChange={(e) => update('start', e.target.value)} required />
        </Field>
        <Field label="Current stake">
          <select value={form.stake} onChange={(e) => update('stake', e.target.value)}>
            {seed.stakes.map((s) => (
              <option key={s.name} value={s.name}>
                {stakeLabel(s)}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Weekly hands goal">
          <input type="number" min="0" step="1" value={form.hands} onChange={(e) => update('hands', e.target.value)} />
        </Field>
        <Field label="Weekly sessions goal">
          <input type="number" min="1" step="1" value={form.sessions} onChange={(e) => update('sessions', e.target.value)} />
        </Field>
        <Field label="Weekly study hours goal">
          <input type="number" min="0" step="0.5" value={form.study} onChange={(e) => update('study', e.target.value)} />
        </Field>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn primary" disabled={busy}>
          {busy ? 'Saving…' : 'Save settings'}
        </button>
      </div>
    </form>
  );
}

export default function Settings() {
  const { user, data, exportBackup, importBackup, resetAllData, logout, showToast } = useApp();
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(''); // 'export' | 'import' | 'reset' | ''

  const t = curriculumTotals(data.progress, seed);
  const bytes = new Blob([JSON.stringify(data)]).size;

  async function onExportJSON() {
    if (busy) return;
    setBusy('export');
    try {
      const payload = await exportBackup();
      downloadJSONBackup(payload);
      showToast('JSON backup downloaded.');
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not export the backup.', 'error');
    } finally {
      setBusy('');
    }
  }

  function onExportCSV(kind) {
    let count = 0;
    if (kind === 'sessions') {
      count = exportSessionsCSV(data);
      showToast(`${count} session(s) exported.`);
    } else if (kind === 'leaks') {
      count = exportLeaksCSV(data);
      showToast(`${count} leak(s) exported.`);
    } else if (kind === 'drills') {
      count = exportDrillsCSV(data);
      showToast(`${count} drill(s) exported.`);
    } else if (kind === 'reviews') {
      count = exportReviewsCSV(data);
      showToast(`${count} weekly review(s) exported.`);
    }
  }

  async function onFileChange(e) {
    const input = e.target;
    const file = input.files && input.files[0];
    if (!file) return;
    let parsed;
    try {
      parsed = JSON.parse(await file.text());
    } catch {
      showToast('Import failed: that file is not valid JSON.', 'error');
      input.value = '';
      return;
    }
    const incoming = parsed && typeof parsed === 'object' && parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) {
      showToast('Import failed: unrecognised backup file.', 'error');
      input.value = '';
      return;
    }
    if (!window.confirm('Replace ALL current tracker data with this backup? Your current sessions, leaks, drills, progress and reviews will be overwritten.')) {
      input.value = '';
      return;
    }
    setBusy('import');
    try {
      await importBackup(parsed);
      showToast('Backup imported.');
    } catch (err) {
      showToast(`Import failed: ${err && err.message ? err.message : 'invalid file'}`, 'error');
    } finally {
      setBusy('');
      input.value = '';
    }
  }

  async function onReset() {
    if (busy) return;
    if (
      !window.confirm(
        'Reset ALL tracker data (sessions, bankroll ledger, leaks, drills, curriculum ticks, reviews, settings)? This cannot be undone unless you exported a JSON backup.'
      )
    ) {
      return;
    }
    if (!window.confirm('Last check: really erase everything and start fresh?')) return;
    setBusy('reset');
    try {
      await resetAllData();
      showToast('All tracker data erased. Starting fresh.');
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not reset the data.', 'error');
    } finally {
      setBusy('');
    }
  }

  async function onLogout() {
    await logout();
    navigate('/login', { replace: true });
  }

  return (
    <>
      <div className="card">
        <CardHead title="Settings" right={<span className="muted small">Stake, bankroll and weekly goals</span>} />
        <SettingsForm key={JSON.stringify(user.settings)} settings={user.settings} />
      </div>

      <div className="card">
        <CardHead title="Your data" />
        <p className="small muted" id="data-summary">
          {data.sessions.length} session(s) · {data.leaks.length} leak(s) · {data.drills.length} drill(s) · {data.reviews.length} review(s) ·{' '}
          {t.lessonsDone}/{t.lessonsTotal} lessons · {t.gatesDone}/{t.gatesTotal} gates · {data.ledger.length} ledger entr
          {data.ledger.length === 1 ? 'y' : 'ies'} · about {fmtNum(bytes / 1024, 1)} KB of tracker data stored in your account.
        </p>
        <div className="form-actions">
          <button type="button" className="btn primary" onClick={onExportJSON} disabled={busy === 'export'}>
            {busy === 'export' ? 'Preparing…' : 'Download JSON backup'}
          </button>
          <button type="button" className="btn ghost" onClick={() => fileRef.current && fileRef.current.click()} disabled={busy === 'import'}>
            {busy === 'import' ? 'Importing…' : 'Import JSON backup'}
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" onChange={onFileChange} style={{ display: 'none' }} />
        </div>
        <p className="muted small" style={{ marginTop: 8 }}>
          The JSON backup is a full snapshot (sessions, ledger, leaks, drills, lesson notes, gates, reviews and settings). Importing replaces
          everything in your account. Backups made by the old offline tracker are accepted too.
        </p>
      </div>

      <div className="card">
        <CardHead title="CSV exports" right={<span className="muted small">For spreadsheets — read-only snapshots</span>} />
        <div className="form-actions">
          <button type="button" className="btn ghost" onClick={() => onExportCSV('sessions')}>
            Export sessions CSV
          </button>
          <button type="button" className="btn ghost" onClick={() => onExportCSV('leaks')}>
            Export leaks CSV
          </button>
          <button type="button" className="btn ghost" onClick={() => onExportCSV('drills')}>
            Export drills CSV
          </button>
          <button type="button" className="btn ghost" onClick={() => onExportCSV('reviews')}>
            Export weekly reviews CSV
          </button>
        </div>
      </div>

      <div className="card">
        <CardHead title="Account" right={<span className="badge">{user.email}</span>} />
        <p className="small muted">
          You are signed in as <strong>{user.email}</strong>. Sessions last up to 30 days per device; signing out ends this one. Changing your
          password keeps you signed in here and signs out your other devices the next time they check in.
        </p>
        <PasswordForm />
        <div className="form-actions">
          <button type="button" className="btn ghost" onClick={onLogout}>
            Sign out
          </button>
        </div>
      </div>

      <div className="card danger-zone">
        <CardHead title="Danger zone" />
        <p className="small muted">
          Erase every session, ledger entry, leak, drill, lesson tick, gate and review in your account and reset settings to the starting default
          (starting bankroll $500, 5NL). Export a JSON backup first if you might want the data back.
        </p>
        <div className="form-actions">
          <button type="button" className="btn danger" onClick={onReset} disabled={busy === 'reset'}>
            {busy === 'reset' ? 'Erasing…' : 'Reset all data'}
          </button>
        </div>
      </div>
    </>
  );
}
