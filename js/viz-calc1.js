/* Calc I visualizations */
import { PC, Plot2D } from './plot2d.js';
import { Plot3D } from './plot3d.js';
import { VIZ, VU } from './viz-ui.js';

const { mk, tex, frame, slider, seg, toggle, button, row, player, N } = VU;
const C = PC;

/* ---------- transform ---------- */
VIZ.transform = host => {
  const F = frame(host, { height: 400 });
  const bases = [
    ['x²', x => x * x, 'x^2'], ['sin x', Math.sin, '\\sin x'], ['|x|', Math.abs, '|x|'],
    ['√x', Math.sqrt, '\\sqrt{x}'], ['eˣ', Math.exp, 'e^{x}'], ['1/x', x => 1 / x, '\\tfrac{1}{x}'],
  ];
  let bi = 0;
  const g = new Plot2D(F.canvas, { xmin: -8, xmax: 8, ymin: -6, ymax: 6, equal: true });
  const ctl = row(F.controls);
  seg(F.controls, { label: 'Base function', options: bases.map(b => b[0]), onChange: i => { bi = i; g.draw(); } });
  const a = slider(ctl, { label: 'a · vertical stretch', min: -3, max: 3, value: 1, step: 0.05, onInput: () => g.draw() });
  const b = slider(ctl, { label: 'b · horizontal squeeze', min: -3, max: 3, value: 1, step: 0.05, onInput: () => g.draw() });
  const ctl2 = row(F.controls);
  const h = slider(ctl2, { label: 'h · shift right', min: -5, max: 5, value: 0, step: 0.1, onInput: () => g.draw() });
  const k = slider(ctl2, { label: 'k · shift up', min: -4, max: 4, value: 0, step: 0.1, onInput: () => g.draw() });
  button(F.controls, '↺ Reset', () => { a.set(1); b.set(1); h.set(0); k.set(0); });
  g.onDraw = g => {
    const f = bases[bi][1];
    const T = x => a.value * f(b.value * (x - h.value)) + k.value;
    g.clear(); g.grid();
    g.fn(f, 'rgba(160,170,230,0.45)', { dash: [5, 5], width: 1.6, glow: false });
    g.fn(T, C.cyan, { width: 3 });
    g.dot(h.value, k.value, C.amber, 5);
    g.label('(h, k)', g.X(h.value) + 10, g.Y(k.value) - 8, C.amber, { bg: false, font: '600 12px Inter' });
    const s = v => (Math.round(v * 100) / 100);
    F.hud.innerHTML = tex(`y = ${s(a.value)}\\,f\\big(${s(b.value)}(x ${h.value >= 0 ? '-' : '+'} ${Math.abs(s(h.value))})\\big) ${k.value >= 0 ? '+' : '-'} ${Math.abs(s(k.value))}`) +
      `<div class="hud-sub">f(x) = ${tex(bases[bi][2])}</div>`;
  };
  g.draw();
};

