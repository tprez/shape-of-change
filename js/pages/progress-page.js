/* Progress dashboard page — #/progress  ("Technical Swiss": open layout, hairlines, single-hue per unit) */
import { App } from '../app.js';
import { CJ, R } from '../core.js';
import { GLOSSARY, termSlug } from '../glossary.js';
import { Icon } from '../icons.js';
import { Progress } from '../progress.js';

const UCOL = { calc1: 'var(--u1)', calc2: 'var(--u2)', calc3: 'var(--u3)' };
const UHEX = { calc1: '#4fe3b8', calc2: '#7aa2ff', calc3: '#f0b45a' };
const ROMAN = ['', 'I', 'II', 'III'];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pct = x => Math.round(x * 100);
const pad = n => String(n).padStart(2, '0');
const ic = (name, size, extra) => (Icon ? Icon(name, Object.assign({ size: size || 18 }, extra || {})) : '');
const ARR = () => `<span class="arr">${ic('arrow', 16)}</span>`;
const fmtDate = t => { try { return new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }); } catch (e) { return ''; } };

/* badge id -> icon (Progress.BADGES.icon holds legacy emoji/text and is ignored) */
const BADGE_ICON = { first: 'sparkles', limit: 'limit', derive: 'partial', ftc: 'integral', hist: 'scroll', solo: 'star', chal: 'bolt', ace: 'trophy', streak: 'flame' };
const BADGE_UNIT = { u1: 'calc1', u2: 'calc2', u3: 'calc3' };

function unitList() {
  const base = (CJ.units && CJ.units.length) ? CJ.units : [
    { id: 'calc1', n: 1, title: 'Calculus I', theme: 'Change' },
    { id: 'calc2', n: 2, title: 'Calculus II', theme: 'Accumulation & Infinity' },
    { id: 'calc3', n: 3, title: 'Calculus III', theme: 'Space' }];
  return base.map((u, i) => Object.assign({ n: i + 1 }, u));
}

/* sets for a lesson: Checkpoint + whatever practice sets exist */
function lessonSets(L) {
  const out = [{ name: 'Checkpoint', n: (L.checkpoints || []).length }];
  const pr = CJ.practice && CJ.practice[L.id];
  if (pr && Array.isArray(pr.sets)) pr.sets.forEach(s => out.push({ name: s.name, n: (s.problems || []).length }));
  return out.filter(s => s.n > 0).map(s => Object.assign(s, Progress.setStats(L.id, s.name, s.n)));
}

function solvedCounts() {
  const v = Object.values(Progress.state.solved || {});
  return { ok: v.filter(x => x === 'ok').length, assist: v.filter(x => x === 'assist').length };
}

function tickMarks(size, r, stroke, n) {
  return Array.from({ length: n }, (_, i) => {
    const a = i / n * Math.PI * 2 - Math.PI / 2, r1 = r - stroke * 1.4, r2 = r1 - (i % 5 ? 3 : 7);
    return `<line x1="${size / 2 + r1 * Math.cos(a)}" y1="${size / 2 + r1 * Math.sin(a)}" x2="${size / 2 + r2 * Math.cos(a)}" y2="${size / 2 + r2 * Math.sin(a)}" />`;
  }).join('');
}

/* ---------- single-hue SVG ring (unit rings) ---------- */
function ring(size, stroke, frac, color) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, h = size / 2;
  return `<svg class="prog-ring" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">
      <circle class="prog-ring-track" cx="${h}" cy="${h}" r="${r}" stroke-width="${stroke}" />
      <circle class="prog-ring-glow" cx="${h}" cy="${h}" r="${r}" stroke-width="${stroke * 2.4}" stroke="${color}"
        stroke-dasharray="${c}" stroke-dashoffset="${c}" data-target="${c * (1 - frac)}" transform="rotate(-90 ${h} ${h})" />
      <circle class="prog-ring-bar" cx="${h}" cy="${h}" r="${r}" stroke-width="${stroke}" stroke="${color}"
        stroke-dasharray="${c}" stroke-dashoffset="${c}" data-target="${c * (1 - frac)}" transform="rotate(-90 ${h} ${h})" />
    </svg>`;
}

