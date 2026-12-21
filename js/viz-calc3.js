/* Calc III visualizations */
import { R } from './core.js';
import { PC, Plot2D } from './plot2d.js';
import { Plot3D, V3, cmap, runLoop } from './plot3d.js';
import { VIZ, VU } from './viz-ui.js';

const { mk, tex, frame, slider, seg, toggle, button, row, player, N } = VU;
const C = PC;
const { add, sub, scale, dot, cross, len } = V3;

/* ---------- vectors3d ---------- */
VIZ.vectors3d = host => {
  const F = frame(host, { height: 440, badges: ['Drag to rotate'] });
  const u = [2, 1, 0.5], v = [0.5, 2, 1.5];
  const g = new Plot3D(F.canvas, { range: 3, pitch: 0.45, yaw: -0.8, autoRotate: true });
  const r1 = row(F.controls, 'tight'), r2 = row(F.controls, 'tight');
  ['x', 'y', 'z'].forEach((n, i) => slider(r1, { label: `u<sub>${n}</sub>`, min: -3, max: 3, value: u[i], step: 0.1, fmt: v => v.toFixed(1), onInput: x => { u[i] = x; g.invalidate(); } }));
  ['x', 'y', 'z'].forEach((n, i) => slider(r2, { label: `v<sub>${n}</sub>`, min: -3, max: 3, value: v[i], step: 0.1, fmt: v => v.toFixed(1), onInput: x => { v[i] = x; g.invalidate(); } }));
  const r3 = row(F.controls);
  const tS = toggle(r3, { label: 'u + v', value: true, onChange: () => g.invalidate() });
  const tP = toggle(r3, { label: 'projection of v on u', value: false, onChange: () => g.invalidate() });
  const tC = toggle(r3, { label: 'u × v', value: true, onChange: () => g.invalidate() });
  toggle(r3, { label: 'Auto-rotate', value: true, onChange: x => { g.autoRotate = x; } });
  g.onDraw = g => {
    g.begin(); g.axes(3);
    const s = add(u, v), c = cross(u, v);
    if (tC.value) {
      g.poly([[0, 0, 0], u, s, v], 'rgba(240,180,90,0.16)', 'rgba(240,180,90,0.4)');
      const cl = len(c), cs = cl > 3 ? scale(c, 3 / cl) : c;
      g.arrow([0, 0, 0], cs, '#f0b45a', 3.5);
      g.label(add(cs, scale(cs, 0.12 / (len(cs) || 1))), 'u×v', '#f0b45a');
    }
    if (tS.value) { g.seg(u, s, 'rgba(122,162,255,0.5)', 1.5, { dash: [4, 4] }); g.seg(v, s, 'rgba(79,227,184,0.5)', 1.5, { dash: [4, 4] }); g.arrow([0, 0, 0], s, '#7ee28f', 3); g.label(scale(s, 1.08), 'u+v', '#7ee28f'); }
    if (tP.value) { const p = scale(u, dot(u, v) / dot(u, u)); g.arrow([0, 0, 0], p, '#a99bff', 4); g.seg(v, p, 'rgba(169,155,255,0.7)', 1.5, { dash: [3, 3] }); }
    g.arrow([0, 0, 0], u, '#4fe3b8', 3.5); g.label(scale(u, 1.12), 'u', '#4fe3b8');
    g.arrow([0, 0, 0], v, '#7aa2ff', 3.5); g.label(scale(v, 1.12), 'v', '#7aa2ff');
    g.end();
    const d = dot(u, v), ang = Math.acos(Math.max(-1, Math.min(1, d / (len(u) * len(v) || 1)))) * 180 / Math.PI;
    F.hud.innerHTML = `<div class="hud-grid"><span>u · v</span><b>${d.toFixed(2)}</b><span>angle θ</span><b>${ang.toFixed(1)}°${Math.abs(d) < 0.05 ? ' ⊥' : ''}</b><span style="color:${C.amber}">u × v</span><b>⟨${c.map(x => x.toFixed(1)).join(', ')}⟩</b><span>|u × v| (area)</span><b>${len(c).toFixed(2)}</b></div>`;
  };
  g.invalidate();
};

