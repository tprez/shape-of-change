/* Lab page: free-play graphing sandbox.
   Modes: 2D functions (pan/zoom, f', integral, tangent), 3D surfaces z=f(x,y), parametric/polar curves.
   Shared animatable parameter "a". Routes: #/lab, #/lab/2d, #/lab/3d, #/lab/param, optional
   #/lab/<mode>/<encoded expression> to open with an expression preloaded. */
import { App } from '../app.js';
import { CJ, R } from '../core.js';
import { Icon } from '../icons.js';
import { MathParse } from '../mathparse.js';
import { Plot2D } from '../plot2d.js';
import { Plot3D, cmap, runLoop } from '../plot3d.js';
import { VU } from '../viz-ui.js';

const { mk, tex, N } = VU;
const PAL = ['#4fe3b8', '#7aa2ff', '#f0b45a', '#ff7a7a', '#a99bff', '#7ee28f'];
const ACC = '#4fe3b8';
const ic = (n, size = 18, fb = '') => (Icon ? Icon(n, { size }) : fb);
const SUB = ['₁', '₂', '₃', '₄'];
const MODES = [
  { id: '2d', name: 'Functions', kicker: 'y = f(x)', icon: 'chart' },
  { id: '3d', name: 'Surfaces', kicker: 'z = f(x, y)', icon: 'cube' },
  { id: 'param', name: 'Curves', kicker: 'x(t), y(t) · r(θ)', icon: 'infinity' },
];
const EYE = Icon ? Icon('eye', { size: 18 }) : '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF = '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.6 8.5 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/></svg>';
const PLAY = Icon ? Icon('play', { size: 18 }) : '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>';
const PAUSE = Icon ? Icon('pause', { size: 18 }) : '<svg viewBox="0 0 24 24"><path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z"/></svg>';
const XICON = Icon ? Icon('cross', { size: 16 }) : '×';
const EXPAND = '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';

/* ---------------- expression handling ----------------
   MathParse matches variables before function names (so 'a' would break 'abs', 't' would break 'tan').
   We pre-split letter runs ourselves, functions first, and map user variables to private names. */
const NAMES = Object.keys(MathParse.FUNCS).concat(['pi', 'e', 'π']).sort((a, b) => b.length - a.length);
const INTERNAL = { x: 'X', y: 'Y', a: 'A', t: 'T' };
const BACK = { X: 'x', Y: 'y', A: 'a', T: 't' };
function prep(src, vars) {
  let s = String(src).trim();
  const map = {};
  vars.forEach(v => map[v] = INTERNAL[v]);
  if (map.t) { map['θ'] = 'T'; map.theta = 'T'; }
  const keys = Object.keys(map).sort((a, b) => b.length - a.length);
  // (|x| bars, sin^2 x, sin2x etc. are handled by MathParse itself)
  return s.replace(/[a-zA-Zπθ_]+/g, (run, off, whole) => {
    if (run[0] === 'E' && /[0-9.]/.test(whole[off - 1] || '')) return run; // 1E5
    let w = run, out = '';
    while (w.length) {
      const lw = w.toLowerCase();
      const fn = NAMES.find(n => lw.startsWith(n));
      if (fn) { out += ' ' + fn + ' '; w = w.slice(fn.length); continue; }
      const v = keys.find(k => lw.startsWith(k));
      if (v) { out += ' ' + map[v] + ' '; w = w.slice(v.length); continue; }
      out += ' ' + w + ' '; break;
    }
    return out;
  });
}
function compile(src, vars) {
  if (!String(src || '').trim()) return { empty: true };
  try {
    const s = prep(src, vars);
    const f = MathParse.compile(s, vars.map(v => INTERNAL[v]));
    return { f, usesA: /(^|\s)A(\s|$)/.test(s) };
  } catch (e) {
    return { error: String(e.message).replace(/"([XYAT])"/g, (m, c) => '"' + BACK[c] + '"') };
  }
}
function num(src, fallback) {
  try { const v = MathParse.evaluate(prep(src, [])); return isFinite(v) ? v : fallback; } catch (e) { return fallback; }
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fmt = (v, d = 3) => N.fmt(Math.abs(v) < 1e-12 ? 0 : v, d);
function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
}
function richText(s) { return String(s).replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => tex(t, true)).replace(/\$([^$]+)\$/g, (m, t) => tex(t)); }

/* ---------------- presets ---------------- */
const P2 = [
  { name: 'Slope of sine', tag: 'derivatives', view: [-7, 7, -2.2, 2.2],
    fns: [{ src: 'sin(x)', tan: true }, { src: 'cos(x)' }],
    note: 'Hover the graph. The tangent to $\\sin x$ always has slope equal to the height of $\\cos x$ — that is $\\frac{d}{dx}\\sin x=\\cos x$, seen instead of memorized.' },
  { name: 'sin(x) / x', tag: 'limits', view: [-20, 20, -0.5, 1.3], fns: [{ src: 'sin(x)/x' }],
    note: 'Undefined at $x=0$, yet the curve heads straight for 1: $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$. This single limit unlocks every trig derivative.' },
  { name: 'Power family xᵃ', tag: 'power rule', view: [-0.6, 3, -0.6, 3], a: 0.5, play: true, fns: [{ src: 'x^a', deriv: true }],
    note: 'Every member of $x^a$ passes through $(1,1)$. Watch the dashed derivative: the power rule $\\frac{d}{dx}x^a=a\\,x^{a-1}$ holds for every $a$, even fractional ones.' },
  { name: "Taylor's ladder", tag: 'series', view: [-9, 9, -3, 3],
    fns: [{ src: 'sin(x)' }, { src: 'x - x^3/6' }, { src: 'x - x^3/6 + x^5/120' }, { src: 'x - x^3/6 + x^5/120 - x^7/5040 + x^9/362880' }],
    note: 'Each polynomial hugs $\\sin x$ a little farther from 0. Add enough terms and the hug never ends — the idea behind Taylor series, and how calculators compute sine.' },
  { name: 'Its own derivative', tag: 'e', view: [-4, 3, -1, 8], fns: [{ src: 'e^x', deriv: true, tan: true }],
    note: 'The dashed derivative lies exactly on the curve: $\\frac{d}{dx}e^x=e^x$. That property is why $e$ — not 2 or 10 — is the natural base.' },
  { name: 'Area makes ln', tag: 'integrals', view: [-0.8, 6, -0.8, 3.4], lo: 1, hi: Math.E, fns: [{ src: '1/x', integ: true }],
    note: 'The shaded area from 1 to $e$ is exactly 1. Drag the white handles: $\\int_1^b\\frac{dx}{x}=\\ln b$. Gregory of Saint-Vincent noticed this area behaves like a logarithm in 1647.' },
  { name: 'Bell curve', tag: 'integrals', view: [-4, 4, -0.4, 1.4], lo: -3, hi: 3, fns: [{ src: 'e^(-x^2)', integ: true }],
    note: 'This area approaches $\\sqrt\\pi\\approx1.7725$, but $e^{-x^2}$ has no elementary antiderivative. The classic proof needs a double integral in polar coordinates (Calc III).' },
  { name: 'Square wave', tag: 'Fourier', view: [-7, 7, -1.6, 1.6],
    fns: [{ src: 'sin(x) + sin(3x)/3 + sin(5x)/5 + sin(7x)/7 + sin(9x)/9 + sin(11x)/11' }, { src: 'pi/4 sign(sin(x))', color: 2 }],
    note: 'Add odd harmonics of a sine wave and a square wave emerges. Fourier claimed in 1807 that any periodic signal is a sum of sines. Lagrange did not believe him.' },
  { name: 'Critical points', tag: 'optimization', view: [-3, 3, -4, 4], keypts: true, fns: [{ src: 'x^3 - 3x', deriv: true, tan: true }],
    note: 'The maximum and minimum sit exactly where the dashed derivative crosses zero, and the tangent goes flat there. That fact is all of optimization in one picture.' },
  { name: 'sin(1/x)', tag: 'limits', view: [-0.6, 0.6, -1.5, 1.5], fns: [{ src: 'sin(1/x)' }],
    note: 'Near 0 it oscillates infinitely fast, so $\\lim_{x\\to0}\\sin(1/x)$ does not exist. Zoom in with the wheel — it never settles down.' },
  { name: 'Wave packet', tag: 'parameter', view: [-10, 10, -1.5, 1.5], a: 0, play: true, fns: [{ src: 'cos(4x - 2a) e^(-(x - a)^2/6)' }, { src: 'e^(-(x - a)^2/6)', color: 4 }],
    note: 'A traveling wave under a moving envelope. Expressions can use the parameter $a$ — press play and anything that depends on it comes alive.' },
];
const P3 = [
  { name: 'Ripple', tag: 'waves', src: 'sin(2sqrt(x^2+y^2) - 2a) / (1 + sqrt(x^2+y^2)/2)', range: 7, floor: 1, a: 0, play: true,
    note: 'A traveling circular wave. Everything depends on the radius $r=\\sqrt{x^2+y^2}$, so contours are circles. Press play to drive it with $a$.' },
  { name: 'Saddle', tag: 'critical pts', src: 'x^2 - y^2', range: 2, floor: 2,
    note: 'Up along $x$, down along $y$. The origin is a critical point that is neither a max nor a min; the second-derivative test catches it because $D=f_{xx}f_{yy}-f_{xy}^2<0$.' },
  { name: 'Peaks', tag: 'extrema', src: '3(1-x)^2 e^(-x^2-(y+1)^2) - 10(x/5 - x^3 - y^5) e^(-x^2-y^2) - e^(-(x+1)^2-y^2)/3', range: 3, floor: 1,
    note: 'Several local maxima and minima on one surface. On the contour floor, peaks are nested rings and saddles are where the rings pinch together.' },
  { name: 'Monkey saddle', tag: 'degenerate', src: 'x^3 - 3xy^2', range: 1.6, floor: 1,
    note: 'Three valleys: two for the legs and one for the tail. At the origin $D=0$, so the second-derivative test cannot decide.' },
  { name: 'Paraboloid', tag: 'gradient', src: 'x^2 + y^2', range: 2.5, floor: 1,
    note: 'Circular contours, and $\\nabla f=\\langle 2x,2y\\rangle$ points straight outward, perpendicular to every contour and toward steepest ascent.' },
  { name: 'Egg crate', tag: 'partials', src: 'sin(x)cos(y)', range: 6, floor: 2,
    note: 'Slice parallel to the $x$-axis and you see sine waves; slice parallel to the $y$-axis and you see cosines. That is what $f_x$ and $f_y$ measure.' },
  { name: 'Gaussian hill', tag: 'double ∫', src: 'e^(-(x^2+y^2))', range: 2.6, floor: 2,
    note: 'The volume under this hill is exactly $\\pi$. Switch to polar coordinates and the integral collapses. Its square root is the 1D bell-curve area.' },
  { name: 'sin(xy)', tag: 'level sets', src: 'sin(x y)', range: 3.5, floor: 2,
    note: 'Level curves $xy=c$ are hyperbolas, so the ridges bend like hyperbolas too. The surface is flat along both axes.' },
  { name: 'Cone', tag: 'smoothness', src: 'sqrt(x^2+y^2)', range: 2, floor: 1,
    note: 'Continuous everywhere but not differentiable at the tip, so no tangent plane fits there. Partial derivatives do not even exist at $(0,0)$.' },
  { name: 'Breathing bowl', tag: 'parameter', src: 'a(x^2 + y^2)/4 + cos(3x)cos(3y)/2', range: 2.5, floor: 1, a: -1.5, play: true,
    note: 'The parameter $a$ flips the bowl from cap to cup. Local extrema appear and disappear as it passes through 0.' },
];
const PP = [
  { name: 'Butterfly', tag: 'Fay, 1989', kind: 0, x: 'sin(t)(e^cos(t) - 2cos(4t) - sin(t/12)^5)', y: 'cos(t)(e^cos(t) - 2cos(4t) - sin(t/12)^5)', t0: '0', t1: '12pi',
    note: "Temple Fay's butterfly curve: one parametric formula traced over $0\\le t\\le12\\pi$." },
  { name: 'Rose', tag: 'polar', kind: 1, r: 'cos(a θ)', t0: '0', t1: '2pi', a: 4, play: false,
    note: '$r=\\cos(a\\theta)$: an integer $a$ gives $a$ petals when odd and $2a$ when even. Press play on $a$ to watch petals form between integers.' },
  { name: 'Cardioid', tag: 'polar area', kind: 1, r: '1 + cos(θ)', t0: '0', t1: '2pi',
    note: 'Polar area is $\\tfrac12\\int r^2\\,d\\theta$, which here gives $\\tfrac{3\\pi}{2}$. The yellow line is the radius $r(\\theta)$ sweeping out that area.' },
  { name: 'Cycloid', tag: 'arc length', kind: 0, x: 't - sin(t)', y: '1 - cos(t)', t0: '0', t1: '4pi', vec: true,
    note: 'The path of a point on a rolling wheel. Watch the velocity arrow vanish at each cusp. It is also the brachistochrone, the curve of fastest descent the Bernoulli brothers fought over.' },
  { name: 'Lissajous', tag: 'parametric', kind: 0, x: 'sin(3t)', y: 'sin(4t)', t0: '0', t1: '2pi',
    note: 'Two perpendicular oscillations with frequencies 3 and 4. The ratio of frequencies sets the knot pattern.' },
  { name: 'Spiral', tag: 'Archimedes', kind: 1, r: 'θ/3', t0: '0', t1: '6pi',
    note: "Archimedes' spiral $r=\\theta/3$: successive turns are equally spaced, since $r$ grows by $2\\pi/3$ every lap." },
  { name: 'Spirograph', tag: 'hypotrochoid', kind: 0, x: '2cos(t) + 5cos(2t/3)', y: '2sin(t) - 5sin(2t/3)', t0: '0', t1: '6pi',
    note: 'A hypotrochoid: a pen inside a circle rolling inside a bigger circle. The period is $6\\pi$ because $2/3$ needs three laps to close.' },
  { name: 'Heart', tag: 'parametric', kind: 0, x: '16sin(t)^3', y: '13cos(t) - 5cos(2t) - 2cos(3t) - cos(4t)', t0: '0', t1: '2pi',
    note: 'Sums of cosines can draw almost anything. This is a small Fourier series in disguise.' },
  { name: 'Lemniscate', tag: 'Bernoulli', kind: 1, r: 'sqrt(cos(2θ))', t0: '-pi', t1: 'pi',
    note: "Jacob Bernoulli's lemniscate $r^2=\\cos2\\theta$. Where $\\cos2\\theta<0$ the radius is not real, so the curve jumps between loops." },
  { name: 'Morphing rose', tag: 'parameter', kind: 1, r: '1 + sin(a θ)/2', t0: '0', t1: '2pi', a: 3, play: true,
    note: 'Play with $a$ and the wobble count changes. The curve closes only when $a$ is an integer.' },
];
const PRESETS = { '2d': P2, '3d': P3, param: PP };

