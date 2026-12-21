/* Lesson films: a time-driven animated lesson player.
   Every frame is a pure function of the playback time, so scrubbing, chapters, captions and
   check-in questions always stay in sync. Scripts are registered with CJ.addFilm(lessonId, {...});
   see docs/FILM_SPEC.md for the script format. Route: #/watch/<lessonId>. */
import { App } from './app.js';
import { CJ, R } from './core.js';
import { Icon } from './icons.js';
import { MathParse } from './mathparse.js';
import { Plot2D } from './plot2d.js';
import { Plot3D } from './plot3d.js';
import { Progress } from './progress.js';
import { SpeechText } from './speech.js';
import { Terms } from './terms.js';
import { Portrait } from './portraits.js';
import VO_MANIFEST from './content/vo-manifest.json';

const $ = (s, r = document) => r.querySelector(s);
/* Who a caption is about. A direct mention ("Cauchy proved…") shows the person's card every time;
   a name used for a result ("Taylor series", "Green's theorem", "Stokes lets us…") shows it only the first time in the film. */
const EPONYM = new Set('theorem theorems series sum sums polynomial polynomials coefficient coefficients error bound bounds multiplier multipliers condition conditions equation equations law laws notation form prime dot method rule test integral integrals prisms lets turns trades does says gives'.split(' '));
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
let PEOPLE_RE = null;
function peopleMatchers() {
  if (PEOPLE_RE) return PEOPLE_RE;
  return PEOPLE_RE = Object.entries(CJ.people || {}).map(([id, p]) => {
    const key = id === 'lhopital' ? "L['’]Hopital" : plain(p.name.replace(/ of .*/, '')).split(' ').pop();
    return { id, re: new RegExp(`(?:^|[^\\w])${key}(?:s\\b|['’]s?)?(?![\\w])(\\s*:?)\\s*([\\w]*)`, 'g') };
  });
}
function whoInCaptions(caps) {
  const seen = new Set();
  caps.forEach(c => {
    const text = plain(String(c.html).replace(/\$[^$]*\$/g, ' ').replace(/<[^>]+>/g, ' '));
    c.who = [];
    for (const { id, re } of peopleMatchers()) {
      re.lastIndex = 0; let m, direct = false, any = false;
      while ((m = re.exec(text))) { any = true; if (!m[1].includes(':') && !EPONYM.has(m[2].toLowerCase())) direct = true; }   // "Green: …" labels a theorem
      if (any && (direct || !seen.has(id))) c.who.push(id);
      if (any) seen.add(id);
    }
    c.who = c.who.slice(0, 2);
  });
}
const yearStr = y => y == null ? '' : y < 0 ? `${-y} BC` : String(y);
const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = p => p * p * (3 - 2 * p);
const EASE = { smooth, linear: p => p, in: p => p * p, out: p => 1 - (1 - p) * (1 - p) };
const lerp = (a, b, p) => Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], p)) : a + (b - a) * p;
const PREF_KEY = 'shapeofchange.film.prefs';

const COLORS = { mint: '#4fe3b8', blue: '#7aa2ff', amber: '#f0b45a', good: '#7ee28f', violet: '#a99bff', red: '#ff7a7a', white: '#e6e9f5', muted: 'rgba(200,210,240,0.45)' };
function rgba(hex, a) {
  if (!hex || hex[0] !== '#') return hex;
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
}

/* ---------- values: numbers, arrays, tweens {from,to,t:[a,b],ease}, keyframes {k:[[t,v],...]} ---------- */
function V(v, t) {
  if (v == null || typeof v !== 'object') return v;
  if (Array.isArray(v)) return v.map(x => V(x, t));
  if (Array.isArray(v.k) && Array.isArray(v.k[0])) {
    const k = v.k, e = EASE[v.ease] || smooth;
    if (t <= k[0][0]) return V(k[0][1], t);
    for (let i = 1; i < k.length; i++) if (t <= k[i][0]) {
      const p = e(clamp((t - k[i - 1][0]) / ((k[i][0] - k[i - 1][0]) || 1)));
      return lerp(V(k[i - 1][1], t), V(k[i][1], t), p);
    }
    return V(k[k.length - 1][1], t);
  }
  if ('from' in v && 'to' in v) {
    const [a, b] = v.t || [0, 1], e = EASE[v.ease] || smooth;
    return lerp(V(v.from, t), V(v.to, t), e(clamp((t - a) / ((b - a) || 1))));
  }
  return v;
}
/* visibility of an item: at = t0 (from then on) or [t0, t1]; fades over 0.45s */
function vis(it, t) {
  const at = it.at; if (at == null) return 1;
  const [a, b] = Array.isArray(at) ? at : [at, Infinity], F = 0.45;
  if (t < a) return 0;
  return clamp(Math.min((t - a) / F, b === Infinity ? 1 : (b + F - t) / F));
}
const prog = (w, t) => w ? smooth(clamp((t - w[0]) / ((w[1] - w[0]) || 1))) : 1;

/* ---------- expression compiling (cached) ---------- */
const cache = new Map();
function compile(src, vars) {
  if (typeof src === 'function') return src;
  if (typeof src === 'number') return () => src;
  const key = src + '|' + vars.join(',');
  if (!cache.has(key)) {
    let f; try { f = MathParse.compile(String(src), vars); } catch (e) { console.warn('film expr', src, e.message); f = () => NaN; }
    cache.set(key, f);
  }
  return cache.get(key);
}
/* y = f(x) with optional animated params, e.g. {f:'a*x^2', params:{a:{from:1,to:3,t:[0,4]}}} */
function fnOf(it, t) {
  const names = Object.keys(it.params || {}), F = compile(it.f, ['x', ...names]);
  const vals = names.map(n => V(it.params[n], t));
  return x => F(x, ...vals);
}
const deriv = (f, x, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h);

const { speakable } = SpeechText;


/* ---------- voices: pick the most natural one available ---------- */
function voiceList() {
  if (!('speechSynthesis' in window)) return [];
  return speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).map(v => {
    let sc = 0;
    if (/\bMark\b/.test(v.name)) sc += 50;   // Microsoft Mark is the preferred fallback voice
    if (/natural/i.test(v.name)) sc += 6;
    if (/online/i.test(v.name) || !v.localService) sc += 3;
    if (/google/i.test(v.name)) sc += 3;
    if (/aria|jenny|guy|ava|andrew|emma|brian|sonia|libby|ryan|samantha|daniel|karen|moira/i.test(v.name)) sc += 2;
    if (/en-us/i.test(v.lang)) sc += 1; else if (/en-gb/i.test(v.lang)) sc += 0.6;
    return { v, sc };
  }).sort((a, b) => b.sc - a.sc).map(x => x.v);
}

/* ---------- pacing: every line gets time to be read or heard calmly ----------
   need = spoken words at ~145 wpm + a beat to absorb (+ a little per formula, more at a scene's end).
   Within a line the film slows smoothly (never below MIN_RATE); any shortfall left becomes a hold at the line's end. */
const WPS = 2.4, MIN_RATE = 0.6;
function lineNeed(html, say, last) {
  const words = speakable(html, say).split(/\s+/).filter(Boolean).length;
  const math = (String(html).match(/\$[^$]+\$/g) || []).length;
  return words / WPS + 0.9 + 0.3 * math + (last ? 0.8 : 0);
}
function pace(film) {
  const out = []; let acc = 0, real = 0;
  film.scenes.forEach(s => {
    const dur = s.dur || 12, c = s.captions || [];
    if (!c.length) real += dur;
    else real += c[0][0];
    c.forEach(([t, html, say], j) => {
      const end = j + 1 < c.length ? c[j + 1][0] : dur, win = Math.max(0.01, end - t), need = lineNeed(html, say, j === c.length - 1);
      const rate = Math.min(1, Math.max(MIN_RATE, win / need)), hold = Math.max(0, need - win / rate);
      out.push({ rate, hold }); real += win / rate + hold;
    });
    acc += dur;
  });
  return { lines: out, filmLen: acc, realLen: real };
}
/* Retime: stretch each caption's window to its calm length and remap every time inside the scene
   (captions, item at/trace/grow/sweep, tweens, keyframes, board lines, questions, keys), so animations
   keep their designed speed and simply get more room. Done once per film, at load. */
const retimed = new WeakMap();
function retime(film) {
  if (retimed.has(film)) return retimed.get(film);
  const out = { ...film, scenes: film.scenes.map(sc => {
    const c = sc.captions || [], dur = sc.dur || 12;
    if (!c.length) return sc;
    const knots = [[0, 0]]; let acc = c[0][0];
    knots.push([c[0][0], acc]);
    c.forEach(([t, html, say], j) => {
      const end = j + 1 < c.length ? c[j + 1][0] : dur, win = Math.max(0.01, end - t);
      acc += Math.max(win, lineNeed(html, say, j === c.length - 1));
      knots.push([end, acc]);
    });
    const M = t => {
      if (typeof t !== 'number' || !isFinite(t)) return t;
      if (t <= 0) return t;
      for (let i = 1; i < knots.length; i++) if (t <= knots[i][0]) {
        const [a0, b0] = knots[i - 1], [a1, b1] = knots[i];
        return b0 + (t - a0) / ((a1 - a0) || 1) * (b1 - b0);
      }
      const [aL, bL] = knots[knots.length - 1]; return bL + (t - aL);
    };
    const W = w => Array.isArray(w) ? w.map(M) : M(w);
    const val = v => {                                    // values: tweens/keyframes have times inside
      if (v == null || typeof v !== 'object') return v;
      if (Array.isArray(v)) return v.map(val);
      if (Array.isArray(v.k) && Array.isArray(v.k[0])) return { ...v, k: v.k.map(([t, x]) => [M(t), val(x)]) };
      if ('from' in v && 'to' in v) return { ...v, from: val(v.from), to: val(v.to), t: v.t ? v.t.map(M) : v.t };
      const o = {}; for (const key in v) o[key] = val(v[key]); return o;
    };
    const item = it => {
      const o = {};
      for (const key in it) {
        if (key === 'at' || key === 'trace' || key === 'grow' || key === 'sweep') o[key] = W(it[key]);
        else o[key] = val(it[key]);
      }
      return o;
    };
    const ns = {};
    for (const key in sc) {
      if (key === 'captions') ns.captions = c.map(([t, ...r]) => [M(t), ...r]);
      else if (key === 'items') ns.items = sc.items.map(item);
      else if (key === 'lines') ns.lines = sc.lines.map(([t, ...r]) => [M(t), ...r]);
      else if (key === 'questions') ns.questions = sc.questions.map(q => ({ ...q, at: M(q.at) }));
      else if (key === 'keys') ns.keys = sc.keys.map(k => ({ ...k, at: M(k.at) }));
      else if (key === 'dur' || key === 'title' || key === 'kind' || key === 'heading') ns[key] = sc[key];
      else ns[key] = val(sc[key]);
    }
    ns.dur = acc;   // the last caption window ends the scene
    return ns;
  }) };
  retimed.set(film, out); return out;
}
export const filmLength = film => pace(retime(film)).realLen;
App.filmLength = filmLength;   // the lesson page reads film lengths through App, so app.js need not import the player

