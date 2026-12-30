import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import seed from '../seed.js';
import {
  byDateDesc,
  currentBankroll,
  fmtMoney,
  fmtSignedMoney,
  ledgerSigned,
  num,
  round2,
  stakeInfo,
  sum,
  toDateStr,
  validDateOrToday,
} from '../lib/calc.js';
import { CardHead, Empty, Field, MdLite, Stat } from '../components/ui.jsx';

function StartingForm({ value }) {
  const { updateProfile, showToast } = useApp();
  const [input, setInput] = useState(String(value));
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const v = num(input, NaN);
    if (!Number.isFinite(v) || v < 0) {
      showToast('Enter a starting bankroll of 0 or more.', 'error');
      return;
    }
    setBusy(true);
    try {
      await updateProfile({ settings: { startingBankroll: round2(v) } });
      showToast('Starting bankroll saved.');
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not save the starting bankroll.', 'error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} autoComplete="off" noValidate>
      <div className="form-grid">
        <Field label="Starting bankroll ($)">
          <input type="number" step="0.01" min="0" value={input} onChange={(e) => setInput(e.target.value)} required />
        </Field>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn primary" disabled={busy}>
          {busy ? 'Saving…' : 'Save starting bankroll'}
        </button>
      </div>
    </form>
  );
}

