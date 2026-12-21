/* Calc II visualizations */
import { R } from './core.js';
import { PC, Plot2D } from './plot2d.js';
import { Plot3D, cmap } from './plot3d.js';
import { VIZ, VU } from './viz-ui.js';

const { mk, tex, frame, slider, seg, toggle, button, row, player, N } = VU;
const C = PC;

/* ---------- partsArea ---------- */
VIZ.partsArea = host => {
  const F = frame(host, { height: 420 });
  const curves = [
    { name: 'u = t, v = t²/2', u: t => t, v: t => t * t / 2, t1: 2.4, view: [-0.3, 3.2, -0.3, 3.2] },
    { name: 'u = ln t, v = t', u: t => Math.log(t), v: t => t, t0: 1, t1: 3, view: [-0.2, 1.4, -0.2, 3.3] },
    { name: 'u = sin t, v = t', u: t => Math.sin(t), v: t => t, t1: 1.4, view: [-0.15, 1.2, -0.15, 1.6] },
  ];
  let ci = 0;
  const g = new Plot2D(F.canvas, { equal: true });
  seg(F.controls, { label: 'Curve (u(t), v(t))', options: curves.map(c => c.name), onChange: i => { ci = i; tb.set(1, true); g.setView(...curves[i].view); } });
  const r = row(F.controls);
  const tb = slider(r, { label: 'how far along the curve', min: 0.05, max: 1, value: 1, step: 0.005, fmt: v => Math.round(v * 100) + '%', onInput: () => g.draw() });
  g.onDraw = g => {
    const c = curves[ci], t0 = c.t0 || 0, t1 = t0 + (c.t1 - t0) * tb.value;
    const u0 = c.u(t0), v0 = c.v(t0), U = c.u(t1), Vv = c.v(t1);
    g.clear(); g.grid();
    const n = 120, pts = [];
    for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n; pts.push([c.u(t), c.v(t)]); }
    // ∫ v du : region between curve and u-axis (above v0)
    g.poly([[u0, v0], ...pts, [U, v0]], 'rgba(79,227,184,0.33)');
    // ∫ u dv : between curve and v-axis (right of u0)
    g.poly([[u0, v0], ...pts, [u0, Vv]], 'rgba(122,162,255,0.33)');
    g.rect(0, 0, U, Vv, null, 'rgba(240,180,90,0.9)');
    g.rect(0, 0, u0, v0, 'rgba(10,15,31,0.9)', 'rgba(240,180,90,0.5)');
    g.param(c.u, c.v, t0, t1, C.white, { width: 2.6 });
    g.dot(U, Vv, C.amber, 6);
    const Ivdu = N.integrate(t => c.v(t) * N.d(c.u, t), t0, t1), Iudv = N.integrate(t => c.u(t) * N.d(c.v, t), t0, t1);
    g.text('∫ v du', (u0 + U) / 2 + 0.1 * (U - u0), v0 + (Vv - v0) * 0.15, C.cyan, { align: 'center' });
    g.text('∫ u dv', u0 + (U - u0) * 0.2, v0 + (Vv - v0) * 0.75, C.pink, { align: 'center' });
    F.hud.innerHTML = tex('\\int u\\,dv = uv\\Big| - \\int v\\,du') +
      `<div class="hud-grid"><span style="color:${C.pink}">∫u dv</span><b>${Iudv.toFixed(4)}</b><span style="color:${C.cyan}">∫v du</span><b>${Ivdu.toFixed(4)}</b><span style="color:${C.amber}">uv | (sum)</span><b>${(U * Vv - u0 * v0).toFixed(4)}</b></div>`;
  };
  g.setView(...curves[0].view);
};

