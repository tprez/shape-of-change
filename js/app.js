/* App shell: router + transitions, landing, course map, lessons, problems, unit tests, review, palette. */
import renderMathInElement from 'katex/contrib/auto-render';
import { App } from './app-registry.js';
import { CJ } from './core.js';
import { GLOSSARY, termSlug } from './glossary.js';
import { Icon } from './icons.js';
import { World } from './landing.js';
import { MathParse } from './mathparse.js';
import { PC, Plot2D } from './plot2d.js';
import { Portrait } from './portraits.js';
import { Progress } from './progress.js';
import { reviewPlan } from './review-plan.js';
import { Terms } from './terms.js';
import { VIZ, VU } from './viz-ui.js';
export { App };

const { mk, tex } = VU;
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

CJ.units = [
  { id: 'calc1', n: 1, roman: 'I', title: 'Calculus I', theme: 'Change', color: 'var(--u1)', hex: '#4fe3b8', blurb: 'Limits, derivatives and the integral — the mathematics of how things change, and how change accumulates.' },
  { id: 'calc2', n: 2, roman: 'II', title: 'Calculus II', theme: 'Accumulation & Infinity', color: 'var(--u2)', hex: '#7aa2ff', blurb: 'Integration as a craft, volumes, infinite series and Taylor polynomials — taming the infinite.' },
  { id: 'calc3', n: 3, roman: 'III', title: 'Calculus III', theme: 'Space', color: 'var(--u3)', hex: '#f0b45a', blurb: 'Vectors, surfaces, gradients and fields — calculus in three dimensions, up to Stokes’ theorem.' },
];

/* ---------------- App API ---------------- */
const pages = {};
Object.assign(App, {
  addPage(name, p) { pages[name] = p; },
  /* keep a chip row to one line; whatever doesn't fit goes into a "More" dropdown at its end */
  fitChips(row) {
    if (!row || row.dataset.fit) return; row.dataset.fit = '1'; row.classList.add('chip-row');
    const items = [...row.children];
    const wrap = document.createElement('div'); wrap.className = 'chip-more-wrap'; wrap.hidden = true;
    wrap.innerHTML = `<button class="chip chip-more" type="button" aria-haspopup="true" aria-expanded="false"><span></span>${Icon('down', { size: 13 })}</button><div class="chip-menu" hidden></div>`;
    row.appendChild(wrap);
    const btn = wrap.firstChild, menu = wrap.lastChild;
    const fit = () => {
      if (!row.isConnected) { removeEventListener('resize', onResize); return; }
      items.forEach(c => row.insertBefore(c, wrap)); menu.innerHTML = ''; wrap.hidden = true;
      const top = items.length ? items[0].offsetTop : 0;
      if (!items.some(c => c.offsetTop > top + 2)) return;
      wrap.hidden = false;
      const over = [];
      // pull chips from the end until the row (including the More button) is one line
      for (let k = items.length - 1; k > 0 && (wrap.offsetTop > top + 2 || items.slice(0, k + 1).some(c => c.offsetTop > top + 2)); k--) over.unshift(items[k]), menu.prepend(items[k]);
      btn.firstChild.textContent = `More · ${over.length}`;
    };
    btn.onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; btn.setAttribute('aria-expanded', !menu.hidden); };
    menu.addEventListener('click', () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); });
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
    let t = 0; const onResize = () => { clearTimeout(t); t = setTimeout(fit, 120); };
    addEventListener('resize', onResize);
    requestAnimationFrame(fit); if (document.fonts) document.fonts.ready.then(fit);
  },
  go(h) { if (location.hash === h) route(); else location.hash = h; },
  renderMath(el) {
    if (renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }, { left: '\\(', right: '\\)', display: false }, { left: '\\[', right: '\\]', display: true }], throwOnError: false, ignoredClasses: ['no-math'] });
  },
  toast(html, ms = 3200, icon = 'sparkles') {
    const t = mk('div', 'toast', Icon(icon, { size: 16 }) + '<span>' + html + '</span>'); $('#toasts').appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, ms);
  },
});
if (!App.showPerson) App.showPerson = id => App.go('#/history/' + id);

/* ---------------- Router ---------------- */
const view = $('#view');
let cleanup = null, routeToken = 0;
const wait = ms => new Promise(r => setTimeout(r, ms));
async function route() {
  const token = ++routeToken;
  const parts = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const name = parts[0] || 'home', params = parts.slice(1);
  const page = pages[name] || pages.home;
  const old = view.firstElementChild;
  document.body.classList.toggle('on-home', name === 'home');
  if (World) World.setMode(name === 'home' ? 'home' : 'ambient');
  if (old) {
    old.classList.remove('view-enter'); old.classList.add('view-exit');
    await wait(300);
    if (token !== routeToken) return;
  }
  if (cleanup) { try { cleanup(); } catch (e) { console.error(e); } cleanup = null; }
  view.innerHTML = '';
  window.scrollTo({ top: 0, behavior: 'instant' });
  const el = mk('div', `page page-${name}`);
  view.appendChild(el);
  el.classList.add('view-enter');
  el.addEventListener('animationend', (ev) => { if (ev.target === el) el.classList.remove('view-enter'); }, { once: false });
  try { cleanup = page.render(el, params) || null; } catch (e) { console.error(e); el.innerHTML = `<div class="wrap"><h2>Something went wrong.</h2><p class="muted">${esc(e.message)}</p></div>`; }
  document.title = (page.title ? (typeof page.title === 'function' ? page.title(params) : page.title) + ' · ' : '') + 'The Shape of Change';
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.toggle('on', a.dataset.page === name || (name === 'lesson' && a.dataset.page === 'map') || (name === 'test' && a.dataset.page === 'map') || (name === 'watch' && a.dataset.page === 'map')));
  $('.nav-links').classList.remove('open');
  updateNavRing();
}
addEventListener('hashchange', route);

/* ---------------- Nav ---------------- */
function updateNavRing() {
  const o = Progress.overall(), r = 15, C = 2 * Math.PI * r;
  $('#navRing').innerHTML = `<svg width="38" height="38"><circle cx="19" cy="19" r="${r}" fill="none" stroke="rgba(160,175,230,.16)" stroke-width="2"/><circle cx="19" cy="19" r="${r}" fill="none" stroke="url(#ringg)" stroke-width="2" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - o.pct)}" style="transition:stroke-dashoffset 1s"/><defs><linearGradient id="ringg"><stop offset="0" stop-color="#4fe3b8"/><stop offset="1" stop-color="#4fe3b8"/></linearGradient></defs></svg><span>${Math.round(o.pct * 100)}%</span>`;
}
Progress.on(updateNavRing);
$('#navRing').onclick = () => App.go('#/progress');
$('.nav-burger').onclick = () => $('.nav-links').classList.toggle('open');

/* ---------------- Helpers ---------------- */
const unitOf = l => CJ.unit(l.unit);
const lessonsIn = u => CJ.lessons.filter(l => l.unit === u);
const lessonIndex = l => lessonsIn(l.unit).indexOf(l) + 1;
const statusHtml = s => `<span class="status ${s}"><i></i>${s === 'complete' ? 'Complete' : s === 'progress' ? 'In progress' : 'Not started'}</span>`;
const initials = name => name.replace(/&.*$/, '').split(/\s+/).filter(w => /^[A-Z]/.test(w)).map(w => w[0]).slice(0, 2).join('') || name[0];
const personName = id => (CJ.people[id] && CJ.people[id].name) || id;
const years = p => p ? `${p.born < 0 ? -p.born + ' BC' : p.born}–${p.died < 0 ? -p.died + ' BC' : p.died}` : '';
function countProblems() {
  let n = 0;
  CJ.lessons.forEach(l => { n += l.checkpoints.length; const pr = CJ.practice[l.id]; if (pr) pr.sets.forEach(s => n += s.problems.length); });
  Object.values(CJ.tests).forEach(t => n += t.problems.length);
  return n;
}
function burst(x, y, n = 26) {
  const cols = ['#4fe3b8', '#7ee28f', '#e6e9f5', '#4fe3b8', '#7aa2ff'];
  for (let i = 0; i < n; i++) {
    const b = mk('div', 'burst'); b.style.left = x + 'px'; b.style.top = y + 'px'; b.style.background = cols[i % 5];
    document.body.appendChild(b);
    const a = Math.random() * Math.PI * 2, v = 80 + Math.random() * 160;
    b.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v - 60}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => b.remove();
  }
}
const cardGlow = el => el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px'); });

