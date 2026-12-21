/* Calc II lessons: techniques, applications, improper, series, convergence, taylor, parametric */

/* ------------------------------------------------------------------ */
/* 1. Integration Techniques                                           */
/* ------------------------------------------------------------------ */
import { CJ, R } from '../core.js';

CJ.addLesson({
  id: 'techniques',
  unit: 'calc2',
  title: 'Integration Techniques',
  tagline: 'A toolbox for undoing derivatives',
  minutes: 25,
  summary: R`Integration by parts, trig integrals, trig substitution and partial fractions, plus a strategy for choosing among them.`,
  blocks: [
    { t: 'p', html: R`Differentiation is a machine: feed in any formula, turn the crank, and a derivative comes out. Integration is different. There is no single crank, only a <span class="hl">toolbox</span>. In the last lesson you met the first tool, $u$-substitution, which undoes the chain rule. Now we build out the rest of the kit, and every tool turns out to be a differentiation rule run backwards or an algebraic disguise.` },

    { t: 'h', text: 'Integration by parts' },
    { t: 'p', html: R`The product rule says $(uv)' = u'v + uv'$. Integrate both sides and rearrange, and you get a way to trade one integral for another. The idea: if the integrand is a product where one factor gets <i>simpler</i> when differentiated (like $x$) and the other stays <i>manageable</i> when integrated (like $e^x$), let parts do the trade.` },
    { t: 'formula', tex: R`\int u\,dv = uv - \int v\,du`, label: 'Integration by parts', key: true },
    { t: 'viz', id: 'partsArea', caption: R`The rectangle of area $uv$ splits into two pieces: $\int u\,dv$ and $\int v\,du$. Drag the endpoint and watch one area shrink exactly as the other grows, so knowing one gives you the other.` },
    { t: 'callout', kind: 'tip', title: 'LIATE: who should be u?', html: R`Choose $u$ as the first type that appears in this list: <b>L</b>ogarithms, <b>I</b>nverse trig, <b>A</b>lgebraic (powers of $x$), <b>T</b>rig, <b>E</b>xponential. Functions early in the list get simpler when differentiated; functions late in the list are easy to integrate, so they make a good $dv$.` },
    { t: 'example', title: 'Parts with LIATE', problem: R`Evaluate $\displaystyle\int x e^x\,dx$.`, steps: [
      R`Algebraic beats Exponential in LIATE, so $u = x$ and $dv = e^x\,dx$.`,
      R`Then $du = dx$ and $v = e^x$.`,
      R`$$\int x e^x\,dx = x e^x - \int e^x\,dx = x e^x - e^x + C$$`,
    ], answer: R`$(x-1)e^x + C$` },
    { t: 'p', html: R`When $u$ is a polynomial that must be differentiated several times (like $x^3\sin x$), use the <b>tabular method</b>: list $u, u', u'', \dots$ down one column until you hit $0$, list $dv$ and its repeated antiderivatives down another, multiply along diagonals, and alternate signs $+,-,+,-$. For integrals like $\int e^x\cos x\,dx$, parts twice brings back the original integral; move it to the left side and solve for it algebraically.` },
    { t: 'example', title: 'Tabular integration', problem: R`Evaluate $\displaystyle\int x^2 e^{x}\,dx$.`, steps: [
      R`Derivatives of $u = x^2$: $\;x^2,\ 2x,\ 2,\ 0$. Integrals of $e^x$: $\;e^x,\ e^x,\ e^x$.`,
      R`Multiply diagonally with alternating signs: $+x^2e^x$, $-2x e^x$, $+2e^x$.`,
      R`$$\int x^2e^x\,dx = e^x\,(x^2 - 2x + 2) + C$$`,
    ], answer: R`$e^x(x^2-2x+2)+C$` },

    { t: 'h', text: 'Trigonometric integrals' },
    { t: 'p', html: R`Powers of sine and cosine are tamed by two identities. For $\int \sin^m x\cos^n x\,dx$: if either power is <b>odd</b>, peel off one factor (it becomes part of $du$) and convert the rest with $\sin^2 x + \cos^2 x = 1$. If both are <b>even</b>, use half-angle identities to lower the powers. Products of $\tan$ and $\sec$ work the same way, using $\sec^2 x = 1+\tan^2 x$.` },
    { t: 'formula', tex: R`\sin^2 x = \frac{1-\cos 2x}{2}, \qquad \cos^2 x = \frac{1+\cos 2x}{2}`, label: 'Half-angle (power-reduction) identities', key: true },
    { t: 'example', title: 'An odd power', problem: R`Evaluate $\displaystyle\int \sin^3 x\,dx$.`, steps: [
      R`Peel off one $\sin x$: $\;\sin^3 x = (1-\cos^2 x)\sin x$.`,
      R`Let $u = \cos x$, $du = -\sin x\,dx$: $$\int (1-u^2)(-\,du) = -u + \frac{u^3}{3} + C$$`,
      R`Back-substitute: $-\cos x + \tfrac13\cos^3 x + C$.`,
    ], answer: R`$-\cos x + \dfrac{\cos^3 x}{3} + C$` },

    { t: 'h', text: 'Trigonometric substitution' },
    { t: 'p', html: R`Square roots like $\sqrt{a^2 - x^2}$ are Pythagorean theorems in disguise. Substitute a trig function so that an identity collapses the root, then draw a reference triangle to translate back to $x$ at the end.` },
    { t: 'list', items: [
      R`$\sqrt{a^2 - x^2}$: let $x = a\sin\theta$, since $a^2 - a^2\sin^2\theta = a^2\cos^2\theta$.`,
      R`$\sqrt{a^2 + x^2}$: let $x = a\tan\theta$, since $a^2 + a^2\tan^2\theta = a^2\sec^2\theta$.`,
      R`$\sqrt{x^2 - a^2}$: let $x = a\sec\theta$, since $a^2\sec^2\theta - a^2 = a^2\tan^2\theta$.`,
    ] },
    { t: 'example', title: 'Area of a circle, by substitution', problem: R`Evaluate $\displaystyle\int_{-1}^{1}\sqrt{1-x^2}\,dx$.`, steps: [
      R`Let $x = \sin\theta$, $dx = \cos\theta\,d\theta$; the limits become $\theta = -\pi/2$ to $\pi/2$.`,
      R`$$\int_{-\pi/2}^{\pi/2}\cos^2\theta\,d\theta = \int_{-\pi/2}^{\pi/2}\frac{1+\cos 2\theta}{2}\,d\theta$$`,
      R`$$= \left[\frac{\theta}{2} + \frac{\sin 2\theta}{4}\right]_{-\pi/2}^{\pi/2} = \frac{\pi}{2}$$`,
      R`That is the area of a half disk of radius 1. The geometry checks out.`,
    ], answer: R`$\pi/2$` },

    { t: 'h', text: 'Partial fractions' },
    { t: 'p', html: R`Adding fractions is easy: $\dfrac{1}{x-1} - \dfrac{1}{x+1} = \dfrac{2}{x^2-1}$. Partial fractions runs that backwards, splitting a rational function into simple pieces that each integrate to a log or an arctangent. First make sure the degree of the top is less than the bottom (long-divide if not), then factor the denominator.` },
    { t: 'list', items: [
      R`Distinct linear factor $(x-a)$: contributes $\dfrac{A}{x-a}$.`,
      R`Repeated factor $(x-a)^k$: contributes $\dfrac{A_1}{x-a} + \dfrac{A_2}{(x-a)^2} + \dots + \dfrac{A_k}{(x-a)^k}$.`,
      R`Irreducible quadratic $x^2+bx+c$: contributes $\dfrac{Bx + C}{x^2+bx+c}$.`,
    ] },
    { t: 'formula', tex: R`\int \frac{dx}{x-a} = \ln|x-a| + C, \qquad \int\frac{dx}{x^2+a^2} = \frac{1}{a}\arctan\frac{x}{a} + C`, label: 'The two building blocks of partial fractions', key: true },
    { t: 'example', title: 'Cover-up method', problem: R`Evaluate $\displaystyle\int \frac{5x-1}{(x-1)(x+1)}\,dx$.`, steps: [
      R`Write $\dfrac{5x-1}{(x-1)(x+1)} = \dfrac{A}{x-1} + \dfrac{B}{x+1}$, so $5x - 1 = A(x+1) + B(x-1)$.`,
      R`Set $x = 1$: $4 = 2A$, so $A = 2$. Set $x = -1$: $-6 = -2B$, so $B = 3$.`,
      R`$$\int\left(\frac{2}{x-1} + \frac{3}{x+1}\right)\,dx = 2\ln|x-1| + 3\ln|x+1| + C$$`,
    ], answer: R`$2\ln|x-1| + 3\ln|x+1| + C$` },
    { t: 'history', person: 'bernoulli', html: R`Around 1702, Johann Bernoulli and Gottfried Leibniz both published methods for integrating rational functions by splitting them into simpler fractions. Their work raised a deep question: can every polynomial be factored into real linear and quadratic pieces? That is essentially the Fundamental Theorem of Algebra, which was only proved convincingly by Gauss about a century later.` },

    { t: 'h', text: 'Choosing a strategy' },
    { t: 'callout', kind: 'insight', title: 'A decision checklist', html: R`<b>1.</b> Simplify first: expand, cancel, use an identity. <b>2.</b> Is there a function and (a multiple of) its derivative? Use $u$-substitution. <b>3.</b> A product of different types (like $x\ln x$, $x e^x$)? Try parts. <b>4.</b> Powers of trig functions? Use trig identities. <b>5.</b> A root of a quadratic? Trig substitution. <b>6.</b> A ratio of polynomials? Partial fractions. If one fails, try another; many integrals need two tools in a row.` },
    { t: 'callout', kind: 'warn', title: 'Some integrals have no formula', html: R`Functions like $e^{-x^2}$ or $\dfrac{\sin x}{x}$ have antiderivatives, but those antiderivatives cannot be written with elementary functions. No trick will crack them. In those cases you use numerical methods or, as you will see later, power series.` },
  ],
  checkpoints: [
    {
      q: R`Evaluate $\displaystyle\int_0^1 x e^{x}\,dx$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '1',
      steps: [
        { title: 'Pick u with LIATE', html: R`Algebraic ($x$) comes before Exponential ($e^x$), so $u = x$, $dv = e^x\,dx$, giving $du = dx$, $v = e^x$.` },
        { title: 'Apply the formula', html: R`$$\int_0^1 x e^x\,dx = \Big[x e^x\Big]_0^1 - \int_0^1 e^x\,dx$$` },
        { title: 'Evaluate each piece', html: R`$\big[xe^x\big]_0^1 = e - 0 = e$ and $\int_0^1 e^x\,dx = e - 1$.` },
        { title: 'Combine', html: R`$$e - (e - 1) = 1$$` },
      ],
      explain: R`Parts trades $\int x e^x\,dx$ for the easier $\int e^x\,dx$ because differentiating $x$ makes it disappear.`,
    },
    {
      q: R`Find an antiderivative of $x\cos x$ (use $C = 0$). Enter your answer in terms of $x$, e.g. <code>x^2 + sin(x)</code>.`,
      type: 'expr',
      answer: 'x*sin(x)+cos(x)',
      vars: ['x'],
      steps: [
        { title: 'Recognize a product', html: R`$x\cos x$ is Algebraic times Trig, a classic integration-by-parts setup.` },
        { title: 'Choose u and dv', html: R`$u = x \Rightarrow du = dx$, and $dv = \cos x\,dx \Rightarrow v = \sin x$.` },
        { title: 'Apply parts', html: R`$$\int x\cos x\,dx = x\sin x - \int \sin x\,dx$$` },
        { title: 'Finish', html: R`$-\int \sin x\,dx = \cos x$, so the answer is $x\sin x + \cos x$. Check: its derivative is $\sin x + x\cos x - \sin x = x\cos x$.` },
      ],
      explain: R`Always check an antiderivative by differentiating it; parts problems are easy to verify this way.`,
    },
    {
      q: R`Which substitution is best for $\displaystyle\int \frac{x^2}{\sqrt{9-x^2}}\,dx$?`,
      type: 'mc',
      choices: [R`$u = 9 - x^2$`, R`$x = 3\tan\theta$`, R`$x = 3\sin\theta$`, R`$x = 3\sec\theta$`],
      answer: 2,
      steps: [
        { title: 'Look at the root', html: R`The integrand contains $\sqrt{9 - x^2} = \sqrt{a^2 - x^2}$ with $a = 3$.` },
        { title: 'Why not u = 9 - x^2?', html: R`Then $du = -2x\,dx$, but the numerator is $x^2$, not $x$. One factor of $x$ would be left over, so the substitution does not close.` },
        { title: 'Match the identity', html: R`For $a^2 - x^2$ we want $1 - \sin^2\theta = \cos^2\theta$, so set $x = 3\sin\theta$: $$\sqrt{9 - 9\sin^2\theta} = 3\cos\theta$$` },
        { title: 'Answer', html: R`$x = 3\sin\theta$. (The integral becomes $9\int\sin^2\theta\,d\theta$, which half-angle identities finish off.)` },
      ],
      explain: R`Minus sign inside the root with $x^2$ subtracted means sine; plus sign means tangent; $x^2$ minus a constant means secant.`,
    },
    {
      q: R`Evaluate $\displaystyle\int_2^3 \frac{1}{x^2-1}\,dx$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '0.5*ln(1.5)',
      steps: [
        { title: 'Factor the denominator', html: R`$x^2 - 1 = (x-1)(x+1)$, two distinct linear factors, so use partial fractions.` },
        { title: 'Find the constants', html: R`$1 = A(x+1) + B(x-1)$. At $x=1$: $A = \tfrac12$. At $x=-1$: $B = -\tfrac12$.` },
        { title: 'Integrate', html: R`$$\int\left(\frac{1/2}{x-1} - \frac{1/2}{x+1}\right)\,dx = \frac12\ln\left|\frac{x-1}{x+1}\right|$$` },
        { title: 'Evaluate', html: R`$$\frac12\left[\ln\frac{2}{4} - \ln\frac{1}{3}\right] = \frac12\ln\frac{3}{2} \approx 0.2027$$` },
      ],
      explain: R`Partial fractions turns a hard rational integrand into a sum of logs.`,
    },
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Area & Volumes of Revolution                                     */
/* ------------------------------------------------------------------ */
CJ.addLesson({
  id: 'applications',
  unit: 'calc2',
  title: 'Area & Volumes of Revolution',
  tagline: 'Slice it thin, add it up',
  minutes: 22,
  summary: R`Use integrals to find areas between curves, volumes by disks, washers and shells, and the length of a curve.`,
  blocks: [
    { t: 'p', html: R`Here is the single most useful idea in applied integration: <span class="hl">slice, approximate, add, take the limit</span>. Cut a shape into thin pieces, find a simple formula for one piece (a rectangle, a disk, a shell), and the integral adds infinitely many of them. Once you think this way, you stop memorizing formulas and start building them.` },

    { t: 'h', text: 'Area between curves' },
    { t: 'p', html: R`Picture a thin vertical rectangle stretching from the lower curve $g(x)$ up to the upper curve $f(x)$. Its height is $f(x) - g(x)$ and its width is $dx$. Add them up between the points where the curves cross.` },
    { t: 'formula', tex: R`A = \int_a^b \big[f(x) - g(x)\big]\,dx \quad (\text{top} - \text{bottom})`, label: 'Area between curves', key: true },
    { t: 'viz', id: 'areaBetween', caption: R`Choose a pair of curves. The shaded region runs between their intersections; notice that the integrand is always top minus bottom, so every slice has positive height.` },
    { t: 'example', title: 'Line and parabola', problem: R`Find the area between $y = x$ and $y = x^2$.`, steps: [
      R`Intersections: $x = x^2 \Rightarrow x(x-1) = 0$, so $x = 0$ and $x = 1$.`,
      R`On $(0,1)$, test $x = \tfrac12$: $\tfrac12 > \tfrac14$, so $y = x$ is on top.`,
      R`$$A = \int_0^1 (x - x^2)\,dx = \frac12 - \frac13 = \frac16$$`,
    ], answer: R`$\tfrac16$` },
    { t: 'callout', kind: 'tip', title: 'Sideways slices', html: R`If the region is bounded by curves like $x = y^2$, use horizontal slices instead: $A = \int_c^d \big[x_{\text{right}} - x_{\text{left}}\big]\,dy$. Choosing the right direction can turn two integrals into one.` },

    { t: 'h', text: 'Disks and washers' },
    { t: 'p', html: R`Spin the region under $y = f(x)$ around the $x$-axis and you get a solid. Each thin vertical slice sweeps out a <b>disk</b> of radius $f(x)$ and thickness $dx$, with volume $\pi f(x)^2\,dx$. If the region has a hole (it sits between two curves), each slice is a <b>washer</b>: a big disk minus a small one.` },
    { t: 'formula', tex: R`V = \pi\int_a^b \big[R(x)^2 - r(x)^2\big]\,dx`, label: 'Washer method (disk method when r = 0)', key: true },
    { t: 'viz', id: 'revolution3d', caption: R`Rotate the solid with your mouse. Increase the number of disks and watch the stack of thin cylinders hug the true solid more and more closely.` },
    { t: 'callout', kind: 'warn', title: 'Square, then subtract', html: R`The washer area is $\pi(R^2 - r^2)$, <b>not</b> $\pi(R - r)^2$. Each radius is measured from the axis of rotation, and when the axis is not the $x$-axis, say $y = -1$, the radii become $R = f(x) + 1$, and so on.` },
    { t: 'history', person: 'archimedes', html: R`Around 250 BCE, Archimedes showed that a sphere has exactly two-thirds the volume of the cylinder that encloses it, by balancing thin slices of the solids against each other on an imaginary lever. He was so proud of the result that he asked for a sphere inscribed in a cylinder to be carved on his tomb; Cicero reported finding it, overgrown with brambles, more than a century later.` },

    { t: 'h', text: 'Cylindrical shells' },
    { t: 'p', html: R`Sometimes slicing perpendicular to the axis is awkward. Instead, slice <i>parallel</i> to the axis. When a vertical strip at distance $x$ from the $y$-axis is spun around that axis, it sweeps out a thin cylindrical shell. Unroll the shell and it is nearly a flat slab: circumference $2\pi x$, height $f(x)$, thickness $dx$.` },
    { t: 'formula', tex: R`V = 2\pi\int_a^b (\text{radius})(\text{height})\,dx = 2\pi\int_a^b x\,f(x)\,dx`, label: 'Shell method (about the y-axis)', key: true },
    { t: 'example', title: 'Shells beat washers', problem: R`Revolve the region under $y = 2x - x^2$ (from $x=0$ to $x=2$) about the $y$-axis. Find the volume.`, steps: [
      R`Washers would require solving $y = 2x - x^2$ for $x$: messy. Shells use $x$ directly.`,
      R`Radius $= x$, height $= 2x - x^2$: $$V = 2\pi\int_0^2 x(2x - x^2)\,dx = 2\pi\int_0^2 (2x^2 - x^3)\,dx$$`,
      R`$$= 2\pi\left[\frac{2x^3}{3} - \frac{x^4}{4}\right]_0^2 = 2\pi\left(\frac{16}{3} - 4\right) = \frac{8\pi}{3}$$`,
    ], answer: R`$\dfrac{8\pi}{3}$` },
    { t: 'callout', kind: 'insight', title: 'Which method?', html: R`Slices <b>perpendicular</b> to the axis give disks or washers; slices <b>parallel</b> to the axis give shells. Pick whichever lets you write the radius and height in terms of the variable you can integrate easily.` },
    { t: 'history', person: 'cavalieri', html: R`In 1635, Bonaventura Cavalieri, a student of Galileo's circle, published his method of <i>indivisibles</i>: solids with equal cross-sectional areas at every height have equal volumes. Mathematicians of the time were uneasy with treating a solid as a stack of infinitely thin planes, but the idea is exactly what the disk method makes rigorous.` },

    { t: 'h', text: 'Arc length' },
    { t: 'p', html: R`To measure a curve, zoom in until it looks straight. A tiny piece with horizontal run $dx$ and vertical rise $dy$ has length $\sqrt{dx^2 + dy^2}$ by Pythagoras. Factor out $dx$ and integrate.` },
    { t: 'formula', tex: R`L = \int_a^b \sqrt{1 + \big(f'(x)\big)^2}\,dx`, label: 'Arc length of y = f(x)', key: true },
    { t: 'p', html: R`Arc-length integrals are often impossible to do by hand (even for a simple parabola they need trig substitution), so textbook examples are carefully chosen, like $y = \dfrac23 x^{3/2}$, where $1 + (f')^2 = 1 + x$ is easy to root.` },
  ],
  checkpoints: [
    {
      q: R`Find the area enclosed between $y = 4 - x^2$ and $y = 0$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '32/3',
      steps: [
        { title: 'Find the bounds', html: R`$4 - x^2 = 0 \Rightarrow x = \pm 2$.` },
        { title: 'Top minus bottom', html: R`On $(-2, 2)$ the parabola is above the $x$-axis, so the height is $(4 - x^2) - 0$.` },
        { title: 'Integrate', html: R`$$\int_{-2}^{2}(4 - x^2)\,dx = \left[4x - \frac{x^3}{3}\right]_{-2}^{2} = \left(8 - \frac83\right) - \left(-8 + \frac83\right)$$` },
        { title: 'Simplify', html: R`$$= 16 - \frac{16}{3} = \frac{32}{3} \approx 10.67$$` },
      ],
      explain: R`Find intersections first; they are your limits of integration.`,
    },
    {
      q: R`The region under $y = \sqrt{x}$ from $x = 0$ to $x = 4$ is revolved about the $x$-axis. Find the volume. Give an exact value or a decimal.`,
      type: 'num',
      answer: '8*pi',
      steps: [
        { title: 'Identify the slices', html: R`Slices perpendicular to the $x$-axis are disks with radius $R(x) = \sqrt{x}$ (no hole).` },
        { title: 'Set up', html: R`$$V = \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx$$` },
        { title: 'Integrate', html: R`$$\pi\left[\frac{x^2}{2}\right]_0^4 = \pi\cdot 8$$` },
        { title: 'Answer', html: R`$V = 8\pi \approx 25.13$.` },
      ],
      explain: R`Squaring the radius often simplifies square roots nicely in the disk method.`,
    },
    {
      q: R`The region under $y = x^2$ for $0 \le x \le 2$ is revolved about the <b>$y$-axis</b>. Which integral gives the volume?`,
      type: 'mc',
      choices: [R`$\pi\displaystyle\int_0^2 x^4\,dx$`, R`$2\pi\displaystyle\int_0^2 x^3\,dx$`, R`$2\pi\displaystyle\int_0^2 x^2\,dx$`, R`$\pi\displaystyle\int_0^4 y\,dy$`],
      answer: 1,
      steps: [
        { title: 'Choose the slice', html: R`Vertical strips are parallel to the $y$-axis, so they sweep out cylindrical shells.` },
        { title: 'Radius and height', html: R`A strip at position $x$ is $x$ units from the $y$-axis (radius $= x$) and reaches up to the curve (height $= x^2$).` },
        { title: 'Assemble', html: R`$$V = 2\pi\int_0^2 x\cdot x^2\,dx = 2\pi\int_0^2 x^3\,dx = 8\pi$$` },
        { title: 'Spot the traps', html: R`$\pi\int x^4\,dx$ is the disk method about the <i>$x$</i>-axis. $\pi\int_0^4 y\,dy$ uses disks of radius $\sqrt{y}$, but the actual region lies <i>outside</i> the parabola, so it needs washers with $R = 2$.` },
      ],
      explain: R`Shell volume = $2\pi\,(\text{radius})(\text{height})(\text{thickness})$.`,
    },
    {
      q: R`The region between $y = x$ and $y = x^2$ is revolved about the $x$-axis. Find the volume. Give an exact value or a decimal.`,
      type: 'num',
      answer: '2*pi/15',
      steps: [
        { title: 'Bounds and curves', html: R`They meet at $x = 0$ and $x = 1$; on $(0,1)$, $y = x$ is the outer curve and $y = x^2$ the inner one.` },
        { title: 'Washer radii', html: R`$R(x) = x$, $r(x) = x^2$. Each slice has area $\pi(R^2 - r^2) = \pi(x^2 - x^4)$.` },
        { title: 'Integrate', html: R`$$V = \pi\int_0^1 (x^2 - x^4)\,dx = \pi\left(\frac13 - \frac15\right)$$` },
        { title: 'Answer', html: R`$$V = \frac{2\pi}{15} \approx 0.419$$` },
      ],
      explain: R`Washers: square each radius separately, then subtract.`,
    },
  ],
});

/* ------------------------------------------------------------------ */
/* 3. L'Hopital's Rule & Improper Integrals                            */
/* ------------------------------------------------------------------ */
CJ.addLesson({
  id: 'improper',
  unit: 'calc2',
  title: "L'Hôpital's Rule & Improper Integrals",
  tagline: 'Taming zero over zero and infinity',
  minutes: 22,
  summary: R`Resolve indeterminate limits with L'Hôpital's rule, then compute integrals over infinite intervals or across infinite spikes.`,
  blocks: [
    { t: 'p', html: R`What is $\dfrac{0}{0}$? It could be anything. The limit $\lim_{x\to0}\dfrac{\sin x}{x}$ is $1$, $\lim_{x\to0}\dfrac{x^2}{x}$ is $0$, and $\lim_{x\to0}\dfrac{x}{x^2}$ blows up. Such forms are called <span class="hl">indeterminate</span>: the answer depends on <i>how fast</i> top and bottom race toward zero. And measuring how fast is exactly what derivatives do.` },

    { t: 'h', text: "L'Hôpital's rule" },
    { t: 'p', html: R`Zoom in on two functions that both pass through zero at $x = a$. Near $a$ each looks like its tangent line: $f(x) \approx f'(a)(x - a)$ and $g(x) \approx g'(a)(x-a)$. The $(x - a)$ cancels, leaving the ratio of slopes.` },
    { t: 'viz', id: 'lhopital', caption: R`Zoom in toward the point. As the graphs straighten into lines, the ratio $f(x)/g(x)$ settles onto the ratio of their slopes $f'(a)/g'(a)$.` },
    { t: 'formula', tex: R`\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)} \quad \text{if the left side is } \tfrac{0}{0} \text{ or } \tfrac{\infty}{\infty}`, label: "L'Hôpital's rule", key: true },
    { t: 'callout', kind: 'warn', title: 'Not the quotient rule!', html: R`Differentiate the top and bottom <b>separately</b>. And check the form first: applying the rule to something like $\dfrac{1}{0}$ or $\dfrac{2}{3}$ gives nonsense.` },
    { t: 'example', title: 'Exponential beats polynomial', problem: R`Find $\displaystyle\lim_{x\to\infty}\frac{x^2}{e^x}$.`, steps: [
      R`Form $\dfrac{\infty}{\infty}$. Apply the rule: $\displaystyle\lim\frac{2x}{e^x}$, still $\dfrac{\infty}{\infty}$.`,
      R`Apply again: $\displaystyle\lim\frac{2}{e^x} = 0$.`,
      R`So $e^x$ outgrows $x^2$ (and, repeating this, any power of $x$).`,
    ], answer: R`$0$` },
    { t: 'h', text: 'The other indeterminate forms' },
    { t: 'p', html: R`Five more forms hide a $\dfrac00$ or $\dfrac{\infty}{\infty}$ inside them. The job is to rewrite until the rule applies.` },
    { t: 'list', items: [
      R`$0\cdot\infty$: rewrite $fg$ as $\dfrac{f}{1/g}$. Example: $x\ln x = \dfrac{\ln x}{1/x}$.`,
      R`$\infty - \infty$: combine into one fraction (common denominator or conjugate).`,
      R`$1^\infty$, $0^0$, $\infty^0$: take logs. If $y = f^g$, then $\ln y = g\ln f$, which is a $0\cdot\infty$ form. Find $\lim \ln y = L$; the answer is $e^L$.`,
    ] },
    { t: 'example', title: 'The definition of e', problem: R`Find $\displaystyle\lim_{x\to\infty}\left(1 + \frac1x\right)^x$.`, steps: [
      R`Form $1^\infty$. Let $y = (1 + 1/x)^x$, so $\ln y = x\ln(1 + 1/x) = \dfrac{\ln(1+1/x)}{1/x}$, form $\dfrac00$.`,
      R`Differentiate top and bottom: $$\frac{\frac{-1/x^2}{1+1/x}}{-1/x^2} = \frac{1}{1+1/x} \to 1$$`,
      R`So $\ln y \to 1$ and $y \to e^1 = e$.`,
    ], answer: R`$e$` },
    { t: 'history', person: 'lhopital', html: R`The rule appeared in 1696 in the first calculus textbook, <i>Analyse des infiniment petits</i>, by the Marquis de L'Hôpital. But the result was really Johann Bernoulli's: L'Hôpital had paid Bernoulli a salary for lessons and for the rights to his discoveries. After L'Hôpital died, Bernoulli complained loudly; letters found in the twentieth century confirmed his claim.` },

    { t: 'h', text: 'Improper integrals: infinite intervals' },
    { t: 'p', html: R`Can a region that stretches forever have finite area? Yes, if it gets thin fast enough. We define the integral to infinity as a limit: integrate to a finite $b$, then let $b \to\infty$. If the limit is a finite number the integral <b>converges</b>; otherwise it <b>diverges</b>.` },
    { t: 'formula', tex: R`\int_a^\infty f(x)\,dx = \lim_{b\to\infty}\int_a^b f(x)\,dx`, label: 'Improper integral (type 1)', key: true },
    { t: 'viz', id: 'improper', caption: R`Slide $b$ outward for different values of $p$. For $p > 1$ the area levels off at $\dfrac{1}{p-1}$; at $p = 1$ and below it keeps creeping upward forever.` },
    { t: 'formula', tex: R`\int_1^\infty \frac{dx}{x^p} \;\text{ converges } \iff p > 1 \quad \left(\text{value } \tfrac{1}{p-1}\right)`, label: 'The p-integral test', key: true },
    { t: 'callout', kind: 'insight', title: 'The knife edge at p = 1', html: R`$\dfrac{1}{x^2}$ and $\dfrac{1}{x}$ both shrink to zero, but $\int_1^\infty\dfrac{dx}{x} = \lim\ln b = \infty$ while $\int_1^\infty\dfrac{dx}{x^2} = 1$. Shrinking to zero is not enough; the area converges only if the function shrinks <i>fast enough</i>. This exact boundary will reappear for infinite series.` },

    { t: 'h', text: 'Infinite spikes and comparison' },
    { t: 'p', html: R`A second kind of improper integral has a finite interval but a vertical asymptote, like $\int_0^1\dfrac{dx}{\sqrt x}$. Again use a limit: integrate from $t$ to $1$ and let $t\to0^+$. Here $\int_t^1 x^{-1/2}\,dx = 2 - 2\sqrt t \to 2$. Near $0$ the rule flips: $\int_0^1\dfrac{dx}{x^p}$ converges exactly when $p < 1$. If the bad point is in the middle of the interval, split the integral there; both halves must converge.` },
    { t: 'formula', tex: R`\int_a^b f(x)\,dx = \lim_{t\to a^+}\int_t^b f(x)\,dx \quad (f \text{ blows up at } a)`, label: 'Improper integral (type 2)' },
    { t: 'callout', kind: 'tip', title: 'Comparison test', html: R`When you cannot find an antiderivative, compare. If $0 \le f \le g$ and $\int g$ converges, so does $\int f$ (smaller than finite). If $\int f$ diverges, so does $\int g$ (bigger than infinite). Example: $\dfrac{1}{x^2 + 1} < \dfrac{1}{x^2}$ shows $\int_1^\infty\dfrac{dx}{x^2+1}$ converges.` },
  ],
  checkpoints: [
    {
      q: R`Find $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '1/2',
      steps: [
        { title: 'Check the form', html: R`At $x = 0$: $\dfrac{1 - 1}{0} = \dfrac00$, so L'Hôpital applies.` },
        { title: 'First application', html: R`$$\lim_{x\to0}\frac{\sin x}{2x}$$ Still $\dfrac00$.` },
        { title: 'Second application', html: R`$$\lim_{x\to0}\frac{\cos x}{2} = \frac12$$` },
        { title: 'Sanity check', html: R`Near $0$, $\cos x \approx 1 - \dfrac{x^2}{2}$, so $\dfrac{1-\cos x}{x^2}\approx\dfrac12$. Consistent.` },
      ],
      explain: R`You may apply the rule repeatedly, as long as each new limit is still indeterminate.`,
    },
    {
      q: R`Evaluate $\displaystyle\int_1^\infty \frac{dx}{x^3}$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '1/2',
      steps: [
        { title: 'Write as a limit', html: R`$$\int_1^\infty x^{-3}\,dx = \lim_{b\to\infty}\int_1^b x^{-3}\,dx$$` },
        { title: 'Antidifferentiate', html: R`$$\int_1^b x^{-3}\,dx = \left[-\frac{1}{2x^2}\right]_1^b = \frac12 - \frac{1}{2b^2}$$` },
        { title: 'Take the limit', html: R`As $b \to \infty$, $\dfrac{1}{2b^2}\to 0$, leaving $\dfrac12$.` },
        { title: 'Check with the p-rule', html: R`$p = 3 > 1$, value $\dfrac{1}{p-1} = \dfrac12$.` },
      ],
      explain: R`A p-integral from 1 to infinity converges exactly when p > 1.`,
    },
    {
      q: R`Which of these improper integrals <b>converges</b>?`,
      type: 'mc',
      choices: [R`$\displaystyle\int_1^\infty \frac{dx}{x}$`, R`$\displaystyle\int_0^1 \frac{dx}{x^2}$`, R`$\displaystyle\int_1^\infty \frac{dx}{x^{1.01}}$`, R`$\displaystyle\int_0^\infty e^{x}\,dx$`],
      answer: 2,
      steps: [
        { title: 'Classify each', html: R`Two are type 1 p-integrals ($p = 1$ and $p = 1.01$), one is a type 2 integral with a spike at $0$, and one has a growing integrand.` },
        { title: 'Infinite intervals', html: R`From 1 to infinity, convergence needs $p > 1$: $p = 1$ diverges, $p = 1.01$ converges (to $\dfrac{1}{0.01} = 100$).` },
        { title: 'The spike', html: R`From 0 to 1, convergence needs $p < 1$. Here $p = 2$, so it diverges: $\int_t^1 x^{-2}\,dx = \dfrac1t - 1\to\infty$.` },
        { title: 'Growth', html: R`$e^x$ grows without bound, so its area to infinity certainly diverges.` },
      ],
      explain: R`Even $p = 1.01$ is just enough: the boundary is sharp at $p = 1$.`,
    },
    {
      q: R`Find $\displaystyle\lim_{x\to\infty}\left(1 + \frac{2}{x}\right)^{x}$. Give an exact value or a decimal.`,
      type: 'num',
      answer: 'e^2',
      steps: [
        { title: 'Identify the form', html: R`The base goes to $1$ and the exponent to $\infty$: a $1^\infty$ form. Take logs.` },
        { title: 'Rewrite', html: R`$$\ln y = x\ln\left(1+\frac2x\right) = \frac{\ln(1 + 2/x)}{1/x}\quad\left(\tfrac00\right)$$` },
        { title: "Apply L'Hôpital", html: R`$$\frac{\dfrac{-2/x^2}{1 + 2/x}}{-1/x^2} = \frac{2}{1 + 2/x}\to 2$$` },
        { title: 'Undo the log', html: R`$\ln y \to 2$, so $y \to e^2 \approx 7.389$.` },
      ],
      explain: R`For exponent forms, find the limit of the log, then exponentiate. In general $(1 + k/x)^x \to e^k$.`,
    },
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Sequences & Series                                               */
/* ------------------------------------------------------------------ */
CJ.addLesson({
  id: 'series',
  unit: 'calc2',
  title: 'Sequences & Series',
  tagline: 'Adding up infinitely many things',
  minutes: 20,
  summary: R`Sequences, partial sums, geometric and telescoping series, and the nth-term test for divergence.`,
  blocks: [
    { t: 'p', html: R`Walk halfway to a wall. Then half the remaining distance. Then half again. You take infinitely many steps, yet you clearly travel a finite distance: $\dfrac12 + \dfrac14 + \dfrac18 + \cdots = 1$. Making sense of such <span class="hl">infinite sums</span> is the goal of this lesson, and the payoff is enormous: by the end of the unit you will write $\sin x$, $e^x$ and more as infinite polynomials.` },
    { t: 'history', person: 'zeno', html: R`Around 450 BCE, Zeno of Elea posed paradoxes like this one to argue that motion is impossible: to cross a room you must complete infinitely many tasks. It took more than two thousand years, and the modern notion of a limit, to explain cleanly how infinitely many positive terms can add up to something finite.` },

    { t: 'h', text: 'Sequences' },
    { t: 'p', html: R`A <b>sequence</b> is an infinite list $a_1, a_2, a_3, \dots$, really just a function whose inputs are positive integers. It <b>converges</b> to $L$ if $a_n$ gets and stays arbitrarily close to $L$ as $n\to\infty$. All your limit tools carry over: for example $\dfrac{n}{n+1}\to 1$, $\left(\dfrac12\right)^n \to 0$, and $\dfrac{\ln n}{n}\to 0$ by L'Hôpital applied to $\dfrac{\ln x}{x}$.` },

    { t: 'h', text: 'Series and partial sums' },
    { t: 'p', html: R`A <b>series</b> $\sum a_n$ adds the terms of a sequence. We cannot add infinitely many numbers directly, so we add the first $N$ to get the <b>partial sum</b> $S_N$, then ask whether the partial sums approach a limit.` },
    { t: 'formula', tex: R`\sum_{n=1}^\infty a_n = \lim_{N\to\infty} S_N, \qquad S_N = a_1 + a_2 + \cdots + a_N`, label: 'Sum of a series', key: true },
    { t: 'callout', kind: 'insight', title: 'Two different sequences', html: R`Every series involves two sequences: the <b>terms</b> $a_n$ and the <b>partial sums</b> $S_N$. The series converges when the partial sums settle down. Keep them separate in your head; confusing them is the most common source of errors in this unit.` },
    { t: 'viz', id: 'partialSums', caption: R`Bars show the individual terms; the line tracks the partial sums. Compare the geometric series, whose line flattens quickly, with the harmonic series, whose line keeps climbing even though its bars shrink.` },

    { t: 'h', text: 'Geometric series' },
    { t: 'p', html: R`In a geometric series each term is the previous one times a fixed ratio $r$. There is a beautiful trick for its sum: $S_N - rS_N$ cancels every term except the first and the last, so $S_N = \dfrac{a(1 - r^N)}{1 - r}$. If $|r| < 1$, then $r^N \to 0$.` },
    { t: 'formula', tex: R`\sum_{n=0}^\infty a r^n = \frac{a}{1-r} \quad \text{for } |r| < 1 \;(\text{diverges if } |r| \ge 1)`, label: 'Geometric series', key: true },
    { t: 'viz', id: 'geometricSquare', caption: R`Each new piece fills half of what is left of the unit square. Press play and watch $\dfrac12 + \dfrac14 + \dfrac18 + \cdots$ fill the whole square, never overshooting.` },
    { t: 'example', title: 'A repeating decimal', problem: R`Write $0.\overline{36} = 0.363636\ldots$ as a fraction.`, steps: [
      R`$0.\overline{36} = \dfrac{36}{100} + \dfrac{36}{100^2} + \cdots$, geometric with $a = \dfrac{36}{100}$, $r = \dfrac{1}{100}$.`,
      R`$$\frac{a}{1-r} = \frac{36/100}{99/100} = \frac{36}{99} = \frac{4}{11}$$`,
    ], answer: R`$\dfrac{4}{11}$` },
    { t: 'callout', kind: 'tip', title: 'Find a and r', html: R`Write out the first few terms. $a$ is the <b>first term</b> (whatever the starting index), and $r$ is the ratio of any term to the one before it. For $\sum_{n=1}^\infty \dfrac{3}{2^n}$, the first term is $\dfrac32$ and $r = \dfrac12$, so the sum is $\dfrac{3/2}{1/2} = 3$.` },

    { t: 'h', text: 'Telescoping series' },
    { t: 'p', html: R`Some series collapse like a folding telescope: each term cancels part of the next. Partial fractions often reveals the structure.` },
    { t: 'example', title: 'Collapse', problem: R`Find $\displaystyle\sum_{n=1}^\infty \frac{1}{n(n+1)}$.`, steps: [
      R`Partial fractions: $\dfrac{1}{n(n+1)} = \dfrac1n - \dfrac{1}{n+1}$.`,
      R`$$S_N = \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots + \left(\tfrac1N - \tfrac1{N+1}\right) = 1 - \frac{1}{N+1}$$`,
      R`As $N\to\infty$, $S_N \to 1$.`,
    ], answer: R`$1$` },

    { t: 'h', text: 'The nth-term test for divergence' },
    { t: 'p', html: R`If the terms do not shrink to zero, you keep adding non-negligible amounts forever and the sum cannot settle. That gives a quick first check for any series.` },
    { t: 'formula', tex: R`\lim_{n\to\infty} a_n \ne 0 \;\Longrightarrow\; \sum a_n \text{ diverges}`, label: 'nth-term (divergence) test', key: true },
    { t: 'callout', kind: 'warn', title: 'It only works one way', html: R`If $a_n \to 0$, the test tells you <b>nothing</b>. The harmonic series $1 + \dfrac12 + \dfrac13 + \cdots$ has terms shrinking to zero, yet it diverges: group the terms as $\dfrac12$, $\dfrac13+\dfrac14 > \dfrac12$, $\dfrac15 + \cdots + \dfrac18 > \dfrac12$, and so on, adding at least $\dfrac12$ infinitely often.` },
    { t: 'history', person: 'euler', html: R`In 1734 the young Leonhard Euler stunned Europe by solving the Basel problem, which had defeated the Bernoullis: he showed that $1 + \dfrac14 + \dfrac19 + \dfrac1{16} + \cdots = \dfrac{\pi^2}{6}$. Nobody expected $\pi$, a number about circles, to appear in a sum of reciprocal squares.` },
  ],
  checkpoints: [
    {
      q: R`Find the sum $\displaystyle\sum_{n=0}^\infty 3\left(\frac14\right)^n$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '4',
      steps: [
        { title: 'Recognize the type', html: R`Constant ratio between terms: geometric. Terms: $3, \dfrac34, \dfrac{3}{16}, \dots$` },
        { title: 'Identify a and r', html: R`First term $a = 3$ (at $n = 0$), ratio $r = \dfrac14$. Since $|r| < 1$, it converges.` },
        { title: 'Apply the formula', html: R`$$\frac{a}{1 - r} = \frac{3}{3/4} = 4$$` },
      ],
      explain: R`Geometric series: first term over one minus the ratio, valid when |r| < 1.`,
    },
    {
      q: R`Find $\displaystyle\sum_{n=1}^\infty \left(\frac{1}{n} - \frac{1}{n+2}\right)$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '3/2',
      steps: [
        { title: 'Write out terms', html: R`$$\left(1 - \tfrac13\right) + \left(\tfrac12 - \tfrac14\right) + \left(\tfrac13 - \tfrac15\right) + \left(\tfrac14 - \tfrac16\right) + \cdots$$` },
        { title: 'Spot the cancellation', html: R`Each negative term cancels a positive term two steps later. Only $1$ and $\dfrac12$ never get cancelled.` },
        { title: 'Partial sum', html: R`$$S_N = 1 + \frac12 - \frac{1}{N+1} - \frac{1}{N+2}$$` },
        { title: 'Take the limit', html: R`The last two terms vanish, so the sum is $\dfrac32$.` },
      ],
      explain: R`In a telescoping series, find which terms survive the cancellation, then let N go to infinity.`,
    },
    {
      q: R`What can you conclude about $\displaystyle\sum_{n=1}^\infty \frac{n}{n+1}$?`,
      type: 'mc',
      choices: [R`It converges to $1$`, R`It diverges by the nth-term test`, R`It converges because $\dfrac{n}{n+1} < 1$`, R`The nth-term test is inconclusive`],
      answer: 1,
      steps: [
        { title: 'Check the terms', html: R`$$\lim_{n\to\infty}\frac{n}{n+1} = \lim\frac{1}{1 + 1/n} = 1$$` },
        { title: 'Apply the test', html: R`The terms approach $1$, not $0$. Adding numbers close to $1$ forever gives an infinite sum.` },
        { title: 'Avoid the traps', html: R`"Converges to 1" confuses the limit of the <i>terms</i> with the sum. Being less than $1$ is irrelevant: $1$ added forever is infinite.` },
      ],
      explain: R`Check that the terms go to zero first; if they do not, you are done: divergence.`,
    },
    {
      q: R`Find $\displaystyle\sum_{n=1}^\infty \frac{2^n + 3^n}{6^n}$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '3/2',
      steps: [
        { title: 'Split the fraction', html: R`$$\frac{2^n + 3^n}{6^n} = \left(\frac{2}{6}\right)^n + \left(\frac{3}{6}\right)^n = \left(\frac13\right)^n + \left(\frac12\right)^n$$` },
        { title: 'Two geometric series', html: R`Both converge (ratios less than 1), so you may add them separately.` },
        { title: 'Sum each (starting at n = 1)', html: R`$$\sum_{n=1}^\infty\left(\tfrac13\right)^n = \frac{1/3}{2/3} = \frac12,\qquad \sum_{n=1}^\infty\left(\tfrac12\right)^n = \frac{1/2}{1/2} = 1$$` },
        { title: 'Combine', html: R`$\dfrac12 + 1 = \dfrac32$.` },
      ],
      explain: R`Convergent series can be split and added term by term; remember the first term depends on the starting index.`,
    },
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Convergence Tests                                                */
/* ------------------------------------------------------------------ */
CJ.addLesson({
  id: 'convergence',
  unit: 'calc2',
  title: 'Convergence Tests',
  tagline: 'Does it settle, or run away?',
  minutes: 25,
  summary: R`The integral, p-series, comparison, limit comparison, alternating series, ratio and root tests, and absolute versus conditional convergence.`,
  blocks: [
    { t: 'p', html: R`For most series there is no neat formula for the sum. But often the more important question is simpler: <span class="hl">does it converge at all?</span> This lesson gives you a set of tests, each a lens that works well on certain shapes of series. The skill is learning to see which lens to pick.` },

    { t: 'h', text: 'The integral test and p-series' },
    { t: 'p', html: R`Draw the terms $a_n = f(n)$ as rectangles of width 1. If $f$ is positive and decreasing, the rectangles and the area under $f$ are trapped close together, so the series and the improper integral either both converge or both diverge. Remember the p-integrals from the last lesson? They give the most important benchmark family.` },
    { t: 'formula', tex: R`\sum_{n=1}^\infty \frac{1}{n^p} \;\text{ converges } \iff p > 1`, label: 'p-series test', key: true },
    { t: 'p', html: R`So $\sum\dfrac{1}{n^2}$ converges, while the harmonic series $\sum\dfrac1n$ and $\sum\dfrac{1}{\sqrt n}$ diverge. Note that the integral test tells you whether the series converges, but the integral value is <i>not</i> the sum of the series.` },

    { t: 'h', text: 'Comparison tests' },
    { t: 'p', html: R`Big series behave like their biggest parts. For large $n$, $\dfrac{1}{n^2 + 5}$ behaves like $\dfrac{1}{n^2}$ and $\dfrac{n+1}{n^3 - 2}$ behaves like $\dfrac{1}{n^2}$. Comparison tests make that intuition rigorous for series with positive terms.` },
    { t: 'list', items: [
      R`<b>Direct comparison:</b> if $0 \le a_n \le b_n$ and $\sum b_n$ converges, so does $\sum a_n$. If $\sum a_n$ diverges, so does $\sum b_n$.`,
      R`<b>Limit comparison:</b> if $\displaystyle\lim_{n\to\infty}\frac{a_n}{b_n} = c$ with $0 < c < \infty$, then $\sum a_n$ and $\sum b_n$ both converge or both diverge.`,
    ] },
    { t: 'callout', kind: 'tip', title: 'Find the dominant terms', html: R`For a rational expression in $n$, keep only the highest power on top and bottom: $\dfrac{3n^2 + n}{n^4 + 7}\sim\dfrac{3n^2}{n^4} = \dfrac{3}{n^2}$. Then limit-compare with $\dfrac{1}{n^2}$. Limit comparison is forgiving; you do not need to fuss with inequalities.` },

    { t: 'h', text: 'Alternating series' },
    { t: 'p', html: R`When signs alternate, the partial sums zigzag: step forward, step back a little less, forward a little less still. If the step sizes shrink to zero, the zigzag closes in on a limit.` },
    { t: 'formula', tex: R`\sum (-1)^{n} b_n \text{ converges if } b_{n+1} \le b_n \text{ and } b_n \to 0`, label: 'Alternating series test', key: true },
    { t: 'p', html: R`Bonus: the error after stopping at $S_N$ is at most the first omitted term, $|S - S_N| \le b_{N+1}$. The alternating harmonic series $1 - \dfrac12 + \dfrac13 - \cdots$ converges (to $\ln 2$), even though the harmonic series does not.` },
    { t: 'viz', id: 'partialSums', caption: R`Select the alternating harmonic series: the partial sums zigzag ever more tightly around $\ln 2 \approx 0.693$. Then switch to the plain harmonic series and watch it drift upward without bound.` },

    { t: 'h', text: 'Absolute and conditional convergence' },
    { t: 'p', html: R`If $\sum|a_n|$ converges, the series is <b>absolutely convergent</b>, and the original series converges too. If $\sum a_n$ converges but $\sum|a_n|$ does not, it is <b>conditionally convergent</b>: it relies on cancellation between signs. The alternating harmonic series is the classic example.` },
    { t: 'callout', kind: 'insight', title: 'Order matters (sometimes)', html: R`Riemann proved a startling fact: the terms of a conditionally convergent series can be rearranged to sum to <i>any</i> number you like, or to diverge. Absolutely convergent series are safe; any rearrangement gives the same sum.` },
    { t: 'history', person: 'cauchy', html: R`Eighteenth-century mathematicians, Euler included, manipulated infinite series freely, sometimes producing paradoxes. In his 1821 <i>Cours d'analyse</i>, Augustin-Louis Cauchy insisted that a series has a sum only if its partial sums approach a limit, and he proved tests for convergence, including the root test and a form of the ratio test. This put series on firm ground.` },

    { t: 'h', text: 'Ratio and root tests' },
    { t: 'p', html: R`These tests ask: does the series eventually behave like a geometric series? Compute the long-run ratio of consecutive terms (or the $n$th root of the terms). If that number is less than 1, the terms shrink at least as fast as a convergent geometric series.` },
    { t: 'formula', tex: R`L = \lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right| \quad\text{or}\quad L = \lim_{n\to\infty}\sqrt[n]{|a_n|}: \;\; L<1 \text{ converges absolutely, } L>1 \text{ diverges, } L=1 \text{ inconclusive}`, label: 'Ratio and root tests', key: true },
    { t: 'p', html: R`Use the ratio test for factorials and exponentials like $\dfrac{n!}{5^n}$ or $\dfrac{n^3}{2^n}$. Use the root test when the whole term is raised to the $n$th power, like $\left(\dfrac{n}{2n+1}\right)^n$. Both are useless ($L = 1$) for p-series and other rational functions of $n$.` },

    { t: 'h', text: 'Choosing a test' },
    { t: 'viz', id: 'testChooser', caption: R`Answer yes/no questions about a series and follow the flowchart to the test most likely to work. Try $\sum\dfrac{n!}{n^n}$, $\sum\dfrac{(-1)^n}{\sqrt n}$, and $\sum\dfrac{1}{n^2+1}$.` },
    { t: 'example', title: 'Ratio test with a factorial', problem: R`Does $\displaystyle\sum_{n=1}^\infty\frac{5^n}{n!}$ converge?`, steps: [
      R`Factorial present: use the ratio test.`,
      R`$$\frac{a_{n+1}}{a_n} = \frac{5^{n+1}}{(n+1)!}\cdot\frac{n!}{5^n} = \frac{5}{n+1}$$`,
      R`$\displaystyle\lim_{n\to\infty}\frac{5}{n+1} = 0 < 1$, so the series converges (absolutely).`,
    ], answer: R`Converges (in fact to $e^5 - 1$)` },
    { t: 'example', title: 'Limit comparison', problem: R`Does $\displaystyle\sum_{n=1}^\infty\frac{n+1}{n^2+3}$ converge?`, steps: [
      R`Dominant terms: $\dfrac{n}{n^2} = \dfrac1n$. Compare with the harmonic series.`,
      R`$$\lim_{n\to\infty}\frac{(n+1)/(n^2+3)}{1/n} = \lim\frac{n^2 + n}{n^2 + 3} = 1$$`,
      R`$0 < 1 < \infty$ and $\sum\dfrac1n$ diverges, so this series diverges too.`,
    ], answer: R`Diverges` },
  ],
  checkpoints: [
    {
      q: R`Which of these series converges?`,
      type: 'mc',
      choices: [R`$\displaystyle\sum_{n=1}^\infty \frac{1}{\sqrt n}$`, R`$\displaystyle\sum_{n=1}^\infty \frac{1}{n}$`, R`$\displaystyle\sum_{n=1}^\infty \frac{n}{n^2+1}$`, R`$\displaystyle\sum_{n=1}^\infty \frac{1}{n\sqrt n}$`],
      answer: 3,
      steps: [
        { title: 'Rewrite as powers', html: R`$\dfrac{1}{\sqrt n} = \dfrac{1}{n^{1/2}}$ and $\dfrac{1}{n\sqrt n} = \dfrac{1}{n^{3/2}}$.` },
        { title: 'p-series rule', html: R`$\sum\dfrac{1}{n^p}$ converges only when $p > 1$. So $p = \dfrac12$ and $p = 1$ diverge, while $p = \dfrac32$ converges.` },
        { title: 'The disguised one', html: R`$\dfrac{n}{n^2+1}\sim\dfrac{1}{n}$; limit comparison with the harmonic series shows it diverges.` },
        { title: 'Answer', html: R`Only $\sum\dfrac{1}{n^{3/2}}$ converges.` },
      ],
      explain: R`Reduce to a p-series benchmark: the exponent must beat 1.`,
    },
    {
      q: R`For $\displaystyle\sum_{n=1}^\infty\frac{n^2}{3^n}$, compute the ratio-test limit $L = \lim\left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '1/3',
      steps: [
        { title: 'Set up the ratio', html: R`$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^2}{3^{n+1}}\cdot\frac{3^n}{n^2}$$` },
        { title: 'Simplify', html: R`$$= \frac13\left(\frac{n+1}{n}\right)^2 = \frac13\left(1 + \frac1n\right)^2$$` },
        { title: 'Take the limit', html: R`As $n\to\infty$, $\left(1 + \dfrac1n\right)^2\to1$, so $L = \dfrac13$.` },
        { title: 'Conclude', html: R`$L = \dfrac13 < 1$, so the series converges absolutely. The polynomial $n^2$ cannot fight off the exponential $3^n$.` },
      ],
      explain: R`In ratio tests, polynomial factors tend to 1 and exponential factors decide the outcome.`,
    },
    {
      q: R`Classify $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n}$.`,
      type: 'mc',
      choices: [R`Absolutely convergent`, R`Conditionally convergent`, R`Divergent`],
      answer: 1,
      steps: [
        { title: 'Test absolute convergence', html: R`$\sum\left|\dfrac{(-1)^{n+1}}{n}\right| = \sum\dfrac1n$, the harmonic series, which diverges. So it is not absolutely convergent.` },
        { title: 'Alternating series test', html: R`$b_n = \dfrac1n$ is decreasing and $b_n\to0$, so the alternating series converges.` },
        { title: 'Classify', html: R`Converges, but not absolutely: <b>conditionally convergent</b>. (Its sum is $\ln 2$.)` },
      ],
      explain: R`Check |a_n| first; if that diverges, see whether alternating signs rescue it.`,
    },
    {
      q: R`For $\displaystyle\sum_{n=1}^\infty\frac{n!}{n^n}$, compute the ratio-test limit $L$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '1/e',
      steps: [
        { title: 'Set up', html: R`$$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{n!}$$` },
        { title: 'Cancel', html: R`$(n+1)!/n! = n+1$, which cancels one factor of $(n+1)^{n+1}$: $$\frac{a_{n+1}}{a_n} = \frac{n^n}{(n+1)^n} = \left(\frac{n}{n+1}\right)^n$$` },
        { title: 'Recognize a famous limit', html: R`$$\left(\frac{n}{n+1}\right)^n = \frac{1}{\left(1 + \frac1n\right)^n}\to\frac1e$$` },
        { title: 'Conclude', html: R`$L = \dfrac1e\approx0.368 < 1$, so the series converges.` },
      ],
      explain: R`n^n grows even faster than n!, and the ratio test quantifies exactly how much faster.`,
    },
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Power & Taylor Series                                            */
/* ------------------------------------------------------------------ */
CJ.addLesson({
  id: 'taylor',
  unit: 'calc2',
  title: 'Power & Taylor Series',
  tagline: 'Functions as infinite polynomials',
  minutes: 25,
  summary: R`Power series, radius and interval of convergence, Taylor and Maclaurin series, and how accurate a Taylor polynomial is.`,
  blocks: [
    { t: 'p', html: R`Polynomials are the friendliest functions there are: easy to evaluate, differentiate and integrate. What if <i>every</i> nice function were secretly a polynomial, just one with infinitely many terms? That is the astonishing idea behind Taylor series, and it is how calculators actually compute $\sin$, $e^x$ and $\ln$.` },

    { t: 'h', text: 'Power series' },
    { t: 'p', html: R`A <b>power series</b> centered at $a$ looks like $\sum c_n (x - a)^n$. For each $x$ it is just a number series, which may or may not converge. You have already met one: the geometric series $\sum x^n = \dfrac{1}{1-x}$ converges exactly when $|x| < 1$.` },
    { t: 'formula', tex: R`\sum_{n=0}^\infty c_n (x-a)^n \text{ converges for } |x - a| < R \text{ and diverges for } |x - a| > R`, label: 'Radius of convergence R', key: true },
    { t: 'p', html: R`Every power series converges on an interval centered at $a$, with radius $R$ (possibly $0$ or $\infty$). Find $R$ with the ratio test; then test the two endpoints separately, because the ratio test gives $L = 1$ there.` },
    { t: 'example', title: 'Interval of convergence', problem: R`Find the interval of convergence of $\displaystyle\sum_{n=1}^\infty\frac{x^n}{n}$.`, steps: [
      R`Ratio test: $\left|\dfrac{x^{n+1}}{n+1}\cdot\dfrac{n}{x^n}\right| = |x|\dfrac{n}{n+1}\to|x|$. Need $|x| < 1$, so $R = 1$.`,
      R`At $x = 1$: $\sum\dfrac1n$, the harmonic series, diverges.`,
      R`At $x = -1$: $\sum\dfrac{(-1)^n}{n}$ converges by the alternating series test.`,
    ], answer: R`$[-1,\,1)$` },
    { t: 'callout', kind: 'tip', title: 'Calculus inside the radius', html: R`Within its radius, a power series can be differentiated and integrated term by term. Integrating $\dfrac{1}{1+x^2} = 1 - x^2 + x^4 - \cdots$ gives $\arctan x = x - \dfrac{x^3}{3} + \dfrac{x^5}{5} - \cdots$. Substituting and multiplying works too: replace $x$ by $-x^2$, or multiply by $x$.` },

    { t: 'h', text: 'Taylor and Maclaurin series' },
    { t: 'p', html: R`Suppose $f(x) = c_0 + c_1(x - a) + c_2(x-a)^2 + \cdots$. Plug in $x = a$: $c_0 = f(a)$. Differentiate and plug in: $c_1 = f'(a)$. Differentiate again: $2c_2 = f''(a)$. In general $n!\,c_n = f^{(n)}(a)$. The coefficients are forced: each matches one more derivative of $f$ at the center.` },
    { t: 'formula', tex: R`f(x) = \sum_{n=0}^\infty \frac{f^{(n)}(a)}{n!}(x-a)^n`, label: 'Taylor series (Maclaurin series when a = 0)', key: true },
    { t: 'viz', id: 'taylor', caption: R`Increase the degree and watch the polynomial wrap itself around the curve, starting at the center and spreading outward. For $\ln(1+x)$ and $\dfrac{1}{1-x}$, notice that no degree helps past the radius of convergence.` },
    { t: 'h', text: 'The series to know by heart' },
    { t: 'formula', tex: R`e^x = \sum_{n=0}^\infty\frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots \quad (\text{all } x)`, label: 'Maclaurin series of e^x', key: true },
    { t: 'formula', tex: R`\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots, \qquad \cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots \quad (\text{all } x)`, label: 'Maclaurin series of sin and cos', key: true },
    { t: 'formula', tex: R`\frac{1}{1-x} = \sum_{n=0}^\infty x^n, \qquad \ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots \quad (|x| < 1)`, label: 'Geometric and logarithm series' },
    { t: 'callout', kind: 'insight', title: 'Patterns in the series', html: R`$\sin$ is odd, so only odd powers appear; $\cos$ is even, so only even powers. Differentiate the series for $\sin x$ term by term and you get the series for $\cos x$. Everything you know about these functions is encoded in their coefficients.` },
    { t: 'example', title: 'Build a series by substitution', problem: R`Find the Maclaurin series of $e^{-x^2}$ and use it to estimate $\int_0^1 e^{-x^2}\,dx$.`, steps: [
      R`Replace $x$ by $-x^2$ in the series for $e^x$: $$e^{-x^2} = 1 - x^2 + \frac{x^4}{2!} - \frac{x^6}{3!} + \cdots$$`,
      R`Integrate term by term from $0$ to $1$: $$1 - \frac13 + \frac{1}{10} - \frac{1}{42} + \frac{1}{216} - \cdots$$`,
      R`Stopping after five terms gives $\approx 0.7475$; the alternating series bound says the error is below the next term, $\dfrac{1}{1320}$.`,
    ], answer: R`$\approx 0.747$` },
    { t: 'history', person: 'madhava', html: R`Around 1400, Madhava of Sangamagrama, founder of the Kerala school in southern India, discovered infinite series for sine, cosine and arctangent, including $\dfrac{\pi}{4} = 1 - \dfrac13 + \dfrac15 - \cdots$. His results were recorded by later students of the school and predate the European discovery of the same series by roughly 250 years.` },
    { t: 'history', person: 'taylor', html: R`Brook Taylor published the general formula in 1715 in <i>Methodus Incrementorum</i>. Colin Maclaurin used the special case centered at $0$ heavily in his 1742 <i>Treatise of Fluxions</i>, which is why it carries his name. Neither worried much about convergence; that rigor came a century later.` },

    { t: 'h', text: 'How good is the approximation?' },
    { t: 'p', html: R`Cutting the series off after degree $n$ gives the <b>Taylor polynomial</b> $T_n(x)$. Lagrange found a clean bound for the leftover error: it looks just like the next term of the series, but with the derivative evaluated at some unknown point between $a$ and $x$.` },
    { t: 'formula', tex: R`|f(x) - T_n(x)| \le \frac{M}{(n+1)!}|x - a|^{n+1}, \quad M = \max\left|f^{(n+1)}\right| \text{ between } a \text{ and } x`, label: 'Lagrange error bound', key: true },
    { t: 'callout', kind: 'warn', title: 'The radius is not optional', html: R`Outside the interval of convergence, adding more terms makes things <i>worse</i>. The series for $\ln(1+x)$ is useless at $x = 2$ even though $\ln 3$ is perfectly well defined. Always state where a series is valid.` },
  ],
  checkpoints: [
    {
      q: R`Find the radius of convergence of $\displaystyle\sum_{n=1}^\infty\frac{x^n}{n\,3^n}$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '3',
      steps: [
        { title: 'Use the ratio test', html: R`$$\left|\frac{a_{n+1}}{a_n}\right| = \left|\frac{x^{n+1}}{(n+1)3^{n+1}}\cdot\frac{n\,3^n}{x^n}\right| = \frac{|x|}{3}\cdot\frac{n}{n+1}$$` },
        { title: 'Take the limit', html: R`$\dfrac{n}{n+1}\to1$, so $L = \dfrac{|x|}{3}$.` },
        { title: 'Require L < 1', html: R`$\dfrac{|x|}{3} < 1 \iff |x| < 3$, so $R = 3$.` },
        { title: 'Endpoints (bonus)', html: R`At $x = 3$ it becomes $\sum\dfrac1n$ (diverges); at $x = -3$, $\sum\dfrac{(-1)^n}{n}$ (converges). Interval: $[-3, 3)$.` },
      ],
      explain: R`The ratio test gives a condition |x - a| < R; the endpoints need separate tests.`,
    },
    {
      q: R`Find the degree-3 Maclaurin polynomial of $e^{2x}$. Enter your answer in terms of $x$, e.g. <code>1 + x + x^2/2</code>.`,
      type: 'expr',
      answer: '1+2x+2x^2+4x^3/3',
      vars: ['x'],
      domain: [-1, 1],
      steps: [
        { title: 'Start from a known series', html: R`$e^u = 1 + u + \dfrac{u^2}{2!} + \dfrac{u^3}{3!} + \cdots$` },
        { title: 'Substitute u = 2x', html: R`$$e^{2x} = 1 + 2x + \frac{(2x)^2}{2} + \frac{(2x)^3}{6} + \cdots$$` },
        { title: 'Simplify', html: R`$\dfrac{4x^2}{2} = 2x^2$ and $\dfrac{8x^3}{6} = \dfrac43x^3$.` },
        { title: 'Answer', html: R`$$T_3(x) = 1 + 2x + 2x^2 + \frac43 x^3$$ (Check: $f^{(n)}(0) = 2^n$, so $c_n = \dfrac{2^n}{n!}$.)` },
      ],
      explain: R`Substituting into a known series is far faster than computing derivatives.`,
    },
    {
      q: R`Which is the Maclaurin series of $\cos x$?`,
      type: 'mc',
      choices: [R`$x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots$`, R`$1 + \dfrac{x^2}{2!} + \dfrac{x^4}{4!} + \cdots$`, R`$1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots$`, R`$1 - x + x^2 - x^3 + \cdots$`],
      answer: 2,
      steps: [
        { title: 'Value at 0', html: R`$\cos 0 = 1$, so the constant term is $1$. That rules out the first choice (which is $\sin x$).` },
        { title: 'Symmetry', html: R`$\cos$ is even, so only even powers appear. That rules out the last choice (which is $\dfrac{1}{1+x}$).` },
        { title: 'Signs', html: R`$\cos''(0) = -\cos 0 = -1$, so the $x^2$ coefficient is $-\dfrac{1}{2!}$. Signs alternate.` },
        { title: 'Answer', html: R`$1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots$. (The all-plus version is $\cosh x$.)` },
      ],
      explain: R`Use the value at 0, symmetry, and the sign of the second derivative to identify a series quickly.`,
    },
    {
      q: R`Find the exact sum $\displaystyle\sum_{n=0}^\infty\frac{(-1)^n}{(2n+1)!}\left(\frac{\pi}{3}\right)^{2n+1}$. Give an exact value or a decimal.`,
      type: 'num',
      answer: 'sqrt(3)/2',
      steps: [
        { title: 'Look at the structure', html: R`Odd powers $x^{2n+1}$, odd factorials, alternating signs: this is exactly the sine series.` },
        { title: 'Match', html: R`$$\sin x = \sum_{n=0}^\infty\frac{(-1)^n x^{2n+1}}{(2n+1)!}\quad\text{with } x = \frac{\pi}{3}$$` },
        { title: 'Evaluate', html: R`$$\sin\frac{\pi}{3} = \frac{\sqrt3}{2}\approx0.866$$` },
      ],
      explain: R`Recognizing a known Taylor series lets you sum series that look hopeless.`,
    },
  ],
});

/* ------------------------------------------------------------------ */
/* 7. Parametric & Polar Curves                                        */
/* ------------------------------------------------------------------ */
CJ.addLesson({
  id: 'parametric',
  unit: 'calc2',
  title: 'Parametric & Polar Curves',
  tagline: 'Curves in motion and in rotation',
  minutes: 22,
  summary: R`Describe curves by a moving point or by angle and distance, and compute slopes, arc lengths and areas for them.`,
  blocks: [
    { t: 'p', html: R`So far every curve has been a graph $y = f(x)$: one output per input. But a bug crawling around a circle, or a point on a rolling wheel, traces paths that loop and cross themselves. To describe them we add a third variable, <span class="hl">time</span>, and track $x$ and $y$ separately.` },

    { t: 'h', text: 'Parametric curves' },
    { t: 'p', html: R`A <b>parametric curve</b> is a pair of functions $x = x(t)$, $y = y(t)$. As $t$ runs through an interval, the point $(x(t), y(t))$ traces the curve, with a direction built in. For example $x = \cos t$, $y = \sin t$, $0\le t\le 2\pi$ traces the unit circle once counterclockwise. To find an ordinary equation, eliminate $t$: here $x^2 + y^2 = 1$.` },
    { t: 'viz', id: 'cycloid', caption: R`A wheel rolls along the ground; a point on its rim traces a cycloid, $x = r(t - \sin t)$, $y = r(1 - \cos t)$. Watch the velocity vector: it vanishes each time the point touches the ground.` },
    { t: 'history', person: 'bernoulli', html: R`In 1696 Johann Bernoulli challenged the mathematicians of Europe: along what curve does a bead slide, under gravity, from one point to a lower one in the shortest time? The answer, found by Johann, his brother Jakob, Leibniz, L'Hôpital and an anonymous Newton, is an upside-down cycloid. Bernoulli said he recognized Newton's solution "as the lion by its claw."` },

    { t: 'h', text: 'Slopes and arc length' },
    { t: 'p', html: R`The slope of the curve is rise over run. In time $dt$, the point rises $dy = y'(t)\,dt$ and runs $dx = x'(t)\,dt$, so the $dt$ cancels. Horizontal tangents occur where $y'(t) = 0$ (with $x'(t)\ne0$); vertical tangents where $x'(t) = 0$.` },
    { t: 'formula', tex: R`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \qquad \frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt}`, label: 'Parametric derivatives', key: true },
    { t: 'callout', kind: 'warn', title: 'The second derivative trap', html: R`$\dfrac{d^2y}{dx^2}$ is <b>not</b> $\dfrac{y''(t)}{x''(t)}$. Differentiate $\dfrac{dy}{dx}$ with respect to $t$, then divide by $\dfrac{dx}{dt}$ again.` },
    { t: 'p', html: R`Arc length uses the same Pythagorean idea as before: a tiny step has length $\sqrt{dx^2 + dy^2}$. Pulling out $dt$ gives the speed $\sqrt{x'(t)^2 + y'(t)^2}$ times $dt$, so length is the integral of speed.` },
    { t: 'formula', tex: R`L = \int_\alpha^\beta \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`, label: 'Parametric arc length', key: true },
    { t: 'example', title: 'One arch of a cycloid', problem: R`Find the length of one arch of $x = t - \sin t$, $y = 1 - \cos t$, $0 \le t \le 2\pi$.`, steps: [
      R`$x' = 1 - \cos t$, $y' = \sin t$, so $(x')^2 + (y')^2 = 1 - 2\cos t + \cos^2 t + \sin^2 t = 2 - 2\cos t$.`,
      R`Use $1 - \cos t = 2\sin^2\dfrac t2$: the speed is $\sqrt{4\sin^2\dfrac t2} = 2\sin\dfrac t2$ (positive on $[0, 2\pi]$).`,
      R`$$L = \int_0^{2\pi}2\sin\frac t2\,dt = \Big[-4\cos\frac t2\Big]_0^{2\pi} = 4 + 4 = 8$$`,
    ], answer: R`$8$ (for a wheel of radius $r$, one arch has length $8r$)` },

    { t: 'h', text: 'Polar coordinates' },
    { t: 'p', html: R`Instead of "over $x$, up $y$," describe a point by "turn to angle $\theta$, walk out distance $r$." Circles centered at the origin become $r = $ constant, and spirals and flowers that are hopeless in $x$ and $y$ become one-line formulas.` },
    { t: 'formula', tex: R`x = r\cos\theta,\quad y = r\sin\theta, \qquad r^2 = x^2 + y^2,\quad \tan\theta = \frac{y}{x}`, label: 'Polar to Cartesian conversion', key: true },
    { t: 'example', title: 'Convert a polar equation', problem: R`Identify the curve $r = 4\cos\theta$.`, steps: [
      R`Multiply by $r$ to create recognizable pieces: $r^2 = 4r\cos\theta$.`,
      R`Substitute: $x^2 + y^2 = 4x$.`,
      R`Complete the square: $(x - 2)^2 + y^2 = 4$.`,
    ], answer: R`A circle of radius 2 centered at $(2, 0)$` },
    { t: 'viz', id: 'polar', caption: R`Pick a rose, cardioid, limaçon or spiral and watch the ray sweep around as $\theta$ grows, drawing the curve. Turn on the area sweep to see the thin wedges that add up to the enclosed area.` },
    { t: 'callout', kind: 'tip', title: 'Reading polar graphs', html: R`For roses $r = \cos(k\theta)$: $k$ odd gives $k$ petals, $k$ even gives $2k$. A negative $r$ means walking backwards, landing in the opposite direction. To find the slope of a polar curve, treat it as parametric: $x = r(\theta)\cos\theta$, $y = r(\theta)\sin\theta$.` },

    { t: 'h', text: 'Area in polar coordinates' },
    { t: 'p', html: R`In polar coordinates the natural slice is not a rectangle but a thin pie wedge. A sector of radius $r$ and angle $d\theta$ has area $\dfrac12 r^2\,d\theta$ (the fraction $\dfrac{d\theta}{2\pi}$ of a full disk $\pi r^2$). Add up the wedges.` },
    { t: 'formula', tex: R`A = \frac12\int_\alpha^\beta r(\theta)^2\,d\theta`, label: 'Polar area', key: true },
    { t: 'example', title: 'One petal', problem: R`Find the area of one petal of the rose $r = \cos 2\theta$.`, steps: [
      R`One petal runs between consecutive zeros of $\cos 2\theta$: $\theta = -\dfrac\pi4$ to $\dfrac\pi4$.`,
      R`$$A = \frac12\int_{-\pi/4}^{\pi/4}\cos^2 2\theta\,d\theta = \frac12\int_{-\pi/4}^{\pi/4}\frac{1 + \cos4\theta}{2}\,d\theta$$`,
      R`$$= \frac14\left[\theta + \frac{\sin 4\theta}{4}\right]_{-\pi/4}^{\pi/4} = \frac14\cdot\frac{\pi}{2} = \frac{\pi}{8}$$`,
    ], answer: R`$\dfrac{\pi}{8}$` },
    { t: 'history', person: 'agnesi', html: R`Maria Gaetana Agnesi's 1748 <i>Instituzioni analitiche</i> was one of the first comprehensive calculus textbooks and was translated into English and French. It discussed a curve now called the "witch of Agnesi," $y = \dfrac{8a^3}{x^2 + 4a^2}$, which has the parametrization $x = 2at$, $y = \dfrac{2a}{1+t^2}$. The odd name comes from a mistranslation of the Italian <i>versiera</i>, "curve that turns."` },
  ],
  checkpoints: [
    {
      q: R`For the curve $x = t^2$, $y = t^3$, find $\dfrac{dy}{dx}$ as a function of $t$ (for $t \ne 0$). Enter your answer in terms of $t$, e.g. <code>2t + 1</code>.`,
      type: 'expr',
      answer: '3t/2',
      vars: ['t'],
      domain: [0.5, 3],
      steps: [
        { title: 'Differentiate each coordinate', html: R`$\dfrac{dx}{dt} = 2t$ and $\dfrac{dy}{dt} = 3t^2$.` },
        { title: 'Divide', html: R`$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{3t^2}{2t}$$` },
        { title: 'Simplify', html: R`$$\frac{dy}{dx} = \frac{3t}{2}$$ At $t = 0$ both derivatives vanish, which is why this curve has a sharp cusp there.` },
      ],
      explain: R`Parametric slope: divide dy/dt by dx/dt; no need to eliminate t.`,
    },
    {
      q: R`Find the length of the curve $x = t$, $y = \dfrac23 t^{3/2}$ for $0 \le t \le 3$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '14/3',
      steps: [
        { title: 'Derivatives', html: R`$x'(t) = 1$, $y'(t) = \dfrac23\cdot\dfrac32 t^{1/2} = \sqrt t$.` },
        { title: 'Speed', html: R`$$\sqrt{(x')^2 + (y')^2} = \sqrt{1 + t}$$` },
        { title: 'Integrate', html: R`$$L = \int_0^3\sqrt{1+t}\,dt = \left[\frac23(1+t)^{3/2}\right]_0^3$$` },
        { title: 'Evaluate', html: R`$$\frac23\left(4^{3/2} - 1\right) = \frac23(8 - 1) = \frac{14}{3}\approx4.667$$` },
      ],
      explain: R`Arc length is the integral of speed.`,
    },
    {
      q: R`Which Cartesian equation describes the polar curve $r = 2\sin\theta$?`,
      type: 'mc',
      choices: [R`$x^2 + (y-1)^2 = 1$`, R`$(x-1)^2 + y^2 = 1$`, R`$x^2 + y^2 = 2$`, R`$y = 2x$`],
      answer: 0,
      steps: [
        { title: 'Multiply by r', html: R`$r^2 = 2r\sin\theta$ creates the combinations we can convert.` },
        { title: 'Convert', html: R`Use $r^2 = x^2 + y^2$ and $r\sin\theta = y$: $$x^2 + y^2 = 2y$$` },
        { title: 'Complete the square', html: R`$x^2 + y^2 - 2y + 1 = 1$, so $x^2 + (y-1)^2 = 1$.` },
        { title: 'Interpret', html: R`A circle of radius 1 centered at $(0,1)$, sitting on top of the origin. ($r = 2\cos\theta$ would give the one centered at $(1,0)$.)` },
      ],
      explain: R`Multiplying by r is the standard trick for converting r = a sin(theta) or r = a cos(theta).`,
    },
    {
      q: R`Find the area enclosed by the cardioid $r = 1 + \cos\theta$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '3*pi/2',
      steps: [
        { title: 'Set up', html: R`The cardioid is traced once for $0\le\theta\le2\pi$: $$A = \frac12\int_0^{2\pi}(1 + \cos\theta)^2\,d\theta$$` },
        { title: 'Expand', html: R`$(1 + \cos\theta)^2 = 1 + 2\cos\theta + \cos^2\theta$, and $\cos^2\theta = \dfrac{1 + \cos2\theta}{2}$.` },
        { title: 'Integrate over a full turn', html: R`Over $[0, 2\pi]$: $\int 1 = 2\pi$, $\int 2\cos\theta = 0$, $\int\cos^2\theta = \pi$. Total: $3\pi$.` },
        { title: 'Halve', html: R`$$A = \frac12\cdot3\pi = \frac{3\pi}{2}\approx4.712$$` },
      ],
      explain: R`Polar area adds wedges: one half times r squared, integrated over the angle that traces the curve once.`,
    },
  ],
});
