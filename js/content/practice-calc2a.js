/* Practice layer, Calc II part A: techniques, applications, improper, series */

/* ------------------------------------------------------------------ */
/* Integration Techniques                                              */
/* ------------------------------------------------------------------ */
import { CJ, R } from '../core.js';

CJ.addPractice('techniques', {
  examples: [
    {
      variation: 'Tabular, 3 rounds',
      title: 'Tabular integration with a cubic',
      problem: R`Evaluate $\displaystyle\int x^3 e^{2x}\,dx$.`,
      steps: [
        R`LIATE says $u = x^3$ (algebraic) and $dv = e^{2x}\,dx$. Parts would need three rounds, so set up a table.`,
        R`Derivatives of $u$: $\;x^3,\ 3x^2,\ 6x,\ 6,\ 0$. Repeated integrals of $e^{2x}$: $\;\tfrac12 e^{2x},\ \tfrac14 e^{2x},\ \tfrac18 e^{2x},\ \tfrac1{16}e^{2x}$.`,
        R`Multiply along the diagonals with signs $+,-,+,-$: $$\tfrac12x^3e^{2x} - \tfrac34x^2e^{2x} + \tfrac34xe^{2x} - \tfrac38e^{2x}$$`,
        R`Factor out $e^{2x}$: $$\int x^3e^{2x}\,dx = e^{2x}\left(\frac{x^3}{2} - \frac{3x^2}{4} + \frac{3x}{4} - \frac38\right) + C$$`,
        R`Check: differentiating $e^{2x}P(x)$ gives $e^{2x}(2P + P')$, and $2P + P' = x^3$ exactly.`,
      ],
      answer: R`$e^{2x}\left(\dfrac{x^3}{2} - \dfrac{3x^2}{4} + \dfrac{3x}{4} - \dfrac38\right) + C$`,
    },
    {
      variation: 'Cyclic parts',
      title: 'When parts brings the integral back',
      problem: R`Evaluate $I = \displaystyle\int e^x \sin x\,dx$.`,
      steps: [
        R`Neither factor ever gets simpler, so expect a loop. Take $u = \sin x$, $dv = e^x\,dx$: $$I = e^x\sin x - \int e^x\cos x\,dx$$`,
        R`Parts again on the new integral, <b>keeping the same roles</b> ($u = \cos x$, $dv = e^x\,dx$): $$\int e^x\cos x\,dx = e^x\cos x + \int e^x\sin x\,dx = e^x\cos x + I$$`,
        R`Substitute back: $I = e^x\sin x - e^x\cos x - I$.`,
        R`The original integral reappeared, so solve for it like an unknown: $$2I = e^x(\sin x - \cos x) \quad\Longrightarrow\quad I = \frac{e^x(\sin x - \cos x)}{2} + C$$`,
      ],
      answer: R`$\dfrac{e^x(\sin x - \cos x)}{2} + C$`,
    },
    {
      variation: 'ln x alone',
      title: 'Parts with an invisible dv',
      problem: R`Evaluate $\displaystyle\int \ln x\,dx$.`,
      steps: [
        R`There is no visible product, but you can always write $\ln x = \ln x \cdot 1$. Logarithms come first in LIATE, so $u = \ln x$, $dv = dx$.`,
        R`Then $du = \dfrac{1}{x}\,dx$ and $v = x$.`,
        R`$$\int \ln x\,dx = x\ln x - \int x\cdot\frac1x\,dx = x\ln x - \int 1\,dx$$`,
        R`$$= x\ln x - x + C$$ The same trick handles $\int \arctan x\,dx$ and $\int \arcsin x\,dx$.`,
      ],
      answer: R`$x\ln x - x + C$`,
    },
    {
      variation: 'sin·cos, odd',
      title: 'Mixed powers, one of them odd',
      problem: R`Evaluate $\displaystyle\int \sin^2 x\cos^3 x\,dx$.`,
      steps: [
        R`The cosine power is odd, so peel off one $\cos x$ to be part of $du$: $\;\sin^2 x\cos^2 x\cdot\cos x$.`,
        R`Convert the remaining even power: $\cos^2 x = 1 - \sin^2 x$, so the integrand is $\sin^2 x(1-\sin^2 x)\cos x$.`,
        R`Let $u = \sin x$, $du = \cos x\,dx$: $$\int u^2(1-u^2)\,du = \int (u^2 - u^4)\,du = \frac{u^3}{3} - \frac{u^5}{5} + C$$`,
        R`Back-substitute: $\dfrac{\sin^3 x}{3} - \dfrac{\sin^5 x}{5} + C$.`,
      ],
      answer: R`$\dfrac{\sin^3 x}{3} - \dfrac{\sin^5 x}{5} + C$`,
    },
    {
      variation: 'tan & sec',
      title: 'Even power of secant',
      problem: R`Evaluate $\displaystyle\int \tan^3 x\sec^4 x\,dx$.`,
      steps: [
        R`Rule of thumb: if the power of $\sec$ is <b>even</b>, save $\sec^2 x$ for $du$ and let $u = \tan x$. (If the power of $\tan$ is <b>odd</b>, save $\sec x\tan x$ and let $u = \sec x$.)`,
        R`Split: $\tan^3 x\sec^2 x\cdot\sec^2 x$, and convert $\sec^2 x = 1 + \tan^2 x$: $$\tan^3 x(1 + \tan^2 x)\sec^2 x$$`,
        R`With $u = \tan x$, $du = \sec^2 x\,dx$: $$\int u^3(1+u^2)\,du = \frac{u^4}{4} + \frac{u^6}{6} + C$$`,
        R`$$= \frac{\tan^4 x}{4} + \frac{\tan^6 x}{6} + C$$`,
      ],
      answer: R`$\dfrac{\tan^4 x}{4} + \dfrac{\tan^6 x}{6} + C$`,
    },
    {
      variation: 'x = a tan θ',
      title: 'Trig substitution with a sum of squares',
      problem: R`Evaluate $\displaystyle\int \frac{dx}{x^2\sqrt{x^2+4}}$.`,
      steps: [
        R`$\sqrt{x^2 + a^2}$ with $a = 2$ calls for $x = 2\tan\theta$, $dx = 2\sec^2\theta\,d\theta$, and $\sqrt{x^2+4} = 2\sec\theta$.`,
        R`$$\int \frac{2\sec^2\theta\,d\theta}{4\tan^2\theta\cdot 2\sec\theta} = \frac14\int\frac{\sec\theta}{\tan^2\theta}\,d\theta = \frac14\int\frac{\cos\theta}{\sin^2\theta}\,d\theta$$`,
        R`Let $w = \sin\theta$: $\;\dfrac14\int w^{-2}\,dw = -\dfrac{1}{4\sin\theta} + C$.`,
        R`Reference triangle: $\tan\theta = \dfrac{x}{2}$, so opposite $= x$, adjacent $= 2$, hypotenuse $= \sqrt{x^2+4}$, and $\sin\theta = \dfrac{x}{\sqrt{x^2+4}}$.`,
        R`$$\int \frac{dx}{x^2\sqrt{x^2+4}} = -\frac{\sqrt{x^2+4}}{4x} + C$$`,
      ],
      answer: R`$-\dfrac{\sqrt{x^2+4}}{4x} + C$`,
    },
    {
      variation: 'x = a sec θ',
      title: 'Trig substitution with a difference x² − a²',
      problem: R`Evaluate $\displaystyle\int \frac{\sqrt{x^2-9}}{x}\,dx$ for $x > 3$.`,
      steps: [
        R`$\sqrt{x^2 - a^2}$ with $a = 3$: let $x = 3\sec\theta$, $dx = 3\sec\theta\tan\theta\,d\theta$, and $\sqrt{x^2-9} = 3\tan\theta$.`,
        R`$$\int \frac{3\tan\theta}{3\sec\theta}\cdot 3\sec\theta\tan\theta\,d\theta = 3\int \tan^2\theta\,d\theta = 3\int(\sec^2\theta - 1)\,d\theta$$`,
        R`$$= 3\tan\theta - 3\theta + C$$`,
        R`Back to $x$: $\tan\theta = \dfrac{\sqrt{x^2-9}}{3}$ and $\theta = \operatorname{arcsec}\dfrac{x}{3}$.`,
        R`$$\int \frac{\sqrt{x^2-9}}{x}\,dx = \sqrt{x^2-9} - 3\,\operatorname{arcsec}\frac{x}{3} + C$$`,
      ],
      answer: R`$\sqrt{x^2-9} - 3\operatorname{arcsec}(x/3) + C$`,
    },
    {
      variation: 'Repeated + quadratic',
      title: 'Partial fractions: repeated and irreducible factors',
      problem: R`Evaluate $\displaystyle\int \frac{2x^2 + x + 1}{x^2(x^2+1)}\,dx$.`,
      steps: [
        R`$x^2$ is a <b>repeated</b> linear factor (two terms) and $x^2+1$ is an <b>irreducible quadratic</b> (linear numerator): $$\frac{2x^2+x+1}{x^2(x^2+1)} = \frac{A}{x} + \frac{B}{x^2} + \frac{Cx + D}{x^2+1}$$`,
        R`Clear denominators: $2x^2 + x + 1 = Ax(x^2+1) + B(x^2+1) + (Cx+D)x^2$.`,
        R`$x = 0$ gives $B = 1$. Matching coefficients: $x^3$: $A + C = 0$; $x^2$: $B + D = 2$; $x^1$: $A = 1$. So $A = 1$, $B = 1$, $C = -1$, $D = 1$.`,
        R`$$\int\left(\frac1x + \frac1{x^2} + \frac{1}{x^2+1} - \frac{x}{x^2+1}\right)\,dx$$ The last piece is a $u$-substitution with $u = x^2+1$.`,
        R`$$= \ln|x| - \frac1x + \arctan x - \tfrac12\ln(x^2+1) + C$$`,
      ],
      answer: R`$\ln|x| - \dfrac1x + \arctan x - \tfrac12\ln(x^2+1) + C$`,
    },
  ],
  sets: [
    {
      name: 'Practice',
      blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Find an antiderivative of $x\ln x$ (use $C = 0$). Enter your answer in terms of $x$, e.g. <code>x^2 ln(x) - x</code>.`,
          type: 'expr', answer: 'x^2*ln(x)/2 - x^2/4', vars: ['x'], domain: [0.5, 3],
          steps: [
            { title: 'Pick u', html: R`LIATE: logarithm beats algebraic, so $u = \ln x$ and $dv = x\,dx$.` },
            { title: 'Differentiate and integrate', html: R`$du = \dfrac1x\,dx$ and $v = \dfrac{x^2}{2}$.` },
            { title: 'Apply parts', html: R`$$\int x\ln x\,dx = \frac{x^2}{2}\ln x - \int \frac{x^2}{2}\cdot\frac1x\,dx = \frac{x^2}{2}\ln x - \int\frac{x}{2}\,dx$$` },
            { title: 'Finish', html: R`$$= \frac{x^2\ln x}{2} - \frac{x^2}{4}$$` },
          ],
          explain: R`When a logarithm is present it almost always plays $u$, because differentiating turns it into a simple power.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_0^{\pi} x^2\sin x\,dx$. Give an exact value or a decimal.`,
          type: 'num', answer: 'pi^2 - 4',
          steps: [
            { title: 'First round', html: R`$u = x^2$, $dv = \sin x\,dx$: $$\int x^2\sin x\,dx = -x^2\cos x + \int 2x\cos x\,dx$$` },
            { title: 'Second round', html: R`$u = 2x$, $dv = \cos x\,dx$: $$\int 2x\cos x\,dx = 2x\sin x - \int 2\sin x\,dx = 2x\sin x + 2\cos x$$` },
            { title: 'Antiderivative', html: R`$$F(x) = -x^2\cos x + 2x\sin x + 2\cos x$$` },
            { title: 'Evaluate', html: R`$F(\pi) = \pi^2 + 0 - 2$ and $F(0) = 2$, so the integral is $\pi^2 - 4 \approx 5.870$.` },
          ],
          explain: R`A power $x^n$ needs $n$ rounds of parts; each round knocks the power down by one.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_0^{\pi/2}\sin^2 x\cos^2 x\,dx$. Give an exact value or a decimal.`,
          type: 'num', answer: 'pi/16',
          steps: [
            { title: 'Both powers even', html: R`No odd power to peel off, so use identities to lower the powers.` },
            { title: 'Double angle', html: R`$$\sin^2 x\cos^2 x = \tfrac14\sin^2 2x = \frac{1-\cos 4x}{8}$$` },
            { title: 'Integrate', html: R`$$\int_0^{\pi/2}\frac{1-\cos 4x}{8}\,dx = \left[\frac{x}{8} - \frac{\sin 4x}{32}\right]_0^{\pi/2}$$` },
            { title: 'Evaluate', html: R`$\sin 2\pi = 0$, so the value is $\dfrac{\pi}{16} \approx 0.196$.` },
          ],
          explain: R`Even powers: half-angle identities. Odd powers: peel one off and substitute.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_0^{\pi/4}\tan^3 x\sec x\,dx$. Give an exact value or a decimal.`,
          type: 'num', answer: '(2 - sqrt(2))/3',
          steps: [
            { title: 'Odd power of tan', html: R`Save $\sec x\tan x\,dx$ for $du$ with $u = \sec x$, and convert the leftover $\tan^2 x = \sec^2 x - 1$.` },
            { title: 'Substitute', html: R`$$\int\tan^2 x\cdot\sec x\tan x\,dx = \int (u^2 - 1)\,du = \frac{u^3}{3} - u$$` },
            { title: 'Limits', html: R`$x = 0 \Rightarrow u = 1$; $x = \pi/4 \Rightarrow u = \sqrt2$.` },
            { title: 'Evaluate', html: R`$$\left(\frac{2\sqrt2}{3} - \sqrt2\right) - \left(\frac13 - 1\right) = \frac{2 - \sqrt2}{3} \approx 0.195$$` },
          ],
          explain: R`Odd power of tangent: $u = \sec x$. Even power of secant: $u = \tan x$.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_0^{2}\frac{dx}{(x^2+4)^{3/2}}$. Give an exact value or a decimal.`,
          type: 'num', answer: 'sqrt(2)/8',
          steps: [
            { title: 'Choose the substitution', html: R`$x^2 + 4 = x^2 + a^2$, so let $x = 2\tan\theta$, $dx = 2\sec^2\theta\,d\theta$, and $(x^2+4)^{3/2} = 8\sec^3\theta$.` },
            { title: 'Simplify', html: R`$$\int \frac{2\sec^2\theta}{8\sec^3\theta}\,d\theta = \frac14\int\cos\theta\,d\theta = \frac14\sin\theta$$` },
            { title: 'New limits', html: R`$x = 0 \Rightarrow \theta = 0$; $x = 2 \Rightarrow \tan\theta = 1$, $\theta = \pi/4$.` },
            { title: 'Evaluate', html: R`$$\frac14\left(\sin\frac{\pi}{4} - 0\right) = \frac{\sqrt2}{8} \approx 0.177$$` },
          ],
          explain: R`Changing the limits to $\theta$ saves you from drawing the reference triangle.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_1^{2}\frac{dx}{x^2(x+1)}$. Give an exact value or a decimal.`,
          type: 'num', answer: '1/2 + ln(3/4)',
          steps: [
            { title: 'Set up', html: R`$x^2$ is repeated, so $$\frac{1}{x^2(x+1)} = \frac{A}{x} + \frac{B}{x^2} + \frac{C}{x+1}$$` },
            { title: 'Solve', html: R`$1 = Ax(x+1) + B(x+1) + Cx^2$. $x = 0$: $B = 1$. $x = -1$: $C = 1$. $x^2$ terms: $A + C = 0$, so $A = -1$.` },
            { title: 'Integrate', html: R`$$\int\left(-\frac1x + \frac1{x^2} + \frac1{x+1}\right)\,dx = -\ln x - \frac1x + \ln(x+1)$$` },
            { title: 'Evaluate', html: R`$$\left(-\ln2 - \tfrac12 + \ln3\right) - \left(0 - 1 + \ln 2\right) = \tfrac12 + \ln\tfrac34 \approx 0.212$$` },
          ],
          explain: R`A repeated factor $(x-a)^2$ needs both $\dfrac{A}{x-a}$ and $\dfrac{B}{(x-a)^2}$.`,
        },
      ],
    },
    {
      name: 'Challenge',
      blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`Evaluate $\displaystyle\int_0^{\pi} e^x\sin x\,dx$. Give an exact value or a decimal.`,
          type: 'num', answer: '(e^pi + 1)/2',
          steps: [
            { title: 'Recognize the loop', html: R`Exponential times trig: parts twice brings the integral back.` },
            { title: 'Antiderivative', html: R`From the cyclic method: $$\int e^x\sin x\,dx = \frac{e^x(\sin x - \cos x)}{2}$$` },
            { title: 'Upper limit', html: R`At $x = \pi$: $\dfrac{e^\pi(0 - (-1))}{2} = \dfrac{e^\pi}{2}$.` },
            { title: 'Lower limit and answer', html: R`At $x = 0$: $\dfrac{1\cdot(0 - 1)}{2} = -\dfrac12$. Difference: $\dfrac{e^\pi + 1}{2} \approx 12.07$.` },
          ],
          explain: R`Cyclic integrals are solved algebraically: the unknown integral appears on both sides.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_0^{1}\arctan x\,dx$. Give an exact value or a decimal.`,
          type: 'num', answer: 'pi/4 - ln(2)/2',
          steps: [
            { title: 'Invisible dv', html: R`Write it as $\arctan x\cdot 1$: $u = \arctan x$, $dv = dx$, so $du = \dfrac{dx}{1+x^2}$, $v = x$.` },
            { title: 'Parts', html: R`$$\int\arctan x\,dx = x\arctan x - \int\frac{x}{1+x^2}\,dx$$` },
            { title: 'Substitution', html: R`With $w = 1 + x^2$: $\displaystyle\int\frac{x}{1+x^2}\,dx = \tfrac12\ln(1+x^2)$.` },
            { title: 'Evaluate', html: R`$$\left[x\arctan x - \tfrac12\ln(1+x^2)\right]_0^1 = \frac{\pi}{4} - \frac{\ln 2}{2} \approx 0.439$$` },
          ],
          explain: R`Parts followed by substitution is a common two-tool combo.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_0^{1}\frac{dx}{x^2 + 2x + 5}$. Give an exact value or a decimal.`,
          type: 'num', answer: '(pi/4 - atan(1/2))/2',
          steps: [
            { title: 'Irreducible?', html: R`The discriminant is $4 - 20 < 0$, so the quadratic does not factor. Complete the square instead.` },
            { title: 'Complete the square', html: R`$x^2 + 2x + 5 = (x+1)^2 + 4$.` },
            { title: 'Arctangent form', html: R`With $u = x + 1$: $\displaystyle\int\frac{du}{u^2 + 2^2} = \frac12\arctan\frac{u}{2}$.` },
            { title: 'Evaluate', html: R`$$\frac12\left[\arctan\frac{x+1}{2}\right]_0^1 = \frac12\left(\frac{\pi}{4} - \arctan\frac12\right) \approx 0.161$$` },
          ],
          explain: R`An irreducible quadratic denominator leads to an arctangent after completing the square.`,
        },
        {
          q: R`On paper, decide which technique you would use first for each integral, and say why: (a) $\int x^2\sqrt{1-x^2}\,dx$, (b) $\int \dfrac{x+3}{x^2-x-2}\,dx$, (c) $\int x\,e^{x^2}\,dx$, (d) $\int x^2\arctan x\,dx$, (e) $\int \sin^5 x\cos^2 x\,dx$.`,
          type: 'self',
          reveal: R`(a) Trig substitution $x = \sin\theta$ (root of $1 - x^2$). (b) Partial fractions, since $x^2 - x - 2 = (x-2)(x+1)$. (c) Plain $u$-substitution $u = x^2$; the factor $x$ is exactly $\dfrac12du$. (d) Parts with $u = \arctan x$, $dv = x^2\,dx$ (then long division). (e) Odd power of sine: peel off one $\sin x$ and let $u = \cos x$.`,
          steps: [
            { title: 'Try substitution first', html: R`Always check whether some inside function has its derivative sitting outside. That settles (c) immediately.` },
            { title: 'Look for roots', html: R`A root of $a^2 - x^2$, $a^2 + x^2$ or $x^2 - a^2$ that substitution cannot clear points to trig substitution: (a).` },
            { title: 'Rational functions', html: R`A polynomial over a factorable polynomial is a partial-fractions job: (b).` },
            { title: 'Products and powers', html: R`Products of different function families go to parts, chosen by LIATE: (d). Powers of sine and cosine use the odd/even rules: (e).` },
          ],
          explain: R`Naming the technique is half the problem. Substitution first, then look at the shape of the integrand.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
/* Area & Volumes of Revolution                                        */
/* ------------------------------------------------------------------ */
CJ.addPractice('applications', {
  examples: [
    {
      variation: 'Area in y',
      title: 'Integrating with respect to y',
      problem: R`Find the area of the region bounded by $x = y^2$ and $x = y + 2$.`,
      steps: [
        R`Both curves are written as $x$ in terms of $y$, so slice <b>horizontally</b>: each strip has length (right curve) $-$ (left curve).`,
        R`Intersections: $y^2 = y + 2 \Rightarrow (y-2)(y+1) = 0$, so $y = -1$ and $y = 2$.`,
        R`Between them the line is to the right (try $y = 0$: $2 > 0$): $$A = \int_{-1}^{2}\big[(y+2) - y^2\big]\,dy$$`,
        R`$$= \left[\frac{y^2}{2} + 2y - \frac{y^3}{3}\right]_{-1}^{2} = \frac{10}{3} - \left(-\frac76\right) = \frac92$$`,
        R`With vertical slices you would need two integrals, because the lower boundary changes at $x = 1$. Choosing $y$ made it one.`,
      ],
      answer: R`$\dfrac92$`,
    },
    {
      variation: 'Curves that cross',
      title: 'Area when the top curve switches',
      problem: R`Find the total area between $y = \sin x$ and $y = \cos x$ for $0 \le x \le \pi/2$.`,
      steps: [
        R`They cross where $\sin x = \cos x$, at $x = \pi/4$. Left of that $\cos x$ is on top; right of it $\sin x$ is on top.`,
        R`Area always uses (top $-$ bottom), so split: $$A = \int_0^{\pi/4}(\cos x - \sin x)\,dx + \int_{\pi/4}^{\pi/2}(\sin x - \cos x)\,dx$$`,
        R`First piece: $[\sin x + \cos x]_0^{\pi/4} = \sqrt2 - 1$. By symmetry the second piece is the same.`,
        R`$$A = 2(\sqrt2 - 1) \approx 0.828$$ (Integrating $\cos x - \sin x$ straight across would give $0$, because the pieces cancel.)`,
      ],
      answer: R`$2\sqrt2 - 2$`,
    },
    {
      variation: 'Washers, y = −1',
      title: 'Washers about a horizontal line',
      problem: R`The region bounded by $y = x^2$ and $y = 1$ is revolved about the line $y = -1$. Find the volume.`,
      steps: [
        R`Vertical slices perpendicular to the axis make washers. Radii are measured <b>from the axis $y = -1$</b>, not from the $x$-axis.`,
        R`Outer radius (to $y = 1$): $R = 1 - (-1) = 2$. Inner radius (to the parabola): $r = x^2 - (-1) = x^2 + 1$.`,
        R`$$V = \pi\int_{-1}^{1}\big[2^2 - (x^2+1)^2\big]\,dx = \pi\int_{-1}^{1}(3 - 2x^2 - x^4)\,dx$$`,
        R`$$= \pi\left[3x - \frac{2x^3}{3} - \frac{x^5}{5}\right]_{-1}^{1} = \pi\left(6 - \frac43 - \frac25\right) = \frac{64\pi}{15}$$`,
      ],
      answer: R`$\dfrac{64\pi}{15} \approx 13.40$`,
    },
    {
      variation: 'Disks in y',
      title: 'Disks about the y-axis',
      problem: R`The region bounded by $y = x^2$, the $y$-axis and $y = 4$ (with $x \ge 0$) is revolved about the $y$-axis. Find the volume.`,
      steps: [
        R`The axis is vertical, so disks must be horizontal slices of thickness $dy$.`,
        R`At height $y$ the region reaches from $x = 0$ to $x = \sqrt y$, so the disk radius is $\sqrt y$.`,
        R`$$V = \pi\int_0^4(\sqrt y)^2\,dy = \pi\int_0^4 y\,dy = \pi\cdot 8 = 8\pi$$`,
        R`The shape is a paraboloid bowl. Its volume is exactly half the cylinder of radius $2$ and height $4$ ($16\pi$), a fact Archimedes knew.`,
      ],
      answer: R`$8\pi$`,
    },
    {
      variation: 'Shells, x = 2',
      title: 'Shells about a vertical line',
      problem: R`The region between $y = x$ and $y = x^2$ is revolved about the line $x = 2$. Find the volume.`,
      steps: [
        R`Vertical strips are parallel to the axis $x = 2$, so use shells. The region lies at $0 \le x \le 1$, to the left of the axis.`,
        R`Radius = distance to the axis $= 2 - x$. Height $= x - x^2$.`,
        R`$$V = 2\pi\int_0^1(2-x)(x - x^2)\,dx = 2\pi\int_0^1(2x - 3x^2 + x^3)\,dx$$`,
        R`$$= 2\pi\left[x^2 - x^3 + \frac{x^4}{4}\right]_0^1 = 2\pi\cdot\frac14 = \frac{\pi}{2}$$`,
      ],
      answer: R`$\dfrac{\pi}{2}$`,
    },
    {
      variation: 'Shells in y',
      title: 'Shells about the x-axis',
      problem: R`The region bounded by $y = x^3$, $y = 8$ and the $y$-axis is revolved about the $x$-axis. Find the volume using shells, then check with washers.`,
      steps: [
        R`About the $x$-axis, shells are <b>horizontal</b> strips. A strip at height $y$ has radius $y$ and runs from $x = 0$ to $x = y^{1/3}$, so its length is $y^{1/3}$.`,
        R`$$V = 2\pi\int_0^8 y\cdot y^{1/3}\,dy = 2\pi\int_0^8 y^{4/3}\,dy = 2\pi\cdot\frac37\,8^{7/3} = 2\pi\cdot\frac37\cdot128 = \frac{768\pi}{7}$$`,
        R`Check with washers in $x$ ($0 \le x \le 2$): outer radius $8$, inner radius $x^3$. $$\pi\int_0^2(64 - x^6)\,dx = \pi\left(128 - \frac{128}{7}\right) = \frac{768\pi}{7}$$`,
        R`Same answer, as it must be: the two methods slice the same solid differently.`,
      ],
      answer: R`$\dfrac{768\pi}{7} \approx 344.7$`,
    },
    {
      variation: 'Arc length',
      title: 'Arc length with a clean root',
      problem: R`Find the length of $y = \tfrac23x^{3/2}$ from $x = 0$ to $x = 3$.`,
      steps: [
        R`Arc length: $L = \displaystyle\int_a^b\sqrt{1 + (y')^2}\,dx$. Here $y' = x^{1/2}$, so $(y')^2 = x$.`,
        R`$$L = \int_0^3\sqrt{1 + x}\,dx$$`,
        R`$$= \left[\tfrac23(1+x)^{3/2}\right]_0^3 = \tfrac23(8 - 1) = \frac{14}{3}$$`,
      ],
      answer: R`$\dfrac{14}{3}$`,
    },
    {
      variation: 'Perfect square',
      title: 'Arc length that collapses to a perfect square',
      problem: R`Find the length of $y = \dfrac{x^3}{6} + \dfrac{1}{2x}$ from $x = 1$ to $x = 2$.`,
      steps: [
        R`$y' = \dfrac{x^2}{2} - \dfrac{1}{2x^2}$, so $(y')^2 = \dfrac{x^4}{4} - \dfrac12 + \dfrac{1}{4x^4}$.`,
        R`Adding $1$ flips the middle sign and makes a perfect square: $$1 + (y')^2 = \frac{x^4}{4} + \frac12 + \frac1{4x^4} = \left(\frac{x^2}{2} + \frac1{2x^2}\right)^2$$`,
        R`$$L = \int_1^2\left(\frac{x^2}{2} + \frac{1}{2x^2}\right)\,dx = \left[\frac{x^3}{6} - \frac1{2x}\right]_1^2$$`,
        R`$$= \left(\frac43 - \frac14\right) - \left(\frac16 - \frac12\right) = \frac{17}{12}$$ Textbook arc-length problems are often built exactly this way.`,
      ],
      answer: R`$\dfrac{17}{12}$`,
    },
  ],
  sets: [
    {
      name: 'Practice',
      blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Find the area of the region bounded by $x = y^2 - 2y$ and the $y$-axis. Give an exact value or a decimal.`,
          type: 'num', answer: '4/3',
          steps: [
            { title: 'Slice horizontally', html: R`The curve is $x$ as a function of $y$, so integrate in $y$.` },
            { title: 'Find the limits', html: R`$y^2 - 2y = 0$ at $y = 0$ and $y = 2$. In between, $y^2 - 2y < 0$, so the curve is left of the $y$-axis.` },
            { title: 'Right minus left', html: R`$$A = \int_0^2\big[0 - (y^2 - 2y)\big]\,dy = \int_0^2(2y - y^2)\,dy$$` },
            { title: 'Evaluate', html: R`$$= \left[y^2 - \frac{y^3}{3}\right]_0^2 = 4 - \frac83 = \frac43$$` },
          ],
          explain: R`With horizontal strips it is always right curve minus left curve.`,
        },
        {
          q: R`Find the total area enclosed between $y = x^3$ and $y = x$. Give an exact value or a decimal.`,
          type: 'num', answer: '1/2',
          steps: [
            { title: 'Intersections', html: R`$x^3 = x \Rightarrow x(x-1)(x+1) = 0$: $x = -1, 0, 1$.` },
            { title: 'Who is on top?', html: R`On $(-1, 0)$, $x^3 > x$ (try $x = -\tfrac12$). On $(0,1)$, $x > x^3$. The curves switch at $0$.` },
            { title: 'Split', html: R`$$A = \int_{-1}^0(x^3 - x)\,dx + \int_0^1(x - x^3)\,dx = \frac14 + \frac14$$` },
            { title: 'Answer', html: R`$A = \dfrac12$. Integrating $x - x^3$ from $-1$ to $1$ would wrongly give $0$.` },
          ],
          explain: R`Whenever curves cross, split at the crossing so every piece is top minus bottom.`,
        },
        {
          q: R`The region under one arch of $y = \sin x$ ($0 \le x \le \pi$) is revolved about the $x$-axis. Find the volume. Give an exact value or a decimal.`,
          type: 'num', answer: 'pi^2/2',
          steps: [
            { title: 'Disks', html: R`Slices perpendicular to the $x$-axis are disks of radius $\sin x$.` },
            { title: 'Set up', html: R`$$V = \pi\int_0^\pi\sin^2 x\,dx$$` },
            { title: 'Half-angle', html: R`$$\pi\int_0^\pi\frac{1 - \cos 2x}{2}\,dx = \pi\left[\frac{x}{2} - \frac{\sin 2x}{4}\right]_0^\pi$$` },
            { title: 'Evaluate', html: R`$V = \pi\cdot\dfrac{\pi}{2} = \dfrac{\pi^2}{2} \approx 4.935$.` },
          ],
          explain: R`Disk volumes square the radius, so trig identities from the techniques lesson show up often.`,
        },
        {
          q: R`The region between $y = x$ and $y = x^2$ is revolved about the line $y = 2$. Find the volume. Give an exact value or a decimal.`,
          type: 'num', answer: '8*pi/15',
          steps: [
            { title: 'Distances to the axis', html: R`For $0 \le x \le 1$ both curves lie below $y = 2$. The parabola is lower, so it is <b>farther</b> from the axis.` },
            { title: 'Radii', html: R`Outer $R = 2 - x^2$, inner $r = 2 - x$.` },
            { title: 'Set up', html: R`$$V = \pi\int_0^1\big[(2-x^2)^2 - (2-x)^2\big]\,dx = \pi\int_0^1(x^4 - 5x^2 + 4x)\,dx$$` },
            { title: 'Evaluate', html: R`$$\pi\left(\frac15 - \frac53 + 2\right) = \frac{8\pi}{15} \approx 1.676$$` },
          ],
          explain: R`When the axis is above the region, the lower curve gives the outer radius.`,
        },
        {
          q: R`The region under $y = e^{-x^2}$ for $0 \le x \le 1$ is revolved about the $y$-axis. Find the volume. Give an exact value or a decimal.`,
          type: 'num', answer: 'pi*(1 - 1/e)',
          steps: [
            { title: 'Why shells?', html: R`Washers would need $x$ in terms of $y$, i.e. $\sqrt{-\ln y}$. Shells keep everything in $x$.` },
            { title: 'Set up', html: R`Radius $x$, height $e^{-x^2}$: $$V = 2\pi\int_0^1 x e^{-x^2}\,dx$$` },
            { title: 'Substitute', html: R`$u = -x^2$, $du = -2x\,dx$: $$2\pi\cdot\left[-\tfrac12e^{-x^2}\right]_0^1 = \pi\left(1 - e^{-1}\right)$$` },
            { title: 'Answer', html: R`$V = \pi(1 - 1/e) \approx 1.986$. Notice $\int e^{-x^2}\,dx$ itself has no elementary antiderivative, but the shell factor $x$ rescued us.` },
          ],
          explain: R`Shells bring an extra factor of $x$, which sometimes is exactly the $du$ you need.`,
        },
        {
          q: R`Find the arc length of $y = \ln(\cos x)$ from $x = 0$ to $x = \pi/4$. Give an exact value or a decimal.`,
          type: 'num', answer: 'ln(sqrt(2) + 1)',
          steps: [
            { title: 'Derivative', html: R`$y' = \dfrac{-\sin x}{\cos x} = -\tan x$.` },
            { title: 'Simplify the root', html: R`$\sqrt{1 + \tan^2 x} = \sqrt{\sec^2 x} = \sec x$ on $[0, \pi/4]$.` },
            { title: 'Integrate', html: R`$$L = \int_0^{\pi/4}\sec x\,dx = \Big[\ln|\sec x + \tan x|\Big]_0^{\pi/4}$$` },
            { title: 'Evaluate', html: R`$\ln(\sqrt2 + 1) - \ln 1 = \ln(1 + \sqrt2) \approx 0.881$.` },
          ],
          explain: R`Arc-length problems are designed so that $1 + (y')^2$ becomes a perfect square.`,
        },
      ],
    },
    {
      name: 'Challenge',
      blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`The region under $y = x^2$ for $0 \le x \le 1$ is revolved about the line $x = -1$. Find the volume. Give an exact value or a decimal.`,
          type: 'num', answer: '7*pi/6',
          steps: [
            { title: 'Method', html: R`The axis is vertical and the curve is $y = f(x)$, so vertical strips give shells.` },
            { title: 'Radius', html: R`The axis is to the <b>left</b> of the region, so radius $= x - (-1) = x + 1$. Height $= x^2$.` },
            { title: 'Set up', html: R`$$V = 2\pi\int_0^1(x+1)x^2\,dx = 2\pi\int_0^1(x^3 + x^2)\,dx$$` },
            { title: 'Evaluate', html: R`$$2\pi\left(\frac14 + \frac13\right) = \frac{7\pi}{6} \approx 3.665$$` },
          ],
          explain: R`Radius is always a distance: (bigger coordinate) minus (smaller coordinate).`,
        },
        {
          q: R`On paper, sketch the region bounded by $y = 4 - x^2$ and $y = x + 2$, then sketch the solid formed by revolving it about the line $y = -1$. Draw a typical washer and write the volume integral. (Bonus: evaluate it.)`,
          type: 'self',
          reveal: R`The curves meet at $x = -2$ and $x = 1$, and the parabola is on top. Radii from $y = -1$: outer $R = 5 - x^2$, inner $r = x + 3$. $$V = \pi\int_{-2}^{1}\big[(5 - x^2)^2 - (x+3)^2\big]\,dx = \frac{153\pi}{5} \approx 96.1$$ The solid is a thick ring with a hole whose radius grows from $1$ to $4$ across the region.`,
          plot: { fns: ['4-x^2', 'x+2', '-1'], view: [-3, 2.5, -2, 5], points: [[-2, 0, '(-2, 0)'], [1, 3, '(1, 3)']] },
          steps: [
            { title: 'Find the region', html: R`$4 - x^2 = x + 2 \Rightarrow x^2 + x - 2 = 0 \Rightarrow x = -2,\ 1$. At $x = 0$ the parabola ($4$) is above the line ($2$).` },
            { title: 'Draw the axis', html: R`Draw the dashed line $y = -1$ below the region. Reflecting the region across it shows the solid's profile.` },
            { title: 'Washer radii', html: R`Measure from $y = -1$: $R = (4 - x^2) + 1 = 5 - x^2$ and $r = (x + 2) + 1 = x + 3$.` },
            { title: 'Evaluate', html: R`The integrand expands to $x^4 - 11x^2 - 6x + 16$; integrating from $-2$ to $1$ gives $\dfrac{153}{5}$, so $V = \dfrac{153\pi}{5}$.` },
          ],
          explain: R`Sketching the region and the axis first makes the radii obvious and prevents most sign errors.`,
        },
        {
          q: R`Find the arc length of $y = \dfrac{x^2}{4} - \dfrac{\ln x}{2}$ from $x = 1$ to $x = e$. Give an exact value or a decimal.`,
          type: 'num', answer: '(e^2 + 1)/4',
          steps: [
            { title: 'Derivative', html: R`$y' = \dfrac{x}{2} - \dfrac{1}{2x}$, so $(y')^2 = \dfrac{x^2}{4} - \dfrac12 + \dfrac{1}{4x^2}$.` },
            { title: 'Perfect square', html: R`$$1 + (y')^2 = \frac{x^2}{4} + \frac12 + \frac1{4x^2} = \left(\frac{x}{2} + \frac{1}{2x}\right)^2$$` },
            { title: 'Integrate', html: R`$$L = \int_1^e\left(\frac{x}{2} + \frac{1}{2x}\right)\,dx = \left[\frac{x^2}{4} + \frac{\ln x}{2}\right]_1^e$$` },
            { title: 'Evaluate', html: R`$$\left(\frac{e^2}{4} + \frac12\right) - \frac14 = \frac{e^2 + 1}{4} \approx 2.097$$` },
          ],
          explain: R`Watch for $a - b$ inside $y'$ turning into $a + b$ after adding $1$.`,
        },
        {
          q: R`A solid has as its base the disk $x^2 + y^2 \le 4$. Every cross-section perpendicular to the $x$-axis is a <b>square</b>. Find its volume. Give an exact value or a decimal.`,
          type: 'num', answer: '128/3',
          steps: [
            { title: 'Volume by slicing', html: R`Volume is the integral of cross-sectional area: $V = \displaystyle\int A(x)\,dx$. Disks and washers are just the special case $A = \pi r^2$.` },
            { title: 'Side of each square', html: R`At position $x$ the base runs from $y = -\sqrt{4 - x^2}$ to $\sqrt{4 - x^2}$, so the side is $s = 2\sqrt{4 - x^2}$.` },
            { title: 'Area', html: R`$A(x) = s^2 = 4(4 - x^2)$.` },
            { title: 'Integrate', html: R`$$V = \int_{-2}^{2}4(4 - x^2)\,dx = 4\left[4x - \frac{x^3}{3}\right]_{-2}^{2} = 4\cdot\frac{32}{3} = \frac{128}{3}$$` },
          ],
          explain: R`Any solid with known cross-sections works the same way: find $A(x)$, then integrate.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
/* L'Hôpital's Rule & Improper Integrals                               */
/* ------------------------------------------------------------------ */
CJ.addPractice('improper', {
  examples: [
    {
      variation: '0 · ∞',
      title: 'Turn a product into a quotient',
      problem: R`Find $\displaystyle\lim_{x\to0^+} x\ln x$.`,
      steps: [
        R`As $x\to0^+$, $x\to0$ and $\ln x\to-\infty$: the form $0\cdot\infty$. L'Hôpital needs a quotient, so move one factor to the denominator.`,
        R`Move the simpler one: $x\ln x = \dfrac{\ln x}{1/x}$, now of form $\dfrac{-\infty}{\infty}$.`,
        R`$$\lim_{x\to0^+}\frac{\ln x}{1/x} = \lim_{x\to0^+}\frac{1/x}{-1/x^2} = \lim_{x\to0^+}(-x) = 0$$`,
        R`Moral: powers of $x$ beat logarithms. (Writing it as $\dfrac{x}{1/\ln x}$ instead makes the derivatives worse, so choose the quotient wisely.)`,
      ],
      answer: R`$0$`,
    },
    {
      variation: '∞ − ∞',
      title: 'Combine fractions first',
      problem: R`Find $\displaystyle\lim_{x\to0^+}\left(\frac1x - \frac{1}{e^x - 1}\right)$.`,
      steps: [
        R`Both terms blow up to $+\infty$: the form $\infty - \infty$. Get a common denominator to make a single fraction.`,
        R`$$\frac1x - \frac1{e^x-1} = \frac{e^x - 1 - x}{x(e^x - 1)} \quad\to\quad \frac00$$`,
        R`L'Hôpital once: $$\frac{e^x - 1}{(e^x - 1) + xe^x} \quad\to\quad \frac00 \text{ again}$$`,
        R`L'Hôpital twice: $$\frac{e^x}{e^x + e^x + xe^x} \to \frac{1}{2}$$`,
      ],
      answer: R`$\dfrac12$`,
    },
    {
      variation: '1^∞',
      title: 'A trig base heading to 1',
      problem: R`Find $\displaystyle\lim_{x\to0}(\cos x)^{1/x^2}$.`,
      steps: [
        R`Base $\to 1$, exponent $\to\infty$: the form $1^\infty$. Take a logarithm to bring the exponent down. Let $L$ be the limit.`,
        R`$$\ln L = \lim_{x\to0}\frac{\ln(\cos x)}{x^2} \quad\left(\frac00\right)$$`,
        R`L'Hôpital: $$\lim_{x\to0}\frac{-\tan x}{2x} = -\frac12\lim_{x\to0}\frac{\tan x}{x} = -\frac12$$`,
        R`Undo the logarithm: $L = e^{-1/2} = \dfrac{1}{\sqrt e} \approx 0.607$.`,
      ],
      answer: R`$e^{-1/2}$`,
    },
    {
      variation: '0^0',
      title: 'x to the x',
      problem: R`Find $\displaystyle\lim_{x\to0^+}x^x$.`,
      steps: [
        R`Base $\to0$ and exponent $\to0$: the form $0^0$, which is indeterminate. Use logarithms: $\ln(x^x) = x\ln x$.`,
        R`From the $0\cdot\infty$ example, $\displaystyle\lim_{x\to0^+}x\ln x = 0$.`,
        R`So $\ln L = 0$ and $L = e^0 = 1$.`,
        R`Plot $y = x^x$: it dips to a minimum at $x = 1/e$ and then climbs back to $1$ as $x\to0^+$.`,
      ],
      answer: R`$1$`,
    },
    {
      variation: '∞^0',
      title: 'The x-th root of x',
      problem: R`Find $\displaystyle\lim_{x\to\infty}x^{1/x}$.`,
      steps: [
        R`Base $\to\infty$, exponent $\to0$: the form $\infty^0$. Take logs: $$\ln L = \lim_{x\to\infty}\frac{\ln x}{x} \quad\left(\frac\infty\infty\right)$$`,
        R`L'Hôpital: $\displaystyle\lim_{x\to\infty}\frac{1/x}{1} = 0$.`,
        R`So $L = e^0 = 1$. All three exponential forms ($1^\infty$, $0^0$, $\infty^0$) use this same log trick.`,
      ],
      answer: R`$1$`,
    },
    {
      variation: 'Two infinite ends',
      title: 'An integral over the whole real line',
      problem: R`Evaluate $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{1+x^2}$.`,
      steps: [
        R`Both limits are infinite, so split at any convenient point, say $0$. The integral converges only if <b>both</b> halves do.`,
        R`$$\int_0^\infty\frac{dx}{1+x^2} = \lim_{b\to\infty}\arctan b - \arctan 0 = \frac{\pi}{2}$$`,
        R`By symmetry, $\displaystyle\int_{-\infty}^0\frac{dx}{1+x^2} = \frac{\pi}{2}$ as well.`,
        R`Total: $\pi$. An infinitely long region with area exactly $\pi$.`,
      ],
      answer: R`$\pi$`,
    },
    {
      variation: 'Interior blow-up',
      title: 'A Type II integral with a hidden asymptote',
      problem: R`Evaluate $\displaystyle\int_{-1}^{2}\frac{dx}{x^{2/3}}$.`,
      steps: [
        R`The integrand blows up at $x = 0$, <b>inside</b> the interval. Split there and treat each half as a limit.`,
        R`An antiderivative is $3x^{1/3}$ (the cube root is defined for negative $x$).`,
        R`$$\int_{-1}^{0}\frac{dx}{x^{2/3}} = \lim_{t\to0^-}\left(3t^{1/3} - 3(-1)^{1/3}\right) = 0 + 3 = 3$$`,
        R`$$\int_{0}^{2}\frac{dx}{x^{2/3}} = \lim_{t\to0^+}\left(3\cdot2^{1/3} - 3t^{1/3}\right) = 3\sqrt[3]{2}$$`,
        R`Total $3 + 3\sqrt[3]2 \approx 6.78$. Careful: the same shortcut on $\int_{-1}^1 x^{-2}\,dx$ gives $-2$, which is nonsense; that integral diverges. Always look for interior asymptotes.`,
      ],
      answer: R`$3 + 3\sqrt[3]{2}$`,
    },
    {
      variation: 'Comparison',
      title: 'Converges without computing it',
      problem: R`Does $\displaystyle\int_1^\infty e^{-x^2}\,dx$ converge?`,
      steps: [
        R`$e^{-x^2}$ has no elementary antiderivative, so we cannot evaluate directly. Compare it to something we can integrate.`,
        R`For $x \ge 1$, $x^2 \ge x$, so $e^{-x^2} \le e^{-x}$.`,
        R`$$\int_1^\infty e^{-x}\,dx = \lim_{b\to\infty}\left(e^{-1} - e^{-b}\right) = \frac1e \quad\text{(converges)}$$`,
        R`A smaller positive function under a finite area must also have finite area, so $\int_1^\infty e^{-x^2}\,dx$ <b>converges</b> (to about $0.139$). The comparison works only in one direction: smaller than convergent, or bigger than divergent.`,
      ],
      answer: R`Converges (by comparison with $e^{-x}$)`,
    },
  ],
  sets: [
    {
      name: 'Practice',
      blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Find $\displaystyle\lim_{x\to\infty}x\left(e^{2/x} - 1\right)$. Give an exact value or a decimal.`,
          type: 'num', answer: '2',
          steps: [
            { title: 'Identify the form', html: R`$x\to\infty$ and $e^{2/x} - 1\to0$: the form $\infty\cdot0$.` },
            { title: 'Rewrite as a quotient', html: R`$$\frac{e^{2/x} - 1}{1/x} \quad\to\quad\frac00$$` },
            { title: "L'Hôpital", html: R`$$\frac{e^{2/x}\cdot(-2/x^2)}{-1/x^2} = 2e^{2/x}$$` },
            { title: 'Limit', html: R`As $x\to\infty$, $2e^{2/x}\to2e^0 = 2$.` },
          ],
          explain: R`$0\cdot\infty$ always becomes a quotient before L'Hôpital applies.`,
        },
        {
          q: R`Find $\displaystyle\lim_{x\to1}\left(\frac{x}{x-1} - \frac{1}{\ln x}\right)$. Give an exact value or a decimal.`,
          type: 'num', answer: '1/2',
          steps: [
            { title: 'Identify the form', html: R`Approaching from the right, both terms blow up to $+\infty$: the form $\infty - \infty$.` },
            { title: 'Common denominator', html: R`$$\frac{x\ln x - (x - 1)}{(x-1)\ln x}\quad\to\quad\frac00$$` },
            { title: "L'Hôpital once", html: R`$$\frac{\ln x + 1 - 1}{\ln x + \frac{x-1}{x}} = \frac{\ln x}{\ln x + 1 - \frac1x}\quad\to\quad\frac00$$` },
            { title: "L'Hôpital twice", html: R`$$\frac{1/x}{1/x + 1/x^2}\to\frac{1}{1 + 1} = \frac12$$` },
          ],
          explain: R`$\infty - \infty$: combine into one fraction, then L'Hôpital as many times as needed.`,
        },
        {
          q: R`Find $\displaystyle\lim_{x\to\infty}\left(\frac{x+2}{x-1}\right)^{x}$. Give an exact value or a decimal.`,
          type: 'num', answer: 'e^3',
          steps: [
            { title: 'Identify the form', html: R`Base $\to1$, exponent $\to\infty$: $1^\infty$. Take logs.` },
            { title: 'Log of the limit', html: R`$$\ln L = \lim_{x\to\infty}x\ln\frac{x+2}{x-1} = \lim_{x\to\infty}\frac{\ln(x+2) - \ln(x-1)}{1/x}\quad\left(\frac00\right)$$` },
            { title: "L'Hôpital", html: R`$$\frac{\frac1{x+2} - \frac1{x-1}}{-1/x^2} = \frac{-3/((x+2)(x-1))}{-1/x^2} = \frac{3x^2}{(x+2)(x-1)}\to3$$` },
            { title: 'Exponentiate', html: R`$L = e^3 \approx 20.09$.` },
          ],
          explain: R`For $1^\infty$: $\lim f^g = e^{\lim g\ln f}$.`,
        },
        {
          q: R`Find $\displaystyle\lim_{x\to0^+}x^{\sin x}$. Give an exact value or a decimal.`,
          type: 'num', answer: '1',
          steps: [
            { title: 'Identify the form', html: R`Base $\to0$, exponent $\to0$: the form $0^0$.` },
            { title: 'Take logs', html: R`$$\ln L = \lim_{x\to0^+}\sin x\ln x = \lim_{x\to0^+}\frac{\ln x}{\csc x}\quad\left(\frac{-\infty}{\infty}\right)$$` },
            { title: "L'Hôpital", html: R`$$\frac{1/x}{-\csc x\cot x} = -\frac{\sin x}{x}\cdot\tan x\to -1\cdot0 = 0$$` },
            { title: 'Exponentiate', html: R`$L = e^0 = 1$.` },
          ],
          explain: R`$0^0$ is indeterminate; the answer here happens to be $1$, but it depends on the functions involved.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_2^\infty\frac{dx}{x(\ln x)^2}$. Give an exact value or a decimal.`,
          type: 'num', answer: '1/ln(2)',
          steps: [
            { title: 'Write as a limit', html: R`$$\lim_{b\to\infty}\int_2^b\frac{dx}{x(\ln x)^2}$$` },
            { title: 'Substitute', html: R`$u = \ln x$, $du = \dfrac{dx}{x}$: $\displaystyle\int u^{-2}\,du = -\frac1u = -\frac{1}{\ln x}$.` },
            { title: 'Evaluate', html: R`$$\lim_{b\to\infty}\left(-\frac1{\ln b} + \frac{1}{\ln 2}\right) = 0 + \frac{1}{\ln 2}$$` },
            { title: 'Answer', html: R`Converges to $\dfrac1{\ln2}\approx 1.443$. (Compare $\int_2^\infty\dfrac{dx}{x\ln x}$, which diverges because $\ln(\ln b)\to\infty$.)` },
          ],
          explain: R`A substitution inside an improper integral works the same way, just keep the limit.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_0^1\ln x\,dx$. Give an exact value or a decimal.`,
          type: 'num', answer: '-1',
          steps: [
            { title: 'Why improper?', html: R`$\ln x\to-\infty$ as $x\to0^+$: an infinite discontinuity at the left endpoint (Type II).` },
            { title: 'Antiderivative', html: R`By parts, $\displaystyle\int\ln x\,dx = x\ln x - x$.` },
            { title: 'Take the limit', html: R`$$\lim_{t\to0^+}\Big[x\ln x - x\Big]_t^1 = (0 - 1) - \lim_{t\to0^+}(t\ln t - t) = -1 - 0$$` },
            { title: 'Answer', html: R`$-1$. The region lies below the axis with area $1$, even though it stretches down forever.` },
          ],
          explain: R`The limit $t\ln t\to0$ is a $0\cdot\infty$ L'Hôpital problem hiding inside an improper integral.`,
        },
      ],
    },
    {
      name: 'Challenge',
      blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`Evaluate $\displaystyle\int_0^\infty e^{-x}\cos x\,dx$. Give an exact value or a decimal.`,
          type: 'num', answer: '1/2',
          steps: [
            { title: 'Antiderivative (cyclic parts)', html: R`Parts twice and solve for the integral: $$\int e^{-x}\cos x\,dx = \frac{e^{-x}(\sin x - \cos x)}{2}$$` },
            { title: 'Write as a limit', html: R`$$\lim_{b\to\infty}\left[\frac{e^{-x}(\sin x - \cos x)}{2}\right]_0^b$$` },
            { title: 'Upper end', html: R`$|\sin b - \cos b| \le 2$ while $e^{-b}\to0$, so the upper term $\to0$ (squeeze).` },
            { title: 'Answer', html: R`$0 - \dfrac{1\cdot(0 - 1)}{2} = \dfrac12$.` },
          ],
          explain: R`Exponential decay beats bounded oscillation: the improper integral converges.`,
        },
        {
          q: R`Which of these improper integrals <b>converges</b>?`,
          type: 'mc',
          choices: [
            R`$\displaystyle\int_1^\infty\frac{\ln x}{x}\,dx$`,
            R`$\displaystyle\int_1^\infty\frac{dx}{x + \sqrt x}$`,
            R`$\displaystyle\int_1^\infty\frac{2 + \sin x}{x^2}\,dx$`,
            R`$\displaystyle\int_0^1\frac{dx}{x^2 + x}$`,
          ],
          answer: 2,
          steps: [
            { title: 'First', html: R`For $x\ge e$, $\dfrac{\ln x}{x}\ge\dfrac1x$, and $\int\dfrac{dx}{x}$ diverges, so this diverges (bigger than divergent).` },
            { title: 'Second', html: R`$x + \sqrt x\le 2x$, so $\dfrac{1}{x+\sqrt x}\ge\dfrac{1}{2x}$: diverges.` },
            { title: 'Third', html: R`$0 < \dfrac{2 + \sin x}{x^2}\le\dfrac{3}{x^2}$ and $\int_1^\infty\dfrac{3}{x^2}\,dx = 3$: <b>converges</b> (smaller than convergent).` },
            { title: 'Fourth', html: R`Near $0$, $\dfrac{1}{x^2 + x} = \dfrac{1}{x(x+1)}\approx\dfrac1x$, and $\int_0^1\dfrac{dx}{x}$ diverges.` },
          ],
          explain: R`Compare to $1/x^p$: tails need $p > 1$, blow-ups at $0$ need $p < 1$.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_0^9\frac{dx}{\sqrt[3]{x - 1}}$. Give an exact value or a decimal.`,
          type: 'num', answer: '9/2',
          steps: [
            { title: 'Find the problem', html: R`The integrand blows up at $x = 1$, inside $[0, 9]$. Split there.` },
            { title: 'Antiderivative', html: R`$\displaystyle\int(x-1)^{-1/3}\,dx = \frac32(x-1)^{2/3}$.` },
            { title: 'Each half', html: R`$\int_0^1$: $\dfrac32\cdot0 - \dfrac32(-1)^{2/3} = -\dfrac32$. $\int_1^9$: $\dfrac32\cdot8^{2/3} - 0 = \dfrac32\cdot4 = 6$. Both limits are finite.` },
            { title: 'Answer', html: R`$-\dfrac32 + 6 = \dfrac92$.` },
          ],
          explain: R`An interior blow-up of order $p = 1/3 < 1$ is integrable; check both sides separately.`,
        },
        {
          q: R`<b>Gabriel's horn.</b> The curve $y = 1/x$ for $x\ge1$ is revolved about the $x$-axis. Find the volume of the infinitely long horn. Give an exact value or a decimal.`,
          type: 'num', answer: 'pi',
          steps: [
            { title: 'Disks', html: R`Radius $1/x$: $\displaystyle V = \pi\int_1^\infty\frac{dx}{x^2}$.` },
            { title: 'Limit', html: R`$$\pi\lim_{b\to\infty}\left[-\frac1x\right]_1^b = \pi\lim_{b\to\infty}\left(1 - \frac1b\right)$$` },
            { title: 'Answer', html: R`$V = \pi$.` },
            { title: 'The paradox', html: R`The surface area is $2\pi\int_1^\infty\dfrac1x\sqrt{1 + x^{-4}}\,dx \ge 2\pi\int_1^\infty\dfrac{dx}{x} = \infty$. You could fill the horn with $\pi$ units of paint, but never paint its inside surface. Torricelli found this in 1643.` },
          ],
          explain: R`Volume uses $1/x^2$ (converges); surface area behaves like $1/x$ (diverges).`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
/* Sequences & Series                                                  */
/* ------------------------------------------------------------------ */
CJ.addPractice('series', {
  examples: [
    {
      variation: 'Sequence limit',
      title: 'Limit of a rational sequence',
      problem: R`Does $a_n = \dfrac{3n^2 + 1}{2n^2 - n}$ converge? If so, to what?`,
      steps: [
        R`A sequence is a list; it converges if $a_n$ settles to one number. For a ratio of polynomials, divide top and bottom by the highest power, $n^2$.`,
        R`$$a_n = \frac{3 + 1/n^2}{2 - 1/n}$$`,
        R`As $n\to\infty$, $1/n^2\to0$ and $1/n\to0$, so $a_n\to\dfrac32$.`,
        R`Same rule as limits at infinity for functions: equal degrees give the ratio of leading coefficients.`,
      ],
      answer: R`Converges to $\dfrac32$`,
    },
    {
      variation: 'Squeeze',
      title: 'Squeezing an oscillating sequence',
      problem: R`Find $\displaystyle\lim_{n\to\infty}\frac{\cos n}{n}$.`,
      steps: [
        R`$\cos n$ wobbles between $-1$ and $1$ forever and never settles, so we cannot just plug in.`,
        R`But it is trapped: $$-\frac1n\le\frac{\cos n}{n}\le\frac1n$$`,
        R`Both bounds go to $0$, so by the squeeze theorem the sequence goes to $0$ as well.`,
      ],
      answer: R`$0$`,
    },
    {
      variation: 'Geometric, shifted',
      title: 'A geometric series that starts late',
      problem: R`Find $\displaystyle\sum_{n=2}^\infty\frac{2^{n+1}}{3^n}$.`,
      steps: [
        R`Write the terms as (something)$\cdot r^n$: $\dfrac{2^{n+1}}{3^n} = 2\left(\dfrac23\right)^n$, so $r = \dfrac23$ and $|r| < 1$.`,
        R`The formula is $\dfrac{\text{first term}}{1 - r}$, where "first term" means the term at the <b>starting index</b>, $n = 2$: $$a = 2\left(\tfrac23\right)^2 = \frac89$$`,
        R`$$\sum_{n=2}^\infty 2\left(\tfrac23\right)^n = \frac{8/9}{1 - 2/3} = \frac{8/9}{1/3} = \frac83$$`,
        R`Plugging $a = 2$ (the $n = 0$ term) would wrongly include two extra terms.`,
      ],
      answer: R`$\dfrac83$`,
    },
    {
      variation: 'Geometric in x',
      title: 'For which x does it converge?',
      problem: R`For which $x$ does $\displaystyle\sum_{n=0}^\infty\frac{(x-2)^n}{3^n}$ converge, and what is its sum?`,
      steps: [
        R`This is geometric with ratio $r = \dfrac{x-2}{3}$ and first term $1$.`,
        R`It converges exactly when $|r| < 1$: $\;|x - 2| < 3$, i.e. $-1 < x < 5$.`,
        R`$$\text{Sum} = \frac{1}{1 - \frac{x-2}{3}} = \frac{3}{3 - (x - 2)} = \frac{3}{5 - x}$$`,
        R`This is a preview of power series: a series in $x$ that equals a function, but only on an interval.`,
      ],
      answer: R`Converges for $-1 < x < 5$, with sum $\dfrac{3}{5-x}$`,
    },
    {
      variation: 'Mixed decimal',
      title: 'A decimal that repeats after a delay',
      problem: R`Write $2.3\overline{45} = 2.3454545\ldots$ as a fraction.`,
      steps: [
        R`Split off the non-repeating part: $2.3\overline{45} = 2.3 + 0.0\overline{45}$.`,
        R`The repeating part is geometric: $$0.0454545\ldots = \frac{45}{1000} + \frac{45}{100000} + \cdots,\quad a = \frac{45}{1000},\ r = \frac1{100}$$`,
        R`$$\frac{45/1000}{1 - 1/100} = \frac{45/1000}{99/100} = \frac{45}{990} = \frac1{22}$$`,
        R`$$2.3 + \frac{1}{22} = \frac{23}{10} + \frac1{22} = \frac{253 + 5}{110} = \frac{129}{55}$$`,
      ],
      answer: R`$\dfrac{129}{55}$`,
    },
    {
      variation: 'Telescoping, odd gaps',
      title: 'Telescoping with a constant out front',
      problem: R`Find $\displaystyle\sum_{n=1}^\infty\frac{1}{(2n-1)(2n+1)}$.`,
      steps: [
        R`Partial fractions: $\dfrac{1}{(2n-1)(2n+1)} = \dfrac12\left(\dfrac1{2n-1} - \dfrac1{2n+1}\right)$. (Check: the difference is $\dfrac{2}{(2n-1)(2n+1)}$, hence the $\dfrac12$.)`,
        R`Write out the partial sum: $$S_N = \frac12\left[\left(1 - \tfrac13\right) + \left(\tfrac13 - \tfrac15\right) + \cdots + \left(\tfrac1{2N-1} - \tfrac1{2N+1}\right)\right]$$`,
        R`Everything in the middle cancels: $S_N = \dfrac12\left(1 - \dfrac1{2N+1}\right)$.`,
        R`$$\sum = \lim_{N\to\infty}S_N = \frac12$$`,
      ],
      answer: R`$\dfrac12$`,
    },
    {
      variation: 'Telescoping, divergent',
      title: 'Terms go to 0, yet the series diverges',
      problem: R`Does $\displaystyle\sum_{n=1}^\infty\ln\frac{n}{n+1}$ converge?`,
      steps: [
        R`Log rules turn each term into a difference: $\ln\dfrac{n}{n+1} = \ln n - \ln(n+1)$. It telescopes.`,
        R`$$S_N = (\ln1 - \ln2) + (\ln2 - \ln3) + \cdots + (\ln N - \ln(N+1)) = -\ln(N+1)$$`,
        R`$-\ln(N+1)\to-\infty$, so the series <b>diverges</b>.`,
        R`Yet the terms $\ln\dfrac{n}{n+1}\to\ln1 = 0$. Terms going to zero is <i>necessary</i> but not <i>sufficient</i> for convergence.`,
      ],
      answer: R`Diverges ($S_N = -\ln(N+1)\to-\infty$)`,
    },
    {
      variation: 'nth-term test',
      title: 'A quick divergence check',
      problem: R`Does $\displaystyle\sum_{n=1}^\infty\left(1 + \frac1n\right)^n$ converge?`,
      steps: [
        R`<b>nth-term test:</b> if $a_n\not\to0$, the series diverges. Always try this first; it costs one limit.`,
        R`Here $a_n = \left(1 + \dfrac1n\right)^n\to e$ (the definition of $e$ from the previous lesson).`,
        R`Since $e\ne0$, you are adding numbers close to $2.718$ forever, so the partial sums grow without bound.`,
        R`The series diverges. (If the limit had been $0$, the test would say nothing at all.)`,
      ],
      answer: R`Diverges, since $a_n\to e\ne0$`,
    },
  ],
  sets: [
    {
      name: 'Practice',
      blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Find $\displaystyle\lim_{n\to\infty}\frac{5n^3 - n}{2n^3 + 4}$. Give an exact value or a decimal.`,
          type: 'num', answer: '5/2',
          steps: [
            { title: 'Leading powers', html: R`Top and bottom both have degree 3.` },
            { title: 'Divide by n³', html: R`$$\frac{5 - 1/n^2}{2 + 4/n^3}$$` },
            { title: 'Limit', html: R`The small terms vanish, leaving $\dfrac52$.` },
          ],
          explain: R`Sequence limits of rational expressions follow the same degree rules as limits at infinity.`,
        },
        {
          q: R`Find $\displaystyle\sum_{n=3}^\infty\left(\frac12\right)^n$. Give an exact value or a decimal.`,
          type: 'num', answer: '1/4',
          steps: [
            { title: 'Identify', html: R`Geometric with $r = \dfrac12$, starting at $n = 3$.` },
            { title: 'First term', html: R`The first term is the $n = 3$ term: $a = \left(\dfrac12\right)^3 = \dfrac18$.` },
            { title: 'Sum', html: R`$$\frac{1/8}{1 - 1/2} = \frac14$$` },
          ],
          explain: R`Sum of a geometric series = (first term actually present) / (1 − r).`,
        },
        {
          q: R`Find $\displaystyle\sum_{n=0}^\infty\frac{(-1)^n2^n}{3^{n+1}}$. Give an exact value or a decimal.`,
          type: 'num', answer: '1/5',
          steps: [
            { title: 'Rewrite', html: R`$$\frac{(-1)^n2^n}{3^{n+1}} = \frac13\left(-\frac23\right)^n$$` },
            { title: 'Check the ratio', html: R`$r = -\dfrac23$, and $|r| < 1$, so it converges.` },
            { title: 'Sum', html: R`$$\frac{1/3}{1 - (-2/3)} = \frac{1/3}{5/3} = \frac15$$` },
          ],
          explain: R`A negative ratio makes the partial sums zigzag, but the formula still holds.`,
        },
        {
          q: R`Write $0.2\overline{7} = 0.27777\ldots$ as a fraction. Give an exact value or a decimal.`,
          type: 'num', answer: '5/18',
          steps: [
            { title: 'Split', html: R`$0.2\overline7 = \dfrac{2}{10} + 0.0\overline{7}$.` },
            { title: 'Repeating part', html: R`$0.0777\ldots = \dfrac{7}{100} + \dfrac{7}{1000} + \cdots$, geometric with $a = \dfrac{7}{100}$, $r = \dfrac1{10}$: $$\frac{7/100}{9/10} = \frac{7}{90}$$` },
            { title: 'Add', html: R`$$\frac{2}{10} + \frac7{90} = \frac{18 + 7}{90} = \frac{25}{90} = \frac5{18}$$` },
          ],
          explain: R`Every repeating decimal is a geometric series, which is why it is always rational.`,
        },
        {
          q: R`Find $\displaystyle\sum_{n=1}^\infty\left(\frac{1}{\sqrt n} - \frac{1}{\sqrt{n+1}}\right)$. Give an exact value or a decimal.`,
          type: 'num', answer: '1',
          steps: [
            { title: 'Spot it', html: R`Each term is (something at $n$) minus (the same thing at $n+1$): telescoping.` },
            { title: 'Partial sum', html: R`$$S_N = \left(1 - \tfrac1{\sqrt2}\right) + \left(\tfrac1{\sqrt2} - \tfrac1{\sqrt3}\right) + \cdots = 1 - \frac{1}{\sqrt{N+1}}$$` },
            { title: 'Limit', html: R`$\dfrac1{\sqrt{N+1}}\to0$, so the sum is $1$.` },
          ],
          explain: R`Write out a few terms of $S_N$ to see what survives the cancellation.`,
        },
        {
          q: R`What does the nth-term test tell you about $\displaystyle\sum_{n=1}^\infty\frac{1}{\sqrt n}$?`,
          type: 'mc',
          choices: [R`It converges, because $\dfrac1{\sqrt n}\to0$`, R`It diverges, because $\dfrac1{\sqrt n}\to0$`, R`Nothing: the test is inconclusive here`, R`It converges to $2$`],
          answer: 2,
          steps: [
            { title: 'The test', html: R`If $a_n\not\to0$, the series diverges. If $a_n\to0$, the test gives <b>no information</b>.` },
            { title: 'Apply it', html: R`$\dfrac1{\sqrt n}\to0$, so the test is silent.` },
            { title: 'What really happens', html: R`This is a $p$-series with $p = \dfrac12\le1$, so it actually diverges, which you will prove with the integral test next lesson.` },
          ],
          explain: R`The nth-term test can only ever prove divergence.`,
        },
      ],
    },
    {
      name: 'Challenge',
      blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`Find $\displaystyle\sum_{n=1}^\infty\frac{4}{n(n+1)(n+2)}$. Give an exact value or a decimal.`,
          type: 'num', answer: '1',
          steps: [
            { title: 'Clever split', html: R`$$\frac{1}{n(n+1)(n+2)} = \frac12\left(\frac{1}{n(n+1)} - \frac{1}{(n+1)(n+2)}\right)$$ (Combine the right side to check: the difference has numerator $(n+2) - n = 2$.)` },
            { title: 'Telescope', html: R`With $b_n = \dfrac{1}{n(n+1)}$, the bracket is $b_n - b_{n+1}$, so $S_N = \dfrac12(b_1 - b_{N+1})\to\dfrac12\cdot\dfrac12 = \dfrac14$.` },
            { title: 'Scale', html: R`Multiply by $4$: the sum is $1$.` },
          ],
          explain: R`Telescoping works whenever each term is $b_n - b_{n+1}$ for some sequence $b_n\to$ a limit.`,
        },
        {
          q: R`A ball is dropped from $10$ m. Each time it hits the ground it rebounds to $\dfrac34$ of its previous height. What total vertical distance does it travel? Give an exact value or a decimal.`,
          type: 'num', answer: '70',
          steps: [
            { title: 'First drop', html: R`It falls $10$ m once.` },
            { title: 'Each bounce', html: R`Every rebound goes up and comes back down: $2\cdot10\left(\dfrac34\right)^k$ for $k = 1, 2, \ldots$` },
            { title: 'Geometric sum', html: R`$$\sum_{k=1}^\infty 20\left(\tfrac34\right)^k = \frac{20\cdot\frac34}{1 - \frac34} = 60$$` },
            { title: 'Total', html: R`$10 + 60 = 70$ m, even though it bounces infinitely many times.` },
          ],
          explain: R`Infinitely many bounces, finite distance: Zeno's paradox resolved by a geometric series.`,
        },
        {
          q: R`Find the value of $x$ for which $\displaystyle\sum_{n=1}^\infty x^n = 3$. Give an exact value or a decimal.`,
          type: 'num', answer: '3/4',
          steps: [
            { title: 'Sum formula', html: R`For $|x| < 1$: $\displaystyle\sum_{n=1}^\infty x^n = \frac{x}{1 - x}$ (first term $x$).` },
            { title: 'Solve', html: R`$\dfrac{x}{1-x} = 3\Rightarrow x = 3 - 3x\Rightarrow x = \dfrac34$.` },
            { title: 'Check', html: R`$|3/4| < 1$, so the series really converges there. Answer $x = \dfrac34$.` },
          ],
          explain: R`Always confirm the solution lies inside the interval of convergence.`,
        },
        {
          q: R`On paper, show that $\displaystyle\sum_{n=1}^\infty\ln\left(1 + \frac1n\right)$ diverges, even though its terms go to $0$. Sketch the partial sums $S_N$ against $N$.`,
          type: 'self',
          reveal: R`$\ln\left(1 + \dfrac1n\right) = \ln(n+1) - \ln n$, so the series telescopes: $S_N = \ln(N+1) - \ln 1 = \ln(N+1)$. This grows without bound (slowly, like a log curve), so the series diverges, while $a_n = \ln\dfrac{n+1}{n}\to\ln 1 = 0$.`,
          plot: { fns: ['ln(x+1)'], view: [0, 20, 0, 3.5], points: [[1, 0.693, 'S1'], [5, 1.792, 'S5'], [10, 2.398, 'S10']] },
          steps: [
            { title: 'Rewrite the term', html: R`$1 + \dfrac1n = \dfrac{n+1}{n}$, so $\ln\left(1 + \dfrac1n\right) = \ln(n+1) - \ln n$.` },
            { title: 'Telescope', html: R`$S_N = (\ln2 - \ln1) + (\ln3 - \ln2) + \cdots + (\ln(N+1) - \ln N) = \ln(N+1)$.` },
            { title: 'Conclude', html: R`$\ln(N+1)\to\infty$: divergent. The sketch is a log curve, climbing forever but ever more slowly.` },
            { title: 'Lesson', html: R`$a_n\to0$ does not guarantee convergence. The terms must shrink <i>fast enough</i>.` },
          ],
          explain: R`Compare with the harmonic series: $\ln(1 + \dfrac1n)\approx\dfrac1n$, and both diverge at a logarithmic pace.`,
        },
      ],
    },
  ],
});