/* ---------- spaceCurve ---------- */
VIZ.spaceCurve = host => {
  const F = frame(host, { height: 440, badges: ['Drag to rotate'] });
  const curves = [
    { name: 'Helix', r: t => [1.6 * Math.cos(t), 1.6 * Math.sin(t), t / 4], t0: -2.5 * Math.PI, t1: 2.5 * Math.PI, tex: '\\mathbf r(t)=\\langle\\cos t,\\sin t,t/4\\rangle' },
    { name: 'Trefoil knot', r: t => [0.7 * (Math.sin(t) + 2 * Math.sin(2 * t)), 0.7 * (Math.cos(t) - 2 * Math.cos(2 * t)), -0.9 * Math.sin(3 * t)], t0: 0, t1: 2 * Math.PI, tex: '\\text{trefoil knot}' },
    { name: 'Twisted cubic', r: t => [t, t * t / 1.5, t * t * t / 3], t0: -2, t1: 2, tex: '\\mathbf r(t)=\\langle t,t^2,t^3\\rangle' },
    { name: 'Toroidal spiral', r: t => [(2 + 0.6 * Math.cos(8 * t)) * Math.cos(t), (2 + 0.6 * Math.cos(8 * t)) * Math.sin(t), 0.6 * Math.sin(8 * t)], t0: 0, t1: 2 * Math.PI, tex: '\\text{toroidal spiral}' },
  ];
  let ci = 0, t = 0;
  const g = new Plot3D(F.canvas, { range: 3, pitch: 0.4, autoRotate: false });
  seg(F.controls, { label: 'Curve', options: curves.map(c => c.name), onChange: i => { ci = i; t = 0; } });
  const r = row(F.controls);
  const pl = player(F.canvas, dt => { t += dt * 0.12; if (t > 1) t = 0; g.invalidate(); });
  const pb = button(r, '⏸ Pause', () => { pb.textContent = pl.toggle() ? '⏸ Pause' : '▶ Play'; }, 'primary');
  const tA = toggle(r, { label: 'acceleration', value: true, onChange: () => g.invalidate() });
  toggle(r, { label: 'Auto-rotate', value: false, onChange: x => { g.autoRotate = x; } });
  pl.start();
  g.onDraw = g => {
    const c = curves[ci], T = c.t0 + (c.t1 - c.t0) * t, h = 1e-3;
    g.begin(); g.axes(2.8, { floor: true });
    const pts = []; for (let i = 0; i <= 300; i++) pts.push(c.r(c.t0 + (c.t1 - c.t0) * i / 300));
    g.polyline(pts, 'rgba(79,227,184,0.95)', 2.6, { glow: true });
    const p = c.r(T), p1 = c.r(T + h), p0 = c.r(T - h);
    const vel = scale(sub(p1, p0), 1 / (2 * h)), acc = scale(add(sub(p1, p), sub(p0, p)), 1 / (h * h));
    const sp = len(vel), Tn = scale(vel, 1 / sp);
    g.arrow(p, add(p, scale(Tn, 1.1)), '#f0b45a', 3.5);
    if (tA.value) { const al = len(acc); g.arrow(p, add(p, scale(acc, Math.min(1.3, al) / (al || 1))), '#7aa2ff', 3); }
    g.seg(p, [p[0], p[1], 0], 'rgba(255,255,255,0.25)', 1, { dash: [3, 3] });
    g.point(p, '#ffffff', 5);
    g.end();
    const kappa = len(cross(vel, acc)) / Math.pow(sp, 3);
    F.hud.innerHTML = tex(c.tex) + `<div class="legend"><i style="background:${C.amber}"></i>unit tangent T <i style="background:${C.pink}"></i>acceleration</div><div class="hud-grid"><span>speed |r′|</span><b>${sp.toFixed(3)}</b><span>curvature κ</span><b>${kappa.toFixed(3)}</b></div>`;
  };
  g.invalidate();
};

