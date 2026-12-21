/* Lesson films: Calculus II lessons 1–3 (techniques, applications, improper). Format: docs/FILM_SPEC.md.
   All TeX is written with R`...` (String.raw), so single backslashes throughout. */
import { CJ, R } from '../core.js';

(function () {
  const TAU = 2 * Math.PI;
  const smoothstep = s => s * s * (3 - 2 * s);
  /* Dense linear keyframes for motion that must stay on a curve (a moving triangle, a sliding strip):
     keys = [[t, value], ...] eased per segment; map(value) gives the drawn point / array. */
  function path(keys, map, step = 0.2) {
    const k = [];
    for (let i = 1; i < keys.length; i++) {
      const [ta, va] = keys[i - 1], [tb, vb] = keys[i], n = Math.max(2, Math.ceil((tb - ta) / step));
      for (let j = i === 1 ? 0 : 1; j <= n; j++) { const s = j / n; k.push([ta + (tb - ta) * s, map(va + (vb - va) * smoothstep(s))]); }
    }
    return { k, ease: 'linear' };
  }
  const r3 = v => Math.round(v * 1000) / 1000;

  /* ---------- Film 1 helpers: trig-substitution triangle (angle θ at the top corner, opposite the base x = sin θ) ---------- */
  const thetaKeys = [[6, 0.25], [9.5, 1.1], [11, 0.6435]];
  const triTop = path(thetaKeys, th => [r3(Math.sin(th)), r3(Math.cos(th))]);
  const triFoot = path(thetaKeys, th => [r3(Math.sin(th)), 0]);

  /* ---------- Film 2 helpers ---------- */
  // region between x = y^2 (left) and x = y + 2 (right), for -1 <= y <= 2
  const sideRegion = (() => {
    const L = [], Rt = [];
    for (let i = 0; i <= 40; i++) { const y = -1 + 3 * i / 40; L.push([r3(y * y), r3(y)]); Rt.push([r3(y + 2), r3(y)]); }
    return L.concat(Rt.reverse());
  })();
  const sideStrip = y0 => { const h = 0.14, y1 = y0 + h; return [[r3(y0 * y0), r3(y0)], [r3(y0 + 2), r3(y0)], [r3(y1 + 2), r3(y1)], [r3(y1 * y1), r3(y1)]]; };
  const sideStripPts = path([[10, -0.92], [15, 1.7], [19.5, 0.35]], sideStrip);
  // disks for y = sqrt(x) on [0, 4], revolved about the x-axis
  function disk(x0, w, r, at) {
    const R = r3(r), a = r3(x0), b = r3(x0 + w);
    return [
      { type: 'psurface', x: `${a}+${r3(w)}*u`, y: `${R}*cos(v)`, z: `${R}*sin(v)`, u: [0, 1], v: [0, TAU], n: 18, color: 'amber', opacity: 0.85, at },
      { type: 'psurface', x: `${a}`, y: `${R}*u*cos(v)`, z: `${R}*u*sin(v)`, u: [0, 1], v: [0, TAU], n: 18, color: 'amber', opacity: 0.85, at },
      { type: 'psurface', x: `${b}`, y: `${R}*u*cos(v)`, z: `${R}*u*sin(v)`, u: [0, 1], v: [0, TAU], n: 18, color: 'amber', opacity: 0.85, at },
    ];
  }
  const disks = [0, 1, 2, 3].flatMap(i => disk(i + 0.05, 0.9, Math.sqrt(i + 0.5), 10.5 + i));
  // a cylindrical shell of radius r and height h about the vertical axis, wrapping around as it appears
  const shell = (r, h, color, at, grow) => ({ type: 'psurface', x: `${r}*cos(v)`, y: `${r}*sin(v)`, z: `${h}*u`, u: [0, 1], v: [0, TAU], n: 24, color, opacity: 0.8, at, grow });
  // chords of y = (2/3) x^(3/2) on [0, 3]
  const arcF = x => (2 / 3) * Math.pow(x, 1.5);
  const chords = (n, at, color) => Array.from({ length: n }, (_, i) => {
    const x0 = 3 * i / n, x1 = 3 * (i + 1) / n;
    return { type: 'line', from: [r3(x0), r3(arcF(x0))], to: [r3(x1), r3(arcF(x1))], color, width: 2.4, at, trace: [at[0] + 0.15 * i, at[0] + 0.15 * i + 0.6] };
  });
  // custom axes for solids of revolution, labelled to match the lesson (the vertical axis is the lesson's y)
  const revAxes = (x0, x1, h, labels = ['x', 'y']) => [
    { type: 'seg3d', from: [x0, 0, 0], to: [x1, 0, 0], color: 'muted', width: 1.4, label: labels[0] },
    { type: 'seg3d', from: [0, 0, -h], to: [0, 0, h], color: 'muted', width: 1.4, label: labels[1] },
  ];

  /* =================================================================== */
  /* 1. Integration Techniques                                            */
  /* =================================================================== */
  CJ.addFilm('techniques', {
    title: 'Integration techniques, in motion',
    scenes: [
      {
        title: 'A toolbox', kind: 'title', dur: 9,
        kicker: 'Calculus II · Lesson 1 · Film', heading: 'Integration Techniques', sub: 'A toolbox for undoing derivatives.',
        captions: [
          [0.4, R`Differentiation is a machine: any formula goes in, and a derivative comes out.`],
          [4.4, R`Integration has no single crank. It has a toolbox, and each tool is a derivative rule run backwards.`],
        ],
      },
      {
        title: 'The product rule, reversed', kind: 'board', dur: 24, heading: 'Integration by parts',
        keys: [{ at: 10, label: 'Integration by parts' }],
        lines: [
          [1, R`(uv)' = u'v + uv'`, 'product rule'],
          [5, R`uv = \int v\,du + \int u\,dv`, 'integrate both sides'],
          [10, R`\int u\,dv = uv - \int v\,du`, 'rearrange'],
          [15.5, R`u \;\text{gets simpler}, \qquad dv \;\text{stays easy}`, 'when the trade pays off'],
        ],
        captions: [
          [0, R`Start from the product rule: $(uv)' = u'v + uv'$.`],
          [5, R`Integrate both sides. Integrating a derivative just gives back $uv$, and $u'\,dx$ is $du$.`],
          [10, R`Rearrange, and you get integration by parts: $\int u\,dv = uv - \int v\,du$.`],
          [15.5, R`It trades one integral for another. The trade pays off when $u$ gets simpler as you differentiate it and $dv$ is easy to integrate.`],
          [20.5, R`Here is that trade as a picture.`],
        ],
      },
      {
        title: 'Parts as area', kind: '2d', dur: 30, view: [-0.4, 2.4, -0.5, 4.2],
        captions: [
          [0, R`Plot $v$ against $u$. Here the curve is $v = u^2$, traced from the origin.`],
          [4.5, R`The amber area, between the curve and the $u$-axis, is $\int v\,du$.`],
          [9, R`The violet area, between the curve and the $v$-axis, is $\int u\,dv$.`],
          [13.5, R`Together they fill a rectangle of width $u$ and height $v$, so the two areas add to $uv$.`],
          [18.5, R`Slide the endpoint. Whatever one region gains or loses, the other makes up, so the total is always $uv$.`],
          [24, R`Know one area and you know the other. That is all integration by parts says.`],
        ],
        items: [
          { type: 'fn', f: 'x^2', from: 0, to: 1.95, trace: [0.6, 3.5], label: { text: 'v = u²', x: 1.9 } },
          { type: 'label', text: 'u', xy: [2.28, -0.3], color: 'muted' },
          { type: 'label', text: 'v', xy: [-0.3, 4.0], color: 'muted' },
          { type: 'area', f: 'x^2', a: 0, b: { k: [[4.5, 1.5], [18.5, 1.5], [21, 1.8], [23.5, 1.2], [26, 1.6]] }, color: 'amber', opacity: 0.32, at: 4.5 },
          { type: 'area', f: 'k^2', g: 'x^2', params: { k: { k: [[4.5, 1.5], [18.5, 1.5], [21, 1.8], [23.5, 1.2], [26, 1.6]] } }, a: 0, b: { k: [[4.5, 1.5], [18.5, 1.5], [21, 1.8], [23.5, 1.2], [26, 1.6]] }, color: 'violet', opacity: 0.32, at: 9 },
          { type: 'dot', f: 'x^2', x: { k: [[4.5, 1.5], [18.5, 1.5], [21, 1.8], [23.5, 1.2], [26, 1.6]] }, color: 'white', at: 4.5 },
          { type: 'tex', tex: R`\int v\,du`, xy: [0.95, 0.35], size: 'md', color: 'amber', at: 4.5 },
          { type: 'tex', tex: R`\int u\,dv`, xy: [0.42, 1.25], size: 'md', color: 'violet', at: 9 },
          { type: 'tex', tex: R`\int u\,dv + \int v\,du = uv`, pos: [0.6, 0.11], size: 'lg', at: 13.5 },
        ],
      },
      {
        title: 'Choosing u: LIATE', kind: 'board', dur: 28, heading: 'Choosing u: LIATE',
        lines: [
          [1, R`\text{L} \quad \text{I} \quad \text{A} \quad \text{T} \quad \text{E}`, 'logs · inverse trig · algebraic · trig · exponential'],
          [9.5, R`\int x\,e^x\,dx: \qquad u = x, \quad dv = e^x\,dx`, 'algebraic comes before exponential'],
          [13.5, R`du = dx, \qquad v = e^x`, 'differentiate u, integrate dv'],
          [17, R`\int x\,e^x\,dx = x\,e^x - \int e^x\,dx`, 'apply the formula'],
          [21, R`= (x - 1)\,e^x + C`, ''],
        ],
        captions: [
          [0, R`Which factor should be $u$? Take the first type on the list LIATE.`],
          [4, R`Logs, inverse trig, algebraic, trig, exponential. Early types simplify when differentiated; late types are easy to integrate.`],
          [9.5, R`For $\int x\,e^x\,dx$, algebraic comes before exponential, so $u = x$ and $dv = e^x\,dx$.`],
          [13.5, R`Then $du = dx$ and $v = e^x$. Plug them into the formula.`],
          [17, R`The new integral, $\int e^x\,dx$, is easy: the $x$ has vanished.`],
          [21, R`The answer is $(x - 1)\,e^x + C$.`],
          [24, R`Before moving on, try choosing $u$ yourself.`],
        ],
        questions: [{
          at: 27.5, type: 'mc', q: R`For $\displaystyle\int x\ln x\,dx$, which choice of $u$ does LIATE suggest?`,
          choices: [R`$u = \ln x$`, R`$u = x$`, R`$u = x\ln x$`, R`$u = 1$`], answer: 0,
          explain: R`Logarithms come first in LIATE. With $u = \ln x$ you get $du = \dfrac{dx}{x}$, and $dv = x\,dx$ integrates to $v = \dfrac{x^2}{2}$.`,
        }],
      },
      {
        title: 'Check by differentiating', kind: '2d', dur: 24, view: [-4, 2, -1.5, 4],
        captions: [
          [0, R`Always check an antiderivative. Here is $F(x) = (x - 1)\,e^x$.`],
          [4.5, R`And here, in amber, is the integrand $x\,e^x$.`],
          [9, R`Slide a tangent line along $F$ and read its slope.`],
          [13, R`At every $x$ the slope of $F$ equals the height of $x\,e^x$. At $x = 0$ both are $0$.`],
          [18.5, R`Since $F'(x) = x\,e^x$ everywhere, the answer is right. Parts problems are always easy to verify this way.`],
        ],
        items: [
          { type: 'fn', f: '(x-1)*e^x', trace: [0.6, 4], label: { text: 'F(x)', x: 1.6 } },
          { type: 'fn', f: 'x*e^x', color: 'amber', trace: [4.5, 8], label: { text: 'x eˣ', x: 0.9 } },
          { type: 'tangent', f: '(x-1)*e^x', x: { k: [[9, -3], [18, 1]] }, len: 0.8, color: 'violet', at: 9 },
          { type: 'dot', f: 'x*e^x', x: { k: [[9, -3], [18, 1]] }, color: 'amber', coords: true, drop: true, at: 9 },
          { type: 'tex', tex: R`\dfrac{d}{dx}\Big[(x - 1)\,e^x\Big] = x\,e^x`, pos: [0.42, 0.17], size: 'lg', at: 18.5 },
        ],
      },
      {
        title: 'The tabular method', kind: 'board', dur: 30, heading: 'Tabular integration',
        lines: [
          [1, R`\int x^2 e^x\,dx`, 'u must be differentiated twice'],
          [5, R`u: \quad x^2 \;\to\; 2x \;\to\; 2 \;\to\; 0`, 'differentiate down'],
          [9, R`dv: \quad e^x \;\to\; e^x \;\to\; e^x`, 'integrate down'],
          [13, R`+\,x^2 e^x \;-\; 2x\,e^x \;+\; 2e^x`, 'multiply diagonals, alternate signs'],
          [17.5, R`= e^x\,(x^2 - 2x + 2) + C`, ''],
        ],
        captions: [
          [0, R`When $u$ is a polynomial that needs several rounds of parts, use the tabular method. Take $\int x^2 e^x\,dx$.`],
          [5, R`Differentiate $u = x^2$ down one column until it reaches $0$.`],
          [9, R`Integrate $dv = e^x\,dx$ down the other column. It stays $e^x$.`],
          [13, R`Multiply along the diagonals, with signs $+$, $-$, $+$.`],
          [17.5, R`Factor out $e^x$: the answer is $e^x\,(x^2 - 2x + 2) + C$.`],
          [21.5, R`For $\int e^x\cos x\,dx$, parts twice brings back the original integral. Move it to one side and solve for it.`],
          [26, R`Now use the result on a definite integral.`],
        ],
        questions: [{
          at: 29.5, type: 'num', q: R`Use the result above: evaluate $\displaystyle\int_0^1 x^2 e^x\,dx$.`, answer: 'e-2',
          explain: R`$\Big[e^x(x^2 - 2x + 2)\Big]_0^1 = e(1) - 1(2) = e - 2 \approx 0.718$.`,
        }],
      },
      {
        title: 'Powers of sine', kind: '2d', dur: 30, view: [-0.3, 3.6, -0.5, 1.9], piX: true,
        captions: [
          [0, R`Powers of sine and cosine are tamed by identities. Here is $\sin^2 x$ from $0$ to $\pi$.`],
          [6, R`The half-angle identity rewrites it as $\dfrac{1 - \cos 2x}{2}$. The dashed curve lands exactly on top.`],
          [12, R`That form is a cosine wave of half the height, rocking around the line $y = \dfrac12$.`],
          [17, R`So its area from $0$ to $\pi$ is the area under the line $y = \dfrac12$, which is $\dfrac{\pi}{2}$. The cosine part cancels itself.`],
          [23, R`The rule: when both powers are even, lower them with half-angle identities.`],
          [26.5, R`What about cosine squared?`],
        ],
        items: [
          { type: 'fn', f: 'sin(x)^2', from: 0, to: Math.PI, trace: [0.6, 4] },
          { type: 'fn', f: '(1-cos(2x))/2', from: 0, to: Math.PI, color: 'amber', dash: [6, 6], trace: [6, 9] },
          { type: 'hline', y: 0.5, color: 'muted', at: 12 },
          { type: 'area', f: 'sin(x)^2', a: 0, b: Math.PI, sweep: [17, 21], at: 17 },
          { type: 'tex', tex: R`\sin^2 x = \dfrac{1 - \cos 2x}{2}`, pos: [0.5, 0.12], size: 'lg', at: 6 },
          { type: 'tex', tex: R`\int_0^{\pi}\sin^2 x\,dx = \dfrac{\pi}{2}`, pos: [0.8, 0.42], size: 'md', at: 21 },
        ],
        questions: [{
          at: 29.5, type: 'num', q: R`Evaluate $\displaystyle\int_0^{\pi}\cos^2 x\,dx$.`, answer: 'pi/2',
          explain: R`$\cos^2 x = \dfrac{1 + \cos 2x}{2}$. The cosine part integrates to $0$ over $[0, \pi]$, leaving $\dfrac{\pi}{2}$.`,
        }],
      },
      {
        title: 'An odd power', kind: 'board', dur: 26, heading: 'An odd power: peel one off',
        lines: [
          [1, R`\int \sin^3 x\,dx`, ''],
          [5, R`= \int (1 - \cos^2 x)\,\sin x\,dx`, 'sin² x = 1 − cos² x'],
          [10, R`u = \cos x, \qquad du = -\sin x\,dx`, 'the peeled factor becomes du'],
          [14, R`= \int (1 - u^2)(-du) = -u + \dfrac{u^3}{3} + C`, ''],
          [18.5, R`= -\cos x + \dfrac{\cos^3 x}{3} + C`, 'back-substitute'],
        ],
        captions: [
          [0, R`If either power is odd, peel off one factor. Take $\int \sin^3 x\,dx$.`],
          [5, R`Write $\sin^3 x$ as $\sin^2 x \cdot \sin x$, and convert $\sin^2 x$ into $1 - \cos^2 x$.`],
          [10, R`Now let $u = \cos x$. The peeled-off $\sin x\,dx$ is exactly $-du$.`],
          [14, R`What is left is a polynomial in $u$, which integrates on sight.`],
          [18.5, R`Back-substitute: $-\cos x + \dfrac{\cos^3 x}{3} + C$.`],
          [22, R`Powers of $\tan$ and $\sec$ work the same way, using $\sec^2 x = 1 + \tan^2 x$.`],
        ],
      },
      {
        title: 'Trig substitution', kind: '2d', dur: 32, view: [-1.5, 1.5, -0.5, 1.6], equal: true,
        keys: [{ at: 11, label: 'Why trig substitution works' }],
        captions: [
          [0, R`Roots like $\sqrt{1 - x^2}$ are the Pythagorean theorem in disguise. This graph is the upper half of the unit circle.`],
          [5.5, R`Put a right triangle inside: hypotenuse $1$, and an angle $\theta$ at its top corner, opposite the base.`],
          [11, R`If the base is $x = \sin\theta$, the height is $\sqrt{1 - \sin^2\theta} = \cos\theta$. The root collapses.`],
          [17, R`So substitute $x = \sin\theta$, $dx = \cos\theta\,d\theta$. As $x$ runs from $-1$ to $1$, $\theta$ runs from $-\dfrac{\pi}{2}$ to $\dfrac{\pi}{2}$.`],
          [23, R`The integral becomes $\int \cos^2\theta\,d\theta$, which the half-angle identity finishes off.`],
          [27.5, R`The answer is $\dfrac{\pi}{2}$: exactly the area of a half disk of radius $1$.`],
        ],
        items: [
          { type: 'fn', f: 'sqrt(1-x^2)', from: -1, to: 1, trace: [0.6, 4] },
          { type: 'area', f: 'sqrt(1-x^2)', a: -1, b: 1, sweep: [23, 27], at: 23, opacity: 0.25 },
          { type: 'line', from: [0, 0], to: triTop, color: 'amber', width: 2.4, at: [5.5, 22.5] },
          { type: 'line', from: [0, 0], to: triFoot, color: 'white', width: 2.2, at: [5.5, 22.5] },
          { type: 'line', from: triFoot, to: triTop, color: 'violet', width: 2.4, at: [5.5, 22.5] },
          { type: 'label', text: '1', xy: [0.18, 0.47], color: 'amber', at: [11, 22.5] },
          { type: 'label', text: 'x = sin θ', xy: [0.05, -0.17], color: 'white', at: [11, 22.5] },
          { type: 'label', text: 'cos θ', xy: [0.66, 0.38], color: 'violet', at: [11, 22.5] },
          { type: 'tex', tex: R`x = \sin\theta \;\Rightarrow\; \sqrt{1 - x^2} = \cos\theta`, pos: [0.5, 0.1], size: 'md', at: [11, 22.5] },
          { type: 'tex', tex: R`\int_{-1}^{1}\sqrt{1 - x^2}\,dx = \dfrac{\pi}{2}`, pos: [0.5, 0.1], size: 'lg', at: 27.5 },
        ],
      },
      {
        title: 'Three roots, three substitutions', kind: 'board', dur: 28, heading: 'Trigonometric substitution', align: 'left',
        lines: [
          [1, R`\sqrt{a^2 - x^2}: \qquad x = a\sin\theta`, 'a² − a² sin²θ = a² cos²θ'],
          [6, R`\sqrt{a^2 + x^2}: \qquad x = a\tan\theta`, 'a² + a² tan²θ = a² sec²θ'],
          [11, R`\sqrt{x^2 - a^2}: \qquad x = a\sec\theta`, 'a² sec²θ − a² = a² tan²θ'],
          [16, R`\int_{-\pi/2}^{\pi/2}\cos^2\theta\,d\theta = \left[\dfrac{\theta}{2} + \dfrac{\sin 2\theta}{4}\right]_{-\pi/2}^{\pi/2} = \dfrac{\pi}{2}`, 'the half disk, finished'],
        ],
        captions: [
          [0, R`There are three shapes of root, each with its own substitution. A constant minus $x^2$ calls for sine.`],
          [6, R`A constant plus $x^2$ calls for tangent, because $1 + \tan^2\theta = \sec^2\theta$.`],
          [11, R`And $x^2$ minus a constant calls for secant, since $\sec^2\theta - 1 = \tan^2\theta$.`],
          [16, R`Back to the half disk: the half-angle identity gives $\dfrac{\theta}{2} + \dfrac{\sin 2\theta}{4}$, which is $\dfrac{\pi}{2}$ between the limits.`],
          [22, R`For an indefinite integral, a reference triangle translates $\theta$ back into $x$ at the end.`],
        ],
        questions: [{
          at: 27.5, type: 'mc', q: R`Which substitution suits $\displaystyle\int \dfrac{dx}{\sqrt{4 + x^2}}$?`,
          choices: [R`$x = 2\tan\theta$`, R`$x = 2\sin\theta$`, R`$x = 2\sec\theta$`, R`$u = 4 + x^2$`], answer: 0,
          explain: R`A constant plus $x^2$ means tangent: with $x = 2\tan\theta$, $\sqrt{4 + 4\tan^2\theta} = 2\sec\theta$. The $u$-substitution fails because there is no factor of $x$ to make $du$.`,
        }],
      },
      {
        title: 'Partial fractions', kind: '2d', dur: 31, view: [-6, 5, -9, 9],
        keys: [{ at: 11, label: 'Splitting into partial fractions' }],
        captions: [
          [0, R`Adding fractions is easy; partial fractions runs it backwards. Here is $\dfrac{5x - 1}{(x - 1)(x + 1)}$.`],
          [6, R`Two linear factors below mean two vertical asymptotes, at $x = 1$ and $x = -1$.`],
          [11, R`It splits into $\dfrac{2}{x - 1}$, in amber, which owns the blowup at $x = 1$,`],
          [16, R`and $\dfrac{3}{x + 1}$, in violet, which owns the one at $x = -1$.`],
          [21, R`Add the two simple curves point by point and you get the original back. Each piece integrates to a logarithm.`],
          [26, R`One rule first: the top must have lower degree than the bottom. If not, long-divide before splitting.`],
        ],
        items: [
          { type: 'fn', f: '(5x-1)/((x-1)(x+1))', trace: [0.6, 5] },
          { type: 'vline', x: 1, color: 'muted', at: 6 },
          { type: 'vline', x: -1, color: 'muted', at: 6 },
          { type: 'fn', f: '2/(x-1)', color: 'amber', dash: [6, 6], trace: [11, 14] },
          { type: 'fn', f: '3/(x+1)', color: 'violet', dash: [6, 6], trace: [16, 19] },
          { type: 'dot', f: '(5x-1)/((x-1)(x+1))', x: { k: [[21, 2], [26, 4.2]] }, coords: true, at: 21 },
          { type: 'tex', tex: R`\dfrac{5x - 1}{(x - 1)(x + 1)} = \dfrac{2}{x - 1} + \dfrac{3}{x + 1}`, pos: [0.03, 0.3], anchor: 'left', size: 'md', at: 11 },
        ],
      },
      {
        title: 'The cover-up method', kind: 'board', dur: 31, heading: 'Partial fractions, worked',
        lines: [
          [1, R`\dfrac{5x - 1}{(x - 1)(x + 1)} = \dfrac{A}{x - 1} + \dfrac{B}{x + 1}`, 'one term per linear factor'],
          [5.5, R`5x - 1 = A(x + 1) + B(x - 1)`, 'clear denominators'],
          [10, R`x = 1: \; 4 = 2A, \; A = 2 \qquad x = -1: \; -6 = -2B, \; B = 3`, 'cover up one factor at a time'],
          [15, R`\int\left(\dfrac{2}{x - 1} + \dfrac{3}{x + 1}\right)dx = 2\ln|x - 1| + 3\ln|x + 1| + C`, ''],
          [20, R`\int \dfrac{dx}{x^2 + a^2} = \dfrac{1}{a}\arctan\dfrac{x}{a} + C`, 'for an irreducible quadratic'],
        ],
        captions: [
          [0, R`Now the algebra. Give each linear factor its own unknown numerator.`],
          [5.5, R`Multiply through by the denominator to clear the fractions.`],
          [10, R`Choose $x$ to kill one term at a time. At $x = 1$, $A = 2$. At $x = -1$, $B = 3$.`],
          [15, R`Each piece integrates to a log: $2\ln|x - 1| + 3\ln|x + 1| + C$.`],
          [20, R`An irreducible quadratic gets a numerator $Bx + C$, and its building block is an arctangent.`],
          [25, R`A repeated factor $(x - a)^k$ needs one term for every power, from $1$ up to $k$.`],
        ],
        questions: [{
          at: 30.5, type: 'num', q: R`Write $\dfrac{1}{x^2 - 1} = \dfrac{A}{x - 1} + \dfrac{B}{x + 1}$. What is $A$?`, answer: '1/2',
          explain: R`Clear denominators: $1 = A(x + 1) + B(x - 1)$. At $x = 1$, $1 = 2A$, so $A = \dfrac12$ (and $B = -\dfrac12$).`,
        }],
      },
      {
        title: 'Choosing a strategy', kind: 'board', dur: 30, heading: 'A decision checklist', align: 'left',
        lines: [
          [1, R`1.\;\; \text{Simplify first}`, 'expand, cancel, use an identity'],
          [4.5, R`2.\;\; \text{A function and its derivative?} \;\to\; u\text{-substitution}`, ''],
          [8.5, R`3.\;\; \text{A product of different types?} \;\to\; \text{parts}`, 'x ln x, x eˣ'],
          [12.5, R`4.\;\; \text{Trig powers} \to \text{identities} \qquad 5.\;\; \text{Root of a quadratic} \to \text{trig sub}`, ''],
          [17, R`6.\;\; \text{A ratio of polynomials?} \;\to\; \text{partial fractions}`, ''],
          [21.5, R`\int e^{-x^2}\,dx: \;\; \text{no elementary formula}`, 'numerical methods or series'],
        ],
        captions: [
          [0, R`With a full toolbox, the skill is choosing. Step one: simplify.`],
          [4.5, R`Do you see a function next to a multiple of its derivative? Substitute.`],
          [8.5, R`A product of two different types, like $x\ln x$? Try parts.`],
          [12.5, R`Powers of trig functions call for identities; a root of a quadratic calls for trig substitution.`],
          [17, R`A ratio of polynomials calls for partial fractions. Many integrals need two tools in a row.`],
          [21.5, R`And some, like $\int e^{-x^2}\,dx$, have no elementary formula at all. Those need numerical methods or series.`],
          [26.5, R`Pick the first tool for this one.`],
        ],
        questions: [{
          at: 29.5, type: 'mc', q: R`Which tool should you reach for first on $\displaystyle\int \dfrac{x}{x^2 + 1}\,dx$?`,
          choices: [R`$u$-substitution with $u = x^2 + 1$`, 'Integration by parts', R`Trig substitution $x = \tan\theta$`, 'Partial fractions'], answer: 0,
          explain: R`The numerator is half the derivative of the denominator, so $u = x^2 + 1$ gives $\dfrac12\int\dfrac{du}{u} = \dfrac12\ln(x^2 + 1) + C$.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 20, heading: 'What to remember',
        lines: [
          [0.8, R`\int u\,dv = uv - \int v\,du`, 'parts: LIATE picks u'],
          [4.5, R`\sin^2 x = \dfrac{1 - \cos 2x}{2}`, 'even powers: half-angle · odd powers: peel one off'],
          [8.5, R`\sqrt{a^2 - x^2} \;\to\; x = a\sin\theta`, 'roots: trig substitution'],
          [12.5, R`\dfrac{5x - 1}{(x - 1)(x + 1)} = \dfrac{2}{x - 1} + \dfrac{3}{x + 1}`, 'rational functions: partial fractions'],
        ],
        captions: [
          [0, R`Parts trades one integral for an easier one; LIATE tells you which factor to differentiate.`],
          [4.5, R`Trig powers yield to identities: peel off an odd power, halve an even one.`],
          [8.5, R`Roots of quadratics collapse under trig substitution.`],
          [12.5, R`Rational functions split into pieces that integrate to logs and arctangents.`],
          [16, R`Next, these tools go to work measuring areas, volumes and lengths.`],
        ],
      },
    ],
  });

  /* =================================================================== */
  /* 2. Area & Volumes of Revolution                                      */
  /* =================================================================== */
  const stripK = [[10.5, 0.15], [16, 0.8], [19.5, 0.45]];
  CJ.addFilm('applications', {
    title: 'Areas and volumes, in motion',
    scenes: [
      {
        title: 'Slice it thin', kind: 'title', dur: 9,
        kicker: 'Calculus II · Lesson 2 · Film', heading: 'Area & Volumes of Revolution', sub: 'Slice it thin, add it up.',
        captions: [
          [0.4, R`One idea runs through all of applied integration: slice, approximate, add, take the limit.`],
          [4.6, R`Cut a shape into thin pieces, find a formula for one piece, and let the integral add them up.`],
        ],
      },
      {
        title: 'Area between curves', kind: '2d', dur: 30, view: [-0.25, 1.5, -0.15, 1.45],
        keys: [{ at: 24, label: 'Area between curves' }],
        captions: [
          [0, R`Here are two curves: the line $y = x$ and, in violet, the parabola $y = x^2$.`],
          [5.5, R`They cross where $x = x^2$, at $x = 0$ and $x = 1$. Those crossings are the limits of integration.`],
          [10.5, R`Take a thin vertical strip. Its height is top minus bottom, $x - x^2$, and its width is $dx$.`],
          [15.5, R`Slide it across. Between the crossings $y = x$ stays on top, so every strip has positive height.`],
          [20, R`Add infinitely many strips, and the integral sweeps out the whole region.`],
          [24, R`Area between curves: integrate top minus bottom, between the crossings.`],
        ],
        items: [
          { type: 'fn', f: 'x', from: -0.2, to: 1.4, trace: [0.6, 3], label: { text: 'y = x', x: 1.33 } },
          { type: 'fn', f: 'x^2', from: -0.2, to: 1.2, color: 'violet', trace: [3, 5.5], label: { text: 'y = x²', x: 1.15 } },
          { type: 'dot', x: 0, y: 0, color: 'white', at: 5.5 },
          { type: 'dot', x: 1, y: 1, color: 'white', at: 5.5 },
          { type: 'area', f: 'x', g: 'x^2', a: { k: stripK }, b: { k: stripK.map(([t, v]) => [t, v + 0.06]) }, color: 'amber', opacity: 0.6, edges: false, at: [10.5, 20] },
          { type: 'area', f: 'x', g: 'x^2', a: 0, b: 1, sweep: [20, 23.5], at: 20, opacity: 0.25 },
          { type: 'tex', tex: R`\text{height} = x - x^2`, pos: [0.78, 0.6], size: 'md', color: 'amber', at: [10.5, 20] },
          { type: 'tex', tex: R`A = \int_a^b \big[f(x) - g(x)\big]\,dx`, pos: [0.34, 0.2], size: 'lg', at: 24 },
        ],
      },
      {
        title: 'Line and parabola, worked', kind: 'board', dur: 25, heading: 'Area between curves, worked',
        lines: [
          [1, R`x = x^2 \;\Rightarrow\; x = 0 \;\text{ or }\; x = 1`, 'the limits'],
          [5, R`x = \dfrac12: \qquad \dfrac12 > \dfrac14`, 'y = x is on top'],
          [9.5, R`A = \int_0^1 (x - x^2)\,dx`, 'top minus bottom'],
          [13.5, R`= \left[\dfrac{x^2}{2} - \dfrac{x^3}{3}\right]_0^1 = \dfrac12 - \dfrac13 = \dfrac16`, ''],
        ],
        captions: [
          [0, R`Worked out: first solve $x = x^2$ for the crossings, $x = 0$ and $x = 1$.`],
          [5, R`Test a point in between to see which curve is on top. At $x = \dfrac12$ the line wins.`],
          [9.5, R`So the integrand is $x - x^2$.`],
          [13.5, R`Antidifferentiate and evaluate: the area is $\dfrac16$.`],
          [17.5, R`If an area ever comes out negative, you subtracted in the wrong order.`],
          [21, R`Now one for you.`],
        ],
        questions: [{
          at: 24.5, type: 'num', q: R`Find the area between $y = 2x$ and $y = x^2$.`, answer: '4/3',
          explain: R`They cross at $x = 0$ and $x = 2$, with $2x$ on top: $\displaystyle\int_0^2 (2x - x^2)\,dx = 4 - \dfrac83 = \dfrac43$.`,
        }],
      },
      {
        title: 'Sideways slices', kind: '2d', dur: 30, view: [-0.6, 4.6, -1.6, 2.6], equal: true,
        captions: [
          [0, R`Some regions are easier to slice sideways. Here is the parabola $x = y^2$ and the line $x = y + 2$.`],
          [5.5, R`They meet where $y^2 = y + 2$, at $y = -1$ and $y = 2$.`],
          [10, R`Slice horizontally. Each strip runs from the parabola on the left to the line on the right.`],
          [15, R`Its length is $x_{\text{right}} - x_{\text{left}} = (y + 2) - y^2$, and its thickness is $dy$.`],
          [20, R`One integral covers it: $\int_{-1}^{2}(y + 2 - y^2)\,dy = \dfrac92$. Vertical slices would have needed two.`],
          [25.5, R`Choosing the slicing direction well can turn two integrals into one.`],
        ],
        items: [
          { type: 'param', x: 't^2', y: 't', t: [-1.5, 2.05], trace: [0.6, 3.5] },
          { type: 'line', from: [0.4, -1.6], to: [4.6, 2.6], color: 'violet', width: 2.4, trace: [2.5, 5] },
          { type: 'label', text: 'x = y²', xy: [2.45, -1.45] },
          { type: 'label', text: 'x = y + 2', xy: [3.3, 0.8], color: 'violet' },
          { type: 'dot', x: 1, y: -1, color: 'white', at: 5.5 },
          { type: 'dot', x: 4, y: 2, color: 'white', at: 5.5 },
          { type: 'poly', points: sideStripPts, color: 'amber', opacity: 0.6, at: [10, 20] },
          { type: 'poly', points: sideRegion, opacity: 0.22, at: 20 },
          { type: 'tex', tex: R`A = \int_c^d \big[x_{\text{right}} - x_{\text{left}}\big]\,dy`, pos: [0.38, 0.15], size: 'lg', at: 15 },
        ],
      },
      {
        title: 'Disks', kind: '3d', dur: 34, range: 4, axes: false, camera: { yaw: -0.55, pitch: 0.32, zoom: 1.15, spin: 0.06 },
        keys: [{ at: 19.5, label: 'The disk formula' }],
        captions: [
          [0, R`Now spin a region. Here is $y = \sqrt{x}$, from $x = 0$ to $x = 4$.`],
          [5, R`Revolve the region under it around the $x$-axis, and it sweeps out a solid.`],
          [10, R`Slice the solid perpendicular to the axis. Each slice is a thin disk.`],
          [14.5, R`A disk at position $x$ has radius $R = \sqrt{x}$ and thickness $dx$, so its volume is $\pi R^2\,dx$.`],
          [19.5, R`Add up the disks and take the limit: $V = \pi\int_a^b R(x)^2\,dx$.`],
          [25, R`Here $R^2 = x$, so $V = \pi\int_0^4 x\,dx = 8\pi$. Squaring the radius tamed the root.`],
          [30, R`The thinner the disks, the more closely they hug the true solid.`],
        ],
        items: [
          ...revAxes(-0.5, 4.6, 2.4),
          { type: 'curve3d', x: 't', y: '0', z: 'sqrt(t)', t: [0, 4], trace: [0.6, 4] },
          { type: 'psurface', x: 'u', y: 'sqrt(u)*cos(v)', z: 'sqrt(u)*sin(v)', u: [0, 4], v: [0, TAU], grow: [5, 10], opacity: 0.55, at: [5, 10.2] },
          { type: 'psurface', x: 'u', y: 'sqrt(u)*cos(v)', z: 'sqrt(u)*sin(v)', u: [0, 4], v: [0, TAU], opacity: 0.16, at: 10 },
          ...disks,
          { type: 'tex', tex: R`R = \sqrt{x}`, xyz: [3.2, 0, 2.5], size: 'md', color: 'amber', at: 14.5 },
          { type: 'tex', tex: R`V = \pi\int_a^b R(x)^2\,dx`, pos: [0.5, 0.12], size: 'lg', at: 19.5 },
        ],
        questions: [{
          at: 33.5, type: 'num', q: R`The region under $y = x$ from $x = 0$ to $x = 2$ is revolved about the $x$-axis. Find the volume.`, answer: '8pi/3',
          explain: R`Disks of radius $x$: $V = \pi\displaystyle\int_0^2 x^2\,dx = \dfrac{8\pi}{3}$. That is a cone of radius $2$ and height $2$, and $\dfrac13\pi r^2 h$ agrees.`,
        }],
      },
      {
        title: 'Washers', kind: '3d', dur: 32, range: 1.4, axes: false, camera: { yaw: -0.6, pitch: 0.35, zoom: 1.1, spin: 0.07 },
        captions: [
          [0, R`If the region sits away from the axis, the solid has a hole. Take the region between $y = x$ and $y = x^2$.`],
          [5, R`Spin it around the $x$-axis. The line sweeps the outer wall; the parabola carves the hole.`],
          [10, R`Each slice is now a washer: a disk with a smaller disk removed.`],
          [14, R`Its outer radius is $R = x$ and its inner radius is $r = x^2$.`],
          [18, R`The washer's area is $\pi R^2 - \pi r^2$. Square each radius, then subtract.`],
          [23, R`That gives $V = \pi\int_0^1 (x^2 - x^4)\,dx = \dfrac{2\pi}{15}$.`],
          [27.5, R`Radii are measured from the axis. Spin around $y = -1$ instead, and each radius grows by $1$.`],
        ],
        items: [
          ...revAxes(-0.3, 1.35, 1.2),
          { type: 'curve3d', x: 't', y: '0', z: 't', t: [0, 1], trace: [0.6, 3] },
          { type: 'curve3d', x: 't', y: '0', z: 't^2', t: [0, 1], trace: [1.5, 4], color: 'violet' },
          { type: 'psurface', x: 'u', y: 'u*cos(v)', z: 'u*sin(v)', u: [0, 1], v: [0, TAU], grow: [5, 9.5], opacity: 0.3 },
          { type: 'psurface', x: 'u', y: 'u^2*cos(v)', z: 'u^2*sin(v)', u: [0, 1], v: [0, TAU], grow: [5, 9.5], opacity: 0.55, color: 'violet' },
          { type: 'psurface', x: '0.6', y: '(0.36+0.24*u)*cos(v)', z: '(0.36+0.24*u)*sin(v)', u: [0, 1], v: [0, TAU], n: 28, color: 'amber', opacity: 0.95, at: 10, grow: [10, 12.5] },
          { type: 'tex', tex: R`\text{outer } R = x`, pos: [0.76, 0.34], anchor: 'left', size: 'md', color: 'u', at: 14 },
          { type: 'tex', tex: R`\text{inner } r = x^2`, pos: [0.76, 0.48], anchor: 'left', size: 'md', color: 'violet', at: 14 },
          { type: 'tex', tex: R`V = \pi\int_a^b \big[R(x)^2 - r(x)^2\big]\,dx`, pos: [0.5, 0.12], size: 'lg', at: 18 },
        ],
        questions: [{
          at: 31.5, type: 'mc', q: R`A washer has outer radius $R = 3$ and inner radius $r = 1$. What is the area of its face?`,
          choices: [R`$8\pi$`, R`$4\pi$`, R`$2\pi$`, R`$10\pi$`], answer: 0,
          explain: R`$\pi R^2 - \pi r^2 = 9\pi - \pi = 8\pi$. The tempting $\pi(R - r)^2 = 4\pi$ subtracts before squaring, which is wrong.`,
        }],
      },
      {
        title: 'Cylindrical shells', kind: '3d', dur: 34, range: 2.2, axes: false, camera: { yaw: -0.5, pitch: 0.42, zoom: 1.1, spin: 0.08 },
        keys: [{ at: 24, label: 'The shell formula' }],
        captions: [
          [0, R`Sometimes slicing across the axis is awkward. Take $y = 2x - x^2$ and spin it around the vertical $y$-axis.`],
          [5, R`It sweeps out a ring-shaped mound. Washers would force us to solve $y = 2x - x^2$ for $x$, which is messy.`],
          [10, R`Instead, slice parallel to the axis. Take the vertical strip at distance $x$ from the axis.`],
          [14, R`Spun around, the strip sweeps out a thin cylindrical shell, of radius $x$ and height $f(x)$.`],
          [19, R`Nest shells from the axis outward and they fill the solid, like the layers of an onion.`],
          [24, R`Each shell has volume $2\pi x\,f(x)\,dx$, so $V = 2\pi\int_a^b x\,f(x)\,dx$.`],
          [29, R`Slices perpendicular to the axis give disks or washers; slices parallel to it give shells.`],
        ],
        items: [
          ...revAxes(-2.2, 2.2, 1.5),
          { type: 'curve3d', x: 't', y: '0', z: '2t-t^2', t: [0, 2], trace: [0.6, 3.5] },
          { type: 'psurface', x: 'u*cos(v)', y: 'u*sin(v)', z: '2u-u^2', u: [0, 2], v: [0, TAU], grow: [4, 9], opacity: 0.45, at: [4, 10.2] },
          { type: 'psurface', x: 'u*cos(v)', y: 'u*sin(v)', z: '2u-u^2', u: [0, 2], v: [0, TAU], opacity: 0.12, at: 10 },
          { type: 'seg3d', from: [1.2, 0, 0], to: [1.2, 0, 0.96], color: 'amber', width: 5, at: 10, trace: [10, 11.5] },
          shell(1.2, 0.96, 'amber', 14, [14, 17]),
          shell(0.5, 0.75, 'violet', 19, [19, 21]),
          shell(1.7, 0.51, 'violet', 20.5, [20.5, 22.5]),
          { type: 'tex', tex: R`V = 2\pi\int_a^b x\,f(x)\,dx`, pos: [0.5, 0.12], size: 'lg', at: 24 },
        ],
      },
      {
        title: 'Unrolling a shell', kind: '2d', dur: 26, view: [-0.6, 8.6, -1.4, 3.4],
        captions: [
          [0, R`Why $2\pi x\,f(x)\,dx$? Cut one shell straight down its side and unroll it.`],
          [6, R`It flattens into a thin slab. Its length is the circumference, $2\pi x$.`],
          [11, R`Its height is the height of the strip, $f(x)$, and its thickness is $dx$.`],
          [16, R`Length times height times thickness: $dV = 2\pi x\,f(x)\,dx$.`],
          [21, R`For the shell at $x = 1.2$, that is a slab about $7.54$ long and $0.96$ tall.`],
        ],
        items: [
          { type: 'poly', points: { from: [[0, 0], [0.4, 0], [0.4, 0.96], [0, 0.96]], to: [[0, 0], [7.54, 0], [7.54, 0.96], [0, 0.96]], t: [1, 6.5] }, color: 'amber', opacity: 0.35 },
          { type: 'line', from: [0, -0.35], to: [7.54, -0.35], color: 'white', width: 1.4, at: 6, trace: [6, 8] },
          { type: 'tex', tex: R`2\pi x`, xy: [3.77, -0.8], size: 'md', at: 6 },
          { type: 'tex', tex: R`f(x)`, xy: [7.85, 0.48], size: 'md', anchor: 'left', color: 'amber', at: 11 },
          { type: 'tex', tex: R`\text{thickness } dx`, xy: [3.77, 1.45], size: 'sm', color: 'muted', at: 11 },
          { type: 'tex', tex: R`dV = 2\pi x \cdot f(x) \cdot dx`, pos: [0.5, 0.18], size: 'lg', at: 16 },
        ],
      },
      {
        title: 'Shells, worked', kind: 'board', dur: 28, heading: 'Shell method, worked',
        lines: [
          [1, R`\text{radius} = x, \qquad \text{height} = 2x - x^2`, ''],
          [5, R`V = 2\pi\int_0^2 x\,(2x - x^2)\,dx = 2\pi\int_0^2 (2x^2 - x^3)\,dx`, ''],
          [10.5, R`= 2\pi\left[\dfrac{2x^3}{3} - \dfrac{x^4}{4}\right]_0^2`, ''],
          [15, R`= 2\pi\left(\dfrac{16}{3} - 4\right) = \dfrac{8\pi}{3}`, ''],
        ],
        captions: [
          [0, R`Now the numbers. Each shell has radius $x$ and height $2x - x^2$.`],
          [5, R`Multiply them, and integrate from $x = 0$ to $x = 2$.`],
          [10.5, R`Antidifferentiate term by term.`],
          [15, R`Evaluate at $2$: $2\pi\left(\dfrac{16}{3} - 4\right) = \dfrac{8\pi}{3}$.`],
          [19.5, R`Pick the method that lets you write the radius and height in the variable you can integrate easily.`],
          [24, R`Try one shell problem yourself.`],
        ],
        questions: [{
          at: 27.5, type: 'num', q: R`The region under $y = x$ from $x = 0$ to $x = 1$ is revolved about the $y$-axis. Use shells to find the volume.`, answer: '2pi/3',
          explain: R`Radius $x$, height $x$: $V = 2\pi\displaystyle\int_0^1 x\cdot x\,dx = \dfrac{2\pi}{3}$.`,
        }],
      },
      {
        title: 'Arc length', kind: '2d', dur: 31, view: [-0.3, 3.6, -0.4, 4.2],
        keys: [{ at: 26, label: 'The arc length formula' }],
        captions: [
          [0, R`Last, the length of a curve. Here is $y = \dfrac23 x^{3/2}$, from $x = 0$ to $x = 3$.`],
          [5.5, R`Approximate it with straight chords. Four chords already come close.`],
          [10.5, R`Eight come closer. In the limit, the chords become the curve.`],
          [15.5, R`Each chord is the hypotenuse of a little triangle, with run $dx$ and rise $dy$.`],
          [20.5, R`By Pythagoras its length is $\sqrt{dx^2 + dy^2} = \sqrt{1 + \left(\dfrac{dy}{dx}\right)^2}\,dx$.`],
          [26, R`Add them up: $L = \int_a^b \sqrt{1 + f'(x)^2}\,dx$.`],
        ],
        items: [
          { type: 'fn', f: '(2/3)*x^(3/2)', from: 0, to: 3, trace: [0.6, 4.5], width: 2 },
          ...chords(4, [5.5, 10.5], 'amber'),
          ...chords(8, [10.5, 15.5], 'violet'),
          { type: 'line', from: [1, 0.667], to: [2, 0.667], color: 'white', width: 2, at: 15.5 },
          { type: 'line', from: [2, 0.667], to: [2, 1.886], color: 'white', width: 2, at: 15.5 },
          { type: 'line', from: [1, 0.667], to: [2, 1.886], color: 'amber', width: 3, at: 15.5 },
          { type: 'tex', tex: R`dx`, xy: [1.5, 0.4], size: 'sm', at: 15.5 },
          { type: 'tex', tex: R`dy`, xy: [2.2, 1.28], size: 'sm', at: 15.5 },
          { type: 'tex', tex: R`ds`, xy: [1.32, 1.45], size: 'sm', color: 'amber', at: 15.5 },
          { type: 'tex', tex: R`L = \int_a^b \sqrt{1 + \big(f'(x)\big)^2}\,dx`, pos: [0.33, 0.2], size: 'lg', at: 26 },
        ],
      },
      {
        title: 'Arc length, worked', kind: 'board', dur: 26, heading: 'Arc length, worked',
        lines: [
          [1, R`f(x) = \dfrac23 x^{3/2} \;\Rightarrow\; f'(x) = x^{1/2}`, ''],
          [5, R`1 + \big(f'(x)\big)^2 = 1 + x`, 'the root becomes easy'],
          [9.5, R`L = \int_0^3 \sqrt{1 + x}\,dx = \left[\dfrac23 (1 + x)^{3/2}\right]_0^3`, ''],
          [14, R`= \dfrac23\,(8 - 1) = \dfrac{14}{3} \approx 4.67`, ''],
        ],
        captions: [
          [0, R`Worked out: the derivative of $\dfrac23 x^{3/2}$ is $\sqrt{x}$.`],
          [5, R`So $1 + (f')^2 = 1 + x$, a root you can integrate.`],
          [9.5, R`Antidifferentiate $\sqrt{1 + x}$ and evaluate from $0$ to $3$.`],
          [14, R`The length is $\dfrac{14}{3} \approx 4.67$. The straight line between the ends is about $4.58$: a little shorter, as it should be.`],
          [20, R`Most arc-length integrals cannot be done by hand; textbook curves are chosen so the root simplifies.`],
        ],
        questions: [{
          at: 25.5, type: 'num', q: R`Find the length of $y = \dfrac23 x^{3/2}$ from $x = 0$ to $x = 8$.`, answer: '52/3',
          explain: R`$L = \displaystyle\int_0^8 \sqrt{1 + x}\,dx = \dfrac23\left(9^{3/2} - 1\right) = \dfrac23(27 - 1) = \dfrac{52}{3}$.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 20, heading: 'What to remember',
        lines: [
          [0.8, R`A = \int_a^b (f - g)\,dx`, 'top minus bottom'],
          [4.5, R`V = \pi\int_a^b (R^2 - r^2)\,dx`, 'disks and washers: slices across the axis'],
          [8.5, R`V = 2\pi\int_a^b x\,f(x)\,dx`, 'shells: slices parallel to the axis'],
          [12.5, R`L = \int_a^b \sqrt{1 + (f')^2}\,dx`, 'arc length'],
        ],
        captions: [
          [0, R`Area between curves: integrate top minus bottom, between the crossings.`],
          [4.5, R`Volumes: slice across the axis for disks and washers, and square each radius before subtracting.`],
          [8.5, R`Or slice parallel to the axis for shells: circumference times height times thickness.`],
          [12.5, R`And arc length adds up tiny hypotenuses.`],
          [15.5, R`Every one is the same move: slice, approximate, add, take the limit.`],
        ],
      },
    ],
  });

  /* =================================================================== */
  /* 3. L'Hôpital's Rule & Improper Integrals                             */
  /* =================================================================== */
  const bK = [[5, 1.01], [12, 7.5], [20, 34]];
  const tK = [[6, 0.9], [18, 0.0016]];
  CJ.addFilm('improper', {
    title: "L'Hôpital and improper integrals, in motion",
    scenes: [
      {
        title: 'Zero over zero', kind: 'title', dur: 9,
        kicker: 'Calculus II · Lesson 3 · Film', heading: "L'Hôpital's Rule & Improper Integrals", sub: 'Taming zero over zero, and infinity.',
        captions: [
          [0.4, R`What is $\dfrac00$? It could be anything at all.`],
          [4.4, R`This film settles those standoffs with derivatives, then uses limits to integrate out to infinity.`],
        ],
      },
      {
        title: 'Indeterminate forms', kind: '2d', dur: 26, view: [-3, 3, -1.5, 2.5],
        captions: [
          [0, R`Here is $\dfrac{\sin x}{x}$. At $x = 0$ it reads $\dfrac00$, yet the graph heads cleanly to $1$.`],
          [6, R`Now $\dfrac{x^2}{x}$, in violet. Also $\dfrac00$ at the origin, but it heads to $0$.`],
          [11.5, R`And $\dfrac{x}{x^2}$, in amber, is $\dfrac00$ there too, yet it blows up.`],
          [16.5, R`Same form, three different answers. Forms like this are called indeterminate.`],
          [21, R`The answer depends on how fast the top and bottom race to zero. Measuring speed is what derivatives do.`],
        ],
        items: [
          { type: 'fn', f: 'sin(x)/x', trace: [0.6, 4] },
          { type: 'dot', x: 0, y: 1, hollow: true, at: 3 },
          { type: 'fn', f: 'x^2/x', color: 'violet', trace: [6, 9] },
          { type: 'dot', x: 0, y: 0, hollow: true, color: 'violet', at: 8 },
          { type: 'fn', f: 'x/x^2', color: 'amber', trace: [11.5, 14.5] },
          { type: 'note', kicker: 'Indeterminate', html: R`$\dfrac00$ and $\dfrac{\infty}{\infty}$ have no value on their own`, pos: [0.8, 0.2], at: 16.5 },
        ],
      },
      {
        title: "L'Hôpital's rule", kind: '2d', dur: 33,
        keys: [{ at: 26.5, label: "L'Hôpital's rule" }],
        view: { k: [[0, [-2, 2, -1.9, 1.9]], [12, [-2, 2, -1.9, 1.9]], [18, [-0.12, 0.12, -0.114, 0.114]]] },
        captions: [
          [0, R`Take two functions that both pass through zero at $x = 0$: $f(x) = \sin 2x$ and, in violet, $g(x) = e^x - 1$.`],
          [6.5, R`Near $0$ each one hugs its tangent line. The slopes are $f'(0) = 2$ and $g'(0) = 1$.`],
          [12, R`Zoom in on the origin, and keep zooming.`],
          [16, R`Up close the curves are straight lines: $f(x) \approx 2x$ and $g(x) \approx x$.`],
          [21, R`So the ratio $\dfrac{f(x)}{g(x)}$ is about $\dfrac{2x}{x} = 2$. The $x$ cancels and only the slopes remain.`],
          [26.5, R`That is L'Hôpital's rule: for a $\dfrac00$ or $\dfrac{\infty}{\infty}$ form, replace $\dfrac{f}{g}$ with $\dfrac{f'}{g'}$.`],
        ],
        items: [
          { type: 'fn', f: 'sin(2x)', trace: [0.6, 4], label: { text: 'f = sin 2x', x: 0.55 } },
          { type: 'fn', f: 'e^x-1', color: 'violet', trace: [2.5, 5.5], label: { text: 'g = eˣ − 1', x: 0.95 } },
          { type: 'tangent', f: 'sin(2x)', x: 0, len: 1.2, color: 'amber', showSlope: false, at: [6.5, 12.5] },
          { type: 'tangent', f: 'e^x-1', x: 0, len: 1.2, color: 'blue', showSlope: false, at: [6.5, 12.5] },
          { type: 'tex', tex: R`f'(0) = 2, \quad g'(0) = 1`, pos: [0.3, 0.22], size: 'md', at: [6.5, 12.5] },
          { type: 'tex', tex: R`\dfrac{f(x)}{g(x)} \approx \dfrac{2x}{x} = 2`, pos: [0.3, 0.22], size: 'lg', at: 21 },
          { type: 'tex', tex: R`\lim_{x\to a}\dfrac{f(x)}{g(x)} = \lim_{x\to a}\dfrac{f'(x)}{g'(x)}`, pos: [0.66, 0.7], size: 'lg', at: 26.5 },
        ],
        questions: [{
          at: 32.5, type: 'num', q: R`Use the rule: find $\displaystyle\lim_{x\to0}\dfrac{\sin 5x}{e^x - 1}$.`, answer: '5',
          explain: R`It is a $\dfrac00$ form. Differentiate top and bottom: $\dfrac{5\cos 5x}{e^x} \to \dfrac{5}{1} = 5$.`,
        }],
      },
      {
        title: 'Exponential beats polynomial', kind: '2d', dur: 31, view: [-0.5, 12, -0.25, 1.1],
        captions: [
          [0, R`Here is $\dfrac{x^2}{e^x}$. Top and bottom both grow without bound: an $\dfrac{\infty}{\infty}$ form.`],
          [6, R`The rule works for $\dfrac{\infty}{\infty}$ too. Differentiate the top and the bottom separately.`],
          [11, R`We get $\dfrac{2x}{e^x}$, still $\dfrac{\infty}{\infty}$, so apply the rule again.`],
          [16, R`Now $\dfrac{2}{e^x}$ heads to $0$. The graph agrees: it peaks at $x = 2$, then sinks toward zero.`],
          [21.5, R`Repeat the argument and you find that $e^x$ outgrows every power of $x$.`],
          [25, R`Two warnings: this is not the quotient rule, and the form must be $\dfrac00$ or $\dfrac{\infty}{\infty}$ before you start.`],
        ],
        items: [
          { type: 'fn', f: 'x^2/e^x', from: 0, trace: [0.6, 4.5] },
          { type: 'dot', f: 'x^2/e^x', x: { k: [[5, 2], [20, 11]] }, color: 'amber', coords: true, at: 5 },
          { type: 'tex', tex: R`\lim_{x\to\infty}\dfrac{x^2}{e^x} \quad \left(\dfrac{\infty}{\infty}\right)`, pos: [0.7, 0.17], size: 'md', at: 6 },
          { type: 'tex', tex: R`= \lim_{x\to\infty}\dfrac{2x}{e^x} \quad \left(\dfrac{\infty}{\infty}\right)`, pos: [0.7, 0.33], size: 'md', at: 11 },
          { type: 'tex', tex: R`= \lim_{x\to\infty}\dfrac{2}{e^x} = 0`, pos: [0.7, 0.49], size: 'md', color: 'amber', at: 16 },
        ],
        questions: [{
          at: 30.5, type: 'mc', q: R`L'Hôpital's rule should NOT be applied directly to which of these limits?`,
          choices: [R`$\displaystyle\lim_{x\to0}\dfrac{x + 1}{x + 2}$`, R`$\displaystyle\lim_{x\to0}\dfrac{\sin x}{x}$`, R`$\displaystyle\lim_{x\to\infty}\dfrac{\ln x}{x}$`, R`$\displaystyle\lim_{x\to0}\dfrac{e^x - 1}{x}$`], answer: 0,
          explain: R`At $x = 0$, $\dfrac{x + 1}{x + 2}$ is $\dfrac12$, not indeterminate, so the limit is just $\dfrac12$. Using the rule anyway would give $\dfrac11 = 1$, which is wrong.`,
        }],
      },
      {
        title: 'Zero times infinity', kind: '2d', dur: 30, view: [-0.3, 2.3, -0.8, 1.6],
        captions: [
          [0, R`Other forms hide a $\dfrac00$ or $\dfrac{\infty}{\infty}$ inside. Here is $x\ln x$ as $x \to 0^+$.`],
          [5, R`The $x$ goes to $0$ while $\ln x$ goes to $-\infty$: a $0 \cdot \infty$ standoff.`],
          [9, R`Rewrite the product as a quotient, $\dfrac{\ln x}{1/x}$. That is an $\dfrac{\infty}{\infty}$ form.`],
          [14, R`L'Hôpital gives $\dfrac{1/x}{-1/x^2} = -x$, which heads to $0$. The sliding point agrees.`],
          [19.5, R`For $\infty - \infty$, combine everything into a single fraction first, using a common denominator or a conjugate.`],
          [25, R`Every one of these forms needs a rewrite before the rule applies.`],
        ],
        items: [
          { type: 'fn', f: 'x*ln(x)', from: 0.0005, to: 2.2, trace: [0.6, 4], label: { text: 'x ln x', x: 1.75 } },
          { type: 'dot', f: 'x*ln(x)', x: { k: [[5, 1.2], [17, 0.004]] }, color: 'amber', coords: true, at: 5 },
          { type: 'tex', tex: R`x\ln x = \dfrac{\ln x}{1/x}`, pos: [0.3, 0.22], size: 'md', at: 9 },
          { type: 'tex', tex: R`\to \dfrac{1/x}{-1/x^2} = -x \to 0`, pos: [0.3, 0.4], size: 'md', color: 'amber', at: 14 },
        ],
      },
      {
        title: 'One to the infinity', kind: '2d', dur: 26, view: [-2, 42, 0.6, 3.4],
        keys: [{ at: 15.5, label: 'Exponent forms: take logs' }],
        captions: [
          [0, R`Exponent forms are the trickiest. Watch $\left(1 + \dfrac1x\right)^x$ as $x$ grows.`],
          [5.5, R`The base heads to $1$ and the exponent to $\infty$: a $1^\infty$ form. The curve creeps up toward a ceiling.`],
          [11, R`That ceiling is $e \approx 2.718$. To prove it, take logs.`],
          [15.5, R`For $1^\infty$, $0^0$ and $\infty^0$: set $y = f^{\,g}$, so that $\ln y = g\ln f$, a $0 \cdot \infty$ form.`],
          [21, R`Find the limit $L$ of $\ln y$. The original limit is then $e^L$.`],
        ],
        items: [
          { type: 'fn', f: '(1+1/x)^x', from: 0.2, to: 41, trace: [0.6, 5] },
          { type: 'hline', y: Math.E, color: 'amber', at: 11 },
          { type: 'label', text: 'y = e ≈ 2.718', xy: [31, 2.85], color: 'amber', at: 11 },
          { type: 'dot', f: '(1+1/x)^x', x: { k: [[5.5, 1], [15, 36]] }, color: 'amber', coords: true, at: 5.5 },
          { type: 'tex', tex: R`\lim_{x\to\infty}\left(1 + \dfrac1x\right)^x = e`, pos: [0.6, 0.62], size: 'lg', at: 11 },
        ],
      },
      {
        title: 'Taking logs', kind: 'board', dur: 28, heading: 'The number e, by logs',
        lines: [
          [1, R`\ln y = x\,\ln\left(1 + \dfrac1x\right) = \dfrac{\ln(1 + 1/x)}{1/x}`, 'a 0/0 form'],
          [7, R`\dfrac{\dfrac{-1/x^2}{1 + 1/x}}{-1/x^2} = \dfrac{1}{1 + 1/x}`, 'differentiate top and bottom'],
          [13, R`\ln y \;\to\; 1`, ''],
          [16.5, R`y \;\to\; e^1 = e`, 'undo the log'],
        ],
        captions: [
          [0, R`Let $y = \left(1 + \dfrac1x\right)^x$. Taking logs brings the exponent down; then rewrite it as a quotient.`],
          [7, R`Differentiate top and bottom. The $-\dfrac{1}{x^2}$ factors cancel.`],
          [13, R`What is left heads to $1$, so $\ln y \to 1$.`],
          [16.5, R`Undo the log: $y \to e$. The same steps show that $\left(1 + \dfrac{k}{x}\right)^x \to e^k$.`],
          [22, R`Johann Bernoulli found this rule; L'Hôpital, who paid him for lessons, published it in 1696.`],
        ],
        questions: [{
          at: 27.5, type: 'num', q: R`Find $\displaystyle\lim_{x\to\infty}\left(1 + \dfrac{3}{x}\right)^x$.`, answer: 'e^3',
          explain: R`$\ln y = x\ln\left(1 + \dfrac3x\right) \to 3$ by the same steps, so $y \to e^3 \approx 20.09$.`,
        }],
      },
      {
        title: 'Area out to infinity', kind: '2d', dur: 32,
        keys: [{ at: 25, label: 'Defining improper integrals' }],
        view: { k: [[0, [-0.5, 8, -0.3, 1.6]], [12, [-0.5, 8, -0.3, 1.6]], [20, [-1, 40, -0.3, 1.6]]] },
        captions: [
          [0, R`Can a region that stretches forever have finite area? Here is $\dfrac{1}{x^2}$, starting at $x = 1$.`],
          [5, R`Shade from $1$ out to a finite edge $b$. That area is $\int_1^b \dfrac{dx}{x^2} = 1 - \dfrac1b$.`],
          [10, R`The amber point plots that area above $b$ as $b$ moves. Push $b$ farther and farther.`],
          [15, R`The area keeps growing, but more and more slowly.`],
          [20, R`As $b \to \infty$ it levels off at exactly $1$. The infinite region has area $1$.`],
          [25, R`That is the definition: integrate to $b$, then let $b \to \infty$. A finite limit means the integral converges.`],
        ],
        items: [
          { type: 'fn', f: '1/x^2', from: 1, trace: [0.6, 3.5] },
          { type: 'area', f: '1/x^2', a: 1, b: { k: bK }, at: 5, opacity: 0.3 },
          { type: 'dot', f: '1-1/x', x: { k: bK }, color: 'amber', coords: true, at: 10 },
          { type: 'hline', y: 1, color: 'amber', at: 20 },
          { type: 'tex', tex: R`\int_1^b \dfrac{dx}{x^2} = 1 - \dfrac1b`, pos: [0.6, 0.22], size: 'md', at: [5, 24.5] },
          { type: 'tex', tex: R`\int_a^\infty f(x)\,dx = \lim_{b\to\infty}\int_a^b f(x)\,dx`, pos: [0.55, 0.2], size: 'lg', at: 25 },
        ],
      },
      {
        title: 'The knife edge at p = 1', kind: '2d', dur: 32, view: [-1, 40, -0.3, 4.2],
        keys: [{ at: 23.5, label: 'The p-integral cutoff' }],
        captions: [
          [0, R`Compare $\dfrac1x$, in violet, with $\dfrac{1}{x^2}$. Both shrink to zero as $x \to \infty$.`],
          [6, R`Now plot, as dashed curves, the area each one has collected from $1$ out to $b$.`],
          [11, R`For $\dfrac{1}{x^2}$ the area levels off at $1$. For $\dfrac1x$ it is $\ln b$, which climbs forever.`],
          [17, R`So $\int_1^\infty \dfrac{dx}{x}$ diverges, even though $\dfrac1x \to 0$. Shrinking is not enough; it must shrink fast enough.`],
          [23.5, R`The dividing line is sharp: $\int_1^\infty \dfrac{dx}{x^p}$ converges exactly when $p > 1$, and then it equals $\dfrac{1}{p - 1}$.`],
        ],
        items: [
          { type: 'fn', f: '1/x', from: 1, color: 'violet' },
          { type: 'fn', f: '1/x^2', from: 1 },
          { type: 'fn', f: 'ln(x)', from: 1, color: 'violet', dash: [6, 5], trace: [6, 12], label: { text: 'area under 1/x: ln b', x: 22 } },
          { type: 'fn', f: '1-1/x', from: 1, dash: [6, 5], trace: [6, 12], label: { text: 'area under 1/x²: 1 − 1/b', x: 25 } },
          { type: 'tex', tex: R`\int_1^\infty \dfrac{dx}{x^p} = \dfrac{1}{p - 1} \quad (p > 1)`, pos: [0.62, 0.55], size: 'lg', at: 23.5 },
        ],
        questions: [{
          at: 31.5, type: 'num', q: R`Evaluate $\displaystyle\int_1^\infty \dfrac{dx}{x^4}$.`, answer: '1/3',
          explain: R`Here $p = 4 > 1$, so it converges to $\dfrac{1}{p - 1} = \dfrac13$. Directly: $\Big[-\dfrac{1}{3x^3}\Big]_1^b \to \dfrac13$.`,
        }],
      },
      {
        title: 'Infinite spikes', kind: '2d', dur: 32, view: [-0.25, 1.6, -0.3, 5],
        captions: [
          [0, R`The second kind of improper integral has a finite interval but an infinite spike. Here is $\dfrac{1}{\sqrt x}$ on $(0, 1]$.`],
          [6, R`We cannot start the area at $0$, so start it at $t$ and slide $t$ toward $0^+$.`],
          [11, R`The area from $t$ to $1$ is $2 - 2\sqrt{t}$. The amber point plots it above $t$.`],
          [16, R`As $t \to 0^+$ the area approaches $2$. The spike is infinitely tall, yet its area is finite.`],
          [22, R`Near $0$ the rule flips: $\int_0^1 \dfrac{dx}{x^p}$ converges exactly when $p < 1$.`],
          [27, R`If the spike sits inside the interval, split the integral there. Both halves must converge.`],
        ],
        items: [
          { type: 'fn', f: '1/sqrt(x)', from: 0.001, to: 1.5, trace: [0.6, 4] },
          { type: 'area', f: '1/sqrt(x)', a: { k: tK }, b: 1, at: 6, opacity: 0.3 },
          { type: 'dot', f: '2-2*sqrt(x)', x: { k: tK }, color: 'amber', coords: true, at: 11 },
          { type: 'hline', y: 2, color: 'amber', at: 16 },
          { type: 'tex', tex: R`\int_t^1 \dfrac{dx}{\sqrt x} = 2 - 2\sqrt t`, pos: [0.64, 0.25], size: 'md', at: [11, 21.5] },
          { type: 'tex', tex: R`\int_0^1 \dfrac{dx}{x^p} \;\text{ converges } \iff p < 1`, pos: [0.64, 0.25], size: 'md', at: 22 },
        ],
        questions: [{
          at: 31.5, type: 'num', q: R`Evaluate $\displaystyle\int_0^1 \dfrac{dx}{\sqrt[3]{x}}$.`, answer: '3/2',
          explain: R`Here $p = \dfrac13 < 1$, so it converges: $\int_t^1 x^{-1/3}\,dx = \dfrac32\left(1 - t^{2/3}\right) \to \dfrac32$.`,
        }],
      },
      {
        title: 'Comparison', kind: '2d', dur: 30, view: [-0.5, 10, -0.15, 1.2],
        captions: [
          [0, R`When you cannot find an antiderivative, compare. Here is $\dfrac{1}{x^2}$, whose area from $1$ to $\infty$ is $1$.`],
          [6, R`And here is $\dfrac{1}{x^2 + 1}$. Its denominator is bigger, so its graph sits lower.`],
          [11, R`Its area is trapped inside a finite area, so it is finite too: $\int_1^\infty \dfrac{dx}{x^2 + 1}$ converges.`],
          [17, R`Its exact value is $\dfrac{\pi}{4} \approx 0.785$, comfortably under $1$.`],
          [21.5, R`The logic also runs the other way: anything above a divergent integral diverges too.`],
          [26, R`Smaller than finite converges; bigger than infinite diverges.`],
        ],
        items: [
          { type: 'fn', f: '1/x^2', from: 1, color: 'violet', trace: [0.6, 3.5], label: { text: '1/x²', x: 1.6 } },
          { type: 'fn', f: '1/(x^2+1)', from: 1, trace: [6, 9], label: { text: '1/(x²+1)', x: 2.4 } },
          { type: 'area', f: '1/x^2', a: 1, b: 10, color: 'violet', opacity: 0.14, at: 3.5 },
          { type: 'area', f: '1/(x^2+1)', a: 1, b: 10, opacity: 0.35, sweep: [11, 15], at: 11 },
          { type: 'tex', tex: R`0 \le \dfrac{1}{x^2 + 1} \le \dfrac{1}{x^2}`, pos: [0.62, 0.25], size: 'md', at: 6 },
          { type: 'tex', tex: R`\int_1^\infty \dfrac{dx}{x^2 + 1} = \dfrac{\pi}{4}`, pos: [0.62, 0.48], size: 'md', at: 17 },
        ],
        questions: [{
          at: 29.5, type: 'mc', q: R`Suppose $0 \le f(x) \le g(x)$ and $\int_1^\infty f(x)\,dx$ diverges. What can you conclude about $\int_1^\infty g(x)\,dx$?`,
          choices: ['It diverges too', 'It converges', 'It converges to the same value', 'Nothing at all'], answer: 0,
          explain: R`$g$ sits above $f$, and the area under $f$ is already infinite, so the area under $g$ must be infinite as well.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 22, heading: 'What to remember',
        lines: [
          [0.8, R`\lim\dfrac{f}{g} = \lim\dfrac{f'}{g'}`, 'only for 0/0 or ∞/∞'],
          [4.5, R`0 \cdot \infty, \quad \infty - \infty, \quad 1^\infty, \quad 0^0, \quad \infty^0`, 'rewrite first; take logs for powers'],
          [8.5, R`\int_a^\infty f(x)\,dx = \lim_{b\to\infty}\int_a^b f(x)\,dx`, 'improper means a limit'],
          [12.5, R`\int_1^\infty \dfrac{dx}{x^p}: \; p > 1 \qquad \int_0^1 \dfrac{dx}{x^p}: \; p < 1`, 'when the p-integrals converge'],
        ],
        captions: [
          [0, R`L'Hôpital: for $\dfrac00$ or $\dfrac{\infty}{\infty}$, compare how fast top and bottom move by comparing derivatives.`],
          [4.5, R`Other indeterminate forms must be rewritten as a quotient first; for exponent forms, take logs.`],
          [8.5, R`Improper integrals are limits: integrate to a finite edge, then push the edge.`],
          [12.5, R`Out to infinity, $\dfrac{1}{x^p}$ converges when $p > 1$; near a spike at $0$, when $p < 1$.`],
          [17, R`The knife edge at $p = 1$ returns when we add up infinitely many numbers: series.`],
        ],
      },
    ],
  });
})();