/* =============== Player =============== */
function Player(host, film, L) {
  film = retime(film);
  const U = CJ.unit(L.unit) || {};
  const UC = U.hex || '#4fe3b8';
  const col = c => c === 'u' || !c ? UC : (COLORS[c] || c);
  const prefs = Object.assign({ cc: true, questions: true, narrate: true, speed: 1, step: false, voice: '', rate: 1, capSize: 1, capStyle: 'simple' }, (() => { try { return JSON.parse(localStorage.getItem(PREF_KEY) || '{}'); } catch (e) { return {}; } })());
  const savePrefs = () => { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) { } };

  /* timeline */
  let acc = 0;
  const scenes = film.scenes.map((s, i) => { const o = { ...s, i, start: acc, dur: s.dur || 12 }; acc += o.dur; return o; });
  const TOTAL = acc;
  const PACE = pace(film);
  // captions are rendered once (KaTeX + first-use key-term highlights, in film order) and reused
  const termSeen = new Set(), capCache = [];
  const capHtml = i => {
    for (let k = capCache.length; k <= i; k++) {
      const d = document.createElement('div'); d.innerHTML = caps[k].html; App.renderMath(d);
      if (Terms) Terms.highlight(d, { lesson: L.id, seen: termSeen });
      capCache.push(d.innerHTML);
    }
    return capCache[i];
  };
  const realMap = []; { let r = 0, f = 0; film.scenes.forEach(sc => { const c = sc.captions || [], d = sc.dur || 12, st = f;
    if (!c.length) { realMap.push([st, st + d, r, 1, 0]); r += d; } else { realMap.push([st, st + c[0][0], r, 1, 0]); r += c[0][0]; }
    c.forEach(([t], j) => { const p = PACE.lines[realMap.filter(m => m[5]).length] || { rate: 1, hold: 0 }; const e = j + 1 < c.length ? c[j + 1][0] : d;
      realMap.push([st + t, st + e, r, p.rate, p.hold, 1]); r += (e - t) / p.rate + p.hold; }); f += d; }); }
  const realAt = t => { for (const [a, b, r, rate] of realMap) if (t >= a && t < b) return r + (t - a) / rate; return PACE.realLen; };
  const caps = [], qs = [], keys = [];
  scenes.forEach(s => {
    (s.captions || []).forEach(([t, html, say], j, arr) => caps.push({ t: s.start + t, end: s.start + (arr[j + 1] ? arr[j + 1][0] : s.dur), html, say, scene: s.i }));
    (s.questions || []).forEach(q => qs.push({ ...q, T: s.start + q.at, scene: s.i, state: null }));
    (s.keys || []).forEach(k => keys.push({ T: Math.max(s.start, s.start + (k.at || 0) - 0.05), label: k.label || '', passed: false }));
  });
  qs.sort((a, b) => a.T - b.T);
  // mathematicians named in a caption get a profile card on screen while that line plays
  whoInCaptions(caps);

  /* DOM */
  host.innerHTML = '';
  const shell = mk('div', 'film-shell');
  shell.style.setProperty('--uc', UC);
  const stage = mk('div', 'film-stage');
  const cv2 = mk('canvas', 'film-cv'), cv3 = mk('canvas', 'film-cv film-cv3');
  const ovl = mk('div', 'film-ovl');
  const capEl = mk('div', 'film-cap');
  const chapEl = mk('div', 'film-chip');
  const qEl = mk('div', 'film-q'); qEl.hidden = true;
  const stepHint = mk('div', 'film-stephint', `<kbd>Space</kbd> next`); stepHint.hidden = true;
  const stepRing = mk('div', 'film-stepring');   // thin accent border that fades in while a beat waits
  const bigPlay = mk('button', 'film-bigplay', Icon('play', { size: 34 }) + '<span>Play the lesson</span>');
  const endEl = mk('div', 'film-end'); endEl.hidden = true;
  const keyEl = mk('div', 'film-key', `<span class="fk-tag">${Icon('target', { size: 14 })}Key idea</span><b class="fk-label"></b>`);
  const whoEl = mk('div', 'film-who');   // profile cards for the mathematicians the current line mentions
  stage.append(cv2, cv3, ovl, keyEl, chapEl, whoEl, capEl, stepRing, stepHint, qEl, endEl, bigPlay);

  const bar = mk('div', 'film-bar');
  bar.innerHTML = `<button class="fb-btn fb-play" title="Play / pause (space)">${Icon('play', { size: 18 })}</button>
      <div class="fb-track"><div class="fb-chapters">${scenes.map(s => `<i style="left:${s.start / TOTAL * 100}%;width:${s.dur / TOTAL * 100}%" data-title="${esc(s.title || '')}"></i>`).join('')}</div>
        <div class="fb-fill"></div>${qs.map((q, i) => `<b class="fb-qmark" data-q="${i}" style="left:${q.T / TOTAL * 100}%"></b>`).join('')}<div class="fb-knob"></div><div class="fb-tip" hidden></div></div>
      <button class="fb-btn fb-tog fb-q" title="Pause for check-in questions">${Icon('target', { size: 16 })}<span>Check-ins</span></button>
      <button class="fb-btn fb-tog fb-tr" title="Transcript">${Icon('book', { size: 16 })}</button>
      <span class="fb-setwrap"><button class="fb-btn fb-set" title="Settings" aria-expanded="false">${Icon('gear', { size: 16 })}</button>
        <div class="fb-setmenu" hidden><div class="fsm-head"><span class="kicker">Settings</span><span class="fb-time">0:00 / ${fmt(PACE.realLen)}</span></div>
      <button class="fb-btn fb-tog fb-step" title="Step mode: each beat waits for Space or a click, like a slideshow (s)">${Icon('arrow', { size: 15 })}<span>Step</span></button>
      <span class="fb-ccwrap"><button class="fb-btn fb-tog fb-cc" title="Captions (c)">CC</button>
        <div class="fb-ccmenu" hidden><div class="kicker">Captions</div>
          <div class="fc-row"><span>Size</span><div class="fc-seg fc-size">${[[0.85, 'S'], [1, 'M'], [1.2, 'L'], [1.4, 'XL']].map(([v, l]) => `<button data-v="${v}">${l}</button>`).join('')}</div></div>
          <div class="fc-row"><span>Style</span><div class="fc-seg fc-style"><button data-v="simple">Simple</button><button data-v="dynamic">Dynamic</button></div></div>
          <p class="fv-tip fc-tip"></p></div></span>
      <span class="fb-vwrap"><button class="fb-btn fb-tog fb-voice" title="Voiceover (n)">${Icon('wave', { size: 16 })}<span>Voiceover</span></button><button class="fb-btn fb-vset" title="Voice settings">${Icon('menu', { size: 14 })}</button>
        <div class="fb-vmenu" hidden><div class="kicker">Voiceover</div><label>Voice<select class="fv-voice"></select></label><label>Pace <input type="range" class="fv-rate" min="0.8" max="1.3" step="0.05"><span class="fv-rv"></span></label><button class="btn fv-test">${Icon('play', { size: 13 })} Test voice</button><p class="fv-tip fv-rec"></p><p class="fv-tip">The voice picked above reads any line without a recording.</p></div></span>
      <button class="fb-btn fb-speed" title="Playback speed">1×</button></div></span>
      <button class="fb-btn fb-fs" title="Full screen (f)">${Icon('expand', { size: 16 })}</button>`;
  const side = mk('aside', 'film-side');
  side.innerHTML = `<div class="fs-head"><span class="kicker">Moments</span></div><ol class="fs-chapters">${scenes.map(s => `<li data-s="${s.i}"><span class="n">${String(s.i + 1).padStart(2, '0')}</span><span class="t">${esc(s.title || 'Scene ' + (s.i + 1))}</span><span class="d">${fmt(realAt(s.start))}</span></li>`).join('')}</ol>
      <div class="fs-head fs-trh"><span class="kicker">Transcript</span></div><div class="fs-transcript">${caps.map((c, i) => `<p data-c="${i}"><span class="ts">${fmt(c.t)}</span><span>${c.html}</span></p>`).join('')}</div>`;
  const main = mk('div', 'film-main');
  main.append(stage, bar);
  shell.append(main, side);
  host.appendChild(shell);
  App.renderMath(side);

  /* engines */
  const p2 = new Plot2D(cv2, {});
  const p3 = new Plot3D(cv3, { autoRotate: false });
  p2.onDraw = () => render(); p3.onDraw = () => { if (curScene && curScene.kind === '3d') render(); };
  let userYaw = 0, userPitch = 0, lastYaw = null, lastPitch = null;

  /* state */
  let T = 0, playing = false, raf = 0, lastNow = 0, curScene = null, sceneNodes = [], capIdx = -1, ended = false, lastSave = 0;
  let speaking = false, holdUntil = 0, held = false, started = false;
  // stepHeldIdx: the line step mode already paused after (so it pauses once per line)
  // spokenMax: lines up to this index have been narrated in full, so nothing makes them replay unless you go back
  let stepHeldIdx = -1, spokenMax = -1, hintTimer = 0;
  let dwellIdx = -1, dwell = 0, keyHold = 0, slowUntil = -1;
  const capAt = t => { for (let k = caps.length - 1; k >= 0; k--) if (caps[k].t <= t + 1e-6) return t < caps[k].end ? k : -1; return -1; };

  function fmt(s) { s = Math.max(0, Math.floor(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
  const sceneAt = t => scenes.find(s => t < s.start + s.dur) || scenes[scenes.length - 1];

  /* ---------- per-scene overlay nodes (TeX / notes / titles / boards) ---------- */
  function buildScene(s) {
    ovl.innerHTML = ''; sceneNodes = [];
    userYaw = 0; userPitch = 0; lastYaw = null;
    cv3.style.display = s.kind === '3d' ? 'block' : 'none';
    cv2.style.display = s.kind === '3d' ? 'none' : 'block';
    if (s.kind === 'title') {
      const n = mk('div', 'fo-title', `${s.kicker ? `<div class="kicker">${s.kicker}</div>` : ''}<h2>${s.heading || ''}</h2>${s.sub ? `<p>${s.sub}</p>` : ''}`);
      ovl.appendChild(n); sceneNodes.push({ n, it: { at: 0 }, kind: 'title' });
    }
    if (s.kind === 'board') {
      const wrap = mk('div', 'fo-board' + (s.align === 'left' ? ' left' : ''));
      (s.lines || []).forEach(([t, tex, note]) => {
        const n = mk('div', 'fo-line', `<div class="m">$$${tex}$$</div>${note ? `<div class="nt">${note}</div>` : ''}`);
        wrap.appendChild(n); sceneNodes.push({ n, it: { at: t }, kind: 'line' });
      });
      if (s.heading) wrap.prepend(mk('div', 'kicker', s.heading));
      ovl.appendChild(wrap);
    }
    (s.items || []).forEach(it => {
      if (it.type !== 'tex' && it.type !== 'note') return;
      const n = mk('div', 'fo-item fo-' + it.type + ' size-' + (it.size || 'md') + (it.xy || it.xyz ? ' fo-anchored' : ''),
        it.type === 'tex' ? `$${it.display === false ? '' : '\\displaystyle '}${it.tex}$` : `${it.kicker ? `<div class="kicker">${it.kicker}</div>` : ''}<div>${it.html}</div>`);
      n.style.color = it.color ? col(it.color) : '';
      if (it.type === 'note') n.style.setProperty('--nc', col(it.color || 'u'));
      ovl.appendChild(n); sceneNodes.push({ n, it, kind: it.type });
    });
    App.renderMath(ovl);
    chapEl.innerHTML = `<span>${String(s.i + 1).padStart(2, '0')}</span>${esc(s.title || '')}`;
    side.querySelectorAll('.fs-chapters li').forEach(li => li.classList.toggle('on', +li.dataset.s === s.i));
  }
  const safe = { capTop: 0, chipR: 0, chipB: 0 };
      /* ---------- dynamic captions: find the emptiest part of the frame and set the line there ---------- */
    let capDirty = false;
    const occCv = document.createElement('canvas'), GX = 64, GY = 36; occCv.width = GX; occCv.height = GY;
    const occCtx = occCv.getContext('2d', { willReadFrequently: true });
    function applyCapPrefs() {
      stage.style.setProperty('--cap-scale', prefs.capSize || 1);
      stage.classList.toggle('cap-dyn', prefs.capStyle === 'dynamic');
      if (prefs.capStyle !== 'dynamic') { capEl.style.transform = ''; capEl.style.width = ''; capEl.style.removeProperty('--cap-fit'); }
    }
    /* what is on screen: canvas ink (1) and overlay text, titles, equations, labels (2), on a coarse grid.
       cost(x, y, w, h) scores how much a box at stage coordinates would cover. */
    function occGrid(s, tEnd, extra, tight) {   // tight: mark each board line's own text rather than the whole board
      const W = stage.clientWidth, H = stage.clientHeight, cw = W / GX, chh = H / GY;
      const occ = new Uint8Array(GX * GY);
      // ink already drawn on the canvas (curves, surfaces, shapes); faint grid lines stay below the threshold
      const src = s.kind === '3d' ? cv3 : cv2;
      if (s.kind !== 'title' && src.width) {
        occCtx.clearRect(0, 0, GX, GY); occCtx.drawImage(src, 0, 0, GX, GY);
        const d = occCtx.getImageData(0, 0, GX, GY).data;
        for (let i = 0; i < GX * GY; i++) { const m = Math.max(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]) * d[i * 4 + 3] / 255; if (m > 34) occ[i] = 1; }
      }
      const sr = stage.getBoundingClientRect();
      const mark = (r, pad) => {
        const x0 = Math.max(0, Math.floor((r.left - sr.left - pad) / cw)), x1 = Math.min(GX - 1, Math.floor((r.right - sr.left + pad) / cw));
        const y0 = Math.max(0, Math.floor((r.top - sr.top - pad) / chh)), y1 = Math.min(GY - 1, Math.floor((r.bottom - sr.top + pad) / chh));
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) occ[y * GX + x] = 2;
      };
      // overlays on screen now, or arriving before this line ends
      for (const o of sceneNodes) {
        const showing = +(o.n.style.opacity || 0) > 0.05;
        const soon = o.kind === 'line' ? o.it.at <= tEnd : o.kind !== 'title' && vis(o.it, tEnd) > 0.05;
        if (!(showing || soon || o.kind === 'title')) continue;
        if (o.kind === 'line' && tight) { const b = o.n.closest('.fo-board'); for (const el of b ? b.children : [o.n]) { const rg = document.createRange(); rg.selectNodeContents(el); const r = rg.getBoundingClientRect(); if (r.width) mark(r, 10); } }
        else mark((o.kind === 'line' && o.n.closest('.fo-board')) ? o.n.closest('.fo-board').getBoundingClientRect() : o.n.getBoundingClientRect(), 10);
      }
      mark(chapEl.getBoundingClientRect(), 8);
      for (const el of extra) if (el) mark(el.getBoundingClientRect(), 8);
      // dilate canvas ink a little so text keeps clear of lines
      const ink = occ.slice();
      for (let y = 0; y < GY; y++) for (let x = 0; x < GX; x++) if (ink[y * GX + x] === 1) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < GX && Y < GY && !occ[Y * GX + X]) occ[Y * GX + X] = 1; }
      const cost = (x, y, w, h) => {
        let c = 0; const x0 = Math.max(0, Math.floor(x / cw)), x1 = Math.min(GX - 1, Math.floor((x + w) / cw)), y0 = Math.max(0, Math.floor(y / chh)), y1 = Math.min(GY - 1, Math.floor((y + h) / chh));
        for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) c += occ[Y * GX + X] === 2 ? 3 : occ[Y * GX + X];
        return c;
      };
      return { cost, W, H };
    }
    function placeCaption(s, ci) {
      applyCapPrefs();
      if (prefs.capStyle !== 'dynamic' || ci < 0 || !capEl.firstElementChild) return;
      const W = stage.clientWidth, H = stage.clientHeight, sr = stage.getBoundingClientRect();
      const { cost } = occGrid(s, caps[ci].end - s.start, []);
      const m = W * 0.04, top = (chapEl.getBoundingClientRect().bottom - sr.top) + H * 0.03, bot = H - H * 0.05;
      // candidate areas: [x, width, vertical anchor]
      const C = [
        [m, W - 2 * m, 'bottom'], [m, W * 0.5, 'bottom'], [W * 0.5 - m, W * 0.5, 'bottom'],
        [m, W - 2 * m, 'top'], [m, W * 0.48, 'top'], [W * 0.52 - m, W * 0.48, 'top'],
        [m, W * 0.32, 'top'], [W * 0.68 - m, W * 0.32, 'top'], [m, W * 0.32, 'bottom'], [W * 0.68 - m, W * 0.32, 'bottom'],
        [m, W * 0.32, 'middle'], [W * 0.68 - m, W * 0.32, 'middle'],
      ];
      let best = null;
      for (const fit of [1, 0.88, 0.76]) {
        capEl.style.setProperty('--cap-fit', fit);
        C.forEach(([x, w, v], idx) => {
          capEl.style.width = w + 'px';
          const h = capEl.offsetHeight; if (h > H * 0.72) return;
          const y = v === 'bottom' ? bot - h : v === 'top' ? top : (H - h) / 2;
          if (y < top - 1 || y + h > bot + 1) return;
          const sc = cost(x, y, w, h) * 10 + (1 - fit) * 60 + idx * 0.6 + (h / H) * 6;
          if (!best || sc < best.sc) best = { sc, x, y, w, fit };
        });
        if (best && best.sc < 12) break;   // found clear space at this size
      }
      if (!best) best = { x: m, y: bot - 60, w: W - 2 * m, fit: 0.7 };
      capEl.style.setProperty('--cap-fit', best.fit); capEl.style.width = best.w + 'px';
      capEl.style.transform = `translate(${Math.round(best.x)}px, ${Math.round(best.y)}px)`;
      capEl.classList.remove('cap-in'); void capEl.offsetWidth; capEl.classList.add('cap-in');
    }
    new ResizeObserver(() => { capDirty = true; }).observe(stage);

  function placeOverlay(s, t) {
    const W = stage.clientWidth, H = stage.clientHeight;
    { const sr = stage.getBoundingClientRect(), sp = capEl.firstElementChild, cr = sp && sp.textContent.trim() && prefs.cc && prefs.capStyle !== 'dynamic' ? sp.getBoundingClientRect() : null, ch = chapEl.getBoundingClientRect();
      safe.capTop = cr ? Math.min(cr.top - sr.top, H * 0.86) : H * 0.9; safe.chipR = ch.right - sr.left; safe.chipB = ch.bottom - sr.top; }
    for (const o of sceneNodes) {
      if (o.kind === 'title') { o.n.style.opacity = !started && T === 0 ? 1 : clamp(Math.min(t / 0.8, (s.dur - t) / 0.6)); continue; }
      if (o.kind === 'line') {
        const a = o.it.at, on = t >= a;
        const later = (s.lines || []).filter(l => l[0] <= t).length;
        o.n.style.opacity = on ? (sceneNodes.filter(x => x.kind === 'line' && x.it.at <= t).pop() === o ? 1 : 0.42) : 0;
        o.n.style.transform = on ? 'none' : 'translateY(10px)';
        void later; continue;
      }
      const it = o.it, a = vis(it, t);
      o.n.style.opacity = a;
      let x, y;
      if (it.xy && s.kind !== '3d') { const p = V(it.xy, t); x = p2.X(p[0]); y = p2.Y(p[1]); }
      else if (it.xyz && s.kind === '3d') { const P = p3.project(V(it.xyz, t)); x = P[0]; y = P[1]; }
      else { const p = V(it.pos || [0.5, 0.15], t); x = p[0] * W; y = p[1] * H; }
      const ax = it.anchor || 'center';
      // safe area: keep overlays inside the frame, above the caption strip and clear of the chapter label
      const w = o.n.offsetWidth, h = o.n.offsetHeight, pad = W * 0.02;
      let Lx = x - (ax === 'left' ? 0 : ax === 'right' ? w : w / 2), Ty = y - h / 2;
      if (a > 0.01 && w < W - 2 * pad) {
        Lx = Math.min(Math.max(Lx, pad), W - w - pad);
        Ty = Math.min(Math.max(Ty, pad), safe.capTop - h - 6);
        if (Lx < safe.chipR + 8 && Ty < safe.chipB + 6) Ty = safe.chipB + 6;
      }
      o.n.style.transform = `translate(${Lx}px, ${Ty}px) translateY(${(1 - a) * 8}px)`;
    }
  }

  /* ---------- drawing ---------- */
  function setView2(s, t) {
    const v = V(s.view || [-5, 5, -4, 4], t);
    p2.xmin = v[0]; p2.xmax = v[1]; p2.ymin = v[2]; p2.ymax = v[3];
    if (s.equal) {
      const cx = (v[0] + v[1]) / 2, cy = (v[2] + v[3]) / 2, sc = Math.max((v[1] - v[0]) / p2.w, (v[3] - v[2]) / p2.h);
      p2.vx0 = cx - sc * p2.w / 2; p2.vx1 = cx + sc * p2.w / 2; p2.vy0 = cy - sc * p2.h / 2; p2.vy1 = cy + sc * p2.h / 2;
    } else { p2.vx0 = v[0]; p2.vx1 = v[1]; p2.vy0 = v[2]; p2.vy1 = v[3]; }
  }
  function draw2(s, t) {
    const c = p2.ctx;
    p2.clear('#070a13');
    if (s.kind === '2d') { setView2(s, t); c.save(); c.globalAlpha = s.grid === false ? 0 : clamp(t / 0.8); p2.grid({ piX: s.piX, labels: s.labels !== false }); c.restore(); }
    else { setView2({ view: [-8, 8, -4.5, 4.5] }, t); c.save(); c.globalAlpha = 0.35; p2.grid({ labels: false, axes: false }); c.restore(); }
    for (const it of s.items || []) {
      const a = vis(it, t); if (a <= 0.001) continue;
      c.save(); c.globalAlpha = a * (it.alpha ?? 1);
      try { item2(it, t); } catch (e) { /* keep the film running */ }
      c.restore();
    }
  }
  function item2(it, t) {
    const C = col(it.color), tp = prog(it.trace, t);
    switch (it.type) {
      case 'fn': {
        const f = fnOf(it, t), a = V(it.from, t) ?? p2.vx0, b = V(it.to, t) ?? p2.vx1, end = a + (b - a) * tp;
        if (end > a + 1e-9) p2.fn(f, C, { from: a, to: end, width: it.width || 2.6, dash: it.dash, glowSize: 7 });
        if (it.trace && tp < 1 && tp > 0 && isFinite(f(end))) p2.dot(end, f(end), C, 5, { glow: 18 });
        if (it.label) { const lx = V(it.label.x, t) ?? (a + (b - a) * 0.85); const ly = f(lx); if (isFinite(ly)) p2.text(it.label.text, lx, ly, C, { dx: 8, dy: -10, font: '500 13px "JetBrains Mono", monospace' }); }
        break;
      }
      case 'param': case 'polar': {
        const tr = V(it.t || [0, 2 * Math.PI], t), end = tr[0] + (tr[1] - tr[0]) * tp;
        let fx, fy;
        if (it.type === 'polar') { const r = compile(it.r, ['t']); fx = u => r(u) * Math.cos(u); fy = u => r(u) * Math.sin(u); }
        else { fx = compile(it.x, ['t']); fy = compile(it.y, ['t']); }
        if (end > tr[0]) p2.param(fx, fy, tr[0], end, C, { width: it.width || 2.6, dash: it.dash, samples: 500 });
        if (it.trace && tp > 0 && tp < 1) p2.dot(fx(end), fy(end), C, 5, { glow: 18 });
        break;
      }
      case 'dot': {
        const x = V(it.x, t), y = it.f ? fnOf(it, t)(x) : V(it.y, t);
        if (!isFinite(x) || !isFinite(y)) break;
        if (it.drop) { p2.line(x, 0, x, y, rgba(C, 0.6) || C, { dash: [4, 4] }); }
        p2.dot(x, y, C, it.r || 5.5, { hollow: it.hollow });
        if (it.label) p2.text(typeof it.label === 'string' ? it.label : '', x, y, C, { dx: 10, dy: -10, font: '500 13px "JetBrains Mono", monospace' });
        if (it.coords) p2.text(`(${(+x).toFixed(2)}, ${(+y).toFixed(2)})`, x, y, 'rgba(230,233,245,.75)', { dx: 10, dy: 18, font: '500 12px "JetBrains Mono", monospace' });
        break;
      }
      case 'tangent': {
        const f = fnOf(it, t), x = V(it.x, t), y = f(x), m = deriv(f, x);
        if (!isFinite(y) || !isFinite(m)) break;
        const L = V(it.len, t) ?? 2.2, k = L / Math.sqrt(1 + m * m);
        p2.line(x - k, y - m * k, x + k, y + m * k, C, { width: 2.2, glow: true });
        p2.dot(x, y, C, 5.5);
        if (it.showSlope !== false) p2.text(`slope ${m.toFixed(2)}`, x, y, C, { dx: 12, dy: 22, font: '500 12px "JetBrains Mono", monospace' });
        break;
      }
      case 'secant': {
        const f = fnOf(it, t), x = V(it.x, t), h = V(it.h, t), y1 = f(x), y2 = f(x + h), m = (y2 - y1) / h;
        if (![y1, y2, m].every(isFinite)) break;
        const ext = (p2.vx1 - p2.vx0);
        p2.line(x - ext, y1 - m * ext, x + ext, y1 + m * ext, rgba(C, 0.85) || C, { width: 1.8 });
        p2.line(x, y1, x + h, y1, 'rgba(230,233,245,.45)', { dash: [4, 4] }); p2.line(x + h, y1, x + h, y2, 'rgba(230,233,245,.45)', { dash: [4, 4] });
        p2.dot(x, y1, C, 5); p2.dot(x + h, y2, C, 5);
        if (it.showSlope !== false) p2.text(`slope ${m.toFixed(3)}`, x + h, y2, C, { dx: 10, dy: -10, font: '500 12px "JetBrains Mono", monospace' });
        break;
      }
      case 'area': {
        const f = fnOf(it, t), g = it.g ? fnOf({ f: it.g, params: it.params }, t) : null;
        const a = V(it.a, t), b = V(it.b, t), sp = prog(it.sweep, t), bb = a + (b - a) * sp;
        if (bb > a) p2.fillBetween(f, g, a, bb, rgba(C, it.opacity ?? 0.22));
        if (it.edges !== false && bb > a) { p2.line(a, 0, a, f(a), rgba(C, 0.6), { dash: [3, 4] }); p2.line(bb, g ? g(bb) : 0, bb, f(bb), rgba(C, 0.6), { dash: [3, 4] }); }
        break;
      }
      case 'riemann': {
        const f = fnOf(it, t), a = V(it.a, t), b = V(it.b, t), n = Math.max(1, Math.round(V(it.n, t))), dx = (b - a) / n, rule = it.rule || 'left';
        const shown = Math.ceil(n * tp);
        for (let i = 0; i < shown; i++) {
          const x0 = a + i * dx, xs = rule === 'right' ? x0 + dx : rule === 'mid' ? x0 + dx / 2 : x0, h = f(xs);
          if (!isFinite(h)) continue;
          p2.rect(x0, Math.min(0, h), dx, Math.abs(h), rgba(C, 0.2), rgba(C, 0.75));
        }
        if (it.sum !== false) { let S = 0; for (let i = 0; i < n; i++) { const x0 = a + i * dx, xs = rule === 'right' ? x0 + dx : rule === 'mid' ? x0 + dx / 2 : x0; S += f(xs) * dx; } p2.label(`n = ${n}   sum ≈ ${S.toFixed(4)}`, 16, p2.h - 18, C, { font: '500 12px "JetBrains Mono", monospace' }); }
        break;
      }
      case 'line': case 'arrow': case 'seg': {
        const A = V(it.from, t), B0 = V(it.to, t), B = [A[0] + (B0[0] - A[0]) * tp, A[1] + (B0[1] - A[1]) * tp];
        if (it.type === 'arrow') p2.arrow(A[0], A[1], B[0], B[1], C, { width: it.width || 2.4, glow: true });
        else if ((it.width || 0) > 3 && !it.dash) {
          // span highlight (a domain, range or interval): a crisp round-ended line at curve weight, no glow
          const c = p2.ctx, X1 = p2.X(A[0]), Y1 = p2.Y(A[1]), X2 = p2.X(B[0]), Y2 = p2.Y(B[1]);
          c.save(); c.lineCap = 'round'; c.strokeStyle = C;
          c.lineWidth = 3; c.beginPath(); c.moveTo(X1, Y1); c.lineTo(X2, Y2); c.stroke(); c.restore();
        }
        else p2.line(A[0], A[1], B[0], B[1], C, { width: it.width || 1.8, dash: it.dash, glow: it.glow });
        break;
      }
      case 'vline': { const x = V(it.x, t); p2.line(x, p2.vy0, x, p2.vy1, C, { dash: it.dash || [5, 5], width: 1.4 }); break; }
      case 'hline': { const y = V(it.y, t); p2.line(p2.vx0, y, p2.vx1, y, C, { dash: it.dash || [5, 5], width: 1.4 }); break; }
      case 'label': { const p = V(it.xy, t); p2.text(it.text, p[0], p[1], C, { align: it.align || 'left', font: it.font || '500 13px "JetBrains Mono", monospace' }); break; }
      case 'field': {
        const P = compile(it.P, ['x', 'y']), Q = compile(it.Q, ['x', 'y']), d = it.step || 1, sc = V(it.scale, t) ?? 0.35;
        for (let x = Math.ceil(p2.vx0 / d) * d; x <= p2.vx1; x += d) for (let y = Math.ceil(p2.vy0 / d) * d; y <= p2.vy1; y += d) {
          const u = P(x, y), v = Q(x, y), m = Math.hypot(u, v); if (!isFinite(m) || m < 1e-9) continue;
          const k = sc * d * Math.min(1, 0.4 + m / (it.norm || 3)) / m;
          p2.arrow(x, y, x + u * k * tp, y + v * k * tp, rgba(C, 0.75), { width: 1.4, head: 6 });
        }
        break;
      }
      case 'poly': { const pts = V(it.points, t); p2.poly(pts, rgba(C, it.opacity ?? 0.18), C, 1.6); break; }
      case 'circle': { const c0 = V(it.c, t), r = V(it.r, t); p2.param(u => c0[0] + r * Math.cos(u), u => c0[1] + r * Math.sin(u), 0, 2 * Math.PI * tp, C, { width: 2.2, dash: it.dash }); break; }
    }
  }
  function draw3(s, t) {
    p3.range = s.range || 3; p3.zScale = s.zScale ?? 1;
    const cam = s.camera || {};
    // keep any drag the viewer does as an offset on top of the scripted camera
    if (lastYaw !== null) { userYaw += p3.yaw - lastYaw; userPitch += p3.pitch - lastPitch; }
    const spin = (cam.spin ?? 0.12) * t;
    p3.yaw = (V(cam.yaw, t) ?? -0.7) + spin + userYaw;
    p3.pitch = clamp((V(cam.pitch, t) ?? 0.5) + userPitch, -0.2, 1.5);
    p3.zoom = V(cam.zoom, t) ?? 1;
    lastYaw = p3.yaw; lastPitch = p3.pitch;
    p3.begin();
    if (s.axes !== false) p3.axes(s.range || 3, { floor: s.floor !== false });
    for (const it of s.items || []) {
      const a = vis(it, t); if (a <= 0.001 || it.type === 'tex' || it.type === 'note') continue;
      try { item3(it, t, a); } catch (e) { }
    }
    p3.end('#070a13');
  }
  function item3(it, t, a) {
    const C = col(it.color), tp = prog(it.trace || it.grow, t);
    switch (it.type) {
      case 'surface': {
        const names = Object.keys(it.params || {}), F = compile(it.f, ['x', 'y', ...names]), vals = names.map(n => V(it.params[n], t));
        const d = V(it.domain || [-2, 2, -2, 2], t), g = it.grow ? tp : 1;
        p3.surface((x, y) => F(x, y, ...vals) * g, d[0], d[1], d[2], d[3], it.n || 30, { alpha: (it.opacity ?? 0.9) * a, clip: it.clip, color: it.color && it.color !== 'map' ? hexRGB(C) : null, zmin: it.zmin, zmax: it.zmax });
        break;
      }
      case 'psurface': {
        const X = compile(it.x, ['u', 'v']), Y = compile(it.y, ['u', 'v']), Z = compile(it.z, ['u', 'v']), u = V(it.u, t), v = V(it.v, t);
        const vEnd = v[0] + (v[1] - v[0]) * (it.grow ? tp : 1);
        if (vEnd > v[0]) p3.psurface((uu, vv) => [X(uu, vv), Y(uu, vv), Z(uu, vv)], u[0], u[1], v[0], vEnd, it.n || 26, it.n || 26, { color: hexRGB(C), alpha: (it.opacity ?? 0.8) * a, wire: true });
        break;
      }
      case 'curve3d': {
        const X = compile(it.x, ['t']), Y = compile(it.y, ['t']), Z = compile(it.z, ['t']), r = V(it.t, t), end = r[0] + (r[1] - r[0]) * tp, N = 160, pts = [];
        for (let i = 0; i <= N; i++) { const u = r[0] + (end - r[0]) * i / N; pts.push([X(u), Y(u), Z(u)]); }
        p3.polyline(pts, C, it.width || 2.6, { glow: true, alpha: a });
        if (it.trace && tp > 0 && tp < 1) p3.point(pts[N], C, 5);
        break;
      }
      case 'vector3d': case 'seg3d': {
        const A = V(it.from || [0, 0, 0], t), B0 = V(it.to, t), B = lerp(A, B0, tp);
        if (it.type === 'vector3d') p3.arrow(A, B, C, it.width || 3, { alpha: a }); else p3.seg(A, B, C, it.width || 2, { dash: it.dash, alpha: a });
        if (it.label) p3.label(lerp(A, B, 1.1), it.label, C);
        break;
      }
      case 'point3d': { const P = V(it.p, t); p3.point(P, C, it.r || 5, it.label); if (it.drop) p3.seg(P, [P[0], P[1], 0], 'rgba(230,233,245,.4)', 1, { dash: [4, 4] }); break; }
      case 'box3d': { const b = V(it.box, t); p3.box(b[0], b[1], b[2], b[3], b[4], b[5] * (it.grow ? tp : 1), hexRGB(C), (it.opacity ?? 0.7) * a); break; }
      case 'field3d': {
        const P = compile(it.P, ['x', 'y', 'z']), Q = compile(it.Q, ['x', 'y', 'z']), R = compile(it.R, ['x', 'y', 'z']), r = it.extent || 2, d = it.step || 1, sc = it.scale || 0.3;
        for (let x = -r; x <= r + 1e-9; x += d) for (let y = -r; y <= r + 1e-9; y += d) for (let z = (it.flat ? 0 : -r); z <= (it.flat ? 0 : r) + 1e-9; z += d) {
          const v = [P(x, y, z), Q(x, y, z), R(x, y, z)], m = Math.hypot(...v); if (!isFinite(m) || m < 1e-9) continue;
          const k = sc * d / Math.max(1, m) * tp; p3.arrow([x, y, z], [x + v[0] * k, y + v[1] * k, z + v[2] * k], C, 1.4, { alpha: a * 0.8, head: 6 });
        }
        break;
      }
    }
  }
  function hexRGB(h) { if (!h || h[0] !== '#') return [79, 227, 184]; const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }

  function render() {
    const s = sceneAt(T), t = T - s.start;
    if (s !== curScene) { curScene = s; buildScene(s); }
    if (s.kind === '3d') draw3(s, t); else draw2(s, t);
    // scene cross-fade: dip to the background at scene edges
    const poster = !started && T === 0;   // before first play, show the opening card fully
    const edge = poster ? 1 : Math.min(t / 0.5, (s.dur - t) / 0.5, 1);
    stage.style.setProperty('--dip', String(1 - clamp(edge)));
    // captions
    const ci = caps.findIndex(c => T >= c.t && T < c.end);
    if (ci !== capIdx) {
      capIdx = ci;
      capEl.innerHTML = ci >= 0 ? `<span>${capHtml(ci)}</span>` : ''; capDirty = true;
      if (Terms) Terms.hide();
      showWho(ci >= 0 ? caps[ci].who : []);
      side.querySelectorAll('.fs-transcript p').forEach(p => p.classList.toggle('on', +p.dataset.c === ci));
      const on = side.querySelector('.fs-transcript p.on'); if (on && side.classList.contains('show-tr')) on.scrollIntoView({ block: 'nearest' });
      if (ci > spokenMax && prefs.narrate && playing) speak(caps[ci].html, caps[ci].say);
    }
    capEl.classList.toggle('off', !prefs.cc || ci < 0);
    placeOverlay(s, t);   // after captions, so the safe area knows where the caption sits
      if (capDirty) { capDirty = false; placeCaption(s, ci); }
    if (whoKey) { const now = performance.now(); if (whoDirty || now - whoCheck > 400) { placeWho(whoDirty); whoDirty = false; whoCheck = now; } }
    // UI
    $('.fb-time', bar).textContent = `${fmt(realAt(T))} / ${fmt(PACE.realLen)}`;
    const pct = T / TOTAL * 100;
    $('.fb-fill', bar).style.width = pct + '%'; $('.fb-knob', bar).style.left = pct + '%';
  }

  /* ---------- people on screen ---------- */
  let whoKey = '';
  function showWho(ids) {
    const k = (ids || []).join(',');
    if (k === whoKey) return; whoKey = k;
    whoEl.classList.remove('on', 'placed'); whoPos = null;
    if (!k) { whoEl.innerHTML = ''; return; }
    whoEl.innerHTML = ids.map(id => { const p = CJ.people[id] || { name: id };
      const yrs = [yearStr(p.born), yearStr(p.died)].filter(Boolean).join(' – ');
      return `<button class="fw-card" data-p="${id}" aria-label="Open ${esc(p.name)}'s profile">
        <span class="fw-av">${Portrait ? Portrait(id, { badge: false }) : ''}</span>
        <span class="fw-id"><b>${esc(p.name)}</b><i>${yrs}</i></span>
        <span class="fw-pop"><b class="fw-pname">${esc(p.name)}${yrs ? ` <i>${yrs}</i>` : ''}</b><span class="fw-title">${esc(p.title || '')}</span>${p.place ? `<span class="fw-place">${esc(p.place)}</span>` : ''}<span class="fw-open">Open profile ${Icon('arrow', { size: 11 })}</span></span>
      </button>`; }).join('');
    whoEl.querySelectorAll('.fw-card').forEach(b => b.onclick = e => { e.stopPropagation(); if (playing) pause(); App.showPerson(b.dataset.p); });
    whoDirty = true;   // render() places it clear of everything on screen, then fades it in
  }
  /* find a spot for the cards that covers nothing: no curve, surface, title, equation, label or caption.
     Full cards first; if no corner or edge is clear, a portrait-only badge (name on hover). Re-checked while
     the line plays, and moved only if something new appears under it. */
  let whoDirty = false, whoCheck = 0, whoPos = null;
  function placeWho(force) {
    const s = curScene; if (!s || !whoKey) return;
    const tEnd = capIdx >= 0 ? caps[capIdx].end - s.start : 0;
    const sp = capEl.firstElementChild, capSpan = prefs.cc && sp && sp.textContent.trim() ? sp : null;
    const { cost, W, H } = occGrid(s, tEnd, [capSpan], true);
    if (!force && whoPos && cost(whoPos.x, whoPos.y, whoPos.w, whoPos.h) === 0) return;
    const sr = stage.getBoundingClientRect(), pad = Math.max(10, W * 0.014), chipB = chapEl.getBoundingClientRect().bottom - sr.top;
    let best = null;
    for (const mini of [false, true]) {
      whoEl.classList.toggle('mini', mini);
      const w = whoEl.offsetWidth, h = whoEl.offsetHeight;
      const spots = [[W - w - pad, pad], [W - w - pad, H - h - pad], [pad, chipB + 8], [pad, H - h - pad], [W - w - pad, (H - h) / 2], [pad, (H - h) / 2], [(W - w) / 2, pad], [(W - w) / 2, H - h - pad], [W * 0.75 - w / 2, pad], [W * 0.75 - w / 2, H - h - pad], [W * 0.25 - w / 2, chipB + 8], [W * 0.25 - w / 2, H - h - pad]].filter(([x]) => x >= pad - 1 && x + w <= W - pad + 1);
      spots.forEach(([x, y], k) => { const c = cost(x, y, w, h), sc = c * 10 + k * 0.5 + (mini ? 4 : 0); if (!best || sc < best.sc) best = { sc, c, x, y, w, h, mini }; });
      if (best && best.c === 0 && !best.mini) break;
    }
    if (!best) return;
    whoEl.classList.toggle('mini', best.mini);
    whoEl.classList.toggle('al-left', best.x + best.w / 2 < W / 2);
    whoEl.classList.toggle('up', best.y + best.h / 2 > H / 2);
    whoEl.style.setProperty('--wx', Math.round(best.x) + 'px'); whoEl.style.setProperty('--wy', Math.round(best.y) + 'px');
    if (force) whoEl.classList.add('placed');
    whoPos = best;
    requestAnimationFrame(() => whoEl.classList.add('on'));
  }

  /* ---------- narration ---------- */
  function pickVoice() { const L = voiceList(); return L.find(v => v.name === prefs.voice) || L[0] || null; }
  // Saved ElevenLabs clips (audio/vo/, made by scripts/voiceover.mjs) are preferred; the browser's voice reads any line without one.
  const VO = VO_MANIFEST && VO_MANIFEST.clips ? VO_MANIFEST : null;
  const clipFor = text => { if (!VO) return null; const k = SpeechText.clipKey(text, VO.voice, VO.model); return k in VO.clips ? k : null; };
  // parked: a clip paused mid-line (term lookup, check-in, tab switch); play() resumes it instead of restarting the line
  let audio = null, speakSeq = 0, parked = null;
  function stopSpeech() {
    parked = null; speakSeq++;
    if (audio) { audio.onended = audio.onerror = null; audio.pause(); audio = null; }
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    speaking = false;
  }
  function speakBrowser(text, seq, done) {
    if (!('speechSynthesis' in window)) { speaking = false; return; }
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = Math.min(1.8, (prefs.rate || 1) * prefs.speed); u.pitch = 1;
    u.onend = () => done ? done() : (seq === speakSeq && (speaking = false));
    u.onerror = () => { if (seq === speakSeq) speaking = false; };
    speechSynthesis.speak(u);
  }
  function speak(html, say) {
    stopSpeech();
    const text = speakable(html, say), seq = speakSeq, key = clipFor(text), idx = capIdx;
    const done = () => { if (seq === speakSeq) { speaking = false; if (idx >= 0 && caps[idx] && speakable(caps[idx].html, caps[idx].say) === text) spokenMax = Math.max(spokenMax, idx); } };
    if (!text) return;
    speaking = true; holdUntil = performance.now() + 15000;
    if (key) {
      const a = audio = new Audio(`${import.meta.env.BASE_URL}audio/vo/${key}.mp3`);
      a.playbackRate = Math.min(2, (prefs.rate || 1) * prefs.speed);
      holdUntil = performance.now() + ((VO.clips[key] || 8) / a.playbackRate + 4) * 1000;
      a.onended = () => { if (seq === speakSeq) audio = null; done(); };
      a.onerror = () => { if (seq === speakSeq) { audio = null; speakBrowser(text, seq, done); } };   // file missing → built-in voice
      a.play().catch(() => { if (seq === speakSeq && audio === a) { audio = null; speakBrowser(text, seq, done); } });
    } else speakBrowser(text, seq, done);
  }

  /* ---------- playback ---------- */
  function tick(now) {
    raf = 0;
    if (!playing) return;
    const realDt = Math.min(0.1, (now - lastNow) / 1000) * prefs.speed; lastNow = now;
    const ci = capAt(T), pc = ci >= 0 ? PACE.lines[ci] : null;
    if (ci !== dwellIdx) { dwellIdx = ci; dwell = 0; }
    let next = T + realDt * (pc ? pc.rate : 1);
    // pacing: hold at the end of a line until it has had its calm reading time
    if (pc && pc.hold > 0 && next >= caps[ci].end - 1e-3 && dwell < pc.hold) { next = caps[ci].end - 1e-3; dwell += realDt; }
    // narration: hold at the end of a caption until the voice finishes
    if (prefs.narrate && speaking && capIdx >= 0 && next >= caps[capIdx].end && performance.now() < holdUntil) next = caps[capIdx].end - 1e-3;
    if (next < T) next = T;   // holds stop time; they never step it backwards (that re-triggered the previous line)
    // step mode: finish this beat's animation, then wait for the viewer
    if (prefs.step && !(prefs.narrate && speaking) && capIdx >= 0 && stepHeldIdx !== capIdx && next >= caps[capIdx].end - 2e-3) {
      const q = prefs.questions && qs.find(q => !q.state && q.T > T - 1e-6 && q.T <= caps[capIdx].end);
      if (!q) { stepHeldIdx = capIdx; T = Math.max(T, caps[capIdx].end - 2e-3); render(); hold(); return; }
    }
    // key moments: a short breather before a hard idea
    if (keyHold > 0) { keyHold -= realDt; if (keyHold > 0) { raf = requestAnimationFrame(tick); return; } stage.classList.remove('key-on'); slowUntil = T + 6; }
    { const k = keys.find(k => !k.passed && k.T > T - 1e-6 && k.T <= next);
      if (k) { k.passed = true; T = k.T; render(); $('.fk-label', keyEl).textContent = k.label; stage.classList.add('key-on'); keyHold = 1.8; raf = requestAnimationFrame(tick); return; } }
    if (T < slowUntil) next = T + (next - T) * 0.8;
    // check-in questions
    if (prefs.questions) {
      const q = qs.find(q => !q.state && q.T > T - 1e-6 && q.T <= next);
      if (q) { T = q.T; render(); ask(q); return; }
    }
    T = next;
    if (T >= TOTAL) { T = TOTAL - 1e-3; render(); finish(); return; }
    render();
    if (now - lastSave > 3000) { lastSave = now; Progress.filmProgress(L.id, T / TOTAL); }
    raf = requestAnimationFrame(tick);
  }
  function hold() {
    held = true; pause();
    if (T >= TOTAL - 0.01) { unhold(); finish(); return; }
    stage.classList.add('step-wait');   // the border fades in first; the hint only if the viewer is still waiting
    clearTimeout(hintTimer); hintTimer = setTimeout(() => { if (held) stepHint.hidden = false; }, 3000);
  }
  function unhold() {
    held = false; stepHint.hidden = true; clearTimeout(hintTimer); stage.classList.remove('step-wait');
  }
  /* step mode: move to the start of the next beat (or finish the current one first) */
  function stepNext() {
    if (!qEl.hidden) return;
    if (held) { unhold(); const c = caps[capIdx]; T = Math.min(TOTAL - 1e-3, (c ? c.end : T) + 2e-3); capIdx = -2; render(); play(); return; }
    if (playing && capIdx >= 0) { stepHeldIdx = capIdx; spokenMax = Math.max(spokenMax, capIdx); T = Math.max(T, caps[capIdx].end - 2e-3); render(); hold(); return; }
    play();
  }
  function stepBack() {
    const ci = caps.findIndex(c => T >= c.t && T < c.end + 0.01);
    const cur = caps[ci];
    const target = cur && T - cur.t > 1.2 ? cur.t : (caps[Math.max(0, ci - 1)] || { t: 0 }).t;
    seek(target + 2e-3); play();
  }
  function play() {
    if (ended) { seek(0); ended = false; endEl.hidden = true; }
    if (!qEl.hidden) return;
    if (held) { stepNext(); return; }
    playing = true; started = true; bigPlay.hidden = true; shell.classList.add('playing');
    $('.fb-play', bar).innerHTML = Icon('pause', { size: 18 });
    lastNow = performance.now(); if (!raf) raf = requestAnimationFrame(tick);
    if (parked && parked.a === audio && parked.idx === capIdx && prefs.narrate) {   // carry on mid-sentence
      const a = audio; parked = null; speaking = true;
      a.playbackRate = Math.min(2, (prefs.rate || 1) * prefs.speed);
      holdUntil = performance.now() + (((a.duration || 8) - a.currentTime) / a.playbackRate + 4) * 1000;
      a.play().catch(() => { if (audio === a) { audio = null; speaking = false; } });
    } else if (prefs.narrate && capIdx > spokenMax) speak(caps[capIdx].html, caps[capIdx].say);
    else if (parked) stopSpeech();
  }
  function pause() {
    playing = false; shell.classList.remove('playing');
    $('.fb-play', bar).innerHTML = Icon('play', { size: 18 });
    if (raf) cancelAnimationFrame(raf); raf = 0;
    if (audio && speaking && !audio.paused && capIdx >= 0) { audio.pause(); parked = { a: audio, idx: capIdx }; speaking = false; }
    else stopSpeech();
  }
  function seek(t) {
    T = clamp(t, 0, TOTAL - 1e-3); ended = false; endEl.hidden = true; unhold(); stepHeldIdx = -1; spokenMax = -1; started = true; bigPlay.hidden = true;
    if (!qEl.hidden) closeQ();
    capIdx = -2; stopSpeech();
    keys.forEach(k => { if (k.T >= T - 1e-6) k.passed = false; }); keyHold = 0; slowUntil = -1; stage.classList.remove('key-on');
    render();
  }

  /* ---------- check-in questions ---------- */
  // check-in marks on the timeline show how each one went
  const savedMarks = Object.assign({}, (Progress.film(L.id) || {}).marks);
  function syncMarks() { bar.querySelectorAll('.fb-qmark').forEach(m => { const i = +m.dataset.q, st = qs[i].state || savedMarks[i]; m.className = 'fb-qmark' + (st ? ' ' + st : ''); }); }
  syncMarks(); // show results remembered from earlier visits
  function remember(q) { const i = qs.indexOf(q); if (q.state === 'skipped' && savedMarks[i]) return; savedMarks[i] = q.state; Progress.filmMark(L.id, i, q.state); }
  function ask(q) {
    pause();
    const n = qs.indexOf(q) + 1;
    const order = q.type === 'mc' ? q.choices.map((_, i) => i) : null;
    qEl.innerHTML = `<div class="fq-card"><div class="kicker">${Icon('target', { size: 13 })} Check-in · ${n} of ${qs.length}</div><div class="fq-q">${q.q}</div>
        ${q.type === 'mc' ? `<div class="fq-choices">${order.map((i, k) => `<button class="fq-choice" data-i="${i}"><span class="lt">${'ABCDE'[k]}</span><span>${q.choices[i]}</span></button>`).join('')}</div>`
        : `<div class="fq-num"><input type="text" placeholder="Your answer, e.g. 3/4 or sqrt(2)" autocomplete="off" spellcheck="false"><button class="btn primary fq-check">Check</button></div>`}
        <div class="fq-fb" hidden></div>
        <div class="fq-actions"><button class="fq-link fq-rewind">${Icon('refresh', { size: 14 })} Replay this part</button><span></span><button class="fq-link fq-skip">Skip question</button><button class="btn primary fq-go" hidden>Continue ${Icon('play', { size: 14 })}</button></div></div>`;
    qEl.hidden = false; App.renderMath(qEl);
    // short choices sit two per row so the card stays compact
    { const ch = $('.fq-choices', qEl); if (ch && q.choices.every(c => String(c).replace(/<[^>]+>|\$|\\[a-z]+/gi, '').length <= 26)) ch.classList.add('two'); }
    const fb = $('.fq-fb', qEl), go = $('.fq-go', qEl);
    const done = (ok, picked) => {
      q.state = ok ? 'right' : 'wrong'; remember(q); syncMarks();
      fb.hidden = false; fb.className = 'fq-fb ' + (ok ? 'ok' : 'bad');
      const ans = q.type === 'mc' ? q.choices[q.answer] : `$${q.answerTex || q.answer}$`;
      fb.innerHTML = `<b>${ok ? 'Right.' : 'Not quite.'}</b> ${ok ? '' : `The answer is ${ans}. `}${q.explain || ''}`;
      App.renderMath(fb);
      qEl.querySelectorAll('.fq-choice').forEach(b => { b.disabled = true; const i = +b.dataset.i; b.classList.toggle('right', i === q.answer); b.classList.toggle('wrong', i === picked && !ok); });
      const inp = $('input', qEl); if (inp) inp.disabled = true;
      $('.fq-skip', qEl).hidden = true; go.hidden = false; go.focus();
    };
    qEl.querySelectorAll('.fq-choice').forEach(b => b.onclick = () => done(+b.dataset.i === q.answer, +b.dataset.i));
    const chk = $('.fq-check', qEl);
    if (chk) {
      const inp = $('input', qEl); setTimeout(() => inp.focus(), 50);
      const check = () => {
        const v = inp.value.trim(); if (!v) return;
        let ok = false; try { const a = MathParse.evaluate(String(q.answer)), u = MathParse.evaluate(v); ok = isFinite(u) && Math.abs(u - a) <= 1e-6 + 2e-3 * Math.abs(a); } catch (e) { }
        done(ok);
      };
      chk.onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') check(); e.stopPropagation(); };
    }
    $('.fq-skip', qEl).onclick = () => { q.state = 'skipped'; remember(q); syncMarks(); closeQ(); play(); };
    go.onclick = () => { closeQ(); play(); };
    $('.fq-rewind', qEl).onclick = () => { const s = scenes[q.scene]; closeQ(); q.state = null; syncMarks(); seek(s.start); play(); };
  }
  function closeQ() { qEl.hidden = true; qEl.innerHTML = ''; }

  function finish() {
    pause(); ended = true;
    const right = qs.filter(q => q.state === 'right').length, asked = qs.filter(q => q.state === 'right' || q.state === 'wrong').length;
    const first = Progress.filmProgress(L.id, 1, { right, asked });
    const idx = CJ.lessons.indexOf(L), next = CJ.lessons[idx + 1];
    endEl.innerHTML = `<div class="kicker">${Icon('check', { size: 14 })} Film complete${first ? ' · +15 XP' : ''}</div><h3>${esc(film.title || L.title)}</h3>
        ${asked ? `<p>You got <b>${right} of ${asked}</b> check-ins right.</p>` : `<p>Ready to try it yourself?</p>`}
        <div class="fe-actions"><a class="btn primary" href="#/lesson/${L.id}">Read the lesson ${Icon('arrow', { size: 16 })}</a>${CJ.lessonTests[L.id] ? `<a class="btn" href="#/test/lesson/${L.id}">Take the lesson test</a>` : ''}<button class="btn fe-replay">${Icon('refresh', { size: 15 })} Replay</button>${next && CJ.films[next.id] ? `<a class="btn" href="#/watch/${next.id}">Next film: ${esc(next.title)}</a>` : ''}</div>`;
    endEl.hidden = false;
    $('.fe-replay', endEl).onclick = () => { qs.forEach(q => q.state = null); syncMarks(); seek(0); play(); };
  }

  /* ---------- controls ---------- */
  const syncToggles = () => {
    $('.fb-cc', bar).classList.toggle('on', prefs.cc); $('.fb-q', bar).classList.toggle('on', prefs.questions);
    $('.fb-voice', bar).classList.toggle('on', prefs.narrate); $('.fb-speed', bar).textContent = prefs.speed + '×';
    $('.fb-voice', bar).hidden = !('speechSynthesis' in window) && !VO;
    $('.fb-step', bar).classList.toggle('on', prefs.step); shell.classList.toggle('step-mode', prefs.step);
  };
  syncToggles();
  bigPlay.onclick = play;
  $('.fb-play', bar).onclick = () => playing ? pause() : play();
  // click the stage: play/pause, or advance in step mode (ignored after a 3D drag)
  let downAt = null;
  stage.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; });
  stage.addEventListener('termopen', () => { if (playing) pause(); });   // looking up a term pauses the film
  stage.addEventListener('click', e => {
    if (e.target.closest('.film-q, .film-end, .film-bigplay, a, button')) return;
    if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
    if (prefs.step) stepNext(); else playing ? pause() : play();
  });
  $('.fb-cc', bar).onclick = () => { prefs.cc = !prefs.cc; savePrefs(); syncToggles(); render(); };
  // caption settings: opens on hover (and keyboard focus), closes a moment after the pointer leaves
  { const wrap = $('.fb-ccwrap', bar), menu = $('.fb-ccmenu', bar); let hideT = 0;
    const open = () => { clearTimeout(hideT); menu.hidden = false; $('.fb-vmenu', bar).hidden = true; }, close = () => { hideT = setTimeout(() => { menu.hidden = true; }, 260); };
    wrap.addEventListener('mouseenter', open); wrap.addEventListener('mouseleave', close);
    wrap.addEventListener('focusin', open); wrap.addEventListener('focusout', e => { if (!wrap.contains(e.relatedTarget)) close(); });
    const sync = () => {
      menu.querySelectorAll('.fc-size button').forEach(b => b.classList.toggle('on', +b.dataset.v === +prefs.capSize));
      menu.querySelectorAll('.fc-style button').forEach(b => b.classList.toggle('on', b.dataset.v === prefs.capStyle));
      $('.fc-tip', menu).textContent = prefs.capStyle === 'dynamic' ? 'Larger lines set in the open space around the graph and formulas, never on top of them.' : 'One line along the bottom on a dark backing.';
    };
    menu.querySelectorAll('.fc-size button').forEach(b => b.onclick = () => { prefs.capSize = +b.dataset.v; savePrefs(); sync(); capDirty = true; render(); });
    menu.querySelectorAll('.fc-style button').forEach(b => b.onclick = () => { prefs.capStyle = b.dataset.v; if (!prefs.cc) { prefs.cc = true; syncToggles(); } savePrefs(); sync(); capDirty = true; render(); });
    sync(); applyCapPrefs(); }
  $('.fb-q', bar).onclick = () => { prefs.questions = !prefs.questions; savePrefs(); syncToggles(); App.toast(prefs.questions ? 'Check-in questions on' : 'Check-in questions off — the film plays straight through', 2600, 'target'); };
  $('.fb-voice', bar).onclick = () => { prefs.narrate = !prefs.narrate; savePrefs(); syncToggles(); if (!prefs.narrate) stopSpeech(); else if (playing && capIdx >= 0) speak(caps[capIdx].html, caps[capIdx].say); };
  $('.fb-step', bar).onclick = () => {
    prefs.step = !prefs.step; savePrefs(); syncToggles();
    if (!prefs.step && held) { unhold(); play(); }
    App.toast(prefs.step ? 'Step mode on — each beat waits for Space or a click' : 'Step mode off — the film plays continuously', 2600, 'arrow');
  };
  // voice settings menu
  const vmenu = $('.fb-vmenu', bar), vsel = $('.fv-voice', bar), vrate = $('.fv-rate', bar);
  const fillVoices = () => {
    const L = voiceList(), cur = pickVoice();
    vsel.innerHTML = L.length ? L.map(v => `<option value="${esc(v.name)}" ${cur && v.name === cur.name ? 'selected' : ''}>${esc(v.name.replace(/^Microsoft /, '').replace(/ - English \((.+)\)/, ' · $1'))}</option>`).join('') : '<option>No voices found</option>';
  };
  if ('speechSynthesis' in window) { fillVoices(); speechSynthesis.addEventListener('voiceschanged', fillVoices); }
  vrate.value = prefs.rate || 1; $('.fv-rv', bar).textContent = (+vrate.value).toFixed(2) + '×';
  $('.fb-vset', bar).onclick = e => { e.stopPropagation(); vmenu.hidden = !vmenu.hidden; if (!vmenu.hidden) { fillVoices(); $('.fb-ccmenu', bar).hidden = true; } };
  vmenu.addEventListener('click', e => e.stopPropagation());
  const setMenu = $('.fb-setmenu', bar), setBtn = $('.fb-set', bar);
  setBtn.onclick = e => { e.stopPropagation(); setMenu.hidden = !setMenu.hidden; setBtn.classList.toggle('on', !setMenu.hidden); setBtn.setAttribute('aria-expanded', String(!setMenu.hidden)); if (setMenu.hidden) vmenu.hidden = true; };
  setMenu.addEventListener('click', e => { e.stopPropagation(); if (!e.target.closest('.fb-vmenu, .fb-vset')) vmenu.hidden = true; });
  const closeMenu = () => { vmenu.hidden = true; setMenu.hidden = true; setBtn.classList.remove('on'); setBtn.setAttribute('aria-expanded', 'false'); };
  document.addEventListener('click', closeMenu);
  { const n = caps.filter(c => clipFor(speakable(c.html, c.say))).length;
    $('.fv-rec', bar).textContent = n ? `Recorded voiceover: ${n} of ${caps.length} lines.` : 'No recorded voiceover for this film yet.'; }
  vsel.onchange = () => { prefs.voice = vsel.value; savePrefs(); };
  vrate.oninput = () => { prefs.rate = +vrate.value; $('.fv-rv', bar).textContent = prefs.rate.toFixed(2) + '×'; savePrefs(); };
  $('.fv-test', bar).onclick = () => { const was = speaking; speak(caps[Math.max(0, capIdx)] ? caps[Math.max(0, capIdx)].html : 'The derivative of $x^2$ is $2x$, and $\\int_0^1 x^2\\,dx = \\dfrac{1}{3}$.'); speaking = was && playing; };
  const SPEEDS = [0.75, 1, 1.25, 1.5];
  $('.fb-speed', bar).onclick = () => { prefs.speed = SPEEDS[(SPEEDS.indexOf(prefs.speed) + 1) % SPEEDS.length]; savePrefs(); syncToggles(); };
  $('.fb-tr', bar).onclick = () => { side.classList.toggle('show-tr'); $('.fb-tr', bar).classList.toggle('on', side.classList.contains('show-tr')); };
  $('.fb-fs', bar).onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else main.requestFullscreen && main.requestFullscreen(); };
  side.querySelectorAll('.fs-chapters li').forEach(li => li.onclick = () => { seek(scenes[+li.dataset.s].start + 0.01); });
  side.querySelectorAll('.fs-transcript p').forEach(p => p.onclick = () => { seek(caps[+p.dataset.c].t + 0.01); });

  const track = $('.fb-track', bar), tip = $('.fb-tip', bar);
  const tAt = e => { const r = track.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width) * TOTAL; };
  let scrubbing = false, wasPlaying = false;
  track.addEventListener('pointerdown', e => { scrubbing = true; wasPlaying = playing; pause(); track.setPointerCapture(e.pointerId); seek(tAt(e)); });
  track.addEventListener('pointermove', e => {
    const t = tAt(e), s = sceneAt(t);
    tip.hidden = false; tip.textContent = `${fmt(t)} · ${s.title || ''}`; tip.style.left = (t / TOTAL * 100) + '%';
    if (scrubbing) seek(t);
  });
  track.addEventListener('pointerleave', () => { if (!scrubbing) tip.hidden = true; });
  const endScrub = () => { if (!scrubbing) return; scrubbing = false; tip.hidden = true; if (wasPlaying) play(); };
  track.addEventListener('pointerup', endScrub); track.addEventListener('pointercancel', endScrub);

  function onKey(e) {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (e.key === 'Escape' && !setMenu.hidden) { closeMenu(); $('.fb-ccmenu', bar).hidden = true; return; }
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); if (prefs.step) stepNext(); else playing ? pause() : play(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); if (prefs.step) stepNext(); else seek(T + 5); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); if (prefs.step) stepBack(); else seek(T - 5); }
    else if (e.key === 's') $('.fb-step', bar).click();
    else if (e.key === 'c') $('.fb-cc', bar).click();
    else if (e.key === 'n') $('.fb-voice', bar).click();
    else if (e.key === 'f') $('.fb-fs', bar).click();
  }
  addEventListener('keydown', onKey);
  const onVis = () => { if (document.hidden && playing) pause(); };
  document.addEventListener('visibilitychange', onVis);

  render();
  return {
    seek, play, pause, get time() { return T; }, total: TOTAL, scenes, questions: qs, captions: caps,
    destroy() { pause(); stopSpeech(); document.removeEventListener('click', closeMenu); if ('speechSynthesis' in window) speechSynthesis.removeEventListener('voiceschanged', fillVoices); removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onVis); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); Progress.filmProgress(L.id, T / TOTAL); p2.destroy && p2.destroy(); },
  };
}
export { Player as FilmPlayer };