/* ---------- surface3d ---------- */
const SURF = [
  { name: 'Paraboloid', f: (x, y) => (x * x + y * y) / 3, tex: 'z=\\tfrac{x^2+y^2}{3}' },
  { name: 'Saddle', f: (x, y) => (x * x - y * y) / 3, tex: 'z=\\tfrac{x^2-y^2}{3}' },
  { name: 'Ripple', f: (x, y) => 1.2 * Math.cos(Math.hypot(x, y) * 2) * Math.exp(-0.15 * (x * x + y * y)), tex: 'z=\\cos(2r)\\,e^{-0.15r^2}' },
  { name: 'Peaks', f: (x, y) => 1.6 * Math.exp(-((x - 1) ** 2 + (y - 0.5) ** 2)) - 1.2 * Math.exp(-((x + 1) ** 2 + (y + 1) ** 2)) + 0.3 * Math.sin(x) * Math.cos(y), tex: '\\text{peaks}' },
  { name: 'Egg crate', f: (x, y) => 0.6 * Math.sin(x * 1.3) * Math.cos(y * 1.3), tex: 'z=0.6\\sin(1.3x)\\cos(1.3y)' },
];
VIZ.surface3d = host => {
  const F = frame(host, { height: 460, badges: ['Drag to rotate'] });
  let si = 0, a = 0.8, b = -0.6;
  const g = new Plot3D(F.canvas, { range: 3, pitch: 0.55, autoRotate: true });
  seg(F.controls, { label: 'Surface', options: SURF.map(s => s.name), onChange: i => { si = i; g.invalidate(); } });
  const r = row(F.controls);
  slider(r, { label: 'point a (x)', min: -2.5, max: 2.5, value: a, step: 0.05, onInput: v => { a = v; g.invalidate(); } });
  slider(r, { label: 'point b (y)', min: -2.5, max: 2.5, value: b, step: 0.05, onInput: v => { b = v; g.invalidate(); } });
  const r2 = row(F.controls);
  const tT = toggle(r2, { label: 'traces & partials', value: true, onChange: () => g.invalidate() });
  const tP = toggle(r2, { label: 'tangent plane', value: false, onChange: () => g.invalidate() });
  toggle(r2, { label: 'Auto-rotate', value: true, onChange: x => { g.autoRotate = x; } });
  g.onDraw = g => {
    const f = SURF[si].f, z0 = f(a, b);
    const fx = (f(a + 1e-4, b) - f(a - 1e-4, b)) / 2e-4, fy = (f(a, b + 1e-4) - f(a, b - 1e-4)) / 2e-4;
    g.begin(); g.axes(3, { floor: false, zr: 2 });
    g.surface(f, -2.6, 2.6, -2.6, 2.6, 34, { alpha: tP.value ? 0.8 : 0.9 });
    if (tT.value) {
      const tx = [], ty = [];
      for (let i = 0; i <= 60; i++) { const s = -2.6 + 5.2 * i / 60; tx.push([s, b, f(s, b) + 0.02]); ty.push([a, s, f(a, s) + 0.02]); }
      g.polyline(tx, '#4fe3b8', 3, { glow: true, bias: 0.5 }); g.polyline(ty, '#7ee28f', 3, { glow: true, bias: 0.5 });
      g.arrow([a, b, z0], [a + 1, b, z0 + fx], '#4fe3b8', 3, { bias: 1 });
      g.arrow([a, b, z0], [a, b + 1, z0 + fy], '#7ee28f', 3, { bias: 1 });
    }
    if (tP.value) {
      const P = (x, y) => [x, y, z0 + fx * (x - a) + fy * (y - b)], s = 1.1;
      g.poly([P(a - s, b - s), P(a + s, b - s), P(a + s, b + s), P(a - s, b + s)], 'rgba(240,180,90,0.35)', 'rgba(240,180,90,0.9)', { bias: 0.6 });
    }
    g.point([a, b, z0], '#ffffff', 5);
    g.end();
    F.hud.innerHTML = tex(SURF[si].tex) + `<div class="hud-grid"><span>f(a,b)</span><b>${z0.toFixed(3)}</b><span style="color:${C.cyan}">∂f/∂x</span><b>${fx.toFixed(3)}</b><span style="color:${C.lime}">∂f/∂y</span><b>${fy.toFixed(3)}</b></div>`;
  };
  g.invalidate();
};

