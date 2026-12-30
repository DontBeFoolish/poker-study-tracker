import { Empty } from './ui.jsx';
import { fmtMoney, fmtShort } from '../lib/calc.js';

export default function BankrollChart({ series }) {
  const { pts, start, eventCount } = series;
  if (!eventCount) {
    return <Empty>No sessions or ledger entries yet. Log your first session and the curve appears here.</Empty>;
  }
  const W = 760;
  const H = 230;
  const L = 62;
  const R = 18;
  const T = 16;
  const B = 30;
  const vals = pts.map((p) => p.value);
  let min = Math.min(...vals, start);
  let max = Math.max(...vals, start);
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const pad = (max - min) * 0.08;
  min -= pad;
  max += pad;
  const n = pts.length;
  const xOf = (i) => L + (n === 1 ? 0.5 : i / (n - 1)) * (W - L - R);
  const yOf = (v) => T + ((max - v) / (max - min)) * (H - T - B);
  const linePts = pts.map((p, i) => `${xOf(i).toFixed(1)},${yOf(p.value).toFixed(1)}`).join(' ');
  const area = `${linePts} ${xOf(n - 1).toFixed(1)},${H - B} ${xOf(0).toFixed(1)},${H - B}`;
  const zeroY = yOf(start);
  const last = pts[pts.length - 1];
  const firstDate = fmtShort(pts[0].date);
  const lastDate = fmtShort(last.date);

  return (
    <>
      <div className="chart-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Bankroll curve from ${firstDate} to ${lastDate}`}>
          {[max, (max + min) / 2, min].map((v, i) => {
            const y = yOf(v).toFixed(1);
            return (
              <g key={i}>
                <line x1={L} y1={y} x2={W - R} y2={y} stroke="#e8edf2" strokeWidth="1" />
                <text x={L - 8} y={(Number(y) + 4).toFixed(1)} textAnchor="end" className="svg-label">
                  {fmtMoney(v, 0)}
                </text>
              </g>
            );
          })}
          <line x1={L} y1={zeroY.toFixed(1)} x2={W - R} y2={zeroY.toFixed(1)} stroke="#9fb0c0" strokeWidth="1" strokeDasharray="5 4" />
          <polygon points={area} fill="rgba(27,127,90,.10)" />
          <polyline points={linePts} fill="none" stroke="#1b7f5a" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={xOf(n - 1).toFixed(1)} cy={yOf(last.value).toFixed(1)} r="4" fill="#1b7f5a" />
          <text x={L} y={H - 8} className="svg-label">
            {firstDate}
          </text>
          <text x={W - R} y={H - 8} textAnchor="end" className="svg-label">
            {lastDate}
          </text>
          <text x={L + 8} y={(zeroY - 5).toFixed(1)} className="svg-label">
            start {fmtMoney(start, 0)}
          </text>
        </svg>
      </div>
      <p className="muted small" style={{ margin: '6px 0 0' }}>
        Dashed line = starting bankroll ({fmtMoney(start, 2)}). Latest balance: <strong>{fmtMoney(last.value, 2)}</strong> after{' '}
        {eventCount} event(s).
      </p>
    </>
  );
}
