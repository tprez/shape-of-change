# Content spec — "The Shape of Change" calculus course

Lesson content lives in plain JS modules that start with `import { CJ, R } from '../core.js';` and call
`CJ.addLesson({...})`. A new content file also needs an `import './<file>.js';` line in js/content/index.js
(lessons appear in the order their unit files are imported there).
`R` is `String.raw` (defined in js/core.js) — **always** wrap any string containing TeX in `R\`...\``
so backslashes are written once: `R\`$\frac{1}{2}$\``. Never use `${` inside these strings
(it would be JS interpolation) and never use backticks inside them.

Math is rendered with KaTeX auto-render: inline `$...$`, display `$$...$$`.
Strings may contain simple HTML (`<b>`, `<i>`, `<em>`, `<br>`, `<span class="hl">` for a highlighted phrase).

## Lesson object

```js
CJ.addLesson({
  id: 'limits',                 // exact id from the table below
  unit: 'calc1',                // calc1 | calc2 | calc3
  title: 'Limits & Continuity',
  tagline: 'Approaching the unreachable',   // short, evocative
  minutes: 15,                  // estimated time
  summary: R`One sentence shown on cards.`,
  blocks: [ ...blocks ],        // the lesson body, in order
  checkpoints: [ ...problems ], // 3 or 4 problems, increasing difficulty
});
```

### Block types

| t | fields | notes |
|---|---|---|
| `'p'` | `html` | a paragraph. Keep to 2–5 sentences. Conversational, vivid, intuitive first, then precise. |
| `'h'` | `text` | a subheading (plain text, no TeX). Use 3–6 per lesson to structure it. |
| `'viz'` | `id`, `caption` | an interactive visualization from the list below. `caption` tells the learner what to try ("Drag h toward 0 and watch..."). Each lesson should use its listed viz ids. |
| `'formula'` | `tex`, `label`, `key` | display formula (no `$` delimiters — raw TeX). `key: true` adds it to the global formula sheet; use for the important ones (2–6 per lesson). |
| `'callout'` | `kind`, `title`, `html` | `kind`: `'insight'` (big-picture idea), `'tip'` (problem-solving technique), `'warn'` (common mistake). |
| `'history'` | `person`, `html` | 2–4 sentences of real, accurate history tied to the concept. `person` must be an id from the people list. |
| `'example'` | `title`, `problem`, `steps`, `answer` | a worked example; `steps` is an array of html strings (each one line of reasoning, usually with display math). |
| `'list'` | `items` | array of html strings (bullets). |

### Checkpoint problems

```js
{
  q: R`Find $\displaystyle\lim_{x\to 2}\frac{x^2-4}{x-2}$.`,
  type: 'num',              // 'num' | 'expr' | 'mc'
  answer: '4',              // see below
  steps: [                  // the "Help me solve this" walkthrough, revealed one step at a time
    { title: 'Spot the trouble', html: R`Plugging in $x=2$ gives $\frac{0}{0}$ — indeterminate, so simplify first.` },
    { title: 'Factor', html: R`$$\frac{x^2-4}{x-2}=\frac{(x-2)(x+2)}{x-2}=x+2 \quad (x\ne2)$$` },
    { title: 'Evaluate', html: R`$$\lim_{x\to2}(x+2)=4$$` },
  ],
  explain: R`One-line takeaway shown after solving.`,
}
```

- `type: 'num'` — `answer` is a string expression evaluated numerically (`'4'`, `'pi/4'`, `'2*sqrt(3)'`, `'e^2-1'`, `'ln(2)'`). The learner may type decimals or expressions. Tolerance is ~0.1% relative. Say "Give an exact value or a decimal" in `q` when relevant.
- `type: 'expr'` — answer is a formula in one variable; checked by evaluating at random points. Fields: `answer: '2*x*cos(x^2)'`, `vars: ['x']` (or `['t']`), optional `domain: [0.5, 3]` for sample points (use positive domain when ln/sqrt are involved). Use for derivatives and antiderivatives. For antiderivatives say "use C = 0" in the question. Syntax the parser understands: `+ - * / ^`, parentheses, implicit multiplication (`2x`, `3sin(x)`, `x(x+1)`), functions `sin cos tan sec csc cot asin acos atan arcsin arccos arctan sinh cosh tanh ln log sqrt abs exp`, constants `pi`, `e`. In `q`, add a hint like "Enter your answer in terms of $x$, e.g. `3x^2 + sin(x)`" for the first expr problem in each lesson.
- `type: 'mc'` — `choices: [R`$2x$`, R`$x^2$`, ...]` (3–4 choices, TeX allowed) and `answer` = index (0-based) of the correct choice. Use for conceptual questions. Vary which index is correct.