/* ---------- contourGradient ---------- */
VIZ.contourGradient = host => {
  const F = frame(host, { height: 460 });
  const fns = [
    { name: 'Hill', f: (x, y) => Math.exp(-(x * x + y * y) / 4) * 3, tex: 'f=3e^{-(x^2+y^2)/4}' },
    { name: 'Saddle', f: (x, y) => (x * x - y * y) / 3, tex: 'f=\\tfrac{x^2-y^2}{3}' },
    { name: 'Peaks', f: SURF[3].f, tex: '\\text{peaks}' },
    { name: 'Ellipse bowl', f: (x, y) => (x * x + 3 * y * y) / 4, tex: 'f=\\tfrac{x^2+3y^2}{4}' },
  ];
  let fi = 0, P = [1.2, 0.8], ang = 0.6;
  const g = new Plot2D(F.canvas, { xmin: -3.5, xmax: 3.5, ymin: -3, ymax: 3, equal: true });
  seg(F.controls, { label: 'Function', options: fns.map(f => f.name), onChange: i => { fi = i; g.draw(); } });
  const r = row(F.controls);
  slider(r, { label: 'direction u (angle)', min: 0, max: 360, value: 34, step: 1, fmt: v => v + '°', onInput: v => { ang = v * Math.PI / 180; g.draw(); } });
  const tf = toggle(r, { label: 'gradient field', value: true, onChange: () => g.draw() });
  g.onClick = (x, y) => { P = [x, y]; g.draw(); };
  g.draggable({ get: () => P, set: (x, y) => { P = [x, y]; } });
  g.onDraw = g => {
    const f = fns[fi].f;
    const grad = (x, y) => [(f(x + 1e-4, y) - f(x - 1e-4, y)) / 2e-4, (f(x, y + 1e-4) - f(x, y - 1e-4)) / 2e-4];
    g.clear();
    const [lo, hi] = g.heatmap(f, 'cg' + fi, { dim: 0.42 });
    g.grid({ labels: false });
    for (let k = 1; k < 12; k++) g.implicit(f, lo + (hi - lo) * k / 12, 'rgba(230,235,255,0.55)', { width: 1.1, glow: false, nx: 160 });
    if (tf.value) {
      for (let x = -3.25; x <= 3.4; x += 0.5) for (let y = -2.75; y <= 2.9; y += 0.5) {
        const [gx, gy] = grad(x, y), l = Math.hypot(gx, gy); if (l < 1e-6) continue;
        const s = Math.min(0.38, l * 0.25) / l;
        g.arrow(x, y, x + gx * s, y + gy * s, 'rgba(240,180,90,0.55)', { width: 1.2, head: 5 });
      }
    }
    const [gx, gy] = grad(P[0], P[1]), gl = Math.hypot(gx, gy);
    const u = [Math.cos(ang), Math.sin(ang)], Du = gx * u[0] + gy * u[1];
    g.implicit(f, f(P[0], P[1]), C.white, { width: 2.2 });
    if (gl > 1e-6) { const s = Math.min(1.6, gl) / gl; g.arrow(P[0], P[1], P[0] + gx * s, P[1] + gy * s, C.amber, { width: 3, glow: true }); }
    g.arrow(P[0], P[1], P[0] + u[0] * 1.2, P[1] + u[1] * 1.2, C.cyan, { width: 2.6, glow: true });
    g.dot(P[0], P[1], C.white, 6);
    F.hud.innerHTML = tex(fns[fi].tex) + `<div class="legend"><i style="background:${C.amber}"></i>∇f <i style="background:${C.cyan}"></i>direction u</div><div class="hud-grid"><span>∇f</span><b>⟨${gx.toFixed(2)}, ${gy.toFixed(2)}⟩</b><span>|∇f| (max rate)</span><b>${gl.toFixed(3)}</b><span>D<sub>u</sub>f = ∇f·u</span><b>${Du.toFixed(3)}</b></div><div class="hud-sub">Click or drag to move the point</div>`;
  };
  g.draw();
};

