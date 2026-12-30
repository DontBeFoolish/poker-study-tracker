import { Fragment } from 'react';

/** Render the tiny bit of Markdown used by the curriculum data: **bold** only. */
export function MdLite({ text }) {
  const parts = String(text === null || text === undefined ? '' : text).split('**');
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>
      )}
    </>
  );
}

export function Bar({ pct, tone = '' }) {
  const p = Math.min(100, Math.max(0, Math.round((Number.isFinite(pct) ? pct : 0) * 100)));
  return (
    <div className={`bar ${tone}`}>
      <span style={{ width: `${p}%` }} />
    </div>
  );
}

export function Stat({ label, value, sub, tone = '', valueSm = false }) {
  return (
    <div className="stat">
      <div className="label">{label}</div>
      <div className={`value ${valueSm ? 'sm' : ''} ${tone}`.trim()}>{value}</div>
      {sub !== undefined && sub !== null ? <div className="sub">{sub}</div> : null}
    </div>
  );
}

export function Empty({ children }) {
  return <div className="empty">{children}</div>;
}

export function Alert({ kind = 'info', children }) {
  return <div className={`alert ${kind}`}>{children}</div>;
}

export function Field({ label, className = '', children }) {
  return (
    <label className={`field ${className}`.trim()}>
      <span>{label}</span>
      {children}
    </label>
  );
}

export function CardHead({ title, right }) {
  return (
    <div className="card-head">
      <h2>{title}</h2>
      {right}
    </div>
  );
}

export function Spinner({ label = 'Saving…' }) {
  return <span className="spinner-text">{label}</span>;
}