/* persisted (session) state, so re-entering the page restores the sandbox */
let S = null;
function freshState() {
  return {
    mode: '2d',
    a: 1, aMin: -5, aMax: 5, aPlaying: false, aSpeed: 1, aDir: 1,
    d2: null, d3: null, pp: null, started: {},
  };
}

/* ---------------- small UI helpers ---------------- */
function E(tag, cls, html, parent) { const e = mk(tag, cls, html); if (parent) parent.appendChild(e); return e; }
function pill(parent, label, on, onChange, title) {
  const b = E('button', 'lab-pill' + (on ? ' on' : ''), label, parent);
  b.type = 'button'; if (title) b.title = title;
  let v = !!on;
  b.onclick = () => { v = !v; b.classList.toggle('on', v); onChange(v); };
  return { el: b, set(x) { v = !!x; b.classList.toggle('on', v); } };
}
function toggle(parent, label, on, onChange) {
  const b = E('button', 'lab-toggle' + (on ? ' on' : ''), '<span class="lab-tg"><i></i></span>' + label, parent);
  b.type = 'button';
  let v = !!on;
  b.onclick = () => { v = !v; b.classList.toggle('on', v); onChange(v); };
  return { el: b, set(x) { v = !!x; b.classList.toggle('on', v); }, get value() { return v; } };
}
function seg(parent, options, cur, onChange) {
  const w = E('div', 'lab-seg', null, parent);
  const btns = options.map((t, i) => {
    const b = E('button', 'lab-seg-btn' + (i === cur ? ' on' : ''), t, w);
    b.type = 'button';
    b.onclick = () => { set(i); onChange(i); };
    return b;
  });
  function set(i) { btns.forEach((b, j) => b.classList.toggle('on', j === i)); }
  return { el: w, set };
}
function range(parent, o) {
  const w = E('label', 'lab-range', null, parent);
  const top = E('div', 'lab-range-top', null, w);
  E('span', 'lab-range-name', o.label, top);
  const val = E('span', 'lab-range-val', '', top);
  const inp = E('input', null, null, w);
  inp.type = 'range'; inp.min = o.min; inp.max = o.max; inp.step = o.step ?? 0.01; inp.value = o.value;
  const f = o.fmt || (v => (+v).toFixed(2));
  function paint() {
    val.textContent = f(+inp.value);
    inp.style.setProperty('--pct', ((inp.value - inp.min) / (inp.max - inp.min) * 100) + '%');
  }
  inp.addEventListener('input', () => { paint(); o.onInput(+inp.value); });
  paint();
  return { el: w, input: inp, set(v) { inp.value = v; paint(); }, setRange(a, b) { inp.min = a; inp.max = b; paint(); } };
}
function section(parent, title, extra) {
  const s = E('div', 'lab-sec', null, parent);
  const h = E('div', 'lab-sec-head', `<span>${title}</span>`, s);
  if (extra) h.appendChild(extra);
  return s;
}
function field(parent, label, value, onInput, placeholder) {
  const w = E('div', 'lab-field', null, parent);
  const row = E('label', 'lab-field-row', null, w);
  E('span', 'lab-field-label', label, row);
  const inp = E('input', 'lab-input', null, row);
  inp.value = value; inp.spellcheck = false; inp.autocomplete = 'off'; inp.placeholder = placeholder || '';
  const err = E('div', 'lab-err', null, w);
  inp.addEventListener('input', () => onInput(inp.value));
  return { el: w, input: inp, setError(m) { err.textContent = m || ''; w.classList.toggle('bad', !!m); } };
}

/* pan (drag) + zoom (wheel, centered on cursor) for a Plot2D, without touching plot2d.js */
function setView(g, x0, x1, y0, y1) {
  if (!(x1 - x0 > 1e-9) || !(y1 - y0 > 1e-9) || x1 - x0 > 1e7 || y1 - y0 > 1e7) return;
  g.xmin = g.vx0 = x0; g.xmax = g.vx1 = x1; g.ymin = g.vy0 = y0; g.ymax = g.vy1 = y1;
  g.draw();
}
function panZoom(g, onReset) {
  const cv = g.cv;
  cv.style.touchAction = 'none';
  let drag = null;
  const pts = new Map();
  cv.addEventListener('pointerdown', e => {
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (e.defaultPrevented || e.button !== 0) return; // a Plot2D handle was grabbed
    drag = { x: e.clientX, y: e.clientY, v: [g.vx0, g.vx1, g.vy0, g.vy1] };
    try { cv.setPointerCapture(e.pointerId); } catch (_) { }
    cv.classList.add('lab-panning');
  });
  cv.addEventListener('pointermove', e => {
    if (pts.size === 2 && pts.has(e.pointerId)) { // pinch zoom
      const [a, b] = [...pts.values()];
      const d0 = Math.hypot(a[0] - b[0], a[1] - b[1]);
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      const [c, d] = [...pts.values()];
      const d1 = Math.hypot(c[0] - d[0], c[1] - d[1]);
      const r = cv.getBoundingClientRect();
      if (d0 > 0 && d1 > 0) zoomAt((c[0] + d[0]) / 2 - r.left, (c[1] + d[1]) / 2 - r.top, d0 / d1, d0 / d1);
      drag = null;
      return;
    }
    if (pts.has(e.pointerId)) pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (!drag) return;
    const dx = (e.clientX - drag.x) / g.w * (drag.v[1] - drag.v[0]);
    const dy = (e.clientY - drag.y) / g.h * (drag.v[3] - drag.v[2]);
    setView(g, drag.v[0] - dx, drag.v[1] - dx, drag.v[2] + dy, drag.v[3] + dy);
  });
  const up = e => { pts.delete(e.pointerId); drag = null; cv.classList.remove('lab-panning'); };
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);
  function zoomAt(px, py, sx, sy) {
    const wx = g.ix(px), wy = g.iy(py);
    setView(g, wx + (g.vx0 - wx) * sx, wx + (g.vx1 - wx) * sx, wy + (g.vy0 - wy) * sy, wy + (g.vy1 - wy) * sy);
  }
  cv.addEventListener('wheel', e => {
    e.preventDefault();
    const r = cv.getBoundingClientRect();
    const k = Math.exp(clamp(e.deltaY, -120, 120) * 0.0016);
    const eq = g.equal;
    zoomAt(e.clientX - r.left, e.clientY - r.top, !eq && e.altKey ? 1 : k, !eq && e.shiftKey ? 1 : k);
  }, { passive: false });
  cv.addEventListener('dblclick', () => onReset && onReset());
}

/* =====================================================================
   2D FUNCTIONS
   ===================================================================== */
function build2D(ctx) {
  const st = S.d2;
  const { side, stage } = ctx;
  const cv = E('canvas', 'lab-cv', null, stage);
  const hud = E('div', 'lab-hud', null, stage);
  E('div', 'lab-hint', '<b>drag</b> pan · <b>wheel</b> zoom · <b>shift</b>+wheel x only · <b>alt</b>+wheel y only · <b>double-click</b> reset', stage);
  const g = new Plot2D(cv, { xmin: st.view[0], xmax: st.view[1], ymin: st.view[2], ymax: st.view[3] });
  g.onClick = () => { };   // gives a crosshair cursor; panning is handled in panZoom
  let comp = [], hoverX = null;
  const ints = [];

  /* ---- sidebar ---- */
  const addBtn = E('button', 'lab-mini', '+ Add', null);
  addBtn.type = 'button';
  const secF = section(side, 'Functions', addBtn);
  const rowsEl = E('div', 'lab-rows', null, secF);
  addBtn.onclick = () => {
    if (st.fns.length >= 4) return;
    const used = st.fns.map(f => f.color);
    const color = PAL.findIndex((_, i) => !used.includes(i));
    st.fns.push({ src: '', color: color < 0 ? 0 : color, show: true, deriv: false, integ: false, tan: false });
    rebuildRows();
    const ins = rowsEl.querySelectorAll('.lab-input');
    ins[ins.length - 1].focus();
  };

  const secI = section(side, 'Integral bounds');
  const bRow = E('div', 'lab-bounds', null, secI);
  E('span', 'lab-field-label', '∫ from', bRow);
  const loIn = E('input', 'lab-input lab-num', null, bRow);
  E('span', 'lab-field-label', 'to', bRow);
  const hiIn = E('input', 'lab-input lab-num', null, bRow);
  E('div', 'lab-note-sm', 'Turn on <b>∫</b> for a function, then drag the white handles on the x-axis.', secI);
  const syncBounds = () => { loIn.value = +st.lo.toFixed(3); hiIn.value = +st.hi.toFixed(3); };
  loIn.addEventListener('change', () => { st.lo = num(loIn.value, st.lo); syncBounds(); g.draw(); });
  hiIn.addEventListener('change', () => { st.hi = num(hiIn.value, st.hi); syncBounds(); g.draw(); });
  syncBounds();

  const secV = section(side, 'View');
  const vRow = E('div', 'lab-btnrow', null, secV);
  const kp = toggle(vRow, 'Roots & extrema', st.keypts, v => { st.keypts = v; g.draw(); });
  const vRow2 = E('div', 'lab-btnrow', null, secV);
  const fitB = E('button', 'lab-mini', 'Fit y to curves', vRow2); fitB.type = 'button';
  fitB.onclick = fitY;
  const resB = E('button', 'lab-mini', 'Reset view', vRow2); resB.type = 'button';
  resB.onclick = resetView;

  function resetView() { const v = st.home; g.setView(v[0], v[1], v[2], v[3]); }
  function fitY() {
    const ys = [];
    live().forEach(o => {
      for (let i = 0; i <= 400; i++) { const y = o.F(g.vx0 + (g.vx1 - g.vx0) * i / 400); if (isFinite(y)) ys.push(y); }
    });
    if (ys.length < 5) return;
    ys.sort((a, b) => a - b);
    let lo = ys[Math.floor(ys.length * 0.02)], hi = ys[Math.floor(ys.length * 0.98)];
    if (anyInt() || (st.points && st.points.length)) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); }
    (st.points || []).forEach(p => { if (isFinite(p[1])) { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); } });
    if (hi - lo < 1e-6) { lo -= 1; hi += 1; }
    const pad = (hi - lo) * 0.14;
    setView(g, g.vx0, g.vx1, lo - pad, hi + pad);
  }

  function rebuildRows() {
    rowsEl.innerHTML = '';
    comp = [];
    st.fns.forEach((fn, i) => buildRow(fn, i));
    addBtn.disabled = st.fns.length >= 4;
    ctx.refreshA();
    g.draw();
  }
  function buildRow(fn, i) {
    const r = E('div', 'lab-frow', null, rowsEl);
    r.style.setProperty('--c', PAL[fn.color]);
    r.style.setProperty('--i', i);
    const top = E('div', 'lab-frow-top', null, r);
    const sw = E('button', 'lab-swatch', '', top);
    sw.type = 'button'; sw.title = 'Change color';
    sw.onclick = () => { fn.color = (fn.color + 1) % PAL.length; r.style.setProperty('--c', PAL[fn.color]); g.draw(); };
    E('span', 'lab-flabel', `f${SUB[i]}(x)`, top);
    const inp = E('input', 'lab-input', null, top);
    inp.value = fn.src; inp.spellcheck = false; inp.autocomplete = 'off'; inp.placeholder = 'e.g. x^2 sin(x)';
    const eye = E('button', 'lab-icon' + (fn.show ? '' : ' off'), fn.show ? EYE : EYE_OFF, top);
    eye.type = 'button'; eye.title = 'Show / hide';
    eye.onclick = () => { fn.show = !fn.show; eye.innerHTML = fn.show ? EYE : EYE_OFF; eye.classList.toggle('off', !fn.show); r.classList.toggle('hidden', !fn.show); g.draw(); };
    r.classList.toggle('hidden', !fn.show);
    if (st.fns.length > 1) {
      const del = E('button', 'lab-icon lab-del', XICON, top);
      del.type = 'button'; del.title = 'Remove';
      del.onclick = () => { st.fns.splice(i, 1); rebuildRows(); };
    }
    const tools = E('div', 'lab-tools', null, r);
    pill(tools, 'f′', fn.deriv, v => { fn.deriv = v; g.draw(); }, 'Graph the derivative (dashed)');
    pill(tools, '∫ area', fn.integ, v => { fn.integ = v; g.draw(); }, 'Shade and compute the definite integral');
    pill(tools, 'tangent', fn.tan, v => { fn.tan = v; g.draw(); }, 'Tangent line that follows your cursor');
    const err = E('div', 'lab-err', null, r);
    const update = () => {
      fn.src = inp.value;
      comp[i] = compile(fn.src, ['x', 'a']);
      err.textContent = comp[i].error || '';
      r.classList.toggle('bad', !!comp[i].error);
    };
    inp.addEventListener('input', () => { update(); ctx.refreshA(); g.draw(); });
    update();
  }

  function live() {
    const out = [];
    st.fns.forEach((fn, i) => {
      const c = comp[i];
      if (!fn.show || !c || !c.f) return;
      out.push({ fn, i, col: PAL[fn.color], F: x => c.f(x, S.a) });
    });
    return out;
  }
  const dF = F => x => N.d(F, x, 1e-4 * Math.max(1, Math.abs(x)));

  /* integral handles */
  const handleY = () => clamp(0, g.vy0 + (g.vy1 - g.vy0) * 0.05, g.vy1 - (g.vy1 - g.vy0) * 0.05);
  const anyInt = () => st.fns.some((f, i) => f.integ && f.show && comp[i] && comp[i].f);
  const snap = x => {
    const step = g.niceStep(g.vx1 - g.vx0, g.w) / 2;
    const s = Math.round(x / step) * step;
    return Math.abs(g.X(s) - g.X(x)) < 7 ? s : Math.round(x * 1000) / 1000;
  };
  g.draggable({ get: () => anyInt() ? [st.lo, handleY()] : [NaN, NaN], set: x => { st.lo = snap(x); syncBounds(); }, r: 18 });
  g.draggable({ get: () => anyInt() ? [st.hi, handleY()] : [NaN, NaN], set: x => { st.hi = snap(x); syncBounds(); }, r: 18 });

  g.onHover = x => { hoverX = x; g.draw(); };
  g.onLeave = () => { hoverX = null; g.draw(); };
  panZoom(g, resetView);

  g.onDraw = g => {
    g.clear('#0a0e1a'); g.grid();
    const L = live();
    const span = g.vy1 - g.vy0;
    const clipY = y => isFinite(y) ? clamp(y, g.vy0 - span, g.vy1 + span) : 0;
    ints.length = 0;
    // integrals
    const lo = Math.min(st.lo, st.hi), hi = Math.max(st.lo, st.hi);
    let shaded = false;
    L.forEach(o => {
      if (!o.fn.integ) return;
      shaded = true;
      const n = 500;
      g.fillBetween(x => Math.max(0, clipY(o.F(x))), null, lo, hi, hexA(o.col, 0.26), n);
      g.fillBetween(x => Math.min(0, clipY(o.F(x))), null, lo, hi, hexA(o.col, 0.12), n);
      let ok = true;
      for (let k = 0; k <= 200; k++) { const y = o.F(st.lo + (st.hi - st.lo) * k / 200); if (!isFinite(y) || Math.abs(y) > 1e7) { ok = false; break; } }
      ints.push({ o, v: ok ? N.integrate(o.F, st.lo, st.hi, 2000) : NaN });
    });
    if (shaded) {
      g.line(st.lo, g.vy0, st.lo, g.vy1, 'rgba(238,242,255,0.35)', { dash: [4, 5], width: 1 });
      g.line(st.hi, g.vy0, st.hi, g.vy1, 'rgba(238,242,255,0.35)', { dash: [4, 5], width: 1 });
    }
    // curves
    L.forEach(o => {
      if (o.fn.deriv) g.fn(dF(o.F), o.col, { dash: [7, 6], width: 1.8, glow: false, alpha: 0.8 });
      g.fn(o.F, o.col, { width: 2.7, glowSize: 12 });
    });
    // key points
    if (st.keypts) {
      L.forEach(o => {
        const roots = N.roots(o.F, g.vx0, g.vx1, 700).slice(0, 30);
        roots.forEach(r => g.dot(r, 0, o.col, 4.5, { hollow: true }));
        const df = dF(o.F);
        const crit = N.roots(df, g.vx0, g.vx1, 700).slice(0, 30);
        crit.forEach(c => {
          const y = o.F(c);
          if (!isFinite(y)) return;
          const isMax = N.d2(o.F, c) < 0;
          g.dot(c, y, '#ffffff', 5, { glow: 16 });
          if (crit.length <= 10) g.label(`${isMax ? 'max' : 'min'} (${fmt(c, 2)}, ${fmt(y, 2)})`, g.X(c), g.Y(y) + (isMax ? -14 : 26), '#eef2ff', { align: 'center', font: '600 11px "JetBrains Mono", monospace' });
        });
      });
    }
    // handles
    if (shaded) {
      [st.lo, st.hi].forEach((x, k) => {
        const y = handleY();
        const c = g.ctx; c.save();
        c.shadowColor = '#fff'; c.shadowBlur = 14;
        c.fillStyle = '#eef2ff'; c.beginPath(); c.arc(g.X(x), g.Y(y), 7, 0, Math.PI * 2); c.fill();
        c.shadowBlur = 0; c.fillStyle = '#0a0f1f'; c.beginPath(); c.arc(g.X(x), g.Y(y), 2.6, 0, Math.PI * 2); c.fill();
        c.restore();
        g.label(fmt(x, 2), g.X(x), g.Y(y) + 26, '#eef2ff', { align: 'center', font: '600 11px "JetBrains Mono", monospace' });
      });
    }
    // course-problem annotations: a target x (limits, f'(c)) and labelled points
    if (st.mark != null && isFinite(st.mark)) {
      g.line(st.mark, g.vy0, st.mark, g.vy1, 'rgba(240,180,90,0.55)', { dash: [6, 5], width: 1.2 });
      g.label(`x = ${fmt(st.mark, 3)}`, g.X(st.mark) + 8, 20, '#f0b45a', { font: '500 11px "JetBrains Mono", monospace' });
    }
    (st.points || []).forEach(([px, py, lab]) => {
      if (!isFinite(px) || !isFinite(py)) return;
      const hole = /hole/i.test(lab || '');
      g.dot(px, py, '#f0b45a', 5.5, { hollow: hole, glow: 14 });
      if (lab) g.label(lab, g.X(px) + 10, g.Y(py) - 12, '#f0b45a', { font: '500 11px "JetBrains Mono", monospace' });
    });
    // hover trace + tangent
    const rows = [];
    if (hoverX != null) {
      g.line(hoverX, g.vy0, hoverX, g.vy1, 'rgba(200,210,255,0.16)', { width: 1 });
      L.forEach(o => {
        const y = o.F(hoverX);
        const row = { o, y };
        if (isFinite(y)) {
          if (o.fn.tan) {
            const m = N.d(o.F, hoverX, 1e-5 * Math.max(1, Math.abs(hoverX)));
            row.m = m;
            if (isFinite(m)) {
              g.slopeLine(hoverX, y, m, hexA(o.col, 0.95), { width: 1.8, glow: true });
              g.label(`m = ${fmt(m, 3)}`, g.X(hoverX) + 14, g.Y(y) - 14, o.col, { font: '600 12px "JetBrains Mono", monospace' });
            }
          }
          g.dot(hoverX, y, o.col, 5);
        }
        rows.push(row);
      });
    }
    // HUD
    let h = '';
    if (hoverX != null && rows.length) {
      h += `<div class="lab-hud-k">x = ${fmt(hoverX, 3)}</div>`;
      rows.forEach(r => {
        h += `<div class="lab-hud-row" style="--c:${r.o.col}"><i></i>f${SUB[r.o.i]} = ${fmt(r.y, 4)}${r.m != null ? `<span>slope ${fmt(r.m, 4)}</span>` : ''}</div>`;
      });
    }
    ints.forEach(it => {
      h += `<div class="lab-hud-row lab-hud-int" style="--c:${it.o.col}"><i></i>∫<sub>${fmt(st.lo, 2)}</sub><sup>${fmt(st.hi, 2)}</sup> f${SUB[it.o.i]} dx = <b>${isFinite(it.v) ? fmt(it.v, 5) : 'undefined'}</b></div>`;
    });
    if (!L.length) h = '<div class="lab-hud-k">Type a function to begin</div>';
    hud.innerHTML = h;
    hud.classList.toggle('empty', !h);
  };

  rebuildRows();
  return {
    g,
    draw: () => g.draw(),
    usesA: () => st.fns.some((f, i) => f.show && comp[i] && comp[i].usesA),
    save() { st.view = [g.vx0, g.vx1, g.vy0, g.vy1]; },
    apply(pr) {
      st.fns = pr.fns.map((f, i) => ({ src: f.src, color: f.color ?? i, show: true, deriv: !!f.deriv, integ: !!f.integ, tan: !!f.tan }));
      st.lo = pr.lo ?? -1; st.hi = pr.hi ?? 2; st.keypts = !!pr.keypts; st.home = pr.view.slice();
      st.mark = pr.mark ?? null; st.points = pr.points || [];
      kp.set(st.keypts); syncBounds();
      g.setView(...pr.view);
      rebuildRows();
      if (pr.autoY) { fitY(); st.home = [g.vx0, g.vx1, g.vy0, g.vy1]; }
    },
    destroy() { g.destroy(); },
  };
}