/* ---------- lagrange ---------- */
VIZ.lagrange = host => {
  const F = frame(host, { height: 460 });
  const probs = [
    { name: 'f = x + y on circle', f: (x, y) => x + y, g: (x, y) => x * x + y * y, c: 4, curve: t => [2 * Math.cos(t), 2 * Math.sin(t)], tex: '\\max\\ x+y\\ \\text{ s.t. } x^2+y^2=4' },
    { name: 'f = xy on ellipse', f: (x, y) => x * y, g: (x, y) => x * x / 4 + y * y, c: 2, curve: t => [2 * Math.SQRT2 * Math.cos(t), Math.SQRT2 * Math.sin(t)], tex: '\\max\\ xy\\ \\text{ s.t. } \\tfrac{x^2}{4}+y^2=2' },
    { name: 'f = x² + 2y² on line', f: (x, y) => x * x + 2 * y * y, g: (x, y) => x + y, c: 3, curve: t => [1.5 + t, 1.5 - t], tr: [-3, 3], tex: '\\min\\ x^2+2y^2\\ \\text{ s.t. } x+y=3' },
  ];
  let pi = 0, t = 0.3;
  const g = new Plot2D(F.canvas, { xmin: -4, xmax: 4, ymin: -3.3, ymax: 3.3, equal: true });
  seg(F.controls, { label: 'Problem', options: probs.map(p => p.name), onChange: i => { pi = i; t = 0.3; ts.set(0.3); } });
  const r = row(F.controls);
  const ts = slider(r, { label: 'position on constraint', min: 0, max: 1, value: 0.3, step: 0.001, fmt: v => (v * 100).toFixed(0) + '%', onInput: v => { t = v; g.draw(); } });
  const pl = player(F.canvas, dt => { t = (t + dt * 0.06) % 1; ts.set(t, true); g.draw(); });
  const pb = button(r, '▶ Slide', () => { pb.textContent = pl.toggle() ? '⏸ Stop' : '▶ Slide'; }, 'primary');
  g.onDraw = gg => {
    const p = probs[pi], [t0, t1] = p.tr || [0, 2 * Math.PI], T = t0 + (t1 - t0) * t;
    const grad = (F, x, y) => [(F(x + 1e-4, y) - F(x - 1e-4, y)) / 2e-4, (F(x, y + 1e-4) - F(x, y - 1e-4)) / 2e-4];
    gg.clear(); gg.heatmap(p.f, 'lg' + pi, { dim: 0.3 }); gg.grid({ labels: false });
    for (let k = -8; k <= 8; k++) gg.implicit(p.f, k * 0.75, 'rgba(200,210,255,0.28)', { width: 1, glow: false, nx: 160 });
    gg.param(s => p.curve(s)[0], s => p.curve(s)[1], t0, t1, C.pink, { width: 3 });
    // extrema along constraint
    const vals = []; for (let i = 0; i <= 720; i++) { const s = t0 + (t1 - t0) * i / 720, q = p.curve(s); vals.push([p.f(q[0], q[1]), q]); }
    const mx = vals.reduce((a, b) => b[0] > a[0] ? b : a), mn = vals.reduce((a, b) => b[0] < a[0] ? b : a);
    if (pi !== 2) { gg.dot(mx[1][0], mx[1][1], C.lime, 6, { hollow: true }); gg.text('max', mx[1][0], mx[1][1], C.lime, { dx: 10, dy: -8 }); }
    gg.dot(mn[1][0], mn[1][1], C.lime, 6, { hollow: true }); gg.text('min', mn[1][0], mn[1][1], C.lime, { dx: 10, dy: -8 });
    const [x, y] = p.curve(T), fv = p.f(x, y);
    gg.implicit(p.f, fv, C.cyan, { width: 2.2, nx: 180 });
    const gf = grad(p.f, x, y), gc = grad(p.g, x, y);
    const nf = Math.hypot(...gf) || 1, nc = Math.hypot(...gc) || 1;
    gg.arrow(x, y, x + gf[0] / nf * 1.3, y + gf[1] / nf * 1.3, C.amber, { width: 3, glow: true });
    gg.arrow(x, y, x + gc[0] / nc * 1, y + gc[1] / nc * 1, C.pink, { width: 3, glow: true });
    gg.dot(x, y, C.white, 6);
    const crossz = (gf[0] * gc[1] - gf[1] * gc[0]) / (nf * nc), parallel = Math.abs(crossz) < 0.03;
    F.hud.innerHTML = tex(p.tex) + `<div class="legend"><i style="background:${C.amber}"></i>∇f <i style="background:${C.pink}"></i>∇g <i style="background:${C.cyan}"></i>level curve of f</div><div class="hud-grid"><span>f(x, y)</span><b>${fv.toFixed(3)}</b><span>∇f ∥ ∇g ?</span><b class="${parallel ? 'good' : ''}">${parallel ? 'YES — λ = ' + (gf[0] / gc[0] || gf[1] / gc[1]).toFixed(3) : 'no (' + (Math.asin(Math.min(1, Math.abs(crossz))) * 180 / Math.PI).toFixed(0) + '° apart)'}</b></div>`;
  };
  g.draw();
};