/* ---------- limitExplorer ---------- */
VIZ.limitExplorer = host => {
  const F = frame(host, { height: 400 });
  const fns = [
    { name: 'Hole', f: x => (x * x - 1) / (x - 1), a: 1, L: 2, tex: 'f(x)=\\frac{x^2-1}{x-1}', view: [-2, 4, -1, 5], hole: true },
    { name: 'sin x / x', f: x => Math.sin(x) / x, a: 0, L: 1, tex: 'f(x)=\\frac{\\sin x}{x}', view: [-9, 9, -0.6, 1.5], hole: true },
    { name: 'Jump', f: x => x < 1 ? x + 1 : x - 1, a: 1, L: null, tex: 'f(x)=\\begin{cases}x+1&x<1\\\\x-1&x\\ge1\\end{cases}', view: [-2, 4, -2, 4], jump: true },
    { name: 'Asymptote', f: x => 1 / ((x - 1) * (x - 1)), a: 1, L: Infinity, tex: 'f(x)=\\frac{1}{(x-1)^2}', view: [-2, 4, -1, 10] },
    { name: 'sin(1/x)', f: x => Math.sin(1 / x), a: 0, L: null, tex: 'f(x)=\\sin(1/x)', view: [-1, 1, -1.6, 1.6], osc: true },
  ];
  let cur = 0, eps = 0.3;
  const g = new Plot2D(F.canvas, { xmin: -2, xmax: 4, ymin: -1, ymax: 5 });
  seg(F.controls, { label: 'Function', options: fns.map(f => f.name), onChange: i => { cur = i; setView(); } });
  const r1 = row(F.controls);
  const d = slider(r1, { label: 'distance from a', min: -3, max: 0.3, value: 0, step: 0.01, map: v => Math.pow(10, v), unmap: v => Math.log10(v), fmt: v => v < 0.01 ? v.toExponential(1) : v.toFixed(3), onInput: () => { if (zoom.value) setView(); else g.draw(); } });
  const es = slider(r1, { label: 'ε (epsilon)', min: 0.05, max: 1, value: 0.3, step: 0.01, onInput: v => { eps = v; g.draw(); } });
  const r2 = row(F.controls);
  const band = toggle(r2, { label: 'ε–δ bands', value: false, onChange: () => g.draw() });
  const zoom = toggle(r2, { label: 'Zoom with distance', value: false, onChange: () => setView() });
  const pl = player(F.canvas, dt => { const v = Math.log10(d.value) - dt * 0.6; d.set(Math.pow(10, Math.max(-3, v))); if (v <= -3) return false; });
  button(r2, '▶ Approach a', () => { d.set(1.5); pl.start(); }, 'primary');
  const table = mk('div', 'viz-table'); F.root.appendChild(table);

  function setView() {
    const fn = fns[cur];
    if (zoom.value && fn.L !== Infinity) {
      const w = Math.max(d.value * 3, 0.003), L = isFinite(fn.L) && fn.L !== null ? fn.L : fn.f(fn.a + d.value);
      const hh = fn.osc ? 1.6 : Math.max(w * 1.5, Math.abs(fn.f(fn.a + w) - fn.f(fn.a - w)) * 1.2, 0.01);
      g.setView(fn.a - w, fn.a + w, (fn.jump ? 1 : L) - hh * (fn.jump ? 2 : 1), (fn.jump ? 1 : L) + hh * (fn.jump ? 2 : 1));
    } else g.setView(...fn.view);
    renderTable();
  }
  function renderTable() {
    const fn = fns[cur];
    const hs = [0.1, 0.01, 0.001, 0.0001];
    const cell = v => isFinite(v) ? (Math.abs(v) > 1e5 ? v.toExponential(2) : v.toFixed(5)) : '—';
    table.innerHTML = `<table><tr><th>x → a⁻</th>${hs.map(h => `<td>${(fn.a - h).toFixed(4)}</td>`).join('')}<th class="mid">a = ${fn.a}</th>${hs.slice().reverse().map(h => `<td>${(fn.a + h).toFixed(4)}</td>`).join('')}<th>x → a⁺</th></tr>
        <tr><th>f(x)</th>${hs.map(h => `<td>${cell(fn.f(fn.a - h))}</td>`).join('')}<th class="mid">${fn.L === null ? 'DNE' : fn.L === Infinity ? '∞' : '→ ' + fn.L}</th>${hs.slice().reverse().map(h => `<td>${cell(fn.f(fn.a + h))}</td>`).join('')}<th></th></tr></table>`;
  }
  g.onDraw = g => {
    const fn = fns[cur], a = fn.a, dd = d.value;
    g.clear(); g.grid();
    const showBands = band.value && fn.L !== null && isFinite(fn.L);
    let delta = null;
    if (showBands) {
      // largest delta (searching outward) with |f-L|<eps
      delta = 0; for (let k = 1; k <= 400; k++) { const t = 2 * k / 400; let ok = true; for (let s = 1; s <= 20; s++) { const x = t * s / 20; if (!(Math.abs(fn.f(a + x) - fn.L) < eps && Math.abs(fn.f(a - x) - fn.L) < eps)) { ok = false; break; } } if (ok) delta = t; else break; }
      g.rect(g.vx0, fn.L - eps, g.vx1 - g.vx0, 2 * eps, 'rgba(240,180,90,0.10)');
      g.line(g.vx0, fn.L - eps, g.vx1, fn.L - eps, 'rgba(240,180,90,0.6)', { dash: [4, 4] });
      g.line(g.vx0, fn.L + eps, g.vx1, fn.L + eps, 'rgba(240,180,90,0.6)', { dash: [4, 4] });
      g.rect(a - delta, g.vy0, 2 * delta, g.vy1 - g.vy0, 'rgba(126,226,143,0.10)');
      g.label(`ε = ${eps.toFixed(2)}`, g.w - 12, g.Y(fn.L + eps) - 6, C.amber, { align: 'right' });
      g.label(`δ ≈ ${delta.toFixed(3)}`, g.X(a + delta) + 6, 24, C.lime);
    }
    if (fn.jump) { g.fn(fn.f, C.cyan, { to: a - 1e-9 }); g.fn(fn.f, C.cyan, { from: a }); g.dot(a, 2, C.cyan, 5, { hollow: true }); g.dot(a, 0, C.cyan, 5); }
    else g.fn(fn.f, C.cyan, { samples: fn.osc ? 4000 : undefined, width: fn.osc ? 1.5 : 2.5 });
    if (fn.hole) g.dot(a, fn.L, C.cyan, 5, { hollow: true });
    g.line(a, g.vy0, a, g.vy1, 'rgba(255,255,255,0.25)', { dash: [3, 5] });
    const xl = a - dd, xr = a + dd, yl = fn.f(xl), yr = fn.f(xr);
    [[xl, yl, C.pink], [xr, yr, C.lime]].forEach(([x, y, col]) => {
      if (!isFinite(y)) return;
      g.line(x, 0, x, y, col, { dash: [3, 4], alpha: 0.7 });
      g.line(x, y, g.vx0 < 0 && g.vx1 > 0 ? 0 : g.vx0, y, col, { dash: [3, 4], alpha: 0.5 });
      g.dot(x, y, col, 6);
    });
    F.hud.innerHTML = tex(fn.tex) + `<div class="hud-grid"><span style="color:${C.pink}">f(a−${N.fmt(dd, 4)})</span><b>${N.fmt(yl, 5)}</b><span style="color:${C.lime}">f(a+${N.fmt(dd, 4)})</span><b>${N.fmt(yr, 5)}</b></div>`;
  };
  setView();
};

