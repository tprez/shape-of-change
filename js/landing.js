/* Persistent background "world": a particle system that morphs between 3D surfaces, curves,
   attractors and point-cloud portraits of mathematicians. Full intensity on the landing page,
   dim ambient drift everywhere else. Cursor tilts the camera and pushes particles; click sends a shockwave. */
import katex from 'katex';
import { cmap } from './plot3d.js';

const cv = document.getElementById('world');
const ctx = cv.getContext('2d');
const small = Math.min(innerWidth, innerHeight) < 700;
const NP = small ? 3200 : 6000;

// particle arrays
const P = new Float32Array(NP * 3), T = new Float32Array(NP * 3);     // current / target position
const Col = new Float32Array(NP * 3), TCol = new Float32Array(NP * 3);
const Off = new Float32Array(NP * 2), OffV = new Float32Array(NP * 2); // screen-space cursor offsets
const delay = new Float32Array(NP), seed = new Float32Array(NP);
for (let i = 0; i < NP; i++) {
  seed[i] = Math.random();
  const r = 8 + Math.random() * 6, a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1);
  P[i * 3] = r * Math.sin(b) * Math.cos(a); P[i * 3 + 1] = r * Math.sin(b) * Math.sin(a); P[i * 3 + 2] = r * Math.cos(b);
  Col[i * 3] = 120; Col[i * 3 + 1] = 160; Col[i * 3 + 2] = 255;
}

const lerp = (a, b, t) => a + (b - a) * t;
const neon = t => cmap(t);

/* ---------- scenes ---------- */
// Each scene: { name, sub (tex), kind, build(t) fills T/TCol; animated: bool }
const side = Math.floor(Math.sqrt(NP));
function gridSurface(f, ext, zs, t, colorShift = 0) {
  let k = 0;
  for (let i = 0; i < side && k < NP; i++) for (let j = 0; j < side && k < NP; j++, k++) {
    const x = -ext + 2 * ext * i / (side - 1), y = -ext + 2 * ext * j / (side - 1);
    const z = f(x, y, t);
    T[k * 3] = x; T[k * 3 + 1] = y; T[k * 3 + 2] = z * zs;
    const c = neon(Math.max(0, Math.min(1, 0.5 + z * 0.35 + colorShift)));
    TCol[k * 3] = c[0]; TCol[k * 3 + 1] = c[1]; TCol[k * 3 + 2] = c[2];
  }
  for (; k < NP; k++) { T[k * 3] = T[0]; T[k * 3 + 1] = T[1]; T[k * 3 + 2] = T[2]; TCol[k * 3] = 0; TCol[k * 3 + 1] = 0; TCol[k * 3 + 2] = 0; }
}
const lorenz = (() => {
  const pts = []; let x = 0.1, y = 0, z = 0; const s = 10, r = 28, b = 8 / 3, dt = 0.006;
  for (let i = 0; i < 400; i++) { const dx = s * (y - x), dy = x * (r - z) - y, dz = x * y - b * z; x += dx * dt; y += dy * dt; z += dz * dt; }
  for (let i = 0; i < NP; i++) { for (let k = 0; k < 3; k++) { const dx = s * (y - x), dy = x * (r - z) - y, dz = x * y - b * z; x += dx * dt; y += dy * dt; z += dz * dt; } pts.push([x / 7, y / 7, (z - 25) / 7]); }
  return pts;
})();

