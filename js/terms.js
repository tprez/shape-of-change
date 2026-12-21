/* Key-term highlighting: the first time a glossary term appears on a page it gets marked,
   and hovering, focusing or tapping it opens a small definition card.
   Terms from the current lesson get the strong style ("new here"); terms from earlier lessons a quiet one. */
import { App } from './app-registry.js';
import { CJ } from './core.js';
import { GLOSSARY } from './glossary.js';
import { Progress } from './progress.js';

const G = GLOSSARY || [];
const order = id => CJ.lessons.findIndex(l => l.id === id);
const byForm = new Map();
G.forEach(t => t.forms.forEach(f => byForm.set(f.toLowerCase(), t)));
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const forms = [...byForm.keys()].sort((a, b) => b.length - a.length);
const RE = new RegExp(`(?<![\\w-])(${forms.map(escRe).join('|')})(?![\\w-])`, 'gi');

const SKIP = 'h1,h2,h3,h4,h5,a,button,label,input,textarea,select,code,kbd,.katex,.katex-display,.term,.chip,.kicker,.lesson-jump,.film-cta,.p-choice,.solver,.solver-step,.p-input,.toc,nav,svg,canvas,.viz-placeholder,.lesson-foot,.test-row,.fo-tex,.fo-title';

/* mark first uses inside root. opts.lesson: the page's lesson id. opts.seen: Set shared across calls (e.g. film captions) */
function highlight(root, opts = {}) {
  if (!root || !G.length) return;
  const here = opts.lesson ? order(opts.lesson) : 1e9, seen = opts.seen || new Set();
  root.querySelectorAll('.term').forEach(t => seen.add(t.dataset.term));
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => !n.nodeValue.trim() || (n.parentElement && n.parentElement.closest(SKIP)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const text = node.nodeValue; let m, last = 0, frag = null;
    RE.lastIndex = 0;
    while ((m = RE.exec(text))) {
      const t = byForm.get(m[1].toLowerCase());
      if (!t || seen.has(t.key)) continue;
      const lo = order(t.lesson);
      if (lo > here) continue;                       // not taught yet: leave plain
      seen.add(t.key);
      frag = frag || document.createDocumentFragment();
      frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      const s = document.createElement('span');
      s.className = 'term' + (lo === here ? ' term-new' : '');
      s.dataset.term = t.key; s.tabIndex = 0; s.setAttribute('role', 'button'); s.setAttribute('aria-label', `${m[1]}: show definition`);
      s.textContent = m[1];
      frag.appendChild(s); last = m.index + m[1].length;
    }
    if (frag) { frag.appendChild(document.createTextNode(text.slice(last))); node.parentNode.replaceChild(frag, node); }
  }
  return seen;
}

/* ---------- the card ---------- */
let card = null, owner = null, hideT = 0;
const byKey = new Map(G.map(t => [t.key, t]));
function ensureCard() {
  if (card) return card;
  card = document.createElement('div'); card.className = 'term-card'; card.setAttribute('role', 'tooltip'); card.hidden = true;
  card.addEventListener('mouseenter', () => clearTimeout(hideT));
  card.addEventListener('mouseleave', () => hideSoon());
  return card;
}
function show(el) {
  const t = byKey.get(el.dataset.term); if (!t) return;
  clearTimeout(hideT);
  const c = ensureCard(), host = document.fullscreenElement || document.body;
  if (c.parentNode !== host) host.appendChild(c);
  const L = CJ.lessons.find(l => l.id === t.lesson), U = L && CJ.unit(L.unit), idx = order(t.lesson);
  const pageLesson = (location.hash.match(/#\/(?:lesson|watch)\/([\w-]+)/) || [])[1];
  const isHere = pageLesson === t.lesson;
  c.style.setProperty('--tc', (U && U.color) || '#4fe3b8');
  c.innerHTML = `<div class="tc-kicker">${isHere ? 'Key term · new in this lesson' : 'Key term'}</div>
      <div class="tc-name">${t.key[0].toUpperCase() + t.key.slice(1)}</div>
      <div class="tc-def">${t.def}</div>
      ${t.tex ? `<div class="tc-tex">$$${t.tex}$$</div>` : ''}
      ${L && !isHere ? `<a class="tc-link" href="#/lesson/${L.id}">Introduced in Lesson ${idx + 1} · ${L.title} →</a>` : ''}`;
  if (App && App.renderMath) App.renderMath(c);
  c.hidden = false; owner = el;
  if (Progress && Progress.termSeen) Progress.termSeen(t.key);
  el.dispatchEvent(new CustomEvent('termopen', { bubbles: true }));
  // position: below the term, flipped above if there's no room, kept on screen
  const r = el.getBoundingClientRect(), hr = host === document.body ? { left: 0, top: 0 } : host.getBoundingClientRect();
  const fixed = host === document.body;
  c.style.position = fixed ? 'fixed' : 'absolute';
  const w = c.offsetWidth, h = c.offsetHeight, vw = innerWidth, vh = innerHeight;
  let x = Math.min(Math.max(10, r.left + r.width / 2 - w / 2), vw - w - 10);
  let y = r.bottom + 10; if (y + h > vh - 10) y = r.top - h - 10;
  c.style.left = (x - hr.left) + 'px'; c.style.top = (Math.max(10, y) - hr.top) + 'px';
  c.classList.toggle('above', y < r.top);
}
function hide() { if (card) card.hidden = true; owner = null; }
function hideSoon() { clearTimeout(hideT); hideT = setTimeout(hide, 180); }

const termOf = e => e.target.closest && e.target.closest('.term');
document.addEventListener('mouseover', e => { const t = termOf(e); if (t && matchMedia('(hover: hover)').matches) show(t); });
document.addEventListener('mouseout', e => { const t = termOf(e); if (t && !(e.relatedTarget && card && card.contains(e.relatedTarget))) hideSoon(); });
document.addEventListener('focusin', e => { const t = termOf(e); if (t) show(t); });
document.addEventListener('focusout', e => { if (termOf(e)) hideSoon(); });
document.addEventListener('click', e => {
  const t = termOf(e);
  if (t) { e.preventDefault(); e.stopPropagation(); if (owner === t && card && !card.hidden) hide(); else show(t); return; }
  if (card && !card.hidden && !card.contains(e.target)) hide();
}, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
addEventListener('hashchange', hide);
addEventListener('scroll', () => { if (card && !card.hidden && !(owner && owner.closest('.film-stage'))) hide(); }, { passive: true });

export const Terms = { highlight, hide };
