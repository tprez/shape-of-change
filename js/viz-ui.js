/* UI scaffolding shared by all visualizations. */
import katex from 'katex';
import { Plot2D } from './plot2d.js';
import { cmap, runLoop } from './plot3d.js';

export const VIZ = {};

function mk(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
function tex(s, display) {
  if (katex) { try { return katex.renderToString(s, { throwOnError: false, displayMode: !!display }); } catch (e) { } }
  return s;
}
/* Build a visualization frame. layout: 'single' | 'stack' | 'split' */
function frame(host, opts = {}) {
  const root = mk('div', 'viz' + (opts.tall ? ' tall' : ''));
  const stages = mk('div', 'viz-stages ' + (opts.layout || 'single'));
  const n = opts.canvases || 1;
  const canvases = [], huds = [];
  for (let i = 0; i < n; i++) {
    const st = mk('div', 'viz-stage');
    const h = (opts.heights && opts.heights[i]) || opts.height || 380;
    st.style.height = h + 'px';
    const cv = mk('canvas');
    st.appendChild(cv);
    const hud = mk('div', 'viz-hud');
    st.appendChild(hud);
    if (opts.badges && opts.badges[i]) st.appendChild(mk('div', 'viz-badge', opts.badges[i]));
    stages.appendChild(st);
    canvases.push(cv); huds.push(hud);
  }
  root.appendChild(stages);
  const controls = mk('div', 'viz-controls');
  root.appendChild(controls);
  host.appendChild(root);
  return { root, canvas: canvases[0], canvases, hud: huds[0], huds, controls };
}

function slider(parent, o) {
  const w = mk('label', 'ctl ctl-slider');
  const top = mk('div', 'ctl-top');
  const name = mk('span', 'ctl-name', o.label);
  const val = mk('span', 'ctl-val');
  top.append(name, val);
  const inp = mk('input');
  inp.type = 'range'; inp.min = o.min; inp.max = o.max; inp.step = o.step ?? 0.01; inp.value = o.value;
  w.append(top, inp);
  parent.appendChild(w);
  const fmt = o.fmt || (v => (+v).toFixed(2));
  const api = {
    get value() { return o.map ? o.map(+inp.value) : +inp.value; },
    set(v, silent) { inp.value = o.unmap ? o.unmap(v) : v; paint(); if (!silent && o.onInput) o.onInput(api.value); },
    el: w, input: inp,
  };
  function paint() {
    val.textContent = fmt(api.value);
    const pct = (inp.value - inp.min) / (inp.max - inp.min) * 100;
    inp.style.setProperty('--pct', pct + '%');
  }
  inp.addEventListener('input', () => { paint(); o.onInput && o.onInput(api.value); });
  paint();
  return api;
}
function seg(parent, o) {
  const w = mk('div', 'ctl ctl-seg');
  if (o.label) w.appendChild(mk('span', 'ctl-name', o.label));
  const row = mk('div', 'seg-row');
  let cur = o.value ?? 0;
  const btns = o.options.map((t, i) => {
    const b = mk('button', 'seg-btn' + (i === cur ? ' on' : ''), t);
    b.type = 'button';
    b.onclick = () => { cur = i; btns.forEach((x, j) => x.classList.toggle('on', j === i)); o.onChange && o.onChange(i); };
    row.appendChild(b); return b;
  });
  w.appendChild(row);
  parent.appendChild(w);
  return { get value() { return cur; }, el: w, set(i) { btns[i].click(); } };
}
function toggle(parent, o) {
  const b = mk('button', 'ctl-toggle' + (o.value ? ' on' : ''), '<span class="tg-dot"></span>' + o.label);
  b.type = 'button';
  let v = !!o.value;
  b.onclick = () => { v = !v; b.classList.toggle('on', v); o.onChange && o.onChange(v); };
  parent.appendChild(b);
  return { get value() { return v; }, el: b, set(x) { if (x !== v) b.click(); } };
}
function button(parent, label, fn, cls) {
  const b = mk('button', 'ctl-btn ' + (cls || ''), label);
  b.type = 'button'; b.onclick = fn; parent.appendChild(b); return b;
}
function row(parent, cls) { const r = mk('div', 'ctl-row ' + (cls || '')); parent.appendChild(r); return r; }

/* Simple tween/animation driver: calls step(dt) each frame while running. */
function player(el, step) {
  let on = false;
  runLoop(el, dt => { if (on) { if (step(dt) === false) on = false; } });
  return { start() { on = true; }, stop() { on = false; }, get on() { return on; }, toggle() { on = !on; return on; } };
}

/* numeric helpers */
const N = {
  d(f, x, h = 1e-4) { return (f(x + h) - f(x - h)) / (2 * h); },
  d2(f, x, h = 1e-3) { return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h); },
  integrate(f, a, b, n = 600) { // Simpson
    if (a === b) return 0;
    if (n % 2) n++;
    const h = (b - a) / n; let s = f(a) + f(b);
    for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
    return s * h / 3;
  },
  roots(f, a, b, n = 400) {
    const r = []; let px = a, py = f(a);
    for (let i = 1; i <= n; i++) {
      const x = a + (b - a) * i / n, y = f(x);
      if (isFinite(py) && isFinite(y) && (py === 0 || py * y < 0) && Math.abs(y - py) < 10) {
        let lo = px, hi = x, flo = py;
        for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2, fm = f(m); if (flo * fm <= 0) hi = m; else { lo = m; flo = fm; } }
        const root = (lo + hi) / 2;
        if (!r.length || Math.abs(root - r[r.length - 1]) > 1e-6) r.push(root);
      }
      px = x; py = y;
    }
    return r;
  },
  fmt(v, d = 3) {
    if (!isFinite(v)) return v > 0 ? '∞' : v < 0 ? '−∞' : 'undefined';
    const s = (+v).toFixed(d);
    return s.replace(/^-/, '−');
  },
};

