import seed from '../seed.js';
import { CardHead } from '../components/ui.jsx';

export default function Resources() {
  return (
    <>
      <div className="alert info">
        All external links open in a new tab. Free resources first; books are optional. Never use a solver, RTA or a HUD during play unless your
        site&apos;s terms explicitly allow it.
      </div>

      {seed.resources.map((g) => (
        <div className="card" key={g.group}>
          <CardHead title={g.group} />
          <p className="muted small">{g.description}</p>
          {g.items.map((it) => (
            <div className="drill-cat-item" key={it.key || it.url}>
              {/^https?:/i.test(it.url) ? (
                <>
                  <a href={it.url} target="_blank" rel="noopener noreferrer">
                    <strong>{it.title}</strong>
                  </a>
                  {it.note ? (
                    <p className="small muted" style={{ margin: '2px 0 0' }}>
                      {it.note}
                    </p>
                  ) : null}
                  <p className="small" style={{ margin: '2px 0 0', overflowWrap: 'anywhere' }}>
                    <a href={it.url} target="_blank" rel="noopener noreferrer" className="muted">
                      {it.url}
                    </a>
                  </p>
                </>
              ) : (
                <>
                  <strong>{it.title}</strong>
                  <p className="small muted" style={{ margin: '2px 0 0' }}>
                    {it.note} Project script: <code>{it.url}</code> — run it from a terminal (see the Library tab, Section 11).
                  </p>
                </>
              )}
            </div>
          ))}
        </div>
      ))}

      <div className="card">
        <CardHead title="Books (optional)" />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Book</th>
                <th>Author</th>
                <th>When</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              {seed.books.map((b) => (
                <tr key={b.title}>
                  <td>
                    <a href={b.url} target="_blank" rel="noopener noreferrer">
                      <strong>{b.title}</strong>
                    </a>
                  </td>
                  <td>{b.author}</td>
                  <td>{b.when}</td>
                  <td>{b.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <details className="card">
        <summary>
          <strong>Glossary</strong> <span className="muted small">— click to open</span>
        </summary>
        <div className="table-wrap" style={{ marginTop: 10 }}>
          <table>
            <thead>
              <tr>
                <th style={{ width: 190 }}>Term</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              {seed.glossary.map((g) => (
                <tr key={g.term}>
                  <td>
                    <strong>{g.term}</strong>
                  </td>
                  <td>{g.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
