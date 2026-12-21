/* History page: cinematic timeline of origin stories, rivalries, a gallery of mathematicians,
   and App.showPerson(id) — the mathematician modal (works from any page). */
import { App } from '../app.js';
import { CJ } from '../core.js';
import { Icon } from '../icons.js';
import { Portrait } from '../portraits.js';

let HistoryPage = null;   // set while the page is mounted (was window.HistoryPage)

'use strict';

/* ------------------------------------------------------------------ helpers */
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const strip = s => String(s || '').replace(/<[^>]*>/g, ' ').replace(/\$[^$]*\$/g, m => m.replace(/\\/g, ''));
const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const titleCase = s => String(s || '').replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
const ic = (name, size = 16, cls = '') => (Icon ? Icon(name, { size, cls: 'hist-ic ' + cls }) : '');
const ARR = () => `<span class="hist-arrow">${ic('arrow', 14)}</span>`;
const CJx = () => CJ || { units: [], lessons: [], people: {}, origins: {} };

// fallback lesson → unit map (from CONTENT_SPEC) in case lessons are not loaded
const UNIT_OF = {
  functions: 'calc1', limits: 'calc1', continuity: 'calc1', derivative: 'calc1', rules: 'calc1', chain: 'calc1',
  'related-rates': 'calc1', shape: 'calc1', optimization: 'calc1', integral: 'calc1', ftc: 'calc1',
  techniques: 'calc2', applications: 'calc2', improper: 'calc2', series: 'calc2', convergence: 'calc2', taylor: 'calc2', parametric: 'calc2',
  vectors: 'calc3', curves: 'calc3', partials: 'calc3', gradient: 'calc3', lagrange: 'calc3', multiple: 'calc3', fields: 'calc3', theorems: 'calc3',
};
const UNIT_COLOR = { calc1: 'var(--u1)', calc2: 'var(--u2)', calc3: 'var(--u3)' };
const UNIT_SHORT = { calc1: 'Calc I', calc2: 'Calc II', calc3: 'Calc III' };
const lessonObj = id => { const C = CJx(); return C.lesson ? C.lesson(id) : null; };
const unitOf = id => { const l = lessonObj(id); return (l && l.unit) || UNIT_OF[id] || 'calc1'; };
const lessonTitle = id => { const l = lessonObj(id); return l ? l.title : titleCase(id); };

function person(id) {
  if (!id) return null;
  const p = CJx().people[id];
  if (p) return Object.assign({ id }, p);
  return { id, name: titleCase(id), missing: true };
}
function initials(name) {
  const words = String(name || '?').replace(/[()]/g, '').split(/\s+of\s+/i)[0].split(/\s+/).filter(w => /^[A-ZÀ-Ý]/.test(w));
  if (!words.length) return String(name || '?').slice(0, 1).toUpperCase();
  if (words.length === 1) return words[0].slice(0, 1);
  return words[0][0] + words[words.length - 1][0];
}
const fmtYear = y => (y == null || isNaN(y)) ? '?' : (y < 0 ? `${-y} BC` : String(y));
function lifespan(p) {
  if (!p || p.born == null) return '';
  const b = p.born, d = p.died;
  if (d == null) return `b. ${fmtYear(b)}`;
  if (b < 0 && d < 0) return `c. ${-b} – ${-d} BC`;
  return `${fmtYear(b)} – ${fmtYear(d)}`;
}

/* Parse year strings: 'c. 250 BC', '1660s', '1673 – 1675', 'c. 5th century / 1635', 'Antiquity' */
function parseYear(s) {
  if (s == null) return null;
  if (typeof s === 'number') return { start: s, end: s };
  const str = String(s);
  const re = /(\d{1,4})(?:\s*(st|nd|rd|th)\s*(?:century|c\.))?(s)?\s*(BCE?|B\.C\.)?/gi;
  const toks = []; let m;
  while ((m = re.exec(str))) {
    let n = +m[1], lo, hi; const bc = !!m[4];
    if (m[2]) { lo = (n - 1) * 100 + 50; hi = lo; }
    else { lo = n; hi = m[3] ? n + 9 : n; }
    toks.push({ lo, hi, bc });
  }
  if (!toks.length) {
    if (/antiq|ancient|greek/i.test(str)) return { start: -400, end: -400 };
    if (/mediev|middle age/i.test(str)) return { start: 1000, end: 1000 };
    return null;
  }
  // a number without BC followed by one with BC is BC too ('250 – 212 BC')
  for (let i = toks.length - 2; i >= 0; i--) if (!toks[i].bc && toks[i + 1].bc && toks[i].lo > toks[i + 1].lo) toks[i].bc = true;
  const v = toks.map(t => t.bc ? { lo: -t.lo, hi: -t.hi } : t);
  const start = v[0].lo, end = Math.max(start, v[v.length - 1].hi);
  return { start, end };
}

/* ------------------------------------------------------------------ model */
const ERAS = [
  { id: 'antiquity', name: 'Antiquity', from: -600, to: 500, color: 'var(--text-3)', min: 640, tick: 100, glyph: 'compass' },
  { id: 'medieval', name: 'Medieval & Kerala', from: 500, to: 1600, color: 'var(--text-3)', min: 480, tick: 100, glyph: 'infinity' },
  { id: 'revolution', name: 'Scientific Revolution', from: 1600, to: 1700, color: 'var(--text-3)', min: 1000, tick: 10, glyph: 'integral' },
  { id: 'euler', name: 'Age of Euler', from: 1700, to: 1800, color: 'var(--text-3)', min: 900, tick: 10, glyph: 'sigma' },
  { id: 'rigor', name: 'Age of Rigor', from: 1800, to: 1860, color: 'var(--text-3)', min: 860, tick: 10, glyph: 'limit' },
  { id: 'fields', name: 'Vectors & Fields', from: 1860, to: 1920, color: 'var(--text-3)', min: 640, tick: 10, glyph: 'nabla' },
  { id: 'modern', name: 'Modern Echoes', from: 1920, to: 2000, color: 'var(--text-3)', min: 420, tick: 20, glyph: 'chart' },
];
const eraOf = y => ERAS.find(e => y < e.to) || ERAS[ERAS.length - 1];

const CARD_W = 210, CARD_H = 66, PITCH = 78, AXIS_GAP = 34, LANES = 3, ERA_H = 46;
let MODEL = null, MODEL_SIG = '';