const scenes = [
  { name: 'Ripple', sub: 'z = \\dfrac{\\sin(2r - t)}{1 + r}', animated: true,
    build: t => gridSurface((x, y, t) => { const r = Math.hypot(x, y); return 2.2 * Math.sin(2 * r - t * 2) / (1 + r * 0.7); }, 3.2, 0.8, t) },
  { portrait: 'Isaac_Newton', name: 'Isaac Newton', sub: '1643 – 1727 · fluxions & the laws of motion' },
  { name: 'Saddle', sub: 'z = \\tfrac14\\,(x^2 - y^2)\\cos t', animated: true,
    build: t => gridSurface((x, y, t) => (x * x - y * y) / 4 * Math.cos(t * 0.8), 3, 0.75, t) },
  { portrait: 'Leonhard_Euler', name: 'Leonhard Euler', sub: '1707 – 1783 · e^{i\\pi} + 1 = 0' },
  { name: 'Lorenz attractor', sub: '\\dot x = \\sigma(y-x),\\ \\dot y = x(\\rho-z)-y,\\ \\dot z = xy-\\beta z', animated: false,
    build: () => { for (let i = 0; i < NP; i++) { const p = lorenz[i]; T[i * 3] = p[0]; T[i * 3 + 1] = p[1]; T[i * 3 + 2] = p[2]; const c = neon(0.25 + 0.7 * i / NP); TCol[i * 3] = c[0]; TCol[i * 3 + 1] = c[1]; TCol[i * 3 + 2] = c[2]; } } },
  { portrait: 'Gottfried_Wilhelm_Leibniz', name: 'Gottfried Wilhelm Leibniz', sub: '1646 – 1716 · \\dfrac{dy}{dx},\\ \\displaystyle\\int' },
  { name: 'Spherical harmonic', sub: 'r = 2 + \\tfrac12\\sin 3\\theta\\cos(4\\varphi + t)', animated: true,
    build: t => { for (let i = 0; i < NP; i++) { const u = (i * 0.6180339887) % 1, v = i / NP; const th = Math.acos(1 - 2 * v), ph = 2 * Math.PI * u * 40; const r = 2.1 + 0.55 * Math.sin(3 * th) * Math.cos(4 * ph + t * 1.5); T[i * 3] = r * Math.sin(th) * Math.cos(ph); T[i * 3 + 1] = r * Math.sin(th) * Math.sin(ph); T[i * 3 + 2] = r * Math.cos(th); const c = neon(0.2 + (r - 1.5) * 0.7); TCol[i * 3] = c[0]; TCol[i * 3 + 1] = c[1]; TCol[i * 3 + 2] = c[2]; } } },
  { portrait: 'Carl_Friedrich_Gauss', name: 'Carl Friedrich Gauss', sub: '1777 – 1855 · the divergence theorem' },
  { name: 'Peaks', sub: 'z = 3(1-x)^2e^{-x^2-(y+1)^2} - \\cdots', animated: true,
    build: t => gridSurface((x, y, t) => { const X = x * 1.1, Y = y * 1.1; return (3 * (1 - X) ** 2 * Math.exp(-X * X - (Y + 1) ** 2) - 10 * (X / 5 - X ** 3 - Y ** 5) * Math.exp(-X * X - Y * Y) - Math.exp(-((X + 1) ** 2) - Y * Y) / 3) * (0.85 + 0.15 * Math.sin(t)); }, 3, 0.42, t) },
  { portrait: 'Bernhard_Riemann', name: 'Bernhard Riemann', sub: '1826 – 1866 · \\sum f(x_i^*)\\,\\Delta x' },
  { name: 'Trefoil tube', sub: '\\text{a knot is a closed space curve}', animated: true,
    build: t => { for (let i = 0; i < NP; i++) { const s = 2 * Math.PI * i / NP * 1, a = seed[i] * 6.283 + t * 0.6; const cx = Math.sin(s) + 2 * Math.sin(2 * s), cy = Math.cos(s) - 2 * Math.cos(2 * s), cz = -Math.sin(3 * s); const r = 0.32; T[i * 3] = (cx + r * Math.cos(a)) * 0.9; T[i * 3 + 1] = (cy + r * Math.sin(a)) * 0.9; T[i * 3 + 2] = (cz + r * Math.cos(a + s)) * 0.9; const c = neon(0.15 + 0.8 * ((s / 6.283 + t * 0.05) % 1)); TCol[i * 3] = c[0]; TCol[i * 3 + 1] = c[1]; TCol[i * 3 + 2] = c[2]; } } },
  { portrait: 'Sofya_Kovalevskaya', name: 'Sofya Kovalevskaya', sub: '1850 – 1891 · partial differential equations' },
];
const ambient = { name: '', sub: '', animated: true, build: t => {
  for (let i = 0; i < NP; i++) {
    const arm = i % 3, rr = 2 + seed[i] * 9, a = rr * 0.55 + arm * 2.094 + t * 0.03 + (seed[(i * 7) % NP] - 0.5) * 0.8;
    T[i * 3] = rr * Math.cos(a); T[i * 3 + 1] = rr * Math.sin(a); T[i * 3 + 2] = (seed[(i * 13) % NP] - 0.5) * 1.6 * (1.2 - rr / 12);
    const c = neon(0.15 + 0.6 * (1 - rr / 11)); TCol[i * 3] = c[0]; TCol[i * 3 + 1] = c[1]; TCol[i * 3 + 2] = c[2];
  }
} };