/* =============== Page: #/watch/<lessonId> =============== */
App.addPage('watch', {
  title: p => ((CJ.lesson(p[0]) || {}).title || 'Lesson') + ' · Film',
  render(el, params) {
    const L = CJ.lesson(params[0]), F = L && CJ.films[L.id];
    if (!L || !F) { el.innerHTML = `<div class="wrap"><h2>Film not found</h2><p class="muted">This lesson doesn't have a film yet.</p><a href="#/map">Back to the course</a></div>`; return; }
    const U = CJ.unit(L.unit) || {};
    el.style.setProperty('--uc', U.color);
    const n = CJ.lessons.filter(x => x.unit === L.unit).indexOf(L) + 1;
    const total = filmLength(F), nq = F.scenes.reduce((a, s) => a + (s.questions || []).length, 0);
    const w = mk('div', 'wrap film-page');
    w.innerHTML = `<div class="film-head"><div><div class="kicker rise" style="--i:0;color:${U.color}">${U.title} · Lesson ${n} · Film</div><h1 class="rise" style="--i:1">${esc(F.title || L.title)}</h1>
        <div class="film-meta rise" style="--i:2"><span>${Icon('clock', { size: 14 })}${Math.round(total / 60)} min</span><span>${Icon('timeline', { size: 14 })}${F.scenes.length} moments</span><span>${Icon('target', { size: 14 })}${nq} check-ins</span></div></div>
        <a class="btn rise" style="--i:2" href="#/lesson/${L.id}">${Icon('book', { size: 16 })} Read instead</a></div><div class="film-host rise" style="--i:3"></div>
        <button class="film-ctlbtn rise" style="--i:4" aria-expanded="false">${Icon('menu', { size: 13 })} Controls</button>
        <p class="film-keys" hidden><kbd>Space</kbd> play/pause <kbd>←</kbd><kbd>→</kbd> 5 s <kbd>C</kbd> captions <kbd>N</kbd> voiceover <kbd>F</kbd> full screen <kbd>S</kbd> step mode · drag 3D scenes to look around</p>`;
    el.appendChild(w);
    { const b = $('.film-ctlbtn', w), k = $('.film-keys', w);
      b.onclick = () => { k.hidden = !k.hidden; b.setAttribute('aria-expanded', String(!k.hidden)); b.classList.toggle('on', !k.hidden); }; }
    const player = Player($('.film-host', w), F, L);
    window.__film = player;   // handy for debugging from the console
    return () => player.destroy();
  },
});
