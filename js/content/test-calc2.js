/* Calculus II — cumulative unit test. */
import { CJ, R } from '../core.js';

CJ.addTest('calc2', {
  title: 'Calculus II — Unit Test',
  intro: R`Cumulative test over all Calc II lessons: integration techniques, area and volume, L'Hôpital's rule and improper integrals, sequences and series, convergence tests, Taylor series, and parametric and polar curves. Work on paper as you would on an exam.`,
  minutes: 75,
  problems: [
    /* ---------- Integration techniques ---------- */
    {
      lesson: 'techniques',
      q: R`Evaluate $\displaystyle\int_0^{\pi/2}x\sin x\,dx$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '1',
      steps: [
        { title: 'Choose u (LIATE)', html: R`Algebraic before trig: $u = x$, $dv = \sin x\,dx$, so $du = dx$, $v = -\cos x$.` },
        { title: 'Integrate by parts', html: R`$$\int x\sin x\,dx = -x\cos x + \int\cos x\,dx = -x\cos x + \sin x + C$$` },
        { title: 'Evaluate', html: R`$$\Big[-x\cos x + \sin x\Big]_0^{\pi/2} = (0 + 1) - (0 + 0) = 1$$` },
      ],
      explain: R`Parts trades x sin x for the easier ∫cos x.`,
    },
    {
      lesson: 'techniques',
      q: R`Find an antiderivative of $\ln x$ (use $C = 0$). Enter your answer in terms of $x$, e.g. <code>x^2 + ln(x)</code>.`,
      type: 'expr',
      answer: 'x*ln(x)-x',
      vars: ['x'],
      domain: [0.5, 4],
      steps: [
        { title: 'The hidden dv', html: R`Write $\int\ln x\,dx = \int\ln x\cdot1\,dx$. Take $u = \ln x$ (L comes first), $dv = dx$.` },
        { title: 'Pieces', html: R`$du = \dfrac1x\,dx$, $v = x$.` },
        { title: 'Parts', html: R`$$\int\ln x\,dx = x\ln x - \int x\cdot\frac1x\,dx = x\ln x - x + C$$` },
      ],
      explain: R`When there is only one factor, let dv = dx.`,
    },
    {
      lesson: 'techniques',
      q: R`Which substitution is best for $\displaystyle\int\frac{dx}{x^2\sqrt{x^2+4}}$?`,
      type: 'mc',
      choices: [R`$x = 2\sin\theta$`, R`$x = 2\sec\theta$`, R`$u = x^2 + 4$`, R`$x = 2\tan\theta$`],
      answer: 3,
      steps: [
        { title: 'Spot the pattern', html: R`The radical is $\sqrt{a^2 + x^2}$ with $a = 2$.` },
        { title: 'Match an identity', html: R`$1 + \tan^2\theta = \sec^2\theta$, so $x = 2\tan\theta$ gives $\sqrt{4 + 4\tan^2\theta} = 2\sec\theta$.` },
        { title: 'Why not the others?', html: R`$2\sin\theta$ fits $\sqrt{4 - x^2}$; $2\sec\theta$ fits $\sqrt{x^2 - 4}$; $u = x^2 + 4$ needs an $x\,dx$ in the numerator, which is missing.` },
      ],
      explain: R`a² − x² → sin, a² + x² → tan, x² − a² → sec.`,
    },
    {
      lesson: 'techniques',
      q: R`Evaluate $\displaystyle\int_0^1\frac{x+3}{(x+1)(x+2)}\,dx$. Give an exact value or a decimal.`,
      type: 'num',
      answer: 'ln(8/3)',
      steps: [
        { title: 'Partial fractions', html: R`$\dfrac{x+3}{(x+1)(x+2)} = \dfrac{A}{x+1} + \dfrac{B}{x+2}$, so $x + 3 = A(x+2) + B(x+1)$.` },
        { title: 'Cover-up', html: R`$x = -1$: $2 = A$. $x = -2$: $1 = -B$, so $B = -1$.` },
        { title: 'Integrate', html: R`$$\Big[2\ln(x+1) - \ln(x+2)\Big]_0^1 = (2\ln2 - \ln3) - (0 - \ln2) = 3\ln2 - \ln3$$` },
        { title: 'Simplify', html: R`$3\ln2 - \ln3 = \ln\dfrac83\approx0.981$.` },
      ],
      explain: R`Split a rational function into simple pieces whose integrals are logarithms.`,
    },

    /* ---------- Applications ---------- */
    {
      lesson: 'applications',
      q: R`Find the area of the region between $y = x^2$ and $y = 2x - x^2$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '1/3',
      steps: [
        { title: 'Intersections', html: R`$x^2 = 2x - x^2\Rightarrow 2x^2 - 2x = 0\Rightarrow x = 0, 1$.` },
        { title: 'Top minus bottom', html: R`At $x = \dfrac12$: $2x - x^2 = \dfrac34 > \dfrac14 = x^2$. So the top curve is $2x - x^2$.` },
        { title: 'Integrate', html: R`$$\int_0^1(2x - 2x^2)\,dx = \left[x^2 - \frac{2x^3}{3}\right]_0^1 = \frac13$$` },
      ],
      explain: R`Find the intersections, decide which curve is on top, integrate the difference.`,
    },
    {
      lesson: 'applications',
      q: R`The region under $y = \dfrac1x$ from $x = 1$ to $x = 3$ is revolved about the $x$-axis. Find the volume. Give an exact value or a decimal.`,
      type: 'num',
      answer: '2*pi/3',
      steps: [
        { title: 'Disks', html: R`Slices perpendicular to the axis are disks of radius $\dfrac1x$: $$V = \pi\int_1^3\frac{1}{x^2}\,dx$$` },
        { title: 'Integrate', html: R`$$\pi\left[-\frac1x\right]_1^3 = \pi\left(-\frac13 + 1\right)$$` },
        { title: 'Answer', html: R`$V = \dfrac{2\pi}{3}\approx2.094$.` },
      ],
      explain: R`Disk method: V = π∫(radius)² dx.`,
    },
    {
      lesson: 'applications',
      q: R`On paper, sketch the region bounded by $y = \sqrt x$ and $y = \dfrac x2$. Then set up the volume of the solid formed by revolving it about the <b>$y$-axis</b>, once with shells and once with washers, and evaluate one of them.`,
      type: 'self',
      reveal: R`The curves meet at $(0,0)$ and $(4,2)$; $\sqrt x$ is on top for $0 < x < 4$.<br><b>Shells:</b> $V = 2\pi\int_0^4 x\left(\sqrt x - \dfrac x2\right)\,dx$.<br><b>Washers</b> (in $y$, from $0$ to $2$; outer radius $x = 2y$, inner radius $x = y^2$): $V = \pi\int_0^2\left(4y^2 - y^4\right)\,dy$.<br>Both give $V = \dfrac{64\pi}{15}\approx13.40$.`,
      plot: {
        fns: ['sqrt(x)', 'x/2'],
        view: [-0.5, 5, -0.5, 3],
        points: [[0, 0, '(0,0)'], [4, 2, '(4,2)']],
      },
      steps: [
        { title: 'Intersections', html: R`$\sqrt x = \dfrac x2\Rightarrow 4x = x^2\Rightarrow x = 0, 4$. Points $(0,0)$ and $(4,2)$.` },
        { title: 'Shells', html: R`A vertical strip at $x$ sweeps a shell of radius $x$ and height $\sqrt x - \dfrac x2$: $$V = 2\pi\int_0^4x\left(\sqrt x - \frac x2\right)\,dx = 2\pi\left[\frac25x^{5/2} - \frac{x^3}{6}\right]_0^4 = 2\pi\left(\frac{64}5 - \frac{64}6\right)$$` },
        { title: 'Washers', html: R`A horizontal slice at height $y$ runs from $x = y^2$ (the parabola) to $x = 2y$ (the line): $$V = \pi\int_0^2\left((2y)^2 - (y^2)^2\right)\,dy = \pi\left(\frac{32}3 - \frac{32}5\right)$$` },
        { title: 'Value', html: R`Both equal $\dfrac{64\pi}{15}$.` },
      ],
      explain: R`Shells use slices parallel to the axis; washers use slices perpendicular to it. Either must give the same volume.`,
    },

    /* ---------- L'Hôpital & improper integrals ---------- */
    {
      lesson: 'improper',
      q: R`Find $\displaystyle\lim_{x\to0}\frac{e^x - 1 - x}{x^2}$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '1/2',
      steps: [
        { title: 'Check the form', html: R`At $x = 0$: $\dfrac{1 - 1 - 0}{0} = \dfrac00$. L'Hôpital applies.` },
        { title: 'First round', html: R`$$\lim\frac{e^x - 1}{2x}$$ Still $\dfrac00$.` },
        { title: 'Second round', html: R`$$\lim\frac{e^x}{2} = \frac12$$` },
      ],
      explain: R`Keep applying L'Hôpital as long as the form stays 0/0 or ∞/∞.`,
    },
    {
      lesson: 'improper',
      q: R`Evaluate $\displaystyle\int_0^\infty\frac{dx}{1+x^2}$. Give an exact value or a decimal.`,
      type: 'num',
      answer: 'pi/2',
      steps: [
        { title: 'Write as a limit', html: R`$$\int_0^\infty\frac{dx}{1+x^2} = \lim_{b\to\infty}\int_0^b\frac{dx}{1+x^2}$$` },
        { title: 'Antiderivative', html: R`$\int\dfrac{dx}{1+x^2} = \arctan x$.` },
        { title: 'Take the limit', html: R`$$\lim_{b\to\infty}\arctan b - \arctan0 = \frac\pi2 - 0 = \frac\pi2$$` },
      ],
      explain: R`An infinite region can have finite area when the integrand decays fast enough.`,
    },

    /* ---------- Sequences & series ---------- */
    {
      lesson: 'series',
      q: R`Find $\displaystyle\sum_{n=1}^\infty2\left(-\frac13\right)^n$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '-1/2',
      steps: [
        { title: 'Identify', html: R`Geometric with ratio $r = -\dfrac13$ ($|r| < 1$, so it converges).` },
        { title: 'First term', html: R`The sum starts at $n = 1$: first term $a = 2\cdot\left(-\dfrac13\right) = -\dfrac23$.` },
        { title: 'Sum', html: R`$$\frac{a}{1 - r} = \frac{-2/3}{4/3} = -\frac12$$` },
      ],
      explain: R`Geometric sum = first term / (1 − ratio); be careful which term comes first.`,
    },
    {
      lesson: 'series',
      q: R`Find $\displaystyle\sum_{n=1}^\infty\frac{1}{n^2 + 3n + 2}$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '1/2',
      steps: [
        { title: 'Factor and split', html: R`$n^2 + 3n + 2 = (n+1)(n+2)$, and $\dfrac{1}{(n+1)(n+2)} = \dfrac{1}{n+1} - \dfrac{1}{n+2}$.` },
        { title: 'Partial sums telescope', html: R`$$S_N = \left(\frac12 - \frac13\right) + \left(\frac13 - \frac14\right) + \cdots + \left(\frac1{N+1} - \frac1{N+2}\right) = \frac12 - \frac{1}{N+2}$$` },
        { title: 'Limit', html: R`$S_N\to\dfrac12$.` },
      ],
      explain: R`Partial fractions turn this series into a telescoping one.`,
    },

    /* ---------- Convergence tests ---------- */
    {
      lesson: 'convergence',
      q: R`Which of these series <b>diverges</b>?`,
      type: 'mc',
      choices: [R`$\displaystyle\sum_{n=1}^\infty\frac{1}{n^2+1}$`, R`$\displaystyle\sum_{n=1}^\infty\frac{n!}{10^n}$`, R`$\displaystyle\sum_{n=1}^\infty\frac{(-1)^n}{\sqrt n}$`, R`$\displaystyle\sum_{n=1}^\infty\frac{n^{10}}{2^n}$`],
      answer: 1,
      steps: [
        { title: 'First choice', html: R`$\dfrac{1}{n^2+1} < \dfrac{1}{n^2}$: converges by comparison with a p-series.` },
        { title: 'Third choice', html: R`Alternating, $\dfrac{1}{\sqrt n}$ decreases to $0$: converges (conditionally) by the AST.` },
        { title: 'Fourth choice', html: R`Ratio test: $\dfrac{(n+1)^{10}}{2n^{10}}\to\dfrac12 < 1$. Converges: any power loses to $2^n$.` },
        { title: 'Second choice', html: R`Ratio: $\dfrac{n+1}{10}\to\infty$. Factorials beat exponentials, so the terms blow up. It diverges.` },
      ],
      explain: R`Growth ranking: powers < exponentials < factorials.`,
    },
    {
      lesson: 'convergence',
      q: R`The partial sum $S_5$ of $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n^2}$ approximates the full sum $S$. What upper bound does the alternating series test give for $|S - S_5|$? Give an exact value or a decimal.`,
      type: 'num',
      answer: '1/36',
      steps: [
        { title: 'Check the AST', html: R`$b_n = \dfrac{1}{n^2}$ is positive, decreasing, and $\to0$.` },
        { title: 'Error bound', html: R`$|S - S_N|\le b_{N+1}$, the first omitted term.` },
        { title: 'Evaluate', html: R`$b_6 = \dfrac{1}{36}\approx0.0278$.` },
      ],
      explain: R`The first omitted term bounds the error of an alternating series.`,
    },
    {
      lesson: 'convergence',
      q: R`On paper, determine whether $\displaystyle\sum_{n=1}^\infty\frac{(-1)^n\,n}{n^2+4}$ converges absolutely, converges conditionally, or diverges. Write a complete justification naming each test you use and checking its conditions.`,
      type: 'self',
      reveal: R`<b>Conditionally convergent.</b><br><b>Not absolutely:</b> $\dfrac{n}{n^2+4}\sim\dfrac1n$; $\lim\dfrac{n/(n^2+4)}{1/n} = \lim\dfrac{n^2}{n^2+4} = 1$, and $\sum\dfrac1n$ diverges, so $\sum|a_n|$ diverges by limit comparison.<br><b>Converges:</b> $b_n = \dfrac{n}{n^2+4}\to0$, and $f(x) = \dfrac{x}{x^2+4}$ has $f'(x) = \dfrac{4 - x^2}{(x^2+4)^2} < 0$ for $x > 2$, so $b_n$ is eventually decreasing. By the alternating series test the series converges.`,
      steps: [
        { title: 'Absolute values', html: R`Find the dominant terms of $\dfrac{n}{n^2+4}$ and limit-compare with the harmonic series.` },
        { title: 'Terms go to 0?', html: R`$\dfrac{n}{n^2+4}\to0$. Good.` },
        { title: 'Decreasing?', html: R`Differentiate $f(x) = \dfrac{x}{x^2+4}$. The derivative is negative once $x > 2$; "eventually decreasing" is enough for the AST.` },
        { title: 'Conclude', html: R`Converges by the AST but not absolutely: conditional.` },
      ],
      explain: R`A full justification names the test, verifies its hypotheses, and states the conclusion.`,
    },

    /* ---------- Taylor series ---------- */
    {
      lesson: 'taylor',
      q: R`Find the interval of convergence of $\displaystyle\sum_{n=1}^\infty\frac{(x-1)^n}{\sqrt n\,2^n}$.`,
      type: 'mc',
      choices: [R`$(-1, 3)$`, R`$(-1, 3]$`, R`$[-1, 3)$`, R`$[-1, 3]$`],
      answer: 2,
      steps: [
        { title: 'Ratio test', html: R`$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-1|}{2}\sqrt{\frac{n}{n+1}}\to\frac{|x-1|}{2}$$ So $|x - 1| < 2$: radius $2$, open interval $(-1, 3)$.` },
        { title: 'x = 3', html: R`$\sum\dfrac{1}{\sqrt n}$: a p-series with $p = \dfrac12$, diverges.` },
        { title: 'x = −1', html: R`$\sum\dfrac{(-1)^n}{\sqrt n}$: converges by the AST.` },
        { title: 'Answer', html: R`$[-1, 3)$.` },
      ],
      explain: R`Ratio test for the radius, then a separate test at each endpoint.`,
    },
    {
      lesson: 'taylor',
      q: R`Find the degree-3 Maclaurin polynomial of $\ln(1 + 2x)$. Enter your answer in terms of $x$.`,
      type: 'expr',
      answer: '2x-2x^2+8x^3/3',
      vars: ['x'],
      domain: [-0.3, 0.3],
      steps: [
        { title: 'Known series', html: R`$\ln(1 + u) = u - \dfrac{u^2}{2} + \dfrac{u^3}{3} - \cdots$` },
        { title: 'Substitute u = 2x', html: R`$$2x - \frac{4x^2}{2} + \frac{8x^3}{3} - \cdots$$` },
        { title: 'Simplify', html: R`$$T_3(x) = 2x - 2x^2 + \frac83x^3$$` },
      ],
      explain: R`Substitute into a known series rather than differentiating.`,
    },
    {
      lesson: 'taylor',
      q: R`Use series to find $\displaystyle\lim_{x\to0}\frac{x - \arctan x}{x^3}$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '1/3',
      steps: [
        { title: 'Arctan series', html: R`Integrating $\dfrac{1}{1+x^2} = 1 - x^2 + x^4 - \cdots$ gives $\arctan x = x - \dfrac{x^3}{3} + \dfrac{x^5}{5} - \cdots$.` },
        { title: 'Subtract', html: R`$$x - \arctan x = \frac{x^3}{3} - \frac{x^5}{5} + \cdots$$` },
        { title: 'Divide and limit', html: R`$$\frac{x - \arctan x}{x^3} = \frac13 - \frac{x^2}{5} + \cdots\to\frac13$$` },
      ],
      explain: R`Series show which term survives after cancellation.`,
    },

    /* ---------- Parametric & polar ---------- */
    {
      lesson: 'parametric',
      q: R`Find the length of the curve $x = t^2$, $y = \dfrac23t^3$ for $0\le t\le2\sqrt2$. Give an exact value or a decimal.`,
      type: 'num',
      answer: '52/3',
      steps: [
        { title: 'Derivatives', html: R`$x' = 2t$, $y' = 2t^2$.` },
        { title: 'Speed', html: R`$$\sqrt{4t^2 + 4t^4} = 2t\sqrt{1 + t^2}\quad(t\ge0)$$` },
        { title: 'Integrate', html: R`$u = 1 + t^2$: $$\int_0^{2\sqrt2}2t\sqrt{1+t^2}\,dt = \left[\frac23(1+t^2)^{3/2}\right]_0^{2\sqrt2} = \frac23(27 - 1)$$` },
        { title: 'Answer', html: R`$L = \dfrac{52}{3}\approx17.33$.` },
      ],
      explain: R`Arc length = ∫ speed dt; factor the speed so a substitution works.`,
    },
    {
      lesson: 'parametric',
      q: R`On paper, sketch the rose $r = 2\cos3\theta$. Then set up and evaluate the integral for the area of one petal.`,
      type: 'self',
      reveal: R`Three petals of length $2$ (since $k = 3$ is odd), one centered on the positive $x$-axis and the others at angles $\pm\dfrac{2\pi}3$. The curve is traced once for $0\le\theta\le\pi$. The petal on the $x$-axis runs from $\theta = -\dfrac\pi6$ to $\dfrac\pi6$ (consecutive zeros of $\cos3\theta$): $$A = \frac12\int_{-\pi/6}^{\pi/6}4\cos^23\theta\,d\theta = \int_{-\pi/6}^{\pi/6}(1 + \cos6\theta)\,d\theta = \frac\pi3$$ (All three petals: $\pi$.)`,
      steps: [
        { title: 'Count petals', html: R`For $r = a\cos k\theta$ with $k$ odd there are $k$ petals; with $k$ even, $2k$.` },
        { title: 'Locate a petal', html: R`$r$ is largest ($2$) at $\theta = 0$; it reaches $0$ at $3\theta = \pm\dfrac\pi2$, i.e. $\theta = \pm\dfrac\pi6$.` },
        { title: 'Area integral', html: R`$$A = \frac12\int_{-\pi/6}^{\pi/6}(2\cos3\theta)^2\,d\theta$$ Use $\cos^2u = \dfrac{1 + \cos2u}{2}$.` },
        { title: 'Evaluate', html: R`$\Big[\theta + \dfrac{\sin6\theta}{6}\Big]_{-\pi/6}^{\pi/6} = \dfrac\pi3$.` },
      ],
      explain: R`Polar area: limits come from consecutive zeros of r for a single petal.`,
    },
    {
      lesson: 'parametric',
      q: R`Find the area inside the circle $r = 3\sin\theta$ and outside the cardioid $r = 1 + \sin\theta$. Give an exact value or a decimal.`,
      type: 'num',
      answer: 'pi',
      steps: [
        { title: 'Intersections', html: R`$3\sin\theta = 1 + \sin\theta\Rightarrow\sin\theta = \dfrac12$: $\theta = \dfrac\pi6, \dfrac{5\pi}6$.` },
        { title: 'Set up', html: R`Between those angles the circle is outside: $$A = \frac12\int_{\pi/6}^{5\pi/6}\left[9\sin^2\theta - (1 + \sin\theta)^2\right]\,d\theta$$` },
        { title: 'Simplify', html: R`The integrand is $8\sin^2\theta - 2\sin\theta - 1 = 3 - 4\cos2\theta - 2\sin\theta$.` },
        { title: 'Evaluate', html: R`$$\frac12\Big[3\theta - 2\sin2\theta + 2\cos\theta\Big]_{\pi/6}^{5\pi/6} = \frac12\left(2\pi + 2\sqrt3 - 2\sqrt3\right) = \pi$$` },
      ],
      explain: R`Find intersection angles, then integrate ½(outer² − inner²).`,
    },
  ],
});