function signature() {
  const C = CJx();
  return Object.keys(C.origins).length + ':' + Object.keys(C.people).length + ':' + C.lessons.length;
}
function model() {
  const sig = signature();
  if (MODEL && sig === MODEL_SIG) return MODEL;
  MODEL_SIG = sig;
  const C = CJx();
  const order = C.lessons.length ? C.lessons.map(l => l.id) : Object.keys(UNIT_OF);
  const ids = Object.keys(C.origins).sort((a, b) => {
    const ia = order.indexOf(a), ib = order.indexOf(b);
    return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
  });
  const events = [];
  ids.forEach(lid => {
    const o = C.origins[lid] || {};
    (o.chapters || []).forEach((ch, ci) => {
      const y = parseYear(ch.year);
      if (!y) return;
      events.push({
        key: lid + ':' + ci, lessonId: lid, unit: unitOf(lid), lessonTitle: lessonTitle(lid),
        originTitle: o.title || '', question: o.question || '', yearLabel: String(ch.year), start: y.start, end: y.end,
        person: ch.person || null, title: ch.title || '', html: ch.html || '', limitation: ch.limitation || '', chapterIndex: ci,
      });
    });
  });
  events.sort((a, b) => a.start - b.start || a.end - b.end);
  events.forEach((e, i) => { e.idx = i; e.search = (e.title + ' ' + strip(e.html) + ' ' + strip(e.limitation) + ' ' + e.yearLabel + ' ' + e.lessonTitle + ' ' + (e.person ? person(e.person).name : '')).toLowerCase(); });

  // people: CJ.people plus any referenced ids
  const pids = new Set(Object.keys(C.people));
  events.forEach(e => e.person && pids.add(e.person));
  const people = [...pids].map(person).sort((a, b) => (a.born ?? 9999) - (b.born ?? 9999));

  // era widths adapt to event density so crowded centuries get more room
  let x = 0;
  const eras = ERAS.map(er => {
    const n = events.filter(e => e.start >= er.from && e.start < er.to).length;
    const need = Math.ceil(n / (LANES * 2)) * (CARD_W + 16) * 1.25 + 180;
    const w = Math.round(Math.max(er.min, need));
    const r = Object.assign({}, er, { x0: x, w, count: n });
    x += w;
    return r;
  });
  const width = x;
  const yearX = y => {
    if (y <= eras[0].from) return eras[0].x0;
    const er = eras.find(e => y < e.to) || eras[eras.length - 1];
    const t = Math.min(1, (y - er.from) / (er.to - er.from));
    return er.x0 + t * er.w;
  };
  // origin compares + quizzes
  const compares = ids.filter(id => C.origins[id] && C.origins[id].compare).map(id => ({ lessonId: id, unit: unitOf(id), lessonTitle: lessonTitle(id), c: C.origins[id].compare }));
  const quizzes = ids.filter(id => C.origins[id] && C.origins[id].quiz).map(id => ({ lessonId: id, unit: unitOf(id), lessonTitle: lessonTitle(id), q: C.origins[id].quiz }));

  MODEL = { events, people, eras, width, yearX, compares, quizzes };
  return MODEL;
}

function eraColorFor(p) {
  if (!p) return 'var(--u1)';
  const C = CJx(), cnt = {};
  Object.keys(C.origins).forEach(lid => (C.origins[lid].chapters || []).forEach(ch => { if (ch.person === p.id) { const u = unitOf(lid); cnt[u] = (cnt[u] || 0) + 1; } }));
  const best = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
  return UNIT_COLOR[best] || 'var(--text-2)';
}
function avatar(p, cls, unitColor) {
  const col = unitColor || eraColorFor(p);
  if (!p) return `<span class="hist-av ${cls || ''}" style="--ac:${col}" aria-hidden="true">${ic('scroll', 15)}</span>`;
  if (Portrait && Portrait.has(p.id)) return `<span class="hist-av has-portrait ${cls || ''}" style="--ac:${col}" aria-hidden="true">${Portrait(p.id, { color: col.startsWith('var') ? getComputedStyle(document.documentElement).getPropertyValue(col.slice(4, -1)).trim() || '#f0b45a' : col, badge: !/hist-av-(xs|sm)/.test(cls || '') })}</span>`;
  return `<span class="hist-av ${cls || ''}" style="--ac:${col}" aria-hidden="true"><span>${esc(initials(p.name))}</span></span>`;
}

function mentionsOf(id) {
  const C = CJx(), out = new Map();
  Object.keys(C.origins).forEach(lid => {
    (C.origins[lid].chapters || []).forEach(ch => {
      if (ch.person === id) {
        const r = out.get(lid) || { lessonId: lid, notes: [] };
        r.notes.push(`Origin story · ${ch.year}: ${ch.title}`);
        out.set(lid, r);
      }
    });
  });
  C.lessons.forEach(l => (l.blocks || []).forEach(b => {
    if (b.t === 'history' && b.person === id) {
      const r = out.get(l.id) || { lessonId: l.id, notes: [] };
      r.notes.push('History note in the lesson');
      out.set(l.id, r);
    }
  }));
  const order = C.lessons.map(l => l.id);
  return [...out.values()].sort((a, b) => order.indexOf(a.lessonId) - order.indexOf(b.lessonId));
}

const renderMath = el => { try { App && App.renderMath && App.renderMath(el); } catch (e) { /* ignore */ } };

/* ================================================================== modal */
let modalEl = null, modalId = null, modalKey = null;

function lifeBar(p, M) {
  const W = M.width;
  const segs = M.eras.map(er => `<span class="hist-lb-era" style="left:${er.x0 / W * 100}%;width:${er.w / W * 100}%;--ec:${er.color}" title="${esc(er.name)}"></span>`).join('');
  let span = '';
  if (p.born != null) {
    const a = M.yearX(p.born), b = M.yearX(p.died != null ? p.died : p.born + 1);
    span = `<span class="hist-lb-span" style="left:${a / W * 100}%;width:${Math.max(0.6, (b - a) / W * 100)}%"></span>`;
  }
  const dots = M.events.filter(e => e.person === p.id).map(e => `<span class="hist-lb-dot" style="left:${M.yearX(e.start) / W * 100}%;--uc:${UNIT_COLOR[e.unit]}" title="${esc(e.yearLabel + ' · ' + e.title)}"></span>`).join('');
  const labels = M.eras.map(er => `<span style="left:${(er.x0 + er.w / 2) / W * 100}%">${esc(er.name.split(' ')[0] === 'Age' ? er.name.replace('Age of ', '') : er.name.split(' ')[0])}</span>`).join('');
  return `<div class="hist-lb"><div class="hist-lb-track">${segs}${span}${dots}</div><div class="hist-lb-labels">${labels}</div></div>`;
}