/* ---------- doubleIntegral3d ---------- */
VIZ.doubleIntegral3d = host => {
  const F = frame(host, { height: 460, badges: ['Drag to rotate'] });
  const fns = [
    { name: '4 − (x² + y²)/2', f: (x, y) => 4 - (x * x + y * y) / 2, tex: '\\iint_R 4-\\tfrac{x^2+y^2}{2}\\,dA' },
    { name: '1 + xy', f: (x, y) => 1 + x * y, tex: '\\iint_R 1+xy\\,dA' },
    { name: '2 + sin x cos y', f: (x, y) => 2 + Math.sin(2 * x) * Math.cos(2 * y), tex: '\\iint_R 2+\\sin 2x\\cos 2y\\,dA' },
  ];
  let fi = 0;
  const X0 = 0, X1 = 2, Y0 = 0, Y1 = 2;
  const g = new Plot3D(F.canvas, { range: 2.4, pitch: 0.5, yaw: -0.6, autoRotate: true, center: [1, 1, 1.4] });
  seg(F.controls, { label: 'Integrand', options: fns.map(f => f.name), onChange: i => { fi = i; g.invalidate(); } });
  const r = row(F.controls);
  const n = slider(r, { label: 'n × n subdivisions', min: 1, max: 16, value: 4, step: 1, fmt: v => v + '×' + v, onInput: () => g.invalidate() });
  const tS = toggle(r, { label: 'surface', value: true, onChange: () => g.invalidate() });
  toggle(r, { label: 'Auto-rotate', value: true, onChange: x => { g.autoRotate = x; } });
  g.onDraw = g => {
    const f = fns[fi].f, k = n.value, dx = (X1 - X0) / k, dy = (Y1 - Y0) / k;
    g.begin(); g.axes(2.8, { floorR: 3, floorStep: 0.5, neg: 0.15 });
    let S = 0;
    for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) {
      const x = X0 + (i + 0.5) * dx, y = Y0 + (j + 0.5) * dy, z = f(x, y); S += z * dx * dy;
      const col = cmap(0.2 + 0.6 * (z / 4));
      g.box(X0 + i * dx, X0 + (i + 1) * dx, Y0 + j * dy, Y0 + (j + 1) * dy, 0, z, col, 0.9);
    }
    if (tS.value) g.surface(f, X0, X1, Y0, Y1, 20, { alpha: 0.35, color: [79, 227, 184] });
    g.end();
    let ex = 0; const m = 60; for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) ex += f(X0 + (i + 0.5) * 2 / m, Y0 + (j + 0.5) * 2 / m) * (4 / (m * m));
    F.hud.innerHTML = tex(fns[fi].tex + ',\\ R=[0,2]^2') + `<div class="hud-grid"><span>Riemann sum (${k * k} boxes)</span><b>${S.toFixed(4)}</b><span>exact volume</span><b>${ex.toFixed(4)}</b></div>`;
  };
  g.invalidate();
};