Each lesson: 3–4 checkpoints mixing types; the last should be a genuinely satisfying problem. Every step list should have 3–5 steps that genuinely teach the method (identify the technique → set up → compute → answer), not just restate the answer. Double-check every answer numerically.

## Visualizations available (viz ids)

Calc I
- `transform` — pick a base function (x², sin x, |x|, √x, eˣ) and sliders a, b, h, k for y = a·f(b(x−h))+k.
- `limitExplorer` — pick a function with a hole / jump / vertical asymptote / oscillation (sin(1/x)); slide x toward a from left and right; table of values; optional ε–δ bands.
- `ivt` — continuous function on [a,b]; drag a target height N; bisection shows a c with f(c)=N.
- `secantTangent` — curve with point a (draggable) and slider h; secant line becomes tangent as h→0, slope readout.
- `derivGrapher` — pick f; top graph shows f with a sliding tangent line; bottom graph traces f′ live.
- `implicitTangent` — implicit curves (circle, ellipse, folium of Descartes, heart); drag a point along the curve; tangent line and dy/dx shown.
- `relatedRates` — sliding ladder animation with x(t), y(t), dx/dt, dy/dt readouts.
- `curveSketch` — f with f′ and f″ plotted; sign bands for increasing/decreasing and concave up/down; critical and inflection points marked.
- `mvt` — mean value theorem: secant over [a,b] (draggable) and the point(s) c where the tangent is parallel.
- `optimizeBox` — open box from a square sheet: slide the cut size x; box drawing + volume graph V(x), max marked.
- `riemann` — left/right/midpoint/trapezoid sums with n slider vs the exact area.
- `ftc` — accumulation function A(x)=∫ₐˣ f(t)dt traced as x moves; shows A′(x)=f(x).

Calc II
- `partsArea` — geometric picture of integration by parts (∫u dv + ∫v du = uv rectangle).
- `areaBetween` — two curves, shaded region between intersections, integral value.
- `revolution3d` — 3D solid of revolution of a curve around the x-axis, with disks/washers shown; rotatable.
- `improper` — area under 1/xᵖ from 1 to b; sliders for p and b; shows convergence vs divergence.
- `lhopital` — zoom into f and g near a point where both → 0; ratio of values approaches ratio of slopes.
- `geometricSquare` — 1/2 + 1/4 + 1/8 + … filling a unit square, animated.
- `partialSums` — pick a series (geometric, harmonic, p-series, alternating harmonic, Σ1/n!); bars for terms and a line for partial sums.
- `testChooser` — interactive flowchart: answer yes/no questions about a series to choose a convergence test.
- `taylor` — Taylor polynomials of sin, cos, eˣ, ln(1+x), 1/(1−x) with degree slider and movable center; shows radius of convergence.
- `cycloid` — rolling circle tracing a cycloid (parametric curves), with velocity vector.
- `polar` — polar curves (roses, cardioid, limaçon, spiral) traced by a sweeping ray; area sweep.

Calc III
- `vectors3d` — two 3D vectors with sliders; shows u+v, projection, dot product, cross product (with parallelogram area); rotatable.
- `spaceCurve` — helix / trefoil knot / twisted cubic in 3D with moving point, velocity T and acceleration vectors.
- `surface3d` — z = f(x,y) surfaces (paraboloid, saddle, ripple, peaks...) with x- and y-traces at a chosen point and tangent plane; shows ∂f/∂x, ∂f/∂y.
- `contourGradient` — contour map with gradient arrows; click to pick a point; angle slider for a direction u and directional derivative readout.
- `lagrange` — level curves of f with a constraint curve g=c; a point slides along the constraint; ∇f and ∇g arrows become parallel at extrema.
- `doubleIntegral3d` — Riemann prisms under a surface over a rectangle, n slider, approximate vs exact volume; rotatable.
- `vectorField` — pick a vector field; particles flow; a circular path with work/circulation (line integral) readout.
- `curlDiv` — draggable paddle wheel and probe circle in a vector field showing curl (spin) and divergence (source/sink).

## People (ids for `history` blocks)

archimedes, zeno, madhava, cavalieri, fermat, descartes, barrow, newton, leibniz, bernoulli,
lhopital, agnesi, euler, lagrange, taylor, maclaurin, cauchy, riemann, weierstrass, gauss,
green, stokes, hamilton, gibbs, ostrogradsky, kovalevskaya

## Lesson ids, in order

