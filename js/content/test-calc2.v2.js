/* Calculus II — cumulative unit test, version B. */
import { CJ, R } from '../core.js';

CJ.addTest('calc2', {
  title: 'Calculus II — Unit Test',
  intro: R`A cumulative exam covering every Calc II lesson: techniques of integration, area and volume, L'Hôpital's rule and improper integrals, sequences and series, convergence tests, Taylor series, and parametric and polar curves. Show your work on paper as you would on a real exam.`,
  minutes: 75,
  problems: [
    /* ---------- Integration techniques ---------- */
    {
      lesson: 'techniques',
      q: R`Evaluate $\displaystyle\int_0^1 x e^{2x}\,dx$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '(e^2+1)/4',
      steps: [
        { title: 'Choose u (LIATE)', html: R`Algebraic before exponential: $u = x$, $dv = e^{2x}\,dx$, so $du = dx$, $v = \dfrac12e^{2x}$.` },
        { title: 'Integrate by parts', html: R`$$\int xe^{2x}\,dx = \frac x2e^{2x} - \int\frac12e^{2x}\,dx = \frac x2e^{2x} - \frac14e^{2x} + C$$` },
        { title: 'Evaluate', html: R`$$\left[\frac x2e^{2x} - \frac14e^{2x}\right]_0^1 = \left(\frac{e^2}{2} - \frac{e^2}{4}\right) - \left(0 - \frac14\right) = \frac{e^2 + 1}{4}\approx2.097$$` },
      ],
      explain: R`Parts lowers the power of x while the exponential just keeps integrating.`,
    },
    {
      lesson: 'techniques',
      q: R`Find an antiderivative of $\arctan x$ (use $C = 0$). Enter your answer in terms of $x$, e.g. <code>x^2 + ln(x)</code>.`,
      type: 'expr',
      answer: 'x*arctan(x)-ln(1+x^2)/2',
      vars: ['x'],
      domain: [0.5, 4],
      steps: [
        { title: 'The hidden dv', html: R`Write $\int\arctan x\,dx = \int\arctan x\cdot1\,dx$. Take $u = \arctan x$ (I comes first), $dv = dx$.` },
        { title: 'Pieces', html: R`$du = \dfrac{1}{1+x^2}\,dx$, $v = x$.` },
        { title: 'Parts', html: R`$$\int\arctan x\,dx = x\arctan x - \int\frac{x}{1+x^2}\,dx$$` },
        { title: 'Finish with u-sub', html: R`With $w = 1 + x^2$: $\int\dfrac{x}{1+x^2}\,dx = \dfrac12\ln(1+x^2)$, so the answer is $x\arctan x - \dfrac12\ln(1+x^2) + C$.` },
      ],
      explain: R`An inverse trig function alone: let dv = dx and differentiate the inverse trig away.`,
    },
    {
      lesson: 'techniques',
      q: R`Which substitution is best for $\displaystyle\int\frac{dx}{x^2\sqrt{x^2-9}}$?`,
      type: 'mc',
      choices: [R`$x = 3\sec\theta$`, R`$x = 3\sin\theta$`, R`$x = 3\tan\theta$`, R`$u = x^2 - 9$`],
      answer: 0,
      steps: [
        { title: 'Spot the pattern', html: R`The radical is $\sqrt{x^2 - a^2}$ with $a = 3$.` },
        { title: 'Match an identity', html: R`$\sec^2\theta - 1 = \tan^2\theta$, so $x = 3\sec\theta$ gives $\sqrt{9\sec^2\theta - 9} = 3\tan\theta$.` },
        { title: 'Why not the others?', html: R`$3\sin\theta$ fits $\sqrt{9 - x^2}$; $3\tan\theta$ fits $\sqrt{x^2 + 9}$; $u = x^2 - 9$ needs an $x\,dx$ in the numerator, which is missing.` },
      ],
      explain: R`a² − x² → sin, a² + x² → tan, x² − a² → sec.`,
    },
    {
      lesson: 'techniques',
      q: R`Evaluate $\displaystyle\int_0^1\frac{3x+5}{(x+1)(x+3)}\,dx$. Give an exact value or a decimal.`,
      type: 'num',
      answer: 'ln(32/9)',
      steps: [
        { title: 'Partial fractions', html: R`$\dfrac{3x+5}{(x+1)(x+3)} = \dfrac{A}{x+1} + \dfrac{B}{x+3}$, so $3x + 5 = A(x+3) + B(x+1)$.` },
        { title: 'Cover-up', html: R`$x = -1$: $2 = 2A$, so $A = 1$. $x = -3$: $-4 = -2B$, so $B = 2$.` },
        { title: 'Integrate', html: R`$$\Big[\ln(x+1) + 2\ln(x+3)\Big]_0^1 = (\ln2 + 2\ln4) - (0 + 2\ln3) = 5\ln2 - 2\ln3$$` },
        { title: 'Simplify', html: R`$5\ln2 - 2\ln3 = \ln\dfrac{32}{9}\approx1.269$.` },
      ],
      explain: R`Split a rational function into simple pieces whose integrals are logarithms.`,
    },

    /* ---------- Applications ---------- */
    {
      lesson: 'applications',
      q: R`Find the area of the region between the parabola $y = x^2$ and the line $y = x + 2$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '9/2',
      steps: [
        { title: 'Intersections', html: R`$x^2 = x + 2\Rightarrow x^2 - x - 2 = 0\Rightarrow (x-2)(x+1) = 0$, so $x = -1, 2$.` },
        { title: 'Top minus bottom', html: R`At $x = 0$: $x + 2 = 2 > 0 = x^2$. So the line is on top.` },
        { title: 'Integrate', html: R`$$\int_{-1}^2(x + 2 - x^2)\,dx = \left[\frac{x^2}{2} + 2x - \frac{x^3}{3}\right]_{-1}^2 = \frac{10}{3} - \left(-\frac76\right) = \frac92$$` },
      ],
      explain: R`Find the intersections, decide which curve is on top, integrate the difference.`,
    },
    {
      lesson: 'applications',
      q: R`The region under $y = e^x$ from $x = 0$ to $x = 1$ is revolved about the $x$-axis. Find the volume. Give an exact value or a decimal.`,
      type: 'num',
      answer: 'pi*(e^2-1)/2',
      steps: [
        { title: 'Disks', html: R`Slices perpendicular to the axis are disks of radius $e^x$: $$V = \pi\int_0^1e^{2x}\,dx$$` },
        { title: 'Integrate', html: R`$$\pi\left[\frac12e^{2x}\right]_0^1 = \pi\left(\frac{e^2}{2} - \frac12\right)$$` },
        { title: 'Answer', html: R`$V = \dfrac{\pi(e^2 - 1)}{2}\approx10.04$.` },
      ],
      explain: R`Disk method: V = π∫(radius)² dx.`,
    },
    {
      lesson: 'applications',
      q: R`On paper, sketch the region bounded by $y = x^2$ and $y = 2x$. Then set up the volume of the solid formed by revolving it about the <b>$y$-axis</b>, once with shells and once with washers, and evaluate one of them.`,
      type: 'self',
      reveal: R`The curves meet at $(0,0)$ and $(2,4)$; the line $2x$ is on top for $0 < x < 2$.<br><b>Shells:</b> $V = 2\pi\int_0^2 x\left(2x - x^2\right)\,dx$.<br><b>Washers</b> (in $y$, from $0$ to $4$; outer radius $x = \sqrt y$, inner radius $x = \dfrac y2$): $V = \pi\int_0^4\left(y - \dfrac{y^2}{4}\right)\,dy$.<br>Both give $V = \dfrac{8\pi}{3}\approx8.38$.`,
      plot: {
        fns: ['x^2', '2*x'],
        view: [-0.5, 3, -0.5, 5],
        points: [[0, 0, '(0,0)'], [2, 4, '(2,4)']],
      },
      steps: [
        { title: 'Intersections', html: R`$x^2 = 2x\Rightarrow x(x - 2) = 0\Rightarrow x = 0, 2$. Points $(0,0)$ and $(2,4)$.` },
        { title: 'Shells', html: R`A vertical strip at $x$ sweeps a shell of radius $x$ and height $2x - x^2$: $$V = 2\pi\int_0^2x\left(2x - x^2\right)\,dx = 2\pi\left[\frac{2x^3}{3} - \frac{x^4}{4}\right]_0^2 = 2\pi\left(\frac{16}3 - 4\right)$$` },
        { title: 'Washers', html: R`A horizontal slice at height $y$ runs from $x = \dfrac y2$ (the line) to $x = \sqrt y$ (the parabola): $$V = \pi\int_0^4\left((\sqrt y)^2 - \left(\frac y2\right)^2\right)\,dy = \pi\left(8 - \frac{16}3\right)$$` },
        { title: 'Value', html: R`Both equal $\dfrac{8\pi}{3}$.` },
      ],
      explain: R`Shells use slices parallel to the axis; washers use slices perpendicular to it. Either must give the same volume.`,
    },

    /* ---------- L'Hôpital & improper integrals ---------- */
    {
      lesson: 'improper',
      q: R`Find $\displaystyle\lim_{x\to0}\frac{1 - \cos2x}{x^2}$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '2',
      steps: [
        { title: 'Check the form', html: R`At $x = 0$: $\dfrac{1 - 1}{0} = \dfrac00$. L'Hôpital applies.` },
        { title: 'First round', html: R`$$\lim\frac{2\sin2x}{2x}$$ Still $\dfrac00$.` },
        { title: 'Second round', html: R`$$\lim\frac{4\cos2x}{2} = 2$$` },
      ],
      explain: R`Keep applying L'Hôpital as long as the form stays 0/0 or ∞/∞.`,
    },
    {
      lesson: 'improper',
      q: R`Evaluate $\displaystyle\int_0^\infty xe^{-x^2}\,dx$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '1/2',
      steps: [
        { title: 'Write as a limit', html: R`$$\int_0^\infty xe^{-x^2}\,dx = \lim_{b\to\infty}\int_0^b xe^{-x^2}\,dx$$` },
        { title: 'Antiderivative', html: R`With $u = -x^2$, $du = -2x\,dx$: $\int xe^{-x^2}\,dx = -\dfrac12e^{-x^2}$.` },
        { title: 'Take the limit', html: R`$$\lim_{b\to\infty}\left(-\frac12e^{-b^2}\right) + \frac12 = 0 + \frac12 = \frac12$$` },
      ],
      explain: R`An infinite region can have finite area when the integrand decays fast enough.`,
    },

    /* ---------- Sequences & series ---------- */
    {
      lesson: 'series',
      q: R`Find $\displaystyle\sum_{n=2}^\infty4\left(-\frac12\right)^n$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '2/3',
      steps: [
        { title: 'Identify', html: R`Geometric with ratio $r = -\dfrac12$ ($|r| < 1$, so it converges).` },
        { title: 'First term', html: R`The sum starts at $n = 2$: first term $a = 4\cdot\left(-\dfrac12\right)^2 = 1$.` },
        { title: 'Sum', html: R`$$\frac{a}{1 - r} = \frac{1}{3/2} = \frac23$$` },
      ],
      explain: R`Geometric sum = first term / (1 − ratio); be careful which term comes first.`,
    },
    {
      lesson: 'series',
      q: R`Find $\displaystyle\sum_{n=1}^\infty\frac{2}{n^2 + 2n}$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '3/2',
      steps: [
        { title: 'Factor and split', html: R`$n^2 + 2n = n(n+2)$, and $\dfrac{2}{n(n+2)} = \dfrac1n - \dfrac{1}{n+2}$.` },
        { title: 'Partial sums telescope', html: R`Each $-\dfrac1{n+2}$ cancels a later $+\dfrac1{n+2}$, leaving two terms at the front and two at the end: $$S_N = 1 + \frac12 - \frac{1}{N+1} - \frac{1}{N+2}$$` },
        { title: 'Limit', html: R`$S_N\to1 + \dfrac12 = \dfrac32$.` },
      ],
      explain: R`Partial fractions turn this series into a telescoping one; watch how many terms survive.`,
    },

    /* ---------- Convergence tests ---------- */
    {
      lesson: 'convergence',
      q: R`Exactly one of the following series fails to converge. Which one <b>diverges</b>?`,
      type: 'mc',
      choices: [R`$\displaystyle\sum_{n=1}^\infty\frac{1}{n\sqrt n}$`, R`$\displaystyle\sum_{n=1}^\infty\frac{5^n}{n!}$`, R`$\displaystyle\sum_{n=1}^\infty\frac{(-1)^n}{\ln(n+1)}$`, R`$\displaystyle\sum_{n=1}^\infty\frac{2^n}{n^5}$`],
      answer: 3,
      steps: [
        { title: 'First choice', html: R`$\dfrac{1}{n\sqrt n} = \dfrac{1}{n^{3/2}}$: a p-series with $p = \dfrac32 > 1$, converges.` },
        { title: 'Second choice', html: R`Ratio test: $\dfrac{5}{n+1}\to0 < 1$. Converges: factorials beat exponentials.` },
        { title: 'Third choice', html: R`Alternating, $\dfrac{1}{\ln(n+1)}$ decreases to $0$: converges (conditionally) by the AST.` },
        { title: 'Fourth choice', html: R`Ratio: $\dfrac{2n^5}{(n+1)^5}\to2 > 1$. The exponential beats the power, so the terms blow up. It diverges.` },
      ],
      explain: R`Growth ranking: powers < exponentials < factorials.`,
    },
    {
      lesson: 'convergence',
      q: R`The partial sum $S_4$ of $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n!}$ approximates the full sum $S$. What upper bound does the alternating series test give for $|S - S_4|$? Give an exact value or a decimal.`,
      type: 'num',
      answer: '1/120',
      steps: [
        { title: 'Check the AST', html: R`$b_n = \dfrac{1}{n!}$ is positive, decreasing, and $\to0$.` },
        { title: 'Error bound', html: R`$|S - S_N|\le b_{N+1}$, the first omitted term.` },
        { title: 'Evaluate', html: R`$b_5 = \dfrac{1}{5!} = \dfrac{1}{120}\approx0.00833$.` },
      ],
      explain: R`The first omitted term bounds the error of an alternating series.`,
    },
    {
      lesson: 'convergence',
      q: R`On paper, determine whether $\displaystyle\sum_{n=1}^\infty\frac{(-1)^n\sqrt n}{n+1}$ converges absolutely, converges conditionally, or diverges. Write a complete justification naming each test you use and checking its conditions.`,
      type: 'self',
      reveal: R`<b>Conditionally convergent.</b><br><b>Not absolutely:</b> $\dfrac{\sqrt n}{n+1}\sim\dfrac{1}{\sqrt n}$; $\lim\dfrac{\sqrt n/(n+1)}{1/\sqrt n} = \lim\dfrac{n}{n+1} = 1$, and $\sum\dfrac{1}{\sqrt n}$ diverges ($p = \dfrac12$), so $\sum|a_n|$ diverges by limit comparison.<br><b>Converges:</b> $b_n = \dfrac{\sqrt n}{n+1}\to0$, and $f(x) = \dfrac{\sqrt x}{x+1}$ has $f'(x) = \dfrac{1 - x}{2\sqrt x\,(x+1)^2} < 0$ for $x > 1$, so $b_n$ is decreasing. By the alternating series test the series converges.`,
      steps: [
        { title: 'Absolute values', html: R`Find the dominant terms of $\dfrac{\sqrt n}{n+1}$ and limit-compare with the p-series $\sum\dfrac{1}{\sqrt n}$.` },
        { title: 'Terms go to 0?', html: R`$\dfrac{\sqrt n}{n+1}\to0$. Good.` },
        { title: 'Decreasing?', html: R`Differentiate $f(x) = \dfrac{\sqrt x}{x+1}$. The derivative is negative once $x > 1$; that is enough for the AST.` },
        { title: 'Conclude', html: R`Converges by the AST but not absolutely: conditional.` },
      ],
      explain: R`A full justification names the test, verifies its hypotheses, and states the conclusion.`,
    },

    /* ---------- Taylor series ---------- */
    {
      lesson: 'taylor',
      q: R`Find the interval of convergence of $\displaystyle\sum_{n=1}^\infty\frac{(x-2)^n}{n^2\,4^n}$.`,
      type: 'mc',
      choices: [R`$(-2, 6)$`, R`$(-2, 6]$`, R`$[-2, 6)$`, R`$[-2, 6]$`],
      answer: 3,
      steps: [
        { title: 'Ratio test', html: R`$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-2|}{4}\cdot\frac{n^2}{(n+1)^2}\to\frac{|x-2|}{4}$$ So $|x - 2| < 4$: radius $4$, open interval $(-2, 6)$.` },
        { title: 'x = 6', html: R`$\sum\dfrac{1}{n^2}$: a p-series with $p = 2$, converges.` },
        { title: 'x = −2', html: R`$\sum\dfrac{(-1)^n}{n^2}$: converges absolutely (and by the AST).` },
        { title: 'Answer', html: R`Both endpoints are included: $[-2, 6]$.` },
      ],
      explain: R`Ratio test for the radius, then a separate test at each endpoint.`,
    },
    {
      lesson: 'taylor',
      q: R`Find the degree-3 Maclaurin polynomial of $e^{-3x}$. Enter your answer in terms of $x$.`,
      type: 'expr',
      answer: '1-3x+9x^2/2-9x^3/2',
      vars: ['x'],
      domain: [-0.3, 0.3],
      steps: [
        { title: 'Known series', html: R`$e^u = 1 + u + \dfrac{u^2}{2} + \dfrac{u^3}{6} + \cdots$` },
        { title: 'Substitute u = −3x', html: R`$$1 - 3x + \frac{9x^2}{2} - \frac{27x^3}{6} + \cdots$$` },
        { title: 'Simplify', html: R`$$T_3(x) = 1 - 3x + \frac92x^2 - \frac92x^3$$` },
      ],
      explain: R`Substitute into a known series rather than differentiating.`,
    },
    {
      lesson: 'taylor',
      q: R`Use series to find $\displaystyle\lim_{x\to0}\frac{\sin x - x}{x^3}$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '-1/6',
      steps: [
        { title: 'Sine series', html: R`$\sin x = x - \dfrac{x^3}{6} + \dfrac{x^5}{120} - \cdots$` },
        { title: 'Subtract', html: R`$$\sin x - x = -\frac{x^3}{6} + \frac{x^5}{120} - \cdots$$` },
        { title: 'Divide and limit', html: R`$$\frac{\sin x - x}{x^3} = -\frac16 + \frac{x^2}{120} - \cdots\to-\frac16$$` },
      ],
      explain: R`Series show which term survives after cancellation.`,
    },

    /* ---------- Parametric & polar ---------- */
    {
      lesson: 'parametric',
      q: R`Find the length of the curve $x = e^t\cos t$, $y = e^t\sin t$ for $0\le t\le1$. Give an exact value or a decimal.`,
      type: 'num',
      answer: 'sqrt(2)*(e-1)',
      steps: [
        { title: 'Derivatives', html: R`$x' = e^t(\cos t - \sin t)$, $y' = e^t(\sin t + \cos t)$.` },
        { title: 'Speed', html: R`$$(x')^2 + (y')^2 = e^{2t}\left[(\cos t - \sin t)^2 + (\sin t + \cos t)^2\right] = 2e^{2t}$$ so the speed is $\sqrt2\,e^t$.` },
        { title: 'Integrate', html: R`$$\int_0^1\sqrt2\,e^t\,dt = \sqrt2\Big[e^t\Big]_0^1 = \sqrt2(e - 1)$$` },
        { title: 'Answer', html: R`$L = \sqrt2(e - 1)\approx2.430$.` },
      ],
      explain: R`Arc length = ∫ speed dt; simplify the speed before integrating.`,
    },
    {
      lesson: 'parametric',
      q: R`On paper, sketch the rose $r = 3\sin2\theta$. Then set up and evaluate the integral for the area of one petal.`,
      type: 'self',
      reveal: R`Four petals of length $3$ (since $k = 2$ is even, there are $2k$ petals), centered at angles $\dfrac\pi4, \dfrac{3\pi}4, \dfrac{5\pi}4, \dfrac{7\pi}4$. The curve is traced once for $0\le\theta\le2\pi$. The first-quadrant petal runs from $\theta = 0$ to $\dfrac\pi2$ (consecutive zeros of $\sin2\theta$): $$A = \frac12\int_0^{\pi/2}9\sin^22\theta\,d\theta = \frac94\int_0^{\pi/2}(1 - \cos4\theta)\,d\theta = \frac{9\pi}{8}$$ (All four petals: $\dfrac{9\pi}{2}$.)`,
      steps: [
        { title: 'Count petals', html: R`For $r = a\sin k\theta$ with $k$ odd there are $k$ petals; with $k$ even, $2k$.` },
        { title: 'Locate a petal', html: R`$r$ is largest ($3$) at $\theta = \dfrac\pi4$; it is $0$ at $2\theta = 0$ and $2\theta = \pi$, i.e. $\theta = 0$ and $\dfrac\pi2$.` },
        { title: 'Area integral', html: R`$$A = \frac12\int_0^{\pi/2}(3\sin2\theta)^2\,d\theta$$ Use $\sin^2u = \dfrac{1 - \cos2u}{2}$.` },
        { title: 'Evaluate', html: R`$\dfrac94\Big[\theta - \dfrac{\sin4\theta}{4}\Big]_0^{\pi/2} = \dfrac94\cdot\dfrac\pi2 = \dfrac{9\pi}8$.` },
      ],
      explain: R`Polar area: limits come from consecutive zeros of r for a single petal.`,
    },
    {
      lesson: 'parametric',
      q: R`Find the area inside the cardioid $r = 1 + \cos\theta$ and outside the circle $r = 1$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '2+pi/4',
      steps: [
        { title: 'Intersections', html: R`$1 + \cos\theta = 1\Rightarrow\cos\theta = 0$: $\theta = -\dfrac\pi2, \dfrac\pi2$.` },
        { title: 'Set up', html: R`Between those angles the cardioid is outside: $$A = \frac12\int_{-\pi/2}^{\pi/2}\left[(1 + \cos\theta)^2 - 1\right]\,d\theta$$` },
        { title: 'Simplify', html: R`The integrand is $2\cos\theta + \cos^2\theta = 2\cos\theta + \dfrac12 + \dfrac12\cos2\theta$.` },
        { title: 'Evaluate', html: R`$$\frac12\Big[2\sin\theta + \frac\theta2 + \frac{\sin2\theta}{4}\Big]_{-\pi/2}^{\pi/2} = \frac12\left(4 + \frac\pi2\right) = 2 + \frac\pi4$$` },
      ],
      explain: R`Find intersection angles, then integrate ½(outer² − inner²).`,
    },
  ],
});
