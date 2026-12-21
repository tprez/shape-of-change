/* Plot2D: lightweight HiDPI canvas plotter with world<->screen mapping and pointer helpers. */
const C = {
  bg: '#0a0e1a', grid: 'rgba(160,175,230,0.05)', grid2: 'rgba(160,175,230,0.11)', axis: 'rgba(200,210,240,0.38)',
  text: 'rgba(180,187,214,0.55)',
  cyan: '#4fe3b8', pink: '#7aa2ff', amber: '#f0b45a', lime: '#7ee28f', violet: '#a99bff', white: '#e6e9f5', red: '#ff7a7a',
};

class Plot2D {
  constructor(canvas, opts = {}) {
    this.cv = canvas;
    this.ctx = canvas.getContext('2d');
    this.xmin = opts.xmin ?? -5; this.xmax = opts.xmax ?? 5;
    this.ymin = opts.ymin ?? -5; this.ymax = opts.ymax ?? 5;
    this.equal = opts.equal || false; // keep aspect ratio 1:1
    this.pad = opts.pad ?? 0;
    this.onDraw = null;
    this.dragTargets = [];
    this._resize = () => this.resize();
    this.ro = new ResizeObserver(this._resize);
    this.ro.observe(canvas);
    this.resize();
    this._bindPointer();
  }
  resize() {
    const r = this.cv.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(10, r.width); this.h = Math.max(10, r.height);
    this.cv.width = Math.round(this.w * dpr); this.cv.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (this.equal) {
      const cx = (this.xmin + this.xmax) / 2, cy = (this.ymin + this.ymax) / 2;
      const sx = (this.xmax - this.xmin) / this.w, sy = (this.ymax - this.ymin) / this.h;
      const s = Math.max(sx, sy);
      this.vx0 = cx - s * this.w / 2; this.vx1 = cx + s * this.w / 2;
      this.vy0 = cy - s * this.h / 2; this.vy1 = cy + s * this.h / 2;
    } else { this.vx0 = this.xmin; this.vx1 = this.xmax; this.vy0 = this.ymin; this.vy1 = this.ymax; }
    this.draw();
  }
  setView(xmin, xmax, ymin, ymax) { Object.assign(this, { xmin, xmax, ymin, ymax }); this.resize(); }
  X(x) { return (x - this.vx0) / (this.vx1 - this.vx0) * this.w; }
  Y(y) { return this.h - (y - this.vy0) / (this.vy1 - this.vy0) * this.h; }
  ix(px) { return this.vx0 + px / this.w * (this.vx1 - this.vx0); }
  iy(py) { return this.vy0 + (this.h - py) / this.h * (this.vy1 - this.vy0); }
  draw() { if (this.onDraw) this.onDraw(this); }

