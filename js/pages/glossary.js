/* Glossary page: every key term, searchable, grouped by the lesson that introduces it.
   #/glossary            all terms
   #/glossary/mine       only the terms you've looked up
   #/glossary/<term>     jump to one term */
import { App } from '../app.js';
import { CJ } from '../core.js';
import { GLOSSARY, termSlug } from '../glossary.js';
import { Icon } from '../icons.js';
import { Progress } from '../progress.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cap = k => k[0].toUpperCase() + k.slice(1);
const slug = termSlug;
const plain = s => String(s).replace(/\$[^$]*\$/g, ' ').toLowerCase();

App.addPage('glossary', {
  title: 'Glossary',
  render(root, params) {
    const G = GLOSSARY || [];
    const seen = () => Progress.terms();
    const target = params[0] && params[0] !== 'mine' ? params[0] : null;
    const state = { q: '', unit: 'all', mine: params[0] === 'mine' };
    const wrap = document.createElement('div'); wrap.className = 'gl-wrap'; root.appendChild(wrap);
    const nSeen = () => G.filter(t => seen()[t.key]).length;
    wrap.innerHTML = `
        <header class="gl-head rise" style="--i:0">
          <div class="kicker">${Icon('book', { size: 14 })} Reference · ${G.length} key terms</div>
          <h1>Glossary</h1>
          <p class="gl-sub">Every key term in the course, with a one-line definition and the lesson that introduces it. Terms are also highlighted the first time they appear in a lesson or film; tap one to see its card.</p>
        </header>
        <div class="gl-bar rise" style="--i:1">
          <label class="gl-search">${Icon('search', { size: 16 })}<input type="search" placeholder="Search terms or definitions" aria-label="Search the glossary"></label>
          <div class="gl-chips">
            <button class="chip on" data-u="all">All</button>
            ${CJ.units.map(u => `<button class="chip" data-u="${u.id}" style="--uc:${u.color}">${esc(u.title)}</button>`).join('')}
            <button class="chip gl-mine" data-mine>${Icon('eye', { size: 14 })}Viewed by you <b class="gl-n"></b></button>
          </div>
        </div>
        <div class="gl-list"></div>`;
    const list = wrap.querySelector('.gl-list'), input = wrap.querySelector('input');

    function draw() {
      const S = seen(), q = state.q.trim().toLowerCase();
      wrap.querySelector('.gl-n').textContent = nSeen();
      wrap.querySelector('[data-mine]').classList.toggle('on', state.mine);
      wrap.querySelectorAll('[data-u]').forEach(b => b.classList.toggle('on', b.dataset.u === state.unit));
      let html = '', shown = 0;
      CJ.lessons.forEach((L, i) => {
        if (state.unit !== 'all' && L.unit !== state.unit) return;
        const terms = G.filter(t => t.lesson === L.id && (!state.mine || S[t.key]) &&
          (!q || t.key.toLowerCase().includes(q) || t.forms.some(f => f.toLowerCase().includes(q)) || plain(t.def).includes(q)));
        if (!terms.length) return;
        const U = CJ.unit(L.unit) || {};
        shown += terms.length;
        html += `<section class="gl-group" style="--uc:${U.color}">
            <a class="gl-lesson" href="#/lesson/${L.id}"><span>Lesson ${i + 1}</span>${esc(L.title)}</a>
            <div class="gl-terms">${terms.map(t => `
              <article class="gl-term${S[t.key] ? ' seen' : ''}" id="t-${slug(t.key)}">
                <h3>${esc(cap(t.key))}${S[t.key] ? `<span class="gl-seen" title="You've looked this up">${Icon('eye', { size: 13 })}</span>` : ''}</h3>
                <p>${t.def}</p>
                ${t.tex ? `<div class="gl-tex">$$${t.tex}$$</div>` : ''}
              </article>`).join('')}</div>
          </section>`;
      });
      list.innerHTML = html || `<div class="gl-empty">${state.mine ? 'You haven\'t opened any term cards yet. Tap a highlighted word in a lesson or film and it will appear here.' : 'No terms match that search.'}</div>`;
      App.renderMath(list);
    }
    input.oninput = () => { state.q = input.value; draw(); };
    wrap.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { state.unit = b.dataset.u; draw(); });
    wrap.querySelector('[data-mine]').onclick = () => { state.mine = !state.mine; history.replaceState(null, '', state.mine ? '#/glossary/mine' : '#/glossary'); draw(); };
    draw();
    if (target) requestAnimationFrame(() => { const el = document.getElementById('t-' + target); if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('flash'); } });
  },
});
