/* Lesson films: Parametric & Polar Curves (parametric), Vectors, Dot & Cross Products (vectors),
   Curves in Space (curves). Format: docs/FILM_SPEC.md. All TeX strings use R`...` (String.raw),
   so backslashes are written once. Moving points are dense keyframes computed below. */
import { CJ, R } from '../core.js';
import { PC } from '../plot2d.js';

(function () {
  const R = String.raw;
  const PI = Math.PI;
  const sm = p => p * p * (3 - 2 * p);
  const rnd = v => Array.isArray(v) ? v.map(rnd) : Math.round(v * 1e4) / 1e4;

  /* value of a schedule [[t, s], ...] at time t (smooth ease between keys, like the engine) */
  function sAt(sched, t, ease) {
    if (t <= sched[0][0]) return sched[0][1];
    for (let i = 1; i < sched.length; i++) if (t <= sched[i][0]) {
      const p = ease(Math.min(1, Math.max(0, (t - sched[i - 1][0]) / ((sched[i][0] - sched[i - 1][0]) || 1))));
      return sched[i - 1][1] + (sched[i][1] - sched[i - 1][1]) * p;
    }
    return sched[sched.length - 1][1];
  }
  /* Dense keyframes of f(s) while the parameter s follows the schedule. With the default smooth ease,
     a single segment [[t0, a], [t1, b]] moves in step with an item traced over [t0, t1]. */
  function S(sched, f, linear) {
    const ease = linear ? (p => p) : sm, t0 = sched[0][0], t1 = sched[sched.length - 1][0], k = [];
    const n = Math.max(2, Math.ceil((t1 - t0) / 0.08));
    for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n; k.push([+t.toFixed(3), rnd(f(sAt(sched, t, ease)))]); }
    return { k, ease: 'linear' };
  }
  /* { x, y } keyframes for a 2D dot riding (fx(s), fy(s)) */
  const XY = (sched, f, linear) => ({ x: S(sched, s => f(s)[0], linear), y: S(sched, s => f(s)[1], linear) });
  const add = (a, b, k = 1) => a.map((v, i) => v + k * b[i]);
  const unit = a => { const m = Math.hypot(...a) || 1; return a.map(v => v / m); };

  /* ===================================================================== */
  /* Parametric & Polar Curves                                              */
  /* ===================================================================== */
  const cyc = s => [s - Math.sin(s), 1 - Math.cos(s)];
  const tsch = s => [s * s, s * s * s - 3 * s];
  const tschT = s => unit([2 * s, 3 * s * s - 3]);
  const P6 = cyc(PI / 2), Q6 = cyc(PI / 2 + 0.15);
  const pol4 = th => [4 * Math.cos(th) * Math.cos(th), 4 * Math.cos(th) * Math.sin(th)];
  /* thin pie wedges filling the petal of r = cos 2θ on [-π/4, π/4] */
  function wedges(n, t0, step, t1) {
    const out = [], a = -PI / 4, d = (PI / 2) / n;
    for (let i = 0; i < n; i++) {
      const th0 = a + i * d, th1 = th0 + d, r = Math.cos(2 * (th0 + d / 2)), pts = [[0, 0]];
      for (let j = 0; j <= 4; j++) { const th = th0 + (th1 - th0) * j / 4; pts.push(rnd([r * Math.cos(th), r * Math.sin(th)])); }
      out.push({ type: 'poly', points: pts, color: 'amber', opacity: 0.32, at: [t0 + i * step, t1] });
    }
    return out;
  }

  CJ.addFilm('parametric', {
    title: 'Parametric & polar curves, in motion',
    scenes: [
      {
        title: 'Curves in motion', kind: 'title', dur: 8,
        kicker: 'Calculus II · Lesson 7 · Film', heading: 'Parametric & Polar Curves', sub: 'Curves in motion and in rotation.',
        captions: [
          [0.4, R`So far every curve has been a graph $y = f(x)$, with one output for each input.`],
          [4.4, R`But a point on a rolling wheel traces paths that loop and double back. To follow it, we add time.`],
        ],
      },
      {
        title: 'A point on the move', kind: '2d', dur: 26, view: [-2.2, 2.2, -1.5, 1.5], equal: true,
        captions: [
          [0, R`A parametric curve is a pair of functions, $x = x(t)$ and $y = y(t)$. Think of $t$ as time.`],
          [5, R`Here $x = \cos t$ and $y = \sin t$. As $t$ runs from $0$ to $2\pi$, the point traces the unit circle.`],
          [10.5, R`The direction comes built in: this one runs counterclockwise, starting from $(1, 0)$.`],
          [15, R`Swap the formulas to $x = \sin t$, $y = \cos t$, and the same circle is traced clockwise from $(0, 1)$.`],
          [20, R`To get an ordinary equation, eliminate $t$: since $\cos^2 t + \sin^2 t = 1$, we get $x^2 + y^2 = 1$.`],
        ],
        items: [
          { type: 'param', x: 'cos(t)', y: 'sin(t)', t: [0, 2 * PI], trace: [5, 11] },
          { type: 'arrow', from: [0, 0], to: S([[5, 0], [11, 2 * PI]], s => [Math.cos(s), Math.sin(s)]), color: 'muted', width: 1.6, at: [5, 14.6] },
          { type: 'dot', ...XY([[5, 0], [11, 2 * PI]], s => [Math.cos(s), Math.sin(s)]), color: 'amber', coords: true, at: [5, 14.6] },
          { type: 'tex', tex: R`x = \cos t,\;\; y = \sin t`, pos: [0.2, 0.22], color: 'amber', at: [5, 14.6] },
          { type: 'dot', ...XY([[15.5, 0], [20.5, 2 * PI]], s => [Math.sin(s), Math.cos(s)]), color: 'violet', coords: true, at: [15, 26] },
          { type: 'tex', tex: R`x = \sin t,\;\; y = \cos t`, pos: [0.8, 0.22], color: 'violet', at: [15, 26] },
          { type: 'tex', tex: R`x^2 + y^2 = 1`, pos: [0.5, 0.5], size: 'lg', at: 20.5 },
        ],
        questions: [{
          at: 25, type: 'mc', q: R`Which ordinary equation does the curve $x = 3\cos t$, $y = 3\sin t$ satisfy?`,
          choices: [R`$x^2 + y^2 = 9$`, R`$x^2 + y^2 = 3$`, R`$x + y = 3$`, R`$y = 3x$`], answer: 0,
          explain: R`$x^2 + y^2 = 9\cos^2 t + 9\sin^2 t = 9$: a circle of radius 3.`,
        }],
      },
      {
        title: 'The rolling wheel', kind: '2d', dur: 29, view: [-0.8, 13.4, -1.2, 4.6], equal: true,
        captions: [
          [0, R`Parametric form shines when motion matters. Roll a wheel of radius 1 along the ground and follow one point on its rim.`],
          [6, R`That point traces a cycloid: $x = t - \sin t$, $y = 1 - \cos t$, where $t$ is the angle the wheel has turned.`],
          [12, R`The amber arrow is the point's velocity. Each time the point touches the ground it stops for an instant, leaving a sharp cusp.`],
          [18, R`No tidy formula $y = f(x)$ describes this path, but two short formulas in $t$ do.`],
          [23, R`Turned upside down, the cycloid is the curve of fastest descent, Johann Bernoulli's famous challenge of 1696.`],
        ],
        items: [
          { type: 'circle', c: S([[1, 0], [20, 4 * PI]], s => [s, 1]), r: 1, color: 'muted' },
          { type: 'line', from: S([[1, 0], [20, 4 * PI]], s => [s, 1]), to: S([[1, 0], [20, 4 * PI]], cyc), color: 'muted' },
          { type: 'param', x: 't-sin(t)', y: '1-cos(t)', t: [0, 4 * PI], trace: [1, 20] },
          { type: 'arrow', from: S([[1, 0], [20, 4 * PI]], cyc), to: S([[1, 0], [20, 4 * PI]], s => add(cyc(s), [1 - Math.cos(s), Math.sin(s)], 0.9)), color: 'amber', at: 1 },
          { type: 'dot', ...XY([[1, 0], [20, 4 * PI]], cyc), color: 'u' },
          { type: 'tex', tex: R`x = t - \sin t,\quad y = 1 - \cos t`, pos: [0.5, 0.14], size: 'lg', at: 6 },
        ],
      },
      {
        title: 'Slope along a path', kind: '2d', dur: 31, view: [-1.2, 5.2, -3.3, 3.3], equal: true,
        keys: [{ at: 10.5, label: 'The parametric slope' }],
        captions: [
          [0, R`Here is $x = t^2$, $y = t^3 - 3t$. It loops back and even crosses itself at $(3, 0)$.`],
          [5, R`Its slope is rise over run. In a moment $dt$ the point rises $dy = y'(t)\,dt$ and runs $dx = x'(t)\,dt$.`],
          [10.5, R`The $dt$ cancels: $\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt} = \dfrac{3t^2 - 3}{2t}$.`],
          [15.5, R`Horizontal tangents come where $dy/dt = 0$: at $t = \pm 1$, the points $(1, 2)$ and $(1, -2)$.`],
          [21, R`A vertical tangent comes where $dx/dt = 0$: at $t = 0$ the curve passes straight down through the origin.`],
          [26, R`No need to eliminate $t$. Differentiate each coordinate, then divide.`],
        ],
        items: [
          { type: 'param', x: 't^2', y: 't^3-3*t', t: [-2.1, 2.1], trace: [0.6, 5] },
          { type: 'line', from: S([[5, -2], [15.5, -1], [17.5, -1], [21, 0], [23.5, 0], [26.5, 1], [28, 1], [31, 1.6]], s => add(tsch(s), tschT(s), -0.9)), to: S([[5, -2], [15.5, -1], [17.5, -1], [21, 0], [23.5, 0], [26.5, 1], [28, 1], [31, 1.6]], s => add(tsch(s), tschT(s), 0.9)), color: 'amber', width: 2.4, at: 5 },
          { type: 'dot', ...XY([[5, -2], [15.5, -1], [17.5, -1], [21, 0], [23.5, 0], [26.5, 1], [28, 1], [31, 1.6]], tsch), color: 'amber', at: 5 },
          { type: 'dot', x: 1, y: 2, color: 'good', hollow: true, at: 15.5 },
          { type: 'dot', x: 1, y: -2, color: 'good', hollow: true, at: 15.5 },
          { type: 'dot', x: 0, y: 0, color: 'violet', hollow: true, at: 21 },
          { type: 'tex', tex: R`\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt} = \dfrac{3t^2 - 3}{2t}`, pos: [0.21, 0.3], size: 'lg', at: 10.5 },
        ],
        questions: [{
          at: 30, type: 'num', q: R`For $x = t^2$, $y = t^3 - 3t$, find the slope $\dfrac{dy}{dx}$ at $t = 2$.`, answer: '9/4',
          explain: R`$\dfrac{dy}{dx} = \dfrac{3t^2 - 3}{2t} = \dfrac{12 - 3}{4} = \dfrac94$.`,
        }],
      },
      {
        title: 'The second derivative', kind: 'board', dur: 28, heading: 'The second-derivative trap',
        lines: [
          [1, R`\dfrac{dy}{dx} = \dfrac{3t^2-3}{2t} = \tfrac32\,t - \tfrac32\,t^{-1}`, 'the slope'],
          [6, R`\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right) = \tfrac32 + \tfrac32\,t^{-2}`, 'differentiate in t'],
          [11, R`\dfrac{d^2y}{dx^2} = \dfrac{\tfrac32 + \tfrac32\,t^{-2}}{2t} = \dfrac{3(t^2+1)}{4t^3}`, 'divide by dx/dt again'],
          [17, R`\text{not}\;\; \dfrac{y''(t)}{x''(t)} = \dfrac{6t}{2} = 3t`, 'the trap'],
        ],
        captions: [
          [0, R`Concavity needs the second derivative $\dfrac{d^2y}{dx^2}$. Start from the slope we just found.`],
          [6, R`Differentiate that slope with respect to $t$.`],
          [11, R`Then divide by $dx/dt$ once more, because we want a rate per unit of $x$, not per unit of $t$.`],
          [17, R`The tempting shortcut $\dfrac{y''(t)}{x''(t)}$ gives $3t$, which is wrong. Differentiate $\dfrac{dy}{dx}$, then divide by $\dfrac{dx}{dt}$.`],
          [23, R`At $t = 1$ the second derivative is $\dfrac32 > 0$: the curve is concave up at its low point $(1, -2)$.`],
        ],
      },
      {
        title: 'Arc length', kind: '2d', dur: 27, equal: true,
        view: { k: [[0, [-0.6, 7, -0.9, 3.4]], [5.5, [-0.6, 7, -0.9, 3.4]], [9, [0.44, 0.86, 0.92, 1.22]], [16.5, [0.44, 0.86, 0.92, 1.22]], [20.5, [-0.6, 7, -0.9, 3.4]]] },
        keys: [{ at: 21, label: 'Length is integral of speed' }],
        captions: [
          [0, R`How long is one arch of the cycloid? Lay it out, then zoom in on a tiny piece of it.`],
          [5.5, R`Up close the curve is nearly straight. In a short time $dt$ the point moves $dx$ across and $dy$ up.`],
          [11, R`By Pythagoras, that small piece has length $ds \approx \sqrt{dx^2 + dy^2}$.`],
          [15.5, R`Pull out $dt$: the piece is $\sqrt{x'(t)^2 + y'(t)^2}\,dt$, which is speed times time.`],
          [21, R`Add up all the pieces. Arc length is the integral of speed.`],
        ],
        items: [
          { type: 'param', x: 't-sin(t)', y: '1-cos(t)', t: [0, 2 * PI], trace: [0.6, 5] },
          { type: 'line', from: P6, to: [Q6[0], P6[1]], color: 'amber', width: 2.4, at: [6.5, 19] },
          { type: 'line', from: [Q6[0], P6[1]], to: Q6, color: 'violet', width: 2.4, at: [7.5, 19] },
          { type: 'line', from: P6, to: Q6, color: 'white', width: 2.4, at: [11, 19] },
          { type: 'dot', x: P6[0], y: P6[1], color: 'white', r: 4, at: [5.5, 19] },
          { type: 'dot', x: Q6[0], y: Q6[1], color: 'white', r: 4, at: [5.5, 19] },
          { type: 'label', text: 'dx', xy: [P6[0] + 0.07, P6[1] - 0.025], color: 'amber', at: [8.5, 16.5] },
          { type: 'label', text: 'dy', xy: [Q6[0] + 0.01, P6[1] + 0.07], color: 'violet', at: [8.5, 16.5] },
          { type: 'label', text: 'ds', xy: [P6[0] + 0.04, P6[1] + 0.1], color: 'white', at: [11, 16.5] },
          { type: 'tex', tex: R`ds = \sqrt{dx^2 + dy^2}`, pos: [0.78, 0.3], at: [11.5, 20] },
          { type: 'tex', tex: R`L = \int_\alpha^\beta \sqrt{\left(\dfrac{dx}{dt}\right)^2 + \left(\dfrac{dy}{dt}\right)^2}\,dt`, pos: [0.5, 0.15], size: 'lg', at: 21 },
        ],
      },
      {
        title: 'One arch, measured', kind: 'board', dur: 26, heading: 'One arch of a cycloid',
        lines: [
          [1, R`x' = 1 - \cos t, \qquad y' = \sin t`, 'differentiate'],
          [5.5, R`(x')^2 + (y')^2 = 2 - 2\cos t = 4\sin^2\tfrac{t}{2}`, 'since 1 − cos t = 2 sin²(t/2)'],
          [11, R`\sqrt{(x')^2 + (y')^2} = 2\sin\tfrac{t}{2}`, 'positive on [0, 2π]'],
          [15.5, R`L = \int_0^{2\pi} 2\sin\tfrac{t}{2}\,dt = \Big[-4\cos\tfrac{t}{2}\Big]_0^{2\pi} = 8`, 'one arch'],
        ],
        captions: [
          [0, R`Measure one arch, $0 \le t \le 2\pi$. First the derivatives: $x' = 1 - \cos t$ and $y' = \sin t$.`],
          [5.5, R`Square and add. Since $\cos^2 t + \sin^2 t = 1$, the sum collapses to $2 - 2\cos t$, which equals $4\sin^2\dfrac{t}{2}$.`],
          [11, R`So the speed is $2\sin\dfrac{t}{2}$, which stays positive across the whole arch.`],
          [15.5, R`Integrate: $\Big[-4\cos\dfrac{t}{2}\Big]_0^{2\pi} = 4 + 4 = 8$.`],
          [20, R`One arch is exactly 8 units long. For a wheel of radius $r$, it is $8r$.`],
        ],
        questions: [{
          at: 25, type: 'num', q: R`Find the length of the curve $x = 4\cos t$, $y = 4\sin t$ for $0 \le t \le \pi$.`, answer: '4*pi',
          explain: R`The speed is $\sqrt{16\sin^2 t + 16\cos^2 t} = 4$, so $L = \displaystyle\int_0^\pi 4\,dt = 4\pi$: half a circle of radius 4.`,
        }],
      },
      {
        title: 'Polar coordinates', kind: '2d', dur: 30, view: [-3.2, 5.2, -2.6, 2.6], equal: true,
        captions: [
          [0, R`Polar coordinates locate a point another way: turn to an angle $\theta$, then walk out a distance $r$.`],
          [5.5, R`Here $r = 2$ and $\theta = \dfrac{\pi}{3}$. Dropping to the axis gives $x = r\cos\theta = 1$ and $y = r\sin\theta = \sqrt{3}$.`],
          [11.5, R`Going back the other way: $r^2 = x^2 + y^2$ and $\tan\theta = \dfrac{y}{x}$.`],
          [16, R`A polar equation ties $r$ to $\theta$. Watch $r = 4\cos\theta$ as $\theta$ sweeps from $0$ to $\pi$.`],
          [22, R`Past $\theta = \dfrac{\pi}{2}$, $r$ turns negative, so the point walks backward and draws the lower half.`],
          [26.5, R`The result looks like a circle through the origin. Next, we prove it.`],
        ],
        items: [
          { type: 'arrow', from: [0, 0], to: S([[1, 0], [5, PI / 3]], th => [2 * Math.cos(th), 2 * Math.sin(th)]), color: 'u', at: [0.6, 15.5] },
          { type: 'line', from: [0, 0], to: [1, 0], color: 'amber', width: 3.5, at: [5.5, 15.5] },
          { type: 'line', from: [1, 0], to: [1, Math.sqrt(3)], color: 'violet', dash: [5, 5], at: [5.5, 15.5] },
          { type: 'dot', x: 1, y: Math.sqrt(3), color: 'u', coords: true, at: [5, 15.5] },
          { type: 'tex', tex: R`x = r\cos\theta,\quad y = r\sin\theta`, pos: [0.8, 0.22], at: [5.5, 15.5] },
          { type: 'tex', tex: R`r^2 = x^2 + y^2,\quad \tan\theta = \dfrac{y}{x}`, pos: [0.8, 0.38], at: [11.5, 15.5] },
          { type: 'polar', r: '4*cos(t)', t: [0, PI], trace: [16.5, 25] },
          { type: 'arrow', from: [0, 0], to: S([[16.5, 0], [25, PI]], pol4), color: 'amber', at: 16.5 },
          { type: 'dot', ...XY([[16.5, 0], [25, PI]], pol4), color: 'amber', at: 16.5 },
          { type: 'tex', tex: R`r = 4\cos\theta`, pos: [0.82, 0.22], size: 'lg', at: 16 },
        ],
      },
      {
        title: 'Polar to Cartesian', kind: 'board', dur: 24, heading: 'Identify r = 4 cos θ',
        lines: [
          [1, R`r = 4\cos\theta`],
          [4.5, R`r^2 = 4r\cos\theta`, 'multiply by r'],
          [9, R`x^2 + y^2 = 4x`, 'convert'],
          [13.5, R`(x-2)^2 + y^2 = 4`, 'complete the square'],
        ],
        captions: [
          [0, R`To identify $r = 4\cos\theta$, multiply both sides by $r$. That creates pieces we know how to convert.`],
          [6, R`Replace $r^2$ with $x^2 + y^2$, and $r\cos\theta$ with $x$.`],
          [11, R`Move the $4x$ across and complete the square.`],
          [15, R`A circle of radius 2 centered at $(2, 0)$: exactly what we watched being drawn.`],
          [19, R`Multiplying by $r$ is the standard first move for $r = a\cos\theta$ and $r = a\sin\theta$.`],
        ],
        questions: [{
          at: 23, type: 'mc', q: R`Which Cartesian equation describes the polar curve $r = 6\sin\theta$?`,
          choices: [R`$x^2 + (y-3)^2 = 9$`, R`$(x-3)^2 + y^2 = 9$`, R`$x^2 + y^2 = 6$`, R`$x^2 + (y-6)^2 = 36$`], answer: 0,
          explain: R`Multiply by $r$: $x^2 + y^2 = 6y$, so $x^2 + (y-3)^2 = 9$, a circle of radius 3 centered at $(0, 3)$.`,
        }],
      },
      {
        title: 'Roses and cardioids', kind: '2d', dur: 28, view: [-2.3, 2.7, -1.6, 1.6], equal: true,
        captions: [
          [0, R`Shapes that are hopeless in $x$ and $y$ become one-line polar formulas. Here is the rose $r = \cos 3\theta$.`],
          [6, R`In $r = \cos k\theta$, odd $k$ gives $k$ petals and even $k$ gives $2k$. So $r = \cos 2\theta$ has four.`],
          [12.5, R`Where $\cos 2\theta$ is negative, the point lands on the opposite side. That is where the extra petals come from.`],
          [18, R`And $r = 1 + \cos\theta$ is a cardioid, a heart traced once as $\theta$ goes all the way around.`],
          [23, R`For slopes on any of these, treat them as parametric: $x = r(\theta)\cos\theta$, $y = r(\theta)\sin\theta$.`],
        ],
        items: [
          { type: 'polar', r: 'cos(3*t)', t: [0, PI], trace: [0.8, 5.5], at: [0, 11.8] },
          { type: 'tex', tex: R`r = \cos 3\theta`, pos: [0.17, 0.22], at: [0.6, 11.8] },
          { type: 'polar', r: 'cos(2*t)', t: [0, 2 * PI], trace: [6.5, 12.5], color: 'violet', at: [6, 17.6] },
          { type: 'tex', tex: R`r = \cos 2\theta`, pos: [0.17, 0.36], color: 'violet', at: [6, 17.6] },
          { type: 'polar', r: '1+cos(t)', t: [0, 2 * PI], trace: [18, 22.5], at: 18 },
          { type: 'tex', tex: R`r = 1 + \cos\theta`, pos: [0.17, 0.22], at: 18 },
        ],
        questions: [{
          at: 27, type: 'mc', q: R`How many petals does the rose $r = \cos 4\theta$ have?`,
          choices: [R`$8$`, R`$4$`, R`$16$`, R`$2$`], answer: 0,
          explain: R`$k = 4$ is even, so the rose has $2k = 8$ petals.`,
        }],
      },
      {
        title: 'Area in wedges', kind: '2d', dur: 28, view: [-1.1, 2.6, -1.1, 1.1], equal: true,
        keys: [{ at: 22, label: 'The polar area formula' }],
        captions: [
          [0, R`For area in polar coordinates, the natural slice is a thin pie wedge, not a rectangle.`],
          [5, R`A wedge of radius $r$ and angle $d\theta$ is the fraction $\dfrac{d\theta}{2\pi}$ of a disk, so its area is $\dfrac12 r^2\,d\theta$.`],
          [11.5, R`Fill one petal of $r = \cos 2\theta$ with wedges, from $\theta = -\dfrac{\pi}{4}$ to $\theta = \dfrac{\pi}{4}$.`],
          [17, R`Make the wedges thinner and they fill the petal exactly. Adding them up becomes an integral.`],
          [22, R`That is the polar area formula: $A = \dfrac12\displaystyle\int_\alpha^\beta r(\theta)^2\,d\theta$.`],
        ],
        items: [
          { type: 'polar', r: 'cos(2*t)', t: [0, 2 * PI], trace: [0.6, 4.5], color: 'muted' },
          { type: 'poly', points: [[0, 0], ...[0, 1, 2, 3, 4].map(j => rnd([0.9 * Math.cos(2.1 + 0.08 * j), 0.9 * Math.sin(2.1 + 0.08 * j)]))], color: 'amber', opacity: 0.4, at: [5, 11.2] },
          { type: 'tex', tex: R`\tfrac12 r^2\,d\theta`, xy: [-0.75, 0.95], color: 'amber', at: [6, 11.2] },
          ...wedges(8, 11.5, 0.5, 16.8),
          ...wedges(32, 17, 0.06, 28),
          { type: 'tex', tex: R`A = \dfrac12\int_\alpha^\beta r(\theta)^2\,d\theta`, pos: [0.8, 0.5], size: 'lg', at: 22 },
        ],
      },
      {
        title: 'One petal', kind: 'board', dur: 26, heading: 'Area of one petal of r = cos 2θ',
        lines: [
          [1, R`A = \dfrac12\int_{-\pi/4}^{\pi/4}\cos^2 2\theta\,d\theta`, 'between consecutive zeros'],
          [6, R`= \dfrac12\int_{-\pi/4}^{\pi/4}\dfrac{1 + \cos 4\theta}{2}\,d\theta`, 'power-reducing identity'],
          [11, R`= \dfrac14\Big[\theta + \dfrac{\sin 4\theta}{4}\Big]_{-\pi/4}^{\pi/4}`, 'integrate'],
          [15.5, R`= \dfrac14\cdot\dfrac{\pi}{2} = \dfrac{\pi}{8}`, 'the sine terms vanish'],
        ],
        captions: [
          [0, R`One petal runs between consecutive zeros of $\cos 2\theta$, from $\theta = -\dfrac{\pi}{4}$ to $\dfrac{\pi}{4}$.`],
          [6, R`Square $r$ and use the identity $\cos^2 u = \dfrac{1 + \cos 2u}{2}$.`],
          [11, R`Integrate term by term.`],
          [15.5, R`At both ends $\sin 4\theta = 0$, leaving $\dfrac14 \cdot \dfrac{\pi}{2}$. One petal has area $\dfrac{\pi}{8}$.`],
          [20.5, R`The limits matter: run $\theta$ over exactly the stretch that traces the region once.`],
        ],
        questions: [{
          at: 25, type: 'num', q: R`The circle $r = 2\sin\theta$ is traced once for $0 \le \theta \le \pi$. Find its area using $A = \dfrac12\int r^2\,d\theta$.`, answer: 'pi',
          explain: R`$\dfrac12\displaystyle\int_0^\pi 4\sin^2\theta\,d\theta = 2\cdot\dfrac{\pi}{2} = \pi$, the area of a circle of radius 1.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 18, heading: 'What to remember',
        lines: [
          [0.8, R`\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}`, 'parametric slope'],
          [4, R`L = \int_\alpha^\beta \sqrt{x'(t)^2 + y'(t)^2}\,dt`, 'length is the integral of speed'],
          [7.5, R`x = r\cos\theta,\quad y = r\sin\theta`, 'polar to Cartesian'],
          [11, R`A = \dfrac12\int_\alpha^\beta r^2\,d\theta`, 'add up wedges'],
        ],
        captions: [
          [0, R`A parametric curve follows a point through time. Its slope is $\dfrac{dy/dt}{dx/dt}$.`],
          [4, R`Its length is the integral of its speed.`],
          [7.5, R`Polar coordinates trade over-and-up for turn-and-walk.`],
          [11, R`Polar area adds up thin wedges of area $\dfrac12 r^2\,d\theta$.`],
          [14.5, R`Next, the same ideas move into three dimensions.`],
        ],
      },
    ],
  });

  /* ===================================================================== */
  /* Vectors, Dot & Cross Products                                          */
  /* ===================================================================== */
  const vPhi = phi => [1.8 * Math.cos(phi), 1.8 * Math.sin(phi)];
  const PHI4 = [[0.6, PI / 3], [4, PI / 5], [12.5, PI / 5], [15, PI / 2], [18.5, PI / 2], [21, 5 * PI / 6]];
  const PHI7 = [[0, PI / 2], [17, PI / 2], [20.5, 0.6], [22.5, 0], [26, 0], [28.5, PI / 2]];
  const v7 = phi => [1.5 * Math.cos(phi), 1.5 * Math.sin(phi), 0];
  const PC = [1 / 3, 1 / 3, 1 / 3], E1 = unit([1, -1, 0]), E2 = unit([1, 1, -2]);
  const inPlane = s => add(add(PC, E1, 0.75 * Math.cos(s)), E2, 0.75 * Math.sin(s));
  const LINE9 = [[10, 0], [15, 2.6], [16, 2.6], [20, -1], [21, -1], [23, 1]];
  const line9 = s => [2 - s, s, s];

  CJ.addFilm('vectors', {
    title: 'Vectors, dot & cross products, in motion',
    scenes: [
      {
        title: 'Into three dimensions', kind: 'title', dur: 8,
        kicker: 'Calculus III · Lesson 1 · Film', heading: 'Vectors, Dot & Cross Products', sub: 'Arrows that carry direction into three dimensions.',
        captions: [
          [0.4, R`Until now everything lived on a flat page. Calculus III lifts you off it, into space.`],
          [4.4, R`Velocity, force and wind all have a size and a direction. The tool for them is the vector.`],
        ],
      },
      {
        title: 'Coordinates in space', kind: '3d', dur: 28, range: 3, camera: { yaw: -0.7, pitch: 0.45, spin: 0.06 },
        captions: [
          [0, R`Add a third axis, $z$, perpendicular to the $xy$-plane. Now every point is a triple $(x, y, z)$.`],
          [5.5, R`To reach $(2, 1, 2)$: walk 2 along $x$, then 1 along $y$, then climb 2 in $z$.`],
          [11, R`The axes follow the right-hand rule: curl your fingers from $x$ toward $y$, and your thumb points up the $z$-axis.`],
          [17, R`Distance is Pythagoras twice. Across the floor: $\sqrt{2^2 + 1^2} = \sqrt{5}$. Then up: $\sqrt{5 + 2^2} = 3$.`],
          [23, R`In general, $d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}$.`],
        ],
        items: [
          { type: 'seg3d', from: [0, 0, 0], to: [2, 0, 0], color: 'amber', width: 3, trace: [6, 7.5] },
          { type: 'seg3d', from: [2, 0, 0], to: [2, 1, 0], color: 'violet', width: 3, trace: [7.5, 8.8] },
          { type: 'seg3d', from: [2, 1, 0], to: [2, 1, 2], color: 'blue', width: 3, trace: [8.8, 10.5] },
          { type: 'point3d', p: [2, 1, 2], label: '(2, 1, 2)', at: 10.5 },
          { type: 'seg3d', from: [0, 0, 0], to: [2, 1, 0], color: 'white', dash: [5, 5], trace: [17, 18.5], at: 17 },
          { type: 'seg3d', from: [0, 0, 0], to: [2, 1, 2], color: 'u', width: 3, trace: [19.5, 21.5], at: 19.5 },
          { type: 'tex', tex: R`d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}`, pos: [0.5, 0.12], at: 23 },
        ],
        questions: [{
          at: 27, type: 'num', q: R`Find the distance between $(1, 2, 3)$ and $(3, 5, 9)$.`, answer: '7',
          explain: R`$\sqrt{2^2 + 3^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$.`,
        }],
      },
      {
        title: 'Vectors are arrows', kind: '3d', dur: 28, range: 3, camera: { yaw: -0.6, pitch: 0.4, spin: 0.05 },
        captions: [
          [0, R`A vector is an arrow with a size and a direction. The unit vectors $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ point along the three axes.`],
          [6, R`$\mathbf{u} = \langle 2, 2, 1\rangle$ means move 2 in $x$, 2 in $y$, 1 in $z$. Slide it anywhere: it is still the same vector.`],
          [12, R`Add vectors tip to tail. Put $\mathbf{v} = \langle 0, -2, 2\rangle$ at the tip of $\mathbf{u}$, and the sum is $\langle 2, 0, 3\rangle$.`],
          [18, R`Length is Pythagoras again: $|\mathbf{u}| = \sqrt{4 + 4 + 1} = 3$.`],
          [22.5, R`Divide by the length to get a unit vector, pure direction: $\dfrac{\mathbf{u}}{|\mathbf{u}|} = \left\langle \tfrac23, \tfrac23, \tfrac13\right\rangle$.`],
        ],
        items: [
          { type: 'vector3d', to: [1, 0, 0], label: 'i', color: 'white', trace: [0.8, 2], at: [0.6, 11.5] },
          { type: 'vector3d', to: [0, 1, 0], label: 'j', color: 'white', trace: [1.6, 2.8], at: [0.6, 11.5] },
          { type: 'vector3d', to: [0, 0, 1], label: 'k', color: 'white', trace: [2.4, 3.6], at: [0.6, 11.5] },
          { type: 'vector3d', to: [2, 2, 1], label: 'u', trace: [6, 7.5], at: [6, 22.5] },
          { type: 'vector3d', from: { from: [0, 0, 0], to: [-2, -1, 0], t: [8, 10.5] }, to: { from: [2, 2, 1], to: [0, 1, 1], t: [8, 10.5] }, color: 'muted', at: [7.6, 11.6] },
          { type: 'vector3d', from: [2, 2, 1], to: [2, 0, 3], label: 'v', color: 'amber', trace: [12.5, 14], at: [12, 22.5] },
          { type: 'vector3d', to: [2, 0, 3], label: 'u + v', color: 'violet', trace: [15, 16.5], at: [15, 22.5] },
          { type: 'vector3d', to: { from: [2, 2, 1], to: [2 / 3, 2 / 3, 1 / 3], t: [23, 25.5] }, label: 'u/|u|', color: 'good', at: 22.5 },
          { type: 'tex', tex: R`|\mathbf{u}| = \sqrt{u_1^2 + u_2^2 + u_3^2}`, pos: [0.5, 0.12], at: 18 },
        ],
      },
      {
        title: 'The dot product', kind: '2d', dur: 28, view: [-2.6, 3.6, -1.0, 3.0], equal: true,
        keys: [{ at: 6, label: 'Dot product as alignment' }],
        captions: [
          [0, R`The dot product multiplies matching components and adds: $\mathbf{u}\cdot\mathbf{v} = u_1v_1 + u_2v_2 + u_3v_3$. The result is a number.`, 'The dot product multiplies matching components and adds: u dot v equals u one v one, plus u two v two, plus u three v three. The result is a number.'],
          [6, R`Geometrically it measures alignment: $\mathbf{u}\cdot\mathbf{v} = |\mathbf{u}|\,|\mathbf{v}|\cos\theta$. Here $\mathbf{v}$ leans along $\mathbf{u}$, so it is positive.`, 'Geometrically it measures alignment: u dot v equals the length of u, times the length of v, times cosine theta. Here v leans along u, so it is positive.'],
          [13, R`At a right angle $\cos\theta = 0$, so $\mathbf{u}\cdot\mathbf{v} = 0$. A zero dot product is the test for perpendicular.`, 'At a right angle, cosine theta is zero, so u dot v is zero. A zero dot product is the test for perpendicular.'],
          [19, R`Lean past $90^\circ$ and the dot product turns negative.`, 'Lean past 90 degrees and the dot product turns negative.'],
          [23, R`The amber shadow is the projection of $\mathbf{v}$ onto $\mathbf{u}$. Work is $W = \mathbf{F}\cdot\mathbf{d}$: only the aligned part counts.`, 'The amber shadow is the projection of v onto u. Work is W equals F dot d: only the aligned part of the force counts.'],
        ],
        items: [
          { type: 'arrow', from: [0, 0], to: [3, 0], color: 'u', trace: [0.6, 2] },
          { type: 'label', text: 'u', xy: [3.05, 0.2], color: 'u' },
          { type: 'arrow', from: [0, 0], to: S(PHI4, vPhi), color: 'violet', trace: [1.2, 2.6] },
          { type: 'label', text: 'v', xy: S(PHI4, p => vPhi(p).map(c => c * 1.13)), color: 'violet', at: 2.6 },
          { type: 'line', from: [0, 0], to: S(PHI4, p => [1.8 * Math.cos(p), 0]), color: 'amber', width: 5, at: 6 },
          { type: 'line', from: S(PHI4, vPhi), to: S(PHI4, p => [1.8 * Math.cos(p), 0]), color: 'muted', dash: [4, 4], at: 6 },
          { type: 'tex', tex: R`\mathbf{u}\cdot\mathbf{v} = |\mathbf{u}|\,|\mathbf{v}|\cos\theta`, pos: [0.28, 0.13], at: 6 },
          { type: 'tex', tex: R`\mathbf{u}\cdot\mathbf{v} > 0`, pos: [0.8, 0.28], color: 'good', at: [8, 12.6] },
          { type: 'tex', tex: R`\mathbf{u}\cdot\mathbf{v} = 0`, pos: [0.8, 0.28], color: 'amber', at: [14.5, 18.6] },
          { type: 'tex', tex: R`\mathbf{u}\cdot\mathbf{v} < 0`, pos: [0.8, 0.28], color: 'red', at: [20.5, 28] },
        ],
      },
      {
        title: 'Angle and projection', kind: 'board', dur: 25, heading: 'u = ⟨2, 2, 1⟩, v = ⟨3, 0, 4⟩',
        lines: [
          [1, R`\mathbf{u}\cdot\mathbf{v} = 2\cdot3 + 2\cdot0 + 1\cdot4 = 10`, 'dot product'],
          [5, R`|\mathbf{u}| = \sqrt{4+4+1} = 3,\qquad |\mathbf{v}| = \sqrt{9+0+16} = 5`, 'lengths'],
          [9.5, R`\cos\theta = \dfrac{10}{3\cdot5} = \dfrac23 \;\Rightarrow\; \theta \approx 48.2^\circ`, 'angle'],
          [15, R`\operatorname{proj}_{\mathbf{u}}\mathbf{v} = \dfrac{\mathbf{u}\cdot\mathbf{v}}{|\mathbf{u}|^2}\,\mathbf{u} = \dfrac{10}{9}\langle 2, 2, 1\rangle`, 'projection'],
        ],
        captions: [
          [0, R`A worked example with $\mathbf{u} = \langle 2, 2, 1\rangle$ and $\mathbf{v} = \langle 3, 0, 4\rangle$. The dot product is $6 + 0 + 4 = 10$.`],
          [5, R`Their lengths are $3$ and $5$.`],
          [9.5, R`So $\cos\theta = \dfrac{10}{15} = \dfrac23$, and the angle is about $48.2^\circ$.`],
          [15, R`The projection of $\mathbf{v}$ onto $\mathbf{u}$ rescales $\mathbf{u}$ by $\dfrac{\mathbf{u}\cdot\mathbf{v}}{|\mathbf{u}|^2} = \dfrac{10}{9}$.`, 'The projection of v onto u rescales u by u dot v over the length of u squared, which is ten ninths.'],
          [20, R`Rearranged like this, the dot product gives the angle between any two vectors, in any dimension.`],
        ],
        questions: [{
          at: 24, type: 'num', q: R`Compute $\mathbf{u}\cdot\mathbf{v}$ for $\mathbf{u} = \langle 2, -1, 3\rangle$ and $\mathbf{v} = \langle 4, 5, 1\rangle$.`, answer: '6',
          explain: R`$2\cdot4 + (-1)\cdot5 + 3\cdot1 = 8 - 5 + 3 = 6$. Positive, so the angle between them is acute.`,
        }],
      },
      {
        title: 'Projection in space', kind: '3d', dur: 21, range: 3.5, camera: { yaw: -0.5, pitch: 0.35, spin: 0.08 },
        captions: [
          [0, R`Here are the same two vectors in space: $\mathbf{u} = \langle 2, 2, 1\rangle$ and $\mathbf{v} = \langle 3, 0, 4\rangle$.`],
          [5, R`Drop a perpendicular from the tip of $\mathbf{v}$ to the line through $\mathbf{u}$.`],
          [10, R`It lands on the projection, $\dfrac{10}{9}\mathbf{u} \approx \langle 2.22, 2.22, 1.11\rangle$, a little longer than $\mathbf{u}$ itself.`],
          [15.5, R`The leftover piece $\mathbf{v} - \operatorname{proj}_{\mathbf{u}}\mathbf{v}$ is perpendicular to $\mathbf{u}$: its dot product with $\mathbf{u}$ is $0$.`, 'The leftover piece, v minus the projection, is perpendicular to u: its dot product with u is zero.'],
        ],
        items: [
          { type: 'seg3d', from: [-1, -1, -0.5], to: [3, 3, 1.5], color: 'muted', dash: [5, 5], at: 5 },
          { type: 'vector3d', to: [2, 2, 1], label: 'u', trace: [0.6, 2] },
          { type: 'vector3d', to: [3, 0, 4], label: 'v', color: 'violet', trace: [1.5, 3] },
          { type: 'seg3d', from: [3, 0, 4], to: [20 / 9, 20 / 9, 10 / 9], color: 'white', dash: [5, 4], trace: [6, 8.5], at: 6 },
          { type: 'vector3d', to: [20 / 9, 20 / 9, 10 / 9], label: 'proj', color: 'amber', width: 4, trace: [10, 12], at: 10 },
        ],
      },
      {
        title: 'The cross product', kind: '3d', dur: 37, range: 3, camera: { yaw: -0.9, pitch: 0.35, spin: 0.04 },
        keys: [{ at: 11.5, label: 'Cross product as area' }],
        captions: [
          [0, R`The cross product $\mathbf{u}\times\mathbf{v}$ is a new vector, perpendicular to both $\mathbf{u}$ and $\mathbf{v}$.`, 'The cross product, u cross v, is a new vector, perpendicular to both u and v.'],
          [5.5, R`Its direction follows the right-hand rule: curl your fingers from $\mathbf{u}$ toward $\mathbf{v}$, and your thumb points along $\mathbf{u}\times\mathbf{v}$.`, 'Its direction follows the right-hand rule: curl your fingers from u toward v, and your thumb points along u cross v.'],
          [11.5, R`Its length is the area of the parallelogram they span, $|\mathbf{u}|\,|\mathbf{v}|\sin\theta$. Here that is $2 \cdot 1.5 = 3$.`, 'Its length is the area of the parallelogram they span: the length of u, times the length of v, times sine theta. Here that is 2 times 1.5, which is 3.'],
          [17, R`Tilt $\mathbf{v}$ toward $\mathbf{u}$. The parallelogram flattens, and the cross product shrinks with it.`],
          [22.5, R`When the vectors are parallel, the area is zero, and so is $\mathbf{u}\times\mathbf{v}$.`, 'When the vectors are parallel, the area is zero, and so is u cross v.'],
          [27, R`Order matters. Swap them and the arrow flips: $\mathbf{v}\times\mathbf{u} = -\,\mathbf{u}\times\mathbf{v}$.`, 'Order matters. Swap them and the arrow flips: v cross u is the negative of u cross v.'],
          [32, R`Only three dimensions have this product. It hands you a normal vector and an area in one step.`],
        ],
        items: [
          { type: 'vector3d', to: [2, 0, 0], label: 'u', trace: [0.6, 2] },
          { type: 'vector3d', to: S(PHI7, v7), label: 'v', color: 'violet', trace: [1.4, 2.8] },
          { type: 'seg3d', from: [2, 0, 0], to: S(PHI7, p => add([2, 0, 0], v7(p))), color: 'white', dash: [5, 5], at: 11.5 },
          { type: 'seg3d', from: S(PHI7, v7), to: S(PHI7, p => add([2, 0, 0], v7(p))), color: 'white', dash: [5, 5], at: 11.5 },
          { type: 'vector3d', to: S(PHI7, p => [0, 0, 3 * Math.sin(p)]), label: 'u × v', color: 'amber', width: 4, trace: [3, 5], at: 3 },
          { type: 'vector3d', to: [0, 0, -3], label: 'v × u', color: 'red', width: 4, trace: [28.5, 30.5], at: 28.5 },
          { type: 'tex', tex: R`|\mathbf{u}\times\mathbf{v}| = |\mathbf{u}|\,|\mathbf{v}|\sin\theta`, pos: [0.5, 0.12], at: 11.5 },
        ],
        questions: [{
          at: 36, type: 'mc', q: R`For nonzero vectors $\mathbf{u}$ and $\mathbf{v}$, when is $\mathbf{u}\times\mathbf{v} = \mathbf{0}$?`,
          choices: [R`When $\mathbf{u}$ and $\mathbf{v}$ are parallel`, R`When $\mathbf{u}$ and $\mathbf{v}$ are perpendicular`, R`When $|\mathbf{u}| = |\mathbf{v}|$`, R`Never`], answer: 0,
          explain: R`$|\mathbf{u}\times\mathbf{v}| = |\mathbf{u}|\,|\mathbf{v}|\sin\theta$, which is zero exactly when $\theta = 0$ or $\pi$: the parallelogram collapses.`,
        }],
      },
      {
        title: 'Computing a cross product', kind: 'board', dur: 30, heading: 'u = ⟨1, 2, 0⟩, v = ⟨0, 1, 3⟩',
        lines: [
          [1, R`\mathbf{u}\times\mathbf{v} = \begin{vmatrix}\mathbf{i} & \mathbf{j} & \mathbf{k}\\ 1 & 2 & 0\\ 0 & 1 & 3\end{vmatrix}`, 'set up'],
          [6, R`= (2\cdot3 - 0\cdot1)\,\mathbf{i} - (1\cdot3 - 0\cdot0)\,\mathbf{j} + (1\cdot1 - 2\cdot0)\,\mathbf{k}`, 'expand; mind the minus'],
          [11, R`= \langle 6,\, -3,\, 1\rangle`],
          [15, R`\langle 6,-3,1\rangle\cdot\mathbf{u} = 0,\qquad \langle 6,-3,1\rangle\cdot\mathbf{v} = 0`, 'check'],
          [20, R`|\mathbf{u}\times\mathbf{v}| = \sqrt{36 + 9 + 1} = \sqrt{46} \approx 6.78`, 'parallelogram area'],
        ],
        captions: [
          [0, R`To compute $\mathbf{u}\times\mathbf{v}$, expand a 3 by 3 determinant. Take $\mathbf{u} = \langle 1, 2, 0\rangle$ and $\mathbf{v} = \langle 0, 1, 3\rangle$.`, 'To compute u cross v, expand a 3 by 3 determinant. Take u equal to the vector 1, 2, 0, and v equal to the vector 0, 1, 3.'],
          [6, R`Each component is a 2 by 2 cross-multiplication. Watch the middle one: it carries a minus sign.`],
          [11, R`The result is $\langle 6, -3, 1\rangle$.`],
          [15, R`Always check: dot it with $\mathbf{u}$ and with $\mathbf{v}$. Both give $0$, so it really is perpendicular to both.`, 'Always check: dot it with u and with v. Both give zero, so it really is perpendicular to both.'],
          [20, R`Its length, $\sqrt{46}$, is the area of the parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$.`],
          [25, R`Rule of thumb: angles and projections call for the dot product; normals and areas call for the cross product.`],
        ],
        questions: [{
          at: 29, type: 'mc', q: R`Given $\mathbf{u}\times\mathbf{v} = \langle 6, -3, 1\rangle$, what is $\mathbf{v}\times\mathbf{u}$?`,
          choices: [R`$\langle -6, 3, -1\rangle$`, R`$\langle 6, -3, 1\rangle$`, R`$\langle 0, 0, 0\rangle$`, R`$\langle 1, -3, 6\rangle$`], answer: 0,
          explain: R`Swapping the order flips the arrow: $\mathbf{v}\times\mathbf{u} = -\,\mathbf{u}\times\mathbf{v} = \langle -6, 3, -1\rangle$.`,
        }],
      },
      {
        title: 'Lines in space', kind: '3d', dur: 26, range: 3, camera: { yaw: -0.8, pitch: 0.4, spin: 0.06 },
        captions: [
          [0, R`A line in space needs a starting point $P_0$ and a direction vector $\mathbf{v}$.`],
          [5, R`Start at $P_0 = (2, 0, 0)$ and point along $\mathbf{v} = \langle -1, 1, 1\rangle$.`],
          [10, R`After time $t$ you are at $\mathbf{r}(t) = \langle 2, 0, 0\rangle + t\,\langle -1, 1, 1\rangle = \langle 2 - t,\, t,\, t\rangle$.`],
          [16, R`Negative $t$ walks backward. As $t$ runs over every real number, the point sweeps out the whole line.`],
          [21, R`At $t = 1$ you land on $(1, 1, 1)$, the tip of $\mathbf{v}$ placed at $P_0$.`],
        ],
        items: [
          { type: 'point3d', p: [2, 0, 0], label: 'P₀', color: 'white', at: 0.6 },
          { type: 'vector3d', from: [2, 0, 0], to: [1, 1, 1], label: 'v', color: 'amber', width: 4, trace: [5, 6.5], at: 5 },
          { type: 'curve3d', x: '2-t', y: 't', z: 't', t: [0, 2.6], trace: [10, 15], at: 10 },
          { type: 'curve3d', x: '2+t', y: '-t', z: '-t', t: [0, 1.2], trace: [16, 19], at: 16 },
          { type: 'point3d', p: S(LINE9, line9), color: 'u', at: 10 },
          { type: 'tex', tex: R`\mathbf{r}(t) = \mathbf{r}_0 + t\,\mathbf{v}`, pos: [0.5, 0.12], size: 'lg', at: 10 },
        ],
      },
      {
        title: 'Planes and normals', kind: '3d', dur: 30, range: 2, camera: { yaw: -0.75, pitch: 0.35, spin: 0.06 },
        keys: [{ at: 23.5, label: 'The equation of a plane' }],
        captions: [
          [0, R`A plane is pinned down by one point and a normal vector $\mathbf{n} = \langle a, b, c\rangle$ sticking straight out of it.`],
          [6, R`Take $P(1,0,0)$, $Q(0,1,0)$ and $R(0,0,1)$. The arrows $\vec{PQ}$ and $\vec{PR}$ lie in their plane.`, 'Take the points P, Q and R, one unit out along each axis. The arrows P Q and P R lie in their plane.'],
          [12, R`Their cross product is perpendicular to both, so it is perpendicular to the plane: $\mathbf{n} = \langle 1, 1, 1\rangle$.`],
          [18, R`Any arrow lying in the plane is perpendicular to $\mathbf{n}$, so its dot product with $\mathbf{n}$ is zero.`],
          [23.5, R`For a point $(x, y, z)$ that reads $a(x-x_0) + b(y-y_0) + c(z-z_0) = 0$: the equation of the plane.`],
        ],
        items: [
          { type: 'point3d', p: [1, 0, 0], label: 'P', color: 'white', at: 6 },
          { type: 'point3d', p: [0, 1, 0], label: 'Q', color: 'white', at: 6 },
          { type: 'point3d', p: [0, 0, 1], label: 'R', color: 'white', at: 6 },
          { type: 'vector3d', from: [1, 0, 0], to: [0, 1, 0], color: 'amber', trace: [7.5, 9], at: 7.5 },
          { type: 'vector3d', from: [1, 0, 0], to: [0, 0, 1], color: 'violet', trace: [8.5, 10], at: 8.5 },
          { type: 'surface', f: '1-x-y', domain: [-0.4, 1.4, -0.4, 1.4], n: 16, color: 'blue', opacity: 0.35, at: 10.5 },
          { type: 'vector3d', from: PC, to: add(PC, [0.8, 0.8, 0.8]), label: 'n', color: 'good', width: 4, trace: [12.5, 14], at: 12.5 },
          { type: 'vector3d', from: PC, to: S([[18.5, 0], [28.5, 2 * PI]], inPlane), color: 'u', at: 18.5 },
          { type: 'tex', tex: R`a(x-x_0) + b(y-y_0) + c(z-z_0) = 0`, pos: [0.5, 0.12], size: 'lg', at: 23.5 },
        ],
      },
      {
        title: 'A plane through three points', kind: 'board', dur: 25, heading: 'The plane through P, Q, R',
        lines: [
          [1, R`\vec{PQ} = \langle -1, 1, 0\rangle,\qquad \vec{PR} = \langle -1, 0, 1\rangle`, 'two arrows in the plane'],
          [5.5, R`\mathbf{n} = \vec{PQ}\times\vec{PR} = \langle 1, 1, 1\rangle`, 'cross product'],
          [10, R`1(x-1) + 1(y-0) + 1(z-0) = 0`, 'point-normal form at P'],
          [14.5, R`x + y + z = 1`, 'simplify'],
        ],
        captions: [
          [0, R`Find the plane through $P(1,0,0)$, $Q(0,1,0)$ and $R(0,0,1)$. Start with two arrows that lie in it.`],
          [5.5, R`Their cross product is the normal: $\mathbf{n} = \langle 1, 1, 1\rangle$.`],
          [10, R`Plug the normal and the point $P$ into the point-normal form.`],
          [14.5, R`Simplify to $x + y + z = 1$. The coefficients of $x$, $y$, $z$ are exactly the normal vector.`],
          [19.5, R`Check with $Q$: $0 + 1 + 0 = 1$. It works.`],
        ],
        questions: [{
          at: 24, type: 'mc', q: R`Which equation describes the plane through $(2, 0, 1)$ with normal vector $\langle 3, 1, -2\rangle$?`,
          choices: [R`$3x + y - 2z = 4$`, R`$3x + y - 2z = 0$`, R`$2x + z = 4$`, R`$3x + y - 2z = 8$`], answer: 0,
          explain: R`$3(x-2) + 1(y-0) - 2(z-1) = 0$ expands to $3x + y - 2z = 4$. Check: $6 + 0 - 2 = 4$.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 18, heading: 'What to remember',
        lines: [
          [0.8, R`|\mathbf{v}| = \sqrt{v_1^2 + v_2^2 + v_3^2}`, 'length'],
          [4, R`\mathbf{u}\cdot\mathbf{v} = |\mathbf{u}|\,|\mathbf{v}|\cos\theta`, 'alignment; zero means perpendicular'],
          [7.5, R`|\mathbf{u}\times\mathbf{v}| = |\mathbf{u}|\,|\mathbf{v}|\sin\theta`, 'a normal vector and an area'],
          [11, R`a(x-x_0) + b(y-y_0) + c(z-z_0) = 0`, 'plane from a point and a normal'],
        ],
        captions: [
          [0, R`Vectors are arrows: add them tip to tail and measure them with Pythagoras.`],
          [4, R`The dot product measures alignment, and zero means perpendicular.`],
          [7.5, R`The cross product builds a perpendicular vector whose length is an area.`],
          [11, R`A plane needs one point and a normal vector.`],
          [14.5, R`Next, vectors start to move: curves in space.`],
        ],
      },
    ],
  });

  /* ===================================================================== */
  /* Curves in Space                                                        */
  /* ===================================================================== */
  const helix = s => [Math.cos(s), Math.sin(s), s];
  const hv = s => [-Math.sin(s), Math.cos(s), 1];
  const ha = s => [-Math.cos(s), -Math.sin(s), 0];
  const H2 = [[0.6, -PI], [9, PI]];
  const H3 = [[1, -PI + 0.3], [28, PI - 0.3]];
  const big = s => [-1.6 + 2 * Math.cos(s), 2 * Math.sin(s)];
  const small = s => [2.4 + 0.5 * Math.cos(s), 0.5 * Math.sin(s)];
  const OSC = [[6, 0], [12, 0], [16, 0.9], [18, 0.9], [22, -0.8], [24, -0.8], [27, 0]];
  const osc = x => { const d = 2 * x, q = 1 + d * d; return { c: [x - d * q / 2, x * x + q / 2], r: Math.pow(q, 1.5) / 2 }; };
  const helix3 = s => [3 * Math.cos(s), 3 * Math.sin(s), 4 * s];
  function chords(n, t0, step, t1, color) {
    const out = [];
    for (let i = 0; i < n; i++) out.push({ type: 'seg3d', from: rnd(helix3(2 * PI * i / n)), to: rnd(helix3(2 * PI * (i + 1) / n)), color, width: 2.4, at: [t0 + i * step, t1] });
    return out;
  }

  CJ.addFilm('curves', {
    title: 'Curves in space, in motion',
    scenes: [
      {
        title: 'Following a particle', kind: 'title', dur: 8,
        kicker: 'Calculus III · Lesson 2 · Film', heading: 'Curves in Space', sub: 'Following a particle through three dimensions.',
        captions: [
          [0.4, R`In Calculus II, a parametric curve followed a point across the plane.`],
          [4.4, R`Give it a third coordinate and it can fly through the room. That path is a space curve.`],
        ],
      },
      {
        title: 'A fly in the room', kind: '3d', dur: 26, range: 3.5, camera: { yaw: -0.7, pitch: 0.35, spin: 0.06 },
        captions: [
          [0, R`A vector-valued function $\mathbf{r}(t) = \langle x(t), y(t), z(t)\rangle$ gives a position for every time $t$.`],
          [5.5, R`Here is $\mathbf{r}(t) = \langle \cos t, \sin t, t\rangle$. Watch the point trace its path.`],
          [10.5, R`Its shadow on the floor, $\langle \cos t, \sin t\rangle$, goes around the unit circle.`],
          [15, R`Meanwhile its height $z = t$ climbs at a steady rate. Circle plus climb: a helix.`],
          [20.5, R`Every space curve is just three ordinary functions of $t$, running side by side.`],
        ],
        items: [
          { type: 'curve3d', x: 'cos(t)', y: 'sin(t)', z: '0', t: [-PI, PI], color: 'muted', trace: [0.6, 9] },
          { type: 'curve3d', x: 'cos(t)', y: 'sin(t)', z: 't', t: [-PI, PI], trace: [0.6, 9] },
          { type: 'point3d', p: S(H2, helix), color: 'amber', drop: true },
          { type: 'tex', tex: R`\mathbf{r}(t) = \langle \cos t,\, \sin t,\, t\rangle`, pos: [0.5, 0.12], size: 'lg', at: 5.5 },
        ],
      },
      {
        title: 'Velocity and acceleration', kind: '3d', dur: 29, range: 3.5, camera: { yaw: -0.7, pitch: 0.3, spin: 0.05 },
        keys: [{ at: 5.5, label: 'Velocity is the derivative' }],
        captions: [
          [0, R`Calculus on vector functions works one component at a time: differentiate $x$, $y$ and $z$ separately.`],
          [5.5, R`The derivative $\mathbf{r}'(t)$ is the velocity, in amber. It always points along the curve, in the direction of motion.`],
          [11.5, R`Its length is the speed. For this helix, $|\mathbf{r}'(t)| = \sqrt{2}$ at every instant.`],
          [16.5, R`Differentiate again for the acceleration $\mathbf{r}''(t)$, in violet. It is horizontal and points straight at the $z$-axis.`],
          [23, R`The speed never changes, yet the acceleration is never zero. Turning is a kind of acceleration too.`],
        ],
        items: [
          { type: 'curve3d', x: 'cos(t)', y: 'sin(t)', z: 't', t: [-PI, PI] },
          { type: 'point3d', p: S(H3, helix, true), color: 'white' },
          { type: 'vector3d', from: S(H3, helix, true), to: S(H3, s => add(helix(s), hv(s)), true), label: 'v', color: 'amber', width: 3.5, at: 5.5 },
          { type: 'vector3d', from: S(H3, helix, true), to: S(H3, s => add(helix(s), ha(s)), true), label: 'a', color: 'violet', width: 3.5, at: 16.5 },
          { type: 'tex', tex: R`\mathbf{v}(t) = \mathbf{r}'(t) = \langle x'(t),\, y'(t),\, z'(t)\rangle`, pos: [0.5, 0.12], at: [1, 16] },
          { type: 'tex', tex: R`\mathbf{a}(t) = \mathbf{r}''(t)`, pos: [0.5, 0.12], color: 'violet', at: 16.5 },
        ],
      },
      {
        title: 'The helix, by hand', kind: 'board', dur: 25, heading: 'Velocity, speed, acceleration',
        lines: [
          [1, R`\mathbf{r}(t) = \langle \cos t,\, \sin t,\, t\rangle`, 'position'],
          [5, R`\mathbf{v}(t) = \langle -\sin t,\, \cos t,\, 1\rangle`, 'differentiate each component'],
          [10, R`|\mathbf{v}(t)| = \sqrt{\sin^2 t + \cos^2 t + 1} = \sqrt{2}`, 'constant speed'],
          [15, R`\mathbf{a}(t) = \langle -\cos t,\, -\sin t,\, 0\rangle`, 'points at the z-axis'],
        ],
        captions: [
          [0, R`Here is the same computation on paper. Start with the position.`],
          [5, R`Differentiate each component to get the velocity.`],
          [10, R`Square, add and take the root. Since $\sin^2 t + \cos^2 t = 1$, the speed is $\sqrt{2}$, a constant.`],
          [15, R`Differentiate once more. The acceleration has no $z$-part and points from the particle back toward the axis.`],
          [20, R`The speed formula $\sqrt{x'(t)^2 + y'(t)^2 + z'(t)^2}$ works for every space curve.`],
        ],
        questions: [{
          at: 24, type: 'num', q: R`A particle moves along $\mathbf{r}(t) = \langle 6\cos t,\, 6\sin t,\, 8t\rangle$. What is its speed?`, answer: '10',
          explain: R`$\mathbf{r}'(t) = \langle -6\sin t, 6\cos t, 8\rangle$, so the speed is $\sqrt{36 + 64} = 10$.`,
        }],
      },
      {
        title: 'Turning is accelerating', kind: '2d', dur: 27, view: [-3.4, 3.4, -2.7, 2.7], equal: true,
        captions: [
          [0, R`Why does a constant-speed motion accelerate? Look from above at a circle of radius 2, traced at a steady pace.`],
          [5.5, R`The velocity keeps its length but keeps changing direction. A changing velocity is an acceleration.`],
          [11, R`For $\mathbf{r}(t) = \langle R\cos t, R\sin t\rangle$, differentiating twice gives $\mathbf{r}''(t) = -\mathbf{r}(t)$: it points at the center.`],
          [17, R`That is why you feel pushed sideways in a car taking a curve at a steady speed.`],
          [21.5, R`Newton's law $\mathbf{F} = m\mathbf{a}$ ties that second derivative of position to the force that bends the path.`],
        ],
        items: [
          { type: 'circle', c: [0, 0], r: 2, trace: [0.6, 3], color: 'muted' },
          { type: 'dot', x: 0, y: 0, color: 'muted', r: 3 },
          { type: 'arrow', from: S([[0.6, 0], [27, 3 * PI]], s => [2 * Math.cos(s), 2 * Math.sin(s)], true), to: S([[0.6, 0], [27, 3 * PI]], s => [2 * Math.cos(s) - 1.2 * Math.sin(s), 2 * Math.sin(s) + 1.2 * Math.cos(s)], true), color: 'amber', at: 3 },
          { type: 'arrow', from: S([[0.6, 0], [27, 3 * PI]], s => [2 * Math.cos(s), 2 * Math.sin(s)], true), to: S([[0.6, 0], [27, 3 * PI]], s => [Math.cos(s), Math.sin(s)], true), color: 'violet', at: 8 },
          { type: 'dot', ...XY([[0.6, 0], [27, 3 * PI]], s => [2 * Math.cos(s), 2 * Math.sin(s)], true), color: 'white' },
          { type: 'tex', tex: R`\mathbf{v}`, pos: [0.15, 0.3], color: 'amber', at: 3 },
          { type: 'tex', tex: R`\mathbf{a} = -\mathbf{r}`, pos: [0.15, 0.42], color: 'violet', at: 8 },
        ],
        questions: [{
          at: 26, type: 'mc', q: R`The helix $\mathbf{r}(t) = \langle \cos t, \sin t, t\rangle$ moves at constant speed $\sqrt{2}$. What is true of its acceleration?`,
          choices: [R`It points horizontally toward the $z$-axis`, R`It is zero, because the speed is constant`, R`It points straight up`, R`It points along the velocity`], answer: 0,
          explain: R`$\mathbf{a}(t) = \langle -\cos t, -\sin t, 0\rangle$: no vertical part, aimed from the particle back at the axis. It is what keeps the particle turning.`,
        }],
      },
      {
        title: 'Arc length', kind: '3d', dur: 26, range: 3.5, zScale: 0.15, camera: { yaw: -0.7, pitch: 0.3, zoom: 0.9, spin: 0.05 },
        keys: [{ at: 17.5, label: 'Arc length in space' }],
        captions: [
          [0, R`How far does a particle travel? Take one turn of $\mathbf{r}(t) = \langle 3\cos t, 3\sin t, 4t\rangle$, for $0 \le t \le 2\pi$.`],
          [6, R`Chop the path into short pieces. Each piece is nearly straight, with length close to speed times $dt$.`],
          [12, R`More pieces, thinner pieces, and the chain hugs the curve. In the limit, the sum becomes an integral.`],
          [17.5, R`So arc length is the integral of speed, the same formula as for parametric curves, now with a $z$ term.`],
          [22, R`Here the speed is the constant $5$, so the answer will come quickly.`],
        ],
        items: [
          { type: 'curve3d', x: '3*cos(t)', y: '3*sin(t)', z: '4*t', t: [0, 2 * PI], trace: [0.6, 5.5], color: 'muted' },
          ...chords(6, 6, 0.6, 11.8, 'amber'),
          ...chords(24, 12, 0.12, 26, 'u'),
          { type: 'tex', tex: R`L = \int_a^b |\mathbf{r}'(t)|\,dt`, pos: [0.5, 0.12], size: 'lg', at: 17.5 },
        ],
      },
      {
        title: 'One turn, measured', kind: 'board', dur: 25, heading: 'Length of one turn of a helix',
        lines: [
          [1, R`\mathbf{r}'(t) = \langle -3\sin t,\, 3\cos t,\, 4\rangle`, 'velocity'],
          [5.5, R`|\mathbf{r}'(t)| = \sqrt{9\sin^2 t + 9\cos^2 t + 16} = \sqrt{25} = 5`, 'speed'],
          [10.5, R`L = \int_0^{2\pi} 5\,dt = 10\pi \approx 31.4`, 'integrate'],
        ],
        captions: [
          [0, R`Differentiate $\langle 3\cos t, 3\sin t, 4t\rangle$ one component at a time.`],
          [5.5, R`Square and add: $9\sin^2 t + 9\cos^2 t = 9$, plus $16$, makes $25$. The speed is $5$.`],
          [10.5, R`A constant speed for $2\pi$ units of time gives $L = 10\pi$, about $31.4$.`],
          [15, R`Arc length integrals are often impossible by hand. Textbook curves are built so the root comes out clean.`],
          [20, R`So expand first, and look for a constant or a perfect square under the root.`],
        ],
        questions: [{
          at: 24, type: 'num', q: R`Find the length of $\mathbf{r}(t) = \langle 6\cos t,\, 6\sin t,\, 8t\rangle$ for $0 \le t \le \pi$.`, answer: '10*pi',
          explain: R`The speed is $\sqrt{36 + 64} = 10$, so $L = \displaystyle\int_0^\pi 10\,dt = 10\pi$.`,
        }],
      },
      {
        title: 'Distance as area', kind: '2d', dur: 26, view: [-0.6, 3.9, -1.6, 12.6],
        captions: [
          [0, R`Here is a curve with a changing speed: $\mathbf{r}(t) = \left\langle 2t,\, t^2,\, \tfrac13 t^3\right\rangle$.`],
          [5, R`Square the velocity components: $4 + 4t^2 + t^4 = (t^2 + 2)^2$, a perfect square. So the speed is $t^2 + 2$.`],
          [11, R`Graph the speed against time. The distance traveled is the area under that graph.`],
          [16.5, R`From $t = 0$ to $t = 3$: $\displaystyle\int_0^3 (t^2 + 2)\,dt = 9 + 6 = 15$.`],
          [21, R`Any arc length is an area like this: the area under the speed graph.`],
        ],
        items: [
          { type: 'fn', f: 'x^2+2', from: 0, to: 3, trace: [11, 13], label: { text: 'speed', x: 2.6 } },
          { type: 'area', f: 'x^2+2', a: 0, b: 3, sweep: [13.5, 17] },
          { type: 'label', text: 't', xy: [3.6, -0.9], color: 'muted' },
          { type: 'tex', tex: R`|\mathbf{r}'(t)| = \sqrt{4 + 4t^2 + t^4} = t^2 + 2`, pos: [0.36, 0.17], at: 5 },
          { type: 'tex', tex: R`L = 15`, xy: [1.6, 2.4], size: 'lg', color: 'white', at: 17 },
        ],
        questions: [{
          at: 25, type: 'num', q: R`Same curve, $\mathbf{r}(t) = \left\langle 2t,\, t^2,\, \tfrac13 t^3\right\rangle$. Find its length from $t = 0$ to $t = 1$.`, answer: '7/3',
          explain: R`$\displaystyle\int_0^1 (t^2 + 2)\,dt = \dfrac13 + 2 = \dfrac73$.`,
        }],
      },
      {
        title: 'The unit tangent', kind: '2d', dur: 28, view: [-4.4, 3.8, -2.5, 2.5], equal: true,
        keys: [{ at: 12, label: 'What curvature measures' }],
        captions: [
          [0, R`To study the shape of a path, throw away speed and keep direction: the unit tangent $\mathbf{T} = \dfrac{\mathbf{r}'}{|\mathbf{r}'|}$.`],
          [6.5, R`Two points move at the same speed, one around a circle of radius $2$, the other around a circle of radius $\dfrac12$.`],
          [12, R`Per unit of distance, the small circle's tangent swings four times as fast. That turning rate is the curvature $\kappa$.`],
          [18, R`A circle of radius $R$ has $\kappa = \dfrac{1}{R}$. A straight line never turns, so its curvature is $0$.`],
          [23.5, R`Formally, $\kappa = \left|\dfrac{d\mathbf{T}}{ds}\right|$, where $s$ measures distance along the curve.`],
        ],
        items: [
          { type: 'circle', c: [-1.6, 0], r: 2, trace: [0.6, 3], color: 'muted' },
          { type: 'circle', c: [2.4, 0], r: 0.5, trace: [0.6, 3], color: 'muted' },
          { type: 'dot', ...XY([[6.5, 0], [28, 10.75]], big, true), color: 'white', at: 6.5 },
          { type: 'arrow', from: S([[6.5, 0], [28, 10.75]], big, true), to: S([[6.5, 0], [28, 10.75]], s => add(big(s), [-Math.sin(s), Math.cos(s)], 0.9), true), color: 'amber', at: 6.5 },
          { type: 'dot', ...XY([[6.5, 0], [28, 43]], small, true), color: 'white', at: 6.5 },
          { type: 'arrow', from: S([[6.5, 0], [28, 43]], small, true), to: S([[6.5, 0], [28, 43]], s => add(small(s), [-Math.sin(s), Math.cos(s)], 0.9), true), color: 'amber', at: 6.5 },
          { type: 'tex', tex: R`\mathbf{T} = \dfrac{\mathbf{r}'}{|\mathbf{r}'|}`, pos: [0.5, 0.13], at: [0.6, 17.6] },
          { type: 'tex', tex: R`\kappa = \tfrac12`, xy: [-1.6, 0], color: 'amber', at: 18 },
          { type: 'tex', tex: R`\kappa = 2`, xy: [2.4, 1.15], color: 'amber', at: 18 },
          { type: 'tex', tex: R`\kappa = \left|\dfrac{d\mathbf{T}}{ds}\right|`, pos: [0.5, 0.13], size: 'lg', at: 23.5 },
        ],
      },
      {
        title: 'Curvature of a graph', kind: '2d', dur: 28, view: [-4.5, 4.5, -0.6, 3.6], equal: true,
        captions: [
          [0, R`For a graph $y = f(x)$, curvature simplifies to $\kappa = \dfrac{|f''(x)|}{\left(1 + f'(x)^2\right)^{3/2}}$.`],
          [6, R`Take $y = x^2$. At the vertex $f' = 0$ and $f'' = 2$, so $\kappa = 2$: it bends like a circle of radius $\dfrac12$.`],
          [12, R`That best-fitting circle always has radius $\dfrac{1}{\kappa}$. Slide the point outward and watch the circle grow.`],
          [17.5, R`Away from the vertex the parabola straightens out, so $\kappa$ shrinks toward $0$.`],
          [22.5, R`Concavity from Calculus I was a rough measure of bending. Curvature is the exact one.`],
        ],
        items: [
          { type: 'fn', f: 'x^2', trace: [0.6, 4] },
          { type: 'circle', c: S(OSC, x => osc(x).c), r: S(OSC, x => osc(x).r), color: 'amber', at: 6 },
          { type: 'dot', ...XY(OSC, x => [x, x * x]), color: 'white', at: 6 },
          { type: 'tex', tex: R`\kappa = \dfrac{|f''(x)|}{\left(1 + f'(x)^2\right)^{3/2}}`, pos: [0.5, 0.14], at: 0.6 },
          { type: 'tex', tex: R`\kappa = 2`, xy: [1.4, 0.35], color: 'amber', at: [7, 12.5] },
        ],
        questions: [{
          at: 27, type: 'num', q: R`Find the curvature of $y = 3x^2$ at $x = 0$.`, answer: '6',
          explain: R`$f'(0) = 0$ and $f''(0) = 6$, so $\kappa = \dfrac{6}{(1 + 0)^{3/2}} = 6$: like a circle of radius $\dfrac16$.`,
        }],
      },
      {
        title: 'Curvature in space', kind: 'board', dur: 26, heading: 'Curvature of the helix',
        lines: [
          [1, R`\kappa = \dfrac{|\mathbf{r}'(t)\times\mathbf{r}''(t)|}{|\mathbf{r}'(t)|^3}`, 'curvature in space'],
          [6, R`\mathbf{r}' = \langle -\sin t,\, \cos t,\, 1\rangle,\quad \mathbf{r}'' = \langle -\cos t,\, -\sin t,\, 0\rangle`, 'from before'],
          [11, R`\mathbf{r}'\times\mathbf{r}'' = \langle \sin t,\, -\cos t,\, 1\rangle,\quad |\mathbf{r}'\times\mathbf{r}''| = \sqrt{2}`, 'cross product'],
          [16, R`\kappa = \dfrac{\sqrt{2}}{(\sqrt{2})^3} = \dfrac12`, 'the same at every point'],
        ],
        captions: [
          [0, R`In space, finding $\mathbf{T}$ and then $\dfrac{d\mathbf{T}}{ds}$ is a lot of work. This shortcut uses only $\mathbf{r}'$ and $\mathbf{r}''$.`],
          [6, R`Try it on the helix $\langle \cos t, \sin t, t\rangle$. We already have its velocity and acceleration.`],
          [11, R`Their cross product is $\langle \sin t, -\cos t, 1\rangle$, whose length is $\sqrt{2}$ for every $t$.`],
          [16, R`Divide by the speed cubed, $(\sqrt{2})^3$. The curvature is $\dfrac12$ everywhere.`],
          [21, R`Its shadow, the unit circle, has curvature 1. Stretching that circle upward into a helix halves its bending.`],
        ],
      },
      {
        title: 'Recap', kind: 'board', dur: 18, heading: 'What to remember',
        lines: [
          [0.8, R`\mathbf{v} = \mathbf{r}'(t),\qquad \mathbf{a} = \mathbf{r}''(t)`, 'one component at a time'],
          [4, R`\text{speed} = |\mathbf{r}'(t)|`, 'length of the velocity'],
          [7.5, R`L = \int_a^b |\mathbf{r}'(t)|\,dt`, 'the integral of speed'],
          [11, R`\kappa = \dfrac{|\mathbf{r}'\times\mathbf{r}''|}{|\mathbf{r}'|^3}`, 'how sharply it bends'],
        ],
        captions: [
          [0, R`Differentiate a vector function one component at a time: velocity, then acceleration.`],
          [4, R`Speed is the length of the velocity, and turning counts as acceleration.`],
          [7.5, R`Arc length is the integral of speed.`],
          [11, R`Curvature measures how fast the direction turns: $\dfrac{1}{R}$ for a circle, $0$ for a line.`],
          [14.5, R`Next, functions of two variables, and their partial derivatives.`],
        ],
      },
    ],
  });
})();
