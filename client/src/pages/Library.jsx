import { useEffect, useMemo, useRef, useState } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import { useApp } from '../context/AppContext.jsx';
import curriculumMd from '../content/curriculum.md?raw';
import appendicesMd from '../content/appendices.md?raw';
import resourcesMd from '../content/resources.md?raw';

const DOCS = [
  { id: 'curriculum', label: 'Full curriculum', file: 'curriculum.md', md: curriculumMd },
  { id: 'appendices', label: 'Appendices: math & heuristics', file: 'appendices.md', md: appendicesMd },
  { id: 'resources', label: 'Resource directory', file: 'resources.md', md: resourcesMd },
];

const LOCAL_FILES = new Set(['curriculum.json', 'variance_sim.py']);

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function renderMarkdown(md) {
  const raw = marked.parse(md, { gfm: true, breaks: false });
  const clean = DOMPurify.sanitize(raw);
  const container = document.createElement('div');
  container.innerHTML = clean;
  const used = {};
  container.querySelectorAll('h1, h2, h3, h4').forEach((h) => {
    let id = slugify(h.textContent || '') || 'section';
    if (used[id]) {
      used[id] += 1;
      id = `${id}-${used[id]}`;
    } else {
      used[id] = 1;
    }
    h.id = id;
  });
  container.querySelectorAll('a[href^="http"]').forEach((a) => {
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
  });
  container.querySelectorAll('table').forEach((t) => {
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    t.parentNode.insertBefore(wrap, t);
    wrap.appendChild(t);
  });
  return container.innerHTML;
}

export default function Library() {
  const { showToast } = useApp();
  const [docId, setDocId] = useState('curriculum');
  const wrapRef = useRef(null);
  const pendingAnchor = useRef(null);
  const doc = DOCS.find((d) => d.id === docId) || DOCS[0];
  const html = useMemo(() => renderMarkdown(doc.md), [doc.md]);

  function scrollToAnchor(anchor) {
    const root = wrapRef.current;
    if (!root) return false;
    const id = decodeURIComponent(anchor);
    if (!id) return false;
    const targets = Array.from(root.querySelectorAll('[id]'));
    const el = targets.find((x) => x.id === id) || targets.find((x) => x.id.startsWith(id));
    if (!el) return false;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }

  useEffect(() => {
    if (pendingAnchor.current) {
      const a = pendingAnchor.current;
      pendingAnchor.current = null;
      scrollToAnchor(a);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [docId]);

  function switchDoc(id) {
    setDocId(id);
  }

  function onClick(e) {
    const a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (!href) return;
    if (href.startsWith('#')) {
      e.preventDefault();
      scrollToAnchor(href.slice(1));
      return;
    }
    if (/^https?:/i.test(href)) return; // opens in a new tab
    const [file, hash] = href.split('#');
    const localDoc = DOCS.find((d) => d.file === file);
    if (localDoc) {
      e.preventDefault();
      if (hash) pendingAnchor.current = hash;
      if (localDoc.id === docId) {
        pendingAnchor.current = null;
        scrollToAnchor(hash || '');
      } else {
        setDocId(localDoc.id);
      }
      return;
    }
    if (file === 'variance_sim.py') {
      e.preventDefault();
      showToast('variance_sim.py is a project script — run it from a terminal with .venv/bin/python poker/variance_sim.py.', 'ok');
      return;
    }
    if (LOCAL_FILES.has(file)) {
      e.preventDefault();
      showToast('curriculum.json lives in the project folder (poker/curriculum.json).', 'ok');
    }
  }

  return (
    <>
      <div className="alert info">
        The complete written guide is built into the app: the full curriculum, appendices and resource directory. Links open in a new tab; the
        tracker itself lives in the other tabs.
      </div>
      <div className="doc-switch" role="tablist" aria-label="Library documents">
        {DOCS.map((d) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            aria-selected={docId === d.id}
            className={`tab-btn ${docId === d.id ? 'active' : ''}`.trim()}
            onClick={() => switchDoc(d.id)}
          >
            {d.label}
          </button>
        ))}
      </div>
      <div className="card md-card">
        <div className="md" ref={wrapRef} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </>
  );
}