/* ---------- ivt ---------- */
VIZ.ivt = host => {
  const F = frame(host, { height: 380 });
  const fc = x => 0.3 * x * x * x - x + 0.6;
  const fd = x => x < 0.4 ? 0.3 * x * x * x - x + 0.6 : 0.3 * x * x * x - x + 1.9;
  const A = -2.4, B = 2.2;
  let disc = false, N0 = 0.5;
  const g = new Plot2D(F.canvas, { xmin: -3.2, xmax: 3, ymin: -2.5, ymax: 3 });
  const r = row(F.controls);
  const steps = slider(r, { label: 'bisection steps', min: 0, max: 14, step: 1, value: 0, fmt: v => v, onInput: () => g.draw() });
  toggle(r, { label: 'Break continuity', value: false, onChange: v => { disc = v; g.draw(); } });
  g.draggable({ get: () => [A - 0.4, N0], set: (x, y) => { N0 = Math.max(-2.3, Math.min(2.8, y)); }, r: 26 });
  g.onDraw = g => {
    const f = disc ? fd : fc;
    g.clear(); g.grid();
    const fa = f(A), fb = f(B);
    g.rect(A, Math.min(fa, fb), B - A, Math.abs(fb - fa), 'rgba(169,155,255,0.08)');
    if (disc) { g.fn(f, C.cyan, { from: A, to: 0.4 - 1e-9 }); g.fn(f, C.cyan, { from: 0.4, to: B }); g.dot(0.4, fc(0.4) + 1.3, C.cyan, 4, { hollow: true }); }
    else g.fn(f, C.cyan, { from: A, to: B });
    g.dot(A, fa, C.violet, 6); g.dot(B, fb, C.violet, 6);
    g.text('f(a)', A, fa, C.violet, { dx: -36, dy: 4 }); g.text('f(b)', B, fb, C.violet, { dx: 8, dy: 4 });
    g.line(g.vx0, N0, g.vx1, N0, C.amber, { dash: [6, 5], glow: true });
    g.dot(A - 0.4, N0, C.amber, 7);
    g.text('N (drag)', A - 0.4, N0, C.amber, { dx: 10, dy: -10 });
    const inRange = N0 >= Math.min(fa, fb) && N0 <= Math.max(fa, fb);
    const sols = N.roots(x => f(x) - N0, A, B, 800).filter(x => Math.abs(f(x) - N0) < 0.05);
    sols.forEach(c => { g.line(c, 0, c, N0, C.lime, { dash: [3, 3] }); g.dot(c, N0, C.lime, 6); g.text('c', c, 0, C.lime, { dx: -4, dy: 16 }); });
    // bisection
    let lo = A, hi = B;
    const sgn = x => Math.sign(f(x) - N0);
    if (steps.value > 0 && sgn(lo) !== sgn(hi)) {
      for (let k = 0; k < steps.value; k++) { const m = (lo + hi) / 2; if (sgn(m) === sgn(lo)) lo = m; else hi = m; }
      g.rect(lo, g.vy0, hi - lo, g.vy1 - g.vy0, 'rgba(122,162,255,0.12)', 'rgba(122,162,255,0.6)');
    }
    F.hud.innerHTML = `<div>N = <b>${N0.toFixed(2)}</b></div><div class="hud-sub">${inRange ? (sols.length ? `${sols.length} value${sols.length > 1 ? 's' : ''} of c with f(c) = N` : `<span class="bad">No c hits N — the jump skipped it!</span>`) : 'N is outside [f(a), f(b)]: IVT makes no promise'}</div>` +
      (steps.value > 0 ? `<div class="hud-sub">Bisection interval width: ${(hi - lo).toExponential(2)}</div>` : '');
  };
  g.draw();
};

/* ---------- secantTangent ---------- */
VIZ.secantTangent = host => {
  const F = frame(host, { height: 400 });
  const fns = [['x³/4 − x + 1', x => x * x * x / 4 - x + 1], ['x²/2', x => x * x / 2], ['sin x', Math.sin], ['eˣ/2', x => Math.exp(x) / 2]];
  let fi = 0, a = 1;
  const g = new Plot2D(F.canvas, { xmin: -4, xmax: 4, ymin: -2.5, ymax: 4 });
  seg(F.controls, { label: 'Curve', options: fns.map(f => f[0]), onChange: i => { fi = i; g.draw(); } });
  const r = row(F.controls);
  const h = slider(r, { label: 'h (step)', min: -2.5, max: 2.5, step: 0.001, value: 1.8, fmt: v => N.fmt(v, 3), onInput: () => g.draw() });
  const tg = toggle(r, { label: 'Show tangent', value: true, onChange: () => g.draw() });
  const pl = player(F.canvas, dt => { let v = h.value; v = v * Math.pow(0.25, dt); if (Math.abs(v) < 0.002) { h.set(0.001); return false; } h.set(v); });
  button(r, '▶ Shrink h → 0', () => { if (Math.abs(h.value) < 0.01) h.set(1.8); pl.start(); }, 'primary');
  g.draggable({ get: () => [a, fns[fi][1](a)], set: x => { a = Math.max(-3.5, Math.min(3.5, x)); } });
  g.onDraw = g => {
    const f = fns[fi][1], hv = Math.abs(h.value) < 1e-4 ? 1e-4 : h.value;
    const fa = f(a), fb = f(a + hv), m = (fb - fa) / hv, mt = N.d(f, a);
    g.clear(); g.grid();
    g.fn(f, C.cyan);
    // rise/run triangle
    g.line(a, fa, a + hv, fa, C.violet, { dash: [4, 3] }); g.line(a + hv, fa, a + hv, fb, C.violet, { dash: [4, 3] });
    g.text('Δx = h', a + hv / 2, fa, C.violet, { align: 'center', dy: hv * (fb - fa) > 0 ? 16 : -8, font: '600 12px Inter' });
    g.text('Δy', a + hv, (fa + fb) / 2, C.violet, { dx: 6, font: '600 12px Inter' });
    if (tg.value) g.slopeLine(a, fa, mt, 'rgba(240,180,90,0.8)', { dash: [8, 6], width: 1.6 });
    g.slopeLine(a, fa, m, C.pink, { width: 2.4, glow: true });
    g.dot(a + hv, fb, C.pink, 6); g.dot(a, fa, C.amber, 7);
    F.hud.innerHTML = `<div class="hud-grid"><span style="color:${C.pink}">secant slope</span><b>${N.fmt(m, 4)}</b><span style="color:${C.amber}">tangent slope f′(a)</span><b>${N.fmt(mt, 4)}</b><span>a</span><b>${a.toFixed(2)}</b></div>` +
      tex(`\\frac{f(a+h)-f(a)}{h} \\xrightarrow{h\\to0} f'(a)`);
  };
  g.draw();
};