function showPerson(id) {
  const M = model();
  const p = person(id);
  if (!p) return;
  const list = M.people;
  const pos = list.findIndex(q => q.id === id);
  const contemporaries = p.born != null ? list.filter(q => q.id !== id && q.born != null && q.born < (p.died ?? p.born + 60) && (q.died ?? q.born + 60) > p.born) : [];
  const ments = mentionsOf(id);
  const evs = M.events.filter(e => e.person === id);

  const html = `
      <button class="hist-modal-x" aria-label="Close">${ic('cross', 16)}</button>
      <div class="hist-modal-head">
        ${avatar(p, 'hist-av-xl')}
        <div class="hist-modal-id">
          <div class="hist-kicker">${esc(p.place || 'Mathematician')}${p.born != null ? ' · ' + esc(lifespan(p)) : ''}</div>
          <h2 class="hist-modal-name">${esc(p.name)}</h2>
          ${p.title ? `<div class="hist-modal-title">${p.title}</div>` : ''}
        </div>
      </div>
      ${p.born != null ? lifeBar(p, M) : ''}
      <div class="hist-modal-body">
        ${p.bio ? `<p class="hist-modal-bio">${p.bio}</p>` : (p.missing ? `<p class="hist-modal-bio hist-dim">A full biography is on its way.</p>` : '')}
        ${p.contributions && p.contributions.length ? `<div class="hist-modal-sec"><div class="hist-kicker">Contributions</div><ul class="hist-contrib">${p.contributions.map(c => `<li>${c}</li>`).join('')}</ul></div>` : ''}
        ${p.fact ? `<div class="hist-fact"><div class="hist-fact-ico">${ic('spark', 20)}</div><div><div class="hist-kicker">Surprising but true</div><div>${p.fact}</div></div></div>` : ''}
        ${evs.length ? `<div class="hist-modal-sec"><div class="hist-kicker">Moments on the timeline</div><div class="hist-modal-evs">${evs.map(e => `<a class="hist-modal-ev" href="#/history" data-ev="${e.idx}" style="--uc:${UNIT_COLOR[e.unit]}"><span class="hist-mono">${esc(e.yearLabel)}</span><span>${esc(e.title)}</span></a>`).join('')}</div></div>` : ''}
        ${ments.length ? `<div class="hist-modal-sec"><div class="hist-kicker">Meet them in</div><div class="hist-modal-lessons">${ments.map(m => `<a class="hist-modal-lesson" href="#/lesson/${esc(m.lessonId)}" style="--uc:${UNIT_COLOR[unitOf(m.lessonId)]}"><span class="hist-modal-lesson-u">${UNIT_SHORT[unitOf(m.lessonId)]}</span><b>${esc(lessonTitle(m.lessonId))}</b><span class="hist-modal-lesson-n">${esc(m.notes.join(' · '))}</span>${ARR()}</a>`).join('')}</div></div>` : ''}
        ${contemporaries.length ? `<div class="hist-modal-sec"><div class="hist-kicker">Alive at the same time</div><div class="hist-chips">${contemporaries.map(q => `<button class="hist-pchip" data-person="${esc(q.id)}">${avatar(q, 'hist-av-xs')}${esc(q.name)}</button>`).join('')}</div></div>` : ''}
      </div>
      <div class="hist-modal-nav">
        <button class="hist-btn ghost" data-nav="-1" ${pos <= 0 ? 'disabled' : ''}>${ic('arrowLeft', 14)} ${pos > 0 ? esc(list[pos - 1].name) : ''}</button>
        <a class="hist-btn ghost" href="#/history" data-close>All mathematicians</a>
        <button class="hist-btn ghost" data-nav="1" ${pos < 0 || pos >= list.length - 1 ? 'disabled' : ''}>${pos >= 0 && pos < list.length - 1 ? esc(list[pos + 1].name) : ''} ${ic('arrow', 14)}</button>
      </div>`;

  if (!modalEl) {
    modalEl = mk('div', 'hist-modal-wrap');
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.innerHTML = `<div class="hist-modal-backdrop"></div><div class="hist-modal" tabindex="-1"></div>`;
    document.body.appendChild(modalEl);
    modalEl.addEventListener('click', onModalClick);
    document.addEventListener('keydown', onModalKey);
    modalKey = true;
    requestAnimationFrame(() => modalEl && modalEl.classList.add('open'));
    document.documentElement.classList.add('hist-modal-lock');
  }
  const panel = modalEl.querySelector('.hist-modal');
  const swap = () => {
    panel.innerHTML = html;
    panel.style.setProperty('--ac', eraColorFor(p));
    panel.scrollTop = 0;
    renderMath(panel);
    panel.classList.remove('swapping');
    panel.focus({ preventScroll: true });
  };
  modalEl.setAttribute('aria-label', p.name);
  if (modalId && modalId !== id) { panel.classList.add('swapping'); setTimeout(swap, 180); } else swap();
  modalId = id;
}

function closePerson() {
  if (!modalEl) return;
  const el = modalEl;
  modalEl = null; modalId = null;
  el.classList.remove('open');
  el.classList.add('closing');
  document.removeEventListener('keydown', onModalKey);
  document.documentElement.classList.remove('hist-modal-lock');
  setTimeout(() => el.remove(), 320);
  if (/^#\/history\/./.test(location.hash)) { try { history.replaceState(null, '', '#/history'); } catch (e) { /* ignore */ } }
}

function onModalKey(e) {
  if (!modalEl) return;
  if (e.key === 'Escape') { e.preventDefault(); closePerson(); }
  else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const b = modalEl.querySelector(`[data-nav="${e.key === 'ArrowRight' ? 1 : -1}"]`);
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  }
}
function onModalClick(e) {
  const t = e.target;
  if (t.classList.contains('hist-modal-backdrop') || t.closest('.hist-modal-x')) { closePerson(); return; }
  const pc = t.closest('[data-person]');
  if (pc) { showPerson(pc.dataset.person); return; }
  const nav = t.closest('[data-nav]');
  if (nav) {
    const list = model().people, pos = list.findIndex(q => q.id === modalId), next = list[pos + +nav.dataset.nav];
    if (next) showPerson(next.id);
    return;
  }
  const ev = t.closest('[data-ev]');
  if (ev) {
    const idx = +ev.dataset.ev;
    if (HistoryPage && HistoryPage.focusEvent && document.querySelector('.hist-track')) {
      e.preventDefault(); closePerson(); HistoryPage.focusEvent(idx);
    } else { pendingFocus = idx; closePerson(); }
    return;
  }
  if (t.closest('a[href]')) closePerson();
}
let pendingFocus = null;