/* =====================================================================
   3D SURFACES
   ===================================================================== */
function build3D(ctx) {
  const st = S.d3;
  const { side, stage } = ctx;
  const cv = E('canvas', 'lab-cv', null, stage);
  const hud = E('div', 'lab-hud', null, stage);
  E('div', 'lab-hint', '<b>drag</b> orbit · <b>wheel</b> zoom · <b>double-click</b> reset camera', stage);
  const p = new Plot3D(cv, { range: st.range, autoRotate: st.rotate, yaw: -0.8, pitch: 0.55 });
  p.zoom = 0.86;
  let comp = null;

  const sec = section(side, 'Surface');
  const fz = field(sec, 'z =', st.src, v => { st.src = v; recompile(); }, 'e.g. sin(x)cos(y)');
  E('div', 'lab-note-sm', 'Use <b>x</b>, <b>y</b> and the parameter <b>a</b>.', sec);
  const secD = section(side, 'Domain & mesh');
  const rg = range(secD, { label: 'x, y range ±', min: 0.5, max: 10, step: 0.1, value: st.range, fmt: v => v.toFixed(1), onInput: v => { st.range = v; p.range = v; p.invalidate(); } });
  E('div', 'lab-sub', 'Mesh', secD);
  const meshSeg = seg(secD, ['Coarse', 'Fine', 'Ultra'], st.res, i => { st.res = i; p.invalidate(); });
  E('div', 'lab-sub', 'Floor', secD);
  const floorSeg = seg(secD, ['None', 'Contours', 'Heat map'], st.floor, i => { st.floor = i; p.invalidate(); });
  const secO = section(side, 'Camera');
  const tRow = E('div', 'lab-btnrow', null, secO);
  const rot = toggle(tRow, 'Auto-rotate', st.rotate, v => { st.rotate = v; p.autoRotate = v; });
  const az = toggle(tRow, 'Fit height', st.autoZ, v => { st.autoZ = v; p.invalidate(); });
  const camB = E('button', 'lab-mini', 'Reset camera', E('div', 'lab-btnrow', null, secO)); camB.type = 'button';
  const resetCam = () => { p.yaw = -0.8; p.pitch = 0.55; p.zoom = 0.86; p.invalidate(); };
  camB.onclick = resetCam;
  cv.addEventListener('dblclick', resetCam);
  cv.addEventListener('wheel', e => {
    if (e.ctrlKey || e.altKey || e.shiftKey) return; // Plot3D handles modified wheel itself
    e.preventDefault();
    p.zoom = clamp(p.zoom * Math.exp(-clamp(e.deltaY, -120, 120) * 0.0014), 0.4, 3); p.invalidate();
  }, { passive: false });

  function recompile() {
    comp = compile(st.src, ['x', 'y', 'a']);
    fz.setError(comp.error);
    ctx.refreshA();
    p.invalidate();
  }

  const AX = ['#ff7a7a', '#7ee28f', '#7aa2ff'];
  p.onDraw = p => {
    p.begin();
    const R = st.range, n = [26, 40, 56][st.res], n1 = n + 1;
    if (!comp || !comp.f) { drawAxes(p, R, -1, 1, 0); p.end('#0a0e1a'); hud.innerHTML = '<div class="lab-hud-k">Type a surface z = f(x, y)</div>'; return; }
    const vals = new Float64Array(n1 * n1), fin = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
      const v = comp.f(-R + 2 * R * i / n, -R + 2 * R * j / n, S.a);
      const ok = isFinite(v) && Math.abs(v) < 1e9;
      vals[i * n1 + j] = ok ? v : NaN;
      if (ok) fin.push(v);
    }
    if (fin.length < 4) { drawAxes(p, R, -1, 1, 0); p.end('#0a0e1a'); hud.innerHTML = '<div class="lab-hud-k">Surface undefined on this domain</div>'; return; }
    fin.sort((a, b) => a - b);
    let zlo = fin[0], zhi = fin[fin.length - 1];
    const p1 = fin[Math.floor(fin.length * 0.01)], p99 = fin[Math.floor(fin.length * 0.99)], spread = (p99 - p1) || 1;
    if (zhi - p99 > 2.5 * spread) zhi = p99 + 0.5 * spread;
    if (p1 - zlo > 2.5 * spread) zlo = p1 - 0.5 * spread;
    if (zhi - zlo < 1e-9) { zlo -= 1; zhi += 1; }
    const span = zhi - zlo;
    p.zScale = st.autoZ ? (R * 0.85) / span : 1;
    const floorZ = zlo - span * 0.18;
    p.center = [0, 0, (floorZ + zhi) / 2];
    const axisZ = (0 >= floorZ && 0 <= zhi) ? 0 : floorZ;

    // floor grid
    const gs = R / 4;
    for (let k = -4; k <= 4; k++) {
      p.seg([k * gs, -R, floorZ], [k * gs, R, floorZ], 'rgba(140,160,255,0.10)', 1, { bias: -1e5 });
      p.seg([-R, k * gs, floorZ], [R, k * gs, floorZ], 'rgba(140,160,255,0.10)', 1, { bias: -1e5 });
    }
    const at = (i, j) => vals[i * n1 + j];
    const X = i => -R + 2 * R * i / n;
    if (st.floor === 2) {
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const z = (at(i, j) + at(i + 1, j) + at(i + 1, j + 1) + at(i, j + 1)) / 4;
        if (!isFinite(z)) continue;
        const c = cmap((clamp(z, zlo, zhi) - zlo) / span);
        const col = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},0.55)`;
        p.poly([[X(i), X(j), floorZ], [X(i + 1), X(j), floorZ], [X(i + 1), X(j + 1), floorZ], [X(i), X(j + 1), floorZ]], col, col, { bias: -2e5 });
      }
    } else if (st.floor === 1) {
      const L = 14;
      for (let l = 1; l < L; l++) {
        const lev = zlo + span * l / L;
        const c = cmap(l / L), col = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
          const a = at(i, j) - lev, b = at(i + 1, j) - lev, cc = at(i + 1, j + 1) - lev, d = at(i, j + 1) - lev;
          if (!(isFinite(a) && isFinite(b) && isFinite(cc) && isFinite(d))) continue;
          const q = [], x0 = X(i), y0 = X(j), h = 2 * R / n;
          if ((a > 0) !== (b > 0)) q.push([x0 + a / (a - b) * h, y0]);
          if ((b > 0) !== (cc > 0)) q.push([x0 + h, y0 + b / (b - cc) * h]);
          if ((cc > 0) !== (d > 0)) q.push([x0 + h - cc / (cc - d) * h, y0 + h]);
          if ((d > 0) !== (a > 0)) q.push([x0, y0 + h - d / (d - a) * h]);
          for (let k = 0; k + 1 < q.length; k += 2) p.seg([q[k][0], q[k][1], floorZ], [q[k + 1][0], q[k + 1][1], floorZ], col, 1.3, { bias: -1.5e5, alpha: 0.85 });
        }
      }
    }
    drawAxes(p, R, floorZ, zhi + span * 0.12, axisZ);
    let k = 0;
    p.surface(() => vals[k++], -R, R, -R, R, n, { zmin: zlo, zmax: zhi, clip: [zlo, zhi], alpha: 0.93 });
    p.end('#0a0e1a');
    hud.innerHTML = `<div class="lab-hud-k">z range</div><div class="lab-hud-row" style="--c:#f0b45a"><i></i>${fmt(zlo, 3)} … ${fmt(zhi, 3)}</div>` +
      (st.autoZ && Math.abs(p.zScale - 1) > 0.05 ? `<div class="lab-hud-sm">height scaled ×${fmt(p.zScale, 2)}</div>` : '');
  };
  function drawAxes(p, R, z0, z1, az) {
    const r = R * 1.15;
    p.seg([-r, 0, az], [r, 0, az], AX[0] + 'aa', 1.4, { bias: -0.5 });
    p.seg([0, -r, az], [0, r, az], AX[1] + 'aa', 1.4, { bias: -0.5 });
    p.seg([0, 0, z0], [0, 0, z1], AX[2] + 'aa', 1.4, { bias: -0.5 });
    p.label([r * 1.08, 0, az], 'x', AX[0]); p.label([0, r * 1.08, az], 'y', AX[1]); p.label([0, 0, z1 + (z1 - z0) * 0.06], 'z', AX[2]);
  }

  recompile();
  return {
    p,
    draw: () => p.invalidate(),
    usesA: () => !!(comp && comp.usesA),
    apply(pr) {
      st.src = pr.src; st.range = pr.range ?? 3; st.floor = pr.floor ?? 1;
      fz.input.value = st.src; rg.set(st.range); p.range = st.range; floorSeg.set(st.floor);
      recompile(); resetCam();
    },
    destroy() { p.ro.disconnect(); },
  };
}

/* =====================================================================
   PARAMETRIC / POLAR CURVES
   ===================================================================== */
function buildPP(ctx) {
  const st = S.pp;
  const { side, stage } = ctx;
  const cv = E('canvas', 'lab-cv', null, stage);
  const hud = E('div', 'lab-hud', null, stage);
  E('div', 'lab-hint', '<b>drag</b> pan · <b>wheel</b> zoom · <b>double-click</b> fit curve', stage);
  const g = new Plot2D(cv, { xmin: -4, xmax: 4, ymin: -3, ymax: 3, equal: true });
  g.onClick = () => { };
  let cx = null, cy = null, cr = null, maxSpeed = 1;

  const sec = section(side, 'Curve');
  const kindSeg = seg(sec, ['Parametric', 'Polar'], st.kind, i => { st.kind = i; showKind(); recompile(); fit(); });
  const fx = field(sec, 'x(t) =', st.x, v => { st.x = v; recompile(); }, 'e.g. cos(3t)');
  const fy = field(sec, 'y(t) =', st.y, v => { st.y = v; recompile(); }, 'e.g. sin(2t)');
  const fr = field(sec, 'r(θ) =', st.r, v => { st.r = v; recompile(); }, 'e.g. cos(4θ)  (type θ, theta or t)');
  const tRow = E('div', 'lab-bounds', null, sec);
  const tLab = E('span', 'lab-field-label', 't from', tRow);
  const t0In = E('input', 'lab-input lab-num', null, tRow);
  E('span', 'lab-field-label', 'to', tRow);
  const t1In = E('input', 'lab-input lab-num', null, tRow);
  t0In.value = st.t0; t1In.value = st.t1;
  t0In.addEventListener('change', () => { st.t0 = t0In.value; recompile(); fit(); });
  t1In.addEventListener('change', () => { st.t1 = t1In.value; recompile(); fit(); });
  E('div', 'lab-note-sm', 'Bounds accept expressions like <b>2pi</b> or <b>12π</b>.', sec);

  const secT = section(side, 'Trace');
  const pr = E('div', 'lab-playrow', null, secT);
  const playB = E('button', 'lab-play', st.playing ? PAUSE : PLAY, pr); playB.type = 'button';
  playB.title = 'Play / pause the tracing dot';
  playB.onclick = () => { st.playing = !st.playing; if (st.playing && st.prog >= 1) st.prog = 0; playB.innerHTML = st.playing ? PAUSE : PLAY; };
  const scrub = range(pr, { label: 'progress', min: 0, max: 1, step: 0.001, value: st.prog, fmt: v => Math.round(v * 100) + '%', onInput: v => { st.prog = v; st.playing = false; playB.innerHTML = PLAY; g.draw(); } });
  range(secT, { label: 'speed', min: 0.2, max: 3, step: 0.05, value: st.speed, fmt: v => v.toFixed(2) + '×', onInput: v => { st.speed = v; } });
  const tg = E('div', 'lab-btnrow', null, secT);
  toggle(tg, 'Velocity vector', st.vec, v => { st.vec = v; g.draw(); });
  toggle(tg, 'Ghost path', st.ghost, v => { st.ghost = v; g.draw(); });
  const fitB = E('button', 'lab-mini', 'Fit curve', E('div', 'lab-btnrow', null, secT)); fitB.type = 'button';
  fitB.onclick = () => fit();

  function showKind() {
    fx.el.style.display = fy.el.style.display = st.kind === 0 ? '' : 'none';
    fr.el.style.display = st.kind === 1 ? '' : 'none';
    tLab.textContent = st.kind === 1 ? 'θ from' : 't from';
  }
  function bounds() { return [num(st.t0, 0), num(st.t1, 2 * Math.PI)]; }
  function recompile() {
    cx = cy = cr = null;
    if (st.kind === 0) {
      const a = compile(st.x, ['t', 'a']), b = compile(st.y, ['t', 'a']);
      fx.setError(a.error); fy.setError(b.error);
      if (a.f && b.f) { cx = t => a.f(t, S.a); cy = t => b.f(t, S.a); }
      st._usesA = !!(a.usesA || b.usesA);
    } else {
      const c = compile(st.r, ['t', 'a']);
      fr.setError(c.error);
      if (c.f) { cr = t => c.f(t, S.a); cx = t => cr(t) * Math.cos(t); cy = t => cr(t) * Math.sin(t); }
      st._usesA = !!c.usesA;
    }
    computeSpeed();
    ctx.refreshA();
    g.draw();
  }
  function computeSpeed() {
    maxSpeed = 1e-9;
    if (!cx) return;
    const [t0, t1] = bounds();
    for (let i = 0; i <= 300; i++) {
      const t = t0 + (t1 - t0) * i / 300, s = Math.hypot(N.d(cx, t), N.d(cy, t));
      if (isFinite(s)) maxSpeed = Math.max(maxSpeed, s);
    }
  }
  function fit() {
    if (!cx) return;
    const [t0, t1] = bounds();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (let i = 0; i <= 1500; i++) {
      const t = t0 + (t1 - t0) * i / 1500, x = cx(t), y = cy(t);
      if (!isFinite(x) || !isFinite(y)) continue;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    if (!isFinite(x0)) return;
    const pad = Math.max(x1 - x0, y1 - y0, 0.5) * 0.14;
    g.setView(x0 - pad, x1 + pad, y0 - pad, y1 + pad);
  }
  panZoom(g, fit);

  const GRAD = ['#2a7f6a', '#4fe3b8', '#b8f5e3'];
  function gradCol(u) {
    const k = Math.min(GRAD.length - 2, Math.floor(u * (GRAD.length - 1))), f = u * (GRAD.length - 1) - k;
    const A = parseInt(GRAD[k].slice(1), 16), B = parseInt(GRAD[k + 1].slice(1), 16);
    const ch = s => Math.round(((A >> s) & 255) * (1 - f) + ((B >> s) & 255) * f);
    return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
  }

  g.onDraw = g => {
    g.clear('#0a0e1a'); g.grid();
    if (!cx) { hud.innerHTML = '<div class="lab-hud-k">Type a curve to begin</div>'; return; }
    const [t0, t1] = bounds();
    const n = clamp(Math.round(Math.abs(t1 - t0) * 120), 600, 6000);
    if (st.ghost) g.param(cx, cy, t0, t1, 'rgba(170,180,240,0.55)', { samples: n, width: 1.3, glow: false, alpha: 0.45 });
    const prog = clamp(st.prog, 0, 1), tc = t0 + (t1 - t0) * prog;
    const CH = 48;
    for (let k = 0; k < CH; k++) {
      const a = k / CH, b = (k + 1) / CH;
      if (a >= prog) break;
      const ta = t0 + (t1 - t0) * a, tb = t0 + (t1 - t0) * Math.min(b, prog);
      g.param(cx, cy, ta, tb, gradCol(a), { samples: Math.max(4, Math.ceil(n / CH)), width: 2.8 });
    }
    const x = cx(tc), y = cy(tc);
    let rows = `<div class="lab-hud-k">${st.kind === 1 ? 'θ' : 't'} = ${fmt(tc, 3)}</div>`;
    if (isFinite(x) && isFinite(y)) {
      if (st.kind === 1) {
        g.line(0, 0, x, y, '#f0b45a', { width: 1.6, dash: [5, 4], glow: true });
        g.dot(0, 0, '#f0b45a', 3.5);
        rows += `<div class="lab-hud-row" style="--c:#f0b45a"><i></i>r = ${fmt(cr(tc), 4)}</div>`;
      }
      const vx = N.d(cx, tc), vy = N.d(cy, tc), sp = Math.hypot(vx, vy);
      if (st.vec && isFinite(sp) && sp > 1e-9) {
        const L = (g.vx1 - g.vx0) * 0.16 * (sp / maxSpeed);
        g.arrow(x, y, x + vx / sp * L, y + vy / sp * L, '#7aa2ff', { width: 2.2, glow: true });
      }
      g.dot(x, y, '#ffffff', 6, { glow: 18 });
      rows += `<div class="lab-hud-row" style="--c:#4fe3b8"><i></i>(x, y) = (${fmt(x, 3)}, ${fmt(y, 3)})</div>`;
      if (isFinite(sp)) rows += `<div class="lab-hud-row" style="--c:#7aa2ff"><i></i>speed |r′| = ${fmt(sp, 3)}</div>`;
    }
    hud.innerHTML = rows;
    scrub.set(prog);
  };

  showKind();
  recompile();
  if (!st.fitted || !st.view) { fit(); st.fitted = true; } else g.setView(...st.view);
  let hold = 0;
  return {
    g,
    draw: () => g.draw(),
    usesA: () => !!st._usesA,
    onA() { computeSpeed(); },
    tick(dt) {
      if (!st.playing) return false;
      if (st.prog >= 1) { hold += dt; if (hold > 0.9) { hold = 0; st.prog = 0; } return true; }
      st.prog = Math.min(1, st.prog + dt * st.speed / 7);
      return true;
    },
    save() { st.view = [g.vx0, g.vx1, g.vy0, g.vy1]; },
    apply(p) {
      st.kind = p.kind; st.x = p.x || st.x; st.y = p.y || st.y; st.r = p.r || st.r; st.t0 = p.t0; st.t1 = p.t1;
      st.vec = p.vec ?? st.vec; st.prog = 0; st.playing = true; playB.innerHTML = PAUSE;
      fx.input.value = st.x; fy.input.value = st.y; fr.input.value = st.r; t0In.value = st.t0; t1In.value = st.t1;
      kindSeg.set(st.kind); showKind(); recompile(); fit();
    },
    destroy() { g.destroy(); },
  };
}

/* =====================================================================
   gallery thumbnails
   ===================================================================== */
function sizeCanvas(cv, w, h) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = w * dpr; cv.height = h * dpr;
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  return c;
}
function thumbBg(c, w, h) {
  c.fillStyle = '#0a0e1a'; c.fillRect(0, 0, w, h);
}
function thumb2D(cv, pr, w, h) {
  const c = sizeCanvas(cv, w, h); thumbBg(c, w, h);
  const [x0, x1, y0, y1] = pr.view, A = pr.a ?? 1;
  const X = x => (x - x0) / (x1 - x0) * w, Y = y => h - (y - y0) / (y1 - y0) * h;
  c.strokeStyle = 'rgba(200,210,255,0.22)'; c.lineWidth = 1;
  c.beginPath(); c.moveTo(0, Y(0)); c.lineTo(w, Y(0)); c.moveTo(X(0), 0); c.lineTo(X(0), h); c.stroke();
  pr.fns.forEach((fd, i) => {
    const cm = compile(fd.src, ['x', 'a']); if (!cm.f) return;
    const col = PAL[fd.color ?? i], f = x => cm.f(x, A);
    if (fd.integ) {
      c.fillStyle = hexA(col, 0.3); c.beginPath(); c.moveTo(X(pr.lo), Y(0));
      for (let k = 0; k <= 80; k++) { const x = pr.lo + (pr.hi - pr.lo) * k / 80, y = f(x); c.lineTo(X(x), Y(isFinite(y) ? clamp(y, y0 - 9, y1 + 9) : 0)); }
      c.lineTo(X(pr.hi), Y(0)); c.fill();
    }
    c.save(); c.strokeStyle = col; c.lineWidth = 2; c.shadowColor = col; c.shadowBlur = 8; c.beginPath();
    let pen = false, py = null;
    for (let k = 0; k <= w * 2; k++) {
      const x = x0 + (x1 - x0) * k / (w * 2), y = f(x);
      if (!isFinite(y) || (py != null && Math.abs(y - py) > (y1 - y0))) { pen = false; py = isFinite(y) ? y : null; if (!isFinite(y)) continue; }
      const yy = clamp(Y(y), -50, h + 50);
      pen ? c.lineTo(X(x), yy) : c.moveTo(X(x), yy); pen = true; py = y;
    }
    c.stroke(); c.restore();
  });
}
function thumbPP(cv, pr, w, h) {
  const c = sizeCanvas(cv, w, h); thumbBg(c, w, h);
  const A = pr.a ?? 1;
  let fx, fy;
  if (pr.kind === 0) { const a = compile(pr.x, ['t', 'a']), b = compile(pr.y, ['t', 'a']); if (!a.f || !b.f) return; fx = t => a.f(t, A); fy = t => b.f(t, A); }
  else { const r = compile(pr.r, ['t', 'a']); if (!r.f) return; fx = t => r.f(t, A) * Math.cos(t); fy = t => r.f(t, A) * Math.sin(t); }
  const t0 = num(pr.t0, 0), t1 = num(pr.t1, 6.283), n = 1400, pts = [];
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (let i = 0; i <= n; i++) {
    const t = t0 + (t1 - t0) * i / n, x = fx(t), y = fy(t);
    pts.push([x, y]);
    if (isFinite(x) && isFinite(y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }
  const s = Math.min((w - 20) / ((x1 - x0) || 1), (h - 20) / ((y1 - y0) || 1));
  const ox = w / 2 - (x0 + x1) / 2 * s, oy = h / 2 + (y0 + y1) / 2 * s;
  c.save(); c.strokeStyle = ACC; c.lineWidth = 1.5; c.shadowColor = ACC; c.shadowBlur = 7; c.lineJoin = 'round';
  c.beginPath(); let pen = false;
  pts.forEach(([x, y]) => {
    if (!isFinite(x) || !isFinite(y)) { pen = false; return; }
    pen ? c.lineTo(ox + x * s, oy - y * s) : c.moveTo(ox + x * s, oy - y * s); pen = true;
  });
  c.stroke(); c.restore();
}
function thumb3D(cv, pr) {
  const cm = compile(pr.src, ['x', 'y', 'a']);
  if (!cm.f) return null;
  const A = pr.a ?? 1, R = pr.range ?? 3;
  const p = new Plot3D(cv, { range: R, autoRotate: false, yaw: -0.8, pitch: 0.6 });
  p.onDraw = p => {
    p.begin();
    const n = 18, vals = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const v = cm.f(-R + 2 * R * i / n, -R + 2 * R * j / n, A); vals.push(isFinite(v) ? v : NaN); }
    const fin = vals.filter(isFinite);
    const zlo = Math.min(...fin), zhi = Math.max(...fin), span = (zhi - zlo) || 1;
    p.zScale = R * 0.95 / span; p.center = [0, 0, (zlo + zhi) / 2];
    let k = 0;
    p.surface(() => vals[k++], -R, R, -R, R, n, { zmin: zlo, zmax: zhi, alpha: 0.95 });
    p.end('#0a0e1a');
  };
  p.invalidate();
  return p;
}

/* =====================================================================
   COURSE PROBLEMS: reuse problems from the lessons, or generate fresh ones per concept
   ===================================================================== */
/* --- TeX -> parser expression (good enough for the course's problem statements) --- */
function texToExpr(src) {
  const s = src.replace(/\\(displaystyle|left|right|big|Big|bigl|bigr|Bigl|Bigr)\b/g, '')
    .replace(/\\[,;:! ]/g, ' ').replace(/\\(dfrac|tfrac)/g, '\\frac').replace(/\\(cdot|times)/g, '*')
    .replace(/\\operatorname\{(\w+)\}/g, '\\$1').replace(/\\mathrm\{(\w+)\}/g, '$1');
  function group(str, i) {
    while (str[i] === ' ') i++;
    if (str[i] === '{') {
      let d = 0, j = i;
      for (; j < str.length; j++) { if (str[j] === '{') d++; else if (str[j] === '}') { d--; if (!d) break; } }
      if (d) throw new Error('brace');
      return [str.slice(i + 1, j), j + 1];
    }
    if (str[i] === '\\') { const m = /^\\[a-zA-Z]+/.exec(str.slice(i)); if (!m) throw new Error('tex'); return [m[0], i + m[0].length]; }
    if (str[i] === undefined) throw new Error('end');
    return [str[i], i + 1];
  }
  function conv(str) {
    let out = '', i = 0;
    while (i < str.length) {
      if (str.startsWith('\\frac', i)) { const [a, j] = group(str, i + 5); const [b, k] = group(str, j); out += '((' + conv(a) + ')/(' + conv(b) + '))'; i = k; continue; }
      if (str.startsWith('\\sqrt', i)) {
        let j = i + 5, n = null;
        if (str[j] === '[') { const e = str.indexOf(']', j); n = str.slice(j + 1, e); j = e + 1; }
        const [a, k] = group(str, j);
        out += n ? '((' + conv(a) + ')^(1/(' + n + ')))' : 'sqrt(' + conv(a) + ')'; i = k; continue;
      }
      if (str[i] === '^') { const [a, j] = group(str, i + 1); const c = conv(a).trim(); out += /^[\w.]+$/.test(c) ? '^' + c + ' ' : '^(' + c + ')'; i = j; continue; }
      if (str[i] === '{') { const [a, j] = group(str, i); out += '(' + conv(a) + ')'; i = j; continue; }
      out += str[i]; i++;
    }
    return out;
  }
  let e = conv(s);
  e = e.replace(/\\(arcsin|arccos|arctan|sinh|cosh|tanh|sin|cos|tan|sec|csc|cot|ln|log|exp)\b/g, ' $1 ')
    .replace(/\\pi\b/g, ' pi ').replace(/\\theta\b/g, ' θ ').replace(/\\(mid|lvert|rvert|vert)\b/g, '|');
  if (/[\\_&]/.test(e)) throw new Error('unsupported');
  e = e.replace(/\s+/g, ' ').trim();
  if (!e) throw new Error('empty');
  return e;
}
function cutTop(s, seps) {
  let d = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if ('({['.includes(c)) d++; else if (')}]'.includes(c)) d--;
    if (d === 0) for (const sp of seps) if (s.startsWith(sp, i)) return s.slice(0, i);
  }
  return s;
}
const STOP = ['=', ',', ';', '\\quad', '\\qquad', '\\text', '\\le', '\\ge', '<', '>', '\\hbox', '\\to'];
function mathSegs(q) { const r = []; String(q).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g, (m, a, b) => r.push(a || b)); return r; }
function bound(t) { t = t.trim(); if (/\\infty/.test(t)) return /-/.test(t) ? -Infinity : Infinity; return num(texToExpr(t), NaN); }
/* user-facing rename of a variable (e.g. t -> x) using the same letter-run splitting as compile() */
function rename(src, from, to) {
  return String(src).replace(/[a-zA-Zπθ_]+/g, run => {
    let w = run, out = '';
    while (w.length) {
      const lw = w.toLowerCase();
      const fn = NAMES.find(n => lw.startsWith(n));
      if (fn) { out += fn; w = w.slice(fn.length); continue; }
      if (lw.startsWith(from)) { out += to; w = w.slice(from.length); continue; }
      out += w[0]; w = w.slice(1);
    }
    return out;
  });
}
function classify(q) {
  for (const m of mathSegs(q)) {
    let r;
    try {
      if (/\\i+nt\s*\\i*nt|\\iint|\\oint|\\sum|\\langle.*,.*,.*\\rangle|\\mathbf|\\vec/.test(m)) continue;
      if ((r = /\\lim_\{?\s*([a-z])\s*\\to\s*([^}]*?)\^?([+-])?\s*\}/.exec(m))) {
        const rest = cutTop(m.slice(r.index + r[0].length), ['=', ',']);
        return { kind: 'limit', v: r[1], at: bound(r[2]), side: r[3] || '', expr: texToExpr(rest) };
      }
      if ((r = /\\int_\{([^}]*)\}\^\{([^}]*)\}(.*?)\\?,?\s*d\s*([a-z])\b/.exec(m)) || (r = /\\int_\{?([^{}^\s]*?)\}?\^\{?([^{}\s]*?)\}?\s(.*?)\\?,?\s*d\s*([a-z])\b/.exec(m)) || (r = /\\int_(\S)\^(\S)(.*?)\\?,?\s*d\s*([a-z])\b/.exec(m))) {
        return { kind: 'integral', lo: bound(r[1]), hi: bound(r[2]), expr: texToExpr(r[3]), v: r[4] };
      }
      if ((r = /\\frac\{d\}\{d([a-z])\}\s*/.exec(m))) {
        return { kind: 'deriv', v: r[1], expr: texToExpr(cutTop(m.slice(r.index + r[0].length), ['=', ','])) };
      }
      if ((r = /(?:^|[^a-zA-Z\\])([fghF])\(\s*x\s*,\s*y\s*\)\s*=/.exec(m)) || (r = /(?:^|[^a-zA-Z\\])(z)\s*=/.exec(m))) {
        return { kind: 'surface', expr: texToExpr(cutTop(m.slice(r.index + r[0].length), STOP)) };
      }
      if ((r = /(?:^|[^a-zA-Z\\])r\s*=\s*/.exec(m)) && /theta/.test(m)) {
        return { kind: 'polar', expr: texToExpr(cutTop(m.slice(r.index + r[0].length), STOP)) };
      }
      const px = /(?:^|[^a-zA-Z\\])x\s*(?:\(t\))?\s*=\s*/.exec(m), py = /(?:^|[^a-zA-Z\\])y\s*(?:\(t\))?\s*=\s*/.exec(m);
      if (px && py && /t/.test(m)) {
        return { kind: 'param', x: texToExpr(cutTop(m.slice(px.index + px[0].length), STOP)), y: texToExpr(cutTop(m.slice(py.index + py[0].length), STOP)) };
      }
      if ((r = /\\langle(.*)\\rangle/.exec(m)) && /t/.test(r[1])) {
        const parts = []; let d = 0, last = 0; const b = r[1];
        for (let i = 0; i < b.length; i++) { const c = b[i]; if ('({['.includes(c)) d++; else if (')}]'.includes(c)) d--; else if (c === ',' && !d) { parts.push(b.slice(last, i)); last = i + 1; } }
        parts.push(b.slice(last));
        if (parts.length === 2) return { kind: 'param', x: texToExpr(parts[0]), y: texToExpr(parts[1]) };
        continue;
      }
      if ((r = /(?:^|[^a-zA-Z\\])([fghyPVsAC])\(\s*([xt])\s*\)\s*=\s*/.exec(m)) || (r = /(?:^|[^a-zA-Z\\])(y)\s*=\s*/.exec(m))) {
        const ex = cutTop(m.slice(r.index + r[0].length), STOP);
        if (/\\begin/.test(ex)) continue;
        const fe = texToExpr(ex);
        return { kind: 'fn', v: r[2] || (!/x/.test(fe) && /t/.test(fe) ? 't' : 'x'), expr: fe };
      }
    } catch (e) { continue; }
  }
  return null;
}
/* sample-check a 1-variable (x) or 2-variable expression */
function plottable(src, vars, lo = -3, hi = 3) {
  const c = compile(src, vars);
  if (!c.f) return false;
  let fin = 0;
  for (let i = 0; i < 40; i++) { const x = lo + (hi - lo) * ((i * 0.618 + 0.1) % 1), y = lo + (hi - lo) * ((i * 0.377 + 0.3) % 1); if (isFinite(c.f(x, y, 1))) fin++; }
  return fin >= 6;
}
const isTrig = s => /sin|cos|tan|sec|csc|cot|θ|pi/.test(s);
/* turn a classified problem into a Lab load spec {mode, ...preset} */
function toLoad(c) {
  const x = (src, v) => (v && v !== 'x') ? rename(src, v, 'x') : src;
  if (c.kind === 'limit') {
    const src = x(c.expr, c.v);
    if (!plottable(src, ['x', 'a'], isFinite(c.at) ? c.at - 3 : 1, isFinite(c.at) ? c.at + 3 : 40)) return null;
    const view = isFinite(c.at) ? [c.at - 4, c.at + 4, -5, 5] : c.at > 0 ? [-2, 60, -5, 5] : [-60, 2, -5, 5];
    return { mode: '2d', fns: [{ src }], view, autoY: true, mark: isFinite(c.at) ? c.at : null };
  }
  if (c.kind === 'integral') {
    const src = x(c.expr, c.v);
    if (!isFinite(c.lo) && !isFinite(c.hi)) return null;
    const lo = isFinite(c.lo) ? c.lo : -40, hi = isFinite(c.hi) ? c.hi : 40;
    if (!(hi > lo) || !plottable(src, ['x', 'a'], lo, hi)) return null;
    const pad = Math.max(1, (Math.min(hi, lo + 12) - lo) * 0.35);
    return { mode: '2d', fns: [{ src, integ: true }], lo, hi, view: [lo - pad, Math.min(hi, lo + 12) + pad, -5, 5], autoY: true };
  }
  if (c.kind === 'fn' || c.kind === 'deriv') {
    const src = x(c.expr, c.v);
    if (!plottable(src, ['x', 'a'])) return null;
    return { mode: '2d', fns: [{ src, deriv: true, tan: true }], view: isTrig(src) ? [-7, 7, -4, 4] : [-6, 6, -6, 6], autoY: true };
  }
  if (c.kind === 'surface') {
    if (!plottable(c.expr, ['x', 'y', 'a'])) return null;
    return { mode: '3d', src: c.expr, range: 3, floor: 1 };
  }
  if (c.kind === 'polar') {
    const r = c.expr;
    if (!compile(r, ['t', 'a']).f) return null;
    return { mode: 'param', kind: 1, r, t0: '0', t1: '2pi' };
  }
  if (c.kind === 'param') {
    if (!compile(c.x, ['t', 'a']).f || !compile(c.y, ['t', 'a']).f) return null;
    const trig = isTrig(c.x + c.y);
    return { mode: 'param', kind: 0, x: c.x, y: c.y, t0: trig ? '0' : '-2', t1: trig ? '2pi' : '2', vec: true };
  }
  return null;
}
/* collect every graphable problem in a lesson (cached) */
const LIB = {};
function lessonItems(L) {
  if (LIB[L.id]) return LIB[L.id];
  const items = [];
  const add = (src, p, kind) => {
    const q = p.q || p.problem;
    if (!q) return;
    let load = null;
    if (p.plot && p.plot.fns) {
      const fns = p.plot.fns.filter(f => compile(f, ['x', 'a']).f).map(f => ({ src: f }));
      if (fns.length) load = { mode: '2d', fns, view: p.plot.view || [-6, 6, -4, 4], points: p.plot.points || [] };
    } else {
      const c = classify(q);
      if (c) load = toLoad(c);
    }
    if (!load) return;
    items.push({ lesson: L, src, kind, q, p, load });
  };
  (L.blocks || []).filter(b => b.t === 'example').forEach((b, i) => add(`Lesson example ${i + 1}`, b, 'example'));
  (L.checkpoints || []).forEach((p, i) => add(`Checkpoint ${i + 1}`, p, 'problem'));
  const pr = (CJ && CJ.practice && CJ.practice[L.id]) || null;
  if (pr) {
    (pr.examples || []).forEach(e => add(`Example · ${e.variation || e.title}`, e, 'example'));
    (pr.sets || []).forEach(set => (set.problems || []).forEach((p, i) => add(`${set.name} ${i + 1}`, p, 'problem')));
  }
  return (LIB[L.id] = items);
}

/* --- generators: fresh random problems per concept --- */
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const nz = (a, b) => { let v = 0; while (!v) v = ri(a, b); return v; };
const r4 = v => +(+v).toFixed(4);
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
function frac(n, d) { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`; }
/* polynomial from [[coef, power]] -> {tex, src} */
function poly(terms, v = 'x') {
  let tex = '', src = '';
  terms.filter(t => t[0] !== 0).forEach(([c, p], i) => {
    const neg = c < 0, a = Math.abs(c);
    const vt = p === 0 ? '' : p === 1 ? v : `${v}^{${p}}`, vs = p === 0 ? '' : p === 1 ? v : `${v}^${p}`;
    const ct = (a === 1 && p !== 0) ? '' : String(a);
    tex += (i ? (neg ? ' - ' : ' + ') : (neg ? '-' : '')) + ct + vt;
    src += (i ? (neg ? ' - ' : ' + ') : (neg ? '-' : '')) + ct + vs;
  });
  return { tex: tex || '0', src: src || '0' };
}
const lin = (c, v = 'x') => c === 0 ? v : c > 0 ? `${v} - ${c}` : `${v} + ${-c}`;
const GEN = {
  functions() {
    const bases = [['x^2', 'x^2', a => `(${a})^2`], ['|x|', '|x|', a => `abs(${a})`], ['\\sqrt{x}', '\\sqrt{x}', a => `sqrt(${a})`], ['\\sin x', '\\sin x', a => `sin(${a})`]];
    const [bt, , F] = pick(bases), A = pick([2, -1, 3, -2, 0.5]), h = ri(-3, 3), k = ri(-3, 3);
    const inner = lin(h);
    return {
      q: `Starting from $y=f(x)$ with $f(x)=${bt}$, describe how to get the graph of $y=${A === 1 ? '' : A === -1 ? '-' : A}f(${inner})${k ? (k > 0 ? '+' + k : k) : ''}$. Then compare with the Lab.`,
      answer: `${Math.abs(A) !== 1 ? `Stretch vertically by ${Math.abs(A)}${A < 0 ? ' and reflect across the x-axis' : ''}` : A < 0 ? 'Reflect across the x-axis' : 'No stretch'}, shift ${h >= 0 ? 'right' : 'left'} ${Math.abs(h)}, and ${k >= 0 ? 'up' : 'down'} ${Math.abs(k)}. The key point $(0,0)$ moves to $(${h},${k})$.`,
      steps: ['Inside changes act on $x$ (horizontal) and work "backwards": $x-h$ moves the graph right by $h$.', 'Outside changes act on $y$: multiply by $a$ to stretch (negative flips), add $k$ to shift up.', 'Track one key point: $(0,0)$ on $f$ lands at $(h,k)$.'],
      load: { mode: '2d', fns: [{ src: F('x'), color: 4 }, { src: `${A}*${F(inner)} + ${k}` }], view: [-8, 8, -6, 6], points: [[h, k, `(${h}, ${k})`]] },
    };
  },
  limits() {
    const c = nz(-3, 3); let b = ri(-4, 4); if (b === -c) b++;
    const num_ = poly([[1, 2], [b - c, 1], [-b * c, 0]]), L = c + b;
    return {
      q: `Evaluate $\\displaystyle\\lim_{x\\to ${c}}\\frac{${num_.tex}}{${lin(c)}}$. Zoom in near $x=${c}$: what height does the graph approach?`,
      answer: `$${L}$`,
      steps: [`Plugging in $x=${c}$ gives $\\frac{0}{0}$, so simplify first.`, `Factor: $${num_.tex}=(${lin(c)})(${lin(-b)})$.`, `Cancel $(${lin(c)})$ (allowed since $x\\ne${c}$) to get $${lin(-b)}$.`, `Now substitute: $${c}${b >= 0 ? '+' : ''}${b}=${L}$. The graph has a hole at $(${c},${L})$.`],
      load: { mode: '2d', fns: [{ src: `(${num_.src})/(${lin(c)})` }], view: [c - 4, c + 4, L - 5, L + 5], mark: c, points: [[c, L, 'hole']] },
    };
  },
  continuity() {
    const p = ri(1, 4), q = nz(-9, 9), f = x => x * x * x + p * x + q;
    const root = N.roots(f, -6, 6)[0], m = Math.floor(root);
    const P = poly([[1, 3], [p, 1], [q, 0]]);
    return {
      q: `Use the Intermediate Value Theorem to show $f(x)=${P.tex}$ has a root between $${m}$ and $${m + 1}$. Then estimate it.`,
      answer: `$f(${m})=${f(m)}$ and $f(${m + 1})=${f(m + 1)}$ have opposite signs, and $f$ is continuous, so a root exists. It is $x\\approx${r4(root)}$.`,
      steps: ['Polynomials are continuous everywhere, so the IVT applies on any interval.', `Evaluate the endpoints: $f(${m})=${f(m)}$, $f(${m + 1})=${f(m + 1)}$.`, 'Opposite signs mean the graph must cross $y=0$ in between.', 'Bisect (or zoom in on the Lab graph) to estimate the root.'],
      load: { mode: '2d', fns: [{ src: P.src }], view: [-4, 4, -10, 10], autoY: false, keypts: true, points: [[m, f(m), `f(${m})`], [m + 1, f(m + 1), `f(${m + 1})`]] },
    };
  },
  derivative() {
    const n = ri(2, 4), A = nz(-3, 3), B = nz(-5, 5), C = ri(-4, 4), c = nz(-2, 2);
    const P = poly([[A, n], [B, 1], [C, 0]]), D = poly([[A * n, n - 1], [B, 0]]);
    const val = A * n * Math.pow(c, n - 1) + B, fc = A * Math.pow(c, n) + B * c + C;
    return {
      q: `Let $f(x)=${P.tex}$. Find $f'(${c})$, the slope of the tangent line at $x=${c}$.`,
      answer: `$f'(x)=${D.tex}$, so $f'(${c})=${val}$.`,
      steps: ['Differentiate term by term with the power rule $\\frac{d}{dx}x^n=nx^{n-1}$.', `$f'(x)=${D.tex}$.`, `Substitute $x=${c}$: $f'(${c})=${val}$.`, 'Hover at the marked $x$ in the Lab: the tangent slope readout should match.'],
      load: { mode: '2d', fns: [{ src: P.src, tan: true, deriv: true }], view: [c - 4, c + 4, fc - 8, fc + 8], autoY: true, mark: c, points: [[c, fc, `slope ${val}`]] },
    };
  },
  rules() {
    if (Math.random() < 0.5) return GEN.derivative();
    const B = nz(-4, 4), c = pick([0, 1, -1]);
    const val = (c * c + 2 * c + B) * Math.exp(c);
    return {
      q: `Use the product rule to differentiate $f(x)=(x^2${B > 0 ? '+' : ''}${B})e^x$, then evaluate $f'(${c})$.`,
      answer: `$f'(x)=(x^2+2x${B > 0 ? '+' : ''}${B})e^x$, so $f'(${c})\\approx${r4(val)}$.`,
      steps: ["Product rule: $(uv)'=u'v+uv'$ with $u=x^2" + (B > 0 ? '+' : '') + B + "$, $v=e^x$.", `$f'(x)=2x\\,e^x+(x^2${B > 0 ? '+' : ''}${B})e^x$.`, `Factor out $e^x$: $(x^2+2x${B > 0 ? '+' : ''}${B})e^x$.`, `At $x=${c}$: $\\approx${r4(val)}$.`],
      load: { mode: '2d', fns: [{ src: `(x^2 + ${B})e^x`, tan: true, deriv: true }], view: [-5, 2.5, -6, 8], autoY: true, mark: c },
    };
  },
  chain() {
    const k = nz(1, 3), c = pick([0.5, 1, -0.5]);
    const T = pick([
      { f: `\\sin(${k}x^2)`, s: `sin(${k}x^2)`, d: `${2 * k}x\\cos(${k}x^2)`, D: x => 2 * k * x * Math.cos(k * x * x) },
      { f: `e^{${k}x^2}`, s: `e^(${k}x^2)`, d: `${2 * k}x\\,e^{${k}x^2}`, D: x => 2 * k * x * Math.exp(k * x * x) },
      { f: `\\ln(x^2+${k})`, s: `ln(x^2 + ${k})`, d: `\\frac{2x}{x^2+${k}}`, D: x => 2 * x / (x * x + k) },
      { f: `(${k}x+1)^5`, s: `(${k}x + 1)^5`, d: `${5 * k}(${k}x+1)^4`, D: x => 5 * k * Math.pow(k * x + 1, 4) },
    ]);
    return {
      q: `Differentiate $f(x)=${T.f}$ with the chain rule, then evaluate $f'(${c})$.`,
      answer: `$f'(x)=${T.d}$, so $f'(${c})\\approx${r4(T.D(c))}$.`,
      steps: ['Identify the outer function and the inner function.', 'Chain rule: derivative of the outer (evaluated at the inner) times the derivative of the inner.', `$f'(x)=${T.d}$.`, `Substitute $x=${c}$ to get $\\approx${r4(T.D(c))}$.`],
      load: { mode: '2d', fns: [{ src: T.s, tan: true, deriv: true }], view: [-3, 3, -5, 5], autoY: true, mark: c },
    };
  },
  shape() {
    const p = ri(1, 2), q = ri(-3, 3);
    const P = poly([[1, 3], [-3 * p * p, 1], [q, 0]]);
    return {
      q: `Find the local extrema and inflection point of $f(x)=${P.tex}$.`,
      answer: `Local max at $(${-p},${2 * p * p * p + q})$, local min at $(${p},${q - 2 * p * p * p})$, inflection at $(0,${q})$.`,
      steps: [`$f'(x)=3x^2-${3 * p * p}=3(x-${p})(x+${p})$, so the critical points are $x=\\pm${p}$.`, `$f''(x)=6x$: negative at $x=-${p}$ (max), positive at $x=${p}$ (min).`, '$f\'\'$ changes sign at $x=0$, giving the inflection point.', 'Turn on "Roots & extrema" in the Lab to check.'],
      load: { mode: '2d', fns: [{ src: P.src, deriv: true }], view: [-4, 4, -12, 12], autoY: true, keypts: true },
    };
  },
  optimization() {
    const L = pick([6, 12, 18, 24, 30]), xs = L / 6, V = 2 * L * L * L / 27;
    return {
      q: `An open box is made from a $${L}\\times${L}$ sheet by cutting squares of side $x$ from each corner. Find the $x$ that maximizes the volume $V(x)=x(${L}-2x)^2$.`,
      answer: `$x=${xs}$, giving $V=${r4(V)}$.`,
      steps: [`$V'(x)=(${L}-2x)^2-4x(${L}-2x)=(${L}-2x)(${L}-6x)$.`, `Critical points: $x=${L / 2}$ (no box) and $x=${xs}$.`, `On $0<x<${L / 2}$, $V$ rises then falls, so $x=${xs}$ is the maximum.`, `$V(${xs})=${r4(V)}$.`],
      load: { mode: '2d', fns: [{ src: `x(${L} - 2x)^2`, tan: true }], view: [-0.5, L / 2 + 0.5, -V * 0.15, V * 1.3], keypts: true, mark: xs },
    };
  },
  integral() {
    const a = ri(-2, 1), b = a + ri(1, 3), c = nz(-2, 3), d = ri(-3, 3), e = ri(-2, 4);
    const P = poly([[c, 2], [d, 1], [e, 0]]);
    const n6 = 2 * c * (b ** 3 - a ** 3) + 3 * d * (b * b - a * a) + 6 * e * (b - a);
    return {
      q: `Evaluate $\\displaystyle\\int_{${a}}^{${b}}\\left(${P.tex}\\right)dx$.`,
      answer: `$${frac(n6, 6)}\\approx${r4(n6 / 6)}$`,
      steps: ['Find an antiderivative term by term: $\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}$.', `$F(x)=${[[c, 3], [d, 2], [e, 1]].filter(t => t[0]).map(([k, p], i) => { const f = frac(k, p); const neg = f.startsWith('-'); const body = neg ? f.slice(1) : f; return (i ? (neg ? ' - ' : ' + ') : (neg ? '-' : '')) + (body === '1' ? '' : body) + (p === 1 ? 'x' : 'x^{' + p + '}'); }).join('')}$.`, `Apply the FTC: $F(${b})-F(${a})$.`, `Result: $${frac(n6, 6)}$. The shaded signed area in the Lab should match.`],
      load: { mode: '2d', fns: [{ src: P.src, integ: true }], lo: a, hi: b, view: [a - 2, b + 2, -6, 6], autoY: true },
    };
  },
  ftc() {
    const b = pick([1, 1.5, 2]);
    const T = pick([
      { f: '2x\\cos(x^2)', s: '2x cos(x^2)', u: 'u=x^2', F: `\\sin(${b}^2)`, v: Math.sin(b * b) },
      { f: 'x\\,e^{x^2}', s: 'x e^(x^2)', u: 'u=x^2', F: `\\tfrac12\\left(e^{${b}^2}-1\\right)`, v: (Math.exp(b * b) - 1) / 2 },
      { f: '\\frac{2x}{x^2+1}', s: '2x/(x^2+1)', u: 'u=x^2+1', F: `\\ln(${b}^2+1)`, v: Math.log(b * b + 1) },
    ]);
    return {
      q: `Use substitution to evaluate $\\displaystyle\\int_0^{${b}} ${T.f}\\,dx$.`,
      answer: `$${T.F}\\approx${r4(T.v)}$`,
      steps: [`Let $${T.u}$; then $du$ appears in the integrand.`, 'Change the bounds to $u$-values (or switch back to $x$ at the end).', `Integrate and evaluate: $${T.F}$.`, `Numerically $\\approx${r4(T.v)}$; compare with the Lab's shaded area.`],
      load: { mode: '2d', fns: [{ src: T.s, integ: true }], lo: 0, hi: b, view: [-1, b + 1.5, -2, 4], autoY: true },
    };
  },
  techniques() {
    const b = pick([1, 2, 3]);
    const T = pick([
      { f: 'x e^x', s: 'x e^x', lo: 0, F: `(${b}-1)e^{${b}}+1`, v: (b - 1) * Math.exp(b) + 1, uv: 'u=x,\\ dv=e^x dx' },
      { f: 'x\\sin x', s: 'x sin(x)', lo: 0, F: `\\sin ${b}-${b}\\cos ${b}`, v: Math.sin(b) - b * Math.cos(b), uv: 'u=x,\\ dv=\\sin x\\,dx' },
      { f: 'x\\cos x', s: 'x cos(x)', lo: 0, F: `\\cos ${b}+${b}\\sin ${b}-1`, v: Math.cos(b) + b * Math.sin(b) - 1, uv: 'u=x,\\ dv=\\cos x\\,dx' },
      { f: '\\ln x', s: 'ln(x)', lo: 1, F: `${b + 1}\\ln ${b + 1}-${b}`, v: (b + 1) * Math.log(b + 1) - b, uv: 'u=\\ln x,\\ dv=dx', hi: b + 1 },
    ]);
    const hi = T.hi || b;
    return {
      q: `Use integration by parts to evaluate $\\displaystyle\\int_{${T.lo}}^{${hi}} ${T.f}\\,dx$.`,
      answer: `$${T.F}\\approx${r4(T.v)}$`,
      steps: [`Choose $${T.uv}$ (LIATE: pick $u$ that simplifies when differentiated).`, 'Apply $\\int u\\,dv=uv-\\int v\\,du$.', 'Evaluate the leftover integral and plug in the bounds.', `Result: $${T.F}\\approx${r4(T.v)}$.`],
      load: { mode: '2d', fns: [{ src: T.s, integ: true }], lo: T.lo, hi, view: [-0.5, hi + 1, -2, 4], autoY: true },
    };
  },
  applications() {
    const k = ri(1, 4);
    return {
      q: `Find the area of the region between $y=x^2$ and $y=${k === 1 ? '' : k}x$.`,
      answer: `$${frac(k ** 3, 6)}$`,
      steps: [`Intersections: $x^2=${k}x\\Rightarrow x=0,\\ x=${k}$.`, `On $[0,${k}]$ the line is on top, so integrate (top − bottom): $\\int_0^{${k}}(${k}x-x^2)\\,dx$.`, `$=\\left[\\tfrac{${k}}{2}x^2-\\tfrac{x^3}{3}\\right]_0^{${k}}=${frac(k ** 3, 6)}$.`, 'The shaded curve in the Lab is the difference top − bottom.'],
      load: { mode: '2d', fns: [{ src: 'x^2', color: 1 }, { src: `${k}x`, color: 2 }, { src: `${k}x - x^2`, integ: true, color: 0 }], lo: 0, hi: k, view: [-1, k + 1, -1, k * k + 1] },
    };
  },
  improper() {
    const p = pick([0.5, 1, 1.5, 2, 3]);
    const conv = p > 1;
    return {
      q: `Does $\\displaystyle\\int_1^{\\infty}\\frac{dx}{x^{${p}}}$ converge? If so, find its value. (Animate $a$ in the Lab to compare other powers.)`,
      answer: conv ? `Converges, to $\\frac{1}{p-1}=${r4(1 / (p - 1))}$.` : 'Diverges: the area grows without bound.',
      steps: [`$\\int_1^b x^{-${p}}dx=${p === 1 ? '\\ln b' : `\\frac{b^{1-${p}}-1}{1-${p}}`}$.`, 'Let $b\\to\\infty$.', conv ? `Since $p>1$, $b^{1-p}\\to0$ and the integral approaches $\\frac{1}{${p}-1}$.` : 'Since $p\\le1$, the expression grows without bound.', 'Rule: $\\int_1^\\infty x^{-p}dx$ converges exactly when $p>1$.'],
      load: { mode: '2d', fns: [{ src: 'x^(-a)', integ: true }], a: p, lo: 1, hi: 40, view: [-0.5, 12, -0.3, 1.6] },
    };
  },
  series() {
    const a = ri(1, 5), [rt, r] = pick([['\\tfrac12', 0.5], ['\\tfrac13', 1 / 3], ['\\tfrac23', 2 / 3], ['-\\tfrac12', -0.5], ['\\tfrac34', 0.75]]);
    const S = a / (1 - r);
    return {
      q: `Find the sum of the geometric series $\\displaystyle\\sum_{n=0}^{\\infty}${a}\\left(${rt}\\right)^n$. The Lab plots the partial sums $S_N$ as a staircase.`,
      answer: `$\\frac{a}{1-r}=${r4(S)}$`,
      steps: [`First term $a=${a}$, ratio $r=${rt}$.`, '$|r|<1$, so the series converges.', `$S=\\frac{a}{1-r}=${r4(S)}$.`, 'The staircase approaches the horizontal line at that height.'],
      load: { mode: '2d', fns: [{ src: `${a}(1 - (${r})^(floor(x) + 1))/(1 - ${r})` }, { src: String(S), color: 2 }], view: [-1, 15, Math.min(0, S) - 1, Math.max(a, S) * 1.3 + 0.5] },
    };
  },
  taylor() {
    const n = ri(2, 7);
    const F = pick([
      { f: 'e^x', s: 'e^x', c: k => 1 / fact(k), name: 'e^x' },
      { f: '\\sin x', s: 'sin(x)', c: k => k % 2 ? (((k - 1) / 2) % 2 ? -1 : 1) / fact(k) : 0, name: '\\sin x' },
      { f: '\\cos x', s: 'cos(x)', c: k => k % 2 ? 0 : ((k / 2) % 2 ? -1 : 1) / fact(k), name: '\\cos x' },
    ]);
    const terms = []; for (let k = 0; k <= n; k++) if (F.c(k)) terms.push(k);
    const texT = terms.map((k, i) => { const c = F.c(k), s = c < 0 ? '-' : (i ? '+' : ''); const f = fact(k); return s + (k === 0 ? '1' : (f === 1 ? '' : `\\frac{1}{${f}}`) + (k === 1 ? 'x' : `x^{${k}}`)); }).join('');
    const srcT = terms.map(k => `(${F.c(k)})x^${k}`).join(' + ');
    return {
      q: `Write the Taylor polynomial $T_{${n}}(x)$ of $${F.f}$ centered at $0$. Where does it stay close to $${F.f}$?`,
      answer: `$T_{${n}}(x)=${texT}$`,
      steps: ['$T_n(x)=\\sum_{k=0}^n\\frac{f^{(k)}(0)}{k!}x^k$.', `Compute derivatives of $${F.f}$ at $0$ (they cycle or stay 1).`, `Keep terms up to degree ${n}: $${texT}$.`, 'In the Lab the polynomial hugs the function near 0 and peels away farther out.'],
      load: { mode: '2d', fns: [{ src: F.s, color: 1 }, { src: srcT }], view: [-7, 7, -4, 4] },
    };
  },
  parametric() {
    if (Math.random() < 0.5) {
      const k = ri(2, 7), fn = pick(['cos', 'sin']);
      return {
        q: `How many petals does the rose $r=\\${fn}(${k}\\theta)$ have?`,
        answer: `$${k % 2 ? k : 2 * k}$ petals (${k % 2 ? 'odd $k$ gives $k$ petals' : 'even $k$ gives $2k$ petals'}).`,
        steps: ['A rose $r=\\cos(k\\theta)$ traces one petal each time $|r|$ rises and falls.', 'For odd $k$ the petals retrace over $[0,2\\pi]$, so you see $k$.', 'For even $k$ they do not overlap, so you see $2k$.'],
        load: { mode: 'param', kind: 1, r: `${fn}(${k}θ)`, t0: '0', t1: '2pi' },
      };
    }
    const a = ri(1, 3), b = ri(1, 4);
    return {
      q: `Sketch the limaçon $r=${a}+${b}\\cos\\theta$. Does it have an inner loop?`,
      answer: b > a ? 'Yes: since $b>a$, $r$ becomes negative for some $\\theta$, creating an inner loop.' : b === a ? 'No inner loop. With $a=b$ it is a cardioid with a cusp at the origin.' : 'No: $r>0$ always, so there is no inner loop (just a dimple or an oval).',
      steps: ['$r$ ranges from $a-b$ to $a+b$.', 'An inner loop appears exactly when $r$ goes negative, i.e. when $b>a$.', 'Watch the radius line in the Lab flip through the origin.'],
      load: { mode: 'param', kind: 1, r: `${a} + ${b}cos(θ)`, t0: '0', t1: '2pi' },
    };
  },
  curves() {
    const k = ri(1, 4), t0 = pick([1, -1, 2]);
    const sp = Math.hypot(2 * t0, 3 * t0 * t0 - k);
    return {
      q: `For $x=t^2,\\ y=t^3-${k}t$, find the speed at $t=${t0}$ and the $t$-values where the tangent is horizontal.`,
      answer: `Speed $=\\sqrt{(2t)^2+(3t^2-${k})^2}\\approx${r4(sp)}$ at $t=${t0}$. Horizontal tangents at $t=\\pm\\sqrt{${k}/3}\\approx\\pm${r4(Math.sqrt(k / 3))}$.`,
      steps: [`Velocity: $\\langle 2t,\\ 3t^2-${k}\\rangle$.`, `Speed at $t=${t0}$: $\\sqrt{${(2 * t0) ** 2}+${(3 * t0 * t0 - k) ** 2}}\\approx${r4(sp)}$.`, `Horizontal tangent when $dy/dt=0$ (and $dx/dt\\ne0$): $3t^2=${k}$.`, 'The velocity arrow in the Lab becomes horizontal there.'],
      load: { mode: 'param', kind: 0, x: 't^2', y: `t^3 - ${k}t`, t0: '-2.2', t1: '2.2', vec: true },
    };
  },
  partials() {
    const a = nz(-2, 2), b = ri(-3, 3), c = nz(-2, 2), D = 4 * a * c - b * b;
    const P = poly([[a, 2], [0, 0]]).tex;
    const tex_ = `${P}${b ? (b > 0 ? '+' : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'xy' : ''}${c > 0 ? '+' : '-'}${Math.abs(c) === 1 ? '' : Math.abs(c)}y^2`;
    const verdict = D > 0 ? (a > 0 ? 'a local minimum' : 'a local maximum') : D < 0 ? 'a saddle point' : 'inconclusive (D = 0)';
    return {
      q: `Classify the critical point at the origin of $f(x,y)=${tex_}$.`,
      answer: `$D=f_{xx}f_{yy}-f_{xy}^2=${D}$, so the origin is ${verdict}.`,
      steps: [`$f_x=${2 * a}x${b ? (b > 0 ? '+' : '') + b + 'y' : ''}$, $f_y=${b ? b + 'x' : ''}${2 * c > 0 && b ? '+' : ''}${2 * c}y$: both vanish at $(0,0)$.`, `$f_{xx}=${2 * a}$, $f_{yy}=${2 * c}$, $f_{xy}=${b}$.`, `$D=(${2 * a})(${2 * c})-(${b})^2=${D}$.`, `So it is ${verdict}. Rotate the surface in the Lab to see it.`],
      load: { mode: '3d', src: `${a}x^2 + ${b}x y + ${c}y^2`, range: 2, floor: 1 },
    };
  },
  gradient() {
    const k = nz(-2, 2), p = nz(-2, 2), q = nz(-2, 2);
    const gx = 2 * p * q, gy = p * p + 2 * k * q;
    return {
      q: `Let $f(x,y)=x^2y${k > 0 ? '+' : '-'}${Math.abs(k) === 1 ? '' : Math.abs(k)}y^2$. Find $\\nabla f(${p},${q})$ and the maximum rate of increase there.`,
      answer: `$\\nabla f(${p},${q})=\\langle ${gx},\\ ${gy}\\rangle$; the maximum rate is $|\\nabla f|=${r4(Math.hypot(gx, gy))}$.`,
      steps: [`$f_x=2xy$, $f_y=x^2${2 * k > 0 ? '+' : ''}${2 * k}y$.`, `At $(${p},${q})$: $\\langle ${gx},${gy}\\rangle$.`, 'The gradient points in the direction of steepest ascent; its length is the maximum rate.', `$|\\nabla f|=\\sqrt{${gx * gx}+${gy * gy}}\\approx${r4(Math.hypot(gx, gy))}$.`],
      load: { mode: '3d', src: `x^2 y + ${k}y^2`, range: 2.5, floor: 1 },
    };
  },
  multiple() {
    const a = ri(1, 3), b = ri(1, 3);
    return {
      q: `Compute the volume under $z=xy$ over the rectangle $0\\le x\\le ${a},\\ 0\\le y\\le ${b}$.`,
      answer: `$\\frac{${a * a}\\cdot${b * b}}{4}=${frac(a * a * b * b, 4)}$`,
      steps: ['Fubini: integrate in $y$ first, then $x$.', `$\\int_0^{${b}} xy\\,dy=x\\frac{${b * b}}{2}$.`, `$\\int_0^{${a}}\\frac{${b * b}}{2}x\\,dx=\\frac{${b * b}}{2}\\cdot\\frac{${a * a}}{2}$.`, `$=${frac(a * a * b * b, 4)}$.`],
      load: { mode: '3d', src: 'x y', range: Math.max(a, b), floor: 2 },
    };
  },
};
GEN.convergence = GEN.improper;
GEN.lagrange = GEN.partials;
function fact(k) { let f = 1; for (let i = 2; i <= k; i++) f *= i; return f; }