| unit | id | title | viz |
|---|---|---|---|
| calc1 | `functions` | Functions & Their Graphs | transform |
| calc1 | `limits` | Limits | limitExplorer |
| calc1 | `continuity` | Continuity & the IVT | ivt |
| calc1 | `derivative` | The Derivative | secantTangent |
| calc1 | `rules` | Differentiation Rules | derivGrapher |
| calc1 | `chain` | Chain Rule & Implicit Differentiation | implicitTangent |
| calc1 | `related-rates` | Related Rates | relatedRates |
| calc1 | `shape` | The Shape of a Graph & the MVT | curveSketch, mvt |
| calc1 | `optimization` | Optimization | optimizeBox |
| calc1 | `integral` | Area & the Definite Integral | riemann |
| calc1 | `ftc` | The Fundamental Theorem & Substitution | ftc |
| calc2 | `techniques` | Integration Techniques | partsArea |
| calc2 | `applications` | Area & Volumes of Revolution | areaBetween, revolution3d |
| calc2 | `improper` | L'Hôpital's Rule & Improper Integrals | lhopital, improper |
| calc2 | `series` | Sequences & Series | geometricSquare, partialSums |
| calc2 | `convergence` | Convergence Tests | testChooser, partialSums |
| calc2 | `taylor` | Power & Taylor Series | taylor |
| calc2 | `parametric` | Parametric & Polar Curves | cycloid, polar |
| calc3 | `vectors` | Vectors, Dot & Cross Products | vectors3d |
| calc3 | `curves` | Curves in Space | spaceCurve |
| calc3 | `partials` | Partial Derivatives | surface3d |
| calc3 | `gradient` | Gradient & Directional Derivatives | contourGradient |
| calc3 | `lagrange` | Lagrange Multipliers | lagrange |
| calc3 | `multiple` | Multiple Integrals | doubleIntegral3d |
| calc3 | `fields` | Vector Fields & Line Integrals | vectorField |
| calc3 | `theorems` | Green, Stokes & Divergence | curlDiv |

## Tone

Intuition before formalism. Short paragraphs. Speak to the learner ("you"). Explain *why* each idea
matters and connect lessons ("remember the secant line from the derivative lesson?"). Include a
worked example or two per lesson and 1–2 history blocks per lesson (accurate facts only).
Each lesson ~600–1000 words of prose total plus formulas/examples.

## Practice layer (extra worked examples + switchable exercise sets)

Files `js/content/practice-*.js` add, for each lesson id, one call:

```js
CJ.addPractice('limits', {
  examples: [   // 5–7 extra worked examples, each showing a DIFFERENT variation of the lesson's formulas/techniques
    {
      variation: 'Rationalize',          // short chip label (1–3 words), shown as a tab
      title: 'Limits with square roots',
      problem: R`Find $\displaystyle\lim_{x\to 0}\frac{\sqrt{x+9}-3}{x}$.`,
      steps: [R`...`, R`...`, R`...`],   // 3–6 lines of reasoning, display math welcome
      answer: R`$\frac{1}{6}$`,
    },
  ],
  sets: [
    { name: 'Practice',  blurb: 'Core skills, one technique at a time', problems: [ /* 6 problems */ ] },
    { name: 'Challenge', blurb: 'Mixed and multi-step',                 problems: [ /* 4 problems */ ] },
  ],
});
```

- `examples` must not duplicate the lesson's existing `example` blocks — read the lesson first and cover the
  variations it skipped (e.g. chain rule: power of a function, trig of a function, exponential, nested twice,
  combined with product rule, with ln). Together the lesson's examples plus these should cover every common
  textbook variation of the lesson's formulas.
- `problems` use exactly the checkpoint problem schema (`q`, `type`, `answer`, `choices`, `vars`, `domain`,
  `steps` [{title, html}], `explain`). Practice: 6 problems, mostly 'num'/'expr', ascending difficulty,
  one per main variation. Challenge: 4 harder multi-step problems (applied/word problems welcome).
- Don't repeat any checkpoint question already in the lesson.

## Self-checked problems (type 'self')

For tasks done off-screen (sketch a graph, set up a proof, draw a region, write an explanation):

```js
{
  q: R`On paper, sketch $f(x)=x^3-3x$. Mark its local extrema, inflection point, and intervals of concavity.`,
  type: 'self',
  reveal: R`Local max at $(-1,2)$, local min at $(1,-2)$, inflection at $(0,0)$; concave down on $(-\infty,0)$, up on $(0,\infty)$.`,
  plot: {                                   // optional: an answer graph drawn when revealed
    fns: ['x^3-3x'],                        // expressions in x (parser syntax); up to 3, drawn in different colors
    view: [-3, 3, -4, 4],                   // xmin, xmax, ymin, ymax
    points: [[-1, 2, 'max'], [1, -2, 'min'], [0, 0, 'inflection']],   // optional labeled dots
  },
  steps: [ {title, html}, ... ],            // walkthrough of how to produce the sketch
  explain: R`...`,
}
```
The learner reveals the answer and marks themself correct / not yet. Allowed in practice sets and unit tests.

