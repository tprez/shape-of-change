/* Lesson films: Multiple Integrals, Vector Fields & Line Integrals, Green/Stokes/Divergence (Calculus III, lessons 6–8).
   Format: docs/FILM_SPEC.md. All TeX is written with String.raw, so backslashes are single. */
import { CJ, R } from '../core.js';

(function () {
  const R = String.raw;
  const PI = Math.PI, TAU = 2 * Math.PI;
  const r4 = v => Math.round(v * 1e4) / 1e4;

  /* ---------- helpers ---------- */
  // Linear keyframes sampling fn(t) from t0 to t1 (for motion along curves).
  function kf(t0, t1, fn, dt = 0.25) {
    const k = [];
    const n = Math.max(1, Math.ceil((t1 - t0) / dt));
    for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n; k.push([r4(t), fn(t)]); }
    return { k, ease: 'linear' };
  }
  const roundPt = p => p.map(r4);

  // Midpoint Riemann prisms for f over [0,2]x[0,2].
  const fBowl = (x, y) => 4 - x * x / 2 - y * y / 2;
  function prisms(n, color, at, grow) {
    const d = 2 / n, g = Math.min(0.03, d * 0.08), out = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x0 = i * d, y0 = j * d, h = fBowl(x0 + d / 2, y0 + d / 2);
      out.push({ type: 'box3d', box: [x0 + g, x0 + d - g, y0 + g, y0 + d - g, 0, r4(h)], color, opacity: 0.55, at, grow });
    }
    return out;
  }
  // A slice of the bowl solid at fixed x = a (0 <= y <= 2, 0 <= z <= f).
  function slice(a, color, at, grow, opacity) {
    return { type: 'psurface', x: String(a), y: '2*u', z: `v*(${r4(4 - a * a / 2)}-2*u^2)`, u: [0, 1], v: [0, 1], n: 14, color, opacity: opacity ?? 0.55, at, grow };
  }

  // Polar rectangle r in [r0, r0+0.5], theta in [pi/6, pi/3], as a polygon.
  function polarPatch(r0) {
    const pts = [], a = PI / 6, b = PI / 3, m = 6;
    for (let i = 0; i <= m; i++) { const th = a + (b - a) * i / m; pts.push(roundPt([(r0 + 0.5) * Math.cos(th), (r0 + 0.5) * Math.sin(th)])); }
    for (let i = m; i >= 0; i--) { const th = a + (b - a) * i / m; pts.push(roundPt([r0 * Math.cos(th), r0 * Math.sin(th)])); }
    return pts;
  }

  // Cells of the rectangle 1<=r<=2, 0<=theta<=pi/2, morphing from the r-theta plane to the xy-plane.
  function jacobianCells(t0, t1) {
    const out = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const ra = 1 + 0.25 * i, rb = ra + 0.25, ta = j * PI / 8, tb = ta + PI / 8, rt = [];
      for (let k = 0; k <= 2; k++) rt.push([ra + (rb - ra) * k / 2, ta]);
      for (let k = 1; k <= 4; k++) rt.push([rb, ta + (tb - ta) * k / 4]);
      for (let k = 1; k <= 2; k++) rt.push([rb - (rb - ra) * k / 2, tb]);
      for (let k = 1; k <= 3; k++) rt.push([ra, tb - (tb - ta) * k / 4]);
      const xy = rt.map(([r, th]) => roundPt([r * Math.cos(th), r * Math.sin(th)]));
      const hi = j === 2 && (i === 0 || i === 3);
      out.push({ type: 'poly', points: { k: [[t0, rt.map(roundPt)], [t1, xy]] }, color: hi ? (i === 0 ? 'violet' : 'amber') : 'u', opacity: hi ? 0.55 : 0.1, at: 0.6 });
    }
    return out;
  }

  // A two-bladed paddle wheel centred at c(t), turning at omega rad/s, between t0 and t1.
  function paddle(c, L, omega, t0, t1, color, at) {
    const blade = phase => [
      kf(t0, t1, t => { const p = c(t), a = omega * (t - t0) + phase; return roundPt([p[0] - L * Math.cos(a), p[1] - L * Math.sin(a)]); }),
      kf(t0, t1, t => { const p = c(t), a = omega * (t - t0) + phase; return roundPt([p[0] + L * Math.cos(a), p[1] + L * Math.sin(a)]); }),
    ];
    return [0, PI / 2].map(ph => { const [A, B] = blade(ph); return { type: 'line', from: A, to: B, color, width: 4, at }; });
  }

  // Green's theorem: 3x2 unit cells, each with 4 counterclockwise arrows; inside ones cancel.
  function greenArrows(tStart, tCancel) {
    const out = [], e = 0.14;
    let c = 0;
    for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++, c++) {
      const t = tStart + 0.45 * c;
      const sides = [
        { from: [i + 0.2, j + e], to: [i + 0.8, j + e], inner: j > 0 },          // bottom, left to right
        { from: [i + 1 - e, j + 0.2], to: [i + 1 - e, j + 0.8], inner: i < 2 },  // right, upward
        { from: [i + 0.8, j + 1 - e], to: [i + 0.2, j + 1 - e], inner: j < 1 },  // top, right to left
        { from: [i + e, j + 0.8], to: [i + e, j + 0.2], inner: i > 0 },          // left, downward
      ];
      sides.forEach(s => out.push({ type: 'arrow', from: s.from, to: s.to, width: 2, color: s.inner ? 'violet' : 'u', trace: [t, t + 0.6], at: s.inner ? [t, tCancel] : t }));
    }
    return out;
  }

  /* ================================================================== */
  /* Multiple Integrals                                                   */
  /* ================================================================== */
  const P_sph = [0.7071, 1.2247, 1.4142];   // rho = 2, phi = pi/4, theta = pi/3
  const wedge = (at) => [
    { type: 'psurface', x: '(1+0.5*u)*cos(0.2+0.4*v)', y: '(1+0.5*u)*sin(0.2+0.4*v)', z: '0.9', u: [0, 1], v: [0, 1], n: 6, color: 'amber', opacity: 0.7, at },
    { type: 'psurface', x: '(1+0.5*u)*cos(0.2+0.4*v)', y: '(1+0.5*u)*sin(0.2+0.4*v)', z: '0.5', u: [0, 1], v: [0, 1], n: 6, color: 'amber', opacity: 0.7, at },
    { type: 'psurface', x: '1.5*cos(0.2+0.4*v)', y: '1.5*sin(0.2+0.4*v)', z: '0.5+0.4*u', u: [0, 1], v: [0, 1], n: 6, color: 'amber', opacity: 0.7, at },
    { type: 'psurface', x: 'cos(0.2+0.4*v)', y: 'sin(0.2+0.4*v)', z: '0.5+0.4*u', u: [0, 1], v: [0, 1], n: 6, color: 'amber', opacity: 0.7, at },
  ];

  CJ.addFilm('multiple', {
    title: 'Multiple Integrals, in motion',
    scenes: [
      {
        title: 'Adding up volumes', kind: 'title', dur: 8,
        kicker: 'Calculus III · Lesson 6 · Film', heading: 'Multiple Integrals', sub: 'Volumes under surfaces, one slice at a time.',
        captions: [[0.4, R`Area under a curve came from thin rectangles. Volume under a surface comes from thin boxes.`], [4.4, R`Adding them up gives the double integral.`]],
      },
      {
        title: 'Volume under a surface', kind: '3d', dur: 37, range: 2.6, zScale: 0.6,
        camera: { yaw: -0.75, pitch: 0.45, zoom: 1.05, spin: 0.04 },
        keys: [{ at: 27.5, label: 'The double integral' }],
        captions: [
          [0, R`In Calc I, area came from thin rectangles. Now we want the volume under a surface $z = f(x,y)$.`],
          [5.5, R`Here is $f(x,y) = 4 - \dfrac{x^2}{2} - \dfrac{y^2}{2}$ over the square $0 \le x \le 2$, $0 \le y \le 2$.`, "Here is f of x y equals 4, minus x squared over 2, minus y squared over 2, over the square from 0 to 2 on each side."],
          [11, R`Chop the square into four small squares. On each, build a box as tall as the surface at its center.`],
          [17, R`Four boxes give a volume of $11$. Sixteen thinner boxes give $10.75$.`],
          [22.5, R`Sixty-four boxes give $10.6875$. The sums are settling down toward one number.`],
          [27.5, R`In the limit, the sum of height times $\Delta A$ becomes the double integral $\iint_R f(x,y)\,dA$.`, "In the limit, the sum of height times delta eigh becomes the double integral of f over R."],
          [32, R`Here the exact volume is $\dfrac{32}{3} \approx 10.667$.`],
        ],
        items: [
          { type: 'seg3d', from: [0, 0, 0], to: [2, 0, 0], color: 'amber', trace: [0.8, 2] },
          { type: 'seg3d', from: [2, 0, 0], to: [2, 2, 0], color: 'amber', trace: [1.6, 2.8] },
          { type: 'seg3d', from: [2, 2, 0], to: [0, 2, 0], color: 'amber', trace: [2.4, 3.6] },
          { type: 'seg3d', from: [0, 2, 0], to: [0, 0, 0], color: 'amber', trace: [3.2, 4.4] },
          { type: 'surface', f: '4-x^2/2-y^2/2', domain: [0, 2, 0, 2], grow: [5.5, 9.5], n: 24, opacity: 0.45 },
          ...prisms(2, 'blue', [11, 17.2], [11.4, 13.4]),
          ...prisms(4, 'violet', [17, 22.7], [17.3, 19.3]),
          ...prisms(8, 'u', [22.5, 37], [22.8, 24.8]),
          { type: 'tex', tex: R`4 \text{ boxes: } 11`, pos: [0.84, 0.3], color: 'blue', at: [13, 17.2] },
          { type: 'tex', tex: R`16 \text{ boxes: } 10.75`, pos: [0.84, 0.3], color: 'violet', at: [19, 22.7] },
          { type: 'tex', tex: R`64 \text{ boxes: } 10.6875`, pos: [0.84, 0.3], color: 'u', at: 24.5 },
          { type: 'tex', tex: R`\iint_R f\,dA=\lim_{n\to\infty}\sum_{i}\sum_{j} f(x_i^*,y_j^*)\,\Delta A`, pos: [0.5, 0.11], size: 'lg', at: 27.5 },
          { type: 'tex', tex: R`V=\dfrac{32}{3}\approx 10.667`, pos: [0.84, 0.42], color: 'amber', at: 32 },
        ],
      },
      {
        title: 'Slicing the solid', kind: '3d', dur: 32, range: 2.6, zScale: 0.6,
        camera: { yaw: -0.45, pitch: 0.4, zoom: 1.05, spin: 0.03 },
        keys: [{ at: 26, label: "Fubini's theorem" }],
        captions: [
          [0, R`How do we get $\dfrac{32}{3}$ without boxes? Slice the solid like a loaf of bread.`],
          [5, R`Freeze $x$. The slice at that $x$ is a flat region under $z = f(x,y)$, with $y$ running from $0$ to $2$.`],
          [11, R`Its area is $A(x) = \int_0^2 f(x,y)\,dy$, an ordinary single integral with $x$ held constant.`, "Its area, eigh of x, is the integral of f in y from 0 to 2: an ordinary single integral with x held constant."],
          [16.5, R`At $x = 1$, the slice has area $A(1) = \dfrac{17}{3}$.`],
          [21, R`Slice area times thickness, added up across: $V = \int_0^2 A(x)\,dx$.`],
          [26, R`Fubini’s theorem: on a rectangle you may slice either way, $x$ first or $y$ first, and get the same volume.`],
        ],
        items: [
          { type: 'surface', f: '4-x^2/2-y^2/2', domain: [0, 2, 0, 2], n: 24, opacity: 0.2 },
          ...[0.25, 0.75, 1.25, 1.75].map((a, k) => slice(a, 'u', [5.5 + k, 16.2], [5.6 + k, 6.8 + k])),
          slice(1, 'amber', [16.5, 21], [16.7, 18.2], 0.75),
          { type: 'tex', tex: R`A(1)=\tfrac{17}{3}`, xyz: [1, 2.5, 2.6], color: 'amber', at: [17.5, 21] },
          ...[0, 1, 2, 3, 4, 5, 6, 7].map(k => slice(0.125 + 0.25 * k, k % 2 ? 'violet' : 'u', 21, [21.3 + 0.4 * k, 22 + 0.4 * k], 0.45)),
          { type: 'tex', tex: R`A(x)=\int_0^2 f(x,y)\,dy`, pos: [0.5, 0.11], size: 'lg', at: [11, 20.8] },
          { type: 'tex', tex: R`V=\int_0^2 A(x)\,dx`, pos: [0.5, 0.11], size: 'lg', at: [21, 25.8] },
          { type: 'tex', tex: R`\int_a^b\!\!\int_c^d f\,dy\,dx=\int_c^d\!\!\int_a^b f\,dx\,dy`, pos: [0.5, 0.11], size: 'lg', at: 26 },
        ],
      },
      {
        title: 'Inside out', kind: 'board', dur: 29, heading: 'Iterated integrals',
        lines: [
          [1, R`\int_0^2\!\!\int_0^2\Big(4-\dfrac{x^2}{2}-\dfrac{y^2}{2}\Big)\,dy\,dx`, 'inside out'],
          [6, R`\int_0^2\Big(4-\dfrac{x^2}{2}-\dfrac{y^2}{2}\Big)\,dy=\Big[4y-\dfrac{x^2y}{2}-\dfrac{y^3}{6}\Big]_0^2`, 'x is a constant'],
          [12, R`=8-x^2-\dfrac43=\dfrac{20}{3}-x^2`, 'the slice area A(x)'],
          [17, R`\int_0^2\Big(\dfrac{20}{3}-x^2\Big)\,dx=\dfrac{40}{3}-\dfrac83=\dfrac{32}{3}`, 'add up the slices'],
        ],
        captions: [
          [0, R`Write the volume as an iterated integral and work from the inside out.`],
          [6, R`The inner integral is in $y$, so treat $x$ as a constant and integrate.`],
          [12, R`Plug in $y = 2$ and $y = 0$. What remains is the slice area, $A(x) = \dfrac{20}{3} - x^2$.`],
          [17, R`Then integrate in $x$: $\dfrac{40}{3} - \dfrac{8}{3} = \dfrac{32}{3}$, matching the boxes.`],
          [22.5, R`Inner integral first, outer variables held fixed. That is the whole recipe.`],
        ],
        questions: [{
          at: 28, type: 'num', q: R`Evaluate $\displaystyle\int_0^1\!\!\int_0^2 (x+y)\,dy\,dx$.`, answer: '3',
          explain: R`Inner: $\left[xy + \dfrac{y^2}{2}\right]_0^2 = 2x + 2$. Outer: $\int_0^1 (2x+2)\,dx = 1 + 2 = 3$.`,
        }],
      },
      {
        title: 'Regions that are not rectangles', kind: '2d', dur: 32, view: [-0.4, 1.6, -0.35, 1.25], equal: true,
        captions: [
          [0, R`Most regions are not rectangles. Take the triangle with corners $(0,0)$, $(1,0)$, and $(1,1)$.`],
          [5.5, R`Sweep a vertical line across it. At each $x$, the line enters at $y = 0$ and leaves at $y = x$.`],
          [11.5, R`So the inner limits depend on $x$: $\int_0^1\!\int_0^x f\,dy\,dx$. This is a type I region.`, "So the inner limits depend on x: y from 0 to x, then x from 0 to 1. This is a type one region."],
          [17, R`Or sweep a horizontal line. At height $y$ it enters at $x = y$ and leaves at $x = 1$.`],
          [22.5, R`That gives the type II form: $\int_0^1\!\int_y^1 f\,dx\,dy$.`, "That gives the type two form: x from y to 1 on the inside, then y from 0 to 1."],
          [27, R`Inner limits may be functions. Outer limits must always be constants.`],
        ],
        items: [
          { type: 'poly', points: [[0, 0], [1, 0], [1, 1]], opacity: 0.16, at: 0.6 },
          { type: 'fn', f: 'x', from: 0, to: 1, trace: [0.8, 3.5], label: { text: 'y = x', x: 0.55 } },
          { type: 'line', from: { from: [0.1, 0], to: [0.9, 0], t: [6, 11] }, to: { from: [0.1, 0.1], to: [0.9, 0.9], t: [6, 11] }, color: 'amber', width: 3.2, at: [5.5, 17] },
          { type: 'line', from: { from: [0.15, 0.15], to: [0.85, 0.85], t: [17.5, 22] }, to: { from: [1, 0.15], to: [1, 0.85], t: [17.5, 22] }, color: 'violet', width: 3.2, at: 17 },
          { type: 'tex', tex: R`\text{I: }\int_0^1\!\!\int_0^x f\,dy\,dx`, pos: [0.84, 0.3], color: 'amber', at: 11.5 },
          { type: 'tex', tex: R`\text{II: }\int_0^1\!\!\int_y^1 f\,dx\,dy`, pos: [0.84, 0.46], color: 'violet', at: 22.5 },
        ],
      },
      {
        title: 'Worked example: a triangle', kind: 'board', dur: 30, heading: 'A triangular region',
        lines: [
          [1, R`\iint_R xy\,dA,\qquad R:\ 0\le y\le x\le 1`, 'type I'],
          [5, R`=\int_0^1\!\!\int_0^x xy\,dy\,dx`, 'y from 0 to x'],
          [10, R`\int_0^x xy\,dy = x\cdot\dfrac{x^2}{2}=\dfrac{x^3}{2}`, 'inner, x fixed'],
          [15, R`\int_0^1\dfrac{x^3}{2}\,dx=\dfrac{1}{8}`, 'outer'],
        ],
        captions: [
          [0, R`Integrate $f = xy$ over that triangle.`],
          [5, R`Type I: $x$ runs from $0$ to $1$, and for each $x$, $y$ runs from $0$ to $x$.`],
          [10, R`Inner integral: $\int_0^x xy\,dy = x \cdot \dfrac{x^2}{2}$. The upper limit $x$ goes into the antiderivative.`, "Inner integral: integrating x y in y, from 0 to x, gives x times x squared over 2. The upper limit x goes into the antiderivative."],
          [15, R`Outer integral: $\int_0^1 \dfrac{x^3}{2}\,dx = \dfrac{1}{8}$.`, "Outer integral: x cubed over 2, integrated from 0 to 1, gives one eighth."],
          [19.5, R`If an inner integral looks impossible, like $\int e^{x^2}\,dx$, try reversing the order.`, "If an inner integral looks impossible, like the integral of e to the x squared, try reversing the order."],
          [24, R`Sketch the region first. The sketch hands you the limits either way.`],
        ],
        questions: [{
          at: 29, type: 'mc', q: R`The triangle $0 \le y \le x \le 1$, written as type II with $x$ on the inside, gives which integral?`,
          choices: [R`$\int_0^1\!\int_y^1 f\,dx\,dy$`, R`$\int_0^1\!\int_0^y f\,dx\,dy$`, R`$\int_0^1\!\int_x^1 f\,dx\,dy$`, R`$\int_y^1\!\int_0^1 f\,dx\,dy$`], answer: 0,
          explain: R`At height $y$, a horizontal line enters the triangle at $x = y$ and leaves at $x = 1$; $y$ itself runs from $0$ to $1$. Outer limits must be constants.`,
        }],
      },
      {
        title: 'The polar area element', kind: '2d', dur: 31, view: [-2.6, 2.6, -2.3, 2.3], equal: true,
        keys: [{ at: 21.5, label: 'The extra r' }],
        captions: [
          [0, R`Disks and rings are awkward in $x$ and $y$, but simple in polar: $0 \le r \le 2$, $0 \le \theta \le 2\pi$.`, "Disks and rings are awkward in x and y, but simple in polar: r from 0 to 2, and theta from 0 to 2 pi."],
          [6, R`Cut the disk with circles and rays. The pieces are polar rectangles.`],
          [10.5, R`Each piece has a radial side of length $dr$ and an arc side of length $r\,d\theta$.`],
          [16, R`Slide the piece outward. The same $dr$ and $d\theta$ now cover more area, because the arc grows with $r$.`],
          [21.5, R`So $dA = r\,dr\,d\theta$. Never forget that extra $r$.`],
          [26, R`Every polar double integral carries it: $f(r\cos\theta, r\sin\theta)\,r\,dr\,d\theta$.`, "Every polar double integral carries it: f of r cos theta and r sin theta, times r, d r, d theta."],
        ],
        items: [
          { type: 'circle', c: [0, 0], r: 2, trace: [0.6, 3] },
          ...[0.5, 1, 1.5].map(r => ({ type: 'circle', c: [0, 0], r, color: 'muted', trace: [6, 8] })),
          ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(k => ({ type: 'line', from: [0, 0], to: roundPt([2 * Math.cos(k * PI / 6), 2 * Math.sin(k * PI / 6)]), color: 'muted', width: 1.2, trace: [6.5, 9] })),
          { type: 'poly', points: { k: [[16.3, polarPatch(0.5)], [20.5, polarPatch(1.5)]] }, color: 'amber', opacity: 0.45, at: 10.5 },
          { type: 'tex', tex: R`dr`, xy: [0.78, 0.2], size: 'sm', color: 'amber', at: [11, 16] },
          { type: 'tex', tex: R`r\,d\theta`, xy: [0.9, 0.9], size: 'sm', color: 'amber', at: [11, 16] },
          { type: 'tex', tex: R`dr`, xy: [1.66, 0.66], size: 'sm', color: 'amber', at: 20.5 },
          { type: 'tex', tex: R`r\,d\theta`, xy: [1.62, 1.62], size: 'sm', color: 'amber', at: 20.5 },
          { type: 'tex', tex: R`dA = r\,dr\,d\theta`, pos: [0.86, 0.3], size: 'lg', at: 21.5 },
        ],
      },
      {
        title: 'A paraboloid cap', kind: '3d', dur: 35, range: 2.4, zScale: 0.55,
        camera: { yaw: -0.7, pitch: 0.42, zoom: 1.05, spin: 0.06 },
        captions: [
          [0, R`Find the volume under $z = 4 - x^2 - y^2$ and above the $xy$-plane.`],
          [5, R`The surface meets the floor where $x^2 + y^2 = 4$: a circle of radius $2$. Its shadow is a disk.`],
          [10.5, R`In polar, $x^2 + y^2 = r^2$, so the height is $4 - r^2$ over the disk $0 \le r \le 2$.`, "In polar, x squared plus y squared is r squared, so the height is 4 minus r squared, over the disk where r runs from 0 to 2."],
          [16, R`Set up: $V = \int_0^{2\pi}\!\int_0^2 (4 - r^2)\,r\,dr\,d\theta$. Note the extra $r$.`, "Set up: V is the integral from 0 to 2 pi, of the integral from 0 to 2, of 4 minus r squared, times r, d r d theta. Note the extra r."],
          [22, R`Inner: $\left[2r^2 - \dfrac{r^4}{4}\right]_0^2 = 8 - 4 = 4$.`, "Inner: 2 r squared minus r to the fourth over 4, from 0 to 2, gives 8 minus 4, which is 4."],
          [27, R`Outer: $\int_0^{2\pi} 4\,d\theta = 8\pi$. The volume is $8\pi \approx 25.1$.`],
        ],
        items: [
          { type: 'psurface', x: 'u*cos(v)', y: 'u*sin(v)', z: '4-u^2', u: [0, 2], v: [0, TAU], grow: [0.6, 4.5], opacity: 0.55 },
          { type: 'curve3d', x: '2*cos(t)', y: '2*sin(t)', z: '0', t: [0, TAU], trace: [5, 7.5], color: 'amber' },
          { type: 'psurface', x: 'u*cos(v)', y: 'u*sin(v)', z: '0', u: [0, 2], v: [0, TAU], grow: [7, 9.5], color: 'amber', opacity: 0.22, at: 7 },
          { type: 'seg3d', from: [0, 0, 0], to: [1.4142, 1.4142, 0], color: 'violet', trace: [10.5, 12], label: 'r', at: 10.5 },
          { type: 'seg3d', from: [1, 0, 0], to: [1, 0, 3], color: 'blue', trace: [12, 14], at: 12 },
          { type: 'tex', tex: R`4-r^2`, xyz: [1.2, 0, 2.2], size: 'sm', color: 'blue', at: 13 },
          { type: 'tex', tex: R`V=\int_0^{2\pi}\!\!\int_0^2(4-r^2)\,r\,dr\,d\theta`, pos: [0.5, 0.11], size: 'lg', at: 16 },
          { type: 'tex', tex: R`\int_0^2(4r-r^3)\,dr=4`, pos: [0.84, 0.3], at: [22, 26.8] },
          { type: 'tex', tex: R`V=8\pi`, pos: [0.84, 0.3], size: 'lg', color: 'amber', at: 27 },
        ],
        questions: [{
          at: 34, type: 'num', q: R`Find the volume under $z = 1 - x^2 - y^2$ and above the $xy$-plane.`, answer: 'pi/2',
          explain: R`The shadow is the unit disk. $\int_0^{2\pi}\!\int_0^1 (1 - r^2)\,r\,dr\,d\theta = 2\pi\left(\dfrac12 - \dfrac14\right) = \dfrac{\pi}{2}$.`,
        }],
      },
      {
        title: 'Cylindrical and spherical', kind: '3d', dur: 39, range: 2.2,
        camera: { yaw: -0.55, pitch: 0.38, zoom: 1.05, spin: 0.04 },
        keys: [{ at: 32, label: 'Spherical volume element' }],
        captions: [
          [0, R`A triple integral $\iiint_E f\,dV$ adds $f$ over a solid. With $f = 1$ it gives volume; with a density, mass.`, "A triple integral adds f over a solid E. With f equal to 1 it gives volume; with a density, mass."],
          [6, R`For round solids, change coordinates. Cylindrical: polar $r$ and $\theta$ in the floor, plus the height $z$.`],
          [12, R`A small cylindrical block has volume $dV = r\,dz\,dr\,d\theta$: the polar $r$ again, times $dz$.`],
          [17.5, R`Spherical: $\rho$ is the distance from the origin, and $\varphi$ is the angle down from the $z$-axis.`],
          [23, R`$\theta$ is the same angle as before. Then $x = \rho\sin\varphi\cos\theta$, $y = \rho\sin\varphi\sin\theta$, $z = \rho\cos\varphi$.`],
          [29, R`Here is the factor to remember.`],
          [32, R`In spherical coordinates, $dV = \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$.`, "In spherical coordinates, d V equals rho squared sine phi, d rho, d phi, d theta."],
        ],
        items: [
          { type: 'box3d', box: [-1, 1, -1, 1, 0, 1.2], grow: [0.6, 2.5], color: 'blue', opacity: 0.18, at: [0, 6] },
          { type: 'box3d', box: [0.2, 0.5, 0.2, 0.5, 0.4, 0.7], color: 'amber', opacity: 0.85, at: [2.5, 6] },
          { type: 'point3d', p: P_sph, label: 'P', color: 'white', at: 6 },
          { type: 'seg3d', from: [0, 0, 0], to: [P_sph[0], P_sph[1], 0], color: 'violet', label: 'r', trace: [6.5, 8], at: [6, 17.2] },
          { type: 'seg3d', from: [P_sph[0], P_sph[1], 0], to: P_sph, color: 'blue', label: 'z', trace: [8, 9.5], at: [6, 17.2] },
          { type: 'curve3d', x: '0.6*cos(t)', y: '0.6*sin(t)', z: '0', t: [0, PI / 3], trace: [9.5, 11], color: 'good', at: 9.5 },
          { type: 'tex', tex: R`\theta`, xyz: [1.05, 0.5, -0.05], size: 'sm', color: 'good', at: [10.5, 20.5] },
          { type: 'psurface', x: '1.4142*cos(v)', y: '1.4142*sin(v)', z: '2*u', u: [0, 1], v: [0, TAU], grow: [6.5, 10], color: 'violet', opacity: 0.12, at: [6, 17.2] },
          ...wedge([12, 17.2]),
          { type: 'tex', tex: R`dV = r\,dz\,dr\,d\theta`, pos: [0.84, 0.28], size: 'lg', at: [12.5, 17.2] },
          { type: 'seg3d', from: [0, 0, 0], to: P_sph, color: 'amber', label: 'ρ', trace: [18, 19.5], at: 17.5 },
          { type: 'curve3d', x: '0.8*sin(t)*0.5', y: '0.8*sin(t)*0.866', z: '0.8*cos(t)', t: [0, PI / 4], trace: [20, 21.5], color: 'amber', at: 20 },
          { type: 'tex', tex: R`\varphi`, xyz: [0.15, 0.3, 1.3], size: 'sm', color: 'amber', at: 21 },
          { type: 'seg3d', from: [P_sph[0], P_sph[1], 0], to: P_sph, color: 'muted', dash: [4, 4], at: 17.5 },
          { type: 'psurface', x: '2*sin(u)*cos(v)', y: '2*sin(u)*sin(v)', z: '2*cos(u)', u: [0, PI], v: [0, TAU], grow: [23.5, 28], opacity: 0.1, n: 22, at: 23 },
          { type: 'tex', tex: R`dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta`, pos: [0.5, 0.1], size: 'lg', at: 32 },
        ],
      },
      {
        title: 'Volume of a ball', kind: 'board', dur: 30, heading: 'A ball of radius a',
        lines: [
          [1, R`V=\int_0^{2\pi}\!\!\int_0^{\pi}\!\!\int_0^a\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta`, 'a ball is a box in ρ, φ, θ'],
          [10, R`=\Big(\int_0^a\rho^2\,d\rho\Big)\Big(\int_0^\pi\sin\varphi\,d\varphi\Big)\Big(\int_0^{2\pi}d\theta\Big)`, 'the integrals separate'],
          [14.5, R`=\dfrac{a^3}{3}\cdot 2\cdot 2\pi`, ''],
          [18.5, R`=\dfrac43\pi a^3`, 'the familiar formula'],
        ],
        captions: [
          [0, R`Use spherical coordinates to find the volume of a ball of radius $a$.`],
          [4.5, R`The ball is $0 \le \rho \le a$, $0 \le \varphi \le \pi$, $0 \le \theta \le 2\pi$: constant limits, like a box.`, "The ball is rho from 0 to eigh, phi from 0 to pi, theta from 0 to 2 pi: constant limits, like a box."],
          [10, R`The limits are constants and the integrand is a product, so the three integrals separate.`],
          [14.5, R`They give $\dfrac{a^3}{3}$, then $2$, then $2\pi$.`],
          [18.5, R`Multiply: $V = \dfrac43\pi a^3$. The formula from geometry class, now derived.`],
          [23.5, R`Cylindrical suits cylinders and paraboloids; spherical suits balls and cones.`],
        ],
        questions: [{
          at: 29, type: 'num', q: R`Using the same setup, find the volume of a ball of radius $3$.`, answer: '36pi',
          explain: R`$\dfrac{3^3}{3}\cdot 2\cdot 2\pi = 9\cdot 4\pi = 36\pi$, which matches $\dfrac43\pi(3)^3$.`,
        }],
      },
      {
        title: 'Where the r comes from', kind: '2d', dur: 28, view: [-0.5, 2.7, -0.4, 2.3], equal: true,
        captions: [
          [0, R`Why the extra $r$? Start in the $r\theta$-plane, $r$ across and $\theta$ up, with $1 \le r \le 2$ and $0 \le \theta \le \dfrac{\pi}{2}$.`, "Why the extra r? Start in the r theta plane, r across and theta up, with r from 1 to 2 and theta from 0 to pi over 2."],
          [6, R`Every small cell there has the same size: $\Delta r$ by $\Delta\theta$.`],
          [10, R`Now apply $x = r\cos\theta$, $y = r\sin\theta$, and watch the rectangle bend into a quarter ring.`, "Now apply x equals r cos theta, y equals r sin theta, and watch the rectangle bend into a quarter ring."],
          [16, R`Cells farther out get stretched more. A small cell at radius $r$ has area about $r\,\Delta r\,\Delta\theta$.`],
          [22, R`Every change of variables stretches tiny areas by some factor. That factor is the Jacobian.`],
        ],
        items: [
          ...jacobianCells(10.5, 15.5),
          { type: 'tex', tex: R`(r,\theta)\text{-plane}`, pos: [0.85, 0.22], color: 'muted', at: [0.6, 10.3] },
          { type: 'tex', tex: R`(x,y)=(r\cos\theta,\;r\sin\theta)`, pos: [0.85, 0.22], at: 10 },
          { type: 'tex', tex: R`\text{area}\approx r\,\Delta r\,\Delta\theta`, pos: [0.85, 0.36], color: 'amber', at: 16 },
        ],
      },
      {
        title: 'The Jacobian', kind: 'board', dur: 28, heading: 'Change of variables',
        lines: [
          [1, R`dA=\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|du\,dv`, 'stretch factor'],
          [6.5, R`\dfrac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}\cos\theta & -r\sin\theta\\ \sin\theta & r\cos\theta\end{vmatrix}`, 'polar'],
          [12, R`=r\cos^2\theta+r\sin^2\theta=r`, 'the extra r'],
          [17, R`\text{spherical: }\ \rho^2\sin\varphi`, 'same idea, 3 by 3'],
        ],
        captions: [
          [0, R`For a change of variables $x(u,v)$, $y(u,v)$, tiny areas scale by the absolute value of the Jacobian determinant.`],
          [6.5, R`For polar coordinates, the partial derivatives of $x$ and $y$ fill a 2 by 2 determinant.`],
          [12, R`It works out to $r\cos^2\theta + r\sin^2\theta = r$. That is the extra $r$.`, "It works out to r cos squared theta plus r sin squared theta, which is r. That is the extra r."],
          [17, R`The same computation with three variables produces $\rho^2\sin\varphi$ for spherical coordinates.`, "The same computation with three variables produces rho squared sine phi for spherical coordinates."],
          [22, R`It is the multivariable version of $dx = g'(u)\,du$ from u-substitution.`],
        ],
        questions: [{
          at: 27, type: 'mc', q: R`What does the absolute value of the Jacobian determinant measure?`,
          choices: ['How much the change of variables stretches tiny areas', 'The slope of the boundary curve', 'The average value of $f$ over the region', 'How many variables are being changed'], answer: 0,
          explain: R`$dA = \left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$: it is the local area-scaling factor. For polar coordinates it is $r$.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 22, heading: 'What to remember',
        lines: [
          [0.8, R`\iint_R f\,dA=\lim\sum\sum f\,\Delta A`, 'volume under a surface'],
          [4.5, R`\int_a^b\!\!\int_{g_1(x)}^{g_2(x)} f\,dy\,dx`, 'inside out; outer limits constant'],
          [8.5, R`dA=r\,dr\,d\theta`, 'polar'],
          [12, R`dV=r\,dz\,dr\,d\theta,\qquad dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta`, 'cylindrical, spherical'],
        ],
        captions: [
          [0, R`A double integral adds height times area: the volume under a surface.`],
          [4.5, R`Compute it one variable at a time, inside out, with limits read from a sketch.`],
          [8.5, R`Round regions go polar, with the extra $r$.`],
          [12, R`Round solids go cylindrical or spherical, and the Jacobian explains every extra factor.`],
          [16.5, R`Next, we integrate along curves instead of over regions: vector fields and line integrals.`],
        ],
      },
    ],
  });

  /* ================================================================== */
  /* Vector Fields & Line Integrals                                       */
  /* ================================================================== */
  // Work scene: walk r(s) = (s, s^2/2 - 1.5), s from -2 to 2, during [8, 20].
  const sOf = t => -2 + 4 * (t - 8) / 12;
  const workPos = s => [s, s * s / 2 - 1.5];
  const workF = s => { const [x, y] = workPos(s); return [-y, x]; };
  const workProj = s => { const F = workF(s), d = [1, s], k = (F[0] * d[0] + F[1] * d[1]) / (1 + s * s); return [k * d[0], k * d[1]]; };
  const SC = 0.5;

  CJ.addFilm('fields', {
    title: 'Vector Fields & Line Integrals, in motion',
    scenes: [
      {
        title: 'Arrows everywhere', kind: 'title', dur: 9,
        kicker: 'Calculus III · Lesson 7 · Film', heading: 'Vector Fields & Line Integrals', sub: 'Arrows everywhere, and the work they do along a path.',
        captions: [[0.4, R`Wind on a weather map has a direction and a strength at every point.`], [4.6, R`Today: fields of arrows, and how to add them up along a path.`]],
      },
      {
        title: 'A field of arrows', kind: '2d', dur: 31, view: [-4, 4, -3, 3], equal: true,
        captions: [
          [0, R`A vector field assigns an arrow to every point: $\mathbf{F}(x,y) = \langle P(x,y), Q(x,y)\rangle$.`],
          [6, R`Here is $\mathbf{F} = \langle -y, x\rangle$. At $(2,0)$ the arrow is $\langle 0, 2\rangle$, pointing straight up.`],
          [12, R`Drop a particle in and let the field carry it. It circles the origin, like water in a whirlpool.`],
          [18, R`A different field, $\mathbf{F} = -\dfrac{\langle x, y\rangle}{(x^2+y^2)^{3/2}}$, points toward the origin everywhere.`, "A different field, minus the vector x, y, divided by the distance cubed, points toward the origin everywhere."],
          [24.5, R`That is Newton’s gravity: always toward the mass, with strength $\dfrac{1}{r^2}$.`, "That is Newton’s gravity: always toward the mass, with strength 1 over r squared."],
        ],
        items: [
          { type: 'field', P: '-y', Q: 'x', step: 1, trace: [0.6, 3.5], at: [0, 17.8] },
          { type: 'dot', x: 2, y: 0, color: 'amber', at: [6, 12] },
          { type: 'arrow', from: [2, 0], to: [2, 2], color: 'amber', trace: [6.5, 8], at: [6, 12] },
          { type: 'param', x: '2*cos(t)', y: '2*sin(t)', t: [0, TAU], trace: [12.3, 17.5], color: 'violet', at: [12, 17.8] },
          { type: 'tex', tex: R`\mathbf{F}=\langle -y,\;x\rangle`, pos: [0.85, 0.2], at: [6, 17.8] },
          { type: 'field', P: '-x/(x^2+y^2)^1.5', Q: '-y/(x^2+y^2)^1.5', step: 1, color: 'blue', trace: [18.3, 21], at: 18 },
          { type: 'dot', x: 0, y: 0, color: 'amber', r: 8, at: 18.5 },
          { type: 'tex', tex: R`|\mathbf{F}|=\dfrac{1}{r^2}`, pos: [0.85, 0.2], color: 'blue', at: 24.5 },
        ],
      },
      {
        title: 'Gradient fields', kind: '2d', dur: 30, view: [-3.2, 3.2, -2.6, 2.6], equal: true,
        captions: [
          [0, R`You have met one family of fields already: gradients. Take $f(x,y) = x^2 + y^2$.`],
          [5.5, R`Its level curves are circles, crowding closer together farther out, where $f$ climbs faster.`],
          [11, R`Its gradient field is $\nabla f = \langle 2x, 2y\rangle$. Every arrow points uphill, across the level curves at right angles.`],
          [17.5, R`A field that is a gradient, $\mathbf{F} = \nabla f$, is called conservative, and $f$ is its potential.`],
          [23.5, R`Gravity and electric forces are conservative. Their potential is minus the potential energy.`],
        ],
        items: [
          ...[1, 2, 3, 4, 5].map((c, k) => ({ type: 'circle', c: [0, 0], r: r4(Math.sqrt(c)), color: 'violet', trace: [0.8 + 0.7 * k, 1.8 + 0.7 * k] })),
          { type: 'label', text: 'f = 1', xy: [0.72, 0.72], color: 'violet', at: 5.5 },
          { type: 'label', text: 'f = 4', xy: [1.45, 1.45], color: 'violet', at: 5.5 },
          { type: 'field', P: '2*x', Q: '2*y', step: 1, color: 'amber', trace: [11, 14], norm: 6, at: 11 },
          { type: 'tex', tex: R`\nabla f=\langle 2x,\;2y\rangle`, pos: [0.86, 0.2], color: 'amber', at: 11 },
          { type: 'note', kicker: 'Conservative', html: R`$\mathbf{F} = \nabla f$ for some potential $f$`, pos: [0.86, 0.42], at: 17.5 },
        ],
      },
      {
        title: 'Testing for a potential', kind: 'board', dur: 31, heading: 'Is it a gradient?',
        keys: [{ at: 8, label: 'Cross-partials test' }],
        lines: [
          [1, R`\mathbf{F}=\langle P,Q\rangle=\langle f_x,\,f_y\rangle`, 'if F is a gradient'],
          [8, R`P_y=f_{xy}=f_{yx}=Q_x`, 'Clairaut'],
          [13, R`\mathbf{F}\text{ conservative}\iff\dfrac{\partial P}{\partial y}=\dfrac{\partial Q}{\partial x}`, 'on a region with no holes'],
          [19, R`\langle -y,\,x\rangle:\quad P_y=-1,\quad Q_x=1`, 'not conservative'],
        ],
        captions: [
          [0, R`How can you tell whether a field is a gradient? Suppose $P = f_x$ and $Q = f_y$.`],
          [5, R`Now differentiate each one by the other variable. This is the key step.`],
          [8, R`Clairaut says mixed partials agree, so $P_y = f_{xy} = f_{yx} = Q_x$.`],
          [13, R`On a region with no holes, the converse holds too: if $P_y = Q_x$, the field is conservative.`],
          [19, R`Test the whirlpool $\langle -y, x\rangle$: $P_y = -1$ but $Q_x = 1$. It is not a gradient.`],
          [25, R`Unequal cross-partials rule out a potential at once.`],
        ],
        questions: [{
          at: 30, type: 'mc', q: R`Which field is conservative?`,
          choices: [R`$\langle y,\ x\rangle$`, R`$\langle -y,\ x\rangle$`, R`$\langle x^2,\ xy\rangle$`, R`$\langle y,\ -x\rangle$`], answer: 0,
          explain: R`For $\langle y, x\rangle$, $P_y = 1 = Q_x$; it is $\nabla(xy)$. The others fail: $-1 \ne 1$, $0 \ne y$, and $1 \ne -1$.`,
        }],
      },
      {
        title: 'Finding a potential', kind: 'board', dur: 30, heading: 'Build f one piece at a time',
        lines: [
          [1, R`\mathbf{F}=\langle 2xy+3,\;x^2+4y\rangle`, 'P_y = 2x = Q_x'],
          [6.5, R`f=\int(2xy+3)\,dx=x^2y+3x+g(y)`, 'integrate P in x'],
          [12.5, R`f_y=x^2+g'(y)=x^2+4y`, 'match Q'],
          [17, R`g'(y)=4y\;\Rightarrow\;g(y)=2y^2`, ''],
          [21, R`f=x^2y+3x+2y^2`, 'the potential'],
        ],
        captions: [
          [0, R`Find a potential for $\mathbf{F} = \langle 2xy + 3,\, x^2 + 4y\rangle$. Test first: $P_y = 2x$ and $Q_x = 2x$.`],
          [6.5, R`Integrate $P$ with respect to $x$. The constant of integration may depend on $y$, so call it $g(y)$.`],
          [12.5, R`Differentiate in $y$ and match the second component, $Q = x^2 + 4y$.`],
          [17, R`So $g'(y) = 4y$, and $g(y) = 2y^2$.`],
          [21, R`The potential is $f = x^2y + 3x + 2y^2$. Check: its gradient gives back $\mathbf{F}$.`, "The potential is f equals x squared y, plus 3 x, plus 2 y squared. Check: its gradient gives back F."],
        ],
        questions: [{
          at: 29.5, type: 'mc', q: R`Which function is a potential for $\mathbf{F} = \langle 2x + y,\; x + 6y\rangle$?`,
          choices: [R`$x^2 + xy + 3y^2$`, R`$x^2 + 3y^2$`, R`$2x^2 + xy + 6y^2$`, R`$x^2y + xy^2$`], answer: 0,
          explain: R`Integrate $P$: $x^2 + xy + g(y)$. Then $f_y = x + g'(y) = x + 6y$ gives $g = 3y^2$.`,
        }],
      },
      {
        title: 'Scalar line integrals', kind: '3d', dur: 35, range: 2.4, zScale: 0.7,
        camera: { yaw: -0.35, pitch: 0.42, zoom: 1.1, spin: 0.04 },
        captions: [
          [0, R`Now add things up along a curve. Take the quarter circle $\mathbf{r}(t) = \langle 2\cos t, 2\sin t\rangle$, $0 \le t \le \dfrac{\pi}{2}$.`, "Now add things up along a curve. Take the quarter circle r of t equals 2 cos t, 2 sin t, for t from 0 to pi over 2."],
          [6.5, R`Over each point of the curve, stand a fence post of height $f(x,y) = x + y$.`],
          [11.5, R`The posts form a curtain. The scalar line integral $\int_C f\,ds$ is the area of that curtain.`],
          [17.5, R`Here $ds$ is a tiny piece of arc length: $ds = |\mathbf{r}'(t)|\,dt$, the speed from the arc length formula.`],
          [23.5, R`So $\int_C f\,ds = \int_a^b f(\mathbf{r}(t))\,|\mathbf{r}'(t)|\,dt$. With $f$ as a density, it is the mass of a wire.`, "So the integral of f d s is f along the curve, times the speed, integrated in t. With f as a density, it is the mass of a wire."],
          [30.5, R`It does not care which way you walk the curve.`],
        ],
        items: [
          { type: 'curve3d', x: '2*cos(t)', y: '2*sin(t)', z: '0', t: [0, PI / 2], trace: [0.6, 4] },
          ...[0, 1, 2, 3, 4, 5, 6].map(k => {
            const t = k * PI / 12, x = r4(2 * Math.cos(t)), y = r4(2 * Math.sin(t));
            return { type: 'seg3d', from: [x, y, 0], to: [x, y, r4(x + y)], color: 'amber', width: 2.4, trace: [6.8 + 0.5 * k, 7.6 + 0.5 * k], at: [6.5, 13] };
          }),
          { type: 'psurface', x: '2*cos(u)', y: '2*sin(u)', z: 'v*(2*cos(u)+2*sin(u))', u: [0, PI / 2], v: [0, 1], grow: [11.5, 15], color: 'amber', opacity: 0.45, at: 11.5 },
          { type: 'curve3d', x: '2*cos(t)', y: '2*sin(t)', z: '2*cos(t)+2*sin(t)', t: [0, PI / 2], color: 'amber', at: 14.5 },
          { type: 'tex', tex: R`ds=|\mathbf{r}'(t)|\,dt`, pos: [0.84, 0.25], at: [17.5, 23.3] },
          { type: 'tex', tex: R`\int_C f\,ds=\int_a^b f(\mathbf{r}(t))\,|\mathbf{r}'(t)|\,dt`, pos: [0.5, 0.11], size: 'lg', at: 23.5 },
        ],
      },
      {
        title: 'Area of the curtain', kind: 'board', dur: 30, heading: 'A scalar line integral',
        lines: [
          [1, R`\mathbf{r}'(t)=\langle -2\sin t,\;2\cos t\rangle,\quad |\mathbf{r}'(t)|=2`, 'speed'],
          [6.5, R`\int_C (x+y)\,ds=\int_0^{\pi/2}(2\cos t+2\sin t)\cdot 2\,dt`, 'substitute'],
          [12.5, R`=4\big[\sin t-\cos t\big]_0^{\pi/2}`, ''],
          [17, R`=4\big(1-(-1)\big)=8`, 'area of the curtain'],
        ],
        captions: [
          [0, R`Compute the curtain. Differentiate: $\mathbf{r}'(t) = \langle -2\sin t, 2\cos t\rangle$, so the speed is $2$.`, "Compute the curtain. Differentiate: r prime of t is minus 2 sin t, 2 cos t, so the speed is 2."],
          [6.5, R`Substitute $x = 2\cos t$ and $y = 2\sin t$ into $f$, and multiply by the speed.`, "Substitute x equals 2 cos t and y equals 2 sin t into f, and multiply by the speed."],
          [12.5, R`An antiderivative of $4\cos t + 4\sin t$ is $4(\sin t - \cos t)$.`, "An antiderivative of 4 cos t plus 4 sin t is 4 times, sine t minus cos t."],
          [17, R`From $0$ to $\dfrac{\pi}{2}$: $4\big(1 - (-1)\big) = 8$. The curtain has area $8$.`, "From 0 to pi over 2: 4 times, 1 minus negative 1, which is 8. The curtain has area 8."],
          [22, R`Height times length, added along the curve. With $f = 1$ you just get the curve’s length.`],
        ],
        questions: [{
          at: 29, type: 'num', q: R`Find $\int_C 1\,ds$ along the same quarter circle of radius $2$.`, answer: 'pi',
          explain: R`$\int_0^{\pi/2} 2\,dt = \pi$: a quarter of a circle with circumference $4\pi$.`,
        }],
      },
      {
        title: 'Work along a path', kind: '2d', dur: 35, view: [-3.4, 3.4, -2.6, 2.6], equal: true,
        keys: [{ at: 21, label: 'The work integral' }],
        captions: [
          [0, R`The second kind of line integral measures work: how much a force field pushes you along a path.`],
          [6, R`Walk this curved path through the whirlpool field $\mathbf{F} = \langle -y, x\rangle$.`],
          [11, R`Only the part of $\mathbf{F}$ along your motion does work. That part, in amber, comes from a dot product with $\mathbf{r}'(t)$.`],
          [17, R`So add up those dot products along the whole path. Here is the formula.`],
          [21, R`$W = \int_C \mathbf{F}\cdot d\mathbf{r} = \int_a^b \mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt$, also written $\int_C P\,dx + Q\,dy$.`, "W is the integral of F dot d r: the field at each point, dotted with the velocity, integrated in t. It is also written as the integral of P d x plus Q d y."],
          [29, R`Walk the path backwards, against the push, and the work changes sign.`],
        ],
        items: [
          { type: 'field', P: '-y', Q: 'x', step: 1, color: 'muted', trace: [0.6, 3] },
          { type: 'fn', f: 'x^2/2-1.5', from: -2, to: 2, trace: [6, 8], color: 'white', width: 2.2 },
          { type: 'dot', f: 'x^2/2-1.5', x: { k: [[8, -2], [20, 2]], ease: 'linear' }, color: 'white', at: [8, 27] },
          { type: 'arrow', from: kf(8, 20, t => roundPt(workPos(sOf(t)))), to: kf(8, 20, t => { const s = sOf(t), p = workPos(s), F = workF(s); return roundPt([p[0] + SC * F[0], p[1] + SC * F[1]]); }), color: 'blue', at: [8.5, 27] },
          { type: 'arrow', from: kf(8, 20, t => roundPt(workPos(sOf(t)))), to: kf(8, 20, t => { const s = sOf(t), p = workPos(s), q = workProj(s); return roundPt([p[0] + SC * q[0], p[1] + SC * q[1]]); }), color: 'amber', at: [11, 27] },
          { type: 'tex', tex: R`\mathbf{F}`, pos: [0.85, 0.2], color: 'blue', at: [8.5, 21] },
          { type: 'tex', tex: R`\text{part along } \mathbf{r}'`, pos: [0.85, 0.3], color: 'amber', at: [11, 21] },
          { type: 'tex', tex: R`W=\int_C\mathbf{F}\cdot d\mathbf{r}=\int_a^b\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt`, pos: [0.5, 0.11], size: 'lg', at: 21 },
          { type: 'dot', f: 'x^2/2-1.5', x: { k: [[29.3, 2], [33.5, -2]], ease: 'linear' }, color: 'violet', at: 29 },
        ],
      },
      {
        title: 'Circulation around a circle', kind: 'board', dur: 31, heading: 'Work around a loop',
        lines: [
          [1, R`\mathbf{r}(t)=\langle\cos t,\,\sin t\rangle,\quad \mathbf{r}'(t)=\langle-\sin t,\,\cos t\rangle`, 'unit circle, counterclockwise'],
          [6.5, R`\mathbf{F}(\mathbf{r}(t))=\langle -\sin t,\;\cos t\rangle`, 'F = <-y, x> on the curve'],
          [11.5, R`\mathbf{F}\cdot\mathbf{r}'=\sin^2 t+\cos^2 t=1`, ''],
          [16, R`\oint_C\mathbf{F}\cdot d\mathbf{r}=\int_0^{2\pi}1\,dt=2\pi`, 'circulation'],
        ],
        captions: [
          [0, R`Work around the unit circle, counterclockwise, in the whirlpool $\mathbf{F} = \langle -y, x\rangle$.`],
          [6.5, R`On the curve, $\mathbf{F}$ becomes $\langle -\sin t, \cos t\rangle$, exactly the velocity.`],
          [11.5, R`Their dot product is $\sin^2 t + \cos^2 t = 1$. The field pushes you along at every moment.`],
          [16, R`Integrate over one lap: the circulation is $2\pi$. A loop that collects work.`],
          [21.5, R`Nonzero work around a closed loop is a sign that the field is not conservative. Hold that thought.`],
        ],
        questions: [{
          at: 30, type: 'num', q: R`Find $\oint_C \mathbf{F}\cdot d\mathbf{r}$ for $\mathbf{F} = \langle -y, x\rangle$ once around the circle of radius $3$, counterclockwise.`, answer: '18pi',
          explain: R`$\mathbf{r}(t) = \langle 3\cos t, 3\sin t\rangle$ gives $\mathbf{F}\cdot\mathbf{r}' = 9\sin^2 t + 9\cos^2 t = 9$, and $\int_0^{2\pi} 9\,dt = 18\pi$.`,
        }],
      },
      {
        title: 'Only the endpoints matter', kind: '2d', dur: 33, view: [-0.7, 2.9, -0.6, 2.9], equal: true,
        keys: [{ at: 21, label: 'Fundamental theorem' }],
        captions: [
          [0, R`Now the payoff. Take the conservative field $\mathbf{F} = \langle y, x\rangle$, the gradient of $f = xy$.`],
          [6, R`Travel from $A = (0,0)$ to $B = (2,2)$ along a straight line. The work is $4$.`],
          [11, R`Take a parabola instead. The work is $4$ again.`],
          [15.5, R`Even a wiggly path gives $4$. Only the endpoints matter. Here is why.`],
          [21, R`The work is $f(B) - f(A) = 2\cdot 2 - 0 = 4$: the Fundamental Theorem for line integrals.`],
          [27, R`Go out on one path and back on another, and the total is zero. Energy is conserved.`],
        ],
        items: [
          { type: 'field', P: 'y', Q: 'x', step: 0.5, color: 'muted', trace: [0.6, 3] },
          { type: 'dot', x: 0, y: 0, label: 'A', color: 'white', at: 4 },
          { type: 'dot', x: 2, y: 2, label: 'B', color: 'white', at: 4 },
          { type: 'line', from: [0, 0], to: [2, 2], color: 'amber', width: 2.6, trace: [6.3, 9], at: 6 },
          { type: 'param', x: 't', y: 't^2/2', t: [0, 2], trace: [11.3, 14], color: 'violet', at: 11 },
          { type: 'param', x: '2*t', y: '2*t+0.6*sin(2*pi*t)', t: [0, 1], trace: [15.8, 19], color: 'blue', at: 15.5 },
          { type: 'tex', tex: R`W_1=4`, pos: [0.84, 0.3], color: 'amber', at: 8.5 },
          { type: 'tex', tex: R`W_2=4`, pos: [0.84, 0.4], color: 'violet', at: 13.5 },
          { type: 'tex', tex: R`W_3=4`, pos: [0.84, 0.5], color: 'blue', at: 18.5 },
          { type: 'tex', tex: R`\int_C\nabla f\cdot d\mathbf{r}=f(B)-f(A)`, pos: [0.5, 0.1], size: 'lg', at: 21 },
          { type: 'tex', tex: R`\oint_C\nabla f\cdot d\mathbf{r}=0`, pos: [0.84, 0.64], color: 'good', at: 27 },
        ],
      },
      {
        title: 'Using the theorem', kind: 'board', dur: 30, heading: 'Fundamental theorem for line integrals',
        lines: [
          [1, R`\int_C\nabla f\cdot d\mathbf{r}=f(\mathbf{r}(b))-f(\mathbf{r}(a))`, 'FTC, promoted to curves'],
          [6.5, R`\mathbf{F}=\langle 2xy+3,\;x^2+4y\rangle=\nabla f,\quad f=x^2y+3x+2y^2`, 'from before'],
          [12.5, R`\int_{(0,0)}^{(1,2)}\mathbf{F}\cdot d\mathbf{r}=f(1,2)-f(0,0)`, 'any path'],
          [17, R`=(2+3+8)-0=13`, ''],
        ],
        captions: [
          [0, R`This is the Fundamental Theorem of Calculus, promoted to curves: compare $\int_a^b F'(x)\,dx = F(b) - F(a)$.`],
          [6.5, R`Reuse the potential we found: $f = x^2y + 3x + 2y^2$ for $\mathbf{F} = \langle 2xy + 3, x^2 + 4y\rangle$.`, "Reuse the potential we found: f equals x squared y, plus 3 x, plus 2 y squared."],
          [12.5, R`The work from $(0,0)$ to $(1,2)$, along any path, is just $f(1,2) - f(0,0)$.`],
          [17, R`That is $2 + 3 + 8 = 13$. No parametrization needed.`],
          [21.5, R`And the whirlpool $\langle -y, x\rangle$, with circulation $2\pi$ around a loop, can never be a gradient field.`],
        ],
        questions: [{
          at: 29, type: 'num', q: R`For the same field, find the work along any path from $(0,0)$ to $(2,1)$.`, answer: '12',
          explain: R`$f(2,1) - f(0,0) = (4\cdot 1 + 6 + 2) - 0 = 12$.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 22, heading: 'What to remember',
        lines: [
          [0.8, R`\mathbf{F}=\langle P,Q\rangle`, 'an arrow at every point'],
          [4.5, R`P_y=Q_x\iff\mathbf{F}=\nabla f`, 'conservative test (no holes)'],
          [8.5, R`\int_C f\,ds=\int_a^b f(\mathbf{r}(t))\,|\mathbf{r}'(t)|\,dt`, 'scalar: curtain area, mass'],
          [12.5, R`\int_C\nabla f\cdot d\mathbf{r}=f(B)-f(A)`, 'work, when F is a gradient'],
        ],
        captions: [
          [0, R`A vector field puts an arrow at every point.`],
          [4.5, R`Test the cross-partials. If they match, build a potential.`],
          [8.5, R`Scalar line integrals weigh a function by arc length. Work integrals dot the field with the velocity.`],
          [12.5, R`For gradient fields, work is the potential at the end minus the potential at the start.`],
          [17, R`Next: what happens when the path is closed, and the region inside it starts to matter.`],
        ],
      },
    ],
  });

  /* ================================================================== */
  /* Green, Stokes & Divergence                                           */
  /* ================================================================== */
  const subCubes = (at) => {
    const out = [], g = 0.04;
    for (const x of [0, 0.5]) for (const y of [0, 0.5]) for (const z of [0, 0.5])
      out.push({ type: 'box3d', box: [x + g, x + 0.5 - g, y + g, y + 0.5 - g, z + g, z + 0.5 - g], color: 'violet', opacity: 0.35, at });
    return out;
  };
  const cubeNormals = (t0) => [
    [[1, 0.5, 0.5], [1.6, 0.5, 0.5]], [[0, 0.5, 0.5], [-0.6, 0.5, 0.5]],
    [[0.5, 1, 0.5], [0.5, 1.6, 0.5]], [[0.5, 0, 0.5], [0.5, -0.6, 0.5]],
    [[0.5, 0.5, 1], [0.5, 0.5, 1.6]], [[0.5, 0.5, 0], [0.5, 0.5, -0.6]],
  ].map(([a, b], k) => ({ type: 'vector3d', from: a, to: b, color: 'amber', trace: [t0 + 0.4 * k, t0 + 0.4 * k + 0.8], at: t0 + 0.4 * k }));

  CJ.addFilm('theorems', {
    title: 'Green, Stokes & Divergence, in motion',
    scenes: [
      {
        title: 'The boundary knows everything', kind: 'title', dur: 10,
        kicker: 'Calculus III · Lesson 8 · Film', heading: 'Green, Stokes & Divergence', sub: 'One idea, four theorems: the boundary knows everything.',
        captions: [[0.4, R`Drop a tiny paddle wheel into a river. Does it spin? Does more water leave a small region than enter it?`], [5.6, R`Those two questions lead to the great theorems of vector calculus.`]],
      },
      {
        title: 'Curl: does it spin?', kind: '2d', dur: 30, view: [-4, 4, -3, 3], equal: true,
        captions: [
          [0, R`Here is the whirlpool $\mathbf{F} = \langle -y, x\rangle$ again. Drop a paddle wheel into it.`],
          [5.5, R`The flow pushes harder on the outer blade than the inner one, so the wheel spins counterclockwise.`],
          [11.5, R`Now a steady current, $\mathbf{F} = \langle 1, 0.5\rangle$: the same push on every blade. The wheel drifts but does not turn.`],
          [18.5, R`Curl measures that spin. In the plane, it is $Q_x - P_y$.`],
          [23.5, R`For the whirlpool, $Q_x - P_y = 1 - (-1) = 2$. For the steady current, it is $0$.`],
        ],
        items: [
          { type: 'field', P: '-y', Q: 'x', step: 1, trace: [0.6, 3], at: [0, 11.3] },
          ...paddle(() => [2, 0], 0.55, 1, 3, 11.3, 'amber', [3, 11.3]),
          { type: 'field', P: '1', Q: '0.5', step: 1, color: 'violet', trace: [11.6, 13.5], at: 11.5 },
          ...paddle(t => { const p = Math.min(1, Math.max(0, (t - 13) / 9)); return [-2.5 + 3 * p, -1.2 + 1.5 * p]; }, 0.55, 0, 12, 22, 'amber', 12),
          { type: 'tex', tex: R`\text{curl}=Q_x-P_y`, pos: [0.85, 0.2], size: 'lg', at: 18.5 },
          { type: 'tex', tex: R`\langle -y,x\rangle:\ 2 \qquad \langle 1,0.5\rangle:\ 0`, pos: [0.85, 0.32], color: 'amber', at: 23.5 },
        ],
      },
      {
        title: 'Divergence: sources and sinks', kind: '2d', dur: 29, view: [-4, 4, -3, 3], equal: true,
        captions: [
          [0, R`Now the second question. In $\mathbf{F} = \langle x, y\rangle$ every arrow points away from the origin.`],
          [5.5, R`Draw a small circle. More fluid leaves it than enters: the point is a source.`],
          [10.5, R`Flip the arrows, $\mathbf{F} = \langle -x, -y\rangle$, and fluid piles in. That is a sink.`],
          [16, R`In the whirlpool, fluid circles around. What enters the circle also leaves, so the net outflow is zero.`],
          [22, R`Divergence measures net outflow per unit area: $P_x + Q_y$. Here it is $2$, then $-2$, then $0$.`],
        ],
        items: [
          { type: 'field', P: 'x', Q: 'y', step: 1, trace: [0.6, 3], at: [0, 10.3] },
          { type: 'circle', c: [0, 0], r: 1.2, color: 'amber', trace: [5.5, 7.5], at: 5.5 },
          { type: 'field', P: '-x', Q: '-y', step: 1, color: 'violet', trace: [10.6, 12.5], at: [10.5, 15.8] },
          { type: 'field', P: '-y', Q: 'x', step: 1, color: 'blue', trace: [16.1, 18], at: 16 },
          { type: 'tex', tex: R`\nabla\cdot\mathbf{F}=P_x+Q_y`, pos: [0.85, 0.2], size: 'lg', at: 22 },
        ],
      },
      {
        title: 'Del, dot and cross', kind: 'board', dur: 32, heading: 'Divergence and curl',
        keys: [{ at: 6, label: 'Divergence and curl' }],
        lines: [
          [1, R`\nabla=\Big\langle\dfrac{\partial}{\partial x},\dfrac{\partial}{\partial y},\dfrac{\partial}{\partial z}\Big\rangle`, 'del, used like a vector'],
          [6, R`\nabla\cdot\mathbf{F}=\dfrac{\partial P}{\partial x}+\dfrac{\partial Q}{\partial y}+\dfrac{\partial R}{\partial z}`, 'divergence: a number'],
          [11.5, R`\nabla\times\mathbf{F}=\langle R_y-Q_z,\;P_z-R_x,\;Q_x-P_y\rangle`, 'curl: a vector along the spin axis'],
          [17.5, R`\nabla\times\langle -y,\,x,\,0\rangle=\langle 0,\,0,\,2\rangle`, 'spins about the z-axis'],
          [22.5, R`\nabla\times(\nabla f)=\mathbf{0},\qquad \nabla\cdot(\nabla\times\mathbf{F})=0`, 'two identities'],
        ],
        captions: [
          [0, R`In space, write $\nabla$ as a vector of derivatives, and use it like a vector. This is the key notation.`],
          [6, R`Dot it with $\mathbf{F} = \langle P, Q, R\rangle$: the divergence, a number. Positive means source, negative means sink.`],
          [11.5, R`Cross it with $\mathbf{F}$: the curl, a vector. It points along the spin axis, by the right-hand rule.`],
          [17.5, R`The whirlpool has curl $\langle 0, 0, 2\rangle$: it spins about the $z$-axis. The last entry is our $Q_x - P_y$.`, "The whirlpool has curl 0, 0, 2: it spins about the z axis. The last entry is our Q sub x minus P sub y."],
          [22.5, R`Gradient fields never spin, and curl fields have no sources.`],
          [26.5, R`So in 3D, on a region with no holes, $\nabla\times\mathbf{F} = \mathbf{0}$ is the test for a conservative field.`, "So in 3D, on a region with no holes, curl F equal to zero is the test for a conservative field."],
        ],
        questions: [{
          at: 31.5, type: 'num', q: R`Find $\nabla\cdot\mathbf{F}$ for $\mathbf{F} = \langle 3x,\ -y,\ 2z\rangle$.`, answer: '4',
          explain: R`$P_x + Q_y + R_z = 3 - 1 + 2 = 4$. It is positive everywhere, so every point acts like a source.`,
        }],
      },
      {
        title: "Green's theorem", kind: '2d', dur: 33, view: [-0.6, 3.6, -0.8, 3.0], equal: true,
        keys: [{ at: 21, label: "Green's theorem" }],
        captions: [
          [0, R`Fill a flat region $D$ with tiny paddle wheels. Here $D$ is a rectangle cut into six cells.`],
          [5.5, R`Each cell has its own small circulation, counterclockwise around its edges.`],
          [10.5, R`Where two cells meet, their arrows point in opposite directions along the shared edge. They cancel.`],
          [16, R`All the inside edges cancel. Only the outer boundary survives. Here comes the theorem.`],
          [21, R`Green: the circulation around $C$ equals the total spin inside, $\oint_C P\,dx + Q\,dy = \iint_D (Q_x - P_y)\,dA$.`, "Green: the circulation around C, the integral of P d x plus Q d y, equals the double integral over D of Q sub x minus P sub y."],
          [28, R`The boundary must run counterclockwise, keeping $D$ on your left.`],
        ],
        items: [
          { type: 'poly', points: [[0, 0], [3, 0], [3, 2], [0, 2]], opacity: 0.08, at: 0.6 },
          { type: 'line', from: [1, 0], to: [1, 2], color: 'muted', width: 1.2, trace: [1, 2.5] },
          { type: 'line', from: [2, 0], to: [2, 2], color: 'muted', width: 1.2, trace: [1.4, 2.9] },
          { type: 'line', from: [0, 1], to: [3, 1], color: 'muted', width: 1.2, trace: [1.8, 3.3] },
          ...greenArrows(5.6, 15.6),
          { type: 'line', from: [0, 0], to: [3, 0], color: 'amber', width: 3, trace: [16.5, 17.5], at: 16.5 },
          { type: 'line', from: [3, 0], to: [3, 2], color: 'amber', width: 3, trace: [17.5, 18.3], at: 17.5 },
          { type: 'line', from: [3, 2], to: [0, 2], color: 'amber', width: 3, trace: [18.3, 19.3], at: 18.3 },
          { type: 'line', from: [0, 2], to: [0, 0], color: 'amber', width: 3, trace: [19.3, 20.1], at: 19.3 },
          { type: 'tex', tex: R`\oint_C P\,dx+Q\,dy=\iint_D\Big(\dfrac{\partial Q}{\partial x}-\dfrac{\partial P}{\partial y}\Big)\,dA`, pos: [0.5, 0.1], size: 'lg', at: 21 },
        ],
      },
      {
        title: 'Green turns a loop into an area', kind: 'board', dur: 32, heading: "Using Green's theorem",
        lines: [
          [1, R`\oint_C(-y)\,dx+x\,dy`, 'unit circle, counterclockwise'],
          [5.5, R`Q_x-P_y=1-(-1)=2`, 'P = -y, Q = x'],
          [10, R`\oint_C=\iint_D 2\,dA=2\cdot\text{Area}(D)=2\pi`, 'no parametrization'],
          [16.5, R`\text{Area}(D)=\dfrac12\oint_C x\,dy-y\,dx`, 'area from the boundary'],
        ],
        captions: [
          [0, R`Back to the circulation of $\langle -y, x\rangle$ around the unit circle. Last time we parametrized.`],
          [5.5, R`With Green, compute $Q_x - P_y = 1 - (-1) = 2$, a constant.`],
          [10, R`So the circulation is $2$ times the area of the disk: $2\pi$, the same answer with no parametrization.`],
          [16.5, R`Choose $P = -\dfrac{y}{2}$ and $Q = \dfrac{x}{2}$, and the integrand is $1$. The boundary integral then gives the area.`],
          [23, R`That is how a planimeter measures area: by tracing the boundary.`],
        ],
        questions: [{
          at: 31, type: 'num', q: R`Use Green’s theorem: find $\oint_C (-2y)\,dx + x\,dy$ around the rectangle $[0,3]\times[0,2]$, counterclockwise.`, answer: '18',
          explain: R`$Q_x - P_y = 1 - (-2) = 3$, and the rectangle has area $6$, so the circulation is $3\cdot 6 = 18$.`,
        }],
      },
      {
        title: 'Surface integrals and flux', kind: '3d', dur: 32, range: 2,
        camera: { yaw: -0.6, pitch: 0.38, zoom: 1.1, spin: 0.04 },
        captions: [
          [0, R`To go up a dimension, we integrate over surfaces. Parametrize one as $\mathbf{r}(u,v)$.`],
          [5.5, R`Moving in $u$ and in $v$ gives two tangent vectors, $\mathbf{r}_u$ and $\mathbf{r}_v$, lying along the surface.`],
          [11, R`Their cross product $\mathbf{r}_u\times\mathbf{r}_v$ is normal to the surface, and its length is the area of a tiny patch.`],
          [17.5, R`Let fluid flow upward through the surface. Only the normal component of the flow carries fluid across.`],
          [23.5, R`The flux adds that up: $\iint_S \mathbf{F}\cdot d\mathbf{S} = \iint_D \mathbf{F}(\mathbf{r}(u,v))\cdot(\mathbf{r}_u\times\mathbf{r}_v)\,du\,dv$.`, "The flux adds that up: the integral of F dot d S equals the double integral of F, dot r sub u cross r sub v, d u d v."],
        ],
        items: [
          { type: 'psurface', x: 'u', y: 'v', z: '0.3*u+0.2*v', u: [-1.2, 1.2], v: [-1.2, 1.2], grow: [0.6, 4], opacity: 0.45, n: 16 },
          { type: 'vector3d', from: [0.3, 0.2, 0.13], to: [0.9, 0.2, 0.31], color: 'violet', label: 'r_u', trace: [6, 7.5], at: 5.5 },
          { type: 'vector3d', from: [0.3, 0.2, 0.13], to: [0.3, 0.8, 0.25], color: 'blue', label: 'r_v', trace: [7.5, 9], at: 7.5 },
          { type: 'psurface', x: '0.3+0.6*u', y: '0.2+0.6*v', z: '0.3*(0.3+0.6*u)+0.2*(0.2+0.6*v)', u: [0, 1], v: [0, 1], n: 6, color: 'amber', opacity: 0.7, at: 11 },
          { type: 'vector3d', from: [0.3, 0.2, 0.13], to: [0.05, 0.03, 0.98], color: 'amber', label: 'n', trace: [11.5, 13], at: 11.5 },
          ...[-0.8, 0, 0.8].flatMap((x, i) => [-0.8, 0, 0.8].map((y, j) => ({ type: 'vector3d', from: [x, y, -1.3], to: [x, y, 1.5], color: 'good', width: 1.8, trace: [17.8 + 0.3 * (i * 3 + j), 19.5 + 0.3 * (i * 3 + j)], at: 17.5 }))),
          { type: 'tex', tex: R`\iint_S\mathbf{F}\cdot d\mathbf{S}=\iint_D\mathbf{F}(\mathbf{r}(u,v))\cdot(\mathbf{r}_u\times\mathbf{r}_v)\,du\,dv`, pos: [0.5, 0.1], size: 'md', at: 23.5 },
        ],
        questions: [{
          at: 31.5, type: 'mc', q: R`Fluid flows parallel to a flat surface and never crosses it. What is the flux through the surface?`,
          choices: [R`$0$`, 'The flow speed times the area', 'The area of the surface', 'It depends on how the surface is parametrized'], answer: 0,
          explain: R`Flux counts only the normal component of $\mathbf{F}$. A flow tangent to the surface has none, so nothing crosses.`,
        }],
      },
      {
        title: "Stokes' theorem", kind: '3d', dur: 34, range: 1.8,
        camera: { yaw: -0.6, pitch: 0.45, zoom: 1.05, spin: 0.06 },
        keys: [{ at: 21.5, label: "Stokes' theorem" }],
        captions: [
          [0, R`Now let the region curve. Take a dome: the upper half of the unit sphere.`],
          [5, R`Its boundary is the unit circle in the floor. Walk it counterclockwise, seen from above.`],
          [10, R`Tiny paddle wheels cover the dome. Inside edges cancel again, and only the circulation along the boundary survives.`],
          [16, R`So the flux of the curl through the surface equals the circulation around its edge. This is Stokes’ theorem.`],
          [21.5, R`$\oint_{\partial S}\mathbf{F}\cdot d\mathbf{r} = \iint_S (\nabla\times\mathbf{F})\cdot d\mathbf{S}$.`, "The circulation of F around the edge of S equals the flux of the curl of F through S."],
          [26.5, R`Flatten the dome to a disk, or puff it into a tall bubble: same boundary, same answer.`],
        ],
        items: [
          { type: 'psurface', x: 'sin(u)*cos(v)', y: 'sin(u)*sin(v)', z: 'cos(u)', u: [0, PI / 2], v: [0, TAU], grow: [0.6, 4.5], opacity: 0.4, at: [0, 26.3] },
          { type: 'curve3d', x: 'cos(t)', y: 'sin(t)', z: '0', t: [0, TAU], trace: [5, 8.5], color: 'amber' },
          ...[0, 1, 2, 3].map(k => { const a = k * PI / 2 + PI / 4, c = r4(Math.cos(a)), s = r4(Math.sin(a)); return { type: 'vector3d', from: [c, s, 0], to: [r4(c - 0.45 * s), r4(s + 0.45 * c), 0], color: 'amber', trace: [8.5, 9.5], at: 8.5 }; }),
          ...[[0.5, 0], [0.5, 2.1], [0.5, 4.2], [1.0, 1], [1.0, 3.1], [1.0, 5.2], [0, 0]].map(([u, v], k) => {
            const p = [Math.sin(u) * Math.cos(v), Math.sin(u) * Math.sin(v), Math.cos(u)].map(r4);
            return { type: 'vector3d', from: p, to: p.map(c => r4(c * 1.4)), color: 'violet', width: 2, trace: [10.3 + 0.3 * k, 11.3 + 0.3 * k], at: [10, 26.3] };
          }),
          { type: 'tex', tex: R`\oint_{\partial S}\mathbf{F}\cdot d\mathbf{r}=\iint_S(\nabla\times\mathbf{F})\cdot d\mathbf{S}`, pos: [0.5, 0.1], size: 'lg', at: 21.5 },
          { type: 'psurface', x: 'u*cos(v)', y: 'u*sin(v)', z: '0', u: [0, 1], v: [0, TAU], grow: [26.5, 28.5], color: 'violet', opacity: 0.35, at: 26.5 },
          { type: 'psurface', x: 'sin(u)*cos(v)', y: 'sin(u)*sin(v)', z: '1.7*cos(u)', u: [0, PI / 2], v: [0, TAU], grow: [29, 31.5], color: 'blue', opacity: 0.3, at: 29 },
        ],
        questions: [{
          at: 33.5, type: 'num', q: R`Let $\mathbf{F} = \langle -2y,\ 2x,\ 0\rangle$, so $\nabla\times\mathbf{F} = \langle 0, 0, 4\rangle$. Find $\iint_S (\nabla\times\mathbf{F})\cdot d\mathbf{S}$ over the upward dome.`, answer: '4pi',
          explain: R`Stokes lets you swap the dome for the flat unit disk: curl $\langle 0,0,4\rangle$ through area $\pi$ gives $4\pi$. The circulation $\int_0^{2\pi} 4\,dt = 4\pi$ agrees.`,
        }],
      },
      {
        title: 'The divergence theorem', kind: '3d', dur: 31, range: 1.6,
        camera: { yaw: -0.7, pitch: 0.4, zoom: 1.1, spin: 0.06 },
        captions: [
          [0, R`Last, a closed surface: the boundary of a solid, like this cube.`],
          [5, R`Fill the solid with tiny cells, each one a little source or sink.`],
          [10, R`Flow out of one cell is flow into its neighbor, so the inside faces cancel.`],
          [14.5, R`What remains is the flow out through the outer surface, measured with the outward normal.`],
          [20, R`Divergence theorem: $\oiint_{\partial E}\mathbf{F}\cdot d\mathbf{S} = \iiint_E \nabla\cdot\mathbf{F}\,dV$. Outflow equals total divergence inside.`, "Divergence theorem: the flux of F out through the boundary of E equals the triple integral of the divergence of F over E. Outflow equals total divergence inside."],
          [27, R`In electromagnetism this is Gauss’s law: flux out equals what is enclosed.`],
        ],
        items: [
          { type: 'box3d', box: [0, 1, 0, 1, 0, 1], grow: [0.6, 3], opacity: 0.3, at: [0, 5.2] },
          ...subCubes([5, 14.4]),
          { type: 'box3d', box: [0, 1, 0, 1, 0, 1], opacity: 0.25, at: 14.5 },
          ...cubeNormals(15),
          { type: 'tex', tex: R`\oiint_{\partial E}\mathbf{F}\cdot d\mathbf{S}=\iiint_E\nabla\cdot\mathbf{F}\,dV`, pos: [0.5, 0.1], size: 'lg', at: 20 },
        ],
      },
      {
        title: 'Flux out of a cube', kind: 'board', dur: 30, heading: 'One integral instead of six',
        lines: [
          [1, R`\mathbf{F}=\langle x^2,\,y^2,\,z^2\rangle,\qquad E=[0,1]^3`, 'outward flux'],
          [6, R`\nabla\cdot\mathbf{F}=2x+2y+2z`, ''],
          [10.5, R`\iiint_E(2x+2y+2z)\,dV=\iiint_E 2x\,dV+\iiint_E 2y\,dV+\iiint_E 2z\,dV`, 'split'],
          [19.5, R`=1+1+1=3`, 'each piece is 1'],
        ],
        captions: [
          [0, R`Find the outward flux of $\mathbf{F} = \langle x^2, y^2, z^2\rangle$ through the surface of the unit cube.`],
          [6, R`Six surface integrals, or one volume integral. Take the divergence: $2x + 2y + 2z$.`],
          [10.5, R`Split the triple integral into three pieces.`],
          [13.5, R`The first is $\int_0^1 2x\,dx = 1$, times $1$ for each of the other two directions. The others match by symmetry.`],
          [19.5, R`So the flux is $3$. One integral replaced six.`],
          [24, R`Flux through a closed surface, computed from the divergence inside.`],
        ],
        questions: [{
          at: 29, type: 'num', q: R`Use the divergence theorem: find the outward flux of $\mathbf{F} = \langle x,\ y,\ z\rangle$ through the surface of the cube $[0,2]^3$.`, answer: '24',
          explain: R`$\nabla\cdot\mathbf{F} = 1 + 1 + 1 = 3$, and the cube has volume $8$, so the flux is $24$.`,
        }],
      },
      {
        title: 'One theorem, many dimensions', kind: 'board', dur: 36, heading: 'The big picture',
        lines: [
          [1, R`\int_a^b F'(x)\,dx=F(b)-F(a)`, 'interval and its two endpoints'],
          [5.5, R`\int_C\nabla f\cdot d\mathbf{r}=f(B)-f(A)`, 'curve and its endpoints'],
          [10, R`\iint_D(Q_x-P_y)\,dA=\oint_{\partial D}P\,dx+Q\,dy`, 'Green'],
          [14.5, R`\iint_S(\nabla\times\mathbf{F})\cdot d\mathbf{S}=\oint_{\partial S}\mathbf{F}\cdot d\mathbf{r}`, 'Stokes'],
          [19, R`\iiint_E\nabla\cdot\mathbf{F}\,dV=\oiint_{\partial E}\mathbf{F}\cdot d\mathbf{S}`, 'divergence'],
          [30, R`\int_\Omega d\omega=\int_{\partial\Omega}\omega`, 'all at once'],
        ],
        captions: [
          [0, R`Line them up. The Fundamental Theorem of Calculus: integrate a derivative over an interval, get values at its ends.`],
          [5.5, R`For line integrals: integrate a gradient along a curve, get the potential at its two ends.`],
          [10, R`Green: total spin over a flat region equals circulation around its edge.`],
          [14.5, R`Stokes: the same, for a curved surface.`],
          [19, R`Divergence: total source strength in a solid equals flux through its skin.`],
          [24, R`One sentence covers them all: integrating a derivative over a region equals integrating the original over its boundary.`],
          [30, R`Written in differential forms, it is $\int_\Omega d\omega = \int_{\partial\Omega}\omega$.`, "Written in differential forms: the integral of d omega over a region equals the integral of omega over its boundary."],
        ],
        questions: [{
          at: 35, type: 'mc', q: R`Which theorem turns the flux through a closed surface into a triple integral over the solid inside?`,
          choices: ['The divergence theorem', 'Green’s theorem', 'Stokes’ theorem', 'The Fundamental Theorem for line integrals'], answer: 0,
          explain: R`$\oiint_{\partial E}\mathbf{F}\cdot d\mathbf{S} = \iiint_E \nabla\cdot\mathbf{F}\,dV$. Green and Stokes trade a loop integral for a surface integral.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 23, heading: 'What to remember',
        lines: [
          [0.8, R`\nabla\cdot\mathbf{F}\ \text{(outflow)},\qquad \nabla\times\mathbf{F}\ \text{(spin)}`, ''],
          [4.5, R`\oint_C P\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA`, 'Green'],
          [8.5, R`\oint_{\partial S}\mathbf{F}\cdot d\mathbf{r}=\iint_S(\nabla\times\mathbf{F})\cdot d\mathbf{S}`, 'Stokes'],
          [12.5, R`\oiint_{\partial E}\mathbf{F}\cdot d\mathbf{S}=\iiint_E\nabla\cdot\mathbf{F}\,dV`, 'divergence'],
        ],
        captions: [
          [0, R`Divergence measures outflow; curl measures spin.`],
          [4.5, R`Green trades a loop integral for a double integral of $Q_x - P_y$.`],
          [8.5, R`Stokes does the same on curved surfaces, and the divergence theorem does it for solids.`],
          [12.5, R`Each time, what happens inside a region is recorded on its boundary.`],
          [16.5, R`From the slope of a secant line to here, it has been one story: change accumulates, and the boundary keeps the total.`],
        ],
      },
    ],
  });
})();
