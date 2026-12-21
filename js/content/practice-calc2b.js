/* Practice layer for Calc II, part B: convergence, taylor, parametric.
   Extra worked examples (variations the lessons skip) + switchable exercise sets. */

/* ------------------------------------------------------------------ */
/* Convergence Tests                                                   */
/* ------------------------------------------------------------------ */
import { CJ, R } from '../core.js';

CJ.addPractice('convergence', {
  examples: [
    {
      variation: 'Integral test',
      title: 'A series just barely too big',
      problem: R`Does $\displaystyle\sum_{n=2}^\infty\frac{1}{n\ln n}$ converge?`,
      steps: [
        R`No factorials, no powers of $n$ in an exponent, and no easy comparison: the term is $f(n)$ for $f(x) = \dfrac{1}{x\ln x}$, which is positive and decreasing for $x\ge2$. Use the integral test.`,
        R`Substitute $u = \ln x$, $du = \dfrac{dx}{x}$: $$\int_2^b\frac{dx}{x\ln x} = \int_{\ln 2}^{\ln b}\frac{du}{u} = \ln(\ln b) - \ln(\ln 2)$$`,
        R`As $b\to\infty$, $\ln(\ln b)\to\infty$ (very slowly, but without bound). The integral diverges.`,
        R`By the integral test the series diverges too. Dividing the harmonic series by $\ln n$ is not enough to tame it.`,
      ],
      answer: R`Diverges (compare: $\sum\dfrac{1}{n(\ln n)^2}$ converges)`,
    },
    {
      variation: 'Direct comparison',
      title: 'Comparing upward to show divergence',
      problem: R`Does $\displaystyle\sum_{n=1}^\infty\frac{\ln n}{n}$ converge?`,
      steps: [
        R`Positive terms that look like the harmonic series with an extra growing factor: try direct comparison with $\dfrac1n$.`,
        R`For $n\ge3$, $\ln n > 1$ (since $3 > e$), so $$\frac{\ln n}{n} > \frac{1}{n}$$`,
        R`The smaller series $\sum\dfrac1n$ diverges. A series that is term-by-term <b>bigger</b> than a divergent positive series must also diverge.`,
        R`(Dropping the first two terms never changes convergence.)`,
      ],
      answer: R`Diverges`,
    },
    {
      variation: 'Bounded numerator',
      title: 'Taming a wiggly numerator',
      problem: R`Does $\displaystyle\sum_{n=1}^\infty\frac{2 + \cos n}{n^{3/2}}$ converge?`,
      steps: [
        R`$\cos n$ wanders between $-1$ and $1$ with no limit, so limit comparison is awkward. But it is bounded, which is perfect for direct comparison.`,
        R`$1\le 2 + \cos n\le 3$, so the terms are positive and $$0 < \frac{2 + \cos n}{n^{3/2}}\le\frac{3}{n^{3/2}}$$`,
        R`$\sum\dfrac{3}{n^{3/2}}$ is a constant times a p-series with $p = \dfrac32 > 1$, so it converges.`,
        R`Being smaller than a convergent series, ours converges.`,
      ],
      answer: R`Converges`,
    },
    {
      variation: 'Limit comparison (trig)',
      title: 'A series hiding the harmonic series',
      problem: R`Does $\displaystyle\sum_{n=1}^\infty\sin\!\left(\frac1n\right)$ converge?`,
      steps: [
        R`For large $n$, $\dfrac1n$ is small and $\sin u\approx u$ for small $u$. So the terms behave like $\dfrac1n$. Make that precise with limit comparison.`,
        R`$$\lim_{n\to\infty}\frac{\sin(1/n)}{1/n} = \lim_{u\to0^+}\frac{\sin u}{u} = 1$$`,
        R`The limit is finite and positive, so $\sum\sin\dfrac1n$ and $\sum\dfrac1n$ share the same fate.`,
        R`The harmonic series diverges, so this series diverges too, even though its terms go to $0$.`,
      ],
      answer: R`Diverges`,
    },
    {
      variation: 'AST error bound',
      title: 'How many terms are enough?',
      problem: R`How many terms of $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n^2}$ guarantee an error below $0.001$?`,
      steps: [
        R`It is alternating with $b_n = \dfrac{1}{n^2}$, decreasing to $0$, so it converges and the alternating series error bound applies: $$|S - S_N|\le b_{N+1} = \frac{1}{(N+1)^2}$$`,
        R`Require $\dfrac{1}{(N+1)^2} < 0.001$, i.e. $(N+1)^2 > 1000$.`,
        R`$31^2 = 961$ is too small; $32^2 = 1024$ works. So $N + 1 = 32$, $N = 31$.`,
        R`Sanity check: the true sum is $\dfrac{\pi^2}{12}\approx0.822467$, and $S_{31}\approx0.822973$ is off by about $0.0005$, well inside the guarantee.`,
      ],
      answer: R`$N = 31$ terms`,
    },
    {
      variation: 'Ratio test (two factorials)',
      title: 'Factorials on top and bottom',
      problem: R`Does $\displaystyle\sum_{n=1}^\infty\frac{(n!)^2}{(2n)!}$ converge?`,
      steps: [
        R`Factorials everywhere: ratio test. The trick is that $(2(n+1))! = (2n+2)!$ has <b>two</b> more factors than $(2n)!$.`,
        R`$$\frac{a_{n+1}}{a_n} = \frac{((n+1)!)^2}{(2n+2)!}\cdot\frac{(2n)!}{(n!)^2} = \frac{(n+1)^2}{(2n+2)(2n+1)}$$`,
        R`Divide top and bottom by $n^2$: $$L = \lim_{n\to\infty}\frac{(1 + \frac1n)^2}{(2 + \frac2n)(2 + \frac1n)} = \frac{1}{4}$$`,
        R`$L = \dfrac14 < 1$, so the series converges absolutely.`,
      ],
      answer: R`Converges ($L = \dfrac14$)`,
    },
    {
      variation: 'Root test',
      title: 'A whole term raised to the n',
      problem: R`Does $\displaystyle\sum_{n=1}^\infty\left(\frac{2n+3}{3n+1}\right)^n$ converge?`,
      steps: [
        R`The entire term is something to the $n$th power, which is the signature of the root test.`,
        R`$$\sqrt[n]{|a_n|} = \frac{2n+3}{3n+1}$$ The $n$th root simply cancels the exponent.`,
        R`$$L = \lim_{n\to\infty}\frac{2n+3}{3n+1} = \frac23$$`,
        R`$L = \dfrac23 < 1$: the terms shrink at least as fast as a geometric series with ratio close to $\dfrac23$, so the series converges absolutely.`,
      ],
      answer: R`Converges ($L = \dfrac23$)`,
    },
    {
      variation: 'Abs. vs conditional',
      title: 'Classifying an alternating rational series',
      problem: R`Classify $\displaystyle\sum_{n=1}^\infty\frac{(-1)^n\,n}{n^2+1}$ as absolutely convergent, conditionally convergent, or divergent.`,
      steps: [
        R`<b>Absolute values first.</b> $\dfrac{n}{n^2+1}\sim\dfrac{1}{n}$, and $\lim\dfrac{n/(n^2+1)}{1/n} = \lim\dfrac{n^2}{n^2+1} = 1$, so $\sum\left|a_n\right|$ diverges by limit comparison with the harmonic series.`,
        R`<b>Now the signs.</b> Let $b_n = \dfrac{n}{n^2+1}$. Clearly $b_n\to0$.`,
        R`Decreasing? With $f(x) = \dfrac{x}{x^2+1}$, $$f'(x) = \frac{1 - x^2}{(x^2+1)^2}\le0 \text{ for } x\ge1$$ so $b_n$ decreases. The alternating series test applies: the series converges.`,
        R`Converges, but not absolutely.`,
      ],
      answer: R`Conditionally convergent`,
    },
  ],
  sets: [
    {
      name: 'Practice',
      blurb: 'Core skills, one test at a time',
      problems: [
        {
          q: R`To apply the integral test to $\displaystyle\sum_{n=1}^\infty n e^{-n^2}$, evaluate $\displaystyle\int_1^\infty x e^{-x^2}\,dx$. Give an exact value or a decimal.`,
          type: 'num',
          answer: '1/(2*e)',
          steps: [
            { title: 'Check the hypotheses', html: R`$f(x) = xe^{-x^2}$ is positive and, since $f'(x) = e^{-x^2}(1 - 2x^2) < 0$ for $x\ge1$, decreasing. The integral test applies.` },
            { title: 'Substitute', html: R`Let $u = x^2$, $du = 2x\,dx$: $$\int x e^{-x^2}\,dx = -\frac12 e^{-x^2} + C$$` },
            { title: 'Improper limit', html: R`$$\lim_{b\to\infty}\left[-\frac12e^{-x^2}\right]_1^b = 0 + \frac12e^{-1} = \frac{1}{2e}\approx0.184$$` },
            { title: 'Conclude', html: R`The integral is finite, so the series converges. (Its sum is <i>not</i> $\dfrac{1}{2e}$; the integral only decides convergence.)` },
          ],
          explain: R`The integral test turns a series question into an improper integral you can actually compute.`,
        },
        {
          q: R`To limit-compare $\displaystyle\sum_{n=1}^\infty\frac{3n^2+1}{n^4+n}$ with $\sum\dfrac{1}{n^2}$, compute $\displaystyle\lim_{n\to\infty}\frac{a_n}{b_n}$ where $b_n = \dfrac1{n^2}$. Give an exact value or a decimal.`,
          type: 'num',
          answer: '3',
          steps: [
            { title: 'Dominant terms', html: R`Top $\sim3n^2$, bottom $\sim n^4$, so $a_n\sim\dfrac{3}{n^2}$. That is why we compare with $\dfrac{1}{n^2}$.` },
            { title: 'Form the ratio', html: R`$$\frac{a_n}{b_n} = \frac{3n^2+1}{n^4+n}\cdot n^2 = \frac{3n^4 + n^2}{n^4 + n}$$` },
            { title: 'Take the limit', html: R`Divide by $n^4$: $\dfrac{3 + 1/n^2}{1 + 1/n^3}\to3$.` },
            { title: 'Conclude', html: R`$0 < 3 < \infty$ and $\sum\dfrac{1}{n^2}$ converges ($p = 2$), so the original series converges.` },
          ],
          explain: R`Any finite positive limit works; its exact value only confirms you chose the right comparison.`,
        },
        {
          q: R`For $\displaystyle\sum_{n=1}^\infty\frac{(2n)!}{(n!)^2\,5^n}$, compute the ratio-test limit $L$. Give an exact value or a decimal.`,
          type: 'num',
          answer: '4/5',
          steps: [
            { title: 'Set up the ratio', html: R`$$\frac{a_{n+1}}{a_n} = \frac{(2n+2)!}{((n+1)!)^2\,5^{n+1}}\cdot\frac{(n!)^2\,5^n}{(2n)!}$$` },
            { title: 'Cancel factorials', html: R`$\dfrac{(2n+2)!}{(2n)!} = (2n+2)(2n+1)$ and $\dfrac{(n!)^2}{((n+1)!)^2} = \dfrac{1}{(n+1)^2}$, so $$\frac{a_{n+1}}{a_n} = \frac{(2n+2)(2n+1)}{5(n+1)^2}$$` },
            { title: 'Limit', html: R`Leading terms: $\dfrac{4n^2}{5n^2}\to\dfrac45$.` },
            { title: 'Conclude', html: R`$L = \dfrac45 < 1$: converges absolutely. (With $4^n$ instead of $5^n$ we would get $L = 1$ and the test would say nothing.)` },
          ],
          explain: R`The central binomial coefficient grows like 4^n, so dividing by 5^n wins.`,
        },
        {
          q: R`For $\displaystyle\sum_{n=1}^\infty\left(\frac{3n+2}{5n-1}\right)^n$, compute the root-test limit $L$. Give an exact value or a decimal.`,
          type: 'num',
          answer: '3/5',
          steps: [
            { title: 'Pick the test', html: R`The whole term is raised to the $n$th power: root test.` },
            { title: 'Take the nth root', html: R`$$\sqrt[n]{a_n} = \frac{3n+2}{5n-1}$$` },
            { title: 'Limit', html: R`$$L = \lim_{n\to\infty}\frac{3 + 2/n}{5 - 1/n} = \frac35$$` },
            { title: 'Conclude', html: R`$L = \dfrac35 < 1$, so the series converges absolutely.` },
          ],
          explain: R`Root test: the nth root cancels the outer power, leaving a simple limit.`,
        },
        {
          q: R`What is the smallest $N$ for which the alternating series error bound guarantees $|S - S_N| < 0.0001$ for $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n^3}$?`,
          type: 'num',
          answer: '21',
          steps: [
            { title: 'The bound', html: R`The series meets the AST conditions, so $|S - S_N|\le b_{N+1} = \dfrac{1}{(N+1)^3}$.` },
            { title: 'Set up the inequality', html: R`$\dfrac{1}{(N+1)^3} < 0.0001\iff(N+1)^3 > 10000$.` },
            { title: 'Test cubes', html: R`$21^3 = 9261$ (too small), $22^3 = 10648$ (big enough). So $N + 1 = 22$.` },
            { title: 'Answer', html: R`$N = 21$ terms.` },
          ],
          explain: R`For alternating series, the first omitted term bounds the error.`,
        },
        {
          q: R`Classify $\displaystyle\sum_{n=1}^\infty\frac{(-1)^n\,n}{n+3}$.`,
          type: 'mc',
          choices: [R`Absolutely convergent`, R`Conditionally convergent`, R`Divergent`],
          answer: 2,
          steps: [
            { title: 'Check the terms first', html: R`Before any fancy test, ask whether $a_n\to0$. Here $\left|a_n\right| = \dfrac{n}{n+3}\to1$.` },
            { title: 'Signs do not help', html: R`The terms swing between values near $+1$ and $-1$; they never shrink, so the partial sums keep jumping by about 1.` },
            { title: 'nth-term test', html: R`$\lim a_n$ does not exist (in particular it is not $0$), so the series diverges. The alternating series test does not apply because $b_n\not\to0$.` },
          ],
          explain: R`Always run the divergence test first: alternating signs cannot rescue terms that do not go to zero.`,
        },
      ],
    },
    {
      name: 'Challenge',
      blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`For which values of $p$ does $\displaystyle\sum_{n=2}^\infty\frac{1}{n(\ln n)^p}$ converge?`,
          type: 'mc',
          choices: [R`$p > 0$`, R`$p\ge1$`, R`$p > 1$`, R`All real $p$`],
          answer: 2,
          steps: [
            { title: 'Integral test', html: R`For $p > 0$, $f(x) = \dfrac{1}{x(\ln x)^p}$ is positive and decreasing on $[2,\infty)$. (For $p\le0$ the terms are at least $\dfrac1n$, so those diverge by comparison.)` },
            { title: 'Substitute', html: R`$u = \ln x$, $du = \dfrac{dx}{x}$: $$\int_2^\infty\frac{dx}{x(\ln x)^p} = \int_{\ln2}^\infty\frac{du}{u^p}$$` },
            { title: 'A p-integral', html: R`This converges exactly when $p > 1$. At $p = 1$ it is $\ln(\ln x)\to\infty$.` },
            { title: 'Answer', html: R`Converges if and only if $p > 1$.` },
          ],
          explain: R`Substitution turns the log family into a p-integral: the same cutoff, p > 1.`,
        },
        {
          q: R`Find the number $c^*$ such that $\displaystyle\sum_{n=1}^\infty\frac{c^n\,n!}{n^n}$ converges for $0 < c < c^*$ and diverges for $c > c^*$. Give an exact value or a decimal.`,
          type: 'num',
          answer: 'e',
          steps: [
            { title: 'Ratio test', html: R`$$\frac{a_{n+1}}{a_n} = \frac{c^{n+1}(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{c^n\,n!} = c\left(\frac{n}{n+1}\right)^n$$` },
            { title: 'Famous limit', html: R`$\left(\dfrac{n}{n+1}\right)^n = \dfrac{1}{(1 + 1/n)^n}\to\dfrac1e$, so $L = \dfrac{c}{e}$.` },
            { title: 'Solve L < 1', html: R`Converges when $\dfrac ce < 1$, i.e. $c < e$; diverges when $c > e$.` },
            { title: 'Answer', html: R`$c^* = e\approx2.718$. (At $c = e$ the ratio test is silent; Stirling's formula shows $a_n\sim\sqrt{2\pi n}\to\infty$, so it diverges there.)` },
          ],
          explain: R`The ratio test gives a precise threshold whenever a parameter multiplies the ratio.`,
        },
        {
          q: R`On paper, classify $\displaystyle\sum_{n=2}^\infty\frac{(-1)^n}{\ln n}$ as absolutely convergent, conditionally convergent, or divergent, and justify each claim by naming the test you use.`,
          type: 'self',
          reveal: R`<b>Conditionally convergent.</b><br>Not absolutely: for $n\ge2$, $\ln n < n$, so $\dfrac{1}{\ln n} > \dfrac1n$; since $\sum\dfrac1n$ diverges, $\sum\dfrac{1}{\ln n}$ diverges by direct comparison.<br>But it converges: $b_n = \dfrac{1}{\ln n}$ is positive, decreasing (because $\ln n$ increases), and $\to0$, so the alternating series test applies.`,
          steps: [
            { title: 'Plan', html: R`Classifying always takes two checks: does $\sum|a_n|$ converge? If not, does $\sum a_n$ converge anyway?` },
            { title: 'Absolute values', html: R`Compare $\dfrac{1}{\ln n}$ with $\dfrac1n$. Which is bigger? Since $\ln n < n$, the reciprocal is larger: $\dfrac1{\ln n} > \dfrac1n$. Bigger than a divergent series means divergent.` },
            { title: 'Alternating series test', html: R`Check the two conditions for $b_n = \dfrac1{\ln n}$: decreasing, and limit $0$. Both hold.` },
            { title: 'Write the conclusion', html: R`Converges by AST, not absolutely by comparison: conditionally convergent.` },
          ],
          explain: R`A conditionally convergent series converges only thanks to cancellation between signs.`,
        },
        {
          q: R`Show $\displaystyle\sum_{n=1}^\infty\frac{n}{2^n}$ converges, then find its exact sum. (Hint: differentiate $\sum x^n = \dfrac{1}{1-x}$.) Give an exact value or a decimal.`,
          type: 'num',
          answer: '2',
          steps: [
            { title: 'Convergence', html: R`Ratio test: $\dfrac{a_{n+1}}{a_n} = \dfrac{n+1}{2n}\to\dfrac12 < 1$. Converges.` },
            { title: 'Differentiate the geometric series', html: R`For $|x| < 1$: $$\sum_{n=1}^\infty n x^{n-1} = \frac{1}{(1-x)^2}\quad\Rightarrow\quad\sum_{n=1}^\infty n x^n = \frac{x}{(1-x)^2}$$` },
            { title: 'Plug in x = 1/2', html: R`$$\sum_{n=1}^\infty\frac{n}{2^n} = \frac{1/2}{(1/2)^2} = 2$$` },
          ],
          explain: R`Convergence tests say whether; power-series tricks can sometimes say exactly what.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
/* Power & Taylor Series                                               */
/* ------------------------------------------------------------------ */
CJ.addPractice('taylor', {
  examples: [
    {
      variation: 'Off-center interval',
      title: 'Both endpoints included',
      problem: R`Find the interval of convergence of $\displaystyle\sum_{n=1}^\infty\frac{(x-2)^n}{n^2\,3^n}$.`,
      steps: [
        R`Ratio test: $$\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-2|}{3}\cdot\frac{n^2}{(n+1)^2}\to\frac{|x-2|}{3}$$`,
        R`Need $\dfrac{|x-2|}{3} < 1$: $|x - 2| < 3$, so the center is $2$, $R = 3$, and the open interval is $(-1, 5)$.`,
        R`At $x = 5$: $\sum\dfrac{3^n}{n^2 3^n} = \sum\dfrac{1}{n^2}$, a convergent p-series.`,
        R`At $x = -1$: $\sum\dfrac{(-1)^n}{n^2}$, which converges absolutely. Both endpoints are in.`,
      ],
      answer: R`$[-1,\,5]$, radius $3$`,
    },
    {
      variation: 'R = 0 and R = ∞',
      title: 'The two extremes',
      problem: R`Find the radius of convergence of (a) $\displaystyle\sum_{n=0}^\infty n!\,x^n$ and (b) $\displaystyle\sum_{n=0}^\infty\frac{x^n}{(2n)!}$.`,
      steps: [
        R`(a) $\left|\dfrac{(n+1)!\,x^{n+1}}{n!\,x^n}\right| = (n+1)|x|\to\infty$ for every $x\ne0$. The series converges only at its center.`,
        R`So $R = 0$: the "interval" is the single point $x = 0$.`,
        R`(b) $\left|\dfrac{x^{n+1}}{(2n+2)!}\cdot\dfrac{(2n)!}{x^n}\right| = \dfrac{|x|}{(2n+2)(2n+1)}\to0 < 1$ for every $x$.`,
        R`So $R = \infty$: it converges for all real $x$, just like the series for $e^x$, $\sin x$, $\cos x$.`,
      ],
      answer: R`(a) $R = 0$; (b) $R = \infty$`,
    },
    {
      variation: 'Geometric substitution',
      title: 'Rewrite to look like 1/(1 − u)',
      problem: R`Find a power series for $\dfrac{x}{2 - x}$ and its interval of convergence.`,
      steps: [
        R`Factor out the $2$ to get a $1$ in front: $$\frac{x}{2-x} = \frac{x}{2}\cdot\frac{1}{1 - \frac x2}$$`,
        R`Use $\dfrac{1}{1-u} = \sum u^n$ with $u = \dfrac x2$: $$\frac{x}{2}\sum_{n=0}^\infty\frac{x^n}{2^n} = \sum_{n=0}^\infty\frac{x^{n+1}}{2^{n+1}}$$`,
        R`Valid when $|u| < 1$: $\left|\dfrac x2\right| < 1$, i.e. $|x| < 2$. At $x = \pm2$ the terms do not go to 0, so both endpoints fail.`,
      ],
      answer: R`$\displaystyle\sum_{n=0}^\infty\frac{x^{n+1}}{2^{n+1}} = \frac x2 + \frac{x^2}{4} + \frac{x^3}{8} + \cdots$ on $(-2, 2)$`,
    },
    {
      variation: 'Differentiate a series',
      title: 'Summing n/3ⁿ by differentiation',
      problem: R`Find $\displaystyle\sum_{n=1}^\infty\frac{n}{3^n}$.`,
      steps: [
        R`Start from $\dfrac{1}{1-x} = \sum_{n=0}^\infty x^n$ for $|x| < 1$ and differentiate term by term: $$\frac{1}{(1-x)^2} = \sum_{n=1}^\infty n x^{n-1}$$`,
        R`Multiply by $x$ to match the pattern $n x^n$: $$\frac{x}{(1-x)^2} = \sum_{n=1}^\infty n x^n$$`,
        R`Set $x = \dfrac13$ (inside the radius): $$\sum_{n=1}^\infty\frac{n}{3^n} = \frac{1/3}{(2/3)^2} = \frac{1/3}{4/9} = \frac34$$`,
      ],
      answer: R`$\dfrac34$`,
    },
    {
      variation: 'Integrate a series',
      title: 'Where ln 2 hides',
      problem: R`Find a series for $-\ln(1 - x)$ and use it to evaluate $\displaystyle\sum_{n=1}^\infty\frac{1}{n\,2^n}$.`,
      steps: [
        R`Integrate $\dfrac{1}{1-t} = \sum t^n$ from $0$ to $x$ term by term: $$-\ln(1 - x) = \sum_{n=0}^\infty\frac{x^{n+1}}{n+1} = \sum_{n=1}^\infty\frac{x^n}{n}\quad(|x| < 1)$$`,
        R`Our series is this with $x = \dfrac12$: $\sum\dfrac{(1/2)^n}{n}$.`,
        R`$$\sum_{n=1}^\infty\frac{1}{n\,2^n} = -\ln\!\left(1 - \frac12\right) = \ln 2\approx0.6931$$`,
      ],
      answer: R`$\ln 2$`,
    },
    {
      variation: 'Center a ≠ 0',
      title: 'Taylor polynomial of √x at 4',
      problem: R`Find the degree-2 Taylor polynomial of $\sqrt x$ centered at $a = 4$, and use it to estimate $\sqrt{4.1}$.`,
      steps: [
        R`Choose $a = 4$ because $\sqrt4$ is easy. Derivatives: $f = x^{1/2}$, $f' = \dfrac12x^{-1/2}$, $f'' = -\dfrac14x^{-3/2}$.`,
        R`At $x = 4$: $f(4) = 2$, $f'(4) = \dfrac14$, $f''(4) = -\dfrac14\cdot\dfrac18 = -\dfrac{1}{32}$.`,
        R`$$T_2(x) = 2 + \frac14(x-4) - \frac{1}{32}\cdot\frac{(x-4)^2}{2!} = 2 + \frac{x-4}{4} - \frac{(x-4)^2}{64}$$`,
        R`$T_2(4.1) = 2 + 0.025 - 0.00015625 = 2.02484375$. The true value is $2.0248457\ldots$`,
      ],
      answer: R`$T_2 = 2 + \dfrac{x-4}{4} - \dfrac{(x-4)^2}{64}$; $\sqrt{4.1}\approx2.024844$`,
    },
    {
      variation: 'Lagrange bound',
      title: 'Guaranteeing accuracy for √e',
      problem: R`Use $T_3$ for $e^x$ at $0$ to approximate $e^{0.5}$, and bound the error with Lagrange's formula.`,
      steps: [
        R`$T_3(0.5) = 1 + 0.5 + \dfrac{0.25}{2} + \dfrac{0.125}{6} = 1.645833\ldots$`,
        R`The bound needs $M = \max|f^{(4)}|$ between $0$ and $0.5$. Every derivative is $e^x$, largest at $x = 0.5$: $e^{0.5} < e < 3$, or more tightly $e^{0.5} < 2$. Take $M = 2$.`,
        R`$$|R_3| \le\frac{M}{4!}|0.5|^4 = \frac{2}{24}\cdot\frac{1}{16} = \frac{1}{192}\approx0.0052$$`,
        R`Actual: $e^{0.5} = 1.648721\ldots$, so the true error is about $0.0029$, safely under the bound.`,
      ],
      answer: R`$e^{0.5}\approx1.6458$ with error at most $\dfrac{1}{192}\approx0.0052$`,
    },
    {
      variation: 'Series for a limit',
      title: 'Limits without L’Hôpital',
      problem: R`Find $\displaystyle\lim_{x\to0}\frac{\sin x - x}{x^3}$.`,
      steps: [
        R`L'Hôpital would need three rounds. Instead replace $\sin x$ with its series.`,
        R`$$\sin x - x = \left(x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots\right) - x = -\frac{x^3}{6} + \frac{x^5}{120} - \cdots$$`,
        R`Divide by $x^3$: $$\frac{\sin x - x}{x^3} = -\frac16 + \frac{x^2}{120} - \cdots$$`,
        R`As $x\to0$ every term after the first vanishes.`,
      ],
      answer: R`$-\dfrac16$`,
    },
  ],
  sets: [
    {
      name: 'Practice',
      blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Find the interval of convergence of $\displaystyle\sum_{n=1}^\infty\frac{(x-3)^n}{n\,2^n}$.`,
          type: 'mc',
          choices: [R`$(1, 5)$`, R`$[1, 5)$`, R`$(1, 5]$`, R`$[1, 5]$`],
          answer: 1,
          steps: [
            { title: 'Ratio test', html: R`$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-3|}{2}\cdot\frac{n}{n+1}\to\frac{|x-3|}{2}$$ Need $|x - 3| < 2$: center $3$, radius $2$, open interval $(1, 5)$.` },
            { title: 'Right endpoint x = 5', html: R`$\sum\dfrac{2^n}{n\,2^n} = \sum\dfrac1n$: the harmonic series diverges. Exclude $5$.` },
            { title: 'Left endpoint x = 1', html: R`$\sum\dfrac{(-2)^n}{n\,2^n} = \sum\dfrac{(-1)^n}{n}$: converges by the alternating series test. Include $1$.` },
            { title: 'Answer', html: R`$[1, 5)$.` },
          ],
          explain: R`Radius from the ratio test; endpoints by substituting and testing the resulting number series.`,
        },
        {
          q: R`Find the first four nonzero terms of the Maclaurin series of $\dfrac{1}{1+x^3}$. Enter your answer in terms of $x$, e.g. <code>1 - x + x^2</code>.`,
          type: 'expr',
          answer: '1-x^3+x^6-x^9',
          vars: ['x'],
          domain: [-0.8, 0.8],
          steps: [
            { title: 'Match a known series', html: R`$\dfrac{1}{1+x^3} = \dfrac{1}{1 - (-x^3)}$, a geometric series with $u = -x^3$.` },
            { title: 'Substitute', html: R`$$\sum_{n=0}^\infty(-x^3)^n = \sum_{n=0}^\infty(-1)^n x^{3n}$$` },
            { title: 'Write out terms', html: R`$$1 - x^3 + x^6 - x^9 + \cdots\quad(|x| < 1)$$` },
          ],
          explain: R`Substituting into the geometric series is the fastest route to many power series.`,
        },
        {
          q: R`Find $\displaystyle\sum_{n=1}^\infty\frac{n}{4^{\,n-1}}$. Give an exact value or a decimal.`,
          type: 'num',
          answer: '16/9',
          steps: [
            { title: 'Recognize the pattern', html: R`$\dfrac{n}{4^{n-1}} = n\left(\dfrac14\right)^{n-1}$: exactly the terms of $\sum n x^{n-1}$ at $x = \dfrac14$.` },
            { title: 'Differentiated geometric series', html: R`$$\sum_{n=1}^\infty n x^{n-1} = \frac{1}{(1-x)^2},\quad |x| < 1$$` },
            { title: 'Evaluate', html: R`$$\frac{1}{(3/4)^2} = \frac{16}{9}\approx1.778$$` },
          ],
          explain: R`Differentiating sum x^n produces the weights n you need.`,
        },
        {
          q: R`Find $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n\,3^n}$. Give an exact value or a decimal.`,
          type: 'num',
          answer: 'ln(4/3)',
          steps: [
            { title: 'Which series has 1/n?', html: R`Integrating the geometric series gives the $\dfrac1n$ weights: $$\ln(1+x) = \sum_{n=1}^\infty\frac{(-1)^{n+1}x^n}{n},\quad -1 < x\le1$$` },
            { title: 'Match', html: R`Our terms are $\dfrac{(-1)^{n+1}(1/3)^n}{n}$, so $x = \dfrac13$.` },
            { title: 'Evaluate', html: R`$$\ln\!\left(1 + \frac13\right) = \ln\frac43\approx0.2877$$` },
          ],
          explain: R`The ln(1+x) series is the integral of the alternating geometric series.`,
        },
        {
          q: R`Find the degree-2 Taylor polynomial of $f(x) = \dfrac1x$ centered at $a = 2$. Enter your answer in terms of $x$.`,
          type: 'expr',
          answer: '1/2-(x-2)/4+(x-2)^2/8',
          vars: ['x'],
          domain: [1, 3],
          steps: [
            { title: 'Derivatives', html: R`$f = x^{-1}$, $f' = -x^{-2}$, $f'' = 2x^{-3}$.` },
            { title: 'Evaluate at 2', html: R`$f(2) = \dfrac12$, $f'(2) = -\dfrac14$, $f''(2) = \dfrac{2}{8} = \dfrac14$.` },
            { title: 'Assemble', html: R`$$T_2(x) = \frac12 - \frac14(x-2) + \frac{1/4}{2!}(x-2)^2 = \frac12 - \frac{x-2}{4} + \frac{(x-2)^2}{8}$$` },
          ],
          explain: R`Away from 0, keep powers of (x − a) and divide each derivative by n!.`,
        },
        {
          q: R`Use series to find $\displaystyle\lim_{x\to0}\frac{1 - \cos x - \frac{x^2}{2}}{x^4}$. Give an exact value or a decimal.`,
          type: 'num',
          answer: '-1/24',
          steps: [
            { title: 'Expand cos x', html: R`$\cos x = 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24} - \dfrac{x^6}{720} + \cdots$` },
            { title: 'Simplify the numerator', html: R`$$1 - \cos x - \frac{x^2}{2} = -\frac{x^4}{24} + \frac{x^6}{720} - \cdots$$` },
            { title: 'Divide and take the limit', html: R`$$\frac{\cdots}{x^4} = -\frac{1}{24} + \frac{x^2}{720} - \cdots\to-\frac{1}{24}$$` },
          ],
          explain: R`Series expose exactly which power survives the cancellation.`,
        },
      ],
    },
    {
      name: 'Challenge',
      blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`Using Lagrange's bound with $M = 3$ (since $e^x < 3$ on $[0,1]$), what is the smallest degree $n$ for which $T_n(1)$ for $e^x$ at $0$ is guaranteed to approximate $e$ within $0.001$?`,
          type: 'num',
          answer: '6',
          steps: [
            { title: 'The bound', html: R`$$|e - T_n(1)|\le\frac{M}{(n+1)!}|1 - 0|^{n+1} = \frac{3}{(n+1)!}$$` },
            { title: 'Inequality', html: R`Need $\dfrac{3}{(n+1)!} < 0.001$, i.e. $(n+1)! > 3000$.` },
            { title: 'Factorials', html: R`$6! = 720$ (too small), $7! = 5040$ (enough). So $n + 1 = 7$.` },
            { title: 'Answer', html: R`$n = 6$. Indeed $T_6(1) = 2.71806$, off from $e$ by about $0.0002$.` },
          ],
          explain: R`Factorials in the denominator make Taylor errors shrink very fast.`,
        },
        {
          q: R`Use the first three nonzero terms of a series to approximate $\displaystyle\int_0^1\sin(x^2)\,dx$. Give a decimal.`,
          type: 'num',
          answer: '1/3-1/42+1/1320',
          steps: [
            { title: 'Substitute into sin', html: R`$$\sin(x^2) = x^2 - \frac{x^6}{3!} + \frac{x^{10}}{5!} - \cdots$$` },
            { title: 'Integrate term by term', html: R`$$\int_0^1 = \frac13 - \frac{1}{7\cdot6} + \frac{1}{11\cdot120} - \cdots = \frac13 - \frac1{42} + \frac1{1320} - \cdots$$` },
            { title: 'Add', html: R`$0.333333 - 0.023810 + 0.000758 = 0.310281$` },
            { title: 'Error check', html: R`Alternating series: the error is below the next term, $\dfrac{1}{15\cdot5040}\approx0.000013$.` },
          ],
          explain: R`Integrals with no elementary antiderivative become easy sums with series.`,
        },
        {
          q: R`Let $f(x) = x^2e^{x^2}$. Find $f^{(10)}(0)$, the tenth derivative at $0$, without differentiating ten times.`,
          type: 'num',
          answer: '151200',
          steps: [
            { title: 'Build the series', html: R`$$e^{x^2} = \sum_{n=0}^\infty\frac{x^{2n}}{n!}\quad\Rightarrow\quad x^2e^{x^2} = \sum_{n=0}^\infty\frac{x^{2n+2}}{n!}$$` },
            { title: 'Find the x^10 coefficient', html: R`$2n + 2 = 10$ gives $n = 4$: coefficient $\dfrac{1}{4!} = \dfrac{1}{24}$.` },
            { title: 'Match with Taylor', html: R`The $x^{10}$ coefficient is also $\dfrac{f^{(10)}(0)}{10!}$. So $$f^{(10)}(0) = \frac{10!}{24} = \frac{3628800}{24} = 151200$$` },
          ],
          explain: R`Coefficient = derivative over factorial, so a known series hands you derivatives for free.`,
        },
        {
          q: R`On paper, sketch $y = \sin x$ on $[-2\pi, 2\pi]$ together with its Maclaurin polynomials $T_1$, $T_3$ and $T_5$. Where does each one start to peel away from the sine curve?`,
          type: 'self',
          reveal: R`$T_1 = x$ hugs $\sin x$ only for roughly $|x| < 0.5$. $T_3 = x - \dfrac{x^3}{6}$ stays close until about $|x|\approx1.5$, then dives (it goes to $-\infty$ as $x\to\infty$). $T_5 = x - \dfrac{x^3}{6} + \dfrac{x^5}{120}$ follows the curve past $|x|\approx2.5$ before shooting up. Each extra term extends the good fit farther from the center, and the polynomials alternate between overshooting and undershooting.`,
          plot: {
            fns: ['sin(x)', 'x-x^3/6', 'x-x^3/6+x^5/120'],
            view: [-6.3, 6.3, -3, 3],
            points: [[0, 0, 'center']],
          },
          steps: [
            { title: 'Draw sin x', html: R`Mark the zeros at multiples of $\pi$ and the peaks $\pm1$.` },
            { title: 'Add T1 and T3', html: R`$T_1 = x$ is the tangent line at $0$. $T_3$ is a cubic that bends back down with zeros at $x = 0, \pm\sqrt6\approx\pm2.45$.` },
            { title: 'Add T5', html: R`$T_5$ adds $\dfrac{x^5}{120}$, which is tiny near $0$ but eventually dominates and sends the curve up for large $x$.` },
            { title: 'Compare', html: R`Notice where each polynomial leaves the sine curve; the agreement zone grows with the degree.` },
          ],
          explain: R`Taylor polynomials are local: the more terms, the wider the neighborhood of good agreement.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
/* Parametric & Polar Curves                                           */
/* ------------------------------------------------------------------ */
CJ.addPractice('parametric', {
  examples: [
    {
      variation: 'Eliminate t',
      title: 'An ellipse in disguise',
      problem: R`Eliminate the parameter: $x = 1 + 2\cos t$, $y = -1 + 3\sin t$, $0\le t\le2\pi$. Describe the curve and its direction.`,
      steps: [
        R`Isolate the trig functions: $\cos t = \dfrac{x - 1}{2}$ and $\sin t = \dfrac{y + 1}{3}$.`,
        R`Use $\cos^2 t + \sin^2 t = 1$: $$\left(\frac{x-1}{2}\right)^2 + \left(\frac{y+1}{3}\right)^2 = 1$$`,
        R`That is an ellipse centered at $(1, -1)$ with horizontal semi-axis $2$ and vertical semi-axis $3$.`,
        R`Direction: at $t = 0$ the point is $(3, -1)$; at $t = \dfrac\pi2$ it is $(1, 2)$. It moves counterclockwise, once around.`,
      ],
      answer: R`$\dfrac{(x-1)^2}{4} + \dfrac{(y+1)^2}{9} = 1$, traced once counterclockwise`,
    },
    {
      variation: 'Second derivative',
      title: 'Concavity of a parametric curve',
      problem: R`For $x = t^2$, $y = t^3 - 3t$, find $\dfrac{dy}{dx}$ and $\dfrac{d^2y}{dx^2}$. Where is the curve concave up?`,
      steps: [
        R`$\dfrac{dx}{dt} = 2t$, $\dfrac{dy}{dt} = 3t^2 - 3$, so $$\frac{dy}{dx} = \frac{3t^2 - 3}{2t}$$`,
        R`Differentiate the slope with respect to $t$ (quotient rule): $$\frac{d}{dt}\left(\frac{3t^2-3}{2t}\right) = \frac{6t\cdot2t - (3t^2-3)\cdot2}{4t^2} = \frac{6t^2 + 6}{4t^2}$$`,
        R`Divide by $\dfrac{dx}{dt} = 2t$ once more: $$\frac{d^2y}{dx^2} = \frac{6t^2+6}{4t^2}\cdot\frac{1}{2t} = \frac{3(t^2+1)}{4t^3}$$`,
        R`The sign is the sign of $t^3$: concave up for $t > 0$, concave down for $t < 0$.`,
      ],
      answer: R`$\dfrac{dy}{dx} = \dfrac{3(t^2-1)}{2t}$, $\dfrac{d^2y}{dx^2} = \dfrac{3(t^2+1)}{4t^3}$; concave up for $t > 0$`,
    },
    {
      variation: 'Tangent lines',
      title: 'A curve that crosses itself',
      problem: R`For $x = t^2 - 1$, $y = t^3 - t$: find the tangent line at $t = 2$, and the tangent lines where the curve passes through the origin.`,
      steps: [
        R`Slope: $\dfrac{dy}{dx} = \dfrac{3t^2 - 1}{2t}$.`,
        R`At $t = 2$: point $(3, 6)$, slope $\dfrac{11}{4}$. Tangent: $y - 6 = \dfrac{11}{4}(x - 3)$.`,
        R`The origin: $x = 0$ needs $t = \pm1$, and both give $y = 0$. The curve passes through $(0, 0)$ <b>twice</b>.`,
        R`At $t = 1$ the slope is $\dfrac{2}{2} = 1$; at $t = -1$ it is $\dfrac{2}{-2} = -1$. Two tangent lines: $y = x$ and $y = -x$.`,
        R`Bonus: horizontal tangents where $3t^2 - 1 = 0$ ($t = \pm\dfrac1{\sqrt3}$), a vertical tangent at $t = 0$, the point $(-1, 0)$.`,
      ],
      answer: R`$y = \dfrac{11}{4}x - \dfrac94$ at $t = 2$; at the origin both $y = x$ and $y = -x$`,
    },
    {
      variation: 'Arc length',
      title: 'Length of a logarithmic spiral',
      problem: R`Find the length of $x = e^t\cos t$, $y = e^t\sin t$ for $0\le t\le1$.`,
      steps: [
        R`Product rule: $x' = e^t(\cos t - \sin t)$, $y' = e^t(\sin t + \cos t)$.`,
        R`Square and add; the cross terms cancel: $$(x')^2 + (y')^2 = e^{2t}\left[(\cos t - \sin t)^2 + (\sin t + \cos t)^2\right] = 2e^{2t}$$`,
        R`Speed $= \sqrt2\,e^t$, so $$L = \int_0^1\sqrt2\,e^t\,dt = \sqrt2(e - 1)$$`,
      ],
      answer: R`$\sqrt2(e-1)\approx2.430$`,
    },
    {
      variation: 'Rectangular → polar',
      title: 'Points and lines in polar form',
      problem: R`(a) Write the point $(-1, \sqrt3)$ in polar coordinates. (b) Write the line $x + y = 1$ as a polar equation.`,
      steps: [
        R`(a) $r = \sqrt{(-1)^2 + 3} = 2$. $\tan\theta = -\sqrt3$, but the point is in quadrant II, so $\theta = \dfrac{2\pi}{3}$ (not $-\dfrac\pi3$).`,
        R`Check: $2\cos\dfrac{2\pi}3 = -1$, $2\sin\dfrac{2\pi}3 = \sqrt3$. ✓ (Also valid: $(-2, -\dfrac\pi3)$.)`,
        R`(b) Substitute $x = r\cos\theta$, $y = r\sin\theta$: $r\cos\theta + r\sin\theta = 1$.`,
        R`Solve for $r$: $$r = \frac{1}{\cos\theta + \sin\theta}$$`,
      ],
      answer: R`(a) $\left(2, \dfrac{2\pi}{3}\right)$; (b) $r = \dfrac{1}{\cos\theta + \sin\theta}$`,
    },
    {
      variation: 'Area between',
      title: 'Inside a circle, outside a cardioid',
      problem: R`Find the area inside $r = 3\cos\theta$ and outside $r = 1 + \cos\theta$.`,
      steps: [
        R`Intersections: $3\cos\theta = 1 + \cos\theta\Rightarrow\cos\theta = \dfrac12$, so $\theta = \pm\dfrac\pi3$.`,
        R`Between those angles the circle is the outer curve. Area = outer wedges minus inner wedges: $$A = \frac12\int_{-\pi/3}^{\pi/3}\left[(3\cos\theta)^2 - (1+\cos\theta)^2\right]\,d\theta$$`,
        R`Use symmetry and simplify: $$A = \int_0^{\pi/3}\left(8\cos^2\theta - 2\cos\theta - 1\right)\,d\theta = \int_0^{\pi/3}\left(3 + 4\cos2\theta - 2\cos\theta\right)\,d\theta$$`,
        R`$$= \Big[3\theta + 2\sin2\theta - 2\sin\theta\Big]_0^{\pi/3} = \pi + \sqrt3 - \sqrt3 = \pi$$`,
      ],
      answer: R`$\pi$`,
    },
    {
      variation: 'Polar slope',
      title: 'Tangent to a cardioid',
      problem: R`Find the slope of the tangent line to $r = 1 + \cos\theta$ at $\theta = \dfrac\pi2$.`,
      steps: [
        R`Treat the polar curve as parametric in $\theta$: $x = r\cos\theta$, $y = r\sin\theta$. Then $$\frac{dy}{dx} = \frac{r'\sin\theta + r\cos\theta}{r'\cos\theta - r\sin\theta}$$`,
        R`At $\theta = \dfrac\pi2$: $r = 1$, $r' = -\sin\theta = -1$, $\sin\theta = 1$, $\cos\theta = 0$.`,
        R`Numerator: $(-1)(1) + (1)(0) = -1$. Denominator: $(-1)(0) - (1)(1) = -1$.`,
        R`Slope $= \dfrac{-1}{-1} = 1$, at the point $(x, y) = (0, 1)$. The tangent line is $y = x + 1$.`,
      ],
      answer: R`Slope $1$; tangent $y = x + 1$`,
    },
  ],
  sets: [
    {
      name: 'Practice',
      blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Eliminate the parameter from $x = e^t$, $y = e^{-2t}$ ($t$ any real number). Which describes the curve?`,
          type: 'mc',
          choices: [R`$y = x^2$, all $x$`, R`$y = \dfrac{1}{x^2}$, $x > 0$`, R`$y = -2x$, $x > 0$`, R`$y = \dfrac{1}{x^2}$, all $x\ne0$`],
          answer: 1,
          steps: [
            { title: 'Relate the two', html: R`$e^{-2t} = (e^t)^{-2}$.` },
            { title: 'Substitute', html: R`$y = x^{-2} = \dfrac{1}{x^2}$.` },
            { title: 'Watch the domain', html: R`$x = e^t$ is always positive, so only the right branch $x > 0$ is traced (from near the $y$-axis toward the right as $t$ increases).` },
          ],
          explain: R`After eliminating t, restrict x and y to the values the parametrization can actually produce.`,
        },
        {
          q: R`For $x = \ln t$, $y = t^2 + t$ ($t > 0$), find $\dfrac{dy}{dx}$ in terms of $t$. Enter your answer in terms of $t$, e.g. <code>t^2 + 1</code>.`,
          type: 'expr',
          answer: '2t^2+t',
          vars: ['t'],
          domain: [0.5, 3],
          steps: [
            { title: 'Differentiate each', html: R`$\dfrac{dx}{dt} = \dfrac1t$, $\dfrac{dy}{dt} = 2t + 1$.` },
            { title: 'Divide', html: R`$$\frac{dy}{dx} = \frac{2t+1}{1/t} = t(2t+1)$$` },
            { title: 'Simplify', html: R`$2t^2 + t$.` },
          ],
          explain: R`dy/dx = (dy/dt)/(dx/dt); dividing by 1/t multiplies by t.`,
        },
        {
          q: R`For $x = \cos t$, $y = \sin t$, find $\dfrac{d^2y}{dx^2}$ at $t = \dfrac\pi4$. Give an exact value or a decimal.`,
          type: 'num',
          answer: '-2*sqrt(2)',
          steps: [
            { title: 'First derivative', html: R`$\dfrac{dy}{dx} = \dfrac{\cos t}{-\sin t} = -\cot t$.` },
            { title: 'Differentiate in t', html: R`$\dfrac{d}{dt}(-\cot t) = \csc^2 t$.` },
            { title: 'Divide by dx/dt', html: R`$$\frac{d^2y}{dx^2} = \frac{\csc^2 t}{-\sin t} = -\csc^3 t$$` },
            { title: 'Evaluate', html: R`$\csc\dfrac\pi4 = \sqrt2$, so $-(\sqrt2)^3 = -2\sqrt2\approx-2.828$. Negative: the top of the circle is concave down, as it should be.` },
          ],
          explain: R`Second derivative: differentiate dy/dx in t, then divide by dx/dt again.`,
        },
        {
          q: R`Find the $y$-intercept of the tangent line to $x = t^3$, $y = t^2 + 1$ at $t = 1$. Give an exact value or a decimal.`,
          type: 'num',
          answer: '4/3',
          steps: [
            { title: 'Point', html: R`At $t = 1$: $(x, y) = (1, 2)$.` },
            { title: 'Slope', html: R`$\dfrac{dy}{dx} = \dfrac{2t}{3t^2}$; at $t = 1$ it is $\dfrac23$.` },
            { title: 'Line', html: R`$y - 2 = \dfrac23(x - 1)$, i.e. $y = \dfrac23x + \dfrac43$.` },
            { title: 'Intercept', html: R`At $x = 0$: $y = \dfrac43$.` },
          ],
          explain: R`A parametric tangent line needs only the point and the slope at one value of t.`,
        },
        {
          q: R`Find the length of the astroid arc $x = \cos^3t$, $y = \sin^3t$ for $0\le t\le\dfrac\pi2$. Give an exact value or a decimal.`,
          type: 'num',
          answer: '3/2',
          steps: [
            { title: 'Derivatives', html: R`$x' = -3\cos^2t\sin t$, $y' = 3\sin^2t\cos t$.` },
            { title: 'Speed', html: R`$$(x')^2 + (y')^2 = 9\sin^2t\cos^2t(\cos^2t + \sin^2t) = 9\sin^2t\cos^2t$$ so speed $= 3\sin t\cos t$ on $[0, \dfrac\pi2]$.` },
            { title: 'Integrate', html: R`$$L = \int_0^{\pi/2}3\sin t\cos t\,dt = \frac32\Big[\sin^2t\Big]_0^{\pi/2} = \frac32$$` },
          ],
          explain: R`Factor before taking the square root; the whole astroid has length 4 times this, 6.`,
        },
        {
          q: R`Find the total area enclosed by all petals of the rose $r = 2\sin3\theta$. Give an exact value or a decimal.`,
          type: 'num',
          answer: 'pi',
          steps: [
            { title: 'How many petals?', html: R`$k = 3$ is odd, so there are $3$ petals, and the curve is traced once for $0\le\theta\le\pi$.` },
            { title: 'Set up', html: R`$$A = \frac12\int_0^\pi4\sin^23\theta\,d\theta = \int_0^\pi(1 - \cos6\theta)\,d\theta$$` },
            { title: 'Integrate', html: R`$$= \Big[\theta - \frac{\sin6\theta}{6}\Big]_0^\pi = \pi$$` },
            { title: 'Check', html: R`Each petal has area $\dfrac\pi3$. (Integrating over $[0, 2\pi]$ would trace the curve twice and double-count.)` },
          ],
          explain: R`Integrate over exactly one tracing of the curve: for odd k, θ from 0 to π.`,
        },
      ],
    },
    {
      name: 'Challenge',
      blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`Find the area inside the cardioid $r = 1 + \cos\theta$ and outside the circle $r = 1$. Give an exact value or a decimal.`,
          type: 'num',
          answer: '2+pi/4',
          steps: [
            { title: 'Intersections', html: R`$1 + \cos\theta = 1\Rightarrow\cos\theta = 0$, so $\theta = \pm\dfrac\pi2$. Between them the cardioid is outside.` },
            { title: 'Set up', html: R`$$A = \frac12\int_{-\pi/2}^{\pi/2}\left[(1+\cos\theta)^2 - 1\right]\,d\theta = \int_0^{\pi/2}\left(2\cos\theta + \cos^2\theta\right)\,d\theta$$` },
            { title: 'Integrate', html: R`$\int_0^{\pi/2}2\cos\theta\,d\theta = 2$ and $\int_0^{\pi/2}\cos^2\theta\,d\theta = \dfrac\pi4$.` },
            { title: 'Answer', html: R`$A = 2 + \dfrac\pi4\approx2.785$.` },
          ],
          explain: R`Area between polar curves: one half times (outer squared minus inner squared), between intersection angles.`,
        },
        {
          q: R`Find the slope of the tangent line to the spiral $r = \theta$ at $\theta = \dfrac\pi2$. Give an exact value or a decimal.`,
          type: 'num',
          answer: '-2/pi',
          steps: [
            { title: 'Polar slope formula', html: R`$$\frac{dy}{dx} = \frac{r'\sin\theta + r\cos\theta}{r'\cos\theta - r\sin\theta}$$` },
            { title: 'Values', html: R`At $\theta = \dfrac\pi2$: $r = \dfrac\pi2$, $r' = 1$, $\sin\theta = 1$, $\cos\theta = 0$.` },
            { title: 'Compute', html: R`Numerator $= 1$; denominator $= -\dfrac\pi2$. Slope $= -\dfrac2\pi\approx-0.637$.` },
            { title: 'Interpret', html: R`The point is $(0, \dfrac\pi2)$ on the positive $y$-axis; the spiral is heading left and slightly up there as it winds outward (velocity $\left(\dfrac{dx}{d\theta}, \dfrac{dy}{d\theta}\right) = \left(-\dfrac\pi2, 1\right)$).` },
          ],
          explain: R`Polar slopes come from treating x = r cos θ, y = r sin θ as parametric equations in θ.`,
        },
        {
          q: R`The lemniscate $(x^2 + y^2)^2 = 4(x^2 - y^2)$ looks hopeless in $x$ and $y$. Convert it to polar form and find the total area it encloses (both loops). Give an exact value or a decimal.`,
          type: 'num',
          answer: '4',
          steps: [
            { title: 'Convert', html: R`$x^2 + y^2 = r^2$ and $x^2 - y^2 = r^2(\cos^2\theta - \sin^2\theta) = r^2\cos2\theta$. So $r^4 = 4r^2\cos2\theta$, i.e. $r^2 = 4\cos2\theta$.` },
            { title: 'Find one loop', html: R`$r^2\ge0$ requires $\cos2\theta\ge0$; the right loop is $-\dfrac\pi4\le\theta\le\dfrac\pi4$.` },
            { title: 'Area of one loop', html: R`$$\frac12\int_{-\pi/4}^{\pi/4}4\cos2\theta\,d\theta = \Big[\sin2\theta\Big]_{-\pi/4}^{\pi/4} = 2$$` },
            { title: 'Both loops', html: R`By symmetry the left loop is the same: total area $4$.` },
          ],
          explain: R`Polar form often turns an ugly Cartesian equation into a one-line integral; the formula uses r², which here is given directly.`,
        },
        {
          q: R`On paper, sketch the limaçon $r = 1 + 2\cos\theta$ for $0\le\theta\le2\pi$. Mark where it passes through the origin and identify the inner loop.`,
          type: 'self',
          reveal: R`A limaçon with an inner loop. It starts at $(3, 0)$ when $\theta = 0$, crosses the positive $y$-axis at $(0, 1)$ when $\theta = \dfrac\pi2$, and reaches the origin when $1 + 2\cos\theta = 0$, at $\theta = \dfrac{2\pi}3$ and $\theta = \dfrac{4\pi}3$. Between those angles $r < 0$, so the curve is drawn on the opposite side, forming a small inner loop that reaches out to $x = 1$ (at $\theta = \pi$, $r = -1$, which plots at $(1, 0)$). The whole curve is symmetric about the $x$-axis.`,
          steps: [
            { title: 'Make a table', html: R`$\theta = 0, \dfrac\pi3, \dfrac\pi2, \dfrac{2\pi}3, \pi$: $r = 3, 2, 1, 0, -1$.` },
            { title: 'Find the zeros', html: R`$r = 0$ when $\cos\theta = -\dfrac12$: $\theta = \dfrac{2\pi}3, \dfrac{4\pi}3$. The curve passes through the origin at these angles.` },
            { title: 'Handle negative r', html: R`For $\dfrac{2\pi}3 < \theta < \dfrac{4\pi}3$, $r < 0$: plot each point in the opposite direction. This traces the inner loop on the right side of the origin.` },
            { title: 'Use symmetry', html: R`$\cos$ is even, so the graph is symmetric about the $x$-axis. Sketch the top half and mirror it.` },
          ],
          explain: R`An inner loop appears whenever |b| > |a| in r = a + b cos θ, because r turns negative.`,
        },
      ],
    },
  ],
});
