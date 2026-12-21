/* Lesson films: The Shape of a Graph & the MVT (shape), Optimization (optimization).
   Script format: docs/FILM_SPEC.md. Strings use String.raw, so TeX backslashes are written once. */
import { CJ, R } from '../core.js';

(function () {
  const R = String.raw;
  const PI = Math.PI;
  const sm = p => p * p * (3 - 2 * p);

  /* Same keyframe interpolation the engine uses (smooth ease between keys). */
  function kfAt(k, t) {
    if (t <= k[0][0]) return k[0][1];
    for (let i = 1; i < k.length; i++) if (t <= k[i][0]) {
      const p = sm(Math.min(1, Math.max(0, (t - k[i - 1][0]) / ((k[i][0] - k[i - 1][0]) || 1))));
      return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * p;
    }
    return k[k.length - 1][1];
  }
  /* Dense keyframes for a point that rides y = g(x) while x follows keyframes xk. */
  function rideKeys(xk, g, dt = 0.1) {
    const out = [], t0 = xk[0][0], t1 = xk[xk.length - 1][0];
    for (let t = t0; t < t1 + 1e-9; t += dt) { const x = kfAt(xk, t); out.push([+t.toFixed(3), [x, g(x)]]); }
    return { k: out };
  }

  /* ===================================================================== */
  /* The Shape of a Graph & the MVT                                         */
  /* ===================================================================== */
  const F1 = 'x^3-3x^2-9x+5';

  CJ.addFilm('shape', {
    title: 'The shape of a graph, in motion',
    scenes: [
      {
        title: 'Reading a curve', kind: 'title', dur: 8,
        kicker: 'Calculus I · Lesson 8 · Film', heading: 'The Shape of a Graph', sub: 'Reading a curve through its derivatives.',
        captions: [
          [0.4, R`A derivative gives the slope at a point. Read across a whole interval, it tells you the shape of the graph.`],
          [4.4, R`Where the graph climbs, where it falls, which way it bends: all of it is written in $f'$ and $f''$.`],
        ],
      },
      {
        title: 'The sign of f′', kind: '2d', dur: 31, view: [-2.6, 2.6, -4, 4],
        captions: [
          [0, R`Here is $f(x) = x^3 - 3x$. Its derivative is more than one number: its sign describes the whole graph.`],
          [5.5, R`Slide a tangent line along the curve. On the far left it tilts upward: $f'(x) > 0$, and the graph climbs.`],
          [11, R`Between $x = -1$ and $x = 1$ the tangent tilts down. There $f'(x) < 0$, and the graph falls.`],
          [16, R`Now draw the derivative itself, $f'(x) = 3x^2 - 3$, in violet.`],
          [20.5, R`Where the violet curve is above the axis, $f$ rises. Where it dips below, $f$ falls.`],
          [25, R`That is the increasing/decreasing test: the sign of $f'$ on an interval decides the direction of $f$.`],
        ],
        items: [
          { type: 'area', f: '3x^2-3', a: -2.6, b: -1, color: 'good', opacity: 0.16, edges: false, at: 20.5 },
          { type: 'area', f: '3x^2-3', a: 1, b: 2.6, color: 'good', opacity: 0.16, edges: false, at: 20.5 },
          { type: 'area', f: '3x^2-3', a: -1, b: 1, color: 'red', opacity: 0.16, edges: false, at: 21.5 },
          { type: 'fn', f: 'x^3-3x', trace: [0.6, 4.5], label: { text: 'f(x)', x: 2.05 } },
          { type: 'tangent', f: 'x^3-3x', x: { k: [[5.5, -2.1], [10.5, -1.2], [15.5, 0.9]] }, len: 1.2, color: 'amber', at: [5.5, 20] },
          { type: 'fn', f: '3x^2-3', color: 'violet', dash: [7, 5], trace: [16, 19.5], at: 16, label: { text: "f'(x)", x: 1.42 } },
          { type: 'tex', tex: R`f' > 0 \text{ on } I \;\Rightarrow\; f \text{ increasing on } I`, pos: [0.5, 0.1], color: 'good', at: 25 },
          { type: 'tex', tex: R`f' < 0 \text{ on } I \;\Rightarrow\; f \text{ decreasing on } I`, pos: [0.5, 0.19], color: 'red', at: 26.5 },
        ],
      },
      {
        title: 'Critical points', kind: '2d', dur: 32, view: [-2.5, 2.5, -3.2, 4],
        keys: [{ at: 5.5, label: 'What a critical point is' }],
        captions: [
          [0, R`At $x = -1$ and $x = 1$ the tangent goes flat. Points like these are where peaks and valleys live.`],
          [5.5, R`A critical point is an $x = c$ in the domain where $f'(c) = 0$ or $f'(c)$ does not exist.`],
          [11, R`Fermat's theorem: if $f$ has a local max or min at $c$ and $f'(c)$ exists, then $f'(c) = 0$.`],
          [16.5, R`The converse fails. $y = x^3$ has a flat tangent at 0, yet it climbs straight through.`],
          [22, R`And $y = |x|$ has a sharp corner at 0: no derivative there. That makes 0 a critical point, and it is a minimum.`],
          [27, R`So critical points are only candidates. We still need a test to sort them.`],
        ],
        items: [
          { type: 'fn', f: 'x^3-3x', trace: [0.6, 3], at: [0, 15.8] },
          { type: 'tangent', f: 'x^3-3x', x: { k: [[0.6, -1.8], [3.8, -1], [6, -1], [9.5, 1]] }, len: 1, color: 'amber', at: [0.6, 15.8] },
          { type: 'dot', x: -1, y: 2, color: 'amber', at: [4, 15.8] },
          { type: 'dot', x: 1, y: -2, color: 'amber', at: [9.5, 15.8] },
          { type: 'tex', tex: R`\text{local extremum at } c,\ f'(c) \text{ exists} \;\Longrightarrow\; f'(c) = 0`, pos: [0.5, 0.11], size: 'md', at: [11, 15.8] },
          { type: 'fn', f: 'x^3', color: 'violet', trace: [16.6, 18.5], at: [16.5, 21.8] },
          { type: 'tangent', f: 'x^3', x: 0, len: 1.4, color: 'amber', at: [18.3, 21.8] },
          { type: 'fn', f: 'abs(x)', color: 'blue', trace: [22.1, 24], at: 22 },
          { type: 'dot', x: 0, y: 0, color: 'amber', at: 24 },
          { type: 'label', text: "f'(0) does not exist", xy: [0.25, -0.55], color: 'blue', at: 24 },
          { type: 'note', kicker: 'Critical point', html: R`$f'(c) = 0$ or $f'(c)$ undefined: a candidate, not a guarantee.`, pos: [0.5, 0.14], at: 27 },
        ],
        questions: [{
          at: 31.5, type: 'mc', q: R`For $f(x) = x^3$, $x = 0$ is a critical point. Is it a local extremum?`,
          choices: [R`No: $f'$ is positive on both sides, so $f$ keeps rising`, R`Yes, a local minimum`, R`Yes, a local maximum`, R`It is not a critical point, because $f(0) = 0$`], answer: 0,
          explain: R`$f'(x) = 3x^2$ is zero at $0$ but positive on both sides, so the graph rises straight through. A critical point is only a candidate.`,
        }],
      },
      {
        title: 'The first derivative test', kind: '2d', dur: 34, view: [-3, 5.5, -30, 18],
        keys: [{ at: 16.5, label: 'The first derivative test' }],
        captions: [
          [0, R`To classify a critical point, read the sign of $f'$ on either side of it.`],
          [4.5, R`Take $f(x) = x^3 - 3x^2 - 9x + 5$. Its derivative factors as $3(x-3)(x+1)$, so the critical points are $-1$ and $3$.`],
          [10.5, R`Left of $-1$, $f'$ is positive. Between $-1$ and $3$ it is negative. Past $3$ it is positive again.`],
          [16.5, R`At $x = -1$ the sign goes from $+$ to $-$: up, then down. That is a local max, at $(-1,\,10)$.`],
          [22.5, R`At $x = 3$ it goes from $-$ to $+$: down, then up. A local min, at $(3,\,-22)$.`],
          [28, R`If the sign does not change, the point is neither: just a pause, like $x^3$ at 0.`],
        ],
        items: [
          { type: 'fn', f: F1, trace: [0.6, 4.5] },
          { type: 'vline', x: -1, color: 'muted', at: 4.5 },
          { type: 'vline', x: 3, color: 'muted', at: 4.5 },
          { type: 'tangent', f: F1, x: { k: [[10.5, -2.4], [12.5, -1.6], [14.5, 1], [16.3, 4.3]] }, len: 1.6, color: 'amber', at: [10.5, 16.5] },
          { type: 'tex', tex: R`f' > 0`, xy: [-2, -14], color: 'good', at: 10.5 },
          { type: 'tex', tex: R`f' < 0`, xy: [0.5, -16], color: 'red', at: 12.5 },
          { type: 'tex', tex: R`f' > 0`, xy: [4.4, -14], color: 'good', at: 14.5 },
          { type: 'dot', x: -1, y: 10, color: 'amber', label: 'local max', at: 16.5 },
          { type: 'dot', x: 3, y: -22, color: 'violet', label: 'local min', at: 22.5 },
          { type: 'note', kicker: 'First derivative test', html: R`$+ \to -$: local max &nbsp;·&nbsp; $- \to +$: local min &nbsp;·&nbsp; no change: neither`, pos: [0.6, 0.13], at: 28 },
        ],
      },
      {
        title: 'A sign chart, worked', kind: 'board', dur: 28, heading: 'Worked example: a sign chart',
        lines: [
          [1, R`f(x) = x^3 - 3x^2 - 9x + 5`, 'the function'],
          [4, R`f'(x) = 3x^2 - 6x - 9 = 3(x-3)(x+1)`, 'critical points: −1 and 3'],
          [9, R`f'(-2) = 15 > 0, \qquad f'(0) = -9 < 0, \qquad f'(4) = 15 > 0`, 'test one point per interval'],
          [14.5, R`\text{increasing on } (-\infty,\,-1) \text{ and } (3,\,\infty), \quad \text{decreasing on } (-1,\,3)`, 'read the signs'],
          [19.5, R`f(-1) = 10 \;\; \text{(local max)}, \qquad f(3) = -22 \;\; \text{(local min)}`, 'plug back into f'],
        ],
        captions: [
          [0, R`Let's write the whole argument down, the way you would on paper.`],
          [4, R`Differentiate and factor. The derivative is zero at $x = -1$ and $x = 3$, and it exists everywhere.`],
          [9, R`Those two points cut the number line into three intervals. Test one point in each.`],
          [14.5, R`Positive, negative, positive: up, down, up.`],
          [19.5, R`Plug the critical points back into $f$ for the heights: a local max of $10$ and a local min of $-22$.`],
          [24, R`Now try one yourself.`],
        ],
        questions: [{
          at: 27.5, type: 'num', q: R`Find the $x$-value of the local maximum of $f(x) = 2x^3 - 3x^2 - 12x$.`, answer: '-1',
          explain: R`$f'(x) = 6x^2 - 6x - 12 = 6(x-2)(x+1)$. The sign goes from $+$ to $-$ at $x = -1$, so that is the local max. ($x = 2$ is a local min.)`,
        }],
      },
      {
        title: 'Concavity', kind: '2d', dur: 32, view: [-2.6, 2.6, -3.2, 4],
        keys: [{ at: 21, label: 'Inflection points' }],
        captions: [
          [0, R`The second derivative adds another layer: which way the graph bends.`],
          [4.5, R`Watch the tangent slope as we slide right. On the left it keeps decreasing, and the graph bends down like a frown.`],
          [10.5, R`That is concave down, where $f'' < 0$. Notice the tangent line sits above the curve.`],
          [15.5, R`Past $x = 0$ the slopes start increasing. The graph bends up like a cup: concave up, where $f'' > 0$.`],
          [21, R`At $x = 0$ the bending switches. That is an inflection point, and the tangent line there cuts through the curve.`],
          [26.5, R`For $x^3 - 3x$, $f''(x) = 6x$: negative on the left, positive on the right, zero at the switch.`],
        ],
        items: [
          { type: 'fn', f: 'x^3-3x', trace: [0.6, 3.5] },
          { type: 'tangent', f: 'x^3-3x', x: { k: [[4.5, -2], [15, -0.2], [15.6, 0.2], [20.5, 1.9], [21.2, 1.9], [24, 0]] }, len: 1.3, color: 'amber', at: 4.5 },
          { type: 'label', text: "concave down  (f'' < 0)", xy: [-2.45, 3.4], color: 'amber', at: 10.5 },
          { type: 'label', text: "concave up  (f'' > 0)", xy: [0.35, -2.85], color: 'good', at: 15.5 },
          { type: 'dot', x: 0, y: 0, color: 'violet', label: 'inflection', at: 21 },
          { type: 'fn', f: '6x', color: 'violet', dash: [7, 5], trace: [26.5, 28.5], at: 26.5, label: { text: "f''(x)", x: 0.5 } },
        ],
      },
      {
        title: 'The second derivative test', kind: '2d', dur: 34, view: [-2.2, 2.2, -2.4, 2.8],
        captions: [
          [0, R`Concavity gives a quick way to classify a flat point. A valley is cupped up; a peak is cupped down.`],
          [6, R`So if $f'(c) = 0$ and $f''(c) > 0$, it is a local min. If $f'(c) = 0$ and $f''(c) < 0$, a local max.`],
          [12, R`For $x^3 - 3x$: $f''(1) = 6 > 0$, a min, and $f''(-1) = -6 < 0$, a max. That matches the graph.`],
          [17.5, R`But when $f''(c) = 0$ the test is silent. Here is $x^4$: flat at 0, and a minimum.`],
          [22.5, R`Here is $-x^4$: same data at 0, but a maximum. And $x^3$: same data again, and neither.`],
          [28, R`When $f''(c) = 0$, fall back on the first derivative test.`],
        ],
        items: [
          { type: 'fn', f: 'x^3-3x', trace: [0.6, 3], at: [0, 17.3] },
          { type: 'dot', x: -1, y: 2, color: 'amber', label: "f'' < 0: max", at: [12, 17.3] },
          { type: 'dot', x: 1, y: -2, color: 'good', label: "f'' > 0: min", at: [12.8, 17.3] },
          { type: 'tex', tex: R`f'(c) = 0,\ f''(c) > 0 \;\Rightarrow\; \text{min}`, pos: [0.74, 0.11], color: 'good', at: [6, 17.3] },
          { type: 'tex', tex: R`f'(c) = 0,\ f''(c) < 0 \;\Rightarrow\; \text{max}`, pos: [0.74, 0.21], color: 'amber', at: [7.5, 17.3] },
          { type: 'fn', f: 'x^4', trace: [17.8, 19.5], at: [17.5, 22.3] },
          { type: 'fn', f: '-x^4', color: 'violet', trace: [24, 25.3], at: [23.8, 26.3] },
          { type: 'fn', f: 'x^3', color: 'blue', trace: [26.5, 27.8], at: 26.3 },
          { type: 'dot', x: 0, y: 0, color: 'amber', at: 17.5 },
          { type: 'tex', tex: R`f'(0) = 0, \qquad f''(0) = 0`, pos: [0.74, 0.12], at: 17.5 },
        ],
        questions: [{
          at: 33.5, type: 'mc', q: R`At $x = c$, $f'(c) = 0$ and $f''(c) = 0$. What does the second derivative test conclude?`,
          choices: [R`Nothing: use the first derivative test instead`, R`$c$ is an inflection point`, R`$c$ is a local minimum`, R`$c$ is a local maximum`], answer: 0,
          explain: R`$x^4$, $-x^4$ and $x^3$ all have $f'(0) = f''(0) = 0$, yet one has a min, one a max, and one neither. The test gives no information.`,
        }],
      },
      {
        title: 'Sketching a curve', kind: '2d', dur: 34, view: [-4, 4, -0.6, 1.5],
        captions: [
          [0, R`Put it all together and you can sketch a curve from scratch. Try $f(x) = \dfrac{1}{x^2+1}$, studied by Maria Agnesi in 1748.`],
          [6.5, R`Domain: all reals. It is even, so the graph is symmetric. As $x \to \pm\infty$, $f \to 0$: a horizontal asymptote.`],
          [12.5, R`First derivative: $f'(x) = \dfrac{-2x}{(x^2+1)^2}$. Positive for $x < 0$, negative for $x > 0$: one peak, at $(0,\,1)$.`],
          [19, R`Second derivative: $f''(x) = \dfrac{6x^2-2}{(x^2+1)^3}$. It changes sign at $x = \pm\dfrac{1}{\sqrt{3}}$.`],
          [25, R`So the curve is concave down in the middle and concave up on the tails, with two inflection points.`],
          [29.5, R`Domain, symmetry, asymptotes, the $f'$ chart, the $f''$ chart, key points: that is the whole checklist.`],
        ],
        items: [
          { type: 'fn', f: '1/(x^2+1)', trace: [0.6, 5] },
          { type: 'hline', y: 0, color: 'amber', at: [6.5, 12.5] },
          { type: 'tangent', f: '1/(x^2+1)', x: { k: [[12.5, -3], [18.5, 2.6]] }, len: 0.9, color: 'amber', at: [12.5, 19] },
          { type: 'dot', x: 0, y: 1, color: 'amber', label: 'max (0, 1)', at: 15.5 },
          { type: 'tex', tex: R`f'(x) = \dfrac{-2x}{(x^2+1)^2}`, pos: [0.8, 0.28], at: [12.5, 19] },
          { type: 'tex', tex: R`f''(x) = \dfrac{6x^2-2}{(x^2+1)^3}`, pos: [0.8, 0.28], at: [19, 29.3] },
          { type: 'vline', x: -0.57735, color: 'muted', at: 21 },
          { type: 'vline', x: 0.57735, color: 'muted', at: 21 },
          { type: 'dot', x: -0.57735, y: 0.75, color: 'violet', at: 21 },
          { type: 'dot', x: 0.57735, y: 0.75, color: 'violet', at: 21 },
          { type: 'label', text: 'concave up', xy: [-3.7, 0.38], color: 'good', at: 25 },
          { type: 'label', text: 'concave up', xy: [2.3, 0.38], color: 'good', at: 25 },
          { type: 'label', text: 'concave down', xy: [-0.55, 1.28], color: 'amber', at: 25 },
          { type: 'note', kicker: 'Checklist', html: R`domain → symmetry → asymptotes → $f'$ chart → $f''$ chart → key points`, pos: [0.76, 0.3], at: 29.5 },
        ],
        questions: [{
          at: 33.5, type: 'num', q: R`For $f(x) = \dfrac{1}{x^2+1}$, the inflection points are at $x = \pm\dfrac{1}{\sqrt{3}}$. What is their $y$-coordinate?`, answer: '3/4',
          explain: R`$f\left(\dfrac{1}{\sqrt3}\right) = \dfrac{1}{\frac13 + 1} = \dfrac{3}{4}$. By symmetry the other one has the same height.`,
        }],
      },
      {
        title: 'The Mean Value Theorem', kind: '2d', dur: 32, view: [-0.4, 3.4, -3, 30],
        captions: [
          [0, R`Drive 120 miles in 2 hours and your average speed is 60 mph. At some instant, the speedometer read exactly 60.`],
          [6, R`That is the Mean Value Theorem. On a graph: take $f(x) = x^3$ on $[0,\,3]$ and join the endpoints.`],
          [11, R`The secant has slope $\dfrac{f(3)-f(0)}{3-0} = \dfrac{27}{3} = 9$: the average rate of change.`],
          [16.5, R`Now slide a tangent along the curve. Its slope starts below 9 and ends above it.`],
          [22, R`Somewhere in between they must match. At $c = \sqrt{3} \approx 1.73$ the tangent is exactly parallel to the secant.`],
          [27.5, R`That is the instant the speedometer matches the average: $f'(c) = 9$.`],
        ],
        items: [
          { type: 'fn', f: 'x^3', from: -0.4, to: 3.15, trace: [6, 8.5] },
          { type: 'dot', x: 0, y: 0, at: 8.5 },
          { type: 'dot', x: 3, y: 27, at: 8.5 },
          { type: 'line', from: [0, 0], to: [3, 27], color: 'amber', width: 2.2, trace: [11, 13] },
          { type: 'tex', tex: R`\dfrac{f(3) - f(0)}{3 - 0} = 9`, pos: [0.27, 0.2], color: 'amber', at: 11 },
          { type: 'tangent', f: 'x^3', x: { k: [[16.5, 0.3], [20.5, 2.8], [24.5, 1.7320508]] }, len: 3, color: 'violet', at: 16.5 },
          { type: 'vline', x: 1.7320508, color: 'muted', at: 24.5 },
          { type: 'tex', tex: R`f'(c) = 3c^2 = 9 \;\Rightarrow\; c = \sqrt{3}`, pos: [0.27, 0.34], color: 'violet', at: 25 },
        ],
      },
      {
        title: 'The theorem, stated', kind: 'board', dur: 28, heading: 'Mean Value Theorem',
        keys: [{ at: 5, label: 'The Mean Value Theorem' }],
        lines: [
          [1, R`f \text{ continuous on } [a,b], \;\; \text{differentiable on } (a,b)`, 'hypotheses'],
          [5, R`\Longrightarrow \quad f'(c) = \dfrac{f(b) - f(a)}{b - a} \;\; \text{for some } c \in (a,b)`, 'conclusion'],
          [11, R`x^3 \text{ on } [0,3]: \quad 3c^2 = 9, \;\; c = \sqrt{3} \in (0,3)`, 'worked example'],
          [17, R`f(a) = f(b) \;\Longrightarrow\; f'(c) = 0 \;\; \text{for some } c \in (a,b)`, "Rolle's theorem"],
        ],
        captions: [
          [0, R`Here is the theorem in full. It needs two things: no breaks on $[a,b]$, and no corners inside.`],
          [5, R`Then some $c$ strictly between $a$ and $b$ has a tangent slope equal to the secant slope.`],
          [11, R`To find $c$: compute the secant slope, set $f'(c)$ equal to it, and keep only solutions inside the interval.`],
          [17, R`The special case $f(a) = f(b)$ is Rolle's theorem: the secant is flat, so somewhere the tangent is flat too.`],
          [22.5, R`Try one: find the $c$ for $f(x) = x^2$ on $[1,\,5]$.`],
        ],
        questions: [{
          at: 27.5, type: 'num', q: R`Find the value $c$ guaranteed by the Mean Value Theorem for $f(x) = x^2$ on $[1,\,5]$.`, answer: '3',
          explain: R`Secant slope: $\dfrac{25 - 1}{5 - 1} = 6$. Then $f'(c) = 2c = 6$ gives $c = 3$, which is inside $(1,5)$.`,
        }],
      },
      {
        title: 'Why the MVT matters', kind: '2d', dur: 26, view: [-0.4, 3.6, -0.5, 1.6],
        captions: [
          [0, R`Rolle's theorem in action: $\sin x$ has equal heights at $0$ and $\pi$.`],
          [4.5, R`So somewhere between, the tangent must be flat. Here it is, at $x = \dfrac{\pi}{2}$.`],
          [9.5, R`The MVT also powers this whole lesson. If $f' > 0$ on an interval, every secant there has positive slope, so $f$ really increases.`],
          [16, R`And if $f' = 0$ everywhere on an interval, every secant is flat: $f$ must be constant.`],
          [21, R`A small statement with big consequences.`],
        ],
        items: [
          { type: 'fn', f: 'sin(x)', from: 0, to: PI, trace: [0.6, 3.5], at: [0, 9.3] },
          { type: 'line', from: [0, 0], to: [PI, 0], color: 'amber', width: 2.4, trace: [3, 4.3], at: [3, 9.3] },
          { type: 'tangent', f: 'sin(x)', x: { k: [[4.5, 0.4], [8, PI / 2]] }, len: 0.8, color: 'violet', at: [4.5, 9.3] },
          { type: 'fn', f: 'ln(x+1)', from: 0, to: 3.4, trace: [9.7, 11.5], at: [9.5, 15.8] },
          { type: 'secant', f: 'ln(x+1)', x: 0.4, h: { k: [[11.5, 2.6], [15, 0.6]] }, color: 'amber', at: [11.5, 15.8] },
          { type: 'fn', f: '0.8', from: 0, to: 3.4, trace: [16.2, 17.5], at: 16 },
          { type: 'secant', f: '0.8', x: 0.5, h: { k: [[17.5, 2.5], [20.5, 1]] }, color: 'amber', at: 17.5 },
        ],
      },
      {
        title: 'Recap', kind: 'board', dur: 20, heading: 'What to remember',
        lines: [
          [0.8, R`f' > 0 \Rightarrow f \text{ increasing}, \qquad f' < 0 \Rightarrow f \text{ decreasing}`, 'sign of the first derivative'],
          [4.5, R`f' \text{ changes } + \to - : \text{ max}, \qquad - \to + : \text{ min}`, 'first derivative test'],
          [8.5, R`f'' > 0 : \ \cup, \qquad f'' < 0 : \ \cap`, 'concavity; an inflection is where it flips'],
          [12.5, R`f'(c) = \dfrac{f(b) - f(a)}{b - a}`, 'Mean Value Theorem'],
        ],
        captions: [
          [0, R`The sign of $f'$ tells you where the graph climbs and where it falls.`],
          [4.5, R`Sign changes of $f'$ mark the peaks and valleys.`],
          [8.5, R`The sign of $f''$ tells you how it bends; where the bend flips, you have an inflection point.`],
          [12.5, R`And the Mean Value Theorem ties average and instantaneous rates together.`],
          [16.5, R`Next: using all of this to find the best possible answer, in optimization.`],
        ],
      },
    ],
  });

  /* ===================================================================== */
  /* Optimization                                                           */
  /* ===================================================================== */
  const BOX = x => [-(6 - x), 6 - x, -(6 - x), 6 - x, 0, x];
  const BOXK = k => ({ k: k.map(([t, x]) => [t, BOX(x)]) });
  const RECT = x => [[0, 0], [x, 0], [x, 10 - x], [0, 10 - x]];
  const RECTX = [[0.6, 3], [16, 3], [17.2, 9], [18.4, 9], [19.6, 1.2], [20.8, 1.2], [22, 5]];
  const mapK = (xk, f) => ({ k: xk.map(([t, x]) => [t, f(x)]) });
  const CAN = (r, h, col, at, grow) => {
    const z = (h / 2).toFixed(4), rs = String(r);
    return [
      { type: 'psurface', x: `${rs}*cos(u)`, y: `${rs}*sin(u)`, z: 'v', u: [0, 2 * PI], v: [-h / 2, h / 2], color: col, opacity: 0.7, grow, at },
      { type: 'psurface', x: 'v*cos(u)', y: 'v*sin(u)', z: `${z}`, u: [0, 2 * PI], v: [0, r], color: col, opacity: 0.55, at },
      { type: 'psurface', x: 'v*cos(u)', y: 'v*sin(u)', z: `-${z}`, u: [0, 2 * PI], v: [0, r], color: col, opacity: 0.55, at },
    ];
  };
  const QX = [[0.8, 0.3], [3.4, 6], [5.6, 1.4], [10, 5.2], [16, 3.5]];
  const DSQ = '(x-4)^2+x';

  CJ.addFilm('optimization', {
    title: 'Optimization, in motion',
    scenes: [
      {
        title: 'The best of all worlds', kind: 'title', dur: 8,
        kicker: 'Calculus I · Lesson 9 · Film', heading: 'Optimization', sub: 'Finding the best of all possible worlds.',
        captions: [
          [0.4, R`The strongest beam, the largest profit, the cheapest can: each one asks for a maximum or a minimum.`],
          [4.4, R`Calculus answers all of them the same way. Look where the derivative is zero, and check the edges.`],
        ],
      },
      {
        title: 'Local versus absolute', kind: '2d', dur: 32, view: [-3, 3.6, -13, 10],
        keys: [{ at: 26, label: 'The Extreme Value Theorem' }],
        captions: [
          [0, R`A local max is a hilltop. The absolute max is the highest point of all. They are not always the same.`],
          [5.5, R`Here is $f(x) = x^3 - 3x$ on the closed interval $[-2.5,\ 2.5]$.`],
          [10, R`There is a hilltop at $x = -1$, height $2$, and a valley at $x = 1$, depth $-2$.`],
          [15, R`But the right endpoint is higher still: $f(2.5) \approx 8.13$. And the left endpoint is lower: $f(-2.5) \approx -8.13$.`],
          [21, R`On a closed interval the winners can sit at the endpoints, where the derivative need not be zero.`],
          [26, R`The Extreme Value Theorem: if $f$ is continuous on $[a,b]$, an absolute max and min are guaranteed to exist.`],
        ],
        items: [
          { type: 'vline', x: -2.5, color: 'muted', at: 5.5 },
          { type: 'vline', x: 2.5, color: 'muted', at: 5.5 },
          { type: 'fn', f: 'x^3-3x', from: -2.5, to: 2.5, trace: [5.6, 9] },
          { type: 'dot', x: -1, y: 2, color: 'amber', label: 'local max', at: 10 },
          { type: 'dot', x: 1, y: -2, color: 'violet', label: 'local min', at: 12 },
          { type: 'dot', x: 2.5, y: 8.125, color: 'good', label: 'absolute max', at: 15 },
          { type: 'dot', x: -2.5, y: -8.125, color: 'red', label: 'absolute min', at: 17.5 },
          { type: 'tex', tex: R`f \text{ continuous on } [a,b] \;\Longrightarrow\; \text{an absolute max and min exist}`, pos: [0.47, 0.1], at: 26 },
        ],
        questions: [{
          at: 31.5, type: 'mc', q: R`A continuous $f$ on $[a,b]$ has exactly one critical point: a local max at $c$. Must the absolute max be at $c$?`,
          choices: [R`No: an endpoint could be higher`, R`Yes: every local max is an absolute max`, R`Yes, because $f'(c) = 0$`, R`There may be no absolute max at all`], answer: 0,
          explain: R`Just as in the picture, an endpoint can rise above the hilltop. The Extreme Value Theorem guarantees an absolute max exists, but you must compare it with the endpoints.`,
        }],
      },
      {
        title: 'The closed interval method', kind: '2d', dur: 30, view: [-0.6, 3.8, -22, 4],
        captions: [
          [0, R`The recipe for absolute extrema on $[a,b]$ has three steps. Take $f(x) = x^3 - 12x$ on $[0,\ 3]$.`],
          [6, R`Step 1: find the critical points inside. $f'(x) = 3x^2 - 12 = 0$ gives $x = \pm 2$; only $x = 2$ is in the interval.`],
          [12.5, R`Step 2: evaluate $f$ at the critical point and at both endpoints: $f(0) = 0$, $f(2) = -16$, $f(3) = -9$.`],
          [19, R`Step 3: compare. The largest value, $0$, is the absolute max. The smallest, $-16$, is the absolute min.`],
          [25, R`No sign charts needed: on a closed interval, just compare the candidates.`],
        ],
        items: [
          { type: 'vline', x: 3, color: 'muted', at: 0.6 },
          { type: 'fn', f: 'x^3-12x', from: 0, to: 3, trace: [0.6, 4.5] },
          { type: 'tangent', f: 'x^3-12x', x: { k: [[6, 0.6], [11, 2]] }, len: 1.2, color: 'amber', at: [6, 12.5] },
          { type: 'dot', x: 0, y: 0, color: 'white', label: 'f(0) = 0', at: 13.5 },
          { type: 'dot', x: 2, y: -16, color: 'white', label: 'f(2) = −16', at: 15 },
          { type: 'dot', x: 3, y: -9, color: 'white', label: 'f(3) = −9', at: 16.5 },
          { type: 'hline', y: 0, color: 'good', at: 19 },
          { type: 'hline', y: -16, color: 'red', at: 20.5 },
          { type: 'tex', tex: R`\max = 0 \text{ at } x = 0, \qquad \min = -16 \text{ at } x = 2`, pos: [0.6, 0.12], at: 21 },
        ],
      },
      {
        title: 'The method on one card', kind: 'board', dur: 26, heading: 'Closed interval method', align: 'left',
        lines: [
          [1, R`1.\;\; \text{critical points of } f \text{ in } (a,b)`, 'where f′ = 0 or f′ does not exist'],
          [5, R`2.\;\; \text{evaluate } f \text{ there and at } a \text{ and } b`, 'a short list of candidates'],
          [9.5, R`3.\;\; \text{largest} = \text{absolute max}, \quad \text{smallest} = \text{absolute min}`, 'compare'],
          [14, R`x^3 - 12x \text{ on } [0,3]: \quad f(0) = 0, \;\; f(2) = -16, \;\; f(3) = -9`, 'max 0, min −16'],
        ],
        captions: [
          [0, R`Here is the closed interval method on one card. First, the critical points inside the interval.`],
          [5, R`Second, evaluate $f$ at each of them and at both endpoints.`],
          [9.5, R`Third, compare. The biggest value is the max, the smallest is the min.`],
          [14, R`For our example the candidates were $0$, $-16$ and $-9$.`],
          [18.5, R`Why it works: the Extreme Value Theorem says the extremes exist, and Fermat's theorem says inside they must be critical points.`],
        ],
        questions: [{
          at: 25.5, type: 'num', q: R`Find the absolute minimum value of $f(x) = x^3 - 12x$ on $[-3,\ 1]$.`, answer: '-11',
          explain: R`The critical points are $x = \pm 2$; only $-2$ is in $[-3,1]$. Candidates: $f(-3) = 9$, $f(-2) = 16$, $f(1) = -11$. The smallest is $-11$, at the endpoint $x = 1$.`,
        }],
      },
      {
        title: 'The open box', kind: '3d', dur: 34, range: 6, axes: false, camera: { yaw: -0.8, pitch: 0.62, zoom: 0.82, spin: 0.08 },
        captions: [
          [0, R`A classic: cut equal squares of side $x$ from the corners of a $12 \times 12$ sheet, then fold up the sides.`],
          [5, R`The four corner squares come out. Each has side $x$; here $x = 2$.`],
          [10, R`Fold up the flaps and you have an open box, with a base of side $12 - 2x$ and a height of $x$.`],
          [15, R`Cut too little and the box is nearly flat. At $x = 0.6$ the volume is only about $70$.`],
          [20, R`Cut too much and it becomes a narrow tower. At $x = 4.5$ the volume is $4.5 \cdot 3^2 = 40.5$.`],
          [25, R`Somewhere between is the best cut. The volume is $V(x) = x\,(12 - 2x)^2$, for $0 \le x \le 6$.`],
          [30, R`Let's graph it and find the peak.`],
        ],
        items: [
          { type: 'box3d', box: [-4, 4, -4, 4, 0, 0.06], color: 'blue', opacity: 0.55, at: [0.6, 10.3] },
          { type: 'box3d', box: [-6, -4, -4, 4, 0, 0.06], color: 'blue', opacity: 0.55, at: [0.6, 10.3] },
          { type: 'box3d', box: [4, 6, -4, 4, 0, 0.06], color: 'blue', opacity: 0.55, at: [0.6, 10.3] },
          { type: 'box3d', box: [-4, 4, -6, -4, 0, 0.06], color: 'blue', opacity: 0.55, at: [0.6, 10.3] },
          { type: 'box3d', box: [-4, 4, 4, 6, 0, 0.06], color: 'blue', opacity: 0.55, at: [0.6, 10.3] },
          { type: 'box3d', box: [4, 6, 4, 6, 0, 0.08], color: 'red', opacity: 0.75, at: [0.6, 8.5] },
          { type: 'box3d', box: [-6, -4, 4, 6, 0, 0.08], color: 'red', opacity: 0.75, at: [0.6, 8.5] },
          { type: 'box3d', box: [4, 6, -6, -4, 0, 0.08], color: 'red', opacity: 0.75, at: [0.6, 8.5] },
          { type: 'box3d', box: [-6, -4, -6, -4, 0, 0.08], color: 'red', opacity: 0.75, at: [0.6, 8.5] },
          { type: 'box3d', box: BOX(2), grow: [10.5, 13], color: 'u', opacity: 0.6, at: [10.3, 15] },
          { type: 'box3d', box: BOXK([[15, 2], [17.5, 0.6], [20, 0.6], [22.5, 4.5], [25, 4.5], [28.5, 2]]), color: 'u', opacity: 0.6, at: 15 },
          { type: 'tex', tex: R`\text{side } x = 2`, pos: [0.82, 0.14], color: 'red', at: [5, 10] },
          { type: 'tex', tex: R`\text{base } (12-2x)^2, \;\; \text{height } x`, pos: [0.76, 0.14], at: [10.5, 15] },
          { type: 'tex', tex: R`x = 0.6: \;\; V \approx 70`, pos: [0.8, 0.14], color: 'amber', at: [17.5, 20] },
          { type: 'tex', tex: R`x = 4.5: \;\; V = 40.5`, pos: [0.8, 0.14], color: 'amber', at: [22.5, 25] },
          { type: 'tex', tex: R`V(x) = x\,(12 - 2x)^2`, pos: [0.5, 0.12], size: 'lg', at: 25.5 },
        ],
      },
      {
        title: 'Volume as a function', kind: '2d', dur: 31, view: [-0.4, 6.4, -14, 175],
        keys: [{ at: 26, label: 'The best cut' }],
        captions: [
          [0, R`Here is $V(x) = x\,(12 - 2x)^2$ on $[0,\ 6]$. It is zero at both ends: no height, or no base.`],
          [5.5, R`Slide $x$ along and watch the volume rise, peak, and fall.`],
          [10.5, R`At the peak the tangent is horizontal, so we need $V'(x) = 0$.`],
          [15.5, R`Product and chain rule: $V'(x) = (12-2x)^2 - 4x\,(12-2x) = (12-2x)(12-6x)$.`],
          [21.5, R`That is zero at $x = 6$, an endpoint with volume $0$, and at $x = 2$.`],
          [26, R`So the best cut is $x = 2$, and the largest volume is $V(2) = 2 \cdot 8^2 = 128$ cubic units.`],
        ],
        items: [
          { type: 'fn', f: 'x(12-2x)^2', from: 0, to: 6, trace: [0.6, 4.5] },
          { type: 'dot', x: 0, y: 0, at: 2.5 },
          { type: 'dot', x: 6, y: 0, at: 2.5 },
          { type: 'dot', f: 'x(12-2x)^2', x: { k: [[5.5, 0.3], [8, 4.2], [10.3, 2]] }, color: 'amber', coords: true, drop: true, at: [5.5, 10.5] },
          { type: 'tangent', f: 'x(12-2x)^2', x: 2, len: 1.4, color: 'amber', at: 10.5 },
          { type: 'tex', tex: R`V'(x) = (12-2x)(12-6x)`, pos: [0.7, 0.1], size: 'lg', at: 15.5 },
          { type: 'dot', x: 6, y: 0, color: 'red', label: 'x = 6: V = 0', at: 21.5 },
          { type: 'hline', y: 128, color: 'amber', at: 26 },
          { type: 'label', text: 'V(2) = 128', xy: [2.25, 136], color: 'amber', at: 26 },
        ],
      },
      {
        title: 'The box, worked', kind: 'board', dur: 28, heading: 'Worked example: the open box',
        lines: [
          [1, R`V(x) = x\,(12 - 2x)^2, \qquad 0 \le x \le 6`, 'objective and domain'],
          [5.5, R`V'(x) = (12-2x)^2 - 4x\,(12-2x) = (12-2x)(12-6x)`, 'product and chain rule'],
          [11, R`V'(x) = 0 \;\Rightarrow\; x = 2 \;\text{ or }\; x = 6`, 'critical points'],
          [15.5, R`V(0) = 0, \qquad V(2) = 128, \qquad V(6) = 0`, 'compare with the endpoints'],
        ],
        captions: [
          [0, R`Written out, this is the closed interval method again. The geometry gives the objective and the domain.`],
          [5.5, R`Differentiate, then factor out $(12 - 2x)$.`],
          [11, R`Set it to zero: $x = 2$ or $x = 6$.`],
          [15.5, R`Compare with the endpoints. The cut $x = 2$ wins, with $V = 128$.`],
          [20.5, R`Your turn, with a smaller sheet.`],
        ],
        questions: [{
          at: 27.5, type: 'num', q: R`Squares of side $x$ are cut from the corners of a $6 \times 6$ sheet to make an open box. What is the largest possible volume?`, answer: '16',
          explain: R`$V(x) = x\,(6 - 2x)^2$ on $[0,3]$, and $V'(x) = (6 - 2x)(6 - 6x)$, so $x = 1$. Then $V(1) = 1 \cdot 4^2 = 16$; the endpoints give $0$.`,
        }],
      },
      {
        title: 'A strategy for word problems', kind: 'board', dur: 29, heading: 'Six steps', align: 'left',
        lines: [
          [1, R`1.\;\; \text{Understand, draw, and label}`, 'what is being maximized or minimized?'],
          [4.5, R`2.\;\; \text{Write the objective function}`, 'the quantity to optimize'],
          [8, R`3.\;\; \text{Use the constraint to reach one variable}`, 'fixed perimeter, fixed volume, a curve…'],
          [12, R`4.\;\; \text{Find the domain}`, 'from the physical situation'],
          [15.5, R`5.\;\; \text{Differentiate, find critical points, justify}`, 'closed interval, first or second derivative test'],
          [20, R`6.\;\; \text{Answer the question asked, with units}`, 'a dimension? the best value?'],
        ],
        captions: [
          [0, R`Every applied problem follows the same six steps. First, understand it: draw a picture and label it.`],
          [4.5, R`Write a formula for the quantity you want to make biggest or smallest. That is the objective.`],
          [8, R`It usually has two variables. A constraint ties them together, so use it to eliminate one.`],
          [12, R`Work out which values of the variable make physical sense. That is your domain.`],
          [15.5, R`Differentiate, find the critical points, and justify that you have a max or a min.`],
          [20, R`Finally, re-read the question. Does it want the dimensions, the best value, or the location?`],
          [25, R`Let's run the steps on a fence.`],
        ],
      },
      {
        title: 'Fixed perimeter', kind: '2d', dur: 32, view: [-1, 13, -1, 11], equal: true,
        captions: [
          [0, R`You have $20$ m of fence for a rectangle. Which shape encloses the most area?`],
          [5, R`Objective: $A = xy$. Constraint: $2x + 2y = 20$, so $y = 10 - x$.`],
          [10.5, R`Now $A(x) = x\,(10 - x) = 10x - x^2$, with domain $0 \le x \le 10$.`],
          [16, R`Long and thin wastes fence. Watch the area as the width changes.`],
          [22, R`$A'(x) = 10 - 2x = 0$ gives $x = 5$, and $A''(x) = -2 < 0$ confirms a maximum.`],
          [27, R`The best rectangle is a $5 \times 5$ square, with area $25\ \text{m}^2$.`],
        ],
        items: [
          { type: 'poly', points: mapK(RECTX, RECT), opacity: 0.18 },
          { type: 'label', text: 'x', xy: mapK(RECTX, x => [x / 2 - 0.1, -0.6]), color: 'white', at: 5 },
          { type: 'label', text: 'y = 10 − x', xy: mapK(RECTX, x => [x + 0.3, (10 - x) / 2]), color: 'white', at: 5 },
          { type: 'tex', tex: R`A(x) = x\,(10 - x)`, pos: [0.84, 0.5], size: 'lg', at: 10.5 },
          { type: 'tex', tex: R`x = 3: \;\; A = 21`, pos: [0.84, 0.3], color: 'amber', at: [11, 16] },
          { type: 'tex', tex: R`x = 9: \;\; A = 9`, pos: [0.84, 0.3], color: 'amber', at: [17.2, 18.4] },
          { type: 'tex', tex: R`x = 1.2: \;\; A = 10.56`, pos: [0.84, 0.3], color: 'amber', at: [19.6, 20.8] },
          { type: 'tex', tex: R`x = 5: \;\; A = 25`, pos: [0.84, 0.3], color: 'good', at: 22 },
          { type: 'tex', tex: R`A'(x) = 10 - 2x = 0`, pos: [0.84, 0.66], at: 22.5 },
        ],
        questions: [{
          at: 31.5, type: 'num', q: R`With $40$ m of fence, what is the largest rectangular area you can enclose, in $\text{m}^2$?`, answer: '100',
          explain: R`$y = 20 - x$, so $A(x) = x\,(20 - x)$ and $A'(x) = 20 - 2x = 0$ at $x = 10$. The best shape is a $10 \times 10$ square: area $100$.`,
        }],
      },
      {
        title: 'The cheapest can', kind: '3d', dur: 34, range: 3, axes: false, camera: { yaw: -0.7, pitch: 0.35, zoom: 0.85, spin: 0.15 },
        captions: [
          [0, R`A can must hold a fixed volume. Which shape uses the least metal? Here every can holds $V = 2\pi$.`],
          [5.5, R`Tall and thin, $r = 0.75$: lots of side wall. Surface area about $20.3$.`],
          [11.5, R`Short and wide, $r = 1.7$: now the lids are huge. Surface area about $25.6$.`],
          [17.5, R`In between, $r = 1$ and $h = 2$: surface area $6\pi \approx 18.85$, the least of the three.`],
          [23.5, R`Notice its shape: the height equals the diameter. Calculus will show that is no accident.`],
          [29, R`The objective is $S = 2\pi r^2 + 2\pi r h$, and the constraint is $\pi r^2 h = V$.`],
        ],
        items: [
          ...CAN(0.75, 2 / 0.5625, 'violet', [0.6, 11.3], [0.6, 3.5]),
          ...CAN(1.7, 2 / 2.89, 'blue', [11.5, 17.3], [11.6, 13.5]),
          ...CAN(1, 2, 'u', 17.5, [17.6, 19.5]),
          { type: 'tex', tex: R`r = 0.75, \;\; h \approx 3.56, \;\; S \approx 20.3`, pos: [0.8, 0.14], color: 'violet', at: [5.5, 11.3] },
          { type: 'tex', tex: R`r = 1.7, \;\; h \approx 0.69, \;\; S \approx 25.6`, pos: [0.8, 0.14], color: 'blue', at: [11.5, 17.3] },
          { type: 'tex', tex: R`r = 1, \;\; h = 2, \;\; S = 6\pi \approx 18.85`, pos: [0.8, 0.14], color: 'good', at: [17.5, 28.8] },
          { type: 'tex', tex: R`S = 2\pi r^2 + 2\pi r h, \qquad \pi r^2 h = V`, pos: [0.5, 0.12], size: 'lg', at: 29 },
        ],
      },
      {
        title: 'The can, worked', kind: 'board', dur: 30, heading: 'Worked example: the cheapest can',
        lines: [
          [1, R`h = \dfrac{V}{\pi r^2}`, 'solve the constraint for h'],
          [5, R`S(r) = 2\pi r^2 + \dfrac{2V}{r}, \qquad r > 0`, 'objective in one variable'],
          [10, R`S'(r) = 4\pi r - \dfrac{2V}{r^2} = 0 \;\Rightarrow\; V = 2\pi r^3`, 'critical point'],
          [15.5, R`S''(r) = 4\pi + \dfrac{4V}{r^3} > 0`, 'second derivative test: a minimum'],
          [20, R`h = \dfrac{V}{\pi r^2} = \dfrac{2\pi r^3}{\pi r^2} = 2r`, 'height = diameter'],
        ],
        captions: [
          [0, R`Use the constraint to eliminate $h$.`],
          [5, R`Substitute: $2\pi r h$ becomes $\dfrac{2V}{r}$. The domain is every $r > 0$, an open interval.`],
          [10, R`Differentiate and set the result to zero. The critical point satisfies $V = 2\pi r^3$.`],
          [15.5, R`An open interval has no endpoints to check, so justify with $S''$. It is positive: a minimum.`],
          [20, R`Then $h = 2r$. The cheapest can is exactly as tall as it is wide.`],
          [25, R`That matches the can we found in 3D: $r = 1$ and $h = 2$.`],
        ],
        questions: [{
          at: 29.5, type: 'mc', q: R`A closed cylindrical can of fixed volume uses the least material when:`,
          choices: [R`Its height equals its diameter, $h = 2r$`, R`Its height equals its radius, $h = r$`, R`It is as tall as possible`, R`Its height is half its radius`], answer: 0,
          explain: R`$S'(r) = 0$ gives $V = 2\pi r^3$, and then $h = \dfrac{V}{\pi r^2} = 2r$.`,
        }],
      },
      {
        title: 'The closest point', kind: '2d', dur: 34, view: [-0.6, 6.4, -0.9, 4.6], equal: true,
        keys: [{ at: 11, label: 'Minimize distance squared' }],
        captions: [
          [0, R`Which point on $y = \sqrt{x}$ is closest to $P = (4,\,0)$? Slide a point along the curve and watch the distance.`],
          [6, R`The distance is $D = \sqrt{(x-4)^2 + x}$, drawn in violet. Differentiating that square root is messy.`],
          [11, R`The trick: minimize $D^2$ instead. Square root is increasing, so $D$ and $D^2$ are smallest at the same $x$.`],
          [17, R`Here $D^2 = (x-4)^2 + x = x^2 - 7x + 16$, the dashed curve. Its derivative $2x - 7$ is zero at $x = 3.5$.`],
          [23.5, R`So the closest point is $(3.5,\ \sqrt{3.5})$, at distance $\sqrt{3.75} = \dfrac{\sqrt{15}}{2} \approx 1.94$.`],
          [29, R`Both curves bottom out at the same place. Minimizing $D^2$ is simply easier.`],
        ],
        items: [
          { type: 'fn', f: 'sqrt(x)', from: 0, to: 6.4, trace: [0.6, 2.5], label: { text: 'y = √x', x: 5.6 } },
          { type: 'dot', x: 4, y: 0, color: 'amber', label: 'P', at: 0.6 },
          { type: 'line', from: [4, 0], to: rideKeys(QX, Math.sqrt), color: 'amber', width: 2, at: 0.8 },
          { type: 'dot', f: 'sqrt(x)', x: { k: QX }, color: 'amber', at: 0.8 },
          { type: 'fn', f: `sqrt(${DSQ})`, from: 0, to: 6.4, color: 'violet', trace: [6.2, 9], at: 6 },
          { type: 'dot', f: `sqrt(${DSQ})`, x: { k: QX }, color: 'violet', coords: true, at: 6.5 },
          { type: 'fn', f: DSQ, from: 0, to: 6.4, color: 'amber', dash: [7, 5], trace: [17.2, 19.5], at: 17 },
          { type: 'vline', x: 3.5, color: 'muted', at: 21 },
          { type: 'tex', tex: R`D = \dfrac{\sqrt{15}}{2} \approx 1.94`, pos: [0.22, 0.14], color: 'violet', at: 23.5 },
        ],
        questions: [{
          at: 33.5, type: 'num', q: R`Minimize $D^2$ to find the $x$-coordinate of the point on $y = \sqrt{x}$ closest to $(6,\,0)$.`, answer: '11/2',
          explain: R`$D^2 = (x-6)^2 + x$, so $\dfrac{d}{dx}D^2 = 2(x-6) + 1 = 0$ gives $x = \dfrac{11}{2}$.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 24, heading: 'What to remember',
        lines: [
          [0.8, R`[a,b]: \;\; \text{compare critical points and endpoints}`, 'the Extreme Value Theorem guarantees both extremes'],
          [4.5, R`\text{objective} + \text{constraint} \;\Rightarrow\; \text{one variable}`, 'then find its domain'],
          [9, R`\text{open interval: one local extremum is the absolute one}`, 'justify with the first or second derivative test'],
          [13.5, R`\min D \iff \min D^2`, 'drop the square root'],
        ],
        captions: [
          [0, R`On a closed interval, the extremes sit at critical points or endpoints: list them and compare.`],
          [4.5, R`In word problems, write the objective, use the constraint to cut it to one variable, and find the domain.`],
          [9, R`On an open interval, a single critical point that is a local max or min is the absolute one.`],
          [13.5, R`To find a closest point, minimize the squared distance.`],
          [16.5, R`And always answer the question that was asked, with units.`],
          [20, R`Next, calculus turns around: from rates of change back to accumulated totals.`],
        ],
      },
    ],
  });
})();