/* =====================================================================
   page
   ===================================================================== */
function render(root, params) {
  if (!S) S = freshState();
  if (!S.d2) S.d2 = { fns: [], lo: -1, hi: 2, keypts: false, view: P2[0].view.slice(), home: P2[0].view.slice() };
  if (!S.d3) S.d3 = { src: '', range: 3, res: 1, floor: 1, rotate: true, autoZ: true };
  if (!S.pp) S.pp = { kind: 0, x: '', y: '', r: 'cos(4θ)', t0: '0', t1: '2pi', speed: 1, vec: true, ghost: true, playing: true, prog: 0 };
  const routeMode = params && MODES.find(m => m.id === params[0]);
  if (routeMode) S.mode = routeMode.id;
  const routeExpr = params && params[1] ? safeDecode(params[1]) : null;

  const cleanups = [];
  root.classList.add('page-lab');

  /* header */
  const head = E('header', 'lab-head rise', null, root); head.style.setProperty('--i', 0);
  const ht = E('div', 'lab-head-text', null, head);
  E('div', 'lab-kicker', '<span class="lab-dot"></span>Lab — free play', ht);
  E('h1', 'lab-title', 'Graphing sandbox', ht);
  E('p', 'lab-lede', 'Type any function and take it apart: slopes, areas, surfaces and curves, all live. Start from a preset, pull a problem from the course, or build your own.', ht);
  const courseBtn = E('button', 'lab-cta', `${ic('book', 18)}<span>Graph a course problem</span>`, ht);
  courseBtn.type = 'button';
  const tabs = E('nav', 'lab-tabs', null, head);
  const ink = E('span', 'lab-tab-ink', null, tabs);
  const tabBtns = MODES.map(m => {
    const b = E('button', 'lab-tab', `${ic(m.icon, 20)}<span><b>${m.name}</b><small>${m.kicker}</small></span>`, tabs);
    b.type = 'button'; b.onclick = () => switchMode(m.id);
    return b;
  });

  /* course drawer: problems from the lessons + generated ones */
  const course = E('section', 'lab-course', null, root);
  const courseInner = E('div', 'lab-course-inner', null, course);
  let courseBuilt = false;
  courseBtn.onclick = () => toggleCourse();
  function toggleCourse(force) {
    const open = force ?? !course.classList.contains('open');
    if (open && !courseBuilt) buildCourse();
    course.classList.toggle('open', open);
    courseBtn.classList.toggle('on', open);
  }
  function buildCourse() {
    courseBuilt = true;
    if (!S.course) S.course = { unit: (CJ.units[0] || {}).id || 'calc1', lesson: null };
    const top = E('div', 'lab-course-top', null, courseInner);
    E('div', '', '<div class="lab-kicker">From the course</div><h2>Graph a problem from any lesson</h2><p>Every worked example and exercise that can be drawn, straight from the lessons. Or generate a fresh one for the same concept.</p>', top);
    const x = E('button', 'lab-icon', XICON, top); x.type = 'button'; x.title = 'Close'; x.onclick = () => toggleCourse(false);
    const grid = E('div', 'lab-course-grid', null, courseInner);
    const nav = E('div', 'lab-course-nav', null, grid);
    const units = (CJ && CJ.units && CJ.units.length) ? CJ.units : [
      { id: 'calc1', n: 1, color: 'var(--u1)' }, { id: 'calc2', n: 2, color: 'var(--u2)' }, { id: 'calc3', n: 3, color: 'var(--u3)' }];
    const unitOf = id => units.find(u => u.id === id);
    const unitSeg = seg(nav, units.map(u => `Calc ${'I'.repeat(u.n)}`), Math.max(0, units.findIndex(u => u.id === S.course.unit)), i => { S.course.unit = units[i].id; renderLessons(); });
    unitSeg.el.classList.add('lab-course-units');
    const lessonList = E('div', 'lab-course-lessons', null, nav);
    const list = E('div', 'lab-course-list', null, grid);
    function renderLessons() {
      const ls = CJ.lessons.filter(l => l.unit === S.course.unit);
      const unit = units.find(u => u.id === S.course.unit);
      course.style.setProperty('--uc', unit ? unit.color : 'var(--acc)');
      lessonList.innerHTML = '';
      if (!ls.find(l => l.id === S.course.lesson)) S.course.lesson = (ls.find(l => lessonItems(l).length || GEN[l.id]) || ls[0] || {}).id;
      ls.forEach((l, i) => {
        const n = lessonItems(l).length, gen = !!GEN[l.id];
        const b = E('button', 'lab-course-lesson' + (l.id === S.course.lesson ? ' on' : '') + (!n && !gen ? ' empty' : ''),
          `<span class="lab-cl-n">${String(i + 1).padStart(2, '0')}</span><span class="lab-cl-t">${l.title}</span><span class="lab-cl-c">${n || (gen ? 'gen' : '–')}</span>`, lessonList);
        b.type = 'button';
        b.onclick = () => { S.course.lesson = l.id; lessonList.querySelectorAll('.lab-course-lesson').forEach(e => e.classList.toggle('on', e === b)); renderProblems(); };
      });
      renderProblems();
    }
    function renderProblems() {
      const L = CJ.lesson(S.course.lesson);
      list.innerHTML = '';
      if (!L) return;
      const items = lessonItems(L);
      const head = E('div', 'lab-course-lhead', `<div><div class="lab-kicker">${items.length} graphable problem${items.length === 1 ? '' : 's'}</div><h3>${L.title}</h3></div>`, list);
      if (GEN[L.id]) {
        const g = E('button', 'lab-cta lab-cta-sm', `${ic('shuffle', 16)}<span>Generate a new one</span>`, head);
        g.type = 'button';
        g.onclick = () => loadGenerated(L);
      }
      if (!items.length) {
        E('p', 'lab-note-sm', GEN[L.id] ? 'This lesson\'s problems are not graphs, but you can generate fresh graphable ones for the same concept.' : 'This lesson\'s problems are not graphs (vectors, fields and proofs). Try its interactive visualizations in the lesson itself.', list);
        return;
      }
      const ul = E('div', 'lab-course-probs', null, list);
      items.forEach((it, i) => {
        const b = E('button', 'lab-cprob', null, ul);
        b.type = 'button'; b.style.setProperty('--i', i);
        b.innerHTML = `<div class="lab-cprob-meta"><span>${it.src}</span><span class="lab-cprob-mode">${it.load.mode === '3d' ? 'surface' : it.load.mode === 'param' ? 'curve' : 'graph'}</span></div><div class="lab-cprob-q">${richText(it.q)}</div><span class="lab-cprob-go">Graph it ${ic('arrow', 15)}</span>`;
        b.onclick = () => loadItem(it);
      });
    }
    renderLessons();
  }
  function unitN(id) { const u = (CJ.unit && CJ.unit(id)) || null; return u || { n: +String(id).replace(/\D/g, '') || 1 }; }
  function loadSpec(ld) {
    if (S.mode !== ld.mode) switchMode(ld.mode);
    S.aPlaying = false; aPlay.innerHTML = PLAY;
    if (ld.a != null) { S.a = ld.a; if (S.a < S.aMin || S.a > S.aMax) { S.aMin = Math.min(S.aMin, S.a); S.aMax = Math.max(S.aMax, S.a); aMinIn.value = S.aMin; aMaxIn.value = S.aMax; aSl.setRange(S.aMin, S.aMax); } aSl.set(S.a); }
    mods[ld.mode].apply(ld);
    galGrid.querySelectorAll('.lab-card').forEach(c => c.classList.remove('on'));
    refreshA(); onA();
    stageWrap.classList.remove('flash'); void stageWrap.offsetWidth; stageWrap.classList.add('flash');
    toggleCourse(false);
    const r = stageWrap.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) stageWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function loadItem(it) {
    loadSpec(it.load);
    const p = it.p, L = it.lesson, unit = unitN(L.unit);
    let answer = '';
    if (it.kind === 'example') answer = p.answer || '';
    else if (p.type === 'mc' && p.choices) answer = p.choices[p.answer];
    else if (p.type === 'self') answer = p.reveal || '';
    else if (p.type === 'num') { let v = num(p.answer, NaN); answer = `<code>${p.answer}</code>${isFinite(v) && /[a-z/^]/i.test(p.answer) ? ` ≈ ${+v.toPrecision(6)}` : ''}`; }
    else if (p.answer != null) answer = `<code>${p.answer}</code>`;
    const steps = (p.steps || []).map(st => typeof st === 'string' ? st : `<b>${st.title}.</b> ${st.html}`);
    showProblem({ kicker: `${unit ? 'Calc ' + 'I'.repeat(unit.n) : ''} · ${L.title} — ${it.src}`, title: p.title || 'Course problem', q: it.q, steps, answer, explain: p.explain, lesson: L.id });
  }
  function loadGenerated(L) {
    const g = GEN[L.id]();
    loadSpec(g.load);
    const unit = unitN(L.unit);
    showProblem({ kicker: `${unit ? 'Calc ' + 'I'.repeat(unit.n) : ''} · ${L.title} — generated`, title: 'Fresh problem', q: g.q, steps: g.steps || [], answer: g.answer, lesson: L.id, regen: () => loadGenerated(L) });
  }
  function showProblem(o) {
    note.classList.add('lab-insight--problem');
    note.innerHTML = `<button class="lab-insight-x" type="button" title="Dismiss">${XICON}</button><div class="lab-kicker">${o.kicker}</div><h3>${o.title}</h3><div class="lab-pq">${richText(o.q)}</div>
        <div class="lab-pacts"></div><ol class="lab-psteps"></ol><div class="lab-pans"></div>`;
    note.querySelector('.lab-insight-x').onclick = () => note.classList.remove('on');
    const acts = note.querySelector('.lab-pacts'), ol = note.querySelector('.lab-psteps'), ans = note.querySelector('.lab-pans');
    let shown = 0;
    if (o.steps.length) {
      const sb = E('button', 'lab-mini', `${ic('tip', 15)}<span>Walkthrough · step 1 of ${o.steps.length}</span>`, acts); sb.type = 'button';
      sb.onclick = () => {
        if (shown >= o.steps.length) return;
        const li = E('li', '', richText(o.steps[shown]), ol); li.style.setProperty('--i', 0);
        shown++;
        sb.querySelector('span').textContent = shown < o.steps.length ? `Next step · ${shown + 1} of ${o.steps.length}` : 'All steps shown';
        sb.disabled = shown >= o.steps.length;
        li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
    }
    if (o.answer) {
      const ab = E('button', 'lab-mini', `${ic('check', 15)}<span>Show answer</span>`, acts); ab.type = 'button';
      ab.onclick = () => { ans.innerHTML = `<span class="lab-kicker">Answer</span><div>${richText(String(o.answer))}</div>${o.explain ? `<p>${richText(o.explain)}</p>` : ''}`; ans.classList.add('on'); ab.disabled = true; };
    }
    if (o.regen) { const rb = E('button', 'lab-mini', `${ic('shuffle', 15)}<span>Another one</span>`, acts); rb.type = 'button'; rb.onclick = o.regen; }
    if (o.lesson) E('a', 'lab-mini', `<span>Open lesson</span>${ic('arrow', 15)}`, acts).href = '#/lesson/' + o.lesson;
    note.classList.remove('on'); void note.offsetWidth; note.classList.add('on');
  }

  /* main */
  const main = E('div', 'lab-main rise', null, root); main.style.setProperty('--i', 1);
  const side = E('aside', 'lab-side', null, main);
  const stageWrap = E('div', 'lab-stagewrap', null, main);
  const panes = {};
  MODES.forEach(m => {
    panes[m.id] = {
      side: E('div', 'lab-sidepane', null, side),
      stage: E('div', 'lab-stage', null, stageWrap),
    };
  });
  const note = E('div', 'lab-insight', null, stageWrap);
  const tools = E('div', 'lab-stagetools', null, stageWrap);
  const fullB = E('button', 'lab-icon lab-full-btn', EXPAND, tools); fullB.type = 'button'; fullB.title = 'Full screen (Esc to exit)';
  fullB.onclick = () => setFull(!main.classList.contains('lab-full'));
  function setFull(on) {
    main.classList.toggle('lab-full', on);
    document.documentElement.classList.toggle('lab-noscroll', on);
  }
  const onKey = e => { if (e.key === 'Escape' && main.classList.contains('lab-full')) setFull(false); };
  window.addEventListener('keydown', onKey);
  cleanups.push(() => { window.removeEventListener('keydown', onKey); document.documentElement.classList.remove('lab-noscroll'); });

  /* shared parameter a */
  const acard = E('div', 'lab-acard', null, side);
  const ahead = E('div', 'lab-sec-head', '<span>Parameter <b class="lab-a">a</b></span>', acard);
  const aBadge = E('span', 'lab-badge', 'in use', ahead);
  const arow = E('div', 'lab-playrow', null, acard);
  const aPlay = E('button', 'lab-play', S.aPlaying ? PAUSE : PLAY, arow); aPlay.type = 'button';
  aPlay.title = 'Animate a back and forth';
  const aSl = range(arow, { label: 'a', min: S.aMin, max: S.aMax, step: 0.01, value: S.a, fmt: v => v.toFixed(2), onInput: v => { S.a = v; onA(); } });
  aPlay.onclick = () => { S.aPlaying = !S.aPlaying; aPlay.innerHTML = S.aPlaying ? PAUSE : PLAY; };
  const amm = E('div', 'lab-bounds', null, acard);
  E('span', 'lab-field-label', 'min', amm);
  const aMinIn = E('input', 'lab-input lab-num', null, amm); aMinIn.value = S.aMin;
  E('span', 'lab-field-label', 'max', amm);
  const aMaxIn = E('input', 'lab-input lab-num', null, amm); aMaxIn.value = S.aMax;
  const aSpeedSeg = seg(amm, ['½×', '1×', '2×'], [0.5, 1, 2].indexOf(S.aSpeed), i => { S.aSpeed = [0.5, 1, 2][i]; });
  aSpeedSeg.el.classList.add('lab-seg-sm');
  const setARange = () => {
    let lo = num(aMinIn.value, S.aMin), hi = num(aMaxIn.value, S.aMax);
    if (hi <= lo) hi = lo + 1;
    S.aMin = lo; S.aMax = hi; aMinIn.value = +lo.toFixed(3); aMaxIn.value = +hi.toFixed(3);
    S.a = clamp(S.a, lo, hi); aSl.setRange(lo, hi); aSl.set(S.a); onA();
  };
  aMinIn.addEventListener('change', setARange); aMaxIn.addEventListener('change', setARange);
  E('div', 'lab-note-sm', 'Any expression can use <b>a</b>, e.g. <code>sin(a x)</code> or <code>x^a</code>.', acard);

  const mods = {};
  const ctxFor = id => ({ side: panes[id].side, stage: panes[id].stage, refreshA });
  function refreshA() {
    const m = mods[S.mode];
    acard.classList.toggle('used', !!(m && m.usesA()));
  }
  function onA() {
    Object.values(mods).forEach(m => { if (m.onA) m.onA(); });
    const m = mods[S.mode]; if (m) m.draw();
  }

  /* gallery */
  const gal = E('section', 'lab-gallery rise', null, root); gal.style.setProperty('--i', 2);
  const galHead = E('div', 'lab-gal-head', null, gal);
  const galGrid = E('div', 'lab-gal-grid', null, gal);

  function buildGallery() {
    const list = PRESETS[S.mode], mode = MODES.find(m => m.id === S.mode);
    galHead.innerHTML = `<div><div class="lab-kicker">Presets — ${String(list.length).padStart(2, '0')} ${mode.name.toLowerCase()}</div><h2>${mode.name} worth staring at</h2></div><p>Each preset comes with a short note on why it matters. Click one to load it.</p>`;
    galGrid.innerHTML = '';
    galGrid.classList.remove('in'); void galGrid.offsetWidth; galGrid.classList.add('in');
    list.forEach((pr, i) => {
      const card = E('button', 'lab-card', null, galGrid);
      card.type = 'button'; card.style.setProperty('--i', i);
      const tcv = E('canvas', 'lab-thumb', null, card);
      E('div', 'lab-card-meta', `<span>${String(i + 1).padStart(2, '0')} — ${pr.tag}</span><b>${pr.name}</b>`, card);
      card.onclick = () => loadPreset(S.mode, pr, card);
      if (S.mode === '3d') {
        requestAnimationFrame(() => {
          const p = thumb3D(tcv, pr);
          if (p) {
            card.addEventListener('mouseenter', () => { p.autoRotate = true; });
            card.addEventListener('mouseleave', () => { p.autoRotate = false; });
          }
        });
      } else {
        requestAnimationFrame(() => {
          const r = tcv.getBoundingClientRect();
          const w = Math.round(r.width) || 200, h = Math.round(r.height) || 110;
          (S.mode === '2d' ? thumb2D : thumbPP)(tcv, pr, w, h);
        });
      }
    });
  }

  function loadPreset(mode, pr, card) {
    if (pr.a != null) { S.a = clamp(pr.a, S.aMin, S.aMax); if (pr.a < S.aMin || pr.a > S.aMax) { S.a = pr.a; } aSl.set(S.a); }
    S.aPlaying = !!pr.play; aPlay.innerHTML = S.aPlaying ? PAUSE : PLAY;
    mods[mode].apply(pr);
    showNote(pr);
    galGrid.querySelectorAll('.lab-card').forEach(c => c.classList.toggle('on', c === card));
    stageWrap.classList.remove('flash'); void stageWrap.offsetWidth; stageWrap.classList.add('flash');
    refreshA(); onA();
    if (card && window.innerWidth < 900) stageWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function showNote(pr) {
    note.classList.remove('lab-insight--problem');
    note.innerHTML = `<button class="lab-insight-x" type="button" title="Dismiss">${XICON}</button><div class="lab-kicker">${pr.tag}</div><h3>${pr.name}</h3><p>${richText(pr.note)}</p>`;
    note.querySelector('button').onclick = () => note.classList.remove('on');
    note.classList.remove('on'); void note.offsetWidth; note.classList.add('on');
  }

  function placeInk() {
    const i = MODES.findIndex(m => m.id === S.mode), b = tabBtns[i];
    ink.style.width = b.offsetWidth + 'px';
    ink.style.transform = `translateX(${b.offsetLeft}px)`;
  }
  function switchMode(id, first) {
    if (!first && id === S.mode) return;
    if (mods[S.mode] && mods[S.mode].save) mods[S.mode].save();
    S.mode = id;
    MODES.forEach((m, i) => {
      tabBtns[i].classList.toggle('on', m.id === id);
      panes[m.id].side.classList.toggle('on', m.id === id);
      panes[m.id].stage.classList.toggle('on', m.id === id);
    });
    main.dataset.mode = id;
    placeInk();
    note.classList.remove('on');
    if (!mods[id]) {
      mods[id] = (id === '2d' ? build2D : id === '3d' ? build3D : buildPP)(ctxFor(id));
      if (!S.started[id]) {
        S.started[id] = true;
        if (!(routeExpr && id === routeMode?.id)) loadPreset(id, PRESETS[id][0], null);
      }
    }
    buildGallery();
    refreshA();
    requestAnimationFrame(() => { const m = mods[id]; if (m) { if (m.g) m.g.resize(); m.draw(); } });
    if (!first && history.replaceState) {
      try { const h = '#/lab/' + id; if (location.hash !== h) history.replaceState(null, '', h); } catch (_) { }
    }
  }

  // route-provided expression
  if (routeMode && routeExpr) {
    S.started[routeMode.id] = true;
    if (routeMode.id === '2d') { S.d2.fns = [{ src: routeExpr, color: 0, show: true, deriv: false, integ: false, tan: true }]; }
    else if (routeMode.id === '3d') S.d3.src = routeExpr;
    else { S.pp.kind = 1; S.pp.r = routeExpr; S.pp.fitted = false; }
  }

  switchMode(S.mode, true);
  if (params && params[0] === 'course') {   // #/lab/course/<lessonId> opens the drawer on that lesson
    const L = CJ && CJ.lesson(params[1]);
    if (L) S.course = { unit: L.unit, lesson: L.id };
    toggleCourse(true);
  }
  // highlight the matching card if the current state came from a preset
  const ro = new ResizeObserver(placeInk); ro.observe(tabs);
  cleanups.push(() => ro.disconnect());

  /* master animation loop */
  const loop = runLoop(root, dt => {
    if (S.aPlaying) {
      const span = S.aMax - S.aMin;
      S.a += S.aDir * dt * span / 8 * S.aSpeed;
      if (S.a >= S.aMax) { S.a = S.aMax; S.aDir = -1; }
      if (S.a <= S.aMin) { S.a = S.aMin; S.aDir = 1; }
      aSl.set(S.a);
      onA();
    }
    const pm = mods.param;
    if (pm && S.mode === 'param' && pm.tick(dt)) pm.draw();
  });
  cleanups.push(() => loop.stop());

  return () => {
    Object.values(mods).forEach(m => m.save && m.save());
    Object.values(mods).forEach(m => m.destroy && m.destroy());
    cleanups.forEach(f => f());
  };
}
function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }

App.addPage('lab', { title: 'Lab', render });