/* ---------- vector fields (shared) ---------- */
const FIELDS = [
  { name: 'Rotation', F: (x, y) => [-y, x], tex: '\\mathbf F=\\langle -y,\\,x\\rangle' },
  { name: 'Source', F: (x, y) => [x, y], tex: '\\mathbf F=\\langle x,\\,y\\rangle' },
  { name: 'Saddle', F: (x, y) => [x, -y], tex: '\\mathbf F=\\langle x,\\,-y\\rangle' },
  { name: 'Shear', F: (x, y) => [y, 0], tex: '\\mathbf F=\\langle y,\\,0\\rangle' },
  { name: 'Whirlpool', F: (x, y) => [-y - 0.3 * x, x - 0.3 * y], tex: '\\mathbf F=\\langle -y-0.3x,\\;x-0.3y\\rangle' },
  { name: 'Waves', F: (x, y) => [Math.sin(y), Math.sin(x)], tex: '\\mathbf F=\\langle \\sin y,\\,\\sin x\\rangle' },
  { name: 'Gradient ∇(xy)', F: (x, y) => [y, x], tex: '\\mathbf F=\\nabla(xy)=\\langle y,\\,x\\rangle' },
];
function fieldScene(host, mode) {
  const F = frame(host, { height: 460 });
  const st = F.canvas.parentElement;
  const top = mk('canvas', 'overlay'); st.insertBefore(top, F.hud);
  let fi = 0;
  const g = new Plot2D(F.canvas, { xmin: -4, xmax: 4, ymin: -3, ymax: 3, equal: true });
  seg(F.controls, { label: 'Field', options: FIELDS.map(f => f.name), onChange: i => { fi = i; g.draw(); } });
  const r = row(F.controls);
  let R = 1.6, C0 = [0, 0], wheel = [1.2, 0.6], wAng = 0, probe = [-1.4, -0.6];
  if (mode === 'line') slider(r, { label: 'circle radius', min: 0.4, max: 2.8, value: R, step: 0.05, onInput: v => { R = v; g.draw(); } });
  const speed = slider(r, { label: 'flow speed', min: 0.1, max: 2, value: 0.7, step: 0.05 });
  if (mode === 'line') g.draggable({ get: () => C0, set: (x, y) => { C0 = [x, y]; } });
  if (mode === 'curl') { g.draggable({ get: () => wheel, set: (x, y) => { wheel = [x, y]; } }); g.draggable({ get: () => probe, set: (x, y) => { probe = [x, y]; } }); }
  const curl = (Fn, x, y) => { const h = 1e-4; return (Fn(x + h, y)[1] - Fn(x - h, y)[1]) / (2 * h) - (Fn(x, y + h)[0] - Fn(x, y - h)[0]) / (2 * h); };
  const div = (Fn, x, y) => { const h = 1e-4; return (Fn(x + h, y)[0] - Fn(x - h, y)[0]) / (2 * h) + (Fn(x, y + h)[1] - Fn(x, y - h)[1]) / (2 * h); };
  g.onDraw = g => {
    const Fn = FIELDS[fi].F;
    g.clear(); g.grid({ labels: false });
    for (let x = -4; x <= 4.01; x += 0.5) for (let y = -3; y <= 3.01; y += 0.5) {
      const [u, v] = Fn(x, y), l = Math.hypot(u, v); if (l < 1e-6) continue;
      const s = 0.32 / Math.max(1, l) ;
      const col = cmap(0.3 + Math.min(1, l / 4) * 0.65);
      g.arrow(x, y, x + u * s, y + v * s, `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},0.7)`, { width: 1.3, head: 5 });
    }
    let hud = tex(FIELDS[fi].tex);
    if (mode === 'line') {
      const ctx = g.ctx; ctx.save(); ctx.strokeStyle = C.amber; ctx.lineWidth = 3; ctx.shadowColor = C.amber; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(g.X(C0[0]), g.Y(C0[1]), g.X(R) - g.X(0), 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, x = C0[0] + R * Math.cos(a), y = C0[1] + R * Math.sin(a); g.arrow(x, y, x - Math.sin(a) * 0.3, y + Math.cos(a) * 0.3, C.amber, { width: 2, head: 7 }); }
      let circ = 0, flux = 0; const M = 400;
      for (let k = 0; k < M; k++) { const a = 2 * Math.PI * (k + 0.5) / M, x = C0[0] + R * Math.cos(a), y = C0[1] + R * Math.sin(a), [u, v] = Fn(x, y), ds = 2 * Math.PI * R / M; circ += (-u * Math.sin(a) + v * Math.cos(a)) * ds; flux += (u * Math.cos(a) + v * Math.sin(a)) * ds; }
      g.dot(C0[0], C0[1], C.amber, 5);
      hud += `<div class="hud-grid"><span>circulation ∮F·dr (work)</span><b>${circ.toFixed(3)}</b><span>flux ∮F·n ds</span><b>${flux.toFixed(3)}</b></div><div class="hud-sub">Drag the circle's center</div>`;
    }
    if (mode === 'curl') {
      const cu = curl(Fn, wheel[0], wheel[1]), dv = div(Fn, probe[0], probe[1]);
      const ctx = g.ctx, X = g.X(wheel[0]), Y = g.Y(wheel[1]), rr = 26;
      ctx.save(); ctx.translate(X, Y); ctx.rotate(-wAng); ctx.strokeStyle = C.amber; ctx.lineWidth = 3; ctx.shadowColor = C.amber; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(0, 0, rr, 0, 2 * Math.PI); ctx.stroke();
      for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(rr, 0); ctx.stroke(); ctx.fillStyle = C.amber; ctx.fillRect(rr - 10, -5, 10, 10); }
      ctx.restore();
      const pr = g.X(0.5) - g.X(0), pulse = 1 + 0.15 * Math.sin(performance.now() / 200) * Math.sign(dv);
      ctx.save(); ctx.strokeStyle = dv > 0.01 ? C.lime : dv < -0.01 ? C.red : C.white; ctx.lineWidth = 2.5; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.arc(g.X(probe[0]), g.Y(probe[1]), pr * (Math.abs(dv) > 0.01 ? pulse : 1), 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      hud += `<div class="hud-grid"><span style="color:${C.amber}">curl at wheel</span><b>${cu.toFixed(2)} ${cu > 0.01 ? '↺' : cu < -0.01 ? '↻' : ''}</b><span>divergence at probe</span><b>${dv.toFixed(2)} ${dv > 0.01 ? '(source)' : dv < -0.01 ? '(sink)' : ''}</b></div><div class="hud-sub">Drag the paddle wheel and the dashed probe</div>`;
    }
    F.hud.innerHTML = hud;
  };
  // particles on the overlay canvas
  const ctx = top.getContext('2d');
  let parts = [];
  const reset = p => { p.x = -4 + Math.random() * 8; p.y = -3 + Math.random() * 3 * 2; p.life = 2 + Math.random() * 4; return p; };
  for (let i = 0; i < 700; i++) parts.push(reset({}));
  runLoop(top, dt => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (top.width !== Math.round(g.w * dpr)) { top.width = Math.round(g.w * dpr); top.height = Math.round(g.h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, 0, g.w, g.h);
    ctx.globalCompositeOperation = 'lighter';
    const Fn = FIELDS[fi].F, sp = speed.value;
    ctx.fillStyle = 'rgba(160,230,255,0.85)';
    for (const p of parts) {
      const [u, v] = Fn(p.x, p.y), l = Math.hypot(u, v), k = sp * dt / Math.max(1, l / 3);
      const x0 = g.X(p.x), y0 = g.Y(p.y);
      p.x += u * k; p.y += v * k; p.life -= dt;
      if (p.life < 0 || Math.abs(p.x) > 4.3 || Math.abs(p.y) > 3.3) { reset(p); continue; }
      ctx.strokeStyle = 'rgba(150,225,255,0.7)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(g.X(p.x), g.Y(p.y)); ctx.stroke();
    }
    if (mode === 'curl') { wAng += curl(Fn, wheel[0], wheel[1]) * 0.5 * dt * sp * 2; g.draw(); }
  });
  g.draw();
}
VIZ.vectorField = host => fieldScene(host, 'line');
VIZ.curlDiv = host => fieldScene(host, 'curl');