/* ---------- overall ring: one arc per unit (share = its lesson count), each in its own hue ---------- */
function heroRing(size, stroke, units) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, h = size / 2;
  const segs = units.map(u => ({ u, s: Progress.unitStats(u.id) })).filter(x => x.s.total > 0);
  const N = segs.reduce((a, x) => a + x.s.total, 0);
  const gap = segs.length > 1 ? 10 : 0;
  const avail = c - gap * segs.length;
  let start = gap / 2, arcs = '';
  segs.forEach(({ u, s }) => {
    const len = avail * s.total / N, fill = len * s.pct, col = UHEX[u.id] || '#4fe3b8';
    const common = `cx="${h}" cy="${h}" r="${r}" stroke-dashoffset="${-start}" transform="rotate(-90 ${h} ${h})"`;
    arcs += `<circle class="prog-ring-seg" ${common} stroke-width="${stroke}" stroke="${col}" stroke-dasharray="${len} ${c}" />
        <circle class="prog-ring-glow" ${common} stroke-width="${stroke * 2.4}" stroke="${col}" stroke-dasharray="0 ${c}" data-dash="${fill} ${c}" />
        <circle class="prog-ring-bar" ${common} stroke-width="${stroke}" stroke="${col}" stroke-dasharray="0 ${c}" data-dash="${fill} ${c}" />`;
    start += len + gap;
  });
  if (!segs.length) arcs = `<circle class="prog-ring-track" cx="${h}" cy="${h}" r="${r}" stroke-width="${stroke}" />`;
  return `<svg class="prog-ring prog-ring-hero" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">
      <g class="prog-ring-ticks">${tickMarks(size, r, stroke, 60)}</g>${arcs}
    </svg>`;
}