/* ---------- portraits (public-domain images via Wikipedia's API) ---------- */
const portraitCache = {};
async function loadPortrait(title) {
  if (portraitCache[title]) return portraitCache[title];
  const p = (async () => {
    const res = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title));
    if (!res.ok) throw new Error('no summary');
    const js = await res.json();
    let src = (js.thumbnail && js.thumbnail.source) || (js.originalimage && js.originalimage.source);
    if (!src) throw new Error('no image');

    const img = new Image(); img.crossOrigin = 'anonymous'; img.src = src;
    await img.decode();
    const W = 160, H = Math.round(160 * img.naturalHeight / img.naturalWidth);
    const oc = document.createElement('canvas'); oc.width = W; oc.height = H;
    const o = oc.getContext('2d'); o.drawImage(img, 0, 0, W, H);
    const d = o.getImageData(0, 0, W, H).data;
    // luminance + local contrast map
    const L = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) L[i] = (0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]) / 255;
    let lo = 1, hi = 0; for (const v of L) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    // background luminance = median of the border pixels; weight points by contrast against it
    const border = [];
    for (let x = 0; x < W; x += 2) { border.push(L[x], L[(H - 1) * W + x]); }
    for (let y = 0; y < H; y += 2) { border.push(L[y * W], L[y * W + W - 1]); }
    border.sort((a, b) => a - b);
    const bgL = border[border.length >> 1];
    const pts = [];
    let tries = 0;
    const scale = 6.4 / Math.max(W, H);
    while (pts.length < NP && tries < NP * 80) {
      tries++;
      const x = Math.random() * (W - 1), y = Math.random() * (H - 1), ix = x | 0, iy = y | 0, idx = iy * W + ix;
      const l = (L[idx] - lo) / ((hi - lo) || 1);
      const gx = Math.abs(L[idx + 1] - L[idx]) + Math.abs(L[Math.min(W * H - 1, idx + W)] - L[idx]);
      const contrast = Math.min(1, Math.abs(L[idx] - bgL) / Math.max(0.15, (hi - lo) * 0.6));
      const ex = (x / W - 0.5) / 0.48, ey = (y / H - 0.42) / 0.55, vig = Math.max(0, 1 - Math.pow(ex * ex + ey * ey, 2));
      const p = (Math.pow(contrast, 1.4) * 0.85 + Math.min(1, gx * 5) * 0.4) * vig;
      if (Math.random() > p) continue;
      const r = d[idx * 4], g = d[idx * 4 + 1], b = d[idx * 4 + 2];
      const boost = 1.25 + 0.4 * l;
      pts.push([(x - W / 2) * scale, -l * 0.9 + (Math.random() - 0.5) * 0.08, -(y - H / 2) * scale, Math.min(255, r * boost + 20), Math.min(255, g * boost + 25), Math.min(255, b * boost + 45)]);
    }
    if (pts.length < NP * 0.5) throw new Error('sparse');
    while (pts.length < NP) pts.push(pts[pts.length % 97]);
    return pts;
  })();
  portraitCache[title] = p;
  p.catch(() => { portraitCache[title] = Promise.reject(new Error('failed')); portraitCache[title].catch(() => { }); });
  return p;
}
// prefetch portraits in the background
scenes.filter(s => s.portrait).forEach((s, i) => setTimeout(() => loadPortrait(s.portrait).then(pts => s.pts = pts).catch(() => s.failed = true), 400 + i * 350));
scenes.forEach(s => { if (s.portrait) s.build = () => { for (let i = 0; i < NP; i++) { const p = s.pts[i]; T[i * 3] = p[0]; T[i * 3 + 1] = p[1]; T[i * 3 + 2] = p[2]; TCol[i * 3] = p[3]; TCol[i * 3 + 1] = p[4]; TCol[i * 3 + 2] = p[5]; } }; });