/* ---------- areaBetween ---------- */
VIZ.areaBetween = host => {
  const F = frame(host, { height: 400 });
  const pairs = [
    { name: 'x  vs  x²', f: x => x, g: x => x * x, view: [-0.6, 1.6, -0.4, 1.4], ft: 'x', gt: 'x^2' },
    { name: '4 − x²  vs  x + 2', f: x => 4 - x * x, g: x => x + 2, view: [-3.2, 2.2, -1, 4.6], ft: '4-x^2', gt: 'x+2' },
    { name: 'sin x  vs  cos x', f: Math.sin, g: Math.cos, view: [0, 4.4, -1.4, 1.4], ft: '\\sin x', gt: '\\cos x', range: [0.5, 4.2] },
    { name: '√x  vs  x/2', f: Math.sqrt, g: x => x / 2, view: [-0.4, 4.6, -0.4, 2.5], ft: '\\sqrt{x}', gt: 'x/2' },
  ];
  let pi = 0, sx = 0.5;
  const g = new Plot2D(F.canvas);
  seg(F.controls, { label: 'Curves', options: pairs.map(p => p.name), onChange: i => { pi = i; g.setView(...pairs[i].view); } });
  g.onHover = x => { sx = x; g.draw(); };
  g.onDraw = g => {
    const p = pairs[pi];
    const [lo, hi] = p.range || [g.vx0, g.vx1];
    const xs = N.roots(x => p.f(x) - p.g(x), lo, hi);
    g.clear(); g.grid();
    let area = 0;
    if (xs.length >= 2) {
      const a = xs[0], b = xs[1];
      g.fillBetween(p.f, p.g, a, b, 'rgba(126,226,143,0.25)');
      area = Math.abs(N.integrate(x => p.f(x) - p.g(x), a, b));
      xs.slice(0, 2).forEach(x => { g.dot(x, p.f(x), C.white, 5); g.line(x, 0, x, p.f(x), 'rgba(255,255,255,0.3)', { dash: [3, 3] }); });
      if (sx > a && sx < b) {
        const dx = (b - a) / 40;
        g.rect(sx - dx / 2, Math.min(p.f(sx), p.g(sx)), dx, Math.abs(p.f(sx) - p.g(sx)), 'rgba(240,180,90,0.6)', C.amber);
      }
      F.hud.innerHTML = tex(`A=\\int_{${a.toFixed(2)}}^{${b.toFixed(2)}}\\big|${p.ft}-(${p.gt})\\big|\\,dx`) + `<div class="hud-grid"><span>area</span><b>${area.toFixed(4)}</b></div><div class="hud-sub">Hover inside to see a typical strip: height × dx</div>`;
    }
    g.fn(p.f, C.cyan); g.fn(p.g, C.pink);
  };
  g.setView(...pairs[0].view);
};

/* ---------- revolution3d ---------- */
VIZ.revolution3d = host => {
  const F = frame(host, { height: 460, badges: ['Drag to rotate · Ctrl+scroll to zoom'] });
  const shapes = [
    { name: '√x  (paraboloid)', f: Math.sqrt, a: 0, b: 4, tex: 'V=\\pi\\int_0^4 (\\sqrt{x})^2dx=8\\pi' },
    { name: 'sin x + 0.4', f: x => Math.sin(x) + 0.4, a: 0, b: Math.PI, tex: 'V=\\pi\\int_0^{\\pi}(\\sin x+0.4)^2dx' },
    { name: 'Washer: √x and x/2', f: Math.sqrt, g: x => x / 2, a: 0, b: 4, tex: 'V=\\pi\\int_0^4\\big(x-\\tfrac{x^2}{4}\\big)dx' },
    { name: '1/x  (Gabriel\'s horn)', f: x => 1 / x, a: 1, b: 6, tex: 'V=\\pi\\int_1^{\\infty}\\tfrac{1}{x^2}dx=\\pi' },
  ];
  let si = 0;
  const g = new Plot3D(F.canvas, { range: 3.2, pitch: 0.35, yaw: -0.9, autoRotate: false, center: [2, 0, 0] });
  seg(F.controls, { label: 'Region', options: shapes.map(s => s.name), onChange: i => { si = i; const s = shapes[i]; g.center = [(s.a + s.b) / 2, 0, 0]; g.invalidate(); } });
  const r = row(F.controls);
  const sweep = slider(r, { label: 'revolve angle', min: 0, max: 360, value: 220, step: 1, fmt: v => v + '°', onInput: () => g.invalidate() });
  const disks = slider(r, { label: 'disks shown', min: 0, max: 20, value: 6, step: 1, fmt: v => v, onInput: () => g.invalidate() });
  const pl = player(F.canvas, dt => { let v = sweep.value + dt * 120; if (v >= 360) { sweep.set(360); return false; } sweep.set(v); });
  button(r, '▶ Revolve', () => { sweep.set(0); pl.start(); }, 'primary');
  const auto = toggle(r, { label: 'Auto-rotate view', value: false, onChange: v => { g.autoRotate = v; } });
  g.onDraw = g => {
    const s = shapes[si], th = sweep.value * Math.PI / 180;
    g.begin();
    g.seg([s.a - 0.6, 0, 0], [s.b + 0.6, 0, 0], 'rgba(255,122,156,0.8)', 1.5);
    g.label([s.b + 0.8, 0, 0], 'x', '#ff7a9c');
    if (th > 0.01) {
      g.psurface((u, v) => { const R = s.f(u); return [u, R * Math.sin(v), R * Math.cos(v)]; }, s.a + 1e-3, s.b, 0, th, 36, Math.max(4, Math.round(th / 0.15)), {
        colorFn: (i) => cmap(0.25 + 0.6 * i), alpha: 0.78,
      });
      if (s.g) g.psurface((u, v) => { const R = s.g(u); return [u, R * Math.sin(v), R * Math.cos(v)]; }, s.a, s.b, 0, th, 30, Math.max(4, Math.round(th / 0.15)), { color: [122, 162, 255], alpha: 0.6 });
    }
    // profile curve(s) in the xz-plane
    const prof = fn => { const pts = []; for (let i = 0; i <= 80; i++) { const x = s.a + 1e-3 + (s.b - s.a - 1e-3) * i / 80; pts.push([x, 0, fn(x)]); } return pts; };
    g.polyline(prof(s.f), '#4fe3b8', 3.5, { glow: true, bias: 5 });
    if (s.g) g.polyline(prof(s.g), '#7aa2ff', 3, { glow: true, bias: 5 });
    // disks
    const nd = disks.value;
    for (let k = 0; k < nd; k++) {
      const x = s.a + (s.b - s.a) * (k + 0.5) / nd, R = s.f(x), Ri = s.g ? s.g(x) : 0, M = 28;
      const ring = []; for (let j = 0; j <= M; j++) { const a = 2 * Math.PI * j / M; ring.push([x, R * Math.sin(a), R * Math.cos(a)]); }
      g.poly(ring, 'rgba(240,180,90,0.35)', 'rgba(240,180,90,0.95)', { bias: 0.3, width: 1.5 });
      if (s.g) { const inner = []; for (let j = 0; j <= M; j++) { const a = 2 * Math.PI * j / M; inner.push([x, Ri * Math.sin(a), Ri * Math.cos(a)]); } g.poly(inner, 'rgba(10,15,31,0.85)', 'rgba(122,162,255,0.9)', { bias: 0.35 }); }
    }
    g.end();
    const V = Math.PI * N.integrate(x => s.f(x) ** 2 - (s.g ? s.g(x) ** 2 : 0), s.a + (si === 3 ? 0 : 0), s.b, 800);
    F.hud.innerHTML = tex(s.tex) + `<div class="hud-grid"><span>volume shown</span><b>${V.toFixed(4)}</b></div>`;
  };
  g.invalidate();
};