/* ---------- constellation ---------- */
function constellation(units) {
  const lessons = CJ.lessons, N = lessons.length;
  if (!N) return '';
  const W = 1100, H = 250, padX = 56;
  // vertical position = relative difficulty (1 easiest at the bottom, 10 hardest at the top)
  const yTop = 26, yBot = H - 44;
  const dy = d => yBot - (Math.max(1, Math.min(10, d)) - 1) / 9 * (yBot - yTop);
  const groups = units.map(u => lessons.filter(l => l.unit === u.id));
  const gaps = groups.filter(g => g.length).length - 1;
  const step = (W - 2 * padX - gaps * 34) / Math.max(1, N - 1);
  const pts = []; let x = padX;
  groups.forEach((g, gi) => {
    g.forEach(L => {
      const k = pts.length;
      const d = CJ.lessonDifficulty ? CJ.lessonDifficulty(L.id) : 5;
      pts.push({ L, x, y: dy(d), d, u: units[gi], st: Progress.lessonStatus(L.id) });
      x += step;
    });
    if (g.length) x += 34;
  });
  let path = `M${pts[0].x},${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], mx = (a.x + b.x) / 2;
    path += ` C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`;
  }
  // lit segments: connect consecutive lessons where both are touched
  let lit = '';
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    if (a.st === 'new' || b.st === 'new') continue;
    const mx = (a.x + b.x) / 2;
    const full = a.st === 'complete' && b.st === 'complete';
    lit += `<path class="prog-con-lit ${full ? 'full' : ''}" d="M${a.x},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}" stroke="${UHEX[b.u.id] || '#4fe3b8'}" style="--d:${i * 40}ms"/>`;
  }
  // faint background stars
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  let bg = '';
  for (let i = 0; i < 60; i++) bg += `<circle cx="${(rnd() * W).toFixed(1)}" cy="${(rnd() * H).toFixed(1)}" r="${(rnd() * 1.1 + .3).toFixed(2)}" style="animation-delay:${(rnd() * 4).toFixed(2)}s"/>`;
  // difficulty guides: faint hairlines at 1, 4, 7, 10 with mono labels on the left
  const guides = [1, 4, 7, 10].map(v => `<line class="prog-con-guide" x1="${padX - 14}" x2="${W - 8}" y1="${dy(v)}" y2="${dy(v)}"/>`
    + `<text class="prog-con-glabel" x="${padX - 20}" y="${dy(v) + 3.5}">${v}</text>`).join('')
    + `<text class="prog-con-glabel prog-con-gtitle" x="${padX - 20}" y="${yTop - 12}">DIFFICULTY</text>`;
  const labels = units.map(u => {
    const g = pts.filter(p => p.u.id === u.id); if (!g.length) return '';
    const cx = (g[0].x + g[g.length - 1].x) / 2;
    return `<text class="prog-con-unit" x="${cx}" y="${H - 6}" fill="${UHEX[u.id]}">${pad(u.n)} — ${esc(u.theme || u.title || '').toUpperCase()}</text>`;
  }).join('');
  const stars = pts.map((p, i) => {
    const col = UHEX[p.u.id] || '#4fe3b8';
    const r = p.st === 'complete' ? 6.5 : p.st === 'progress' ? 5.5 : 4;
    return `<a href="#/lesson/${esc(p.L.id)}" class="prog-star st-${p.st}" style="--c:${col};--d:${i * 45}ms" data-title="${esc(p.L.title)}" data-d="${p.d}" data-n="${pad(i + 1)}" data-st="${p.st}">
        <circle class="prog-star-halo" cx="${p.x}" cy="${p.y}" r="${r * 3}" fill="${col}"/>
        ${p.st === 'complete' ? `<path class="prog-star-spark" d="M${p.x - 12},${p.y}L${p.x + 12},${p.y}M${p.x},${p.y - 12}L${p.x},${p.y + 12}" stroke="${col}"/>` : ''}
        <circle class="prog-star-core" cx="${p.x}" cy="${p.y}" r="${r}" ${p.st === 'new' ? `fill="#06080f" stroke="${col}"` : `fill="${col}" stroke="${col}"`}/>
        ${p.st === 'progress' ? `<path class="prog-star-half" d="M${p.x},${p.y - r} A${r},${r} 0 0 1 ${p.x},${p.y + r} Z" fill="#06080f"/>` : ''}
        <circle cx="${p.x}" cy="${p.y}" r="16" fill="transparent"/>
        <title>${i + 1}. ${esc(p.L.title)} — ${p.st === 'complete' ? 'complete' : p.st === 'progress' ? 'in progress' : 'not started'}</title>
      </a>`;
  }).join('');
  return `<svg class="prog-con-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
      <g class="prog-con-bg">${bg}</g>
      <g class="prog-con-guides">${guides}</g>
      <path class="prog-con-path" d="${path}"/>
      ${lit}${stars}${labels}
    </svg>`;
}

/* ---------- lesson status glyphs (SVG) ---------- */
const STATUS = {
  complete: () => ic('check', 12, { stroke: 2.4 }),
  progress: () => '<svg class="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
  new: () => '<svg class="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2.5 3"/></svg>',
};

/* ---------- lesson row ---------- */
function lessonRow(L, i, u) {
  const st = Progress.lessonStatus(L.id);
  const sets = lessonSets(L);
  const q = Progress.state.quizzes[L.id];
  const hasQuiz = CJ.origins && CJ.origins[L.id] && CJ.origins[L.id].quiz;
  const qState = q === true ? 'ok' : q === false ? 'miss' : 'none';
  const qTitle = q === true ? 'History check passed' : q === false ? 'History check attempted — try again' : (hasQuiz || !CJ.origins || !Object.keys(CJ.origins).length ? 'History check not taken' : 'History check');
  const bars = sets.map(s => {
    const okP = s.total ? s.ok / s.total * 100 : 0, asP = s.total ? s.assist / s.total * 100 : 0;
    return `<div class="prog-set" title="${esc(s.name)}: ${s.ok} solved, ${s.assist} with help, of ${s.total}">
        <span class="prog-set-top"><span class="prog-set-name">${esc(s.name)}</span><span class="prog-set-num">${s.done}/${s.total}</span></span>
        <span class="prog-set-bar"><i class="ok" style="--w:${okP}%"></i><i class="as" style="--w:${asP}%;--o:${okP}%"></i></span>
      </div>`;
  }).join('') + (CJ.lessonTests && CJ.lessonTests[L.id] ? (() => {
    const lt = Progress.lessonTest ? Progress.lessonTest(L.id) : null, pct = lt ? Math.round(lt.best * 100) : 0;
    return `<div class="prog-set" title="Lesson test: ${lt ? 'best ' + pct + '%' : 'not taken'}">
        <span class="prog-set-top"><span class="prog-set-name">Test</span><span class="prog-set-num">${lt ? pct + '%' : '—'}</span></span>
        <span class="prog-set-bar"><i class="ok" style="--w:${pct}%"></i></span>
      </div>`;
  })() : '');
  return `<a class="prog-lesson st-${st}" href="#/lesson/${esc(L.id)}" style="--c:${UCOL[u.id]}">
      <span class="prog-lesson-icon" aria-label="${st}">${STATUS[st]()}</span>
      <span class="prog-lesson-main">
        <span class="prog-lesson-top">
          <span class="prog-lesson-n">${pad(i + 1)}</span>
          <span class="prog-lesson-title">${esc(L.title)}</span>
          <span class="prog-quiz q-${qState}" title="${esc(qTitle)}">${ic(qState === 'ok' ? 'scroll' : 'hourglass', 15)}</span>
        </span>
        <span class="prog-sets">${bars}</span>
      </span>
    </a>`;
}

/* ---------- every test attempt, newest first ---------- */
function testHistory() {
  const rows = [];
  for (const [key, t] of Object.entries(Progress.state.tests || {})) {
    const isL = key.startsWith('lesson:'), L = isL ? CJ.lesson(key.slice(7)) : null, U = isL ? (L && CJ.unit(L.unit)) : CJ.unit(key);
    if (!U) continue;
    const name = isL ? `${L.title} · Lesson test` : `${U.title} · Unit test`, href = isL ? `#/test/lesson/${L.id}` : `#/test/${key}`;
    const hist = t.history && t.history.length ? t.history : (t.last ? [{ ...t.last, missed: null }] : []);
    hist.forEach((h, n) => rows.push({ name, href, U, h, n: (t.attempts || hist.length) - (hist.length - 1 - n), isL }));
  }
  rows.sort((a, b) => (b.h.date || 0) - (a.h.date || 0));
  const fmtDate = d => d ? new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' · ' + new Date(d).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) : '';
  const missedHtml = r => {
    if (!r.h.missed) { const weak = Object.entries(r.h.details || {}).filter(([, v]) => v[0] < v[1]).map(([k]) => r.isL ? k : (CJ.lesson(k) || { title: k }).title); return weak.length ? weak.map(w => `<em>${esc(w)}</em>`).join('') : ''; }
    if (!r.h.missed.length) return `<em class="ok">Nothing missed</em>`;
    const names = [...new Set(r.h.missed.map(m => m.topic || (CJ.lesson(m.lesson) || { title: m.lesson }).title))];
    return names.map(w => `<em>${esc(w)}</em>`).join('');
  };
  const row = (r, i) => { const p = Math.round(r.h.score / r.h.total * 100), c = p >= 85 ? 'var(--lime)' : p >= 60 ? 'var(--amber)' : 'var(--red)';
    return `<a class="prog-th-row${i >= 8 ? ' more' : ''}" href="${r.href}" style="--tc:${r.U.color}">
      <div class="prog-th-name"><b>${esc(r.name)}</b><small>Attempt ${r.n}${r.h.variant ? ` · Version ${r.h.variant}` : ''} · ${fmtDate(r.h.date)}${r.h.mins ? ` · ${r.h.mins} min` : ''}</small></div>
      <div class="prog-th-score"><span style="color:${c}">${p}%</span><small>${r.h.score}/${r.h.total}</small><i><s style="width:${p}%;background:${c}"></s></i></div>
      <div class="prog-th-missed">${missedHtml(r)}</div></a>`; };
  return `<section class="prog-th ${R}" style="--i:8">
    <div class="prog-sec-head">
      <div><div class="prog-kicker">04 — Test attempts</div><h2 class="prog-h2">Your tests</h2></div>
      <div class="prog-mono prog-ach-count"><b>${rows.length}</b> attempt${rows.length === 1 ? '' : 's'}</div>
    </div>
    ${rows.length ? `<div class="prog-th-list">${rows.map(row).join('')}</div>${rows.length > 8 ? `<button class="prog-btn ghost prog-th-all">Show all ${rows.length} attempts</button>` : ''}`
    : `<p class="prog-gl-empty">Lesson tests and unit tests you take show up here, with your score and the topics you missed each time.</p>`}
  </section>`;
}