export default function Bankroll() {
  const { user, data, addLedger, deleteLedger, showToast } = useApp();
  const [ledgerForm, setLedgerForm] = useState({ date: toDateStr(), type: 'deposit', amount: '', note: '' });
  const [busy, setBusy] = useState(false);

  const total = currentBankroll(user, data);
  const cur = stakeInfo(seed, user.settings.currentStake);
  const netLedger = sum(data.ledger, ledgerSigned);
  const netSessions = sum(data.sessions, (s) => s.result);
  const buyins = cur.buyin > 0 ? total / cur.buyin : 0;
  const ledgerRows = useMemo(() => data.ledger.slice().sort(byDateDesc), [data.ledger]);
  const lane = seed.lane;

  function update(key, value) {
    setLedgerForm((f) => ({ ...f, [key]: value }));
  }

  async function onAddLedger(e) {
    e.preventDefault();
    if (busy) return;
    let amount = num(ledgerForm.amount, NaN);
    if (!Number.isFinite(amount) || amount === 0) {
      showToast('Enter a non-zero amount.', 'error');
      return;
    }
    if (ledgerForm.type === 'deposit' || ledgerForm.type === 'withdrawal') amount = Math.abs(amount);
    else amount = round2(amount);
    setBusy(true);
    try {
      await addLedger({
        date: validDateOrToday(ledgerForm.date),
        type: ledgerForm.type,
        amount,
        note: ledgerForm.note.trim(),
      });
      setLedgerForm({ date: toDateStr(), type: ledgerForm.type, amount: '', note: '' });
      showToast('Ledger entry added.');
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not add the ledger entry.', 'error');
    } finally {
      setBusy(false);
    }
  }

  async function onDeleteLedger(e) {
    if (!window.confirm(`Delete this ledger entry (${e.date}, ${fmtSignedMoney(ledgerSigned(e))})?`)) return;
    try {
      await deleteLedger(e.id);
      showToast('Ledger entry deleted.');
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not delete the ledger entry.', 'error');
    }
  }

  const laneRows = [
    ['Game', lane.game],
    ['Depth', lane.depth],
    ['Start', `${lane.start_stake} with ${lane.start_bankroll}`],
    ['Tables', lane.tables],
    ['Session stop', lane.session_stop],
    ['Weekly stop', lane.weekly_stop],
    ['Move up', lane.move_up],
    ['Move down', lane.move_down],
    ['Weekly rhythm', lane.weekly],
    ['Never', lane.prohibited],
  ];

  return (
    <>
      <div className="grid stats">
        <Stat label="Current bankroll" value={fmtMoney(total)} sub={`${buyins.toFixed(1)} buy-ins at ${cur.name} ($${cur.buyin.toFixed(0)} each)`} />
        <Stat label="Starting bankroll" value={fmtMoney(user.settings.startingBankroll)} sub="edit on the left" />
        <Stat
          label="Deposits / withdrawals"
          value={fmtSignedMoney(netLedger)}
          tone={netLedger >= 0 ? 'pos' : 'neg'}
          sub={`${data.ledger.length} ledger entr${data.ledger.length === 1 ? 'y' : 'ies'}`}
        />
        <Stat
          label="Session winnings"
          value={fmtSignedMoney(netSessions)}
          tone={netSessions >= 0 ? 'pos' : 'neg'}
          sub={`${data.sessions.length} session(s)`}
        />
      </div>

      <div className="two-col">
        <div className="card">
          <CardHead title="Starting bankroll" />
          <p className="muted small">
            The amount you began the tracker with. Edit it once when you start; use the ledger for later deposits, withdrawals or corrections.
          </p>
          <StartingForm key={String(user.settings.startingBankroll)} value={user.settings.startingBankroll} />
        </div>
        <div className="card">
          <CardHead title="Add ledger entry" />
          <form onSubmit={onAddLedger} autoComplete="off" noValidate>
            <div className="form-grid">
              <Field label="Date">
                <input type="date" value={ledgerForm.date} onChange={(e) => update('date', e.target.value)} required />
              </Field>
              <Field label="Type">
                <select value={ledgerForm.type} onChange={(e) => update('type', e.target.value)}>
                  <option value="deposit">Deposit (+)</option>
                  <option value="withdrawal">Withdrawal (−)</option>
                  <option value="adjustment">Adjustment (+/−)</option>
                </select>
              </Field>
              <Field label="Amount ($)">
                <input type="number" step="0.01" value={ledgerForm.amount} onChange={(e) => update('amount', e.target.value)} required />
              </Field>
              <Field label="Note" className="span2">
                <input
                  type="text"
                  maxLength={200}
                  placeholder="e.g. monthly transfer from savings; bonus; correction"
                  value={ledgerForm.note}
                  onChange={(e) => update('note', e.target.value)}
                />
              </Field>
            </div>
            <p className="muted small" style={{ marginTop: 8 }}>
              Deposits add to your bankroll; withdrawals subtract. Session winnings and losses are entered on the Sessions tab.
            </p>
            <div className="form-actions">
              <button type="submit" className="btn primary" disabled={busy}>
                {busy ? 'Adding…' : 'Add entry'}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="card">
        <CardHead title="Ledger" right={<span className="muted small">Deposits, withdrawals and adjustments only</span>} />
        <div className="table-wrap">
          {ledgerRows.length === 0 ? (
            <Empty>No ledger entries. Log deposits, withdrawals and corrections here — session results come from the Sessions tab.</Empty>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th className="num">Amount</th>
                  <th>Note</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {ledgerRows.map((e) => {
                  const amt = ledgerSigned(e);
                  return (
                    <tr key={e.id}>
                      <td>{e.date}</td>
                      <td>
                        <span className="badge">{e.type}</span>
                      </td>
                      <td className={`num ${amt >= 0 ? 'pos' : 'neg'}`}>{fmtSignedMoney(amt)}</td>
                      <td className="notes-cell">{e.note}</td>
                      <td className="actions">
                        <button type="button" className="btn danger sm" onClick={() => onDeleteLedger(e)}>
                          Del
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="card">
        <CardHead title="Move-up, move-down and shot rules" />
        <div className="table-wrap">
          <table>
            <tbody>
              {laneRows.map(([label, text]) => (
                <tr key={label}>
                  <td style={{ width: 130 }}>
                    <strong>{label}</strong>
                  </td>
                  <td>
                    <MdLite text={text} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h4>Move-up / move-down table</h4>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Move</th>
                <th>Bankroll threshold</th>
                <th>Hands and gates</th>
                <th>Move down if</th>
              </tr>
            </thead>
            <tbody>
              {seed.moveUp.map((m) => (
                <tr key={m.move}>
                  <td className="nowrap">
                    <strong>{m.move}</strong>
                  </td>
                  <td>
                    <MdLite text={m.bankroll_rule} />
                  </td>
                  <td>
                    <MdLite text={m.hands_skill_gate} />
                  </td>
                  <td>
                    <MdLite text={m.move_down} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h4>Shot policy</h4>
        <p className="small">
          <MdLite text={seed.shotPolicy} />
        </p>
      </div>
    </>
  );
}