/* ================= HOME ================= */
App.addPage('home', {
  title: '',
  render(el) {
    const last = Progress.state.last && CJ.lesson(Progress.state.last);
    const nPeople = Object.keys(CJ.people).length || 26;
    el.innerHTML = `<section class="home">
        <div class="home-copy">
          <div class="kicker rise" style="--i:0">00 — An interactive course · Calculus I – III</div>
          <h1 class="display rise" style="--i:1;margin-top:18px">The <em>Shape</em><br>of Change</h1>
          <p class="lede rise" style="--i:2">From the first limit to Stokes’ theorem — see every idea move, solve problems with a guide at your side, and meet the people who invented it all.</p>
          <div class="home-cta rise" style="--i:3">
            <a class="btn primary" href="#/map">${last ? 'Open the course' : 'Begin the journey'} ${Icon('arrow', { size: 18 })}</a>
            ${last ? `<a class="btn" href="#/lesson/${last.id}">Continue: ${esc(last.title)}</a>` : `<a class="btn" href="#/lab">Play in the Lab</a>`}
          </div>
          <div class="home-stats rise" style="--i:4">
            <div><b>${CJ.lessons.length}</b>lessons</div><div><b>${countProblems()}</b>problems</div><div><b>${nPeople}</b>mathematicians</div><div><b>3</b>unit tests</div>
          </div>
        </div>
        <div class="world-caption"></div>
        <div class="world-dots"></div>
        <div class="home-hint">Move the cursor · click for a shockwave · ← → to switch scenes</div>
      </section>`;
    World.attach($('.world-caption', el), $('.world-dots', el));
    const key = e => { if (e.key === 'ArrowRight') World.next(); if (e.key === 'ArrowLeft') World.prev(); };
    addEventListener('keydown', key);
    return () => { removeEventListener('keydown', key); World.attach(null, null); };
  },
});

/* ================= MAP ================= */
App.addPage('map', {
  title: 'Course',
  render(el) {
    const o = Progress.overall();
    const next = CJ.lessons.find(l => Progress.lessonStatus(l.id) !== 'complete');
    let html = `<div class="wrap"><div class="map-head"><div><div class="kicker rise" style="--i:0">Course map · ${CJ.lessons.length} lessons · 3 units</div><h1 class="rise" style="--i:1">Three acts.<br><em>One story.</em></h1></div>
        <div class="rise" style="--i:2;display:flex;gap:10px;align-items:center"><span class="muted" style="font:500 13px var(--font-mono)">${o.complete}/${o.total} lessons complete</span>${next ? `<a class="btn primary" href="#/lesson/${next.id}">${Progress.state.visited[next.id] ? 'Continue' : 'Start'}: ${esc(next.title)} ${Icon('arrow', { size: 18 })}</a>` : ''}</div></div>`;
    let i = 3;
    CJ.units.forEach(u => {
      const st = Progress.unitStats(u.id), t = Progress.state.tests[u.id];
      html += `<section class="unit" style="--uc:${u.color}"><div class="unit-head rise" style="--i:${i++};--pct:${st.pct * 100}%"><div class="unit-num">0${u.n}</div><div><h2>${u.title}</h2><div class="theme">${u.theme}</div></div><div class="unit-pct">${st.complete} / ${st.total} complete</div></div>
          <p class="unit-blurb rise" style="--i:${i++}">${u.blurb}</p><div class="lesson-list">`;
      lessonsIn(u.id).forEach((l, k) => {
        const s = Progress.lessonStatus(l.id), pr = CJ.practice[l.id];
        const np = l.checkpoints.length + (pr ? pr.sets.reduce((a, x) => a + x.problems.length, 0) : 0);
        html += `<a class="lrow rise" style="--i:${Math.min(i++, 30)}" href="#/lesson/${l.id}"><span class="lnum">${u.n}.${String(k + 1).padStart(2, '0')}</span><h3>${esc(l.title)}</h3><span class="st">${statusHtml(s)}</span><span class="tag">${esc(l.tagline || '')}</span><span class="lmeta"><span>${l.minutes || 15} min</span><span>${np} problems</span>${CJ.films[l.id] ? `<span>${(f => f && f.done ? 'film watched' : 'film')(Progress.film(l.id))}</span>` : ''}${CJ.origins[l.id] ? '<span>origin story</span>' : ''}${CJ.lessonTests[l.id] ? `<span>${(lt => lt ? 'test ' + Math.round(lt.best * 100) + '%' : 'lesson test')(Progress.lessonTest(l.id))}</span>` : ''}</span></a>`;
      });
      html += `</div>`;
      if (CJ.tests[u.id]) html += `<a class="test-row rise" style="--i:${i++}" href="#/test/${u.id}">${Icon('cap', { size: 26 })}<div><b>${u.title} — Unit Test</b><div class="muted" style="font-size:14px">${CJ.tests[u.id].problems.length} cumulative problems · ~${CJ.tests[u.id].minutes || 60} min · includes on-paper tasks</div></div><span class="score">${t ? 'BEST ' + Math.round(t.best * 100) + '%' : 'NOT TAKEN'}</span></a>`;
      html += `</section>`;
    });
    html += `</div>`;
    el.innerHTML = html;
  },
});