/* ---------- improper ---------- */
VIZ.improper = host => {
  const F = frame(host, { height: 380 });
  const g = new Plot2D(F.canvas, { xmin: -0.5, xmax: 12, ymin: -0.2, ymax: 1.5 });
  const r = row(F.controls);
  const p = slider(r, { label: 'p  in 1/xᵖ', min: 0.3, max: 3, value: 2, step: 0.05, onInput: () => g.draw() });
  const b = slider(r, { label: 'upper limit b', min: 0, max: 4, value: 1, step: 0.01, map: v => Math.pow(10, v), unmap: v => Math.log10(v), fmt: v => v < 100 ? v.toFixed(2) : Math.round(v).toLocaleString(), onInput: () => g.draw() });
  const pl = player(F.canvas, dt => { const v = Math.log10(b.value) + dt * 0.7; b.set(Math.pow(10, Math.min(4, v))); if (v >= 4) return false; });
  button(r, '▶ b → ∞', () => { b.set(1.5); pl.start(); }, 'primary');
  g.onDraw = g => {
    const P = p.value, B = b.value, f = x => Math.pow(x, -P);
    g.clear(); g.grid();
    g.fillBetween(f, null, 1, Math.min(B, g.vx1), P > 1 ? 'rgba(126,226,143,0.3)' : 'rgba(122,162,255,0.3)');
    g.fn(f, C.cyan, { from: 0.05 });
    g.line(1, 0, 1, 1, 'rgba(255,255,255,0.4)', { dash: [3, 3] });
    if (B < g.vx1) g.line(B, 0, B, f(B), C.amber, { width: 2 });
    const area = Math.abs(P - 1) < 1e-9 ? Math.log(B) : (Math.pow(B, 1 - P) - 1) / (1 - P);
    const lim = P > 1 ? 1 / (P - 1) : Infinity;
    F.hud.innerHTML = tex(`\\int_1^{b}\\frac{dx}{x^{${P.toFixed(2)}}}`) +
      `<div class="hud-grid"><span>area so far</span><b>${area.toFixed(4)}</b><span>limit as b→∞</span><b class="${P > 1 ? 'good' : 'bad'}">${P > 1 ? lim.toFixed(4) + ' (converges)' : '∞ (diverges)'}</b></div>`;
  };
  g.draw();
};

