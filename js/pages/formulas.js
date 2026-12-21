/* Formulas page: searchable formula sheet + flashcards + print/copy helpers. */
import katex from 'katex';
import { App } from '../app.js';
import { CJ } from '../core.js';
import { Icon } from '../icons.js';
import { VU } from '../viz-ui.js';

const DEFAULT_UNITS = [
  { id: 'calc1', n: 1, title: 'Calculus I', theme: 'Change', color: 'var(--u1)' },
  { id: 'calc2', n: 2, title: 'Calculus II', theme: 'Accumulation & Infinity', color: 'var(--u2)' },
  { id: 'calc3', n: 3, title: 'Calculus III', theme: 'Space', color: 'var(--u3)' },
];
const ROMAN = ['', 'I', 'II', 'III', 'IV'];

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function tex(s, display) {
  if (VU && VU.tex) return VU.tex(s, display);
  if (katex) { try { return katex.renderToString(s, { throwOnError: false, displayMode: !!display }); } catch (e) { } }
  return esc(s);
}
function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
function units() {
  const list = (CJ.units && CJ.units.length) ? CJ.units : DEFAULT_UNITS;
  return list.map((u, i) => Object.assign({ n: i + 1, color: 'var(--u' + (i + 1) + ')' }, u));
}
function ic(name, size, o) { return Icon ? Icon(name, Object.assign({ size: size || 16 }, o || {})) : ''; }
const pad2 = n => String(n).padStart(2, '0');
function unitColor(u) { return u.color || ('var(--u' + u.n + ')'); }
/* Strip HTML / TeX from labels for searching and plain text. */
function plain(s) { return String(s || '').replace(/<[^>]*>/g, '').replace(/\$/g, ''); }
/* Labels may contain inline $..$ TeX; render it. */
function labelHTML(s) {
  return String(s || '').replace(/\$([^$]+)\$/g, (_, t) => tex(t, false));
}

function collect() {
  const us = units();
  const out = [];
  let idx = 0;
  CJ.lessons.forEach((l, li) => {
    const u = us.find(x => x.id === l.unit) || us[0];
    (l.blocks || []).forEach(b => {
      if (b && b.t === 'formula' && b.key && b.tex) {
        out.push({
          i: idx++, tex: b.tex, label: b.label || 'Formula', lesson: l, lessonIndex: li, unit: u,
          hay: (plain(b.label) + ' ' + l.title + ' ' + (l.tagline || '') + ' ' + u.title).toLowerCase(),
        });
      }
    });
  });
  return out;
}

function copyText(txt) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(txt).then(() => true, () => fallbackCopy(txt));
  }
  return Promise.resolve(fallbackCopy(txt));
}
function fallbackCopy(txt) {
  const ta = document.createElement('textarea');
  ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) { }
  ta.remove();
  return ok;
}
function toast(html) { if (App && App.toast) App.toast(html); }

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