window.addEventListener('hashchange', () => {
  if (!modalEl) return;
  const m = location.hash.match(/^#\/history\/([^/?]+)/);
  if (m && m[1] === modalId) return;
  closePerson();
});

/* ================================================================== page */
function render(el, params) {
  const M = model();
  const cleanups = [];
  const on = (t, ev, fn, opt) => { t.addEventListener(ev, fn, opt); cleanups.push(() => t.removeEventListener(ev, fn, opt)); };
  const st = { units: new Set(['calc1', 'calc2', 'calc3']), q: '', sel: -1, tour: null, layout: [] };

  const nPeople = M.people.length, nEv = M.events.length;
  const span = nEv ? Math.round((M.events[nEv - 1].start - M.events[0].start) / 100) * 100 : 0;

  el.innerHTML = `
      <div class="hist-wrap">
        <header class="hist-hero">
          <div class="hist-kicker rise" style="--i:0">History — where the ideas came from</div>
          <h1 class="hist-h1 rise" style="--i:1">Twenty-four centuries of <span class="hist-accent">arguing about infinity.</span></h1>
          <p class="hist-lede rise" style="--i:2">Calculus wasn't handed down finished. It was hacked together by people stuck on real problems, attacked by critics, patched, and rebuilt until it was airtight. Walk the timeline, watch rival methods fight it out, and meet the people behind every formula you learn.</p>
          <div class="hist-stats rise" style="--i:3">
            <div><b class="hist-mono">${nEv}</b><span>moments</span></div>
            <div><b class="hist-mono">${nPeople}</b><span>mathematicians</span></div>
            <div><b class="hist-mono">${M.compares.length}</b><span>method rivalries</span></div>
            <div><b class="hist-mono">${span ? span.toLocaleString() : '—'}</b><span>years</span></div>
          </div>
        </header>

        <section class="hist-sec hist-tl-sec rise" style="--i:4">
          <div class="hist-sec-head">
            <div><div class="hist-kicker">01 — The timeline</div><h2 class="hist-h2">From Zeno's paradox to vector fields</h2></div>
            <div class="hist-tl-tools">
              <div class="hist-chips hist-unit-chips">
                ${['calc1', 'calc2', 'calc3'].map(u => `<button class="hist-chip on" data-unit="${u}" style="--uc:${UNIT_COLOR[u]}"><i></i>${UNIT_SHORT[u]}</button>`).join('')}
              </div>
              <label class="hist-search"><span aria-hidden="true">${ic('search', 15)}</span><input type="search" placeholder="Search people, ideas, years…" aria-label="Search the timeline"></label>
              <button class="hist-btn hist-tour-btn" title="Auto-play through the timeline">${ic('play', 14)}<span>Tour</span></button>
            </div>
          </div>
          <div class="hist-mini" aria-hidden="true">
            ${M.eras.map(er => `<button class="hist-mini-era" data-era="${er.id}" style="flex:${er.w};--ec:${er.color}" tabindex="-1"><span>${esc(er.name)}</span></button>`).join('')}
            <div class="hist-mini-win"></div>
          </div>
          <div class="hist-tl-frame">
            <button class="hist-tl-arrow left" aria-label="Scroll timeline left">${ic('arrowLeft', 18)}</button>
            <div class="hist-track" tabindex="0" aria-label="Timeline. Use arrow keys to step through moments.">
              <div class="hist-canvas"></div>
            </div>
            <button class="hist-tl-arrow right" aria-label="Scroll timeline right">${ic('arrow', 18)}</button>
            <div class="hist-era-now"><span class="hist-era-glyph"></span><span class="hist-era-name"></span><span class="hist-era-range hist-mono"></span></div>
          </div>
          <div class="hist-tl-status hist-mono"></div>
          <div class="hist-detail"><div class="hist-detail-inner"></div></div>
        </section>

        <section class="hist-sec rise" style="--i:5">
          <div class="hist-sec-head">
            <div><div class="hist-kicker">02 — Rivalries &amp; debates</div><h2 class="hist-h2">Why <span class="hist-accent">this</span> method?</h2>
            <p class="hist-sub">Every technique you learn beat an older one. Pick a matchup, weigh the pros and cons, place your bet, then read the verdict.</p></div>
          </div>
          <div class="hist-rivals"></div>
          <div class="hist-arena"><div class="hist-arena-inner"></div></div>
        </section>

        <section class="hist-sec rise" style="--i:6">
          <div class="hist-sec-head"><div><div class="hist-kicker">03 — History check</div><h2 class="hist-h2">Were you paying attention?</h2></div></div>
          <div class="hist-quiz"></div>
        </section>

        <section class="hist-sec rise" style="--i:7">
          <div class="hist-sec-head"><div><div class="hist-kicker">04 — The cast</div><h2 class="hist-h2">Meet the mathematicians</h2></div>
            <div class="hist-chips hist-sort">
              <button class="hist-chip on" data-sort="born">By era</button><button class="hist-chip" data-sort="name">A–Z</button><button class="hist-chip" data-sort="impact">Most moments</button>
            </div>
          </div>
          <div class="hist-gallery"></div>
        </section>
      </div>`;

  const track = el.querySelector('.hist-track');
  const canvas = el.querySelector('.hist-canvas');
  const detail = el.querySelector('.hist-detail');
  const detailInner = el.querySelector('.hist-detail-inner');
  const status = el.querySelector('.hist-tl-status');
  const miniWin = el.querySelector('.hist-mini-win');
  const eraNow = el.querySelector('.hist-era-now');
  const tourBtn = el.querySelector('.hist-tour-btn');

  /* ---------------- static timeline scaffold (axis, eras, ticks, lives) */
  const axisY = ERA_H + LANES * PITCH + AXIS_GAP - (PITCH - CARD_H);
  const belowEnd = axisY + AXIS_GAP + LANES * PITCH;
  const livesTop = belowEnd + 18;
  // lifespan rows
  const lives = M.people.filter(p => p.born != null).map(p => {
    const a = M.yearX(p.born), b = M.yearX(p.died != null ? p.died : p.born + 1);
    return { p, a, b, end: Math.max(b, a + p.name.length * 6.4 + 10) };
  });
  const rowEnd = [];
  lives.forEach(L => {
    let r = rowEnd.findIndex(e => e + 8 < L.a);
    if (r < 0) { r = rowEnd.length; rowEnd.push(0); }
    rowEnd[r] = L.end; L.row = r;
  });
  const H = livesTop + 24 + Math.max(1, rowEnd.length) * 32 + 14;
  canvas.style.width = M.width + 'px';
  canvas.style.height = H + 'px';
  track.style.setProperty('--axis-y', axisY + 'px');

  let svgBase = `<svg class="hist-svg" width="${M.width}" height="${H}" viewBox="0 0 ${M.width} ${H}" aria-hidden="true">
      <defs><linearGradient id="histAxisG" x1="0" x2="1">${M.eras.map((er, i) => `<stop offset="${(er.x0 + er.w / 2) / M.width}" stop-color="${er.color}"/>`).join('')}</linearGradient>
      ${M.eras.map((er, i) => `<radialGradient id="histEraG${i}"><stop offset="0" stop-color="${er.color}" stop-opacity=".16"/><stop offset=".55" stop-color="${er.color}" stop-opacity=".05"/><stop offset="1" stop-color="${er.color}" stop-opacity="0"/></radialGradient>`).join('')}</defs>`;
  M.eras.forEach((er, i) => { svgBase += `<ellipse class="hist-era-glow" cx="${er.x0 + er.w / 2}" cy="${axisY}" rx="${Math.max(260, er.w * 0.62)}" ry="${Math.min(axisY, 260)}" fill="url(#histEraG${i})"/>`; });
  M.eras.forEach((er, i) => {
    svgBase += `<rect class="hist-band" x="${er.x0}" y="0" width="${er.w}" height="${H}" style="--ec:${er.color}" opacity="${i % 2 ? 0.035 : 0.06}"/>`;
    svgBase += `<line class="hist-era-sep" x1="${er.x0}" x2="${er.x0}" y1="0" y2="${H}"/>`;
  });
  // ticks
  let lastLabel = -1e9;
  M.eras.forEach(er => {
    const first = Math.ceil(er.from / er.tick) * er.tick;
    for (let y = first; y < er.to; y += er.tick) {
      const x = M.yearX(y);
      const big = y % (er.tick * 5) === 0 || er.tick >= 100;
      svgBase += `<line class="hist-tick${big ? ' big' : ''}" x1="${x}" x2="${x}" y1="${axisY - (big ? 7 : 4)}" y2="${axisY + (big ? 7 : 4)}"/>`;
      if (big && x - lastLabel > 64) { svgBase += `<text class="hist-tick-l" x="${x}" y="${axisY + 22}">${y === 0 ? 'AD 1' : fmtYear(y)}</text>`; lastLabel = x; }
    }
  });
  svgBase += `<rect class="hist-axis" x="0" y="${axisY - 1.5}" width="${M.width}" height="3" rx="1.5"/>`;
  svgBase += `<rect class="hist-axis-glow" x="0" y="${axisY - 6}" width="${M.width}" height="12" rx="6"/>`;
  svgBase += `<text class="hist-lives-h" x="14" y="${livesTop + 12}">LIFESPANS</text>`;

  const eraLabels = M.eras.map(er => `<div class="hist-era-lab" style="left:${er.x0}px;width:${er.w}px;--ec:${er.color}"><span class="hist-era-glyph">${ic(er.glyph, 15)}</span><b>${esc(er.name)}</b><span class="hist-mono">${fmtYear(er.from)} – ${er.to >= 2000 ? 'today' : fmtYear(er.to)}</span></div>`).join('');
  const livesHtml = lives.map(L => `<button class="hist-life" data-person="${esc(L.p.id)}" style="left:${L.a}px;top:${livesTop + 22 + L.row * 32}px;--w:${Math.max(4, L.b - L.a)}px;--ac:${eraColorFor(L.p)}" title="${esc(L.p.name + ' (' + lifespan(L.p) + ')')}"><span>${avatar(L.p, 'hist-av-xs', eraColorFor(L.p))}${esc(L.p.name)}</span><i></i></button>`).join('');

  canvas.innerHTML = svgBase + `<g></g></svg>` + `<svg class="hist-svg hist-links" width="${M.width}" height="${H}" aria-hidden="true"></svg>` + eraLabels + livesHtml + `<div class="hist-evs"></div>`;
  const linksSvg = canvas.querySelector('.hist-links');
  // lifespan labels slide along their bar so the name stays visible while scrolling
  const lifeEls = [...canvas.querySelectorAll('.hist-life')].map((b, i) => ({ span: b.querySelector('span'), a: lives[i].a, w: Math.max(4, lives[i].b - lives[i].a), lw: lives[i].p.name.length * 6.4 + 28 }));
  const evLayer = canvas.querySelector('.hist-evs');

  // build all event cards once; layout toggles visibility & position
  const cards = M.events.map(e => {
    const p = person(e.person);
    const b = mk('button', 'hist-ev');
    b.dataset.idx = e.idx;
    b.style.setProperty('--uc', UNIT_COLOR[e.unit]);
    b.innerHTML = `${avatar(p, 'hist-av-md', UNIT_COLOR[e.unit])}<span class="hist-ev-txt"><span class="hist-ev-year hist-mono">${esc(e.yearLabel)}</span><span class="hist-ev-title">${e.title}</span><span class="hist-ev-who">${p ? esc(p.name) : esc(e.lessonTitle)}</span></span>`;
    b.setAttribute('aria-label', `${e.yearLabel}: ${strip(e.title)}`);
    evLayer.appendChild(b);
    return b;
  });
  const dotLayer = mk('div', 'hist-dots');
  canvas.appendChild(dotLayer);
  const dots = M.events.map(e => {
    const d = mk('span', 'hist-dot');
    d.style.left = M.yearX(e.start) + 'px'; d.style.top = axisY + 'px';
    d.style.setProperty('--uc', UNIT_COLOR[e.unit]);
    if (e.end > e.start && e.end - e.start <= 80) { d.classList.add('range'); d.style.setProperty('--rw', Math.max(10, M.yearX(e.end) - M.yearX(e.start)) + 'px'); }
    dotLayer.appendChild(d);
    return d;
  });
  renderMath(evLayer);

  const visible = () => M.events.filter(e => st.units.has(e.unit) && (!st.q || st.q.split(/\s+/).every(w => e.search.includes(w))));

  function layout() {
    const vis = visible();
    const visSet = new Set(vis.map(e => e.idx));
    const laneEnd = new Array(LANES * 2).fill(-1e9);
    const order = []; for (let k = 0; k < LANES; k++) order.push(k, LANES + k); // above0, below0, above1...
    st.layout = [];
    let paths = '';
    vis.forEach(e => {
      const x = M.yearX(e.start);
      const want = x - 18;
      let best = order[0], bestLeft = Infinity, bestShift = Infinity;
      order.forEach(l => {
        const left = Math.max(want, laneEnd[l] + 12), shift = left - want;
        if (shift < bestShift - 0.5) { bestShift = shift; best = l; bestLeft = left; }
      });
      laneEnd[best] = bestLeft + CARD_W;
      const above = best < LANES, k = above ? best : best - LANES;
      const top = above ? axisY - AXIS_GAP - CARD_H - k * PITCH : axisY + AXIS_GAP + k * PITCH;
      st.layout[e.idx] = { left: bestLeft, top, above };
      const c = cards[e.idx];
      c.style.transform = `translate(${bestLeft}px, ${top}px)`;
      c.classList.toggle('above', above);
      const ax = bestLeft + 18, ay = above ? top + CARD_H : top;
      const my = (axisY + ay) / 2;
      paths += `<path class="hist-link" data-idx="${e.idx}" style="--uc:${UNIT_COLOR[e.unit]}" d="M${x},${axisY} C${x},${my} ${ax},${my} ${ax},${ay}"/>`;
    });
    linksSvg.innerHTML = paths;
    requestAnimationFrame(() => onScroll());
    M.events.forEach(e => {
      const v = visSet.has(e.idx);
      cards[e.idx].classList.toggle('gone', !v);
      cards[e.idx].tabIndex = v ? 0 : -1;
      dots[e.idx].classList.toggle('gone', !v);
    });
    // lifespans: dim people not in any visible event when filtering
    const filtering = st.q || st.units.size < 3;
    const visPeople = new Set(vis.map(e => e.person).filter(Boolean));
    canvas.querySelectorAll('.hist-life').forEach(b => b.classList.toggle('dim', !!filtering && !visPeople.has(b.dataset.person)));
    status.textContent = vis.length === M.events.length ? `${vis.length} moments · drag, scroll, or use the arrow keys to explore` : `${vis.length} of ${M.events.length} moments match`;
    if (st.sel >= 0 && !visSet.has(st.sel)) select(-1);
    else markSel();
    if (!M.events.length) status.textContent = 'Origin stories are still being written — check back soon.';
  }

  function markSel() {
    cards.forEach((c, i) => c.classList.toggle('sel', i === st.sel));
    dots.forEach((d, i) => d.classList.toggle('sel', i === st.sel));
    linksSvg.querySelectorAll('.hist-link').forEach(p => p.classList.toggle('sel', +p.dataset.idx === st.sel));
  }

  function centerOn(idx, smooth = true) {
    const L = st.layout[idx]; if (!L) return;
    const target = L.left + CARD_W / 2 - track.clientWidth / 2;
    track.scrollTo({ left: Math.max(0, target), behavior: smooth ? 'smooth' : 'auto' });
  }

  function select(idx, opts = {}) {
    st.sel = idx;
    markSel();
    if (idx < 0) { detail.classList.remove('open'); detailInner.innerHTML = ''; return; }
    const e = M.events[idx], p = person(e.person), er = eraOf(e.start);
    const vis = visible(), pos = vis.findIndex(v => v.idx === idx);
    detailInner.innerHTML = `
        <div class="hist-det" style="--uc:${UNIT_COLOR[e.unit]};--ec:${er.color}">
          <div class="hist-det-side">
            <div class="hist-det-year">${esc(e.yearLabel)}</div>
            <div class="hist-det-era"><span class="hist-era-glyph">${ic(er.glyph, 14)}</span>${esc(er.name)}</div>
            ${p ? `<button class="hist-det-person" data-person="${esc(p.id)}">${avatar(p, 'hist-av-md')}<span><b>${esc(p.name)}</b><small>${esc(lifespan(p) || 'Meet them')} · profile</small></span></button>` : ''}
          </div>
          <div class="hist-det-main">
            <div class="hist-kicker"><span class="hist-unit-tag">${UNIT_SHORT[e.unit]}</span> ${esc(e.originTitle)} · chapter ${e.chapterIndex + 1}</div>
            <h3 class="hist-det-title">${e.title}</h3>
            ${e.chapterIndex === 0 && e.question ? `<div class="hist-det-q"><span class="hist-kicker">The question</span>${e.question}</div>` : ''}
            <div class="hist-det-body">${e.html}</div>
            ${e.limitation ? `<div class="hist-det-limit"><span class="hist-kicker">Where it fell short</span><div>${e.limitation}</div></div>` : ''}
            <div class="hist-det-foot">
              <a class="hist-btn primary" href="#/lesson/${esc(e.lessonId)}">Open lesson: ${esc(e.lessonTitle)} ${ARR()}</a>
              <div class="hist-det-nav">
                <button class="hist-btn ghost" data-step="-1" ${pos <= 0 ? 'disabled' : ''} aria-label="Previous moment">${ic('arrowLeft', 15)}</button>
                <span class="hist-mono">${pos + 1} / ${vis.length}</span>
                <button class="hist-btn ghost" data-step="1" ${pos >= vis.length - 1 ? 'disabled' : ''} aria-label="Next moment">${ic('arrow', 15)}</button>
                <button class="hist-btn ghost" data-close-detail aria-label="Close details">${ic('cross', 15)}</button>
              </div>
            </div>
          </div>
        </div>`;
    renderMath(detailInner);
    const wasOpen = detail.classList.contains('open');
    detail.classList.add('open');
    if (!wasOpen && opts.reveal !== false) setTimeout(() => {
      const r = detail.getBoundingClientRect();
      if (r.bottom > innerHeight) window.scrollBy({ top: Math.min(r.bottom - innerHeight + 24, r.top - 80), behavior: 'smooth' });
    }, 520);
    const det = detailInner.firstElementChild;
    det.classList.add('enter'); requestAnimationFrame(() => requestAnimationFrame(() => det.classList.remove('enter')));
    if (opts.center !== false) centerOn(idx);
  }

  function step(d) {
    const vis = visible(); if (!vis.length) return;
    const pos = vis.findIndex(v => v.idx === st.sel);
    const n = pos < 0 ? (d > 0 ? 0 : vis.length - 1) : pos + d;
    if (n >= 0 && n < vis.length) select(vis[n].idx);
    return n < vis.length - 1;
  }

  function stopTour() { if (st.tour) { clearInterval(st.tour); st.tour = null; tourBtn.innerHTML = `${ic('play', 14)}<span>Tour</span>`; tourBtn.classList.remove('on'); } }
  function startTour() {
    tourBtn.innerHTML = `${ic('pause', 14)}<span>Stop</span>`; tourBtn.classList.add('on');
    const vis = visible(); if (!vis.length) return stopTour();
    if (st.sel < 0 || vis.findIndex(v => v.idx === st.sel) >= vis.length - 1) select(vis[0].idx); else step(1);
    st.tour = setInterval(() => { if (!step(1)) stopTour(); }, 6500);
  }
  cleanups.push(stopTour);

  /* ---------------- events */
  on(evLayer, 'click', e => {
    const c = e.target.closest('.hist-ev'); if (!c || dragMoved) return;
    stopTour();
    const idx = +c.dataset.idx;
    select(st.sel === idx ? -1 : idx);
  });
  const hover = (idx, onoff) => {
    const p = linksSvg.querySelector(`.hist-link[data-idx="${idx}"]`);
    if (p) p.classList.toggle('hot', onoff);
    if (dots[idx]) dots[idx].classList.toggle('hot', onoff);
  };
  on(evLayer, 'mouseover', e => { const c = e.target.closest('.hist-ev'); if (c) hover(+c.dataset.idx, true); });
  on(evLayer, 'mouseout', e => { const c = e.target.closest('.hist-ev'); if (c) hover(+c.dataset.idx, false); });
  on(canvas, 'click', e => { const b = e.target.closest('.hist-life'); if (b && !dragMoved) showPerson(b.dataset.person); });
  on(detail, 'click', e => {
    const s = e.target.closest('[data-step]'); if (s) { stopTour(); step(+s.dataset.step); return; }
    if (e.target.closest('[data-close-detail]')) { stopTour(); select(-1); return; }
    const pp = e.target.closest('[data-person]'); if (pp) showPerson(pp.dataset.person);
  });
  on(tourBtn, 'click', () => st.tour ? stopTour() : startTour());

  el.querySelectorAll('.hist-unit-chips .hist-chip').forEach(ch => on(ch, 'click', () => {
    const u = ch.dataset.unit;
    if (st.units.has(u) && st.units.size === 1) { st.units = new Set(['calc1', 'calc2', 'calc3']); }
    else if (st.units.size === 3) { st.units = new Set([u]); }
    else st.units.has(u) ? st.units.delete(u) : st.units.add(u);
    el.querySelectorAll('.hist-unit-chips .hist-chip').forEach(c => c.classList.toggle('on', st.units.has(c.dataset.unit)));
    layout();
  }));
  const search = el.querySelector('.hist-search input');
  let qT;
  on(search, 'input', () => {
    clearTimeout(qT);
    qT = setTimeout(() => {
      st.q = search.value.trim().toLowerCase();
      layout();
      const vis = visible();
      if (st.q && vis.length) centerOn(vis[0].idx);
    }, 140);
  });

  // drag-to-pan (mouse), arrows, minimap
  let dragging = false, dragMoved = false, dx0 = 0, sl0 = 0;
  on(track, 'pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragging = true; dragMoved = false; dx0 = e.clientX; sl0 = track.scrollLeft;
  });
  on(window, 'pointermove', e => {
    if (!dragging) return;
    const d = e.clientX - dx0;
    if (Math.abs(d) > 4) { dragMoved = true; track.classList.add('dragging'); stopTour(); }
    if (dragMoved) track.scrollLeft = sl0 - d;
  });
  on(window, 'pointerup', () => { if (!dragging) return; dragging = false; track.classList.remove('dragging'); setTimeout(() => { dragMoved = false; }, 0); });
  el.querySelectorAll('.hist-tl-arrow').forEach(b => on(b, 'click', () => { stopTour(); track.scrollBy({ left: (b.classList.contains('left') ? -1 : 1) * track.clientWidth * 0.7, behavior: 'smooth' }); }));
  el.querySelectorAll('.hist-mini-era').forEach(b => on(b, 'click', () => {
    const er = M.eras.find(x => x.id === b.dataset.era); stopTour();
    track.scrollTo({ left: Math.max(0, er.x0 - 20), behavior: 'smooth' });
  }));
  const mini = el.querySelector('.hist-mini');
  on(mini, 'click', e => {
    if (e.target.closest('.hist-mini-era')) return;
    const r = mini.getBoundingClientRect();
    track.scrollTo({ left: (e.clientX - r.left) / r.width * M.width - track.clientWidth / 2, behavior: 'smooth' });
  });
  on(track, 'keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); stopTour(); step(e.key === 'ArrowRight' ? 1 : -1); }
    else if (e.key === 'Escape' && st.sel >= 0) select(-1);
    else if (e.key === 'Enter' && e.target === track && st.sel < 0) step(1);
  });

  let lastEra = null, raf = 0;
  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const W = M.width, cw = track.clientWidth, sl = track.scrollLeft;
      miniWin.style.left = (sl / W * 100) + '%';
      miniWin.style.width = Math.min(100, cw / W * 100) + '%';
      const mid = sl + cw / 2;
      const er = M.eras.find(x => mid < x.x0 + x.w) || M.eras[M.eras.length - 1];
      if (er !== lastEra) {
        lastEra = er;
        eraNow.style.setProperty('--ec', er.color);
        eraNow.querySelector('.hist-era-glyph').innerHTML = ic(er.glyph, 14);
        eraNow.querySelector('.hist-era-name').textContent = er.name;
        eraNow.querySelector('.hist-era-range').textContent = `${fmtYear(er.from)} – ${er.to >= 2000 ? 'today' : fmtYear(er.to)}`;
        eraNow.classList.remove('pop'); void eraNow.offsetWidth; eraNow.classList.add('pop');
        el.querySelectorAll('.hist-mini-era').forEach(b => b.classList.toggle('on', b.dataset.era === er.id));
      }
      // depth: events near the centre of view come forward, those at the edges recede
      cards.forEach((c, i) => {
        const L = st.layout[i]; if (!L) return;
        const d = Math.min(1, Math.abs(L.left + CARD_W / 2 - mid) / (cw * 0.62));
        c.style.setProperty('--depth', (1 - d * d).toFixed(3));
      });
      lifeEls.forEach(L => {
        const off = Math.max(0, Math.min(sl + 50 - L.a, L.w - L.lw));
        L.span.style.transform = off > 0 ? `translateX(${off}px)` : '';
      });
      el.querySelector('.hist-tl-arrow.left').classList.toggle('off', sl < 4);
      el.querySelector('.hist-tl-arrow.right').classList.toggle('off', sl > W - cw - 4);
    });
  }
  on(track, 'scroll', onScroll, { passive: true });
  on(window, 'resize', onScroll);
  cleanups.push(() => cancelAnimationFrame(raf));

  layout();
  // open at the Scientific Revolution, where the action starts
  const startEra = M.eras.find(e => e.id === 'revolution');
  requestAnimationFrame(() => { track.scrollLeft = Math.max(0, (startEra ? startEra.x0 : 0) - track.clientWidth * 0.35); onScroll(); });

  /* ---------------- rivalries */
  const rivals = el.querySelector('.hist-rivals');
  const arena = el.querySelector('.hist-arena');
  const arenaInner = el.querySelector('.hist-arena-inner');
  let openRival = -1;
  rivals.innerHTML = M.compares.length ? M.compares.map((r, i) => `
      <button class="hist-rival" data-r="${i}" style="--uc:${UNIT_COLOR[r.unit]}">
        <span class="hist-rival-top"><span class="hist-unit-tag">${UNIT_SHORT[r.unit]}</span><span class="hist-rival-lesson">${esc(r.lessonTitle)}</span></span>
        <span class="hist-rival-title">${r.c.title || 'Which method?'}</span>
        <span class="hist-rival-n">${(r.c.methods || []).length} contenders</span>
        <span class="hist-rival-vs">${(r.c.methods || []).map((m, j) => `<span class="hist-rival-m"><b>${j + 1}</b><span>${m.name}${m.era ? `<small>${esc(m.era)}</small>` : ''}</span></span>`).join('')}</span>
        <span class="hist-rival-cta">Enter the arena ${ARR()}</span>
      </button>`).join('') : `<div class="hist-empty">Method rivalries will appear here as origin stories are added.</div>`;
  renderMath(rivals);

  function showRival(i) {
    rivals.querySelectorAll('.hist-rival').forEach(b => b.classList.toggle('sel', +b.dataset.r === i));
    if (i < 0 || i === openRival) { openRival = -1; arena.classList.remove('open'); rivals.querySelectorAll('.hist-rival').forEach(b => b.classList.remove('sel')); return; }
    openRival = i;
    const r = M.compares[i], ms = r.c.methods || [];
    arenaInner.innerHTML = `
        <div class="hist-arena-box" style="--uc:${UNIT_COLOR[r.unit]}">
          <div class="hist-arena-head">
            <div><div class="hist-kicker">${UNIT_SHORT[r.unit]} · ${esc(r.lessonTitle)}</div><h3>${r.c.title || ''}</h3></div>
            <button class="hist-btn ghost" data-close-arena aria-label="Close">${ic('cross', 15)}</button>
          </div>
          <div class="hist-arena-cols" style="--n:${ms.length}">
            ${ms.map((m, j) => `
              <div class="hist-meth" style="--d:${j}">
                <div class="hist-meth-era hist-mono">${esc(m.era || '')}</div>
                <div class="hist-meth-name">${m.name}</div>
                <ul class="hist-pros">${(m.pros || []).map(x => `<li>${x}</li>`).join('')}</ul>
                <ul class="hist-cons">${(m.cons || []).map(x => `<li>${x}</li>`).join('')}</ul>
                <button class="hist-btn hist-bet" data-bet="${j}">Bet on this one</button>
              </div>`).join('<div class="hist-meth-vs" aria-hidden="true">VS</div>')}
          </div>
          <div class="hist-verdict">
            <div class="hist-verdict-pre">Which approach would you teach today? Place your bet, or <button class="hist-link-btn" data-bet="-1">just show me the verdict</button>.</div>
            <div class="hist-verdict-body"><div class="hist-kicker">The verdict</div><div class="hist-verdict-bet"></div><p>${r.c.verdict || ''}</p>
            <a class="hist-btn ghost" href="#/lesson/${esc(r.lessonId)}">See it in action: ${esc(r.lessonTitle)} ${ARR()}</a></div>
          </div>
        </div>`;
    renderMath(arenaInner);
    arena.classList.add('open');
    const box = arenaInner.firstElementChild; box.classList.add('enter');
    requestAnimationFrame(() => requestAnimationFrame(() => box.classList.remove('enter')));
    setTimeout(() => { const r2 = arena.getBoundingClientRect(); if (r2.top > innerHeight * 0.6 || r2.top < 0) arena.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
  }
  on(rivals, 'click', e => { const b = e.target.closest('.hist-rival'); if (b) showRival(+b.dataset.r); });
  on(arena, 'click', e => {
    if (e.target.closest('[data-close-arena]')) { showRival(-1); return; }
    const b = e.target.closest('[data-bet]'); if (!b) return;
    const j = +b.dataset.bet, box = arena.querySelector('.hist-arena-box'), ms = M.compares[openRival].c.methods || [];
    box.classList.add('judged');
    arena.querySelectorAll('.hist-meth').forEach((m, k) => m.classList.toggle('bet', k === j));
    const vb = arena.querySelector('.hist-verdict-bet');
    vb.innerHTML = j >= 0 ? `You bet on <b>${ms[j].name}</b>. Here's how historians and teachers see it:` : '';
    renderMath(vb);
  });

  /* ---------------- quiz */
  const quizEl = el.querySelector('.hist-quiz');
  let qi = -1, streak = 0, asked = [];
  function nextQuiz() {
    if (!M.quizzes.length) { quizEl.innerHTML = `<div class="hist-empty">History questions will appear here once origin stories are loaded.</div>`; return; }
    if (asked.length >= M.quizzes.length) asked = [];
    let n; do { n = Math.floor(Math.random() * M.quizzes.length); } while (M.quizzes.length > 1 && (n === qi || asked.includes(n)));
    qi = n; asked.push(n);
    const Q = M.quizzes[n], q = Q.q;
    quizEl.innerHTML = `
        <div class="hist-quiz-card" style="--uc:${UNIT_COLOR[Q.unit]}">
          <div class="hist-quiz-top"><span class="hist-kicker"><span class="hist-unit-tag">${UNIT_SHORT[Q.unit]}</span> ${esc(Q.lessonTitle)}</span><span class="hist-mono hist-streak">${streak ? `streak ${streak}` : ''}</span></div>
          <div class="hist-quiz-q">${q.q}</div>
          <div class="hist-quiz-choices">${(q.choices || []).map((c, j) => `<button class="hist-qc" data-c="${j}"><span class="hist-mono">${'ABCDE'[j]}</span><span>${c}</span></button>`).join('')}</div>
          <div class="hist-quiz-fb"></div>
          <div class="hist-quiz-foot"><button class="hist-btn ghost hist-quiz-next">Another question ${ARR()}</button></div>
        </div>`;
    renderMath(quizEl);
    const card = quizEl.firstElementChild; card.classList.add('enter');
    requestAnimationFrame(() => requestAnimationFrame(() => card.classList.remove('enter')));
  }
  on(quizEl, 'click', e => {
    if (e.target.closest('.hist-quiz-next')) { nextQuiz(); return; }
    const b = e.target.closest('.hist-qc'); if (!b) return;
    const card = quizEl.querySelector('.hist-quiz-card'); if (card.classList.contains('done')) return;
    const q = M.quizzes[qi].q, j = +b.dataset.c, ok = j === q.answer;
    card.classList.add('done');
    quizEl.querySelectorAll('.hist-qc').forEach((c, k) => { c.classList.toggle('right', k === q.answer); c.classList.toggle('wrong', k === j && !ok); });
    streak = ok ? streak + 1 : 0;
    const fb = quizEl.querySelector('.hist-quiz-fb');
    fb.innerHTML = `<b class="${ok ? 'ok' : 'no'}">${ok ? 'Exactly.' : 'Not quite.'}</b> ${q.explain || ''}`;
    fb.classList.add('show');
    quizEl.querySelector('.hist-streak').textContent = streak ? `streak ${streak}` : '';
    renderMath(fb);
    if (ok && streak > 0 && streak % 3 === 0 && App && App.toast) App.toast(`${ic('flame', 16)} ${streak} history questions in a row!`);
  });
  nextQuiz();

  /* ---------------- gallery */
  const gallery = el.querySelector('.hist-gallery');
  const counts = {}; M.events.forEach(e => { if (e.person) counts[e.person] = (counts[e.person] || 0) + 1; });
  function drawGallery(sort) {
    const list = M.people.slice();
    if (sort === 'name') list.sort((a, b) => a.name.split(' ').pop().localeCompare(b.name.split(' ').pop()));
    if (sort === 'impact') list.sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0) || (a.born ?? 0) - (b.born ?? 0));
    gallery.innerHTML = list.length ? list.map((p, i) => `
        <button class="hist-pcard" data-person="${esc(p.id)}" style="--ac:${eraColorFor(p)};--i:${i}">
          ${avatar(p, 'hist-av-lg')}
          <span class="hist-pcard-name">${esc(p.name)}</span>
          <span class="hist-pcard-life hist-mono">${esc(lifespan(p))}${p.place ? ' · ' + esc(p.place) : ''}</span>
          ${p.title ? `<span class="hist-pcard-title">${p.title}</span>` : ''}
          ${counts[p.id] ? `<span class="hist-pcard-n hist-mono">${counts[p.id]} moment${counts[p.id] > 1 ? 's' : ''}</span>` : ''}
        </button>`).join('') : `<div class="hist-empty">The cast of mathematicians is still being assembled.</div>`;
    renderMath(gallery);
  }
  drawGallery('born');
  el.querySelectorAll('.hist-sort .hist-chip').forEach(ch => on(ch, 'click', () => {
    el.querySelectorAll('.hist-sort .hist-chip').forEach(c => c.classList.toggle('on', c === ch));
    drawGallery(ch.dataset.sort);
  }));
  on(gallery, 'click', e => { const b = e.target.closest('[data-person]'); if (b) showPerson(b.dataset.person); });
  // cursor-follow glow on gallery cards
  on(gallery, 'pointermove', e => {
    const b = e.target.closest('.hist-pcard'); if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--mx', (e.clientX - r.left) + 'px'); b.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  /* ---------------- api for modal + route params */
  HistoryPage = {
    focusEvent(idx) {
      stopTour();
      if (!st.units.has(M.events[idx].unit) || st.q) {
        st.units = new Set(['calc1', 'calc2', 'calc3']); st.q = ''; search.value = '';
        el.querySelectorAll('.hist-unit-chips .hist-chip').forEach(c => c.classList.add('on'));
        layout();
      }
      el.querySelector('.hist-tl-sec').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => select(idx), 250);
    },
  };
  cleanups.push(() => { if (HistoryPage && HistoryPage._el === el) HistoryPage = null; });
  HistoryPage._el = el;

  if (pendingFocus != null) { const f = pendingFocus; pendingFocus = null; setTimeout(() => HistoryPage.focusEvent(f), 400); }
  if (params && params[0]) {
    const pid = decodeURIComponent(params[0]);
    setTimeout(() => { if (CJx().people[pid] || M.events.some(e => e.person === pid)) showPerson(pid); }, 380);
  }

  return () => cleanups.forEach(f => { try { f(); } catch (e) { /* ignore */ } });
}

/* ------------------------------------------------------------------ install */
function install() {
  if (!App) return false;
  App.showPerson = showPerson;
  App.closePerson = closePerson;
  if (App.addPage && !install.added) {
    install.added = true;
    App.addPage('history', { title: 'History', render });
  }
  return true;
}
export const HistoryUI = { showPerson, closePerson, parseYear, model };
if (!install()) document.addEventListener('DOMContentLoaded', install);