/* ---------- unit column ---------- */
function unitPanel(u, idx) {
  const ls = CJ.lessons.filter(l => l.unit === u.id);
  const us = Progress.unitStats(u.id);
  const next = ls.find(l => Progress.lessonStatus(l.id) !== 'complete');
  const t = Progress.state.tests[u.id];
  const hasTest = !!(CJ.tests && CJ.tests[u.id]);
  const testTxt = t ? `<b data-count="${pct(t.best)}" data-suffix="%">0%</b> best · ${t.attempts} attempt${t.attempts === 1 ? '' : 's'}` : (hasTest ? 'Not attempted yet' : 'Coming soon');
  const testFrac = t ? t.best : 0;
  return `<section class="prog-unit rise" style="--i:${idx + 4};--c:${UCOL[u.id]};--ch:${UHEX[u.id]}">
      <header class="prog-unit-head">
        <div class="prog-unit-ring">${ring(84, 3, us.pct, UCOL[u.id])}<span class="prog-unit-roman">${ROMAN[u.n] || u.n}</span></div>
        <div class="prog-unit-info">
          <div class="prog-kicker">${pad(u.n)} — ${esc(u.theme || '')}</div>
          <h2 class="prog-unit-title">${esc(u.title)}</h2>
          <div class="prog-unit-stats"><span><b data-count="${us.complete}">0</b>/${us.total} complete</span><span><b data-count="${us.progress}">0</b> in progress</span></div>
        </div>
      </header>
      ${next ? `<a class="prog-continue" href="#/lesson/${esc(next.id)}"><span>${Progress.lessonStatus(next.id) === 'new' ? 'Start' : 'Continue'}</span><em>${esc(next.title)}</em>${ARR()}</a>`
      : `<a class="prog-continue done" href="#/test/${u.id}"><span>Unit complete</span><em>Take the unit test</em>${ARR()}</a>`}
      <div class="prog-lessons">${ls.map((L, i) => lessonRow(L, i, u)).join('') || '<div class="prog-empty">Lessons coming soon.</div>'}</div>
      <a class="prog-test" href="#/test/${u.id}">
        <span class="prog-test-icon">${ic('pen', 18)}</span>
        <span class="prog-test-main"><span class="prog-kicker">Unit test</span><span class="prog-test-txt">${testTxt}</span>
          <span class="prog-test-bar"><i style="--w:${testFrac * 100}%"></i></span></span>
        ${ARR()}
      </a>
    </section>`;
}