App.addPage('formulas', {
  title: 'Formula Sheet',
  render(root) {
    const all = collect();
    const us = units();
    const state = { mode: 'sheet', unit: 'all', q: '', fcUnit: 'all' };
    const cleanups = [];

    /* ---------- header ---------- */
    const wrap = el('div', 'fx-wrap fx-screen');
    root.appendChild(wrap);
    const head = el('header', 'fx-head rise');
    head.style.setProperty('--i', 0);
    head.innerHTML = `
        <div class="fx-kicker">${ic('sigma', 14)} Reference &mdash; ${all.length} key formulas</div>
        <h1 class="fx-title">The Formula Sheet</h1>
        <p class="fx-sub">Every essential result from the course, in one place. Search it, drill it as flashcards, or print it for the exam table.</p>`;
    wrap.appendChild(head);

    const bar = el('div', 'fx-bar rise');
    bar.style.setProperty('--i', 1);
    bar.innerHTML = `
        <div class="fx-mode" role="tablist">
          <button class="fx-mode-btn on" data-mode="sheet" role="tab">${ic('book', 15)}<span>Sheet</span></button>
          <button class="fx-mode-btn" data-mode="cards" role="tab">${ic('copy', 15)}<span>Flashcards</span></button>
          <span class="fx-mode-pill"></span>
        </div>
        <div class="fx-tools">
          <button class="fx-tool" data-act="copy" title="Copy the visible formulas as LaTeX">
            ${ic('copy', 16)}<span>Copy LaTeX</span></button>
          <button class="fx-tool" data-act="print" title="Open a print-friendly sheet">
            ${ic('print', 16)}<span>Print</span></button>
        </div>`;
    wrap.appendChild(bar);

    const views = el('div', 'fx-views');
    wrap.appendChild(views);
    const sheetView = el('section', 'fx-sheet');
    const cardView = el('section', 'fx-cards');
    cardView.hidden = true;
    views.appendChild(sheetView);
    views.appendChild(cardView);

    const modeBtns = bar.querySelectorAll('.fx-mode-btn');
    const pill = bar.querySelector('.fx-mode-pill');
    function placePill() {
      const on = bar.querySelector('.fx-mode-btn.on');
      if (!on) return;
      pill.style.width = on.offsetWidth + 'px';
      pill.style.transform = 'translateX(' + on.offsetLeft + 'px)';
    }
    requestAnimationFrame(placePill);
    window.addEventListener('resize', placePill);
    cleanups.push(() => window.removeEventListener('resize', placePill));

    function setMode(m) {
      if (state.mode === m) return;
      state.mode = m;
      modeBtns.forEach(b => b.classList.toggle('on', b.dataset.mode === m));
      placePill();
      const show = m === 'sheet' ? sheetView : cardView;
      const hide = m === 'sheet' ? cardView : sheetView;
      hide.hidden = true;
      show.hidden = false;
      show.classList.remove('fx-swap'); void show.offsetWidth; show.classList.add('fx-swap');
      if (m === 'cards') { fc.ensure(); fc.focus(); }
    }
    modeBtns.forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));

    /* ---------- sheet ---------- */
    const ctrl = el('div', 'fx-ctrl rise');
    ctrl.style.setProperty('--i', 2);
    ctrl.innerHTML = `
        <label class="fx-search">
          ${ic('search', 18)}
          <input type="search" placeholder="Search formulas or lessons… (press /)" aria-label="Search formulas" />
          <kbd>/</kbd>
        </label>
        <div class="fx-chips" data-for="sheet"></div>
        <div class="fx-count"></div>`;
    sheetView.appendChild(ctrl);
    const input = ctrl.querySelector('input');
    const countEl = ctrl.querySelector('.fx-count');

    function buildChips(host, key, onChange) {
      host.innerHTML = '';
      const opts = [{ id: 'all', label: 'All units', color: 'var(--violet)' }].concat(
        us.map(u => ({ id: u.id, label: 'Calc ' + (ROMAN[u.n] || u.n), color: unitColor(u) })));
      opts.forEach(o => {
        const n = o.id === 'all' ? all.length : all.filter(f => f.unit.id === o.id).length;
        const b = el('button', 'fx-chip' + (state[key] === o.id ? ' on' : ''),
          `<span class="fx-dot"></span>${esc(o.label)}<span class="fx-chip-n">${n}</span>`);
        b.style.setProperty('--c', o.color);
        b.dataset.id = o.id;
        b.addEventListener('click', () => {
          state[key] = o.id;
          host.querySelectorAll('.fx-chip').forEach(c => c.classList.toggle('on', c.dataset.id === o.id));
          onChange();
        });
        host.appendChild(b);
      });
    }
    buildChips(ctrl.querySelector('.fx-chips'), 'unit', renderSheet);

    const groupsHost = el('div', 'fx-groups');
    sheetView.appendChild(groupsHost);

    function visible() {
      const terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      return all.filter(f => (state.unit === 'all' || f.unit.id === state.unit) &&
        terms.every(t => f.hay.includes(t)));
    }

    function card(f, i) {
      const c = el('article', 'fx-item rise');
      c.style.setProperty('--i', Math.min(i, 14));
      c.style.setProperty('--c', unitColor(f.unit));
      c.innerHTML = `
          <div class="fx-item-top">
            <h4 class="fx-item-label">${labelHTML(f.label)}</h4>
            <button class="fx-icon" title="Copy LaTeX" aria-label="Copy LaTeX">${ic('copy', 15)}</button>
          </div>
          <div class="fx-item-math">${tex(f.tex, true)}</div>`;
      c.querySelector('.fx-icon').addEventListener('click', e => {
        e.stopPropagation();
        copyText(f.tex).then(ok => toast(ok ? 'Copied LaTeX for <b>' + esc(plain(f.label)) + '</b>' : 'Copy failed'));
        const b = e.currentTarget; b.classList.add('ok'); setTimeout(() => b.classList.remove('ok'), 900);
      });
      return c;
    }

    function renderSheet() {
      const vis = visible();
      countEl.textContent = vis.length === all.length ? all.length + ' formulas' : vis.length + ' of ' + all.length;
      groupsHost.innerHTML = '';
      if (!vis.length) {
        groupsHost.appendChild(el('div', 'fx-empty rise',
          `<div class="fx-empty-int">${ic('search', 34, { stroke: 1.2 })}</div>
             <p>No formulas match <b>&ldquo;${esc(state.q)}&rdquo;</b>${state.unit !== 'all' ? ' in this unit' : ''}.</p>
             <button class="fx-tool" data-clear>${ic('refresh', 15)}<span>Clear filters</span></button>`));
        groupsHost.querySelector('[data-clear]').addEventListener('click', () => {
          state.q = ''; input.value = ''; state.unit = 'all';
          ctrl.querySelectorAll('.fx-chip').forEach(c => c.classList.toggle('on', c.dataset.id === 'all'));
          renderSheet();
        });
        return;
      }
      let k = 0;
      us.forEach(u => {
        const inUnit = vis.filter(f => f.unit.id === u.id);
        if (!inUnit.length) return;
        const g = el('section', 'fx-unit');
        g.style.setProperty('--c', unitColor(u));
        const uh = el('div', 'fx-unit-head rise',
          `<span class="fx-unit-num">${ROMAN[u.n] || u.n}</span>
             <div><div class="fx-kicker">${pad2(u.n)}${u.theme ? ' &mdash; ' + esc(u.theme) : ''}</div>
             <h2 class="fx-unit-title">${esc(u.title)}</h2></div>
             <span class="fx-unit-count">${pad2(inUnit.length)} formulas</span>`);
        uh.style.setProperty('--i', Math.min(k++, 14));
        g.appendChild(uh);
        const lessons = [];
        inUnit.forEach(f => { if (!lessons.includes(f.lesson)) lessons.push(f.lesson); });
        lessons.forEach(l => {
          const fs = inUnit.filter(f => f.lesson === l);
          const lw = el('div', 'fx-lesson');
          const lh = el('a', 'fx-lesson-head rise',
            `<span class="fx-lesson-idx">${String(CJ.lessons.indexOf(l) + 1).padStart(2, '0')}</span>
               <span class="fx-lesson-title">${esc(l.title)}</span>
               ${l.tagline ? `<span class="fx-lesson-tag">${esc(l.tagline)}</span>` : ''}
               <span class="fx-lesson-go">Open lesson <span aria-hidden="true">${ic('arrow', 14)}</span></span>`);
          lh.href = '#/lesson/' + l.id;
          lh.style.setProperty('--i', Math.min(k++, 14));
          lw.appendChild(lh);
          const grid = el('div', 'fx-list');
          fs.forEach(f => grid.appendChild(card(f, k++)));
          lw.appendChild(grid);
          g.appendChild(lw);
        });
        groupsHost.appendChild(g);
      });
      requestAnimationFrame(fitCards);
    }
    /* Shrink formulas that are wider than their card (down to 62%), scroll beyond that. */
    function fitCards() {
      const maths = Array.from(groupsHost.querySelectorAll('.fx-item-math'));
      maths.forEach(m => { m.parentNode.classList.remove('fx-wide'); const k = m.querySelector('.katex'); if (k) k.style.fontSize = ''; });
      // pass 1: formulas that overflow their card span the full row (when the grid has 2+ columns)
      maths.forEach(m => {
        const k = m.querySelector('.katex'), grid = m.closest('.fx-list');
        if (!k || !grid) return;
        const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
        if (cols > 1 && k.scrollWidth > m.clientWidth) m.parentNode.classList.add('fx-wide');
      });
      // pass 2: anything still too wide is shrunk (down to 70%), then scrolls
      maths.forEach(m => {
        const k = m.querySelector('.katex');
        if (!k) return;
        const w = m.clientWidth, kw = k.scrollWidth;
        if (w > 0 && kw > w) k.style.fontSize = (Math.max(0.7, (w - 4) / kw) * 1.15) + 'em';
      });
    }
    let fitTimer = 0;
    const onResizeFit = () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitCards, 120); };
    window.addEventListener('resize', onResizeFit);
    cleanups.push(() => { window.removeEventListener('resize', onResizeFit); clearTimeout(fitTimer); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitCards());

    let qTimer = 0;
    input.addEventListener('input', () => {
      clearTimeout(qTimer);
      qTimer = setTimeout(() => { state.q = input.value.trim(); renderSheet(); }, 90);
    });
    renderSheet();

    /* ---------- flashcards ---------- */
    const fc = (function () {
      let built = false;
      let deck = [], pos = 0, known = [], again = [], total = 0, flipped = false;
      let host, cardEl, front, back, progFill, progTxt, pileK, pileA, stage, doneEl, navEl;

      function build() {
        built = true;
        cardView.innerHTML = `
            <div class="fx-fc-ctrl">
              <div class="fx-chips" data-for="cards"></div>
              <div class="fx-fc-btns">
                <button class="fx-tool" data-act="shuffle" title="Shuffle the remaining cards">
                  ${ic('shuffle', 16)}<span>Shuffle</span></button>
                <button class="fx-tool" data-act="restart" title="Start the deck over">
                  ${ic('refresh', 16)}<span>Restart</span></button>
              </div>
            </div>
            <div class="fx-prog">
              <div class="fx-prog-bar"><div class="fx-prog-fill"></div></div>
              <div class="fx-prog-row">
                <span class="fx-prog-txt"></span>
                <span class="fx-piles"><span class="fx-pile k">${ic('check', 13, { stroke: 2 })}<b>0</b> known</span><span class="fx-pile a">${ic('refresh', 13, { stroke: 2 })}<b>0</b> to review</span></span>
              </div>
            </div>
            <div class="fx-stage" tabindex="0" aria-label="Flashcard. Space to flip, arrows to navigate.">
              <div class="fx-fc">
                <div class="fx-face fx-front"></div>
                <div class="fx-face fx-back"></div>
              </div>
              <div class="fx-done" hidden></div>
            </div>
            <div class="fx-fc-nav">
              <button class="fx-nav" data-act="prev" aria-label="Previous card">${ic('arrowLeft', 18)}</button>
              <button class="fx-judge a" data-act="again">${ic('refresh', 16)}<span>Review again</span><kbd>R</kbd></button>
              <button class="fx-judge k" data-act="knew">${ic('check', 16, { stroke: 2 })}<span>I knew it</span><kbd>K</kbd></button>
              <button class="fx-nav" data-act="next" aria-label="Next card">${ic('arrow', 18)}</button>
            </div>
            <p class="fx-hint">Click or <kbd>Space</kbd> to flip <i class="fx-sep"></i> <kbd>${ic('arrowLeft', 11, { stroke: 2 })}</kbd> <kbd>${ic('arrow', 11, { stroke: 2 })}</kbd> to move <i class="fx-sep"></i> <kbd>K</kbd> knew it <i class="fx-sep"></i> <kbd>R</kbd> review again</p>`;
        host = cardView;
        stage = host.querySelector('.fx-stage');
        cardEl = host.querySelector('.fx-fc');
        front = host.querySelector('.fx-front');
        back = host.querySelector('.fx-back');
        progFill = host.querySelector('.fx-prog-fill');
        progTxt = host.querySelector('.fx-prog-txt');
        pileK = host.querySelector('.fx-pile.k b');
        pileA = host.querySelector('.fx-pile.a b');
        doneEl = host.querySelector('.fx-done');
        navEl = host.querySelector('.fx-fc-nav');
        buildChips(host.querySelector('.fx-chips'), 'fcUnit', () => { reset(); });
        cardEl.addEventListener('click', flip);
        host.querySelector('[data-act=prev]').addEventListener('click', () => move(-1));
        host.querySelector('[data-act=next]').addEventListener('click', () => move(1));
        host.querySelector('[data-act=knew]').addEventListener('click', () => judge(true));
        host.querySelector('[data-act=again]').addEventListener('click', () => judge(false));
        host.querySelector('[data-act=shuffle]').addEventListener('click', () => {
          const rest = deck.slice(pos);
          deck = deck.slice(0, pos).concat(shuffle(rest));
          show(0);
          stage.classList.remove('fx-shuf'); void stage.offsetWidth; stage.classList.add('fx-shuf');
        });
        host.querySelector('[data-act=restart]').addEventListener('click', () => reset());
        reset();
      }

      function reset(list) {
        const src = list || all.filter(f => state.fcUnit === 'all' || f.unit.id === state.fcUnit);
        deck = src.slice();
        total = deck.length; pos = 0; known = []; again = [];
        show(0);
      }

      function updateProg() {
        const pct = total ? (known.length / total) * 100 : 0;
        progFill.style.width = pct + '%';
        pileK.textContent = known.length;
        pileA.textContent = again.length;
        progTxt.innerHTML = deck.length
          ? `Card <b>${Math.min(pos + 1, deck.length)}</b> / ${deck.length} &middot; ${Math.round(pct)}% mastered`
          : `${Math.round(pct)}% mastered`;
      }

      function show(dir) {
        flipped = false;
        cardEl.classList.remove('flip');
        updateProg();
        if (!deck.length) { finish(); return; }
        doneEl.hidden = true; cardEl.hidden = false; navEl.classList.remove('off');
        const f = deck[pos];
        cardEl.style.setProperty('--c', unitColor(f.unit));
        front.innerHTML = `
            <div class="fx-face-k"><span class="fx-dot"></span>${pad2(f.unit.n)} &mdash; ${esc(f.lesson.title)}</div>
            <div class="fx-face-label">${labelHTML(f.label)}</div>
            <div class="fx-face-q">Recall the formula</div>
            <div class="fx-face-foot">${ic('refresh', 12)} tap to flip</div>`;
        back.innerHTML = `
            <div class="fx-face-k"><span class="fx-dot"></span>${labelHTML(f.label)}</div>
            <div class="fx-face-math">${tex(f.tex, true)}</div>
            <a class="fx-face-link" href="#/lesson/${esc(f.lesson.id)}">Revisit &ldquo;${esc(f.lesson.title)}&rdquo; ${ic('arrow', 13)}</a>`;
        back.querySelector('a').addEventListener('click', e => e.stopPropagation());
        fitMath();
        if (dir) {
          cardEl.classList.remove('in-l', 'in-r'); void cardEl.offsetWidth;
          cardEl.classList.add(dir > 0 ? 'in-r' : 'in-l');
        }
      }
      /* Scale wide formulas down to fit the card. */
      function fitMath() {
        const m = back.querySelector('.fx-face-math');
        const k = m && m.firstElementChild;
        if (!k) return;
        k.style.transform = '';
        requestAnimationFrame(() => {
          const w = m.clientWidth, kw = k.scrollWidth;
          if (kw > w && w > 0) { k.style.transform = 'scale(' + (w / kw) + ')'; k.style.transformOrigin = 'center'; }
        });
      }

      function flip() {
        if (!deck.length) return;
        flipped = !flipped;
        cardEl.classList.toggle('flip', flipped);
      }
      function move(d) {
        if (!deck.length) return;
        const np = pos + d;
        if (np < 0 || np >= deck.length) { stage.classList.remove('fx-bump'); void stage.offsetWidth; stage.classList.add('fx-bump'); return; }
        pos = np; show(d);
      }
      function judge(ok) {
        if (!deck.length) return;
        const f = deck[pos];
        if (ok) {
          known.push(f);
          const ai = again.indexOf(f); if (ai >= 0) again.splice(ai, 1);
          deck.splice(pos, 1);
        } else {
          if (!again.includes(f)) again.push(f);
          deck.splice(pos, 1);
          deck.push(f);        // comes back at the end of the deck
        }
        if (pos >= deck.length) pos = 0;
        cardEl.classList.add(ok ? 'out-k' : 'out-a');
        setTimeout(() => { cardEl.classList.remove('out-k', 'out-a'); show(1); }, 260);
      }
      function finish() {
        cardEl.hidden = true;
        navEl.classList.add('off');
        doneEl.hidden = false;
        doneEl.innerHTML = total ? `
            <div class="fx-done-ring">${ic('check', 30, { stroke: 1.8 })}</div>
            <h3>Deck complete</h3>
            <p>You worked through all <b>${total}</b> cards. Every formula ended up in your &ldquo;known&rdquo; pile.</p>
            <div class="fx-done-btns"><button class="fx-tool primary" data-r="all">${ic('shuffle', 16)}<span>Go again (shuffled)</span></button></div>`
          : `<h3>No cards</h3><p>No formulas in this unit yet.</p>`;
        const b = doneEl.querySelector('[data-r=all]');
        if (b) b.addEventListener('click', () => reset(shuffle(all.filter(f => state.fcUnit === 'all' || f.unit.id === state.fcUnit))));
      }

      function onKey(e) {
        if (state.mode !== 'cards' || !built) return;
        const t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key === ' ' || e.key === 'Enter' && t === stage) { e.preventDefault(); flip(); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
        else if (e.key === 'k' || e.key === 'K') judge(true);
        else if (e.key === 'r' || e.key === 'R') judge(false);
      }
      document.addEventListener('keydown', onKey);
      cleanups.push(() => document.removeEventListener('keydown', onKey));

      return {
        ensure() { if (!built) build(); },
        focus() { if (stage) stage.focus({ preventScroll: true }); },
      };
    })();

    /* ---------- global keys for the sheet ---------- */
    function onSlash(e) {
      if (state.mode !== 'sheet') return;
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) {
        if (e.key === 'Escape' && t === input) { input.value = ''; state.q = ''; renderSheet(); input.blur(); }
        return;
      }
      if (e.key === '/') { e.preventDefault(); input.focus(); }
    }
    document.addEventListener('keydown', onSlash);
    cleanups.push(() => document.removeEventListener('keydown', onSlash));

    /* ---------- print + copy ---------- */
    const printEl = el('div', 'fx-print');
    root.appendChild(printEl);
    function currentSet() {
      return state.mode === 'sheet' ? visible() : all.filter(f => state.fcUnit === 'all' || f.unit.id === state.fcUnit);
    }
    function buildPrint() {
      const set = currentSet();
      let h = `<div class="fx-p-head"><h1>Calculus Formula Sheet</h1><span>${set.length} formulas</span></div>`;
      us.forEach(u => {
        const inU = set.filter(f => f.unit.id === u.id);
        if (!inU.length) return;
        h += `<section class="fx-p-unit"><h2>${esc(u.title)}${u.theme ? ' <small>' + esc(u.theme) + '</small>' : ''}</h2>`;
        const ls = [];
        inU.forEach(f => { if (!ls.includes(f.lesson)) ls.push(f.lesson); });
        ls.forEach(l => {
          h += `<div class="fx-p-lesson"><h3>${esc(l.title)}</h3><div class="fx-p-grid">`;
          inU.filter(f => f.lesson === l).forEach(f => {
            h += `<div class="fx-p-item"><div class="fx-p-label">${labelHTML(f.label)}</div>${tex(f.tex, true)}</div>`;
          });
          h += `</div></div>`;
        });
        h += `</section>`;
      });
      printEl.innerHTML = h;
      // Measure each formula at print size off-screen; ones wider than half a page span both columns.
      printEl.classList.add('fx-measure');
      printEl.querySelectorAll('.fx-p-item').forEach(it => {
        const k = it.querySelector('.katex');
        if (k && k.getBoundingClientRect().width > 320) it.classList.add('wide');
      });
      printEl.classList.remove('fx-measure');
    }
    function doPrint() {
      buildPrint();
      document.documentElement.classList.add('fx-printing');
      const done = () => { document.documentElement.classList.remove('fx-printing'); window.removeEventListener('afterprint', done); };
      window.addEventListener('afterprint', done);
      setTimeout(() => { window.print(); setTimeout(done, 400); }, 60);
    }
    function doCopy() {
      const set = currentSet();
      let txt = '% Calculus formula sheet\n';
      let last = null;
      set.forEach(f => {
        if (f.lesson !== last) { txt += '\n% ' + f.unit.title + ' / ' + f.lesson.title + '\n'; last = f.lesson; }
        txt += '% ' + plain(f.label) + '\n\\[ ' + f.tex + ' \\]\n';
      });
      copyText(txt).then(ok => toast(ok ? 'Copied <b>' + set.length + '</b> formulas as LaTeX' : 'Copy failed: clipboard unavailable'));
    }
    bar.querySelector('[data-act=print]').addEventListener('click', doPrint);
    bar.querySelector('[data-act=copy]').addEventListener('click', doCopy);
    const beforePrint = () => buildPrint();
    window.addEventListener('beforeprint', beforePrint);   // Ctrl+P also gets the clean sheet
    cleanups.push(() => window.removeEventListener('beforeprint', beforePrint));

    return () => {
      cleanups.forEach(fn => fn());
      clearTimeout(qTimer);
      document.documentElement.classList.remove('fx-printing');
    };
  },
});