## Unit tests

Files `js/content/test-calc1.js` etc. call:

```js
CJ.addTest('calc1', {
  title: 'Calculus I — Unit Test',
  intro: R`Cumulative test over all Calc I lessons. Work on paper as you would on an exam.`,
  minutes: 60,
  problems: [ /* 16–20 problems; each problem has an extra field  lesson: '<lesson id>'  saying what it covers */ ],
});
```
Cover every lesson of the unit at least once, mix num/expr/mc and 3–4 'self' problems (graph sketching,
drawing regions, explaining a theorem), ascending difficulty, exam-style. Full `steps` for each (used by
"Help me solve this" after the test is submitted).

## Lesson tests (one per lesson)

Files `js/content/ltest-calc1a.js` etc. call, once per lesson id:

```js
CJ.addLessonTest('limits', {
  title: 'Limits — Lesson Test',
  intro: R`One or two sentences on what this test covers and how to approach it.`,
  minutes: 25,                     // 20–35
  problems: [ /* exactly 10 problems */ ],
});
```
Each problem uses the normal problem schema (q, type, answer/choices, vars, steps, explain) plus
`topic: '<short section name>'` (2–4 words, e.g. 'One-sided limits'), used for the score breakdown.
Rules:
- Exactly 10 problems, ascending difficulty: ~3 warm-up, ~4 standard exam-style, ~3 harder/multi-step.
- Mix: 5–7 num/expr, 2–3 mc, 1–2 self (sketch, explain, set up — with `reveal`, and `plot` where a graph helps).
- Cover every major section/subtopic of that lesson; 3–5 distinct `topic` values.
- NEW problems only: do not reuse or lightly reword problems from that lesson's checkpoints, practice sets,
  or the unit test. Read them first.
- Full `steps` (3–5, titled) for every problem; they unlock after submission via "Help me solve this".
- Answers must be gradable: num answers like '5/6', 'pi/4', 'sqrt(2)'; expr answers in the checker's syntax
  with `vars` set when not just x. Antiderivative problems say "(use C = 0)" — the checker accepts +C.

## Origin stories (interactive history per lesson)

Goal: the learner should understand where each idea came from, what problem people were actually stuck on,
what earlier attempts looked like and where they fell short, and WHY the modern method won out (rigor,
generality, notation that computes for you, fewer special cases...). Accurate history only — no invented
quotes or dates; when uncertain, say "around" or leave it out.

Files `js/content/origins-calc1.js` etc. call, once per lesson id:

```js
CJ.addOrigin('integral', {
  title: 'From Exhaustion to Riemann Sums',
  era: 'c. 250 BC – 1854',
  question: R`How do you find the area of a curved region when all you know is the area of rectangles and triangles?`,
  chapters: [            // 3–5 chronological steps; rendered as a clickable timeline the learner steps through
    {
      year: 'c. 250 BC', person: 'archimedes',     // person id (optional; must be from the people list)
      title: 'Exhausting the parabola',
      html: R`2–5 sentences: what they did, with a tiny bit of the actual math where it helps.`,
      limitation: R`One sentence: what this approach could not do / why it was not enough.`,   // optional
    },
  ],
  compare: {             // "Why this method?" — the old way vs the modern way, side by side
    title: 'Why Riemann sums beat exhaustion',
    methods: [
      { name: 'Method of exhaustion', era: 'Ancient Greece', pros: [R`...`], cons: [R`...`] },
      { name: 'Riemann integral',    era: '1854',           pros: [R`...`], cons: [R`...`] },
    ],                   // 2–3 methods
    verdict: R`2–3 sentences on why the modern approach is what we teach and use.`,
  },
  quiz: {                // one quick multiple-choice "history check"
    q: R`...`, choices: [R`...`, R`...`, R`...`], answer: 1, explain: R`...`,
  },
});
```

## People (js/content/people.js)

```js
CJ.addPeople({
  newton: { name: 'Isaac Newton', born: 1643, died: 1727, place: 'England', title: 'Co-inventor of calculus',
            bio: R`3–5 sentences.`, contributions: [R`...`, R`...`], fact: R`one surprising true fact` },
  ...
});
```
For ancient figures use negative numbers for BC years (Archimedes born: -287, died: -212).