/* ---------- derivGrapher ---------- */
VIZ.derivGrapher = host => {
  const F = frame(host, { canvases: 2, heights: [270, 210], layout: 'stack', badges: ['f(x)', "f′(x)"] });
  const fns = [
    ['sin x', Math.sin, '\\tfrac{d}{dx}\\sin x=\\cos x'],
    ['x³ − 3x', x => x * x * x / 3 - x, '\\tfrac{d}{dx}\\big(\\tfrac{x^3}{3}-x\\big)=x^2-1'],
    ['eˣ', x => Math.exp(x) / 3, '\\tfrac{d}{dx}e^x=e^x'],
    ['ln x', Math.log, '\\tfrac{d}{dx}\\ln x=\\tfrac1x'],
    ['|x|', Math.abs, '\\tfrac{d}{dx}|x|=\\operatorname{sgn}x\\ (x\\ne0)'],
    ['x²·sin x', x => x * x * Math.sin(x) / 6, '\\text{product rule: } (fg)\'=f\'g+fg\''],
  ];
  let fi = 0, x0 = -5, reveal = true;
  const top = new Plot2D(F.canvases[0], { xmin: -6.5, xmax: 6.5, ymin: -2.5, ymax: 2.5 });
  const bot = new Plot2D(F.canvases[1], { xmin: -6.5, xmax: 6.5, ymin: -2.5, ymax: 2.5 });
  seg(F.controls, { label: 'Function', options: fns.map(f => f[0]), onChange: i => { fi = i; x0 = -6; draw(); } });
  const r = row(F.controls);
  const pl = player(F.canvas, dt => { x0 += dt * 1.6; if (x0 > 6.5) x0 = -6.5; draw(); });
  const pb = button(r, '⏸ Pause', () => { pb.textContent = pl.toggle() ? '⏸ Pause' : '▶ Play'; }, 'primary');
  toggle(r, { label: 'Trace mode', value: true, onChange: v => { reveal = v; draw(); } });
  pl.start();
  const hover = x => { x0 = x; if (pl.on) { pl.stop(); pb.textContent = '▶ Play'; } draw(); };
  top.onHover = hover; bot.onHover = hover;
  function draw() { top.draw(); bot.draw(); }
  top.onDraw = g => {
    const f = fns[fi][1]; g.clear(); g.grid({ labels: false });
    g.fn(f, C.cyan);
    const y = f(x0), m = N.d(f, x0);
    if (isFinite(y)) {
      const L = 0.9 / Math.sqrt(1 + m * m);
      g.line(x0 - L * 1.5, y - m * L * 1.5, x0 + L * 1.5, y + m * L * 1.5, C.amber, { width: 3, glow: true });
      g.dot(x0, y, C.amber, 6);
    }
    F.huds[0].innerHTML = tex(fns[fi][2]);
  };
  bot.onDraw = g => {
    const f = fns[fi][1], df = x => N.d(f, x, 1e-5);
    g.clear(); g.grid({ labels: false });
    if (reveal) { g.fn(df, 'rgba(122,162,255,0.15)', { glow: false }); g.fn(df, C.pink, { to: x0 }); }
    else g.fn(df, C.pink);
    const m = df(x0);
    if (isFinite(m)) { g.line(x0, 0, x0, m, 'rgba(240,180,90,0.6)', { dash: [3, 3] }); g.dot(x0, m, C.amber, 6); }
    F.huds[1].innerHTML = `slope at x = ${x0.toFixed(2)} → <b style="color:${C.pink}">${N.fmt(m, 3)}</b>`;
  };
  draw();
};