/* Marching-squares contour of F(x,y)=level onto a Plot2D */
Plot2D.prototype.implicit = function (F, level, color, opts = {}) {
  const nx = opts.nx || 140, ny = opts.ny || Math.round(140 * this.h / this.w);
  const x0 = this.vx0, x1 = this.vx1, y0 = this.vy0, y1 = this.vy1;
  const dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
  const v = [];
  for (let i = 0; i <= nx; i++) { v.push(new Float64Array(ny + 1)); for (let j = 0; j <= ny; j++) v[i][j] = F(x0 + i * dx, y0 + j * dy) - level; }
  const c = this.ctx; c.save(); c.strokeStyle = color; c.lineWidth = opts.width || 2;
  if (opts.glow !== false) { c.shadowColor = color; c.shadowBlur = 8; }
  c.globalAlpha = opts.alpha ?? 1;
  if (opts.dash) c.setLineDash(opts.dash);
  c.beginPath();
  const lerp = (a, b) => a / (a - b);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const a = v[i][j], b = v[i + 1][j], cc = v[i + 1][j + 1], d = v[i][j + 1];
    if (![a, b, cc, d].every(isFinite)) continue;
    const pts = [];
    const X = i * dx + x0, Y = j * dy + y0;
    if ((a > 0) !== (b > 0)) pts.push([X + lerp(a, b) * dx, Y]);
    if ((b > 0) !== (cc > 0)) pts.push([X + dx, Y + lerp(b, cc) * dy]);
    if ((cc > 0) !== (d > 0)) pts.push([X + (1 - lerp(cc, d)) * dx, Y + dy]);
    if ((d > 0) !== (a > 0)) pts.push([X, Y + (1 - lerp(d, a)) * dy]);
    for (let k = 0; k + 1 < pts.length; k += 2) {
      c.moveTo(this.X(pts[k][0]), this.Y(pts[k][1])); c.lineTo(this.X(pts[k + 1][0]), this.Y(pts[k + 1][1]));
    }
  }
  c.stroke(); c.restore();
};

/* Heatmap of F on a Plot2D, cached by key */
Plot2D.prototype.heatmap = function (F, key, opts = {}) {
  const res = opts.res || 3;
  const W = Math.ceil(this.w / res), H = Math.ceil(this.h / res);
  const k = key + '|' + W + 'x' + H + '|' + this.vx0 + this.vy0;
  if (this._hmKey !== k) {
    const off = this._hmCanvas || (this._hmCanvas = document.createElement('canvas'));
    off.width = W; off.height = H;
    const ctx = off.getContext('2d'), img = ctx.createImageData(W, H);
    const vals = new Float64Array(W * H); let lo = Infinity, hi = -Infinity;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const v = F(this.ix((i + 0.5) * res), this.iy((j + 0.5) * res)); vals[j * W + i] = v;
      if (isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    }
    if (opts.range) [lo, hi] = opts.range;
    for (let p = 0; p < W * H; p++) {
      const col = cmap((vals[p] - lo) / ((hi - lo) || 1));
      const dim = opts.dim ?? 0.45;
      img.data[p * 4] = col[0] * dim; img.data[p * 4 + 1] = col[1] * dim; img.data[p * 4 + 2] = col[2] * dim; img.data[p * 4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    this._hmKey = k; this._hmRange = [lo, hi];
  }
  const c = this.ctx; c.save(); c.imageSmoothingEnabled = true; c.drawImage(this._hmCanvas, 0, 0, this.w, this.h); c.restore();
  return this._hmRange;
};

export const VU = { mk, tex, frame, slider, seg, toggle, button, row, player, N };