/* ---------- lhopital ---------- */
VIZ.lhopital = host => {
  const F = frame(host, { height: 400 });
  const pairs = [
    { name: 'sin x / x', f: Math.sin, g: x => x, a: 0, t: '\\lim_{x\\to0}\\frac{\\sin x}{x}' },
    { name: '(eˣ − 1) / 2x', f: x => Math.exp(x) - 1, g: x => 2 * x, a: 0, t: '\\lim_{x\\to0}\\frac{e^x-1}{2x}' },
    { name: 'ln x / (x − 1)', f: Math.log, g: x => x - 1, a: 1, t: '\\lim_{x\\to1}\\frac{\\ln x}{x-1}' },
    { name: '(1 − cos x) / sin x', f: x => 1 - Math.cos(x), g: Math.sin, a: 0, t: '\\lim_{x\\to0}\\frac{1-\\cos x}{\\sin x}' },
  ];
  let pi = 0;
  const g = new Plot2D(F.canvas);
  seg(F.controls, { label: 'Limit', options: pairs.map(p => p.name), onChange: i => { pi = i; setV(); } });
  const r = row(F.controls);
  const z = slider(r, { label: 'zoom', min: 0, max: 3, value: 0, step: 0.01, fmt: v => '×' + Math.pow(10, v).toFixed(v < 1 ? 1 : 0), onInput: () => setV() });
  const pl = player(F.canvas, dt => { const v = z.value + dt * 0.6; z.set(Math.min(3, v)); if (v >= 3) return false; });
  button(r, '▶ Zoom in', () => { z.set(0); pl.start(); }, 'primary');
  function setV() { const p = pairs[pi], w = 3 / Math.pow(10, z.value); g.setView(p.a - w, p.a + w, -w * 1.2, w * 1.2); }
  g.onDraw = g => {
    const p = pairs[pi], w = (g.vx1 - g.vx0) / 2, x = p.a + w * 0.5;
    g.clear(); g.grid({ labels: false });
    g.fn(p.f, C.cyan); g.fn(p.g, C.pink);
    g.dot(x, p.f(x), C.cyan, 5); g.dot(x, p.g(x), C.pink, 5);
    g.line(x, p.f(x), x, p.g(x), 'rgba(255,255,255,0.3)', { dash: [3, 3] });
    const fp = N.d(p.f, p.a, 1e-6), gp = N.d(p.g, p.a, 1e-6);
    F.hud.innerHTML = tex(p.t) + `<div class="hud-grid"><span>f(x)/g(x) at x=a+${(w * 0.5).toExponential(1)}</span><b>${(p.f(x) / p.g(x)).toFixed(6)}</b><span>f′(a)/g′(a)</span><b class="good">${(fp / gp).toFixed(6)}</b></div><div class="hud-sub">Zoomed in, both curves look like their tangent lines — so their ratio becomes the ratio of slopes.</div>`;
  };
  setV();
};