/* ---------- implicitTangent ---------- */
VIZ.implicitTangent = host => {
  const F = frame(host, { height: 420 });
  const curves = [
    { name: 'Circle', F: (x, y) => x * x + y * y - 9, tex: 'x^2+y^2=9', d: '\\frac{dy}{dx}=-\\frac{x}{y}', p: [2, 2.2] },
    { name: 'Ellipse', F: (x, y) => x * x / 9 + y * y / 4 - 1, tex: '\\frac{x^2}{9}+\\frac{y^2}{4}=1', d: '\\frac{dy}{dx}=-\\frac{4x}{9y}', p: [2, 1.4] },
    { name: 'Folium', F: (x, y) => x * x * x + y * y * y - 6 * x * y, tex: 'x^3+y^3=6xy', d: '\\frac{dy}{dx}=\\frac{2y-x^2}{y^2-2x}', p: [3, 2.5] },
    { name: 'Heart', F: (x, y) => { const X = x / 2.6, Y = y / 2.6 - 0.15; return Math.pow(X * X + Y * Y - 1, 3) - X * X * Y * Y * Y; }, tex: '(x^2+y^2-1)^3=x^2y^3', d: '\\frac{dy}{dx}=-\\frac{F_x}{F_y}', p: [1.5, 2] },
  ];
  let ci = 0, P = curves[0].p.slice();
  const g = new Plot2D(F.canvas, { xmin: -5, xmax: 5, ymin: -4, ymax: 4.5, equal: true });
  seg(F.controls, { label: 'Curve', options: curves.map(c => c.name), onChange: i => { ci = i; P = curves[i].p.slice(); snap(); g.draw(); } });
  const grad = (x, y) => { const f = curves[ci].F, h = 1e-5; return [(f(x + h, y) - f(x - h, y)) / (2 * h), (f(x, y + h) - f(x, y - h)) / (2 * h)]; };
  function snap() {
    for (let k = 0; k < 30; k++) { const v = curves[ci].F(P[0], P[1]); const [gx, gy] = grad(P[0], P[1]); const n2 = gx * gx + gy * gy; if (n2 < 1e-12) break; P[0] -= v * gx / n2; P[1] -= v * gy / n2; }
  }
  snap();
  g.draggable({ get: () => P, set: (x, y) => { P = [x, y]; snap(); } });
  const pl = player(F.canvas, dt => { const [gx, gy] = grad(P[0], P[1]); const l = Math.hypot(gx, gy) || 1; P[0] += -gy / l * dt * 2; P[1] += gx / l * dt * 2; snap(); g.draw(); });
  const r = row(F.controls);
  const pb = button(r, '▶ Walk the curve', () => { pb.textContent = pl.toggle() ? '⏸ Stop' : '▶ Walk the curve'; }, 'primary');
  toggle(r, { label: 'Show gradient (normal)', value: false, onChange: v => { showN = v; g.draw(); } });
  let showN = false;
  g.onDraw = g => {
    const cv = curves[ci];
    g.clear(); g.grid();
    g.implicit(cv.F, 0, C.cyan, { width: 2.6, nx: 220 });
    const [gx, gy] = grad(P[0], P[1]);
    const m = -gx / gy;
    if (Math.abs(gy) > 1e-6) g.slopeLine(P[0], P[1], m, C.amber, { width: 2.2, glow: true });
    else g.line(P[0], g.vy0, P[0], g.vy1, C.amber, { width: 2.2 });
    if (showN) { const l = Math.hypot(gx, gy); g.arrow(P[0], P[1], P[0] + gx / l * 1.4, P[1] + gy / l * 1.4, C.pink, { glow: true }); }
    g.dot(P[0], P[1], C.amber, 7);
    F.hud.innerHTML = tex(cv.tex) + '<div class="hud-sub">' + tex(cv.d) + '</div>' +
      `<div class="hud-grid"><span>point</span><b>(${P[0].toFixed(2)}, ${P[1].toFixed(2)})</b><span style="color:${C.amber}">dy/dx</span><b>${Math.abs(gy) < 1e-6 ? 'vertical' : N.fmt(m, 3)}</b></div>`;
  };
  g.draw();
};

/* ---------- relatedRates ---------- */
VIZ.relatedRates = host => {
  const F = frame(host, { canvases: 2, layout: 'split', heights: [380, 380], badges: ['Ladder', 'dy/dt as the base slides'] });
  const L = 5;
  let x = 1;
  const g = new Plot2D(F.canvases[0], { xmin: -0.8, xmax: 6, ymin: -0.6, ymax: 5.8, equal: true });
  const h = new Plot2D(F.canvases[1], { xmin: 0, xmax: 5, ymin: -6, ymax: 0.5 });
  const r = row(F.controls);
  const rate = slider(r, { label: 'dx/dt (ft/s)', min: 0.2, max: 2, value: 0.6, step: 0.05, onInput: () => draw() });
  const xs = slider(r, { label: 'x (base distance, ft)', min: 0.3, max: 4.9, value: 1, step: 0.01, onInput: v => { x = v; draw(); } });
  const pl = player(F.canvas, dt => { x += rate.value * dt; if (x > 4.9) { x = 4.9; xs.set(x, true); draw(); return false; } xs.set(x, true); draw(); });
  button(r, '▶ Let it slide', () => { if (x > 4.8) x = 0.3; pl.start(); }, 'primary');
  function draw() { g.draw(); h.draw(); }
  g.onDraw = g => {
    const y = Math.sqrt(L * L - x * x), dxdt = rate.value, dydt = -x / y * dxdt;
    g.clear(); g.grid({ labels: false, axes: false });
    g.rect(-0.8, -0.6, 7, 0.6, 'rgba(120,130,190,0.25)');
    g.rect(-0.8, 0, 0.8, 6, 'rgba(120,130,190,0.25)');
    g.line(0, 0, 6, 0, 'rgba(200,210,255,0.6)', { width: 2 }); g.line(0, 0, 0, 6, 'rgba(200,210,255,0.6)', { width: 2 });
    g.line(x, 0, 0, y, C.amber, { width: 6, glow: true });
    g.arrow(x, 0.25, x + Math.min(dxdt, 2) * 0.8, 0.25, C.lime, { glow: true });
    g.arrow(0.25, y, 0.25, y + Math.max(dydt, -6) * 0.8, C.pink, { glow: true });
    g.dot(x, 0, C.lime, 6); g.dot(0, y, C.pink, 6);
    g.text('x', x / 2, 0, C.white, { dy: 20, align: 'center' }); g.text('y', 0, y / 2, C.white, { dx: -18 });
    g.text('L = 5', x / 2, y / 2, C.amber, { dx: 10, dy: -6 });
    F.huds[0].innerHTML = tex('x^2+y^2=25 \\;\\Rightarrow\\; 2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0') +
      `<div class="hud-grid"><span>x</span><b>${x.toFixed(2)}</b><span>y</span><b>${y.toFixed(2)}</b><span style="color:${C.lime}">dx/dt</span><b>${dxdt.toFixed(2)}</b><span style="color:${C.pink}">dy/dt = −(x/y)·dx/dt</span><b>${N.fmt(dydt, 2)}</b></div>`;
  };
  h.onDraw = g => {
    g.clear(); g.grid();
    const f = X => -X / Math.sqrt(L * L - X * X) * rate.value;
    g.fn(f, C.pink, { from: 0.01, to: 4.95 });
    g.dot(x, f(x), C.amber, 6);
    F.huds[1].innerHTML = '<div class="hud-sub">The top falls faster and faster as x → 5</div>';
  };
  draw();
};