/* ---------- state ---------- */
let mode = 'home';         // 'home' | 'ambient'
let si = 0, cur = scenes[0], sceneStart = 0, morphStart = 0, morphFrom = null;
const HOLD = 7.5, MORPH = 2.2;
let mouse = { x: -1e4, y: -1e4, nx: 0, ny: 0, sx: 0, sy: 0, inside: false };
let shock = null;
let axesAlpha = 1, worldAlpha = 1, camDist = 1, camDistT = 1;
let caption = null, dots = null;

function available(s) { return !s.portrait || (s.pts && !s.failed); }
function setScene(s, now) {
  cur = s; morphStart = now; sceneStart = now;
  for (let i = 0; i < NP; i++) delay[i] = Math.random() * 0.6;
  s.build(now);
  updateCaption();
}
function next(now, dir = 1) {
  let k = si;
  for (let n = 0; n < scenes.length; n++) { k = (k + dir + scenes.length) % scenes.length; if (available(scenes[k])) break; }
  si = k; setScene(scenes[si], now);
}
function updateCaption() {
  if (!caption) return;
  if (mode !== 'home') return;
  caption.classList.remove('show');
  clearTimeout(updateCaption.t);
  updateCaption.t = setTimeout(() => {
    caption.innerHTML = `<div class="cap-kicker">${cur.portrait ? 'Mathematician' : 'Surface'} · ${String(si + 1).padStart(2, '0')}/${scenes.length}</div><div class="cap-name">${cur.name}</div><div class="cap-sub">${katex && !cur.portrait ? katex.renderToString(cur.sub, { throwOnError: false }) : cur.sub.replace(/\\[a-z]+\{?|[{}]/g, m => m === '\\dfrac{' || m === '\\displaystyle' ? '' : '')}</div>`;
    if (cur.portrait && katex) caption.querySelector('.cap-sub').innerHTML = cur.sub.split('·')[0] + '· ' + katex.renderToString(cur.sub.split('·')[1] || '', { throwOnError: false });
    caption.classList.add('show');
    if (dots) dots.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === si));
  }, 350);
}

/* ---------- camera / projection ---------- */
let W = 0, H = 0, dpr = 1;
function resize() { dpr = Math.min(devicePixelRatio || 1, 1.75); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; }
addEventListener('resize', resize); resize();
addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.nx = e.clientX / W * 2 - 1; mouse.ny = e.clientY / H * 2 - 1; mouse.inside = true; }, { passive: true });
document.addEventListener('pointerleave', () => { mouse.inside = false; mouse.x = mouse.y = -1e4; });
cv.addEventListener('pointerdown', e => { shock = { x: e.clientX, y: e.clientY, t: 0 }; });

let yaw = 0, pitch = 0.32;
function project(x, y, z, out, cyw, syw, cp, sp, s, D, cx, cy) {
  const x1 = x * cyw - y * syw, y1 = x * syw + y * cyw;
  const sx = x1, sy = y1 * sp + z * cp, near = -y1 * cp + z * sp;
  const f = D / (D - near);
  out[0] = cx + sx * s * f; out[1] = cy - sy * s * f; out[2] = f;
}

