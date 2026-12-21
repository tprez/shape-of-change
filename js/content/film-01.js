/* Lesson films: Functions, Continuity, The Derivative (Calc I lessons 1, 3, 4). See docs/FILM_SPEC.md.
   All TeX-bearing strings use R`...` (String.raw), so backslashes are written once. */
import { CJ, R } from '../core.js';

(function () {
  /* ---- small helpers that precompute keyframes for motion the engine can't express directly ---- */
  const smooth = p => p * p * (3 - 2 * p);
  // value of a smooth-eased keyframe list at time t (same easing the engine uses)
  function kval(k, t) {
    if (t <= k[0][0]) return k[0][1];
    for (let i = 1; i < k.length; i++) if (t <= k[i][0]) {
      const p = smooth(Math.min(1, Math.max(0, (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]))));
      return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * p;
    }
    return k[k.length - 1][1];
  }
  // linear keyframes sampling fn(t) over [t0, t1]
  function sample(t0, t1, n, fn) {
    const k = [];
    for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n; k.push([+t.toFixed(3), fn(t)]); }
    return { k, ease: 'linear' };
  }
  function bisect(f, a, b) {
    let fa = f(a);
    for (let i = 0; i < 60; i++) { const m = (a + b) / 2, fm = f(m); if ((fm < 0) === (fa < 0)) { a = m; fa = fm; } else b = m; }
    return (a + b) / 2;
  }

  /* Functions film: a point (a, e^a) and its mirror (e^a, a) */
  const aOf = t => -1.5 + 2.7 * (t - 14) / 5;            // a runs -1.5 -> 1.2 over t = 14..19
  const mirA = sample(14, 19, 20, t => aOf(t));
  const mirB = sample(14, 19, 20, t => Math.exp(aOf(t)));
  const mirSeg = sample(14, 19, 20, t => [[aOf(t), Math.exp(aOf(t))], [Math.exp(aOf(t)), aOf(t)]]);

  /* Continuity film: level N(t) and the right-most crossing c(t) of x^3 - 3x + 1 = N on [1, 2] */
  const NK = [[9.5, 0.2], [13.5, 2.5], [17, -0.5], [20, 1]];
  const cK = sample(9.5, 20.5, 44, t => bisect(x => x * x * x - 3 * x + 1 - kval(NK, t), 1, 2));

  /* floor-function pieces for the jump scene */
  const floorPieces = [], floorDots = [];
  for (let k = -3; k <= 3; k++) {
    const a = Math.max(k, -2.5), b = Math.min(k + 1, 3.5), i = k + 3;
    floorPieces.push({ type: 'fn', f: String(k), from: a, to: b, trace: [0.6 + 0.6 * i, 1.15 + 0.6 * i] });
    if (k >= -2) {
      floorDots.push({ type: 'dot', x: k, y: k, at: 0.6 + 0.6 * i });
      floorDots.push({ type: 'dot', x: k, y: k - 1, hollow: true, at: 0.6 + 0.6 * i });
    }
  }

  /* ===================================================================== */
  CJ.addFilm('functions', {
    title: 'Functions, in motion',
    scenes: [
      {
        title: 'Machines and pictures', kind: 'title', dur: 8,
        kicker: 'Calculus I · Lesson 1 · Film', heading: 'Functions & Their Graphs', sub: 'The machines calculus is built to study.',
        captions: [[0.4, R`Calculus is the mathematics of change, and the things that change are described by functions.`], [4.4, R`Before we can study change, we need to read and reshape their graphs fluently.`]],
      },
      {
        title: 'Input, output', kind: '2d', dur: 24, view: [-3, 4, -2, 5],
        keys: [{ at: 9, label: 'One output per input' }],
        captions: [
          [0, R`A function is a machine: drop in an input $x$, and it returns exactly one output $f(x)$.`],
          [4.5, R`Take $f(x) = \dfrac{x^2}{2}$. Feed it $x = -2$ and out comes $2$.`],
          [9, R`Feed it $x = 2$ and you get $2$ again. Two inputs may share an output; one input never gets two.`],
          [13.5, R`Now plot every pair $(x, f(x))$. Together those points form the graph, a picture of the rule.`],
          [18.5, R`Slopes of graphs will become derivatives, and areas under them integrals. Reading graphs comes first.`],
        ],
        items: [
          { type: 'tex', tex: R`f(x) = \dfrac{x^2}{2}`, pos: [0.25, 0.22], size: 'lg', at: 4.5 },
          { type: 'dot', f: '(x^2)/2', x: { k: [[4.5, -2], [7, -2], [9.5, 2], [13, 2]] }, color: 'amber', coords: true, drop: true, at: [4.5, 13.5] },
          { type: 'fn', f: '(x^2)/2', trace: [13.5, 17.5], label: { text: 'y = f(x)', x: 2.4 } },
          { type: 'dot', f: '(x^2)/2', x: { from: -2.8, to: 2.8, t: [13.5, 17.5] }, color: 'amber', at: [13.5, 18.5] },
        ],
      },
      {
        title: 'Domain and range', kind: '2d', dur: 28, view: [-5, 6, -3, 4],
        captions: [
          [0, R`The domain is the set of allowed inputs. For $f(x) = \sqrt{x-1}$, the graph only starts at $x = 1$.`],
          [4.5, R`You cannot take the square root of a negative, so we need $x - 1 \ge 0$. The domain is $x \ge 1$.`],
          [8.5, R`The range is the set of outputs that actually occur. Here every height $y \ge 0$ is reached.`],
          [12.5, R`Division causes the other common restriction: you can never divide by zero.`],
          [16, R`For $g(x) = \dfrac{1}{x^2-4}$, the denominator is zero at $x = \pm 2$, so both are cut out of the domain.`],
          [21, R`The graph splits into three pieces there, hugging the vertical lines $x = -2$ and $x = 2$.`],
          [24.5, R`Before graphing, ask: where would I divide by zero, or take an even root of a negative?`],
        ],
        items: [
          { type: 'tex', tex: R`f(x) = \sqrt{x-1}`, pos: [0.25, 0.22], size: 'lg', at: [0.6, 13] },
          { type: 'fn', f: 'sqrt(x-1)', from: 1, to: 6, trace: [0.6, 3.5], at: [0, 13.5] },
          { type: 'line', from: [1, 0], to: [6, 0], color: 'amber', width: 5, trace: [4.5, 7], at: [4.5, 13.5] },
          { type: 'dot', x: 1, y: 0, color: 'amber', at: [4.5, 13.5] },
          { type: 'tex', tex: R`x \ge 1`, xy: [3.5, -0.75], size: 'sm', color: 'amber', at: [5, 13] },
          { type: 'line', from: [0, 0], to: [0, 4], color: 'violet', width: 5, trace: [8.5, 10.5], at: [8.5, 13.5] },
          { type: 'tex', tex: R`y \ge 0`, xy: [-0.9, 1.1], size: 'sm', color: 'violet', at: [9, 13] },
          { type: 'tex', tex: R`g(x) = \dfrac{1}{x^2-4}`, pos: [0.25, 0.22], size: 'lg', at: 16 },
          { type: 'fn', f: '1/(x^2-4)', trace: [16, 19.5], at: 16 },
          { type: 'vline', x: -2, color: 'amber', at: 18 },
          { type: 'vline', x: 2, color: 'amber', at: 18 },
        ],
        questions: [{
          at: 27.5, type: 'mc', q: R`Which inputs are excluded from the domain of $h(x) = \dfrac{1}{x^2-9}$?`,
          choices: [R`$x = 3$ and $x = -3$`, R`$x = 3$ only`, R`$x = 9$ only`, R`No inputs are excluded`], answer: 0,
          explain: R`The denominator $x^2 - 9$ is zero when $x^2 = 9$, that is, at $x = 3$ and at $x = -3$.`,
        }],
      },
      {
        title: 'The vertical line test', kind: '2d', dur: 24, view: [-2.4, 2.4, -1.6, 1.6], equal: true,
        captions: [
          [0, R`Each input gets exactly one output. That rule has a picture: the vertical line test.`],
          [4.5, R`Sweep a vertical line across the circle $x^2 + y^2 = 1$. Inside, it hits the curve twice.`],
          [9, R`One input, two outputs. So the circle is not the graph of a single function.`],
          [13.5, R`Its top half, $y = \sqrt{1 - x^2}$, is. Every vertical line meets it at most once.`],
          [18.5, R`If some vertical line hits a graph twice, it fails. If none can, the graph is a function.`],
        ],
        items: [
          { type: 'circle', c: [0, 0], r: 1, trace: [0.6, 3.5], at: [0, 13.5] },
          { type: 'tex', tex: R`x^2 + y^2 = 1`, pos: [0.8, 0.22], at: [0.6, 13] },
          { type: 'vline', x: { k: [[4.5, -1.8], [10.5, 1.8]] }, color: 'amber', at: [4.5, 12.5] },
          { type: 'dot', f: 'sqrt(1-x^2)', x: { k: [[4.5, -1.8], [10.5, 1.8]] }, color: 'amber', at: [4.5, 12.5] },
          { type: 'dot', f: '-sqrt(1-x^2)', x: { k: [[4.5, -1.8], [10.5, 1.8]] }, color: 'amber', at: [4.5, 12.5] },
          { type: 'fn', f: 'sqrt(1-x^2)', from: -1, to: 1, width: 3, at: 13 },
          { type: 'fn', f: '-sqrt(1-x^2)', from: -1, to: 1, color: 'muted', dash: [6, 6], at: 13 },
          { type: 'tex', tex: R`y = \sqrt{1 - x^2}`, pos: [0.8, 0.22], at: 13.5 },
          { type: 'vline', x: { k: [[15, -1.8], [21, 1.8]] }, color: 'good', at: [15, 24] },
          { type: 'dot', f: 'sqrt(1-x^2)', x: { k: [[15, -1.8], [21, 1.8]] }, color: 'good', at: [15, 24] },
        ],
      },
      {
        title: 'The function zoo: polynomials and rational functions', kind: '2d', dur: 26, view: [-5, 5, -4, 6],
        captions: [
          [0, R`Calculus works with a handful of function families. First, polynomials like $3x^3 - x + 2$.`],
          [4.5, R`They are smooth and defined for every $x$. Far from the origin, the highest power takes over.`],
          [8.5, R`That is why this cubic dives down on the left and shoots up on the right.`],
          [12, R`Rational functions are ratios of polynomials, like $\dfrac{x+1}{x-2}$.`],
          [16, R`Where the denominator vanishes, at $x = 2$, the graph has a vertical asymptote.`],
          [20.5, R`Far out it levels off toward $y = 1$, the ratio of the leading coefficients.`],
        ],
        items: [
          { type: 'tex', tex: R`3x^3 - x + 2`, pos: [0.25, 0.22], size: 'lg', at: [0.6, 11.5] },
          { type: 'fn', f: '3x^3-x+2', trace: [0.6, 3.5], at: [0, 11.8] },
          { type: 'tex', tex: R`\dfrac{x+1}{x-2}`, pos: [0.25, 0.22], size: 'lg', at: 12 },
          { type: 'fn', f: '(x+1)/(x-2)', trace: [12, 15.5], at: 12 },
          { type: 'vline', x: 2, color: 'amber', at: 16 },
          { type: 'hline', y: 1, color: 'violet', at: 20.5 },
        ],
      },
      {
        title: 'The function zoo: exponential, log, trig, piecewise', kind: '2d', dur: 30, view: [-7, 7, -3, 4],
        captions: [
          [0, R`Exponentials grow explosively. Here is $e^x$, climbing faster and faster as $x$ moves right.`],
          [4.5, R`Its inverse is $\ln x$, defined only for $x > 0$ and growing ever more slowly.`],
          [8.5, R`Each is the mirror image of the other across the line $y = x$. We will come back to that.`],
          [12, R`Trig functions repeat: $\sin x$ and $\cos x$ each run through a full cycle every $2\pi$.`],
          [16.5, R`In calculus, angles are always in radians, so the period is $2\pi \approx 6.28$, not $360$.`],
          [22.5, R`Piecewise functions use different formulas on different intervals. $|x|$ is $-x$ on the left and $x$ on the right.`],
          [27, R`Name the family and you already know much of the shape.`],
        ],
        items: [
          { type: 'fn', f: 'e^x', trace: [0.6, 3.5], at: [0, 11.8], label: { text: 'e^x', x: 1.15 } },
          { type: 'fn', f: 'ln(x)', from: 0.01, to: 7, color: 'violet', trace: [4.5, 7.5], at: [4.5, 11.8], label: { text: 'ln x', x: 5 } },
          { type: 'fn', f: 'x', color: 'muted', dash: [6, 6], trace: [8.5, 10], at: [8.5, 11.8] },
          { type: 'fn', f: 'sin(x)', trace: [12, 16], at: [12, 22.3], label: { text: 'sin x', x: 1.3 } },
          { type: 'fn', f: 'cos(x)', color: 'violet', trace: [13.5, 17.5], at: [13.5, 22.3], label: { text: 'cos x', x: -3.4 } },
          { type: 'line', from: [0, -1.6], to: [6.2832, -1.6], color: 'amber', width: 3, trace: [16.5, 19], at: [16.5, 22.3] },
          { type: 'tex', tex: R`2\pi`, xy: [3.14, -2.2], color: 'amber', size: 'sm', at: [17, 22] },
          { type: 'fn', f: 'abs(x)', trace: [22.5, 25], at: 22.5 },
          { type: 'tex', tex: R`|x| = \begin{cases} -x & x < 0 \\ x & x \ge 0 \end{cases}`, pos: [0.5, 0.75], at: 23 },
        ],
      },
      {
        title: 'Shifting a graph', kind: '2d', dur: 30, view: [-4, 5, -2, 7],
        keys: [{ at: 10.5, label: 'Why inside shifts go backwards' }],
        captions: [
          [0, R`Most graphs you meet are familiar ones that have been moved. The template is $y = a\,f\big(b(x-h)\big) + k$.`],
          [5.5, R`Start with $y = x^2$, dashed, and set $h = 2$. The graph slides 2 units right, even though the formula says $x - 2$.`],
          [10.5, R`Why right? The new graph reaches its lowest point when $x - 2 = 0$, that is, at $x = 2$. Everything happens 2 units later.`],
          [15.5, R`Now add $k = 1$ outside. Every output goes up by 1, so the whole graph lifts 1 unit.`],
          [20.5, R`The result is $y = (x-2)^2 + 1$, with its vertex at $(2, 1)$.`],
          [24.5, R`Inside changes act horizontally and backwards. Outside changes act vertically and directly.`],
        ],
        items: [
          { type: 'tex', tex: R`y = a\,f\big(b(x-h)\big) + k`, pos: [0.5, 0.12], size: 'lg', at: 0.6 },
          { type: 'fn', f: 'x^2', color: 'muted', dash: [6, 6] },
          { type: 'fn', f: '(x-h)^2+k', params: { h: { k: [[5.5, 0], [9.5, 2]] }, k: { k: [[15.5, 0], [19, 1]] } }, width: 3 },
          { type: 'dot', x: { k: [[5.5, 0], [9.5, 2]] }, y: { k: [[15.5, 0], [19, 1]] }, color: 'amber', coords: true, at: 5.5 },
          { type: 'tex', tex: R`y = (x-2)^2 + 1`, pos: [0.8, 0.76], color: 'amber', at: 20.5 },
        ],
        questions: [{
          at: 29.5, type: 'num', q: R`The graph of $y = (x+4)^2 - 5$ has its vertex at what $x$-value?`, answer: '-4',
          explain: R`The vertex sits where the inside is zero: $x + 4 = 0$, so $x = -4$. Writing $x + 4 = x - (-4)$ shows $h = -4$, a shift left 4.`,
        }],
      },
      {
        title: 'Stretching and flipping', kind: '2d', dur: 30, view: [-7, 7, -3, 3.6], piX: true,
        captions: [
          [0, R`Now the multipliers. Start from $y = \sin x$, shown dashed, and multiply outside by $a$.`],
          [4, R`With $a = 2$, every output doubles. The waves stretch vertically to height 2.`],
          [9, R`Outside changes act directly: the same input, just a bigger output.`],
          [13, R`Make $a$ negative and the graph flips across the $x$-axis. Peaks become valleys.`],
          [19.5, R`Inside, $b = 2$ squeezes the graph horizontally by half, the opposite of what the 2 might suggest.`],
          [24.5, R`The period of $\sin(2x)$ is $\pi$ instead of $2\pi$: the cycle runs twice as fast.`],
        ],
        items: [
          { type: 'fn', f: 'sin(x)', color: 'muted', dash: [6, 6] },
          { type: 'fn', f: 'a*sin(b*x)', params: { a: { k: [[4, 1], [7, 2], [13, 2], [17, -2]] }, b: { k: [[20, 1], [23.5, 2]] } }, width: 3 },
          { type: 'tex', tex: R`y = \sin x`, pos: [0.5, 0.12], at: [0.6, 5.5] },
          { type: 'tex', tex: R`y = 2\sin x`, pos: [0.5, 0.12], at: [6, 13] },
          { type: 'tex', tex: R`y = -2\sin x`, pos: [0.5, 0.12], at: [16.5, 20] },
          { type: 'tex', tex: R`y = -2\sin(2x)`, pos: [0.5, 0.12], at: 23.5 },
        ],
        questions: [{
          at: 29.5, type: 'mc', q: R`Compared with $y = \sin x$, what is the period of $y = \sin(3x)$?`,
          choices: [R`$\dfrac{2\pi}{3}$`, R`$6\pi$`, R`$2\pi$`, R`$3$`], answer: 0,
          explain: R`An inside factor of 3 compresses the graph horizontally by 3, so one cycle takes $\dfrac{2\pi}{3}$.`,
        }],
      },
      {
        title: 'Composition', kind: '2d', dur: 28, view: [-4, 4, -1, 9],
        captions: [
          [0, R`Composition chains machines together. $(f\circ g)(x) = f\big(g(x)\big)$ means: do $g$ first, then $f$.`],
          [5, R`Take $f(x) = x^2$ and $g(x) = x + 1$.`],
          [8, R`Then $f\big(g(x)\big) = (x+1)^2$: add 1, then square. That is the parabola shifted left.`],
          [14, R`Swap the order and $g\big(f(x)\big) = x^2 + 1$: square, then add 1. A different graph.`],
          [19, R`At $x = 1$ they disagree: $(1+1)^2 = 4$, but $1^2 + 1 = 2$. Order matters.`],
          [23.5, R`Spotting the inside and outside functions is exactly the skill the chain rule will need.`],
        ],
        items: [
          { type: 'tex', tex: R`(f\circ g)(x) = f\big(g(x)\big)`, pos: [0.5, 0.12], size: 'lg', at: 0.6 },
          { type: 'fn', f: '(x+1)^2', trace: [8, 11.5], label: { text: 'f(g(x))', x: -3.3 } },
          { type: 'fn', f: 'x^2+1', color: 'violet', trace: [14, 17.5], label: { text: 'g(f(x))', x: 2.2 } },
          { type: 'vline', x: 1, color: 'muted', at: 19 },
          { type: 'dot', x: 1, y: 4, coords: true, at: 19 },
          { type: 'dot', x: 1, y: 2, color: 'violet', coords: true, at: 19 },
        ],
        questions: [{
          at: 27.5, type: 'num', q: R`With $f(x) = x^2$ and $g(x) = x + 1$, compute $g\big(f(3)\big)$.`, answer: '10',
          explain: R`Inside first: $f(3) = 9$. Then $g(9) = 10$. In the other order, $f\big(g(3)\big) = 16$.`,
        }],
      },
      {
        title: 'Inverses', kind: '2d', dur: 32, view: [-3, 4.5, -3, 4.5], equal: true,
        keys: [{ at: 9, label: 'The inverse as a mirror' }],
        captions: [
          [0, R`An inverse function undoes $f$. If $f(a) = b$, then $f^{-1}(b) = a$.`],
          [4.5, R`Here is $f(x) = e^x$, with the line $y = x$ dashed. Inputs and outputs are about to swap roles.`],
          [9, R`Swapping every point $(a, b)$ to $(b, a)$ reflects the graph across $y = x$. The mirror image is $\ln x$.`],
          [14, R`Follow a point and its partner: $(a, e^a)$ on one curve always faces $(e^a, a)$ on the other.`],
          [19, R`So $e^{\ln x} = x$ and $\ln(e^x) = x$. Each function undoes the other.`],
          [23, R`Not every function has an inverse. $x^2$ sends both $\sqrt{2}$ and $-\sqrt{2}$ to $2$.`],
          [27.5, R`It fails the horizontal line test. An inverse needs $f$ to be one-to-one.`],
        ],
        items: [
          { type: 'fn', f: 'x', color: 'muted', dash: [6, 6], trace: [4.5, 6], at: [4.5, 22.5] },
          { type: 'fn', f: 'e^x', trace: [0.6, 3.5], at: [0, 22.5], label: { text: 'e^x', x: 1.05 } },
          { type: 'fn', f: 'ln(x)', from: 0.02, to: 4.5, color: 'violet', trace: [9, 12.5], at: [9, 22.5], label: { text: 'ln x', x: 3.6 } },
          { type: 'line', from: { k: mirSeg.k.map(([t, v]) => [t, v[0]]), ease: 'linear' }, to: { k: mirSeg.k.map(([t, v]) => [t, v[1]]), ease: 'linear' }, color: 'muted', dash: [4, 4], at: [14, 22.5] },
          { type: 'dot', f: 'e^x', x: mirA, color: 'amber', at: [14, 22.5] },
          { type: 'dot', f: 'ln(x)', x: mirB, color: 'amber', at: [14, 22.5] },
          { type: 'tex', tex: R`e^{\ln x} = x \qquad \ln\!\big(e^x\big) = x`, pos: [0.5, 0.12], at: [19, 22.5] },
          { type: 'fn', f: 'x^2', trace: [23, 25.5], at: 23 },
          { type: 'hline', y: 2, color: 'amber', at: 24 },
          { type: 'dot', x: -1.4142, y: 2, color: 'amber', at: 24.5 },
          { type: 'dot', x: 1.4142, y: 2, color: 'amber', at: 24.5 },
        ],
      },
      {
        title: 'Finding an inverse', kind: 'board', dur: 30, heading: 'Finding an inverse',
        lines: [
          [1, R`y = \dfrac{2x-1}{x+3}`, 'write y = f(x)'],
          [5.5, R`y(x+3) = 2x - 1 \;\Rightarrow\; xy + 3y = 2x - 1`, 'clear the fraction'],
          [10.5, R`xy - 2x = -1 - 3y \;\Rightarrow\; x(y-2) = -(1+3y)`, 'collect the x terms'],
          [15.5, R`x = \dfrac{1+3y}{2-y}`, 'solve for x'],
          [19.5, R`f^{-1}(x) = \dfrac{1+3x}{2-x}`, 'swap the letters'],
        ],
        captions: [
          [0, R`To find a formula for an inverse, write $y = f(x)$ and solve for $x$. Try $f(x) = \dfrac{2x-1}{x+3}$.`],
          [5.5, R`Multiply both sides by $x + 3$ to clear the fraction.`],
          [10.5, R`Gather every $x$ term on one side, then factor $x$ out.`],
          [15.5, R`Divide to isolate $x$. Flipping both signs gives the tidier $\dfrac{1+3y}{2-y}$.`],
          [19.5, R`Finally swap the letters. That names the inverse as a function of $x$.`],
          [24, R`Check with a value: $f(1) = \dfrac{1}{4}$, and $f^{-1}\!\left(\dfrac{1}{4}\right) = \dfrac{7/4}{7/4} = 1$.`],
        ],
        questions: [{
          at: 29.5, type: 'num', q: R`For $f(x) = \dfrac{2x-1}{x+3}$, find $f^{-1}(1)$.`, answer: '4',
          explain: R`$f^{-1}(1) = \dfrac{1+3}{2-1} = 4$. Check: $f(4) = \dfrac{7}{7} = 1$.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 23, heading: 'What to remember',
        lines: [
          [0.8, R`x \;\mapsto\; f(x)`, 'one output per input'],
          [4, R`y = a\,f\big(b(x-h)\big) + k`, 'inside: horizontal, backwards'],
          [8, R`(f\circ g)(x) = f\big(g(x)\big)`, 'g first, then f'],
          [11.5, R`f\big(f^{-1}(x)\big) = x \qquad e^{\ln x} = x`, 'mirror across y = x'],
          [15, R`\ln(ab) = \ln a + \ln b \qquad \ln(a^r) = r\ln a`, 'log rules'],
        ],
        captions: [
          [0, R`A function gives each input one output, and its graph turns the rule into a picture.`],
          [4, R`Inside changes move graphs horizontally and backwards; outside changes act vertically and directly.`],
          [8, R`Composition runs one machine after another, and the order matters.`],
          [11.5, R`An inverse undoes $f$, and its graph is the mirror image across $y = x$.`],
          [15, R`Logs turn products into sums and powers into multiples.`],
          [18.5, R`Next, you will ask where a function is heading: limits.`],
        ],
      },
    ],
  });

  /* ===================================================================== */
  CJ.addFilm('continuity', {
    title: 'Continuity, in motion',
    scenes: [
      {
        title: 'Unbroken curves', kind: 'title', dur: 8,
        kicker: 'Calculus I · Lesson 3 · Film', heading: 'Continuity & the IVT', sub: 'Drawing a graph without lifting your pencil.',
        captions: [[0.4, R`Some graphs can be drawn in one unbroken stroke. Others have holes, jumps, or places where they blow up.`], [4.4, R`Limits let us say exactly what unbroken means.`]],
      },
      {
        title: 'Without lifting the pencil', kind: '2d', dur: 26, view: [-3, 3, -2, 4],
        keys: [{ at: 14, label: 'The continuity definition' }],
        captions: [
          [0, R`Informally, a function is continuous if you can draw its graph without lifting your pencil.`],
          [4.5, R`Pick a point, $a = 1$. The function takes an actual value there: $f(1)$.`],
          [9, R`Now approach $a$ from both sides. The outputs head toward a limit.`],
          [14, R`Continuity means these match: the limit equals the value, $\lim_{x\to a} f(x) = f(a)$.`],
          [19, R`Where the function is heading is exactly where it arrives. No surprise at the last moment.`],
          [23, R`Continuous on an interval means continuous at every point of it.`],
        ],
        items: [
          { type: 'fn', f: 'x^3/4-x+1.5', trace: [0.6, 4] },
          { type: 'vline', x: 1, color: 'muted', at: 4.5 },
          { type: 'dot', x: 1, y: 0.75, at: 4.5, label: 'f(1)' },
          { type: 'dot', f: 'x^3/4-x+1.5', x: { k: [[9, -2.5], [13, 0.97]] }, color: 'amber', at: [9, 19] },
          { type: 'dot', f: 'x^3/4-x+1.5', x: { k: [[9, 2.6], [13, 1.03]] }, color: 'violet', at: [9, 19] },
          { type: 'tex', tex: R`\lim_{x\to a} f(x) = f(a)`, pos: [0.5, 0.12], size: 'lg', at: 14 },
        ],
      },
      {
        title: 'Three requirements', kind: 'board', dur: 24, heading: 'Continuity at a point',
        lines: [
          [1, R`f \text{ is continuous at } a \iff \lim_{x\to a} f(x) = f(a)`, 'definition'],
          [5.5, R`1.\;\; f(a) \text{ is defined}`],
          [9, R`2.\;\; \lim_{x\to a} f(x) \text{ exists}`],
          [12.5, R`3.\;\; \text{the two are equal}`],
          [16.5, R`\text{polynomials, rationals, roots, trig, } e^x,\ \ln x`, 'continuous on their domains'],
        ],
        captions: [
          [0, R`Written out, continuity at $a$ is a single equation. But it hides three requirements.`],
          [5.5, R`First, $f(a)$ must exist. There has to be a point on the graph.`],
          [9, R`Second, the limit must exist: both sides head to the same number.`],
          [12.5, R`Third, the two must be equal. Break any one, and the graph breaks.`],
          [16.5, R`The familiar functions are continuous everywhere on their domains, and so are their sums, products, quotients, and compositions.`],
          [21, R`So the suspicious points are the few places a formula breaks down.`],
        ],
      },
      {
        title: 'Removable: a hole', kind: '2d', dur: 26, view: [-1.5, 3.5, -1, 4.5],
        keys: [{ at: 13.5, label: 'Removing a discontinuity' }],
        captions: [
          [0, R`There are three ways to break continuity. The first is a hole: $f(x) = \dfrac{x^2-1}{x-1}$ at $x = 1$.`],
          [4.5, R`The limit exists, it is 2, but $f(1)$ is undefined. Requirement one fails.`],
          [8.5, R`Or $f(1)$ could be defined but wrong. Suppose someone sets $f(1) = 3$. Now the limit and the value disagree.`],
          [13.5, R`Either way, the fix is easy: redefine that single point as $f(1) = 2$, and the hole closes.`],
          [18.5, R`That is why this is called a removable discontinuity: change one value and it disappears.`],
          [22.5, R`The limit is what matters. The point just has to agree with it.`],
        ],
        items: [
          { type: 'fn', f: '(x^2-1)/(x-1)', trace: [0.6, 3.5] },
          { type: 'dot', x: 1, y: 2, hollow: true, at: 3.5 },
          { type: 'tex', tex: R`\lim_{x\to1} f(x) = 2`, pos: [0.3, 0.2], size: 'lg', at: 4.5 },
          { type: 'vline', x: 1, color: 'muted', at: 8.5 },
          { type: 'dot', x: 1, y: { k: [[14, 3], [17.5, 2]] }, color: 'amber', at: 8.5 },
          { type: 'tex', tex: R`f(1) = 3`, xy: [0.45, 3.0], color: 'amber', size: 'sm', at: [8.8, 13.8] },
          { type: 'tex', tex: R`f(1) = 2`, xy: [1.75, 1.5], color: 'amber', size: 'sm', at: 17.5 },
        ],
        questions: [{
          at: 25.5, type: 'num', q: R`Suppose $\lim_{x\to 4} f(x) = 7$ but $f(4) = 2$. What value should $f(4)$ have to make $f$ continuous at $4$?`, answer: '7',
          explain: R`Continuity needs the value to equal the limit, so redefine $f(4) = 7$. This was a removable discontinuity.`,
        }],
      },
      {
        title: 'Jump', kind: '2d', dur: 26, view: [-2.5, 3.5, -2.5, 3.5],
        captions: [
          [0, R`The second kind is a jump. Here is the floor function $\lfloor x \rfloor$, the greatest integer that is at most $x$.`],
          [6, R`It steps up by 1 at every integer. From the left of $x = 1$, the outputs sit at 0: $\lim_{x\to1^-}\lfloor x\rfloor = 0$.`],
          [11, R`From the right, they sit at 1: $\lim_{x\to1^+}\lfloor x\rfloor = 1$.`],
          [16, R`Both one-sided limits exist, but they disagree. The two-sided limit does not exist.`],
          [20.5, R`No choice of $f(1)$ can fix that. A jump is not removable.`],
        ],
        items: [
          ...floorPieces, ...floorDots,
          { type: 'dot', f: '0', x: { k: [[6, 0.1], [10, 0.97]] }, color: 'amber', at: [6, 20] },
          { type: 'dot', f: '1', x: { k: [[11, 1.9], [15, 1.03]] }, color: 'violet', at: [11, 20] },
          { type: 'tex', tex: R`\lim_{x\to1^-}\lfloor x\rfloor = 0`, pos: [0.25, 0.25], color: 'amber', at: 8 },
          { type: 'tex', tex: R`\lim_{x\to1^+}\lfloor x\rfloor = 1`, pos: [0.78, 0.75], color: 'violet', at: 13 },
          { type: 'vline', x: 1, color: 'muted', at: 16 },
        ],
        questions: [{
          at: 25.5, type: 'mc', q: R`Suppose $\lim_{x\to 2^-} h(x) = 3$ and $\lim_{x\to 2^+} h(x) = 5$. What kind of discontinuity does $h$ have at $x = 2$?`,
          choices: [R`A jump discontinuity`, R`A removable discontinuity`, R`An infinite discontinuity`, R`None; $h$ is continuous at $2$`], answer: 0,
          explain: R`Both one-sided limits exist but disagree, so the graph steps from height 3 to height 5: a jump.`,
        }],
      },
      {
        title: 'Infinite', kind: '2d', dur: 22, view: [-4, 4, -5, 5],
        captions: [
          [0, R`The third kind is infinite. Near $x = 0$, the function $\dfrac{1}{x}$ blows up.`],
          [5, R`From the right, outputs race up toward $+\infty$. From the left, down toward $-\infty$.`],
          [10, R`The line $x = 0$ is a vertical asymptote. No value at $0$ could ever patch this.`],
          [15, R`Removable, jump, infinite: a hole, a step, or a blow-up. Those are the three ways to break.`],
          [19, R`Look for them where a formula divides by zero or switches pieces.`],
        ],
        items: [
          { type: 'fn', f: '1/x', trace: [0.6, 4] },
          { type: 'dot', f: '1/x', x: { k: [[5, 2], [9.5, 0.22]] }, color: 'amber', coords: true, at: [5, 14.5] },
          { type: 'dot', f: '1/x', x: { k: [[5, -2], [9.5, -0.22]] }, color: 'violet', coords: true, at: [5, 14.5] },
          { type: 'tex', tex: R`\lim_{x\to0^+}\dfrac{1}{x} = +\infty`, pos: [0.75, 0.2], color: 'amber', at: 7 },
          { type: 'tex', tex: R`\lim_{x\to0^-}\dfrac{1}{x} = -\infty`, pos: [0.25, 0.72], color: 'violet', at: 8 },
          { type: 'vline', x: 0, color: 'amber', at: 10 },
        ],
      },
      {
        title: 'Checking a piecewise function', kind: '2d', dur: 32, view: [-1, 4, -1, 11],
        captions: [
          [0, R`Each piece of a piecewise function is usually continuous on its own. Trouble can only happen where the formula switches.`],
          [5.5, R`Take this $f$, with a constant $c$ still to choose. The only suspicious point is the boundary, $x = 2$.`],
          [10.5, R`With $c = 0.5$, the left piece arrives at height 2, but the right piece starts at 7.5. A jump.`],
          [16, R`Slide $c$ upward. The left end rises, the right start falls, and the gap closes.`],
          [22.5, R`At $c = \dfrac{8}{5}$ they meet at height $6.4$. Now the graph is unbroken.`],
          [27, R`The rule: at each boundary, check that the left limit, the right limit and the value all agree.`],
        ],
        items: [
          { type: 'tex', tex: R`f(x) = \begin{cases} c\,x^2 & x < 2 \\ 4x - c & x \ge 2 \end{cases}`, pos: [0.3, 0.25], at: 0.6 },
          { type: 'fn', f: 'c*x^2', params: { c: { k: [[16, 0.5], [21.5, 1.6]] } }, from: -1, to: 2, trace: [0.6, 3.5] },
          { type: 'fn', f: '4x-c', params: { c: { k: [[16, 0.5], [21.5, 1.6]] } }, from: 2, to: 4, trace: [3.5, 5.5] },
          { type: 'vline', x: 2, color: 'muted', at: 5.5 },
          { type: 'dot', f: 'c*x^2', params: { c: { k: [[16, 0.5], [21.5, 1.6]] } }, x: 2, hollow: true, color: 'amber', at: 5.5 },
          { type: 'dot', f: '4x-c', params: { c: { k: [[16, 0.5], [21.5, 1.6]] } }, x: 2, color: 'amber', at: 5.5 },
          { type: 'tex', tex: R`c = 0.5`, pos: [0.78, 0.6], color: 'amber', at: [10.5, 16] },
          { type: 'tex', tex: R`c = \dfrac{8}{5}`, pos: [0.78, 0.6], color: 'amber', at: 22 },
        ],
      },
      {
        title: 'Solving for c', kind: 'board', dur: 25, heading: 'Make the pieces meet',
        lines: [
          [1, R`\lim_{x\to 2^-} c\,x^2 = 4c`, 'left limit'],
          [5.5, R`\lim_{x\to 2^+} (4x - c) = f(2) = 8 - c`, 'right limit and value'],
          [10, R`4c = 8 - c`, 'set them equal'],
          [14, R`5c = 8 \;\Rightarrow\; c = \dfrac{8}{5}`, 'solve'],
        ],
        captions: [
          [0, R`Now the algebra. Approaching 2 from the left uses the left piece: $c\,x^2$ heads to $4c$.`],
          [5.5, R`From the right, and at $x = 2$ itself, the right piece applies: $4(2) - c = 8 - c$.`],
          [10, R`Continuity demands that these agree.`],
          [14, R`Solve: $5c = 8$, so $c = \dfrac{8}{5}$, exactly where the animation closed the gap.`],
          [19.5, R`One boundary gives one equation. Two unknowns would need two boundaries.`],
        ],
        questions: [{
          at: 24.5, type: 'num', q: R`Find $k$ so that $f(x) = kx$ for $x < 3$ and $f(x) = x^2 - 3$ for $x \ge 3$ is continuous at $x = 3$.`, answer: '2',
          explain: R`Left limit: $3k$. Right limit and value: $9 - 3 = 6$. So $3k = 6$ and $k = 2$.`,
        }],
      },
      {
        title: 'The Intermediate Value Theorem', kind: '2d', dur: 32, view: [-2.5, 2.5, -2, 4.6],
        keys: [{ at: 20.5, label: 'The Intermediate Value Theorem' }],
        captions: [
          [0, R`Hike from 1000 m up to 3000 m, and at some moment you were at exactly 2000 m. You cannot teleport past it.`],
          [5, R`Here is a continuous $f$ on $[a, b] = [-2, 2]$, running from $f(a) = -1$ to $f(b) = 3$.`],
          [9.5, R`Pick any level $N$ between $-1$ and $3$. The graph must cross it somewhere in between.`],
          [14, R`Move $N$ wherever you like within that range. A crossing point $c$ is always there.`],
          [20.5, R`That is the Intermediate Value Theorem: a continuous function on $[a, b]$ hits every value between $f(a)$ and $f(b)$.`],
          [26, R`It promises at least one $c$. At $N = 1$ there are three. The theorem never says how many.`],
        ],
        items: [
          { type: 'fn', f: 'x^3-3x+1', from: -2, to: 2, trace: [0.6, 4] },
          { type: 'dot', x: -2, y: -1, at: 5, label: 'f(a)' },
          { type: 'dot', x: 2, y: 3, at: 5, label: 'f(b)' },
          { type: 'hline', y: { k: NK }, color: 'amber', at: 9.5 },
          { type: 'label', text: 'N', xy: { k: NK.map(([t, v]) => [t, [-2.4, v + 0.15]]) }, color: 'amber', at: 9.5 },
          { type: 'dot', f: 'x^3-3x+1', x: cK, color: 'amber', at: [9.5, 26.2], label: 'c' },
          { type: 'tex', tex: R`N \text{ between } f(a),\, f(b) \;\Rightarrow\; f(c) = N \text{ for some } c \in (a, b)`, pos: [0.5, 0.12], at: 20.5 },
          { type: 'dot', x: -1.7321, y: 1, color: 'amber', at: 26 },
          { type: 'dot', x: 0, y: 1, color: 'amber', at: 26 },
          { type: 'dot', x: 1.7321, y: 1, color: 'amber', at: 26 },
        ],
      },
      {
        title: 'Hunting a root', kind: '2d', dur: 34,
        view: { k: [[0, [0.7, 2.2, -2, 6]], [23.5, [0.7, 2.2, -2, 6]], [27, [1.2, 1.45, -0.5, 0.5]]] },
        captions: [
          [0, R`The IVT can prove a root exists. Take $x^3 = x + 1$, rewritten as $f(x) = x^3 - x - 1 = 0$.`],
          [5, R`At the ends of $[1, 2]$: $f(1) = -1$ and $f(2) = 5$. Opposite signs, so 0 lies in between.`],
          [9.5, R`Halve the interval. At the midpoint $1.5$, $f$ is positive, so the sign change is in $[1, 1.5]$.`],
          [14, R`Test $1.25$: negative. Keep the half where the sign still changes, $[1.25, 1.5]$.`],
          [18.5, R`Then $1.375$ is positive, so the root is in $[1.25, 1.375]$. Each step halves the uncertainty.`],
          [23, R`Zoom in and keep going. This is the bisection method; it closes in on $c \approx 1.3247$.`],
          [28, R`The IVT guaranteed the root. Bisection finds it to any accuracy you want.`],
        ],
        items: [
          { type: 'fn', f: 'x^3-x-1', trace: [0.6, 3.5] },
          { type: 'dot', x: 1, y: -1, color: 'violet', coords: true, at: [5, 23] },
          { type: 'dot', x: 2, y: 5, color: 'violet', coords: true, at: [5, 23] },
          { type: 'vline', x: { k: [[0, 1], [16, 1], [17.5, 1.25], [25, 1.25], [26.5, 1.3125]] }, color: 'violet', at: 5 },
          { type: 'vline', x: { k: [[0, 2], [11.5, 2], [13, 1.5], [20, 1.5], [21.5, 1.375]] }, color: 'violet', at: 5 },
          { type: 'dot', f: 'x^3-x-1', x: { k: [[9.5, 1.5], [14, 1.5], [14.8, 1.25], [18.5, 1.25], [19.3, 1.375], [23, 1.375], [23.8, 1.3125]] }, color: 'amber', coords: true, at: [9.5, 27.5] },
          { type: 'dot', x: 1.3247, y: 0, color: 'good', at: 27.5, label: 'c' },
        ],
        questions: [{
          at: 33.5, type: 'mc', q: R`Bisect $g(x) = x^2 - 2$ on $[1, 2]$. Since $g(1.5) = 0.25 > 0$, the root is in $[1, 1.5]$. What happens at the next midpoint, $1.25$?`,
          choices: [R`$g(1.25) < 0$, so keep $[1.25, 1.5]$`, R`$g(1.25) > 0$, so keep $[1, 1.25]$`, R`$g(1.25) < 0$, so keep $[1, 1.25]$`, R`$g(1.25) > 0$, so keep $[1.25, 1.5]$`], answer: 0,
          explain: R`$g(1.25) = 1.5625 - 2 = -0.4375 < 0$. The sign changes between $1.25$ and $1.5$, so the root ($\sqrt{2} \approx 1.414$) is in $[1.25, 1.5]$.`,
        }],
      },
      {
        title: 'Continuity is required', kind: '2d', dur: 24, view: [-3, 3, -3, 3],
        captions: [
          [0, R`One warning. $f(x) = \dfrac{1}{x}$ has $f(-1) = -1$ and $f(1) = 1$.`],
          [4.5, R`Zero lies between them. Does the graph have to cross zero somewhere in $[-1, 1]$?`],
          [8.5, R`It never does: $\dfrac{1}{x}$ is never 0. The level $y = 0$ is skipped entirely.`],
          [13, R`No contradiction. $f$ is not continuous on $[-1, 1]$; it breaks at $x = 0$. The IVT needs continuity.`],
          [18.5, R`And when it does apply, the IVT says a $c$ exists, not where it is or how many there are.`],
        ],
        items: [
          { type: 'fn', f: '1/x', trace: [0.6, 3.5] },
          { type: 'dot', x: -1, y: -1, color: 'amber', coords: true, at: 2 },
          { type: 'dot', x: 1, y: 1, color: 'amber', coords: true, at: 2 },
          { type: 'hline', y: 0, color: 'amber', at: 8.5 },
          { type: 'vline', x: 0, color: 'red', at: 13 },
          { type: 'tex', tex: R`\text{no } c \text{ with } \dfrac{1}{c} = 0`, pos: [0.75, 0.75], color: 'amber', at: 9 },
        ],
        questions: [{
          at: 23.5, type: 'mc', q: R`A function $g$ is continuous on $[0, 4]$ with $g(0) = 5$ and $g(4) = -2$. Which statement must be true?`,
          choices: [R`$g(c) = 0$ for some $c$ in $(0, 4)$`, R`$g(2) = 1.5$`, R`$g$ has exactly one root in $(0, 4)$`, R`$g$ is decreasing on $[0, 4]$`], answer: 0,
          explain: R`$0$ lies between $5$ and $-2$ and $g$ is continuous, so the IVT gives at least one root. It says nothing about how many, or about $g(2)$.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 20, heading: 'What to remember',
        lines: [
          [0.8, R`\lim_{x\to a} f(x) = f(a)`, 'continuity at a'],
          [4.5, R`\text{removable} \;\cdot\; \text{jump} \;\cdot\; \text{infinite}`, 'hole, step, blow-up'],
          [8.5, R`\lim_{x\to a^-} f = \lim_{x\to a^+} f = f(a)`, 'check each boundary'],
          [12, R`N \text{ between } f(a),\, f(b) \;\Rightarrow\; f(c) = N`, 'IVT, for continuous f'],
        ],
        captions: [
          [0, R`Continuity: the limit equals the value. The value is defined, the limit exists, and they agree.`],
          [4.5, R`It breaks in three ways: a removable hole, a jump, or an infinite blow-up.`],
          [8.5, R`For piecewise functions, check the left limit, right limit and value at each boundary.`],
          [12, R`Continuous functions cannot skip values. That is the Intermediate Value Theorem.`],
          [16, R`Next: zoom in on a continuous curve until it looks straight. That is the derivative.`],
        ],
      },
    ],
  });

  /* ===================================================================== */
  CJ.addFilm('derivative', {
    title: 'The derivative, in motion',
    scenes: [
      {
        title: 'Speed at an instant', kind: 'title', dur: 8,
        kicker: 'Calculus I · Lesson 4 · Film', heading: 'The Derivative', sub: 'Zooming in until curves look straight.',
        captions: [[0.4, R`Your speedometer reads 60 mph. But at a single instant, no time passes and no distance is covered.`], [4.6, R`So what does 60 mph right now even mean? The answer is the derivative.`]],
      },
      {
        title: 'Average rate of change', kind: '2d', dur: 26, view: [-0.5, 4, -1, 12],
        captions: [
          [0, R`Let $f(x) = x^2$ be the distance a car has traveled after $x$ seconds.`],
          [4.5, R`Speed over an interval is easy: distance covered divided by time taken.`],
          [8.5, R`From $x = 1$ to $x = 3$ the car goes from 1 to 9. That is 8 units in 2 seconds, an average of 4.`],
          [13.5, R`In general, the average rate of change is the difference quotient: rise $f(a+h) - f(a)$ over run $h$.`],
          [18.5, R`On the graph, it is the slope of the secant line through the two points.`],
          [22.5, R`But that is an average. We want the speed at the instant $x = 1$.`],
        ],
        items: [
          { type: 'fn', f: 'x^2', trace: [0.6, 3.5], label: { text: 'f(x) = x^2', x: 3.2 } },
          { type: 'secant', f: 'x^2', x: 1, h: 2, color: 'amber', at: 8.5 },
          { type: 'label', text: 'a', xy: [0.95, -0.7], color: 'amber', at: 8.5 },
          { type: 'label', text: 'a + h', xy: [2.85, -0.7], color: 'amber', at: 8.5 },
          { type: 'tex', tex: R`\text{average rate} = \dfrac{f(a+h) - f(a)}{h}`, pos: [0.32, 0.2], size: 'lg', at: 13.5 },
        ],
      },
      {
        title: 'Shrinking h', kind: '2d', dur: 30, view: [-0.5, 3.5, -1, 9],
        keys: [{ at: 16, label: 'Secant becomes tangent' }],
        captions: [
          [0, R`So shrink the interval. Keep the first point at $x = 1$ and slide the second point closer.`],
          [4.5, R`At $h = 1$, the secant slope is $\dfrac{4 - 1}{1} = 3$.`],
          [10.5, R`At $h = 0.5$, it is $\dfrac{2.25 - 1}{0.5} = 2.5$. Watch the line pivot.`],
          [16, R`As $h \to 0$, the secant pivots into the tangent line, and the slopes settle on one number: 2.`],
          [21.5, R`That limit is the instantaneous rate of change. At $x = 1$ the car is going exactly 2 units per second.`],
          [26, R`Each slope was $2 + h$, which closes in on 2 as $h$ shrinks.`],
        ],
        items: [
          { type: 'fn', f: 'x^2' },
          { type: 'secant', f: 'x^2', x: 1, h: { k: [[0, 2], [4.5, 2], [7.5, 1], [11, 1], [13.5, 0.5], [16.5, 0.5], [20, 0.01]] }, color: 'amber', at: [0, 21] },
          { type: 'tangent', f: 'x^2', x: 1, len: 2, color: 'violet', at: 20.5 },
          { type: 'tex', tex: R`\lim_{h\to0}\dfrac{(1+h)^2 - 1}{h} = 2`, pos: [0.32, 0.2], size: 'lg', at: 21.5 },
        ],
        questions: [{
          at: 29.5, type: 'num', q: R`For $f(x) = x^2$ at $a = 1$, what is the secant slope when $h = -0.5$?`, answer: '1.5',
          explain: R`$\dfrac{(0.5)^2 - 1}{-0.5} = \dfrac{-0.75}{-0.5} = 1.5$, which matches $2 + h$. Secants from the left also close in on 2.`,
        }],
      },
      {
        title: 'The definition', kind: 'board', dur: 24, heading: 'The derivative',
        keys: [{ at: 0, label: 'The derivative definition' }],
        lines: [
          [1, R`f'(a) = \lim_{h\to 0}\dfrac{f(a+h) - f(a)}{h}`, 'definition'],
          [6.5, R`f'(a) = \lim_{x\to a}\dfrac{f(x) - f(a)}{x - a}`, 'equivalent form'],
          [13, R`h = 0 \;\Rightarrow\; \dfrac{0}{0}`, 'every time, so simplify first'],
        ],
        captions: [
          [0, R`That limit gets a name. The derivative of $f$ at $a$ is the limit of the difference quotient as $h \to 0$.`],
          [6.5, R`An equivalent form lets the second point $x$ slide to $a$ directly. Same idea: the limit of secant slopes.`],
          [13, R`Plugging in $h = 0$ always gives $\dfrac{0}{0}$. That is why we needed the algebra from the limits lesson.`],
          [18.5, R`Expand, cancel the $h$, and only then let $h$ go to zero.`],
        ],
      },
      {
        title: 'From the definition', kind: 'board', dur: 28, heading: 'Example · f(x) = x²',
        keys: [{ at: 15, label: 'Derivative of x squared' }],
        lines: [
          [1, R`\dfrac{f(x+h) - f(x)}{h} = \dfrac{(x+h)^2 - x^2}{h}`, 'difference quotient'],
          [5.5, R`= \dfrac{x^2 + 2xh + h^2 - x^2}{h}`, 'expand'],
          [10, R`= \dfrac{2xh + h^2}{h} = 2x + h`, 'cancel h (h ≠ 0)'],
          [15, R`f'(x) = \lim_{h\to0}\,(2x + h) = 2x`, 'take the limit'],
        ],
        captions: [
          [0, R`Let us do one completely. For $f(x) = x^2$, build the difference quotient at a general point $x$.`],
          [5.5, R`Expand $(x+h)^2$ into $x^2 + 2xh + h^2$.`],
          [10, R`The $x^2$ terms cancel. Every term left has a factor of $h$, so divide it out.`],
          [15, R`Now $h \to 0$ is safe: $f'(x) = 2x$. At $x = 1$ that gives 2, matching the tangent we watched.`],
          [20.5, R`One calculation, and we have the slope at every point at once.`],
          [24, R`Try it on a slightly bigger function.`],
        ],
        questions: [{
          at: 27.5, type: 'num', q: R`For $f(x) = x^2 + 5x$, the difference quotient simplifies to $2x + h + 5$. What is $f'(1)$?`, answer: '7',
          explain: R`Let $h \to 0$: $f'(x) = 2x + 5$, so $f'(1) = 2 + 5 = 7$.`,
        }],
      },
      {
        title: 'Tangent lines', kind: '2d', dur: 30,
        view: { k: [[0, [-1, 5, -3, 17]], [14, [-1, 5, -3, 17]], [20, [2.97, 3.15, 8.85, 9.95]]] },
        captions: [
          [0, R`Back to $f(x) = x^2$. From $f'(x) = 2x$, the slope at $x = 3$ is 6.`],
          [4.5, R`The tangent line passes through $(3, 9)$ with slope 6.`],
          [9, R`Point-slope form gives every tangent line: $y = f(a) + f'(a)(x - a)$.`],
          [14, R`Now zoom in on the point. The closer you look, the more the curve and the line agree.`],
          [20, R`That makes the tangent line the best linear approximation to $f$ near $a$.`],
          [24.5, R`At $x = 3.1$ the line gives $9.6$. The true value, $3.1^2$, is $9.61$. Very close.`],
        ],
        items: [
          { type: 'fn', f: 'x^2' },
          { type: 'tangent', f: 'x^2', x: 3, len: 3, color: 'amber', at: 4.5 },
          { type: 'tex', tex: R`y = f(a) + f'(a)(x - a)`, pos: [0.32, 0.2], size: 'lg', at: [9, 14] },
          { type: 'vline', x: 3.1, color: 'muted', at: 24.5 },
          { type: 'dot', x: 3.1, y: 9.61, color: 'u', at: 24.5 },
          { type: 'dot', x: 3.1, y: 9.6, color: 'amber', at: 24.5 },
          { type: 'tex', tex: R`3.1^2 = 9.61 \qquad 9 + 6(0.1) = 9.6`, pos: [0.5, 0.12], at: 24.5 },
        ],
      },
      {
        title: 'A tangent line, worked', kind: 'board', dur: 26, heading: 'Tangent to x² at x = 3',
        lines: [
          [1, R`f'(x) = 2x \;\Rightarrow\; f'(3) = 6`, 'slope'],
          [5, R`f(3) = 9`, 'point (3, 9)'],
          [8.5, R`y = 9 + 6(x - 3) = 6x - 9`, 'tangent line'],
          [13.5, R`3.1^2 \approx 9 + 6(0.1) = 9.6`, 'true value 9.61'],
        ],
        captions: [
          [0, R`On paper: the slope comes from the derivative, $f'(3) = 2 \cdot 3 = 6$.`],
          [5, R`The point comes from the function itself: $f(3) = 9$.`],
          [8.5, R`Point-slope form, then simplify: $y = 6x - 9$.`],
          [13.5, R`To estimate $3.1^2$, step along the line instead of the curve: $9 + 6(0.1) = 9.6$.`],
          [19, R`The error is only $0.01$. Near the point of tangency, the line is an excellent stand-in.`],
          [23, R`Try the same move at a different point.`],
        ],
        questions: [{
          at: 25.5, type: 'num', q: R`The tangent line to $f(x) = x^2$ at $x = 2$ is $y = 4 + 4(x - 2)$. Use it to estimate $2.1^2$.`, answer: '4.4',
          explain: R`$4 + 4(0.1) = 4.4$. The true value is $4.41$.`,
        }],
      },
      {
        title: 'The derivative as a function', kind: '2d', dur: 32, view: [-2.6, 2.6, -3, 2.4],
        captions: [
          [0, R`Let the point vary, and the slope becomes a function of its own. Here is $f(x) = x - \dfrac{x^3}{3}$.`],
          [4.5, R`Slide the tangent line along the curve, and plot its slope as a second graph, in violet.`],
          [8, R`Where $f$ falls, the slope is negative, so the violet graph sits below zero.`],
          [12.5, R`Where $f$ rises, the slope is positive.`],
          [16.5, R`Past $x = 1$ it falls again. That slope graph is the derivative, $f'(x) = 1 - x^2$.`],
          [21, R`At the top of the hill, $x = 1$, the tangent is flat and $f'(1) = 0$.`],
          [26.5, R`Rising means $f' > 0$, falling means $f' < 0$, and a smooth peak means $f' = 0$.`],
        ],
        items: [
          { type: 'fn', f: 'x-x^3/3', trace: [0.6, 3.5], label: { text: 'f', x: -2.1 } },
          { type: 'tex', tex: R`f(x) = x - \dfrac{x^3}{3}`, pos: [0.8, 0.13], at: 0.6 },
          { type: 'fn', f: '1-x^2', from: -2.2, to: 2.2, color: 'violet', trace: [8, 20], label: { text: "f'", x: 0.3 } },
          { type: 'tangent', f: 'x-x^3/3', x: { k: [[8, -2.2], [20, 2.2], [22.5, 1]] }, len: 1.2, color: 'amber', at: 8 },
          { type: 'dot', f: '1-x^2', x: { k: [[8, -2.2], [20, 2.2], [22.5, 1]] }, color: 'violet', drop: true, at: 8 },
          { type: 'hline', y: 0, color: 'muted', at: 8 },
          { type: 'tex', tex: R`f'(x) = 1 - x^2`, pos: [0.8, 0.24], color: 'violet', at: 16.5 },
          { type: 'vline', x: 1, color: 'muted', at: 22.5 },
        ],
      },
      {
        title: 'Notation and units', kind: 'board', dur: 26, heading: 'Many names, one idea',
        lines: [
          [1, R`f'(x) = \dfrac{dy}{dx} = \dfrac{d}{dx}f(x) = Df(x) = \dot y`, 'notations'],
          [6.5, R`s(t) \text{ in m},\ t \text{ in s} \;\Rightarrow\; s'(t) \text{ in m/s}`, 'velocity'],
          [12.5, R`C(q) \text{ in dollars} \;\Rightarrow\; C'(q) \text{ in dollars per item}`, 'marginal cost'],
        ],
        captions: [
          [0, R`You will see the derivative written many ways: Lagrange's prime, Leibniz's $\dfrac{dy}{dx}$, the operator $D$, Newton's dot.`],
          [6.5, R`Units tell the story: output units per input unit. Position in meters over time in seconds gives $s'(t)$ in meters per second.`],
          [12.5, R`If $C(q)$ is the cost in dollars of making $q$ items, $C'(q)$ is in dollars per item: the marginal cost.`],
          [18, R`Whatever the notation, it is a rate: how fast the output changes per unit of input.`],
          [22, R`A quick check on units.`],
        ],
        questions: [{
          at: 25.5, type: 'mc', q: R`If $V(t)$ is the volume of water in a tank, in liters, and $t$ is in minutes, what are the units of $V'(t)$?`,
          choices: [R`Liters per minute`, R`Liters`, R`Minutes per liter`, R`Liters times minutes`], answer: 0,
          explain: R`A derivative has units of output per input: liters per minute, the rate the tank fills.`,
        }],
      },
      {
        title: 'Corners', kind: '2d', dur: 28, view: [-2.5, 2.5, -1, 3.2],
        captions: [
          [0, R`Where can the derivative fail? Start with $|x|$, which has a sharp corner at 0.`],
          [4.5, R`Secants to the right of 0 all have slope exactly 1, however small $h$ gets.`],
          [9.5, R`Secants to the left all have slope $-1$.`],
          [14, R`The one-sided limits of the difference quotient disagree, so $f'(0)$ does not exist.`],
          [19, R`Yet $|x|$ is perfectly continuous at 0. No hole, no jump, just a corner.`],
          [23.5, R`Zooming in never straightens a corner. There is no single tangent line to find.`],
        ],
        items: [
          { type: 'fn', f: 'abs(x)', trace: [0.6, 3] },
          { type: 'secant', f: 'abs(x)', x: 0, h: { k: [[4.5, 1.8], [9, 0.05]] }, color: 'amber', at: [4.5, 14] },
          { type: 'secant', f: 'abs(x)', x: 0, h: { k: [[9.5, -1.8], [14, -0.05]] }, color: 'violet', at: [9.5, 14] },
          { type: 'tex', tex: R`\lim_{h\to0^+}\dfrac{|h|}{h} = 1`, pos: [0.78, 0.2], color: 'amber', at: 7 },
          { type: 'tex', tex: R`\lim_{h\to0^-}\dfrac{|h|}{h} = -1`, pos: [0.22, 0.2], color: 'violet', at: 12 },
          { type: 'dot', x: 0, y: 0, color: 'red', at: 14 },
        ],
      },
      {
        title: 'Vertical tangents and cusps', kind: '2d', dur: 28, view: [-3, 3, -2, 2.4],
        captions: [
          [0, R`A second way to fail: a vertical tangent. Here is $\sqrt[3]{x}$, unbroken through the origin.`],
          [4.5, R`Slide a tangent line toward 0. Its slope grows without bound.`],
          [9, R`At 0 the tangent stands straight up. A vertical line has no slope, so $f'(0)$ does not exist.`],
          [13.5, R`In the formula, $f'(x) = \dfrac{1}{3x^{2/3}}$ blows up as $x \to 0$.`],
          [17.5, R`A cusp, like $|x|^{2/3}$, is a corner squeezed to a point. The slopes run to $-\infty$ on the left and $+\infty$ on the right.`],
          [23, R`And at a hole, jump or asymptote there is no derivative either.`],
        ],
        items: [
          { type: 'fn', f: 'x^(1/3)', trace: [0.6, 3.5], at: [0, 17.3], label: { text: 'cube root', x: 1.8 } },
          { type: 'tangent', f: 'x^(1/3)', x: { k: [[4.5, 2], [11.5, 0.004]] }, len: 1.4, color: 'amber', at: [4.5, 17] },
          { type: 'vline', x: 0, color: 'amber', at: [11.5, 17] },
          { type: 'tex', tex: R`f'(x) = \dfrac{1}{3x^{2/3}}`, pos: [0.78, 0.72], color: 'amber', at: [13.5, 17] },
          { type: 'fn', f: 'abs(x)^(2/3)', color: 'violet', trace: [17.5, 20.5], at: 17.5, label: { text: '|x|^(2/3)', x: 2.2 } },
          { type: 'dot', x: 0, y: 0, color: 'red', at: 20.5 },
        ],
        questions: [{
          at: 27.5, type: 'mc', q: R`At $x = 0$, the function $f(x) = \sqrt[3]{x}$ is:`,
          choices: [R`Continuous but not differentiable`, R`Differentiable but not continuous`, R`Both continuous and differentiable`, R`Neither continuous nor differentiable`], answer: 0,
          explain: R`The graph is unbroken at 0, so $f$ is continuous. But the tangent there is vertical, so $f'(0)$ does not exist.`,
        }],
      },
      {
        title: 'Smooth vs. unbroken', kind: 'board', dur: 22, heading: 'Differentiable vs. continuous',
        keys: [{ at: 6.5, label: 'Continuous but not differentiable' }],
        lines: [
          [1, R`f \text{ differentiable at } a \;\Longrightarrow\; f \text{ continuous at } a`, 'always'],
          [6.5, R`f \text{ continuous at } a \;\nRightarrow\; f \text{ differentiable at } a`, 'e.g. |x| at 0'],
          [12, R`\text{corners} \;\cdot\; \text{cusps} \;\cdot\; \text{vertical tangents} \;\cdot\; \text{breaks}`, 'where f′ fails'],
        ],
        captions: [
          [0, R`One direction always holds: if $f$ is differentiable at $a$, it must be continuous there.`],
          [6.5, R`The converse is false. $|x|$ is continuous at 0 but has a corner, so it is not differentiable there.`],
          [12, R`Smoothness is a stronger property than having no breaks.`],
          [16, R`Differentiability fails at corners, cusps, vertical tangents, and any discontinuity.`],
        ],
      },
      {
        title: 'Recap', kind: 'board', dur: 20, heading: 'What to remember',
        lines: [
          [0.8, R`\dfrac{f(a+h) - f(a)}{h}`, 'secant slope, average rate'],
          [4, R`f'(a) = \lim_{h\to0}\dfrac{f(a+h) - f(a)}{h}`, 'tangent slope, instantaneous rate'],
          [8, R`y = f(a) + f'(a)(x - a)`, 'tangent line'],
          [12, R`\text{differentiable} \;\Rightarrow\; \text{continuous}`, 'not the reverse'],
        ],
        captions: [
          [0, R`A secant slope is an average rate of change.`],
          [4, R`Shrink $h$ to zero and it becomes the derivative, the instantaneous rate.`],
          [8, R`The line through $(a, f(a))$ with that slope is the tangent, the best linear approximation.`],
          [12, R`Smooth implies unbroken, but not the other way around.`],
          [15.5, R`Next: rules that find derivatives without taking a limit every time.`],
        ],
      },
    ],
  });
})();