/* ---------- geometricSquare ---------- */
VIZ.geometricSquare = host => {
  const F = frame(host, { height: 420 });
  const g = new Plot2D(F.canvas, { xmin: -0.1, xmax: 1.1, ymin: -0.1, ymax: 1.1, equal: true });
  const r = row(F.controls);
  const n = slider(r, { label: 'terms', min: 0, max: 14, value: 0, step: 0.01, fmt: v => Math.floor(v), onInput: () => g.draw() });
  const pl = player(F.canvas, dt => { const v = n.value + dt * 1.4; n.set(Math.min(14, v)); if (v >= 14) return false; });
  button(r, '▶ Fill the square', () => { n.set(0); pl.start(); }, 'primary');
  g.onDraw = g => {
    g.clear();
    g.rect(0, 0, 1, 1, 'rgba(255,255,255,0.03)', 'rgba(255,255,255,0.5)');
    let x = 0, y = 0, w = 1, h = 1, S = 0;
    const k = n.value;
    for (let i = 0; i < Math.ceil(k); i++) {
      const frac = Math.min(1, k - i);
      const col = cmap(0.2 + 0.75 * i / 14);
      const fill = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${0.75 * frac})`;
      if (i % 2 === 0) { g.rect(x, y, w / 2, h, fill, 'rgba(10,15,31,0.9)'); if (i < 6) g.text('1/' + Math.pow(2, i + 1), x + w / 4, y + h / 2, '#0a0f1f', { align: 'center', font: `700 ${18 - i * 2}px Space Grotesk` }); x += w / 2; w /= 2; }
      else { g.rect(x, y + h / 2, w, h / 2, fill, 'rgba(10,15,31,0.9)'); if (i < 6) g.text('1/' + Math.pow(2, i + 1), x + w / 2, y + h * 0.75, '#0a0f1f', { align: 'center', base: 'middle', font: `700 ${18 - i * 2}px Space Grotesk` }); h /= 2; }
      if (frac >= 1) S += Math.pow(0.5, i + 1);
    }
    const m = Math.floor(k);
    F.hud.innerHTML = tex(`S_{${m}}=\\sum_{n=1}^{${m}}\\frac{1}{2^n}=1-\\frac{1}{2^{${m}}}`) + `<div class="hud-grid"><span>partial sum</span><b>${S.toFixed(6)}</b><span>gap left</span><b>${(1 - S).toExponential(2)}</b></div>`;
  };
  g.draw();
};

/* ---------- partialSums ---------- */
VIZ.partialSums = host => {
  const F = frame(host, { height: 400 });
  const series = [
    { name: 'Σ (1/2)ⁿ', a: n => Math.pow(0.5, n), L: 1, t: '\\sum_{n=1}^\\infty \\left(\\tfrac12\\right)^n=1' },
    { name: 'Σ 1/n', a: n => 1 / n, L: Infinity, t: '\\sum_{n=1}^\\infty \\tfrac1n \\text{ diverges}' },
    { name: 'Σ 1/n²', a: n => 1 / (n * n), L: Math.PI * Math.PI / 6, t: '\\sum_{n=1}^\\infty \\tfrac1{n^2}=\\tfrac{\\pi^2}{6}' },
    { name: 'Σ (−1)ⁿ⁺¹/n', a: n => (n % 2 ? 1 : -1) / n, L: Math.LN2, t: '\\sum_{n=1}^\\infty \\tfrac{(-1)^{n+1}}{n}=\\ln 2' },
    { name: 'Σ 1/n!', a: n => { let f = 1; for (let k = 2; k <= n; k++) f *= k; return 1 / f; }, L: Math.E - 1, t: '\\sum_{n=1}^\\infty \\tfrac1{n!}=e-1' },
    { name: 'Σ 1/√n', a: n => 1 / Math.sqrt(n), L: Infinity, t: '\\sum \\tfrac{1}{\\sqrt n}\\ (p=\\tfrac12) \\text{ diverges}' },
  ];
  let si = 0;
  const g = new Plot2D(F.canvas);
  seg(F.controls, { label: 'Series', options: series.map(s => s.name), onChange: i => { si = i; g.draw(); } });
  const r = row(F.controls);
  const Nn = slider(r, { label: 'number of terms N', min: 1, max: 200, value: 20, step: 1, fmt: v => v, onInput: () => g.draw() });
  const pl = player(F.canvas, dt => { const v = Math.min(200, Nn.value + Math.max(1, Math.round(dt * 60))); Nn.set(v); if (v >= 200) return false; });
  button(r, '▶ Add terms', () => { Nn.set(1); pl.start(); }, 'primary');
  g.onDraw = g => {
    const s = series[si], M = Nn.value;
    const sums = []; let S = 0;
    for (let n = 1; n <= M; n++) { S += s.a(n); sums.push(S); }
    const top = Math.max(1.2, ...sums.map(Math.abs), isFinite(s.L) ? s.L * 1.15 : 0);
    g.setView.call({ ...g }, 0, 0, 0, 0); // no-op guard
    g.vx0 = -M * 0.04; g.vx1 = M + 1 + M * 0.04; g.vy0 = Math.min(-0.15 * top, ...sums) - 0.1; g.vy1 = top * 1.1;
    g.clear(); g.grid({ labels: true });
    const bw = Math.max(0.2, 0.7);
    for (let n = 1; n <= M; n++) { const a = s.a(n); g.rect(n - bw / 2, Math.min(0, a), bw, Math.abs(a), 'rgba(240,180,90,0.55)'); }
    if (isFinite(s.L)) { g.line(g.vx0, s.L, g.vx1, s.L, C.lime, { dash: [6, 5] }); g.text('limit ' + s.L.toFixed(4), g.vx1, s.L, C.lime, { align: 'right', dy: -6, dx: -8 }); }
    const c = g.ctx; c.save(); c.strokeStyle = C.cyan; c.lineWidth = 2.4; c.shadowColor = C.cyan; c.shadowBlur = 10; c.beginPath();
    sums.forEach((v, i) => i ? c.lineTo(g.X(i + 1), g.Y(v)) : c.moveTo(g.X(1), g.Y(v))); c.stroke(); c.restore();
    if (M <= 60) sums.forEach((v, i) => g.dot(i + 1, v, C.cyan, 3, { glow: 6 }));
    F.hud.innerHTML = tex(s.t) + `<div class="legend"><i style="background:${C.amber}"></i>terms aₙ <i style="background:${C.cyan}"></i>partial sums Sₙ</div><div class="hud-grid"><span>S<sub>${M}</sub></span><b>${S.toFixed(6)}</b></div>`;
  };
  g.draw();
};

/* ---------- testChooser ---------- */
VIZ.testChooser = host => {
  const root = mk('div', 'viz chooser'); host.appendChild(root);
  const Q = {
    start: { q: 'Does the term aₙ fail to go to 0 as n → ∞?', ex: 'e.g. Σ n/(n+1): terms → 1', yes: 'nth', no: 'geo' },
    geo: { q: 'Is it geometric — Σ a·rⁿ (each term is the previous times a constant r)?', ex: 'e.g. Σ 3/4ⁿ', yes: 'geoR', no: 'p' },
    p: { q: 'Is it a p-series Σ 1/nᵖ?', ex: 'e.g. Σ 1/n³, Σ 1/√n', yes: 'pR', no: 'alt' },
    alt: { q: 'Do the signs alternate, like (−1)ⁿ bₙ?', ex: 'e.g. Σ (−1)ⁿ/ln n', yes: 'altR', no: 'fact' },
    fact: { q: 'Are there factorials (n!) or exponentials like 2ⁿ, nⁿ?', ex: 'e.g. Σ n³/3ⁿ, Σ n!/nⁿ', yes: 'ratio', no: 'tele' },
    tele: { q: 'Does it telescope — do partial sums cancel in pairs?', ex: 'e.g. Σ (1/n − 1/(n+1))', yes: 'teleR', no: 'comp' },
    comp: { q: 'Does it look like a series you know (a rational/algebraic function of n)?', ex: 'e.g. Σ 1/(n² + 5n), Σ √n/(n²+1)', yes: 'compR', no: 'integ' },
    integ: { q: 'Is aₙ = f(n) with f positive, decreasing and easy to integrate?', ex: 'e.g. Σ 1/(n ln n)', yes: 'integR', no: 'root' },
  };
  const A = {
    nth: ['Divergence (nth-term) test', 'If lim aₙ ≠ 0, the series <b>diverges</b>. Done! (Note: lim aₙ = 0 alone proves nothing.)', 'bad'],
    geoR: ['Geometric series', 'Converges to a/(1 − r) exactly when |r| < 1; diverges when |r| ≥ 1.', 'good'],
    pR: ['p-series test', 'Σ 1/nᵖ converges if p > 1 and diverges if p ≤ 1.', 'good'],
    altR: ['Alternating series test', 'If bₙ decreases and bₙ → 0, it converges. Also check Σ|aₙ| to decide absolute vs. conditional convergence.', 'good'],
    ratio: ['Ratio test (or Root test for nth powers)', 'L = lim |aₙ₊₁/aₙ|. L < 1 converges absolutely, L > 1 diverges, L = 1 inconclusive. Use the root test lim ⁿ√|aₙ| when everything is raised to the n.', 'good'],
    teleR: ['Telescoping series', 'Write out Sₙ, cancel the middle, and take lim Sₙ directly.', 'good'],
    compR: ['Comparison / Limit comparison test', 'Keep the dominant powers to get a simpler bₙ. If lim aₙ/bₙ = c > 0, both series behave the same way.', 'good'],
    integR: ['Integral test', 'Σ f(n) and ∫₁^∞ f(x) dx either both converge or both diverge.', 'good'],
    root: ['Try the Root test or a clever comparison', 'When nothing else fits, bound the terms or try lim ⁿ√|aₙ|.', ''],
  };
  let path = [];
  function render(id) {
    const crumbs = path.map(p => `<span class="crumb">${Q[p.id].q.split('—')[0].split('(')[0].trim()} <b>${p.ans}</b></span>`).join('');
    if (A[id]) {
      const [t, d, cls] = A[id];
      root.innerHTML = `<div class="ch-crumbs">${crumbs}</div><div class="ch-card result ${cls}"><div class="ch-kicker">Use this test</div><h4>${t}</h4><p>${d}</p></div><div class="ch-actions"><button class="ctl-btn primary">↺ Start over</button></div>`;
      root.querySelector('button').onclick = () => { path = []; render('start'); };
      return;
    }
    const q = Q[id];
    root.innerHTML = `<div class="ch-crumbs">${crumbs || '<span class="crumb muted">Series Strategy Flowchart</span>'}</div><div class="ch-card"><div class="ch-kicker">Question ${path.length + 1}</div><h4>${q.q}</h4><p class="muted">${q.ex}</p><div class="ch-actions"><button class="ctl-btn primary" data-a="yes">Yes</button><button class="ctl-btn" data-a="no">No</button>${path.length ? '<button class="ctl-btn ghost" data-a="back">← Back</button>' : ''}</div></div>`;
    root.querySelectorAll('button').forEach(b => b.onclick = () => {
      const a = b.dataset.a;
      if (a === 'back') { const p = path.pop(); render(p.id); return; }
      path.push({ id, ans: a === 'yes' ? 'Yes' : 'No' });
      render(q[a]);
    });
  }
  render('start');
};

/* ---------- taylor ---------- */
VIZ.taylor = host => {
  const F = frame(host, { height: 420 });
  const fact = n => { let f = 1; for (let k = 2; k <= n; k++) f *= k; return f; };
  const fns = [
    { name: 'sin x', f: Math.sin, d: (k, c) => [Math.sin, Math.cos, x => -Math.sin(x), x => -Math.cos(x)][k % 4](c), R: () => Infinity },
    { name: 'cos x', f: Math.cos, d: (k, c) => [Math.cos, x => -Math.sin(x), x => -Math.cos(x), Math.sin][k % 4](c), R: () => Infinity },
    { name: 'eˣ', f: Math.exp, d: (k, c) => Math.exp(c), R: () => Infinity },
    { name: 'ln(1+x)', f: x => Math.log(1 + x), d: (k, c) => k === 0 ? Math.log(1 + c) : Math.pow(-1, k + 1) * fact(k - 1) / Math.pow(1 + c, k), R: c => Math.abs(1 + c), dom: x => x > -1 },
    { name: '1/(1−x)', f: x => 1 / (1 - x), d: (k, c) => fact(k) / Math.pow(1 - c, k + 1), R: c => Math.abs(1 - c), dom: x => x < 1 },
  ];
  let fi = 0, c = 0;
  const g = new Plot2D(F.canvas, { xmin: -8, xmax: 8, ymin: -3, ymax: 3 });
  seg(F.controls, { label: 'Function', options: fns.map(f => f.name), onChange: i => { fi = i; c = 0; g.draw(); } });
  const r = row(F.controls);
  const deg = slider(r, { label: 'degree n', min: 0, max: 30, value: 3, step: 1, fmt: v => v, onInput: () => g.draw() });
  const pl = player(F.canvas, dt => { acc += dt; if (acc > 0.35) { acc = 0; if (deg.value >= 30) return false; deg.set(deg.value + 1); } });
  let acc = 0;
  button(r, '▶ Add terms', () => { deg.set(0); pl.start(); }, 'primary');
  g.draggable({ get: () => [c, fns[fi].f(c)], set: x => { const fn = fns[fi]; let v = Math.max(-6, Math.min(6, x)); if (fn.dom && !fn.dom(v)) v = fi === 3 ? -0.9 : 0.9; c = v; } });
  g.onDraw = g => {
    const fn = fns[fi], n = deg.value;
    const co = []; for (let k = 0; k <= n; k++) co.push(fn.d(k, c) / fact(k));
    const P = x => { let s = 0, p = 1; for (let k = 0; k <= n; k++) { s += co[k] * p; p *= (x - c); } return s; };
    g.clear();
    const R = fn.R(c);
    if (isFinite(R)) { g.rect(c - R, g.vy0, 2 * R, g.vy1 - g.vy0, 'rgba(126,226,143,0.07)'); g.line(c - R, g.vy0, c - R, g.vy1, 'rgba(126,226,143,0.5)', { dash: [4, 4] }); g.line(c + R, g.vy0, c + R, g.vy1, 'rgba(126,226,143,0.5)', { dash: [4, 4] }); }
    g.grid();
    g.fn(x => (fn.dom && !fn.dom(x)) ? NaN : fn.f(x), C.cyan, { width: 3 });
    g.fn(P, C.pink, { width: 2.4 });
    g.dot(c, fn.f(c), C.amber, 7);
    const terms = co.slice(0, 6).map((a, k) => {
      if (Math.abs(a) < 1e-12) return null;
      const num = Math.abs(a) === 1 && k > 0 ? '' : (+Math.abs(a).toPrecision(3)).toString();
      const xp = k === 0 ? '' : (c === 0 ? 'x' : `(x${c > 0 ? '-' : '+'}${Math.abs(c).toFixed(2)})`) + (k > 1 ? `^{${k}}` : '');
      return { s: a < 0 ? '-' : '+', t: (num || (k === 0 ? '1' : '')) + xp };
    }).filter(Boolean);
    let s = terms.map((t, i) => (i === 0 ? (t.s === '-' ? '-' : '') : t.s) + t.t).join('');
    if (co.length > 6) s += '+\\cdots';
    F.hud.innerHTML = tex(`P_{${n}}(x)=${s || '0'}`) + `<div class="hud-grid"><span>center c</span><b>${c.toFixed(2)} (drag)</b><span>radius of conv.</span><b>${isFinite(R) ? R.toFixed(2) : '∞'}</b></div>`;
  };
  g.draw();
};

/* ---------- cycloid ---------- */
VIZ.cycloid = host => {
  const F = frame(host, { height: 340 });
  let t = 0;
  const g = new Plot2D(F.canvas, { xmin: -1, xmax: 20, ymin: -1.2, ymax: 3.6, equal: true });
  const r = row(F.controls);
  const k = slider(r, { label: 'pen distance from center', min: 0, max: 1.8, value: 1, step: 0.01, fmt: v => v.toFixed(2) + ' r', onInput: () => g.draw() });
  const pl = player(F.canvas, dt => { t += dt * 1.6; if (t > 6 * Math.PI) t = 0; g.draw(); });
  const pb = button(r, '⏸ Pause', () => { pb.textContent = pl.toggle() ? '⏸ Pause' : '▶ Roll'; }, 'primary');
  toggle(r, { label: 'Velocity vector', value: true, onChange: v => { vel = v; g.draw(); } });
  let vel = true;
  pl.start();
  g.onDraw = g => {
    const K = k.value, x = s => s - K * Math.sin(s), y = s => 1 - K * Math.cos(s);
    g.clear(); g.grid({ labels: false });
    g.line(-1, 0, 20, 0, 'rgba(200,210,255,0.5)', { width: 2 });
    g.param(x, y, 0, 6 * Math.PI, 'rgba(79,227,184,0.18)', { glow: false });
    g.param(x, y, 0, t, C.cyan, { width: 2.8 });
    const c = g.ctx; c.save(); c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(g.X(t), g.Y(1), g.X(1) - g.X(0), 0, Math.PI * 2); c.stroke(); c.restore();
    g.line(t, 1, x(t), y(t), C.amber, { width: 1.8 });
    g.dot(t, 1, C.white, 3);
    if (vel) { const vx = 1 - K * Math.cos(t), vy = K * Math.sin(t); g.arrow(x(t), y(t), x(t) + vx * 0.9, y(t) + vy * 0.9, C.lime, { glow: true }); }
    g.dot(x(t), y(t), C.pink, 6);
    F.hud.innerHTML = tex(`x=t-${K.toFixed(2)}\\sin t,\\quad y=1-${K.toFixed(2)}\\cos t`) + `<div class="hud-sub">${K === 1 ? 'Cycloid: the pen is on the rim — it stops dead at every cusp!' : K < 1 ? 'Curtate cycloid (pen inside the wheel)' : 'Prolate cycloid (pen outside — it loops!)'}</div>`;
  };
  g.draw();
};

/* ---------- polar ---------- */
VIZ.polar = host => {
  const F = frame(host, { height: 440 });
  const curves = [
    { name: 'Rose', r: (t, k) => 2.6 * Math.cos(k * t), max: k => (Number.isInteger(k) ? (k % 2 ? Math.PI : 2 * Math.PI) : 4 * Math.PI), tex: k => `r=\\cos(${k}\\theta)`, k: true },
    { name: 'Cardioid', r: t => 1.4 * (1 + Math.cos(t)), max: () => 2 * Math.PI, tex: () => 'r=1+\\cos\\theta' },
    { name: 'Limaçon', r: t => 1 + 1.8 * Math.cos(t), max: () => 2 * Math.PI, tex: () => 'r=1+2\\cos\\theta' },
    { name: 'Spiral', r: t => t / 5, max: () => 6 * Math.PI, tex: () => 'r=\\theta' },
    { name: 'Lemniscate', r: t => { const v = 7 * Math.cos(2 * t); return v >= 0 ? Math.sqrt(v) : NaN; }, max: () => 2 * Math.PI, tex: () => 'r^2=\\cos 2\\theta' },
  ];
  let ci = 0, th = 0;
  const g = new Plot2D(F.canvas, { xmin: -4, xmax: 4, ymin: -4, ymax: 4, equal: true });
  seg(F.controls, { label: 'Curve', options: curves.map(c => c.name), onChange: i => { ci = i; th = 0; kk.el.style.display = curves[i].k ? '' : 'none'; } });
  const r = row(F.controls);
  const kk = slider(r, { label: 'k (petals)', min: 1, max: 8, value: 3, step: 0.5, fmt: v => v, onInput: () => { th = 0; } });
  const pl = player(F.canvas, dt => { const c = curves[ci]; th += dt * 1.3; if (th > c.max(kk.value) + 1.2) th = 0; g.draw(); });
  const pb = button(r, '⏸ Pause', () => { pb.textContent = pl.toggle() ? '⏸ Pause' : '▶ Trace'; }, 'primary');
  const fan = toggle(r, { label: 'Shade swept area', value: true, onChange: () => g.draw() });
  pl.start();
  g.onDraw = g => {
    const c = curves[ci], k = kk.value, T = Math.min(th, c.max(k));
    const R = t => c.r(t, k);
    g.clear();
    const ctx = g.ctx; ctx.save(); ctx.strokeStyle = 'rgba(140,160,255,0.12)'; ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) { ctx.beginPath(); ctx.arc(g.X(0), g.Y(0), (g.X(i) - g.X(0)), 0, 2 * Math.PI); ctx.stroke(); }
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.beginPath(); ctx.moveTo(g.X(0), g.Y(0)); ctx.lineTo(g.X(5 * Math.cos(a)), g.Y(5 * Math.sin(a))); ctx.stroke(); }
    ctx.restore();
    if (fan.value) {
      const pts = [[0, 0]];
      for (let i = 0; i <= 300; i++) { const t = T * i / 300, rr = R(t); if (isFinite(rr)) pts.push([rr * Math.cos(t), rr * Math.sin(t)]); else pts.push([0, 0]); }
      g.poly(pts, 'rgba(169,155,255,0.18)');
    }
    g.param(t => R(t) * Math.cos(t), t => R(t) * Math.sin(t), 0, c.max(k), 'rgba(79,227,184,0.15)', { glow: false, samples: 1000 });
    g.param(t => R(t) * Math.cos(t), t => R(t) * Math.sin(t), 0, T, C.cyan, { samples: 1000, width: 2.8 });
    const rr = R(T);
    g.line(0, 0, 5 * Math.cos(T), 5 * Math.sin(T), 'rgba(240,180,90,0.35)', { dash: [4, 4] });
    if (isFinite(rr)) { g.line(0, 0, rr * Math.cos(T), rr * Math.sin(T), C.amber, { width: 2.2 }); g.dot(rr * Math.cos(T), rr * Math.sin(T), C.pink, 6); }
    const area = 0.5 * N.integrate(t => { const v = R(t); return isFinite(v) ? v * v : 0; }, 0, T, 400);
    F.hud.innerHTML = tex(c.tex(k)) + `<div class="hud-grid"><span>θ</span><b>${(T / Math.PI).toFixed(2)}π</b><span>r</span><b>${N.fmt(rr, 2)}</b><span>½∫r²dθ</span><b>${area.toFixed(3)}</b></div>${rr < 0 ? '<div class="hud-sub">r &lt; 0: the point is plotted on the opposite side!</div>' : ''}`;
  };
  g.draw();
};