/* ================= LESSON ================= */
App.addPage('lesson', {
  title: p => (CJ.lesson(p[0]) || {}).title || 'Lesson',
  render(el, params) {
    const L = CJ.lesson(params[0]);
    if (!L) { el.innerHTML = `<div class="wrap"><h2>Lesson not found</h2><a href="#/map">Back to the course</a></div>`; return; }
    const U = unitOf(L);
    Progress.visit(L.id);
    el.style.setProperty('--uc', U.color);
    const layout = mk('div', 'lesson-layout'); el.appendChild(layout);
    const outline = mk('nav', 'outline glass'); layout.appendChild(outline);
    const main = mk('article', 'lesson-main'); layout.appendChild(main);
    const bar = mk('div', 'read-bar'); el.appendChild(bar);

    function drawOutline() {
      outline.innerHTML = CJ.units.map(u => `<h5 style="color:${u.color}">${u.title}</h5>` + lessonsIn(u.id).map(l => `<a href="#/lesson/${l.id}" class="${l.id === L.id ? 'on' : ''}">${statusHtml(Progress.lessonStatus(l.id)).replace(/<\/i>.*<\/span>/, '</i></span>')}${esc(l.title)}</a>`).join('') + (CJ.tests[u.id] ? `<a href="#/test/${u.id}" class="ol-test">${Icon('cap', { size: 14 })}Unit test</a>` : '')).join('');
      const on = $('a.on', outline); if (on) on.scrollIntoView({ block: 'center' });
    }
    drawOutline();
    const unsub = Progress.on(drawOutline);

    const idx = lessonIndex(L), tot = lessonsIn(L.unit).length;
    const heads = L.blocks.filter(b => b.t === 'h');
    const pr = CJ.practice[L.id], origin = CJ.origins[L.id];
    main.innerHTML = `<header class="lesson-hero"><div class="kicker rise" style="--i:0;color:${U.color}">${U.n}.${String(idx).padStart(2, '0')} — ${U.title} · lesson ${idx} of ${tot}</div><h1 class="rise" style="--i:1">${esc(L.title)}</h1><div class="tagline rise" style="--i:2">${esc(L.tagline || '')}</div>
        <div class="meta rise" style="--i:3"><span>${Icon('clock', { size: 14 })}${L.minutes || 15} min</span><span id="lstat">${statusHtml(Progress.lessonStatus(L.id))}</span><span>${Icon('target', { size: 14 })}${L.checkpoints.length} checkpoint problems</span></div>
        <div class="lesson-jump rise" style="--i:4">${origin ? `<button class="chip" data-j="origin">${Icon('scroll', { size: 14 })}Origin story</button>` : ''}${heads.map((h, k) => `<button class="chip" data-j="h${k}">${esc(h.text)}</button>`).join('')}${pr && pr.examples ? `<button class="chip" data-j="examples">${Icon('pen', { size: 14 })}Worked examples</button>` : ''}<button class="chip" data-j="sets">${Icon('target', { size: 14 })}Exercises</button>${CJ.lessonTests[L.id] ? `<button class="chip" data-j="ltest">${Icon('cap', { size: 14 })}Lesson test</button>` : ''}</div></header>`;
    main.querySelectorAll('[data-j]').forEach(b => b.onclick = () => { main.querySelectorAll('.chip-menu').forEach(m => m.hidden = true); const t = $('#j-' + b.dataset.j, main); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    App.fitChips(main.querySelector('.lesson-jump'));

    const body = mk('div', 'prose'); main.appendChild(body);
    const FILM = CJ.films[L.id];
    if (FILM) {
      const fp = Progress.film(L.id), mins = Math.round((App.filmLength ? App.filmLength(FILM) : FILM.scenes.reduce((a, s) => a + (s.dur || 12), 0)) / 60);
      const nq = FILM.scenes.reduce((a, s) => a + (s.questions || []).length, 0);
      body.appendChild(mk('a', 'film-cta', `<span class="fc-play">${Icon('play', { size: 20 })}</span><span><b>${fp && fp.done ? 'Watch the lesson again' : fp ? 'Keep watching the lesson' : 'Watch the lesson'}</b><small>Animated film · ${mins} min · ${FILM.scenes.length} chapters · ${nq} check-ins</small></span>${fp ? `<span class="fc-bar" title="${Math.round(fp.best * 100)}% watched"><i style="width:${fp.best * 100}%"></i></span>` : ''}`));
      body.lastChild.href = `#/watch/${L.id}`;
    }
    if (origin) body.appendChild(renderOrigin(L, origin));
    let hk = 0;
    L.blocks.forEach(b => { const n = renderBlock(b, L); if (n) { if (b.t === 'h') { n.id = 'j-h' + hk++; n.dataset.n = String(hk).padStart(2, '0'); } body.appendChild(n); } });
    if (pr && pr.examples && pr.examples.length) body.appendChild(renderGallery(pr.examples));
    body.appendChild(renderSets(L, pr));
    const foot = mk('div'); body.appendChild(foot);
    function drawFoot() {
      const all = CJ.lessons, i = all.indexOf(L), prev = all[i - 1], next = all[i + 1];
      const lastOfUnit = !next || next.unit !== L.unit;
      const done = Progress.lessonStatus(L.id) === 'complete';
      const LT = CJ.lessonTests[L.id], lt = Progress.lessonTest(L.id);
      const testRow = LT ? `<a class="test-row" id="j-ltest" href="#/test/lesson/${L.id}">${Icon('cap', { size: 26 })}<div><b>${esc(L.title)} — Lesson Test</b><div class="muted" style="font-size:14px">${LT.problems.length} new problems · ~${LT.minutes || 25} min · ${done ? 'you\'re ready' : 'best taken after the checkpoints'}</div></div><span class="score">${lt ? 'BEST ' + Math.round(lt.best * 100) + '%' : 'NOT TAKEN'}</span></a>` : '';
      foot.innerHTML = testRow + (done ? `<div class="complete-banner">${Icon('check', { size: 28 })}<div><b>Lesson complete.</b><div class="muted">Every checkpoint solved. Try the Challenge set or keep moving.</div></div></div>` : '') +
        `<div class="lesson-foot">${prev ? `<a href="#/lesson/${prev.id}"><small>Previous</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${lastOfUnit && CJ.tests[L.unit] ? `<a class="next" href="#/test/${L.unit}"><small>Next</small><b>${U.title} Unit Test</b></a>` : next ? `<a class="next" href="#/lesson/${next.id}"><small>Next</small><b>${esc(next.title)}</b></a>` : ''}</div>`;
      const ls = $('#lstat', main); if (ls) ls.innerHTML = statusHtml(Progress.lessonStatus(L.id));
    }
    drawFoot();
    const unsub2 = Progress.on(drawFoot);
    App.renderMath(main);
    if (Terms) Terms.highlight(main, { lesson: L.id });
    mountVizLazily(main);
    if (params[1]) setTimeout(() => { const t = $('#j-' + params[1], main); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); t.classList.add('flash'); setTimeout(() => t.classList.remove('flash'), 2400); } }, 350);
    const onScroll = () => { const h = document.documentElement; bar.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%'; };
    addEventListener('scroll', onScroll, { passive: true });
    return () => { unsub(); unsub2(); removeEventListener('scroll', onScroll); };
  },
});

function renderBlock(b, L) {
  switch (b.t) {
    case 'p': return mk('p', '', b.html);
    case 'h': return mk('h2', 'sec', esc(b.text));
    case 'list': { const u = mk('ul'); (b.items || []).forEach(i => u.appendChild(mk('li', '', i))); return u; }
    case 'formula': {
      const d = mk('div', 'formula' + (b.key ? ' key' : ''));
      d.innerHTML = (b.label ? `<div class="flabel">${esc(b.label)}</div>` : '') + tex(b.tex, true);
      return d;
    }
    case 'callout': {
      const icon = Icon({ insight: 'spark', tip: 'tip', warn: 'alert' }[b.kind] || 'spark', { size: 14 });
      return mk('div', 'callout ' + (b.kind || 'insight'), `<div class="ct">${icon} ${esc(b.title || b.kind || '')}</div><div>${b.html}</div>`);
    }
    case 'history': {
      const p = CJ.people[b.person];
      const d = mk('div', 'history-note', `<div class="avatar${p && Portrait ? ' has-portrait' : ''}" title="Open profile">${p ? (Portrait ? Portrait(b.person) : initials(p.name)) : '?'}</div><div><span class="hn-name">${esc(p ? p.name : b.person)}</span><span class="hn-years">${years(p)}</span><p>${b.html}</p></div>`);
      d.querySelectorAll('.avatar,.hn-name').forEach(x => x.onclick = () => App.showPerson(b.person));
      return d;
    }
    case 'example': return renderExample(b, 'Example');
    case 'viz': {
      const w = mk('div', 'viz-wrap');
      const host = mk('div', 'viz-host'); host.dataset.viz = b.id;
      host.innerHTML = `<div class="viz"><div class="viz-placeholder">loading visualization…</div></div>`;
      w.appendChild(host);
      if (b.caption) w.appendChild(mk('div', 'viz-caption', '<span>' + b.caption + '</span>'));
      return w;
    }
  }
  return null;
}
function mountVizLazily(root) {
  const hosts = root.querySelectorAll('[data-viz]');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const id = e.target.dataset.viz, fn = VIZ[id];
    e.target.innerHTML = '';
    if (fn) { try { fn(e.target); App.renderMath(e.target); } catch (err) { console.error(err); e.target.innerHTML = `<div class="viz"><div class="viz-placeholder">visualization error: ${esc(err.message)}</div></div>`; } }
    else e.target.innerHTML = `<div class="viz"><div class="viz-placeholder">(${esc(id)})</div></div>`;
  }), { rootMargin: '400px 0px' });
  hosts.forEach(h => io.observe(h));
}

/* worked example with step-by-step reveal */
function renderExample(b, kicker) {
  const d = mk('div', 'example');
  const steps = b.steps || [];
  d.innerHTML = `<div class="ex-head"><span class="kicker">${esc(kicker)}</span><b>${b.title ? b.title : ''}</b></div><div class="ex-body"><div class="ex-problem">${b.problem || ''}</div>
      <div class="ex-steps">${steps.map(s => `<div class="ex-step"><div class="ex-step-body">${s}</div></div>`).join('')}</div>
      ${b.answer ? `<div class="ex-answer"><span class="lbl">ANSWER</span> ${b.answer}</div>` : ''}
      <div class="ex-ctl"><button class="ctl-btn primary">Next step</button><button class="ctl-btn ghost">Show all</button></div></div>`;
  let k = 0;
  const st = d.querySelectorAll('.ex-step'), ans = $('.ex-answer', d), [nb, ab] = d.querySelectorAll('.ex-ctl button');
  const upd = () => { st.forEach((s, i) => s.classList.toggle('shown', i < k)); if (ans) ans.classList.toggle('shown', k > steps.length - 1 && k >= steps.length); if (k >= steps.length) { nb.textContent = 'Replay'; if (ans) ans.classList.add('shown'); } else nb.textContent = k ? 'Next step' : 'Start solving'; };
  nb.onclick = () => { if (k >= steps.length) { k = 0; if (ans) ans.classList.remove('shown'); } else k++; upd(); };
  ab.onclick = () => { k = steps.length; upd(); };
  upd();
  return d;
}
function renderGallery(examples) {
  const w = mk('section'); w.id = 'j-examples';
  w.innerHTML = `<h2 class="sec" data-n="EX">Worked examples</h2><p>Each tab is a different variation of this lesson’s ideas. Step through them one line at a time — try to predict the next step before you reveal it.</p><div class="ex-tabs"></div><div class="ex-slot"></div>`;
  const tabs = $('.ex-tabs', w), slot = $('.ex-slot', w);
  const show = i => { tabs.querySelectorAll('.chip').forEach((c, j) => c.classList.toggle('on', i === j)); slot.innerHTML = ''; const e = examples[i]; slot.appendChild(renderExample(e, `Variation ${i + 1} · ${e.variation || ''}`)); App.renderMath(slot); };
  examples.forEach((e, i) => { const c = mk('button', 'chip', esc(e.variation || 'Example ' + (i + 1))); c.onclick = () => show(i); tabs.appendChild(c); });
  show(0);
  return w;
}

/* origin story */
function renderOrigin(L, O) {
  const w = mk('section', 'origin'); w.id = 'j-origin';
  const ch = O.chapters || [];
  w.innerHTML = `<div class="origin-teaser"><div class="ot-icon">${Icon('scroll', { size: 30, stroke: 1.2 })}</div><div><div class="kicker" style="color:var(--amber)">Origin story · ${esc(O.era || '')}</div><h3>${O.title}</h3><div class="ot-q">${O.question || ''}</div></div><div class="ot-open">OPEN ${Icon('down', { size: 14 })}</div></div><div class="origin-body"></div>`;
  const bodyEl = $('.origin-body', w);
  let built = false, cur = 0;
  $('.origin-teaser', w).onclick = () => {
    w.classList.toggle('open');
    $('.ot-open', w).innerHTML = w.classList.contains('open') ? 'CLOSE' : 'OPEN ' + Icon('down', { size: 14 });
    if (!built) { built = true; build(); }
  };
  function build() {
    bodyEl.innerHTML = `<div class="origin-rail">${ch.map((c, i) => `<button class="orail-node" data-i="${i}"><div class="dot"></div><div class="yr">${esc(c.year || '')}</div><div class="nm">${esc(c.person ? personName(c.person) : (c.title || ''))}</div></button>`).join('')}</div><div class="ochap-slot"></div>
        ${O.compare ? `<div class="ocompare"><div class="kicker" style="color:var(--lime)">Why this method?</div><h4>${O.compare.title || ''}</h4><div class="ocompare-grid">${(O.compare.methods || []).map(m => `<div class="ometh"><div class="mn">${m.name}</div><div class="me">${esc(m.era || '')}</div><ul>${(m.pros || []).map(p => `<li class="pro">${p}</li>`).join('')}${(m.cons || []).map(p => `<li class="con">${p}</li>`).join('')}</ul></div>`).join('')}</div>${O.compare.verdict ? `<div class="overdict"><b>Verdict</b><div>${O.compare.verdict}</div></div>` : ''}</div>` : ''}
        ${O.quiz ? `<div class="oquiz"></div>` : ''}`;
    bodyEl.querySelectorAll('.orail-node').forEach(n => n.onclick = () => show(+n.dataset.i));
    bodyEl.querySelectorAll('.ometh').forEach(m => m.onclick = () => m.classList.toggle('on'));
    if (O.quiz) {
      const q = O.quiz;
      // shuffle choices so the correct one isn't always in the same slot
      const order = q.choices.map((_, i) => i).sort(() => Math.random() - 0.5);
      const p = Problem({ q: q.q, type: 'mc', choices: order.map(i => q.choices[i]), answer: order.indexOf(q.answer), explain: q.explain, steps: [] }, { label: 'History check', noHelp: true, onResult: ok => { const xp = Progress.quiz(L.id, ok); if (xp) App.toast(`History check +${xp} XP`, 3200, 'scroll'); } });
      if (Progress.state.quizzes[L.id] === true) p.el.classList.add('solved');
      $('.oquiz', bodyEl).appendChild(p.el);
    }
    show(0);
    App.renderMath(bodyEl);
  }
  function show(i) {
    cur = i; const c = ch[i]; if (!c) return;
    bodyEl.querySelectorAll('.orail-node').forEach((n, j) => { n.classList.toggle('on', j === i); if (j < i) n.classList.add('seen'); });
    const p = c.person && CJ.people[c.person];
    const slot = $('.ochap-slot', bodyEl);
    slot.innerHTML = `<div class="ochap"><div>${p ? `<div class="avatar${Portrait ? ' has-portrait' : ''}">${Portrait ? Portrait(c.person) : initials(p.name)}</div>` : `<div class="avatar" style="cursor:default">${Icon('timeline', { size: 20 })}</div>`}</div><div><div class="kicker">Chapter ${i + 1} of ${ch.length} · ${esc(c.year || '')}</div><h4>${c.title || ''}</h4>${p ? `<div class="who">${esc(p.name)} · ${years(p)}</div>` : ''}<div>${c.html || ''}</div>${c.limitation ? `<div class="lim"><b>Where it fell short</b>${c.limitation}</div>` : ''}</div></div>
        <div class="ochap-nav"><button class="ctl-btn ghost" ${i ? '' : 'disabled'}>Earlier</button><button class="ctl-btn primary">${i < ch.length - 1 ? 'Later' : 'Why the modern method won'}</button></div>`;
    if (p) slot.querySelectorAll('.avatar,.who').forEach(x => x.onclick = () => App.showPerson(c.person));
    const [pb, nb] = slot.querySelectorAll('.ochap-nav button');
    pb.onclick = () => show(cur - 1);
    nb.onclick = () => { if (cur < ch.length - 1) show(cur + 1); else { Progress.originRead(L.id); const t = $('.ocompare', bodyEl); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'center' }); } };
    if (i === ch.length - 1) Progress.originRead(L.id);
    App.renderMath(slot);
  }
  return w;
}

/* exercise sets */
function renderSets(L, pr) {
  const w = mk('section', 'sets'); w.id = 'j-sets';
  const sets = [{ name: 'Checkpoint', blurb: 'Required to complete the lesson', problems: L.checkpoints }].concat(pr && pr.sets ? pr.sets : []);
  w.innerHTML = `<h2 class="sec" data-n="EX">Exercises</h2><p>Solve the <b>Checkpoint</b> set to complete this lesson. Stuck? Hit <span class="hl">Help me solve this</span> for a guided, step-by-step walkthrough.</p><div class="set-tabs"></div><div class="set-body"></div>`;
  const tabs = $('.set-tabs', w), body = $('.set-body', w);
  let cur = 0;
  function drawTabs() {
    tabs.innerHTML = sets.map((s, i) => { const st = Progress.setStats(L.id, s.name, s.problems.length); return `<button class="set-tab ${i === cur ? 'on' : ''}" data-i="${i}"><span class="sn">${esc(s.name)}</span><span class="sb">${esc(s.blurb || '')}</span><span class="sc">${st.done}/${st.total}</span><span class="sp"><i style="width:${st.total ? st.done / st.total * 100 : 0}%"></i></span></button>`; }).join('');
    tabs.querySelectorAll('.set-tab').forEach(t => t.onclick = () => { cur = +t.dataset.i; drawTabs(); drawSet(); });
  }
  function drawSet() {
    const s = sets[cur]; body.innerHTML = '';
    s.problems.forEach((p, i) => {
      const key = Progress.key(L.id, s.name, i);
      const P = Problem(p, { key, num: i + 1, onResult: () => drawTabs() });
      body.appendChild(P.el);
    });
    App.renderMath(body);
  }
  drawTabs(); drawSet();
  return w;
}

/* ================= PROBLEM COMPONENT ================= */
function cleanInput(s) { s = String(s).trim(); if (/^[a-zA-Z'′()]*\s*=/.test(s) && s.indexOf('=') < 12) s = s.slice(s.indexOf('=') + 1); return s; }
function fmtAnswer(p) {
  if (p.type === 'mc') return p.choices[p.answer];
  if (p.type === 'self') return '';
  try { const v = MathParse.evaluate(p.answer); if (p.type === 'num') return `<code>${esc(p.answer)}</code>${/[a-z/^]/i.test(p.answer) ? ` ≈ ${(+v.toPrecision(6))}` : ''}`; } catch (e) { }
  return `<code>${esc(p.answer)}</code>`;
}
function Problem(p, o = {}) {
  const el = mk('div', 'problem');
  const typeName = { num: 'Numeric answer', expr: 'Expression', mc: 'Multiple choice', self: 'On paper · self-check' }[p.type] || '';
  el.innerHTML = `<div class="p-head"><div class="p-num">${o.num || '?'}</div><div class="p-type">${o.label || typeName}</div>${o.lessonTag ? `<div class="p-lesson">${esc(o.lessonTag)}</div>` : ''}</div><div class="p-q">${p.q}</div><div class="p-area"></div><div class="p-actions"></div><div class="p-extra"></div>`;
  const area = $('.p-area', el), act = $('.p-actions', el), extra = $('.p-extra', el);
  let usedHelp = false, sel = null, input = null, locked = false, selfMark = null;
  const prev = o.key ? Progress.result(o.key) : null;
  if (prev) el.classList.add(prev === 'ok' ? 'solved' : 'assist');

  if (p.type === 'num' || p.type === 'expr') {
    area.innerHTML = `<div class="p-input"><input type="text" spellcheck="false" autocomplete="off" placeholder="${p.type === 'expr' ? 'e.g. 3x^2 + sin(x)' : 'e.g. 4, 1/6, pi/4, sqrt(2)'}"><div class="p-preview"></div></div>`;
    input = $('input', area);
    const pv = $('.p-preview', area);
    input.addEventListener('input', () => {
      const s = cleanInput(input.value); if (!s) { pv.innerHTML = ''; return; }
      try {
        if (p.type === 'num') { const v = MathParse.evaluate(s); pv.innerHTML = isFinite(v) ? `= ${+v.toPrecision(8)}` : '<span class="err">not a finite number</span>'; }
        else { MathParse.compile(s, p.vars || ['x']); pv.innerHTML = '<span class="good">readable expression</span>'; }
      } catch (e) { pv.innerHTML = `<span class="err">${esc(e.message)}</span>`; }
    });
    input.addEventListener('keydown', e => { if (e.key === 'Enter' && !o.test) check(); });
  } else if (p.type === 'mc') {
    area.innerHTML = `<div class="p-choices">${(p.choices || []).map((c, i) => `<button class="p-choice" data-i="${i}"><span class="lt">${'ABCDEF'[i]}</span><span>${c}</span></button>`).join('')}</div>`;
    area.querySelectorAll('.p-choice').forEach(b => b.onclick = () => { if (locked) return; sel = +b.dataset.i; area.querySelectorAll('.p-choice').forEach(x => x.classList.toggle('sel', x === b)); if (!o.test) check(); });
  }

  function grade() {
    if (p.type === 'mc') return sel === null ? null : sel === p.answer;
    if (p.type === 'self') return selfMark;
    const s = cleanInput(input.value); if (!s) return null;
    try {
      if (p.type === 'num') { const v = MathParse.evaluate(s), a = MathParse.evaluate(p.answer); return isFinite(v) && Math.abs(v - a) <= 1e-6 + 1.2e-3 * Math.abs(a); }
      const vars = p.vars || ['x'];
      // antiderivative problems: allow a trailing "+ C" and any constant offset
      const anti = p.antideriv || /C\s*=\s*0/.test(p.q || '');
      let src = s;
      if (anti && !vars.includes('C')) src = src.replace(/\+\s*C\s*$/, '').trim() || src;
      const r = MathParse.equivalent(src, p.answer, vars, p.domain, { upToConstant: anti }); return r.ok;
    } catch (e) { return false; }
  }
  const fb = mk('span', 'p-feedback');
  function check() {
    const g = grade();
    if (g === null) { fb.className = 'p-feedback'; fb.textContent = 'Enter an answer first.'; return; }
    if (g) succeed();
    else {
      fb.className = 'p-feedback bad'; fb.textContent = p.type === 'mc' ? 'Not quite — think it through, or get help.' : 'Not quite. Check your work, or get a hint.';
      el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
      if (p.type === 'mc') area.querySelectorAll('.p-choice').forEach(x => x.classList.toggle('wrong', +x.dataset.i === sel));
      if (o.key) Progress.attempt(o.key);
      if (o.onResult && o.noHelp) { o.onResult(false); }
    }
  }
  function succeed() {
    fb.className = 'p-feedback good'; fb.innerHTML = Icon('check', { size: 16 }) + (usedHelp ? 'Correct (with help)' : ['Correct.', 'Nailed it.', 'Exactly right.', 'Beautiful.'][Math.floor(Math.random() * 4)]);
    el.classList.remove('shake', 'assist'); el.classList.add(usedHelp ? 'assist' : 'solved');
    if (p.type === 'mc') area.querySelectorAll('.p-choice').forEach(x => { x.classList.remove('wrong'); x.classList.toggle('right', +x.dataset.i === p.answer); });
    if (o.key) {
      const xp = Progress.record(o.key, usedHelp ? 'assist' : 'ok');
      if (xp) { const pop = mk('div', 'xp-pop', `+${xp} XP`); el.appendChild(pop); setTimeout(() => pop.remove(), 1500); }
    }
    if (!usedHelp) { const r = el.getBoundingClientRect(); burst(r.left + 40, r.top + 20); }
    if (p.explain && !$('.p-explain', el)) { const ex = mk('div', 'p-explain', Icon('spark', { size: 16 }) + '<div>' + p.explain + '</div>'); extra.appendChild(ex); App.renderMath(ex); }
    if (o.onResult) o.onResult(true);
  }

  function openSolver() {
    if ($('.solver', el)) { $('.solver', el).scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return; }
    const steps = p.steps || [];
    const sv = mk('div', 'solver');
    sv.innerHTML = `<div class="solver-head">${Icon('compass', { size: 16 })}Guided solution<span class="sp">${steps.map(() => '<i></i>').join('')}</span></div><div class="solver-steps"></div><div class="solver-foot"><button class="ctl-btn primary">Show first step</button><button class="ctl-btn ghost">Show everything</button></div>`;
    extra.prepend(sv);
    const list = $('.solver-steps', sv), [nb, allb] = sv.querySelectorAll('.solver-foot button');
    let k = 0;
    const add = () => {
      if (k < steps.length) {
        const s = steps[k]; const d = mk('div', 'solver-step', `<div class="stn">${String(k + 1).padStart(2, '0')}</div><div><div class="stt">${esc(s.title || '')}</div><div>${s.html || s}</div></div>`);
        list.appendChild(d); App.renderMath(d); k++; usedHelp = true;
        sv.querySelectorAll('.sp i').forEach((x, i) => x.classList.toggle('on', i < k));
        nb.textContent = k < steps.length ? 'Next step' : (p.type === 'self' ? 'Done' : 'Show the answer');
      } else if (k === steps.length) {
        k++;
        if (p.type !== 'self') { const d = mk('div', 'solver-step', `<div class="stn">ANS</div><div><div class="stt">Final answer</div><div>${fmtAnswer(p)}</div></div>`); list.appendChild(d); App.renderMath(d); }
        nb.style.display = 'none'; allb.style.display = 'none';
      }
    };
    nb.onclick = add; allb.onclick = () => { while (k <= steps.length) add(); };
    if (!steps.length) add();
  }

  // actions
  if (p.type === 'self') {
    const rv = mk('button', 'ctl-btn primary', o.test ? 'Reveal answer (after submitting)' : 'I’ve done it — reveal the answer');
    rv.onclick = reveal; act.appendChild(rv);
    if (o.test) rv.disabled = true;
  } else if (!o.test && p.type !== 'mc') { const cb = mk('button', 'ctl-btn primary', 'Check'); cb.onclick = check; act.appendChild(cb); }
  if (!o.noHelp && (p.steps || []).length) { const hb = mk('button', 'ctl-btn help-btn', Icon('compass', { size: 16 }) + 'Help me solve this'); hb.onclick = openSolver; act.appendChild(hb); if (o.test) hb.style.display = 'none'; }
  act.appendChild(fb);
  if (prev) { fb.className = 'p-feedback good'; fb.innerHTML = Icon('check', { size: 16 }) + (prev === 'ok' ? 'Solved' : 'Solved with help'); }

  function reveal() {
    if ($('.p-reveal', el)) return;
    const r = mk('div', 'p-reveal', `<div class="kicker" style="color:var(--cyan)">Answer</div><div>${p.reveal || ''}</div>`);
    if (p.plot && p.plot.fns) {
      const box = mk('div', 'p-plot'); const cv = mk('canvas'); box.appendChild(cv); r.appendChild(box);
      requestAnimationFrame(() => {
        const v = p.plot.view || [-5, 5, -5, 5];
        const g = new Plot2D(cv, { xmin: v[0], xmax: v[1], ymin: v[2], ymax: v[3] });
        const cols = [PC.cyan, PC.pink, PC.amber, PC.lime];
        const fs = p.plot.fns.map(s => { try { return MathParse.compile(s, ['x']); } catch (e) { return null; } });
        g.onDraw = g => { g.clear(); g.grid(); fs.forEach((f, i) => f && g.fn(f, cols[i % 4])); (p.plot.points || []).forEach(pt => { g.dot(pt[0], pt[1], PC.white, 5); if (pt[2]) g.text(String(pt[2]), pt[0], pt[1], PC.white, { dx: 8, dy: -8, font: '600 12px IBM Plex Sans' }); }); };
        g.draw();
      });
    }
    const marks = mk('div', 'p-actions', `<span class="muted" style="font-size:14px">How did you do?</span>`);
    const ok = mk('button', 'ctl-btn good', Icon('check', { size: 15 }) + 'I got it'), no = mk('button', 'ctl-btn', Icon('cross', { size: 15 }) + 'Not quite');
    ok.onclick = () => { selfMark = true; ok.classList.add('primary'); no.classList.remove('primary'); if (!o.test) succeed(); if (o.onSelf) o.onSelf(true); };
    no.onclick = () => { selfMark = false; no.classList.add('primary'); ok.classList.remove('primary'); fb.className = 'p-feedback'; fb.textContent = 'No problem — walk through the guided solution.'; if (o.key && !o.test) Progress.attempt(o.key); if (o.onSelf) o.onSelf(false); };
    marks.append(ok, no);
    r.appendChild(marks);
    extra.appendChild(r);
    App.renderMath(r);
  }

  return {
    el, grade,
    lock() { locked = true; if (input) input.disabled = true; },
    showResult(g) {
      if (p.type === 'self') { const b = $('.ctl-btn.primary', act); if (b) { b.disabled = false; b.textContent = 'Reveal answer & self-grade'; } return; }
      el.classList.add(g ? 'solved' : 'wrongx');
      if (p.type === 'mc') area.querySelectorAll('.p-choice').forEach(x => { x.classList.toggle('right', +x.dataset.i === p.answer); x.classList.toggle('wrong', +x.dataset.i === sel && !g); });
      fb.className = 'p-feedback ' + (g ? 'good' : 'bad'); fb.innerHTML = g ? Icon('check', { size: 16 }) + 'Correct' : `${Icon('cross', { size: 16 })} Answer: ${fmtAnswer(p)}`;
      App.renderMath(fb);
      const hb = $('.help-btn', act); if (hb) { hb.style.display = ''; hb.innerHTML = Icon('compass', { size: 16 }) + 'See the full solution'; }
    },
  };
}
App.Problem = Problem;

/* ================= UNIT TEST ================= */
App.addPage('test', {
  title: p => p[0] === 'lesson' ? ((CJ.lesson(p[1]) || {}).title + ' · Lesson Test') : (CJ.unit(p[0]) || {}).title + ' Unit Test',
  render(el, params) {
    // two kinds: unit tests (#/test/calc1) and lesson tests (#/test/lesson/limits)
    const isLesson = params[0] === 'lesson';
    const L = isLesson ? CJ.lesson(params[1]) : null;
    const U = isLesson ? (L && CJ.unit(L.unit)) : CJ.unit(params[0]);
    const key = isLesson ? 'lesson:' + (L && L.id) : U && U.id;
    // variants: #/test/<unit>/<v> or #/test/lesson/<id>/<v>; with none given, serve the one taken least (not the one taken last)
    const VARS = CJ.variantsOf(key), vParam = (isLesson ? params[2] : params[1]) || '';
    const hist = ((Progress.state.tests[key] || {}).history || []);
    const lastV = hist.length ? hist[hist.length - 1].variant || 'A' : null;
    const countV = v => hist.filter(h => (h.variant || 'A') === v).length;
    let T = VARS.find(t => t.variant === vParam.toUpperCase())
      || VARS.slice().sort((a, b) => countV(a.variant) - countV(b.variant) || (a.variant === lastV) - (b.variant === lastV))[0]
      || (isLesson ? (L && CJ.lessonTests[L.id]) : CJ.tests[params[0]]);
    const baseHref = isLesson ? `#/test/lesson/${L && L.id}` : `#/test/${U && U.id}`;
    if (!U || !T) { el.innerHTML = `<div class="wrap"><h2>Test not found</h2><p class="muted">${isLesson ? 'This lesson\'s test isn\'t available yet.' : ''}</p><a href="#/map">Back to the course</a></div>`; return; }
    el.style.setProperty('--uc', U.color);
    const prevT = Progress.state.tests[key];
    const groupOf = p => isLesson ? (p.topic || 'General') : p.lesson;
    const groupName = k => isLesson ? k : (CJ.lesson(k) || { title: k }).title;
    const groupHref = k => isLesson ? `#/lesson/${L.id}` : `#/lesson/${k}`;
    const nextLessonBtn = () => { const i = CJ.lessons.indexOf(L), n = CJ.lessons[i + 1]; return n ? `<a class="btn" href="#/lesson/${n.id}">Next: ${esc(n.title)} ${Icon('arrow', { size: 16 })}</a>` : ''; };
    const w = mk('div', 'wrap'); w.style.maxWidth = '900px'; el.appendChild(w);
    const byLesson = {}; T.problems.forEach(p => { const g = groupOf(p); byLesson[g] = (byLesson[g] || 0) + 1; });
    const lessonNo = isLesson ? CJ.lessons.filter(x => x.unit === U.id).indexOf(L) + 1 : 0;
    w.innerHTML = `<div class="test-hero"><div class="kicker rise" style="--i:0;color:${U.color}">${isLesson ? `${U.title} · Lesson ${lessonNo} · ${esc(L.title)}` : `${U.title} · ${U.theme}`}</div><h1 class="rise" style="--i:1">${esc(T.title || (isLesson ? L.title + ' — Lesson Test' : U.title + ' Unit Test'))}</h1><div class="prose rise" style="--i:2"><p>${T.intro || ''}</p></div>
        <div class="rise chip-row test-topics" style="--i:3;margin-top:8px">${Object.keys(byLesson).map(id => `<span class="chip" style="cursor:default">${esc(groupName(id))} · ${byLesson[id]}</span>`).join('')}${T.minutes ? `<span class="chip" style="cursor:default">${Icon('clock', { size: 13 })} ~${T.minutes} min</span>` : ''}</div>
        <div class="callout tip rise" style="--i:4"><div class="ct">${Icon('tip', { size: 14 })} How it works</div><div>Answer everything, then submit. Problems marked <b>On paper</b> ask you to sketch or explain on paper — after submitting, reveal the answer key and grade yourself honestly. Guided solutions unlock after you submit. ${prevT ? `Your best so far: <b>${Math.round(prevT.best * 100)}%</b>.` : ''}</div></div>
        ${VARS.length > 1 ? `<div class="test-variants rise" style="--i:5"><span class="tv-label">Version</span><div class="fc-seg">${VARS.map(t => `<a href="${baseHref}/${t.variant.toLowerCase()}" class="${t === T ? 'on' : ''}">${t.variant}${countV(t.variant) ? `<small>${countV(t.variant)}×</small>` : ''}</a>`).join('')}</div><span class="tv-note">${lastV ? `Last time you took version ${lastV}.` : ''} Same topics and difficulty, different problems.</span></div>` : ''}
        <button class="btn primary rise" style="--i:6" id="tstart">Start the test ${Icon('arrow', { size: 18 })}</button></div><div id="tbody"></div>`;
    App.fitChips(w.querySelector('.test-topics'));
    let timer = null;
    $('#tstart', w).onclick = () => {
      $('#tstart', w).remove();
      const body = $('#tbody', w);
      const bar = mk('div', 'test-bar', `<span class="tb-time">${Icon('clock', { size: 16 })}<span class="tt">00:00</span></span><span class="tb-count"></span><button class="ctl-btn primary">Submit test</button>`);
      body.appendChild(bar);
      const t0 = Date.now();
      timer = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $('.tt', bar).textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 1000);
      const items = T.problems.map((p, i) => {
        const P = Problem(p, { num: i + 1, test: true, lessonTag: isLesson ? p.topic : (CJ.lesson(p.lesson) || {}).title });
        body.appendChild(P.el); return P;
      });
      App.renderMath(body);
      const cnt = () => { const n = items.filter((P, i) => T.problems[i].type === 'self' || P.grade() !== null).length; $('.tb-count', bar).textContent = `${n}/${items.length} answered`; };
      body.addEventListener('input', cnt); body.addEventListener('click', cnt); cnt();
      $('.ctl-btn', bar).onclick = () => submit(items, bar, t0);
    };
    function submit(items, bar, t0) {
      clearInterval(timer);
      const results = items.map((P, i) => T.problems[i].type === 'self' ? null : !!P.grade());
      items.forEach((P, i) => { P.lock(); P.showResult(results[i]); });
      const selfIdx = T.problems.map((p, i) => p.type === 'self' ? i : -1).filter(i => i >= 0);
      const selfMarks = {};
      const res = mk('div', 'test-result glass');
      bar.replaceWith(res);
      let saved = false;
      const draw = () => {
        const auto = results.filter(Boolean).length, selfOk = Object.values(selfMarks).filter(Boolean).length;
        const score = auto + selfOk, total = items.length, pending = selfIdx.length - Object.keys(selfMarks).length;
        const per = {}; T.problems.forEach((p, i) => { const k = groupOf(p); per[k] = per[k] || [0, 0]; per[k][1]++; if (results[i] || selfMarks[i]) per[k][0]++; });
        const missed = T.problems.map((p, i) => ({ p, i })).filter(({ p, i }) => p.type === 'self' ? selfMarks[i] === false : !results[i]);
        res.innerHTML = `<div class="kicker">Your result · ${Math.round((Date.now() - t0) / 60000)} min</div><div class="big" style="color:${U.color}">${Math.round(score / total * 100)}%</div><div class="muted">${score} of ${total} correct${pending ? ` · <b style="color:var(--amber)">${pending} on-paper problem${pending > 1 ? 's' : ''} still to self-grade</b> (scroll down, reveal, and mark)` : ''}</div>
            <div class="tr-breakdown">${Object.entries(per).map(([k, v]) => `<div><a href="${groupHref(k)}">${esc(groupName(k))}</a><b style="color:${v[0] === v[1] ? 'var(--lime)' : v[0] ? 'var(--amber)' : 'var(--red)'}">${v[0]}/${v[1]}</b></div>`).join('')}</div>
            ${pending ? '' : reviewPlan(missed, p => isLesson ? L.id : p.lesson, { retake: true })}
            <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">${isLesson ? `<a class="btn" href="#/lesson/${L.id}">Back to the lesson</a>${nextLessonBtn()}` : `<a class="btn" href="#/map">Back to the course</a>`}<button class="btn primary" id="retake">${VARS.length > 1 ? `Try version ${(VARS.find(t => t !== T) || T).variant}` : 'Retake test'}</button></div>`;
        $('#retake', res).onclick = () => { const other = VARS.find(t => t !== T); if (other) location.hash = `${baseHref}/${other.variant.toLowerCase()}`; else route(); };
        res.querySelectorAll('.rp-qn').forEach(b => b.onclick = () => { const it = items[+b.dataset.q]; if (it) { it.el.scrollIntoView({ behavior: 'smooth', block: 'center' }); it.el.classList.add('flash'); setTimeout(() => it.el.classList.remove('flash'), 2000); } });
        if (!pending && !saved) { saved = true; Progress.testResult(key, score, total, per, { variant: T.variant || 'A', mins: Math.max(1, Math.round((Date.now() - t0) / 60000)), missed: missed.map(({ p, i }) => ({ i, lesson: isLesson ? L.id : p.lesson, topic: p.topic || null })) }); App.toast(`Test saved: ${Math.round(score / total * 100)}%`, 3200, 'cap'); }
      };
      selfIdx.forEach(i => { const P = items[i]; P.el.addEventListener('click', e => { const b = e.target.closest('.ctl-btn'); if (!b) return; if (b.textContent.includes('got it')) { selfMarks[i] = true; draw(); } if (b.textContent.includes('Not quite')) { selfMarks[i] = false; draw(); } }); });
      draw();
      res.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return () => clearInterval(timer);
  },
});

/* ================= REVIEW ================= */
App.addPage('review', {
  title: 'Review',
  render(el) {
    const w = mk('div', 'wrap review-card'); el.appendChild(w);
    let unit = 'all', mode = 'mixed', seen = 0, right = 0;
    w.innerHTML = `<div class="kicker rise" style="--i:0">Spaced review</div><h1 class="rise" style="--i:1;font-size:clamp(36px,5vw,56px);font-weight:500;margin:8px 0">Mixed practice</h1>
        <p class="muted rise" style="--i:2">Random problems from lessons you’ve opened — the best way to make it stick is to mix it up. Unsolved and help-assisted problems come up more often.</p>
        <div class="review-filters rise" style="--i:3"></div><div class="review-stats"></div><div class="review-slot"></div>`;
    const f = $('.review-filters', w);
    const opts = [['all', 'Everything'], ...CJ.units.map(u => [u.id, u.title])];
    f.innerHTML = opts.map(([k, n]) => `<button class="chip ${k === unit ? 'on' : ''}" data-u="${k}">${n}</button>`).join('') + `<button class="chip" data-m="weak">Weak spots only</button>`;
    f.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { unit = b.dataset.u; f.querySelectorAll('[data-u]').forEach(x => x.classList.toggle('on', x === b)); next(); });
    const wm = $('[data-m]', f); wm.onclick = () => { mode = mode === 'weak' ? 'mixed' : 'weak'; wm.classList.toggle('on', mode === 'weak'); next(); };
    function pool() {
      const out = [];
      CJ.lessons.forEach(l => {
        if (unit !== 'all' && l.unit !== unit) return;
        if (!Progress.state.visited[l.id] && unit === 'all' && Object.keys(Progress.state.visited).length) return;
        const sets = [{ name: 'Checkpoint', problems: l.checkpoints }].concat((CJ.practice[l.id] || {}).sets || []);
        sets.forEach(s => s.problems.forEach((p, i) => { const key = Progress.key(l.id, s.name, i), r = Progress.result(key); if (p.type === 'self') return; if (mode === 'weak' && r === 'ok') return; out.push({ p, key, l, s, weight: r === 'ok' ? 1 : r === 'assist' ? 3 : 4 }); }));
      });
      return out;
    }
    function next() {
      const P = pool(), slot = $('.review-slot', w);
      $('.review-stats', w).innerHTML = `<span>pool <b>${P.length}</b></span><span>this session <b>${right}/${seen}</b></span>`;
      if (!P.length) { slot.innerHTML = `<div class="callout insight"><div class="ct">${Icon('spark', { size: 14 })} Nothing here yet</div><div>Open a few lessons first, or switch filters.</div></div>`; return; }
      let r = Math.random() * P.reduce((a, x) => a + x.weight, 0), pick = P[0];
      for (const x of P) { r -= x.weight; if (r <= 0) { pick = x; break; } }
      slot.innerHTML = '';
      let counted = false;
      const pr = Problem(pick.p, { key: pick.key, num: '?', lessonTag: `${pick.l.title} · ${pick.s.name}`, onResult: ok => { if (!counted) { counted = true; seen++; if (ok) right++; } } });
      slot.appendChild(pr.el);
      const nb = mk('div', 'p-actions', ''); const b = mk('button', 'btn primary', 'Next problem ' + Icon('arrow', { size: 18 })); b.onclick = () => { if (!counted) seen++; next(); }; nb.appendChild(b); slot.appendChild(nb);
      App.renderMath(slot);
      $('.review-stats', w).innerHTML = `<span>pool <b>${P.length}</b></span><span>this session <b>${right}/${seen}</b></span>`;
    }
    next();
  },
});

/* ================= Command palette ================= */
function palette() {
  if ($('.palette-back')) return;
  const items = [
    ...CJ.lessons.map(l => ({ t: l.title, s: CJ.unit(l.unit).title, h: '#/lesson/' + l.id, c: CJ.unit(l.unit).hex })),
    ...CJ.units.filter(u => CJ.tests[u.id]).map(u => ({ t: u.title + ' Unit Test', s: 'Test', h: '#/test/' + u.id, c: u.hex })),
    ...(GLOSSARY || []).map(g => ({ t: g.key, s: 'Term', h: '#/glossary/' + (termSlug ? termSlug(g.key) : ''), c: '#a99bff' })),
    ...CJ.lessons.filter(l => CJ.films[l.id]).map(l => ({ t: l.title + ' — Film', s: 'Watch', h: '#/watch/' + l.id, c: (CJ.unit(l.unit) || {}).hex })),
    ...CJ.lessons.filter(l => CJ.lessonTests[l.id]).map(l => ({ t: l.title + ' — Lesson Test', s: 'Test', h: '#/test/lesson/' + l.id, c: (CJ.unit(l.unit) || {}).hex })),
    { t: 'Home', s: 'Page', h: '#/', c: '#a99bff' }, { t: 'Course map', s: 'Page', h: '#/map', c: '#a99bff' }, { t: 'Lab — graphing sandbox', s: 'Page', h: '#/lab', c: '#a99bff' },
    { t: 'History timeline', s: 'Page', h: '#/history', c: '#a99bff' }, { t: 'Formula sheet', s: 'Page', h: '#/formulas', c: '#a99bff' }, { t: 'Glossary', s: 'Page', h: '#/glossary', c: '#a99bff' }, { t: 'Mixed review', s: 'Page', h: '#/review', c: '#a99bff' }, { t: 'My progress', s: 'Page', h: '#/progress', c: '#a99bff' },
    ...Object.entries(CJ.people).map(([id, p]) => ({ t: p.name, s: 'Mathematician', h: '#/history/' + id, c: '#f0b45a' })),
  ];
  const back = mk('div', 'palette-back', `<div class="palette"><div class="palette-in">${Icon('search', { size: 18 })}<input placeholder="Jump to a lesson, page or mathematician…"></div><div class="palette-list"></div></div>`);
  document.body.appendChild(back);
  const inp = $('input', back), list = $('.palette-list', back);
  let sel = 0, shown = [];
  const draw = () => {
    const q = inp.value.toLowerCase().trim();
    shown = items.filter(i => !q || (i.t + ' ' + i.s).toLowerCase().includes(q)).slice(0, 40);
    sel = Math.min(sel, shown.length - 1);
    list.innerHTML = shown.map((i, k) => `<div class="palette-item ${k === sel ? 'on' : ''}" data-k="${k}"><span class="pi-dot" style="background:${i.c}"></span>${esc(i.t)}<small>${esc(i.s)}</small></div>`).join('');
    list.querySelectorAll('.palette-item').forEach(x => x.onclick = () => pick(+x.dataset.k));
  };
  const close = () => back.remove();
  const pick = k => { const i = shown[k]; close(); if (i) App.go(i.h); };
  inp.oninput = () => { sel = 0; draw(); };
  inp.onkeydown = e => {
    if (e.key === 'ArrowDown') { sel = Math.min(shown.length - 1, sel + 1); draw(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); }
    if (e.key === 'Enter') pick(sel);
    if (e.key === 'Escape') close();
  };
  back.onclick = e => { if (e.target === back) close(); };
  draw(); inp.focus();
}
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palette(); }
  else if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); palette(); }
});
$('.nav-search').onclick = palette;

/* ---------------- boot ---------------- */
function boot() {
  // fallbacks for pages not yet provided by page modules
  ['lab', 'history', 'formulas', 'progress'].forEach(n => { if (!pages[n]) App.addPage(n, { title: n, render(el) { el.innerHTML = `<div class="wrap"><h2>${n}</h2><p class="muted">Coming soon.</p></div>`; } }); });
  route();
}
if (document.readyState === 'complete') setTimeout(boot); else addEventListener('load', boot);