/* ---------- badges ---------- */
function badgeGlyph(b) {
  const uid = BADGE_UNIT[b.id];
  if (uid) { const u = unitList().find(x => x.id === uid); return `<span class="prog-badge-roman">${ROMAN[u ? u.n : 0] || esc(b.icon)}</span>`; }
  return ic(BADGE_ICON[b.id] || 'star', 22);
}
function badges() {
  const B = Progress.BADGES || [], got = Progress.state.badges || {};
  const n = B.filter(b => got[b.id]).length;
  const cells = B.map((b, i) => {
    const on = !!got[b.id];
    const uid = BADGE_UNIT[b.id];
    return `<div class="prog-badge ${on ? 'on' : 'off'}" style="--d:${i * 50}ms;--bc:${uid ? UCOL[uid] : 'var(--amber)'}">
        <div class="prog-badge-icon">${badgeGlyph(b)}</div>
        <div class="prog-badge-text">
          <div class="prog-badge-name">${esc(b.name)}</div>
          <div class="prog-badge-desc">${esc(b.desc)}</div>
          <div class="prog-badge-date">${on ? 'Unlocked ' + fmtDate(got[b.id]) : ic('lock', 11) + ' Locked'}</div>
        </div>
      </div>`;
  }).join('');
  return { html: cells, n, total: B.length };
}

