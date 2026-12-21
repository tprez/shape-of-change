/* Personalized review after a test: for every missed problem, find the lesson, the lesson section that
   teaches it, and the key words involved, then group it all by lesson. */
import { CJ } from './core.js';
import { GLOSSARY, termSlug } from './glossary.js';
import { Icon } from './icons.js';

const STOP = new Set('the and for with that this from what when then than into your each have does which where there their about using use find given value values function functions equal equals show write over under show they them these those will would should could also only more most some such like just make made let find compute evaluate determine answer problem point points both other same been being because between below above after before'.split(' '));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const plain = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\$[^$]*\$/g, ' ').replace(/\\[a-z]+/gi, ' ');
const words = s => plain(s).toLowerCase().match(/[a-z][a-z'-]{2,}/g) || [];
const stem = w => w.replace(/(ies|es|s|ing|ed|ity|ive|al)$/, '');
const tokens = s => words(s).filter(w => !STOP.has(w)).map(stem).filter(w => w.length > 2);

/* lesson sections: heading + the text under it, indexed like the lesson page (#j-h0, #j-h1 …) */
const secCache = new Map();
function sections(L) {
  if (secCache.has(L.id)) return secCache.get(L.id);
  const out = []; let cur = null;
  for (const b of L.blocks || []) {
    if (b.t === 'h') { cur = { k: out.length, title: b.text, head: new Set(tokens(b.text)), body: new Map() }; out.push(cur); continue; }
    if (!cur) continue;
    for (const t of tokens(JSON.stringify(b))) cur.body.set(t, (cur.body.get(t) || 0) + 1);
  }
  secCache.set(L.id, out); return out;
}
function bestSection(L, text) {
  const q = tokens(text); if (!q.length) return null;
  let best = null;
  for (const s of sections(L)) {
    let sc = 0;
    for (const t of q) { if (s.head.has(t)) sc += 4; const n = s.body.get(t) || 0; if (n) sc += Math.min(2, 0.6 + Math.log2(1 + n) * 0.4); }
    if (!best || sc > best.sc) best = { s, sc };
  }
  return best && best.sc >= 2.4 ? best.s : null;
}
/* key words: glossary terms from this lesson or earlier ones whose wording appears in the problem */
function termsIn(L, text) {
  const t = ' ' + plain(text).toLowerCase().replace(/\s+/g, ' ') + ' ';
  const order = CJ.lessons.indexOf(L);
  return GLOSSARY.filter(g => { const gl = CJ.lesson(g.lesson); return gl && CJ.lessons.indexOf(gl) <= order; })
    .filter(g => (g.forms || [g.key]).some(f => new RegExp(`[^a-z]${f.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^a-z]`).test(t)));
}

/* missed: [{ p, i }] with i the problem's index on the test; lessonOf(p) gives the lesson id */
export function reviewPlan(missed, lessonOf, opts = {}) {
  if (!missed.length) return `<div class="rp rp-clear"><div class="kicker">Review plan</div><p>${Icon('check', { size: 16 })} Nothing to review: every problem was correct.</p></div>`;
  const groups = new Map();
  for (const m of missed) {
    const L = CJ.lesson(lessonOf(m.p)); if (!L) continue;
    const g = groups.get(L.id) || { L, qs: [], secs: new Map(), terms: new Map(), topics: new Set() };
    const text = [m.p.topic, m.p.q, m.p.explain].filter(Boolean).join(' ');
    g.qs.push(m.i + 1);
    if (m.p.topic) g.topics.add(m.p.topic);
    const s = bestSection(L, [m.p.topic, m.p.topic, m.p.q].filter(Boolean).join(' '));
    if (s) g.secs.set(s.k, s);
    termsIn(L, text).forEach(t => g.terms.set(t.key, t));
    groups.set(L.id, g);
  }
  const list = [...groups.values()].sort((a, b) => b.qs.length - a.qs.length);
  const n = missed.length;
  return `<div class="rp"><div class="rp-head"><div class="kicker">Your review plan</div><p>You missed ${n} problem${n > 1 ? 's' : ''}${list.length > 1 ? ` across ${list.length} lessons` : ''}. Revisit these, then ${opts.retake ? 'retake the test' : 'try again'}.</p></div>
    ${list.map(g => {
      const U = CJ.unit(g.L.unit) || {};
      const secs = [...g.secs.values()].sort((a, b) => a.k - b.k);
      const terms = [...g.terms.values()].slice(0, 6);
      return `<div class="rp-lesson" style="--rc:${U.color || 'var(--uc)'}">
        <div class="rp-lt"><a href="#/lesson/${g.L.id}">${esc(g.L.title)}</a><span class="rp-q">Missed ${g.qs.map(q => `<button class="rp-qn" data-q="${q - 1}">Q${q}</button>`).join(' ')}</span></div>
        ${g.topics.size ? `<div class="rp-row"><span>Topics</span><div>${[...g.topics].map(t => `<em>${esc(t)}</em>`).join('')}</div></div>` : ''}
        <div class="rp-row"><span>Reread</span><div>${secs.length ? secs.map(s => `<a class="rp-chip" href="#/lesson/${g.L.id}/h${s.k}">${Icon('book', { size: 13 })}${esc(s.title)}</a>`).join('') : `<a class="rp-chip" href="#/lesson/${g.L.id}">${Icon('book', { size: 13 })}The whole lesson</a>`}${CJ.films[g.L.id] ? `<a class="rp-chip" href="#/watch/${g.L.id}">${Icon('play', { size: 13 })}Watch the film</a>` : ''}</div></div>
        ${terms.length ? `<div class="rp-row"><span>Key words</span><div>${terms.map(t => `<a class="rp-term" href="#/glossary/${termSlug(t.key)}">${esc(t.key)}</a>`).join('')}</div></div>` : ''}
        <div class="rp-row"><span>Practice</span><div><a class="rp-chip" href="#/lesson/${g.L.id}/sets">${Icon('target', { size: 13 })}Exercise sets</a></div></div>
      </div>`;
    }).join('')}</div>`;
}
