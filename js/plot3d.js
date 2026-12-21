/* Plot3D: a tiny painter's-algorithm 3D renderer on canvas (z is up). Drag to rotate. */
/* Animation loop that pauses offscreen and stops once the element leaves the DOM. */
function runLoop(el, fn) {
  let visible = true, last = performance.now(), stopped = false;
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; });
  io.observe(el);
  function tick(now) {
    if (stopped) return;
    if (!el.isConnected) { io.disconnect(); return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (visible && !document.hidden) fn(dt, now / 1000);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  return { stop() { stopped = true; io.disconnect(); } };
}
export { runLoop };

// neon colormap: indigo -> violet -> pink -> amber -> pale yellow
const STOPS = [[0, [18, 26, 70]], [0.25, [36, 64, 150]], [0.5, [50, 130, 190]], [0.72, [79, 227, 184]], [0.9, [190, 245, 210]], [1, [245, 240, 200]]];
function cmap(t) {
  t = Math.max(0, Math.min(1, t));
  for (let i = 1; i < STOPS.length; i++) {
    if (t <= STOPS[i][0]) {
      const [t0, a] = STOPS[i - 1], [t1, b] = STOPS[i], u = (t - t0) / (t1 - t0);
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
    }
  }
  return STOPS[STOPS.length - 1][1];
}
export { cmap };

class Plot3D {
  constructor(canvas, opts = {}) {
    this.cv = canvas; this.ctx = canvas.getContext('2d');
    this.yaw = opts.yaw ?? -0.7; this.pitch = opts.pitch ?? 0.5;
    this.range = opts.range ?? 3; this.zoom = 1;
    this.autoRotate = opts.autoRotate ?? true;
    this.center = opts.center || [0, 0, 0];
    this.zScale = opts.zScale ?? 1;
    this.prims = [];
    this.onDraw = null;
    this.dragging = false;
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(canvas);
    this.resize();
    this._bind();
    this.dirty = true;
    runLoop(canvas, (dt) => {
      if (this.autoRotate && !this.dragging) { this.yaw += dt * 0.25; this.dirty = true; }
      if (this.dirty) { this.dirty = false; this.draw(); }
    });
  }
  resize() {
    const r = this.cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(10, r.width); this.h = Math.max(10, r.height);
    this.cv.width = Math.round(this.w * dpr); this.cv.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.dirty = true;
  }
  invalidate() { this.dirty = true; }
  _bind() {
    let lx = 0, ly = 0;
    this.cv.style.cursor = 'grab'; this.cv.style.touchAction = 'none';
    this.cv.addEventListener('pointerdown', e => { this.dragging = true; lx = e.clientX; ly = e.clientY; this.cv.setPointerCapture(e.pointerId); this.cv.style.cursor = 'grabbing'; });
    this.cv.addEventListener('pointermove', e => {
      if (!this.dragging) return;
      this.yaw -= (e.clientX - lx) * 0.008;
      this.pitch = Math.max(-0.2, Math.min(1.5, this.pitch + (e.clientY - ly) * 0.008));
      lx = e.clientX; ly = e.clientY; this.dirty = true;
    });
    const up = () => { this.dragging = false; this.cv.style.cursor = 'grab'; };
    this.cv.addEventListener('pointerup', up); this.cv.addEventListener('pointercancel', up);
    this.cv.addEventListener('wheel', e => {
      if (!e.ctrlKey && !e.altKey && !e.shiftKey) return; // plain wheel keeps scrolling the page
      e.preventDefault();
      this.zoom = Math.max(0.4, Math.min(3, this.zoom * Math.exp(-e.deltaY * 0.0012))); this.dirty = true;
    }, { passive: false });
  }
  project(p) {
    const x = p[0] - this.center[0], y = p[1] - this.center[1], z = (p[2] - this.center[2]) * this.zScale;
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw), cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    const x1 = x * cy - y * sy, y1 = x * sy + y * cy;
    const sx = x1, syy = y1 * sp + z * cp, near = -y1 * cp + z * sp;
    const D = this.range * 6;
    const f = D / (D - near);
    const s = Math.min(this.w, this.h) / (this.range * 2.9) * this.zoom;
    return [this.w / 2 + sx * s * f, this.h / 2 - syy * s * f, near];
  }
  /* --- primitive builders (call inside onDraw) --- */
  begin() { this.prims = []; }
  poly(pts, fill, stroke, opts = {}) {
    const P = pts.map(p => this.project(p));
    const depth = P.reduce((a, p) => a + p[2], 0) / P.length + (opts.bias || 0);
    this.prims.push({ k: 'poly', P, fill, stroke, depth, lw: opts.width || 1, alpha: opts.alpha });
  }
  seg(a, b, color, width = 2, opts = {}) {
    const A = this.project(a), B = this.project(b);
    this.prims.push({ k: 'seg', A, B, color, width, depth: (A[2] + B[2]) / 2 + (opts.bias || 0.01), glow: opts.glow, dash: opts.dash, alpha: opts.alpha });
  }
  polyline(pts, color, width = 2, opts = {}) {
    for (let i = 1; i < pts.length; i++) {
      if (!pts[i] || !pts[i - 1]) continue;
      this.seg(pts[i - 1], pts[i], color, width, opts);
    }
  }
  arrow(a, b, color, width = 3, opts = {}) {
    this.seg(a, b, color, width, { glow: true, ...opts });
    const A = this.project(a), B = this.project(b);
    this.prims.push({ k: 'head', A, B, color, depth: B[2] + 0.02 + (opts.bias || 0), size: opts.head || 11 });
  }
  point(p, color, r = 5, label) {
    const P = this.project(p);
    this.prims.push({ k: 'pt', P, color, r, depth: P[2] + 0.05, label });
  }
  label(p, text, color = '#dfe6ff') {
    const P = this.project(p);
    this.prims.push({ k: 'txt', P, text, color, depth: 1e6 });
  }
  axes(r = this.range, opts = {}) {
    const ax = [['x', [r, 0, 0], '#9aa7c7'], ['y', [0, r, 0], '#9aa7c7'], ['z', [0, 0, opts.zr ?? r], '#9aa7c7']];
    for (const [n, p, c] of ax) {
      this.seg([-p[0] * (opts.neg ?? 1), -p[1] * (opts.neg ?? 1), -p[2] * (opts.neg ?? 1)], p, 'rgba(154,167,199,0.55)', 1.4, { bias: -0.5 });
      this.label(p.map(v => v * 1.08), n, '#4fe3b8');
    }
    if (opts.floor !== false) {
      const g = opts.floorR ?? r, st = opts.floorStep ?? 1;
      for (let k = -g; k <= g + 1e-9; k += st) {
        this.seg([k, -g, 0], [k, g, 0], 'rgba(140,160,255,0.10)', 1, { bias: -1 });
        this.seg([-g, k, 0], [g, k, 0], 'rgba(140,160,255,0.10)', 1, { bias: -1 });
      }
    }
  }
  /* z = f(x,y) surface over [x0,x1]x[y0,y1] */
  surface(f, x0, x1, y0, y1, n = 36, opts = {}) {
    const zs = [], pts = [];
    for (let i = 0; i <= n; i++) {
      pts.push([]);
      for (let j = 0; j <= n; j++) {
        const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * j / n;
        let z = f(x, y); if (!isFinite(z)) z = NaN;
        if (opts.clip) z = Math.max(opts.clip[0], Math.min(opts.clip[1], z));
        pts[i].push([x, y, z]); if (isFinite(z)) zs.push(z);
      }
    }
    const zmin = opts.zmin ?? Math.min(...zs), zmax = opts.zmax ?? Math.max(...zs);
    const L = norm([0.4, -0.5, 0.8]);
    const alpha = opts.alpha ?? 0.92;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const a = pts[i][j], b = pts[i + 1][j], c = pts[i + 1][j + 1], d = pts[i][j + 1];
      if (![a, b, c, d].every(p => isFinite(p[2]))) continue;
      const nrm = norm(cross(sub(b, a), sub(d, a)));
      const lit = 0.55 + 0.45 * Math.abs(dot(nrm, L));
      const t = ((a[2] + b[2] + c[2] + d[2]) / 4 - zmin) / ((zmax - zmin) || 1);
      const col = opts.color ? opts.color : cmap(t);
      const rgb = `rgba(${col[0] * lit | 0},${col[1] * lit | 0},${col[2] * lit | 0},${alpha})`;
      this.poly([a, b, c, d], rgb, opts.wire === false ? rgb : 'rgba(255,255,255,0.08)', { width: 0.6 });
    }
    return { zmin, zmax };
  }
  /* parametric surface (u,v) -> [x,y,z] */
  psurface(F, u0, u1, v0, v1, nu = 30, nv = 30, opts = {}) {
    const P = [];
    for (let i = 0; i <= nu; i++) { P.push([]); for (let j = 0; j <= nv; j++) P[i].push(F(u0 + (u1 - u0) * i / nu, v0 + (v1 - v0) * j / nv)); }
    const L = norm([0.4, -0.5, 0.8]);
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const a = P[i][j], b = P[i + 1][j], c = P[i + 1][j + 1], d = P[i][j + 1];
      const nrm = norm(cross(sub(b, a), sub(d, a)));
      const lit = 0.5 + 0.5 * Math.abs(dot(nrm, L));
      const col = opts.colorFn ? opts.colorFn(i / nu, j / nv) : (opts.color || [79, 209, 255]);
      const rgb = `rgba(${col[0] * lit | 0},${col[1] * lit | 0},${col[2] * lit | 0},${opts.alpha ?? 0.85})`;
      this.poly([a, b, c, d], rgb, opts.wire ? 'rgba(255,255,255,0.12)' : rgb, { width: 0.5 });
    }
  }
  box(x0, x1, y0, y1, z0, z1, col, alpha = 0.85) {
    const v = (x, y, z) => [x, y, z];
    const faces = [
      [v(x0, y0, z1), v(x1, y0, z1), v(x1, y1, z1), v(x0, y1, z1)], // top
      [v(x0, y0, z0), v(x1, y0, z0), v(x1, y0, z1), v(x0, y0, z1)],
      [v(x1, y0, z0), v(x1, y1, z0), v(x1, y1, z1), v(x1, y0, z1)],
      [v(x1, y1, z0), v(x0, y1, z0), v(x0, y1, z1), v(x1, y1, z1)],
      [v(x0, y1, z0), v(x0, y0, z0), v(x0, y0, z1), v(x0, y1, z1)],
    ];
    const shade = [1, 0.62, 0.78, 0.55, 0.7];
    faces.forEach((f, i) => {
      const s = shade[i];
      this.poly(f, `rgba(${col[0] * s | 0},${col[1] * s | 0},${col[2] * s | 0},${alpha})`, 'rgba(10,15,31,0.55)', { width: 0.7 });
    });
  }
  end(bg = '#0a0e1a') {
    const c = this.ctx;
    c.fillStyle = bg; c.fillRect(0, 0, this.w, this.h);
    // subtle vignette
    const gr = c.createRadialGradient(this.w / 2, this.h / 2, 10, this.w / 2, this.h / 2, Math.max(this.w, this.h) * 0.7);
    gr.addColorStop(0, 'rgba(60,90,160,0.08)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = gr; c.fillRect(0, 0, this.w, this.h);
    this.prims.sort((a, b) => a.depth - b.depth);
    for (const p of this.prims) {
      c.save();
      if (p.alpha != null) c.globalAlpha = p.alpha;
      if (p.k === 'poly') {
        c.beginPath(); p.P.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath();
        if (p.fill) { c.fillStyle = p.fill; c.fill(); }
        if (p.stroke) { c.strokeStyle = p.stroke; c.lineWidth = p.lw; c.stroke(); }
      } else if (p.k === 'seg') {
        c.strokeStyle = p.color; c.lineWidth = p.width; c.lineCap = 'round';
        if (p.glow) { c.shadowColor = p.color; c.shadowBlur = 10; }
        if (p.dash) c.setLineDash(p.dash);
        c.beginPath(); c.moveTo(p.A[0], p.A[1]); c.lineTo(p.B[0], p.B[1]); c.stroke();
      } else if (p.k === 'head') {
        const ang = Math.atan2(p.B[1] - p.A[1], p.B[0] - p.A[0]), s = p.size;
        c.fillStyle = p.color; c.shadowColor = p.color; c.shadowBlur = 8;
        c.beginPath(); c.moveTo(p.B[0], p.B[1]);
        c.lineTo(p.B[0] - s * Math.cos(ang - 0.42), p.B[1] - s * Math.sin(ang - 0.42));
        c.lineTo(p.B[0] - s * Math.cos(ang + 0.42), p.B[1] - s * Math.sin(ang + 0.42));
        c.closePath(); c.fill();
      } else if (p.k === 'pt') {
        c.fillStyle = p.color; c.shadowColor = p.color; c.shadowBlur = 14;
        c.beginPath(); c.arc(p.P[0], p.P[1], p.r, 0, Math.PI * 2); c.fill();
        if (p.label) { c.shadowBlur = 0; c.font = '600 12px "Inter",sans-serif'; c.fillText(p.label, p.P[0] + 8, p.P[1] - 8); }
      } else if (p.k === 'txt') {
        c.fillStyle = p.color; c.font = '500 13px "JetBrains Mono", monospace'; c.textAlign = 'center';
        c.fillText(p.text, p.P[0], p.P[1]);
      }
      c.restore();
    }
  }
  draw() { if (this.onDraw) this.onDraw(this); }
}

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const V3 = { sub, dot, cross, norm, add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], scale: (a, s) => [a[0] * s, a[1] * s, a[2] * s], len: a => Math.hypot(a[0], a[1], a[2]) };
export { Plot3D };