/* ---------- main loop ---------- */
let last = performance.now(), acc = 0, t0 = performance.now() / 1000;
const tmp = [0, 0, 0];
setScene(scenes[0], 0);
function frame(nowMs) {
  requestAnimationFrame(frame);
  const now = nowMs / 1000 - t0, dt = Math.min(0.05, (nowMs - last) / 1000);
  if (document.hidden) { last = nowMs; return; }
  // throttle when ambient
  if (mode === 'ambient') { acc += nowMs - last; last = nowMs; if (acc < 33) return; acc = 0; } else last = nowMs;
  const fdt = mode === 'ambient' ? 0.033 : dt;

  if (mode === 'home' && now - sceneStart > HOLD + MORPH) next(now);
  if (cur.animated && now - morphStart > 0) cur.build(now);

  // camera
  const targetYaw = (cur.portrait && mode === 'home' ? 0 : Math.sin(now * 0.08) * 0.6 + now * (mode === 'home' ? 0.0 : 0.02)) + mouse.sx * 0.55;
  yaw += (targetYaw - yaw) * Math.min(1, fdt * 1.5);
  mouse.sx += (mouse.nx - mouse.sx) * Math.min(1, fdt * 3); mouse.sy += (mouse.ny - mouse.sy) * Math.min(1, fdt * 3);
  const tPitch = (cur.portrait && mode === 'home' ? 0.05 : 0.38) + mouse.sy * 0.25 + (mode === 'ambient' ? 0.5 : 0);
  pitch += (tPitch - pitch) * Math.min(1, fdt * 1.5);
  camDistT = mode === 'home' ? 1 : 0.85; camDist += (camDistT - camDist) * Math.min(1, fdt * 1.2);
  axesAlpha += ((mode === 'home' ? 1 : 0) - axesAlpha) * Math.min(1, fdt * 2);
  worldAlpha += ((mode === 'home' ? 1 : 0.42) - worldAlpha) * Math.min(1, fdt * 1.6);

  const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const homeOffset = mode === "home" && W > 700 ? W * (W > 1100 ? 0.17 : 0.22) : 0;
  const cx = W / 2 + homeOffset, cy = H / 2 + (mode === 'home' ? 10 : 0);
  const s = Math.min(W, H) / 8.2 * camDist * (mode === 'home' ? 1 : 1.25), D = 14;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#06080f'; ctx.fillRect(0, 0, W, H);
  const gr = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.max(W, H) * 0.75);
  gr.addColorStop(0, `rgba(30,80,90,${0.28 * worldAlpha})`); gr.addColorStop(0.5, 'rgba(14,22,40,0.10)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);

  // axes + floor grid
  if (axesAlpha > 0.01) {
    ctx.lineWidth = 1;
    for (let k = -4; k <= 4; k++) {
      ctx.strokeStyle = `rgba(160,175,230,${0.06 * axesAlpha})`;
      ctx.beginPath(); project(k, -4, -2.4, tmp, cyw, syw, cp, sp, s, D, cx, cy); ctx.moveTo(tmp[0], tmp[1]); project(k, 4, -2.4, tmp, cyw, syw, cp, sp, s, D, cx, cy); ctx.lineTo(tmp[0], tmp[1]); ctx.stroke();
      ctx.beginPath(); project(-4, k, -2.4, tmp, cyw, syw, cp, sp, s, D, cx, cy); ctx.moveTo(tmp[0], tmp[1]); project(4, k, -2.4, tmp, cyw, syw, cp, sp, s, D, cx, cy); ctx.lineTo(tmp[0], tmp[1]); ctx.stroke();
    }
    const axes = [[[4.2, 0, 0], '255,143,163', 'x'], [[0, 4.2, 0], '126,226,143', 'y'], [[0, 0, 3.4], '122,162,255', 'z']];
    ctx.font = '500 13px JetBrains Mono, monospace'; ctx.textAlign = 'center';
    for (const [p, c, n] of axes) {
      ctx.strokeStyle = `rgba(${c},${0.55 * axesAlpha})`; ctx.lineWidth = 1.3;
      ctx.beginPath(); project(-p[0], -p[1], -p[2], tmp, cyw, syw, cp, sp, s, D, cx, cy); ctx.moveTo(tmp[0], tmp[1]);
      project(p[0], p[1], p[2], tmp, cyw, syw, cp, sp, s, D, cx, cy); ctx.lineTo(tmp[0], tmp[1]); ctx.stroke();
      ctx.fillStyle = `rgba(${c},${0.9 * axesAlpha})`; ctx.fillText(n, tmp[0] + 8, tmp[1] - 6);
      for (let k = -4; k <= 4; k++) { if (!k) continue; const q = p.map(v => v / 4.2 * k * (n === 'z' ? 0.8 : 1)); project(q[0], q[1], q[2], tmp, cyw, syw, cp, sp, s, D, cx, cy); ctx.fillRect(tmp[0] - 1.5, tmp[1] - 1.5, 3, 3); }
    }
  }

  // particles
  ctx.globalCompositeOperation = 'lighter';
  const mt = now - morphStart;
  const pullR = 110, pullR2 = pullR * pullR;
  if (shock) shock.t += fdt;
  const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
  // portraits on the landing page get bigger, brighter points so the faces read clearly; everything else is unchanged
  const portraitBoost = !!cur.portrait && mode === 'home';
  const alphaBase = (portraitBoost ? 0.95 : 0.75) * worldAlpha;
  for (let i = 0; i < NP; i++) {
    const i3 = i * 3;
    const k = ease((mt - delay[i]) / MORPH);
    const rate = k >= 1 ? 0.25 : Math.min(1, fdt * (2 + 6 * k));
    P[i3] += (T[i3] - P[i3]) * rate; P[i3 + 1] += (T[i3 + 1] - P[i3 + 1]) * rate; P[i3 + 2] += (T[i3 + 2] - P[i3 + 2]) * rate;
    Col[i3] += (TCol[i3] - Col[i3]) * rate; Col[i3 + 1] += (TCol[i3 + 1] - Col[i3 + 1]) * rate; Col[i3 + 2] += (TCol[i3 + 2] - Col[i3 + 2]) * rate;
    // wobble mid-morph for an organic feel
    const wob = (1 - k) * k * 1.4;
    project(P[i3] + wob * Math.sin(seed[i] * 40 + now), P[i3 + 1] + wob * Math.cos(seed[i] * 31 + now), P[i3 + 2], tmp, cyw, syw, cp, sp, s, D, cx, cy);
    let px = tmp[0], py = tmp[1];
    // cursor push (spring in screen space)
    const i2 = i * 2;
    const dx = px + Off[i2] - mouse.x, dy = py + Off[i2 + 1] - mouse.y, d2 = dx * dx + dy * dy;
    if (d2 < pullR2 && mode === 'home') { const d = Math.sqrt(d2) + 0.01, f = (1 - d / pullR) * 900 * fdt; OffV[i2] += dx / d * f; OffV[i2 + 1] += dy / d * f; }
    if (shock) { const sx = px - shock.x, sy = py - shock.y, d = Math.hypot(sx, sy) + 0.01, wave = shock.t * 900; if (Math.abs(d - wave) < 40) { const f = (1 - Math.abs(d - wave) / 40) * 260 * fdt * Math.max(0, 1 - shock.t); OffV[i2] += sx / d * f * 8; OffV[i2 + 1] += sy / d * f * 8; } }
    OffV[i2] += -Off[i2] * 8 * fdt; OffV[i2 + 1] += -Off[i2 + 1] * 8 * fdt;
    OffV[i2] *= 0.9; OffV[i2 + 1] *= 0.9;
    Off[i2] += OffV[i2] * fdt * 10; Off[i2 + 1] += OffV[i2 + 1] * fdt * 10;
    px += Off[i2]; py += Off[i2 + 1];
    if (px < -5 || py < -5 || px > W + 5 || py > H + 5) continue;
    const sz = portraitBoost ? Math.max(1.1, 2.2 * tmp[2]) : Math.max(0.7, 1.6 * tmp[2] * 1.05);
    const a = Math.min(1, portraitBoost ? alphaBase * (0.45 + 0.65 * tmp[2]) : alphaBase * (0.55 + 0.45 * tmp[2]));
    ctx.fillStyle = `rgba(${Col[i3] | 0},${Col[i3 + 1] | 0},${Col[i3 + 2] | 0},${a.toFixed(2)})`;
    ctx.fillRect(px - sz / 2, py - sz / 2, sz, sz);
  }
  if (shock && shock.t > 1.2) shock = null;
}
requestAnimationFrame(frame);

/* ---------- public API ---------- */
export const World = {
  setMode(m) {
    if (m === mode) return;
    mode = m;
    const now = performance.now() / 1000 - t0;
    if (m === 'ambient') { setScene(ambient, now); if (caption) caption.classList.remove('show'); }
    else { setScene(available(scenes[si]) ? scenes[si] : scenes[0], now); }
  },
  attach(capEl, dotsEl) {
    caption = capEl; dots = dotsEl;
    if (dots) {
      dots.innerHTML = scenes.map((s, i) => `<button title="${s.name}" aria-label="${s.name}"></button>`).join('');
      dots.querySelectorAll('button').forEach((b, i) => b.onclick = () => { if (!available(scenes[i])) return; si = i; setScene(scenes[i], performance.now() / 1000 - t0); });
    }
    updateCaption();
  },
  next() { next(performance.now() / 1000 - t0); },
  prev() { next(performance.now() / 1000 - t0, -1); },
};
