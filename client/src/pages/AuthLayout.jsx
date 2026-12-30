export function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="auth-wrap">
      <div className="auth-brand">
        <span className="suit">♠</span> Poker Study Tracker
        <span className="auth-brand-sub">6-max No-Limit Hold&apos;em cash · 100bb · micro-stakes → low-stakes</span>
      </div>
      <div className="card auth-card">
        <h1>{title}</h1>
        {subtitle ? <p className="muted small">{subtitle}</p> : null}
        {children}
      </div>
      <p className="auth-foot">
        Educational study tool. No guaranteed profit — rake, variance and skill gaps can all lose money. Play only with money you can afford to
        lose and follow your local law and poker-site terms.
      </p>
    </div>
  );
}