/* ---------- curveSketch ---------- */
VIZ.curveSketch = host => {
  const F = frame(host, { height: 420 });
  const fns = [
    ['x³ − 3x', x => (x * x * x - 3 * x) / 2, [-3, 3, -3, 3]],
    ['x⁴ − 4x²', x => (Math.pow(x, 4) - 4 * x * x) / 3, [-3, 3, -2.5, 3]],
    ['x·e^(−x²)', x => 3 * x * Math.exp(-x * x / 2), [-4, 4, -2.5, 2.5]],
    ['sin x + x/3', x => Math.sin(x) + x / 3, [-7, 7, -3.5, 3.5]],
  ];
  let fi = 0;
  const g = new Plot2D(F.canvas, { xmin: -3, xmax: 3, ymin: -3, ymax: 3 });
  seg(F.controls, { label: 'Function', options: fns.map(f => f[0]), onChange: i => { fi = i; g.setView(...fns[i][2]); } });
  const r = row(F.controls);
  const t1 = toggle(r, { label: "f′ (slope)", value: false, onChange: () => g.draw() });
  const t2 = toggle(r, { label: "f″ (concavity)", value: false, onChange: () => g.draw() });
  const tc = toggle(r, { label: 'Concavity shading', value: true, onChange: () => g.draw() });
  let hx = null;
  g.onHover = x => { hx = x; g.draw(); }; g.onLeave = () => { hx = null; g.draw(); };
  g.onDraw = g => {
    const f = fns[fi][1], d1 = x => N.d(f, x), d2 = x => N.d2(f, x);
    g.clear();
    if (tc.value) {
      const n = 200, w = (g.vx1 - g.vx0) / n;
      for (let i = 0; i < n; i++) { const x = g.vx0 + (i + 0.5) * w; g.rect(x - w / 2, g.vy0, w + 0.001, g.vy1 - g.vy0, d2(x) > 0 ? 'rgba(79,227,184,0.06)' : 'rgba(122,162,255,0.06)'); }
    }
    g.grid();
    if (t2.value) g.fn(d2, C.violet, { width: 1.6, alpha: 0.8, glow: false });
    if (t1.value) g.fn(d1, C.amber, { width: 1.8, alpha: 0.85, glow: false });
    // curve colored by monotonicity
    const n = 400;
    for (let i = 0; i < n; i++) {
      const a = g.vx0 + (g.vx1 - g.vx0) * i / n, b = g.vx0 + (g.vx1 - g.vx0) * (i + 1) / n;
      g.line(a, f(a), b, f(b), d1((a + b) / 2) >= 0 ? C.lime : C.red, { width: 3, glow: true });
    }
    N.roots(d1, g.vx0, g.vx1).forEach(c => {
      const t = d2(c) < 0 ? 'max' : d2(c) > 0 ? 'min' : '';
      g.dot(c, f(c), C.white, 6); g.text(t, c, f(c), C.white, { align: 'center', dy: t === 'max' ? -12 : 22 });
    });
    N.roots(d2, g.vx0, g.vx1).forEach(c => { g.dot(c, f(c), C.violet, 5, { hollow: true }); });
    let hud = `<div class="legend"><i style="background:${C.lime}"></i>increasing (f′>0) <i style="background:${C.red}"></i>decreasing (f′<0) <i style="background:${C.violet}"></i>inflection</div>`;
    if (hx !== null) {
      g.line(hx, g.vy0, hx, g.vy1, 'rgba(255,255,255,0.2)');
      hud += `<div class="hud-grid"><span>x</span><b>${hx.toFixed(2)}</b><span>f′(x)</span><b>${N.fmt(d1(hx), 2)}</b><span>f″(x)</span><b>${N.fmt(d2(hx), 2)}</b><span>concave</span><b>${d2(hx) > 0 ? 'up ∪' : 'down ∩'}</b></div>`;
    }
    F.hud.innerHTML = hud;
  };
  g.setView(...fns[0][2]);
};