  clear(bg) {
    const c = this.ctx;
    c.fillStyle = bg || C.bg; c.fillRect(0, 0, this.w, this.h);
  }
  niceStep(range, px) {
    const target = range / (px / 70);
    const p = Math.pow(10, Math.floor(Math.log10(target)));
    const m = target / p;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
  }
  grid(opts = {}) {
    const c = this.ctx;
    const sx = opts.stepX || this.niceStep(this.vx1 - this.vx0, this.w);
    const sy = opts.stepY || this.niceStep(this.vy1 - this.vy0, this.h);
    c.lineWidth = 1;
    for (let k = Math.ceil(this.vx0 / sx * 2); k * sx / 2 <= this.vx1; k++) {
      const x = Math.round(this.X(k * sx / 2)) + 0.5;
      c.strokeStyle = k % 2 ? C.grid : C.grid2;
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x, this.h); c.stroke();
    }
    for (let k = Math.ceil(this.vy0 / sy * 2); k * sy / 2 <= this.vy1; k++) {
      const y = Math.round(this.Y(k * sy / 2)) + 0.5;
      c.strokeStyle = k % 2 ? C.grid : C.grid2;
      c.beginPath(); c.moveTo(0, y); c.lineTo(this.w, y); c.stroke();
    }
    if (opts.axes === false) return;
    c.strokeStyle = C.axis; c.lineWidth = 1.2;
    const x0 = Math.round(this.X(0)) + 0.5, y0 = Math.round(this.Y(0)) + 0.5;
    c.beginPath(); c.moveTo(0, y0); c.lineTo(this.w, y0); c.moveTo(x0, 0); c.lineTo(x0, this.h); c.stroke();
    if (opts.labels === false) return;
    c.fillStyle = C.text; c.font = '11px "JetBrains Mono", monospace';
    const fmt = v => { const r = Math.round(v * 1000) / 1000; return opts.piX && Math.abs(v) > 1e-9 ? fmtPi(v) : String(r); };
    const lyx = Math.min(Math.max(y0 + 14, 14), this.h - 4);
    const stepX = opts.piX ? Math.PI / 2 : sx;
    c.textAlign = 'center';
    for (let k = Math.ceil(this.vx0 / stepX); k * stepX <= this.vx1; k++) {
      if (k === 0) continue;
      c.fillText(fmt(k * stepX), this.X(k * stepX), lyx);
    }
    c.textAlign = 'right';
    const lxy = Math.min(Math.max(x0 - 6, 30), this.w - 4);
    for (let k = Math.ceil(this.vy0 / sy); k * sy <= this.vy1; k++) {
      if (k === 0) continue;
      c.fillText(String(Math.round(k * sy * 1000) / 1000), lxy, this.Y(k * sy) + 4);
    }
  }
  /* Plot y=f(x). Breaks at discontinuities / non-finite values. */
  fn(f, color = C.cyan, opts = {}) {
    const c = this.ctx;
    const a = opts.from ?? this.vx0, b = opts.to ?? this.vx1;
    const n = opts.samples || Math.ceil(this.w * 1.5);
    const range = this.vy1 - this.vy0;
    c.save();
    c.strokeStyle = color; c.lineWidth = opts.width || 2.5; c.lineJoin = 'round'; c.lineCap = 'round';
    if (opts.dash) c.setLineDash(opts.dash);
    if (opts.glow !== false) { c.shadowColor = color; c.shadowBlur = opts.glowSize ?? 6; }
    c.globalAlpha = opts.alpha ?? 1;
    c.beginPath();
    let pen = false, prevY = null;
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n;
      const y = f(x);
      if (!isFinite(y) || Math.abs(y) > 1e6) { pen = false; prevY = null; continue; }
      if (prevY !== null && Math.abs(y - prevY) > range * 0.9) pen = false;
      const px = this.X(x), py = Math.max(-1e4, Math.min(1e4, this.Y(y)));
      if (pen) c.lineTo(px, py); else c.moveTo(px, py);
      pen = true; prevY = y;
    }
    c.stroke();
    c.restore();
  }
  /* Parametric curve */
  param(fx, fy, t0, t1, color = C.cyan, opts = {}) {
    const c = this.ctx, n = opts.samples || 600;
    c.save(); c.strokeStyle = color; c.lineWidth = opts.width || 2.5; c.lineJoin = 'round';
    if (opts.glow !== false) { c.shadowColor = color; c.shadowBlur = 10; }
    if (opts.dash) c.setLineDash(opts.dash);
    c.globalAlpha = opts.alpha ?? 1;
    c.beginPath();
    let pen = false;
    for (let i = 0; i <= n; i++) {
      const t = t0 + (t1 - t0) * i / n, x = fx(t), y = fy(t);
      if (!isFinite(x) || !isFinite(y)) { pen = false; continue; }
      if (pen) c.lineTo(this.X(x), this.Y(y)); else c.moveTo(this.X(x), this.Y(y));
      pen = true;
    }
    c.stroke(); c.restore();
  }
  /* Fill between f and g (g defaults to 0) over [a,b] */
  fillBetween(f, g, a, b, color = 'rgba(79,209,255,0.18)', n = 300) {
    g = g || (() => 0);
    const c = this.ctx; c.save(); c.fillStyle = color; c.beginPath();
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; const y = f(x); c.lineTo(this.X(x), this.Y(isFinite(y) ? y : 0)); }
    for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; const y = g(x); c.lineTo(this.X(x), this.Y(isFinite(y) ? y : 0)); }
    c.closePath(); c.fill(); c.restore();
  }
  line(x1, y1, x2, y2, color = C.white, opts = {}) {
    const c = this.ctx; c.save(); c.strokeStyle = color; c.lineWidth = opts.width || 1.5;
    if (opts.dash) c.setLineDash(opts.dash);
    if (opts.glow) { c.shadowColor = color; c.shadowBlur = 8; }
    c.globalAlpha = opts.alpha ?? 1;
    c.beginPath(); c.moveTo(this.X(x1), this.Y(y1)); c.lineTo(this.X(x2), this.Y(y2)); c.stroke(); c.restore();
  }
  /* Infinite line through (x0,y0) with slope m */
  slopeLine(x0, y0, m, color = C.amber, opts = {}) {
    const L = (this.vx1 - this.vx0) * (opts.len ?? 2);
    this.line(x0 - L, y0 - m * L, x0 + L, y0 + m * L, color, opts);
  }
  arrow(x1, y1, x2, y2, color = C.white, opts = {}) {
    const c = this.ctx;
    const X1 = this.X(x1), Y1 = this.Y(y1), X2 = this.X(x2), Y2 = this.Y(y2);
    const ang = Math.atan2(Y2 - Y1, X2 - X1), len = Math.hypot(X2 - X1, Y2 - Y1);
    const hs = Math.min(opts.head || 9, len * 0.5);
    c.save(); c.strokeStyle = color; c.fillStyle = color; c.lineWidth = opts.width || 2;
    c.globalAlpha = opts.alpha ?? 1;
    if (opts.glow) { c.shadowColor = color; c.shadowBlur = 8; }
    c.beginPath(); c.moveTo(X1, Y1); c.lineTo(X2 - Math.cos(ang) * hs * 0.6, Y2 - Math.sin(ang) * hs * 0.6); c.stroke();
    c.beginPath(); c.moveTo(X2, Y2);
    c.lineTo(X2 - hs * Math.cos(ang - 0.4), Y2 - hs * Math.sin(ang - 0.4));
    c.lineTo(X2 - hs * Math.cos(ang + 0.4), Y2 - hs * Math.sin(ang + 0.4));
    c.closePath(); c.fill(); c.restore();
  }
  dot(x, y, color = C.white, r = 5, opts = {}) {
    const c = this.ctx; c.save();
    c.shadowColor = color; c.shadowBlur = opts.glow ?? 12;
    c.beginPath(); c.arc(this.X(x), this.Y(y), r, 0, Math.PI * 2);
    if (opts.hollow) { c.fillStyle = C.bg; c.fill(); c.lineWidth = 2; c.strokeStyle = color; c.stroke(); }
    else { c.fillStyle = color; c.fill(); }
    c.restore();
  }
  rect(x, y, w, h, fill, stroke) {
    const c = this.ctx;
    const X = this.X(x), Y = this.Y(y + h), W = this.X(x + w) - X, H = this.Y(y) - Y;
    c.save();
    if (fill) { c.fillStyle = fill; c.fillRect(X, Y, W, H); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1; c.strokeRect(X, Y, W, H); }
    c.restore();
  }
  poly(pts, fill, stroke, width = 1.5) {
    const c = this.ctx; c.save(); c.beginPath();
    pts.forEach((p, i) => i ? c.lineTo(this.X(p[0]), this.Y(p[1])) : c.moveTo(this.X(p[0]), this.Y(p[1])));
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
    c.restore();
  }
  text(str, x, y, color = C.white, opts = {}) {
    const c = this.ctx; c.save();
    c.font = opts.font || '600 13px "Inter", sans-serif';
    c.fillStyle = color; c.textAlign = opts.align || 'left'; c.textBaseline = opts.base || 'alphabetic';
    if (opts.bg) {
      const m = c.measureText(str), w = m.width + 10, X = this.X(x) + (opts.dx || 0), Y = this.Y(y) + (opts.dy || 0);
      const x0 = opts.align === 'center' ? X - w / 2 : opts.align === 'right' ? X - w + 5 : X - 5;
      c.fillStyle = opts.bg; roundRect(c, x0, Y - 14, w, 20, 5); c.fill(); c.fillStyle = color;
    }
    // dark halo so labels stay readable where they cross curves and grid lines
    c.save(); c.strokeStyle = 'rgba(6,8,15,0.92)'; c.lineWidth = 4; c.lineJoin = 'round'; c.strokeText(str, this.X(x) + (opts.dx || 0), this.Y(y) + (opts.dy || 0)); c.restore(); 
    c.fillText(str, this.X(x) + (opts.dx || 0), this.Y(y) + (opts.dy || 0));
    c.restore();
  }
  /* screen-space label */
  label(str, px, py, color = C.white, opts = {}) {
    const c = this.ctx; c.save();
    c.font = opts.font || '600 13px "Inter", sans-serif';
    c.textAlign = opts.align || 'left';
    if (opts.bg !== false) {
      const w = c.measureText(str).width + 14;
      const x0 = opts.align === 'right' ? px - w + 7 : opts.align === 'center' ? px - w / 2 : px - 7;
      c.fillStyle = 'rgba(8,12,28,0.82)'; roundRect(c, x0, py - 15, w, 22, 6); c.fill();
    }
    c.save(); c.strokeStyle = 'rgba(6,8,15,0.92)'; c.lineWidth = 4; c.lineJoin = 'round'; c.strokeText(str, px, py); c.restore(); 
    c.fillStyle = color; c.fillText(str, px, py); c.restore();
  }
  /* Pointer handling: register draggable handles {get:()=>[x,y], set:(x,y)=>{}, r} */
  draggable(h) { this.dragTargets.push(h); return h; }
  _bindPointer() {
    let active = null;
    const pos = e => { const r = this.cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    this.cv.addEventListener('pointerdown', e => {
      const [px, py] = pos(e);
      let best = null, bd = 22;
      for (const h of this.dragTargets) {
        const [x, y] = h.get(); const d = Math.hypot(this.X(x) - px, this.Y(y) - py);
        if (d < (h.r || bd)) { bd = d; best = h; }
      }
      if (best) { active = best; this.cv.setPointerCapture(e.pointerId); e.preventDefault(); }
      else if (this.onClick) { this.onClick(this.ix(px), this.iy(py)); }
    });
    this.cv.addEventListener('pointermove', e => {
      const [px, py] = pos(e);
      if (active) { active.set(this.ix(px), this.iy(py)); this.draw(); return; }
      let over = false;
      for (const h of this.dragTargets) { const [x, y] = h.get(); if (Math.hypot(this.X(x) - px, this.Y(y) - py) < (h.r || 22)) over = true; }
      this.cv.style.cursor = over ? 'grab' : (this.onClick ? 'crosshair' : 'default');
      if (this.onHover) this.onHover(this.ix(px), this.iy(py));
    });
    const up = () => { active = null; };
    this.cv.addEventListener('pointerup', up);
    this.cv.addEventListener('pointercancel', up);
    this.cv.addEventListener('pointerleave', () => { if (this.onLeave) this.onLeave(); });
  }
  destroy() { this.ro.disconnect(); }
}

function roundRect(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function fmtPi(v) {
  const k = Math.round(v / (Math.PI / 2));
  if (k === 0) return '0';
  const map = { 1: 'π/2', '-1': '−π/2', 2: 'π', '-2': '−π' };
  if (map[k]) return map[k];
  return k % 2 === 0 ? (k / 2) + 'π' : k + 'π/2';
}

export { Plot2D, C as PC, roundRect };