/* ---------- page ---------- */
function build(el, animate) {
  const units = unitList();
  const ov = Progress.overall(), lv = Progress.level(), S = Progress.state, sc = solvedCounts();
  const quizOk = Object.values(S.quizzes || {}).filter(Boolean).length;
  const nQuiz = CJ.origins ? Object.values(CJ.origins).filter(o => o && o.quiz).length : 0;
  const streak = (S.streak && S.streak.count) || 0;
  const today = new Date().toISOString().slice(0, 10);
  const streakLive = S.streak && S.streak.day === today;
  const lastL = S.last && CJ.lesson(S.last);
  const inProg = CJ.lessons.filter(l => Progress.lessonStatus(l.id) === 'progress').length;
  const bd = badges();
  const R = animate ? 'rise' : '';
  const fresh = !Object.keys(S.solved).length && !Object.keys(S.visited).length;
  const legend = units.map(u => `<span style="--c:${UCOL[u.id]}"><i class="lg u"></i>${ROMAN[u.n] || u.n}</span>`).join('');

  el.innerHTML = `
    <div class="prog-wrap">
      <div class="prog-title-row ${R}" style="--i:0">
        <div>
          <div class="prog-kicker">00 — Your journey</div>
          <h1 class="prog-h1">Progress <span>&amp; mastery</span></h1>
        </div>
        ${lastL ? `<a class="prog-resume" href="#/lesson/${esc(lastL.id)}"><span class="prog-kicker">Pick up where you left off</span><b>${esc(lastL.title)}</b>${ARR()}</a>` : ''}
      </div>

      <section class="prog-hero ${R}" style="--i:1">
        <div class="prog-hero-ring">
          ${heroRing(232, 6, units)}
          <div class="prog-hero-center">
            <div class="prog-hero-pct"><span data-count="${pct(ov.pct)}">0</span><small>%</small></div>
            <div class="prog-hero-sub">${ov.complete} of ${ov.total} lessons</div>
            <div class="prog-hero-legend">${legend}</div>
          </div>
        </div>
        <div class="prog-hero-side">
          <div class="prog-level">
            <div class="prog-level-badge"><span class="prog-kicker">Level</span><b data-count="${lv.level}">0</b></div>
            <div class="prog-level-main">
              <div class="prog-level-row"><span class="prog-kicker">Experience</span><span class="prog-mono"><b data-count="${S.xp}">0</b> XP total</span></div>
              <div class="prog-xp"><i style="--w:${lv.into / lv.need * 100}%"></i></div>
              <div class="prog-level-row small"><span>${lv.into} / ${lv.need} to level ${lv.level + 1}</span><span>${lv.need - lv.into} XP to go</span></div>
            </div>
          </div>
          <div class="prog-tiles">
            <div class="prog-tile t-streak ${streakLive ? 'live' : ''}"><div class="prog-tile-ic">${ic('flame', 18)}</div><div class="prog-tile-v"><b data-count="${streak}">0</b></div><div class="prog-tile-l">Day streak${streakLive ? ' · today' : ''}</div></div>
            <div class="prog-tile t-ok"><div class="prog-tile-ic">${ic('star', 18)}</div><div class="prog-tile-v"><b data-count="${sc.ok}">0</b></div><div class="prog-tile-l">Solved unaided</div></div>
            <div class="prog-tile t-as"><div class="prog-tile-ic">${ic('compass', 18)}</div><div class="prog-tile-v"><b data-count="${sc.assist}">0</b></div><div class="prog-tile-l">Solved with help</div></div>
            <div class="prog-tile t-hist"><div class="prog-tile-ic">${ic('scroll', 18)}</div><div class="prog-tile-v"><b data-count="${quizOk}">0</b>${nQuiz ? `<small>/${nQuiz}</small>` : ''}</div><div class="prog-tile-l">History checks</div></div>
          </div>
          ${sc.ok + sc.assist ? `<div class="prog-ratio" title="Unaided vs with help"><div class="prog-ratio-bar"><i class="ok" style="--w:${sc.ok / (sc.ok + sc.assist) * 100}%"></i></div><span>${pct(sc.ok / (sc.ok + sc.assist))}% of your solves were unaided</span></div>` : ''}
        </div>
      </section>

      <section class="prog-con ${R}" style="--i:2">
        <div class="prog-sec-head">
          <div><div class="prog-kicker">01 — The path</div><h2 class="prog-h2">Your constellation</h2></div>
          <div class="prog-legend"><span><i class="lg c"></i>Complete</span><span><i class="lg p"></i>In progress</span><span><i class="lg n"></i>Not started</span><span class="prog-mono">${inProg} active</span></div>
        </div>
        <div class="prog-con-stage">${constellation(units)}<div class="prog-con-tip" hidden></div></div>
        ${fresh ? `<p class="prog-con-hint">Every lesson is a star. Finish a lesson's checkpoint to light it up — <a href="#/lesson/${esc((CJ.lessons[0] || {}).id || '')}">start with the first one</a>.</p>` : ''}
      </section>

      <div class="prog-sec-head prog-units-head ${R}" style="--i:3"><div><div class="prog-kicker">02 — By unit</div><h2 class="prog-h2">Three acts</h2></div></div>
      <div class="prog-units">${units.map((u, i) => unitPanel(u, i)).join('')}</div>

      <section class="prog-ach ${R}" style="--i:8">
        <div class="prog-sec-head">
          <div><div class="prog-kicker">03 — Achievements</div><h2 class="prog-h2">Badges <span>earned</span></h2></div>
          <div class="prog-mono prog-ach-count"><b data-count="${bd.n}">0</b> / ${bd.total} unlocked</div>
        </div>
        <div class="prog-badges">${bd.html}</div>
      </section>

      ${testHistory()}

      ${(() => {
      const S = (Progress.terms && Progress.terms()) || {}, G = GLOSSARY || [];
      const mine = G.filter(t => S[t.key]).sort((a, b) => (S[b.key].last || 0) - (S[a.key].last || 0));
      const lessonOf = id => CJ.lessons.find(l => l.id === id) || {};
      return `<section class="prog-gl ${R}" style="--i:8">
        <div class="prog-sec-head">
          <div><div class="prog-kicker">05 — Words you've looked up</div><h2 class="prog-h2">Your glossary</h2></div>
          <div class="prog-mono prog-ach-count"><b>${mine.length}</b> / ${G.length} terms · <a href="#/glossary">Full glossary →</a></div>
        </div>
        ${mine.length ? `<div class="prog-gl-list">${mine.map(t => { const L = lessonOf(t.lesson), U = CJ.unit(L.unit) || {};
        return `<a class="prog-gl-term" style="--tc:${U.color}" href="#/glossary/${termSlug(t.key)}"><b>${esc(t.key[0].toUpperCase() + t.key.slice(1))}</b><span>${t.def.replace(/\$[^$]*\$/g, m => esc(m))}</span><small>${esc(L.title || '')}</small></a>`; }).join('')}</div>`
        : `<p class="prog-gl-empty">Key terms are highlighted the first time they show up in a lesson or film. Tap one to see its definition, and it will be collected here.</p>`}
      </section>`; })()}

      <section class="prog-reset ${R}" style="--i:9">
        <div><div class="prog-kicker">${ic('alert', 13)} Danger zone</div><p>Reset clears all lessons, solved problems, XP, streaks, test scores and badges stored in this browser.</p></div>
        <div class="prog-reset-ctl" data-stage="0">
          <button class="prog-btn ghost" data-act="reset1">Reset progress</button>
          <span class="prog-reset-confirm">
            <span>This can’t be undone. Are you sure?</span>
            <button class="prog-btn danger" data-act="reset2">Yes, erase everything</button>
            <button class="prog-btn ghost" data-act="cancel">Cancel</button>
          </span>
        </div>
      </section>
    </div>`;

  if (!animate) el.querySelectorAll('.prog-unit.rise').forEach(n => n.classList.remove('rise'));
  if (App && App.renderMath) App.renderMath(el);
  animateIn(el, animate);
  wireConstellation(el);
}

function animateIn(el, full) {
  el.classList.toggle('prog-static', !full);
  const setFinal = () => {
    el.querySelectorAll('[data-target]').forEach(c => c.style.strokeDashoffset = c.dataset.target);
    el.querySelectorAll('[data-dash]').forEach(c => c.style.strokeDasharray = c.dataset.dash);
  };
  if (!full) {   // live re-render: jump straight to final state, no flashes
    setFinal();
    el.querySelectorAll('[data-count]').forEach(n => n.textContent = n.dataset.count + (n.dataset.suffix || ''));
    el.classList.add('prog-in');
    return;
  }
  el.classList.remove('prog-in');
  const dur = 1400;
  // rings and bars: start at 0, transition to target next frame
  requestAnimationFrame(() => requestAnimationFrame(() => { setFinal(); el.classList.add('prog-in'); }));
  // count-up numbers
  const nums = [...el.querySelectorAll('[data-count]')];
  const t0 = performance.now() + 250;
  const ease = t => 1 - Math.pow(1 - t, 3);
  function tick(now) {
    const t = Math.max(0, Math.min(1, (now - t0) / dur));
    nums.forEach(n => { const v = +n.dataset.count; n.textContent = Math.round(v * ease(t)) + (n.dataset.suffix || ''); });
    if (t < 1 && el.isConnected) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function wireConstellation(el) {
  const stage = el.querySelector('.prog-con-stage'); if (!stage) return;
  const tip = stage.querySelector('.prog-con-tip');
  const label = { complete: 'Complete', progress: 'In progress', new: 'Not started' };
  stage.addEventListener('mouseover', e => {
    const a = e.target.closest('.prog-star'); if (!a) return;
    const core = a.querySelector('.prog-star-core').getBoundingClientRect(), sr = stage.getBoundingClientRect();
    tip.innerHTML = `<span class="prog-mono">${esc(a.dataset.n)}</span> ${esc(a.dataset.title)}<em>${label[a.dataset.st]} · Difficulty ${esc(a.dataset.d)}/10</em>`;
    tip.style.left = (core.left + core.width / 2 - sr.left) + 'px';
    tip.style.top = (core.top - sr.top) + 'px';
    tip.style.setProperty('--c', a.style.getPropertyValue('--c'));
    tip.hidden = false;
  });
  stage.addEventListener('mouseout', e => { if (e.target.closest('.prog-star') && !e.relatedTarget?.closest?.('.prog-star')) tip.hidden = true; });
}

App.addPage('progress', {
  title: 'Progress',
  render(el) {
    let pending = 0, nextAnimate = false;
    build(el, true);
    const onClick = e => {
      const all = e.target.closest('.prog-th-all'); if (all) { all.closest('.prog-th').classList.add('show-all'); all.remove(); return; }
      const b = e.target.closest('[data-act]'); if (!b) return;
      const ctl = el.querySelector('.prog-reset-ctl');
      if (b.dataset.act === 'reset1') { ctl.dataset.stage = '1'; ctl.querySelector('[data-act=reset2]').focus(); }
      else if (b.dataset.act === 'cancel') ctl.dataset.stage = '0';
      else if (b.dataset.act === 'reset2') {
        nextAnimate = true;
        Progress.reset();
        if (App && App.toast) App.toast('Progress reset. A fresh start.');
      }
    };
    el.addEventListener('click', onClick);
    const off = Progress.on(() => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => { if (el.isConnected) { build(el, nextAnimate); nextAnimate = false; } });
    });
    return () => { off(); cancelAnimationFrame(pending); el.removeEventListener('click', onClick); };
  },
});