/* ---------- mvt ---------- */
VIZ.mvt = host => {
  const F = frame(host, { height: 380 });
  const f = x => 0.15 * x * x * x - 0.3 * x * x - 0.9 * x + 1.6;
  let a = -2.2, b = 3;
  const g = new Plot2D(F.canvas, { xmin: -3.5, xmax: 4.2, ymin: -1.5, ymax: 4 });
  g.draggable({ get: () => [a, f(a)], set: x => { a = Math.min(x, b - 0.3); } });
  g.draggable({ get: () => [b, f(b)], set: x => { b = Math.max(x, a + 0.3); } });
  g.onDraw = g => {
    g.clear(); g.grid();
    g.fn(f, C.cyan);
    const m = (f(b) - f(a)) / (b - a);
    g.line(a, f(a), b, f(b), C.pink, { width: 2.4, glow: true });
    const cs = N.roots(x => N.d(f, x) - m, a + 1e-6, b - 1e-6);
    cs.forEach(c => { g.slopeLine(c, f(c), m, C.amber, { dash: [7, 5], width: 1.8, len: 0.15 }); g.dot(c, f(c), C.amber, 6); g.text('c', c, f(c), C.amber, { dy: -12, align: 'center' }); });
    g.dot(a, f(a), C.pink, 7); g.dot(b, f(b), C.pink, 7);
    g.text('a', a, f(a), C.pink, { dx: -16 }); g.text('b', b, f(b), C.pink, { dx: 10 });
    F.hud.innerHTML = tex("f'(c)=\\frac{f(b)-f(a)}{b-a}") + `<div class="hud-grid"><span style="color:${C.pink}">average slope</span><b>${m.toFixed(3)}</b>${cs.map(c => `<span style="color:${C.amber}">c</span><b>${c.toFixed(3)}</b>`).join('')}</div><div class="hud-sub">Drag a and b</div>`;
  };
  g.draw();
};

/* ---------- optimizeBox ---------- */
VIZ.optimizeBox = host => {
  const F = frame(host, { canvases: 2, layout: 'split', heights: [380, 380], badges: ['Open box (drag to rotate)', 'Volume V(x)'] });
  const S = 12; let x = 1;
  const g3 = new Plot3D(F.canvases[0], { range: 7.5, pitch: 0.75, yaw: -0.6, autoRotate: true });
  const g = new Plot2D(F.canvases[1], { xmin: -0.3, xmax: 6.3, ymin: -15, ymax: 150 });
  const r = row(F.controls);
  const xs = slider(r, { label: 'cut size x (in)', min: 0.05, max: 5.95, value: 1, step: 0.01, onInput: v => { x = v; g3.invalidate(); g.draw(); } });
  const pl = player(F.canvas, dt => { x += dt * 1.2; if (x > 5.9) x = 0.1; xs.set(x, true); g3.invalidate(); g.draw(); });
  const pb = button(r, '▶ Sweep x', () => { pb.textContent = pl.toggle() ? '⏸ Stop' : '▶ Sweep x'; }, 'primary');
  button(r, '★ Jump to max', () => { pl.stop(); pb.textContent = '▶ Sweep x'; xs.set(2); });
  const V = x => x * (S - 2 * x) * (S - 2 * x);
  g3.onDraw = g3 => {
    g3.begin();
    const w = (S - 2 * x) / 2;
    // flat sheet outline
    g3.poly([[-6, -6, 0], [6, -6, 0], [6, 6, 0], [-6, 6, 0]], null, 'rgba(255,255,255,0.15)', { bias: -2 });
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => {
      const cx = sx * (6 - x / 2), cy = sy * (6 - x / 2);
      g3.poly([[cx - x / 2, cy - x / 2, 0], [cx + x / 2, cy - x / 2, 0], [cx + x / 2, cy + x / 2, 0], [cx - x / 2, cy + x / 2, 0]], 'rgba(122,162,255,0.25)', 'rgba(122,162,255,0.7)', { bias: -1.5 });
    });
    g3.poly([[-w, -w, 0], [w, -w, 0], [w, w, 0], [-w, w, 0]], 'rgba(79,227,184,0.55)', 'rgba(180,240,255,0.8)', { bias: -0.2 });
    const walls = [[[-w, -w], [w, -w]], [[w, -w], [w, w]], [[w, w], [-w, w]], [[-w, w], [-w, -w]]];
    walls.forEach(([p, q], i) => g3.poly([[p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], x], [p[0], p[1], x]], `rgba(${[90, 150, 120, 170][i]},${[180, 120, 200, 140][i]},255,0.55)`, 'rgba(200,240,255,0.8)'));
    g3.end();
  };
  g.onDraw = g => {
    g.clear(); g.grid();
    g.fn(V, C.cyan, { from: 0, to: 6 });
    g.dot(2, 128, C.amber, 6); g.text('max V(2) = 128', 2, 128, C.amber, { dy: -12, align: 'center' });
    g.line(x, 0, x, V(x), C.pink, { dash: [4, 4] }); g.dot(x, V(x), C.pink, 7);
    F.huds[1].innerHTML = tex('V(x)=x(12-2x)^2') + `<div class="hud-grid"><span>x</span><b>${x.toFixed(2)}</b><span>V(x)</span><b>${V(x).toFixed(1)} in³</b><span>V′(x)</span><b>${N.fmt((S - 2 * x) * (S - 6 * x), 1)}</b></div>`;
  };
  g.draw();
};

/* ---------- riemann ---------- */
VIZ.riemann = host => {
  const F = frame(host, { height: 400 });
  const fns = [
    ['cubic', x => 0.2 * x * x * x - 1.2 * x * x + 1.6 * x + 2, 0, 5, [-0.5, 5.5, -0.8, 6]],
    ['sin x + 1.5', x => Math.sin(x) + 1.5, 0, 2 * Math.PI, [-0.5, 6.8, -0.6, 3]],
    ['√x', Math.sqrt, 0, 4, [-0.4, 4.4, -0.4, 2.4]],
    ['x − 2 (signed)', x => x - 2, 0, 4, [-0.5, 4.5, -2.6, 2.6]],
  ];
  let fi = 0, method = 0;
  const g = new Plot2D(F.canvas);
  seg(F.controls, { label: 'Function', options: fns.map(f => f[0]), onChange: i => { fi = i; g.setView(...fns[i][4]); } });
  seg(F.controls, { label: 'Method', options: ['Left', 'Right', 'Midpoint', 'Trapezoid'], onChange: i => { method = i; g.draw(); } });
  const r = row(F.controls);
  const n = slider(r, { label: 'n rectangles', min: 1, max: 120, step: 1, value: 6, fmt: v => v, onInput: () => g.draw() });
  const pl = player(F.canvas, dt => { const v = Math.min(120, n.value + Math.max(1, Math.round(n.value * dt * 1.5))); n.set(v); if (v >= 120) return false; });
  button(r, '▶ n → ∞', () => { n.set(1); pl.start(); }, 'primary');
  g.onDraw = g => {
    const [, f, a, b] = fns[fi], k = n.value, dx = (b - a) / k;
    g.clear(); g.grid();
    let S = 0;
    for (let i = 0; i < k; i++) {
      const x0 = a + i * dx, x1 = x0 + dx;
      let hgt;
      if (method === 3) {
        const y0 = f(x0), y1 = f(x1); S += (y0 + y1) / 2 * dx;
        g.poly([[x0, 0], [x0, y0], [x1, y1], [x1, 0]], (y0 + y1) >= 0 ? 'rgba(79,227,184,0.28)' : 'rgba(122,162,255,0.28)', 'rgba(170,230,255,0.7)', 1);
        continue;
      }
      const xs = method === 0 ? x0 : method === 1 ? x1 : (x0 + x1) / 2;
      hgt = f(xs); S += hgt * dx;
      g.rect(x0, Math.min(0, hgt), dx, Math.abs(hgt), hgt >= 0 ? 'rgba(79,227,184,0.28)' : 'rgba(122,162,255,0.28)', k < 60 ? 'rgba(170,230,255,0.7)' : null);
      if (k <= 30) g.dot(xs, hgt, C.amber, 3, { glow: 4 });
    }
    g.fn(f, C.cyan, { width: 2.6 });
    const exact = N.integrate(f, a, b, 2000);
    F.hud.innerHTML = `<div class="hud-grid"><span>approx. sum</span><b>${S.toFixed(5)}</b><span>exact ∫</span><b>${exact.toFixed(5)}</b><span>error</span><b class="${Math.abs(S - exact) < 0.01 ? 'good' : ''}">${(S - exact).toExponential(2)}</b></div>` +
      tex(`\\sum_{i=1}^{${k}} f(x_i^*)\\,\\Delta x,\\quad \\Delta x=${dx.toFixed(3)}`);
  };
  g.setView(...fns[0][4]);
};

/* ---------- ftc ---------- */
VIZ.ftc = host => {
  const F = frame(host, { canvases: 2, layout: 'stack', heights: [240, 230], badges: ['f(t)  — area from 0 to x', 'A(x) = ∫₀ˣ f(t) dt'] });
  const f = t => Math.cos(t) + 0.3 * t - 0.4;
  let x = 0.5;
  const top = new Plot2D(F.canvases[0], { xmin: -0.5, xmax: 9, ymin: -2, ymax: 3.2 });
  const bot = new Plot2D(F.canvases[1], { xmin: -0.5, xmax: 9, ymin: -1.5, ymax: 9 });
  const r = row(F.controls);
  const xs = slider(r, { label: 'x', min: 0, max: 8.8, step: 0.01, value: 0.5, onInput: v => { x = v; draw(); } });
  const pl = player(F.canvas, dt => { x += dt * 1.2; if (x > 8.8) x = 0; xs.set(x, true); draw(); });
  const pb = button(r, '▶ Accumulate', () => { pb.textContent = pl.toggle() ? '⏸ Pause' : '▶ Accumulate'; }, 'primary');
  top.draggable({ get: () => [x, 0], set: v => { x = Math.max(0, Math.min(8.8, v)); xs.set(x, true); bot.draw(); } });
  const A = X => N.integrate(f, 0, X, 200);
  function draw() { top.draw(); bot.draw(); }
  top.onDraw = g => {
    g.clear(); g.grid();
    g.fillBetween(t => Math.max(0, f(t)), null, 0, x, 'rgba(79,227,184,0.35)');
    g.fillBetween(t => Math.min(0, f(t)), null, 0, x, 'rgba(122,162,255,0.35)');
    g.fn(f, C.cyan);
    g.line(x, 0, x, f(x), C.amber, { width: 2 }); g.dot(x, f(x), C.amber, 6); g.dot(x, 0, C.white, 6);
    F.huds[0].innerHTML = `f(x) = <b style="color:${C.amber}">${f(x).toFixed(3)}</b>`;
  };
  bot.onDraw = g => {
    g.clear(); g.grid();
    g.fn(A, 'rgba(126,226,143,0.18)', { glow: false, from: 0, samples: 300 });
    g.fn(A, C.lime, { from: 0, to: x, samples: 300 });
    const Ax = A(x), m = f(x);
    g.slopeLine(x, Ax, m, C.amber, { len: 0.08, width: 2.4, glow: true });
    g.dot(x, Ax, C.lime, 6);
    F.huds[1].innerHTML = tex("A'(x)=f(x)") + `<div class="hud-grid"><span>A(x)</span><b>${Ax.toFixed(3)}</b><span style="color:${C.amber}">slope of A</span><b>${m.toFixed(3)}</b></div>`;
  };
  draw();
};
