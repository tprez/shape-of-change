/* Lesson films: Differentiation Rules, Chain Rule & Implicit Differentiation, Related Rates.
   Script format: docs/FILM_SPEC.md. All TeX uses R`...` (String.raw), so backslashes are single. */
import { CJ, R } from '../core.js';

(function () {
  /* keyframes sampled from fn(p), p running linearly 0 → 1 over [t0, t1] (for motion along curves) */
  const lin = (t0, t1, n, fn) => {
    const k = [];
    for (let i = 0; i <= n; i++) { const p = i / n; k.push([+(t0 + (t1 - t0) * p).toFixed(4), +fn(p).toFixed(5)]); }
    return { k, ease: 'linear' };
  };

  /* ===================================================================== */
  /* Film: Differentiation Rules                                           */
  /* ===================================================================== */
  CJ.addFilm('rules', {
    title: 'Differentiation rules, in motion',
    scenes: [
      {
        title: 'A toolkit', kind: 'title', dur: 9,
        kicker: 'Calculus I · Lesson 5 · Film', heading: 'Differentiation Rules', sub: 'Shortcuts that make derivatives effortless.',
        captions: [
          [0.4, R`Computing every derivative from the limit definition works, but it is slow.`],
          [4.4, R`Prove a handful of rules once, and you can differentiate almost any formula in seconds.`],
        ],
      },
      {
        title: 'Patterns in the slopes', kind: '2d', dur: 28, view: [-2, 2, -6.5, 8.5],
        captions: [
          [0, R`Start by watching slopes. Here is $f(x) = x^3$.`],
          [4.5, R`This tangent line touches the curve at one point. The number beside it is the tangent slope.`],
          [9.5, R`Slide the tangent across, and plot every slope it reports as a violet point at the same $x$.`],
          [15, R`The slopes are large at both ends, and zero in the middle, where the curve momentarily flattens.`],
          [21.5, R`The violet curve is $3x^2$. So $\dfrac{d}{dx}\,x^3 = 3x^2$: the exponent came down, and dropped by one.`],
          [25.5, R`That pattern is the power rule.`],
        ],
        items: [
          { type: 'fn', f: 'x^3', from: -1.55, to: 1.55, trace: [0.6, 4], label: { text: 'f(x) = x³', x: 1.25 } },
          { type: 'tangent', f: 'x^3', x: { from: -1.4, to: 1.4, t: [9.5, 21] }, len: 1.2, color: 'amber', at: 4.5 },
          { type: 'vline', x: { from: -1.4, to: 1.4, t: [9.5, 21] }, color: 'muted', at: [9.5, 21] },
          { type: 'fn', f: '3x^2', from: -1.4, to: 1.4, trace: [9.5, 21], color: 'violet', label: { text: "f′(x) = 3x²", x: 1.05 }, at: 9.5 },
          { type: 'dot', f: '3x^2', x: { from: -1.4, to: 1.4, t: [9.5, 21] }, color: 'violet', at: 9.5 },
          { type: 'tex', tex: R`\dfrac{d}{dx}\,x^3 = 3x^2`, pos: [0.5, 0.13], size: 'lg', at: 21.5 },
        ],
      },
      {
        title: 'The power rule', kind: 'board', dur: 28, heading: 'Power rule',
        keys: [{ at: 0, label: 'The power rule' }],
        lines: [
          [1, R`\dfrac{d}{dx}\,x^n = n\,x^{n-1}`, 'any real n'],
          [6, R`\dfrac{d}{dx}\,x^5 = 5x^4`, 'bring down, lower by one'],
          [10.5, R`\sqrt{x} = x^{1/2} \;\Rightarrow\; \dfrac{d}{dx}\,\sqrt{x} = \dfrac{1}{2}\,x^{-1/2} = \dfrac{1}{2\sqrt{x}}`, 'roots'],
          [16, R`\dfrac{1}{x^3} = x^{-3} \;\Rightarrow\; \dfrac{d}{dx}\,x^{-3} = -3x^{-4} = -\dfrac{3}{x^4}`, 'reciprocals'],
        ],
        captions: [
          [0, R`The pattern holds for every power: bring the exponent down in front, then lower it by one.`],
          [6, R`So the derivative of $x^5$ is $5x^4$.`],
          [10.5, R`It works for any real exponent. Rewrite a root as a power first: $\sqrt{x} = x^{1/2}$.`],
          [16, R`Reciprocals too: $\dfrac{1}{x^3} = x^{-3}$, whose derivative is $-3x^{-4}$.`],
          [21, R`Rewrite first, then differentiate. That one habit lets the power rule handle roots and fractions.`],
        ],
        questions: [{
          at: 27, type: 'num', q: R`Let $f(x) = \dfrac{1}{x^2}$. Find $f'(1)$.`, answer: '-2',
          explain: R`Rewrite $\dfrac{1}{x^2} = x^{-2}$. Then $f'(x) = -2x^{-3}$, so $f'(1) = -2$.`,
        }],
      },
      {
        title: 'Constants and sums', kind: '2d', dur: 28, view: [-3, 3, -1.5, 9],
        captions: [
          [0, R`Three more rules come almost for free. Here is $y = x^2$ and its tangent at $x = 1$, with slope 2.`],
          [5, R`Add a constant: the whole curve shifts up by 3, but the slope at $x = 1$ stays the same.`],
          [10, R`A constant never changes, so its derivative is zero: $\dfrac{d}{dx}\,c = 0$.`],
          [15, R`Now double the function. The graph stretches, and the slope at $x = 1$ doubles from 2 to 4.`],
          [20, R`Constant factors carry straight through: $\dfrac{d}{dx}\big[c\,f(x)\big] = c\,f'(x)$.`],
          [23.5, R`And a sum is differentiated term by term: $(f \pm g)' = f' \pm g'$.`],
        ],
        items: [
          { type: 'fn', f: 'x^2', dash: [6, 6], color: 'muted', at: 5 },
          { type: 'fn', f: 'a*x^2+c', params: { a: { from: 1, to: 2, t: [15.5, 19] }, c: { from: 0, to: 3, t: [5.5, 9] } }, trace: [0.6, 4] },
          { type: 'tangent', f: 'a*x^2+c', params: { a: { from: 1, to: 2, t: [15.5, 19] }, c: { from: 0, to: 3, t: [5.5, 9] } }, x: 1, len: 1.6, color: 'amber', at: 1 },
          { type: 'tex', tex: R`\dfrac{d}{dx}\,c = 0`, pos: [0.5, 0.12], size: 'lg', at: [10, 14.6] },
          { type: 'tex', tex: R`\dfrac{d}{dx}\big[c\,f(x)\big] = c\,f'(x)`, pos: [0.5, 0.12], size: 'lg', at: 20 },
          { type: 'note', kicker: 'Sum rule', html: R`$\dfrac{d}{dx}\big[f \pm g\big] = f' \pm g'$`, pos: [0.2, 0.6], at: 23.5 },
        ],
      },
      {
        title: 'Rewrite, then differentiate', kind: 'board', dur: 30, heading: 'Worked example',
        lines: [
          [1, R`y = 4x^3 - \dfrac{2}{x} + 6\sqrt{x}`, 'the problem'],
          [5.5, R`y = 4x^3 - 2x^{-1} + 6x^{1/2}`, 'rewrite as powers'],
          [11, R`y' = 12x^2 + 2x^{-2} + 3x^{-1/2}`, 'power rule, term by term'],
          [17, R`y' = 12x^2 + \dfrac{2}{x^2} + \dfrac{3}{\sqrt{x}}`, 'clean up'],
        ],
        captions: [
          [0, R`A worked example: differentiate $y = 4x^3 - \dfrac{2}{x} + 6\sqrt{x}$.`],
          [5.5, R`Step one: rewrite every term as a power of $x$.`],
          [11, R`Step two: power rule on each term. $-2x^{-1}$ becomes $+2x^{-2}$, and $6x^{1/2}$ becomes $3x^{-1/2}$.`],
          [17, R`Step three: turn the negative and fractional exponents back into fractions and roots.`],
          [22, R`The sum and constant rules let us work term by term; the power rule does the rest.`],
        ],
        questions: [{
          at: 29, type: 'num', q: R`Let $f(x) = 3x^4 - 2\sqrt{x} + 5$. Find $f'(1)$.`, answer: '11',
          explain: R`Rewrite $\sqrt{x} = x^{1/2}$: $f'(x) = 12x^3 - x^{-1/2}$, so $f'(1) = 12 - 1 = 11$.`,
        }],
      },
      {
        title: 'The function that is its own slope', kind: '2d', dur: 33, view: [-3, 4.2, -2.4, 6],
        keys: [{ at: 14, label: 'Why eˣ is special' }],
        captions: [
          [0, R`Now a new kind of function: $e^x$, where $e \approx 2.718$.`],
          [5, R`Slide a tangent along it. The first violet bar is the height of the curve at the point of contact.`],
          [9.5, R`The second violet bar is the rise of the tangent over a run of 1, which is its slope. The two bars always match.`],
          [14, R`Slope equals height, everywhere. $e^x$ is its own derivative: $\dfrac{d}{dx}\,e^x = e^x$.`],
          [17, R`Its inverse, the natural log $\ln x$, is drawn in blue.`],
          [20.5, R`Its tangent slope at $x$ is exactly $\dfrac{1}{x}$: 2 at $x = \dfrac{1}{2}$, then 1 at $x = 1$, down to about $0.29$ at $x = 3.5$.`],
          [27, R`So $\dfrac{d}{dx}\,\ln x = \dfrac{1}{x}$. These two are among the cleanest derivatives in calculus.`],
        ],
        items: [
          { type: 'fn', f: 'e^x', from: -3, to: 1.5, trace: [0.6, 4], label: { text: 'eˣ', x: 1.2 } },
          { type: 'tangent', f: 'e^x', x: lin(6, 14, 1, p => -2 + 3 * p), len: 1.6, color: 'amber', at: [5, 15.5] },
          { type: 'line', from: [lin(6, 14, 1, p => -2 + 3 * p), 0], to: [lin(6, 14, 1, p => -2 + 3 * p), lin(6, 14, 30, p => Math.exp(-2 + 3 * p))], color: 'violet', width: 3.5, at: [5, 15.5] },
          { type: 'line', from: [lin(6, 14, 1, p => -2 + 3 * p), lin(6, 14, 30, p => Math.exp(-2 + 3 * p))], to: [lin(6, 14, 1, p => -1 + 3 * p), lin(6, 14, 30, p => Math.exp(-2 + 3 * p))], color: 'muted', dash: [4, 4], at: [9.5, 15.5] },
          { type: 'line', from: [lin(6, 14, 1, p => -1 + 3 * p), lin(6, 14, 30, p => Math.exp(-2 + 3 * p))], to: [lin(6, 14, 1, p => -1 + 3 * p), lin(6, 14, 30, p => 2 * Math.exp(-2 + 3 * p))], color: 'violet', width: 3.5, at: [9.5, 15.5] },
          { type: 'tex', tex: R`\dfrac{d}{dx}\,e^x = e^x`, pos: [0.25, 0.22], size: 'lg', at: 14 },
          { type: 'fn', f: 'ln(x)', from: 0.35, to: 4.2, trace: [17, 20], color: 'blue', label: { text: 'ln x', x: 3.7 }, at: 17 },
          { type: 'tangent', f: 'ln(x)', x: { from: 0.5, to: 3.5, t: [21, 27] }, len: 1.1, color: 'amber', at: 20.5 },
          { type: 'tex', tex: R`\dfrac{d}{dx}\,\ln x = \dfrac{1}{x}`, pos: [0.76, 0.2], size: 'lg', color: 'blue', at: 27 },
        ],
      },
      {
        title: 'Other bases', kind: 'board', dur: 28, heading: 'Exponentials and logs, any base',
        lines: [
          [1, R`\dfrac{d}{dx}\,a^x = a^x \ln a`, 'exponential, base a'],
          [6, R`\dfrac{d}{dx}\,\log_a x = \dfrac{1}{x \ln a}`, 'logarithm, base a'],
          [11.5, R`\dfrac{d}{dx}\,x^5 = 5x^4`, 'variable base: power rule'],
          [15, R`\dfrac{d}{dx}\,5^x = 5^x \ln 5`, 'variable exponent: exponential rule'],
        ],
        captions: [
          [0, R`Other bases pick up one extra factor: the derivative of $a^x$ is $a^x$ times $\ln a$.`],
          [6, R`And $\log_a x$ differentiates to $\dfrac{1}{x\ln a}$. With $a = e$, $\ln e = 1$ and the extra factor disappears.`],
          [11.5, R`Careful with lookalikes. $x^5$ has a variable base and a fixed exponent: use the power rule.`],
          [15, R`$5^x$ has a fixed base and a variable exponent: use the exponential rule. Mixing these up is a classic error.`],
          [21, R`Always ask where the $x$ lives: down in the base, or up in the exponent.`],
        ],
        questions: [{
          at: 27, type: 'mc', q: R`What is $\dfrac{d}{dx}\,3^x$?`,
          choices: [R`$3^x \ln 3$`, R`$x\,3^{x-1}$`, R`$3^x$`, R`$\dfrac{3^x}{\ln 3}$`], answer: 0,
          explain: R`The variable is in the exponent, so use $\dfrac{d}{dx}\,a^x = a^x \ln a$ with $a = 3$.`,
        }],
      },
      {
        title: 'Sine and cosine', kind: '2d', dur: 31, view: [-0.6, 6.9, -2.2, 2], piX: true,
        captions: [
          [0, R`On to trig. Here is $\sin x$.`],
          [4.5, R`At $x = 0$ it climbs most steeply: the tangent slope there is exactly 1.`],
          [9, R`Slide the tangent along, and plot each slope in violet at the same $x$.`],
          [14, R`At $\dfrac{\pi}{2}$ the sine is flat, so the slope is 0. At $\pi$ it falls with slope $-1$.`],
          [21.5, R`The slopes trace out a familiar curve: $\cos x$. So $\dfrac{d}{dx}\,\sin x = \cos x$.`],
          [26, R`The same picture for cosine gives $\dfrac{d}{dx}\,\cos x = -\sin x$. Note the minus sign.`],
        ],
        items: [
          { type: 'fn', f: 'sin(x)', from: 0, to: 6.6, trace: [0.6, 4], label: { text: 'sin x', x: 2.3 } },
          { type: 'tangent', f: 'sin(x)', x: { from: 0, to: 6.2832, t: [9, 21] }, len: 0.9, color: 'amber', at: 4.5 },
          { type: 'vline', x: { from: 0, to: 6.2832, t: [9, 21] }, color: 'muted', at: [9, 21] },
          { type: 'fn', f: 'cos(x)', from: 0, to: 6.2832, trace: [9, 21], color: 'violet', label: { text: 'cos x', x: 5.6 }, at: 9 },
          { type: 'dot', f: 'cos(x)', x: { from: 0, to: 6.2832, t: [9, 21] }, color: 'violet', at: 9 },
          { type: 'tex', tex: R`\dfrac{d}{dx}\,\sin x = \cos x`, pos: [0.54, 0.1], size: 'lg', at: 21.5 },
          { type: 'tex', tex: R`\dfrac{d}{dx}\,\cos x = -\sin x`, pos: [0.54, 0.24], size: 'md', color: 'violet', at: 26 },
        ],
      },
      {
        title: 'All six trig derivatives', kind: 'board', dur: 26, heading: 'Trig derivatives',
        lines: [
          [1, R`\dfrac{d}{dx}\,\sin x = \cos x \qquad \dfrac{d}{dx}\,\cos x = -\sin x`],
          [5.5, R`\dfrac{d}{dx}\,\tan x = \sec^2 x \qquad \dfrac{d}{dx}\,\cot x = -\csc^2 x`],
          [10.5, R`\dfrac{d}{dx}\,\sec x = \sec x \tan x \qquad \dfrac{d}{dx}\,\csc x = -\csc x \cot x`],
        ],
        captions: [
          [0, R`Here are all six. Sine and cosine come first; the other four follow from them with the quotient rule.`],
          [5.5, R`Tangent and cotangent mirror each other, with $\sec^2 x$ and $-\csc^2 x$.`],
          [10.5, R`Secant and cosecant pair up too, with $\sec x\tan x$ and $-\csc x\cot x$.`],
          [15.5, R`A memory trick: every "co" function, cosine, cotangent, and cosecant, has a minus sign in its derivative.`],
          [21, R`Learn the left column. For the right, switch each name to its "co" partner and add a minus sign.`],
        ],
        questions: [{
          at: 25, type: 'mc', q: R`Which function has derivative $-\csc^2 x$?`,
          choices: [R`$\cot x$`, R`$\tan x$`, R`$\csc x$`, R`$\sec x$`], answer: 0,
          explain: R`$\dfrac{d}{dx}\,\tan x = \sec^2 x$, and its "co" partner gets the minus sign: $\dfrac{d}{dx}\,\cot x = -\csc^2 x$.`,
        }],
      },
      {
        title: 'The product rule', kind: '2d', dur: 31, view: [-1, 4.6, -1.3, 2.8], equal: true, grid: false,
        keys: [{ at: 20.5, label: 'Why the product rule works' }],
        captions: [
          [0, R`The derivative of a product is not the product of the derivatives. Picture $f \cdot g$ as the area of a rectangle.`],
          [6, R`Now let both sides grow a little: $f$ by $df$, and $g$ by $dg$.`],
          [11, R`The area gains two strips: $g\,df$ on the right, and $f\,dg$ along the top.`],
          [16, R`The tiny corner, $df\,dg$, is a product of two small changes. It vanishes in the limit.`],
          [20.5, R`So the product changes at the rate $(fg)' = f'g + fg'$: each factor takes a turn changing.`],
          [26, R`Multiplying the derivatives, $f'g'$, would count only that tiny corner.`],
        ],
        items: [
          { type: 'poly', points: [[0, 0], [2.4, 0], [2.4, 1.6], [0, 1.6]], opacity: 0.2, at: 0.6 },
          { type: 'tex', tex: 'f', xy: [1.2, -0.28], size: 'md', at: 1 },
          { type: 'tex', tex: 'g', xy: [-0.28, 0.8], size: 'md', at: 1 },
          { type: 'tex', tex: R`f\,g`, xy: [1.2, 0.8], size: 'lg', at: 1 },
          { type: 'poly', points: [[2.4, 0], [{ from: 2.4, to: 3.0, t: [6.5, 10] }, 0], [{ from: 2.4, to: 3.0, t: [6.5, 10] }, 1.6], [2.4, 1.6]], color: 'violet', opacity: 0.35, at: 6 },
          { type: 'poly', points: [[0, 1.6], [2.4, 1.6], [2.4, { from: 1.6, to: 2.1, t: [6.5, 10] }], [0, { from: 1.6, to: 2.1, t: [6.5, 10] }]], color: 'amber', opacity: 0.35, at: 6 },
          { type: 'poly', points: [[2.4, 1.6], [{ from: 2.4, to: 3.0, t: [6.5, 10] }, 1.6], [{ from: 2.4, to: 3.0, t: [6.5, 10] }, { from: 1.6, to: 2.1, t: [6.5, 10] }], [2.4, { from: 1.6, to: 2.1, t: [6.5, 10] }]], color: 'muted', opacity: 0.3, at: 6 },
          { type: 'tex', tex: R`g\,df`, xy: [2.7, 0.8], size: 'sm', color: 'violet', at: 11 },
          { type: 'tex', tex: R`f\,dg`, xy: [1.2, 1.85], size: 'sm', color: 'amber', at: 11 },
          { type: 'tex', tex: R`(fg)' = f'g + fg'`, pos: [0.84, 0.3], size: 'lg', at: 20.5 },
        ],
      },
      {
        title: 'Products and quotients', kind: 'board', dur: 36, heading: 'Product and quotient rules',
        lines: [
          [1, R`\dfrac{d}{dx}\big[x^3 \sin x\big] = 3x^2 \sin x + x^3 \cos x`, 'f = x³, g = sin x'],
          [7.5, R`\left(\dfrac{f}{g}\right)' = \dfrac{f'g - fg'}{g^2}`, 'quotient rule'],
          [14, R`\dfrac{d}{dx}\,\dfrac{e^x}{x^2+1} = \dfrac{e^x(x^2+1) - e^x(2x)}{(x^2+1)^2}`, 'top eˣ, bottom x² + 1'],
          [20.5, R`= \dfrac{e^x\,(x-1)^2}{(x^2+1)^2}`, 'factor'],
        ],
        captions: [
          [0, R`A worked product: $y = x^3\sin x$. Take $f = x^3$ and $g = \sin x$, so $f' = 3x^2$ and $g' = \cos x$.`],
          [4.5, R`Then $y' = f'g + fg' = 3x^2\sin x + x^3\cos x$.`],
          [7.5, R`For quotients: the top's derivative times the bottom, minus the top times the bottom's derivative, all over the bottom squared.`],
          [14, R`Example: $y = \dfrac{e^x}{x^2+1}$. The top differentiates to $e^x$, the bottom to $2x$.`],
          [20.5, R`Factor out $e^x$: the numerator becomes $e^x(x^2 - 2x + 1) = e^x(x-1)^2$.`],
          [26, R`Every factor is a square or $e^x$, so $y' \ge 0$ everywhere, with a flat spot at $x = 1$.`],
          [30.5, R`Leibniz published these rules in 1684, in the first paper ever printed on calculus.`],
        ],
        questions: [{
          at: 35, type: 'num', q: R`Let $y = x^2 e^x$. Find $y'$ at $x = 1$.`, answer: '3e',
          explain: R`Product rule: $y' = 2x\,e^x + x^2 e^x$. At $x = 1$ that is $2e + e = 3e \approx 8.15$.`,
        }],
      },
      {
        title: 'Higher derivatives', kind: '2d', dur: 33, view: [-2.8, 2.8, -3.4, 3.2],
        captions: [
          [0, R`Differentiate twice and you get the second derivative, $f''$. Here is $f(x) = \dfrac{x^3}{6} - x$.`],
          [5, R`Its derivative, $f'(x) = \dfrac{x^2}{2} - 1$, is drawn in violet.`],
          [9.5, R`Where $f$ has a flat tangent, at $x = \pm\sqrt{2}$, its derivative crosses zero.`],
          [13, R`Differentiate again: $f''(x) = x$, in amber. It is the rate of change of the rate of change.`],
          [18, R`If $f$ is position, then $f'$ is velocity and $f''$ is acceleration.`],
          [22.5, R`$f''$ also tells which way the graph bends: downward where $f'' < 0$, upward where $f'' > 0$.`],
          [27.5, R`Here $f$ bends down for $x < 0$ and up for $x > 0$.`],
        ],
        items: [
          { type: 'fn', f: 'x^3/6-x', from: -2.3, to: 2.3, trace: [0.6, 4], label: { text: 'f', x: 2.05 } },
          { type: 'fn', f: 'x^2/2-1', from: -2.3, to: 2.3, trace: [5, 8.5], color: 'violet', label: { text: 'f′', x: 2.0 }, at: 5 },
          { type: 'vline', x: -1.4142, color: 'muted', at: 9.5 },
          { type: 'vline', x: 1.4142, color: 'muted', at: 9.5 },
          { type: 'dot', f: 'x^3/6-x', x: -1.4142, at: 9.5 },
          { type: 'dot', f: 'x^3/6-x', x: 1.4142, at: 9.5 },
          { type: 'dot', f: 'x^2/2-1', x: -1.4142, color: 'violet', at: 9.5 },
          { type: 'dot', f: 'x^2/2-1', x: 1.4142, color: 'violet', at: 9.5 },
          { type: 'fn', f: 'x', from: -2.3, to: 2.3, trace: [13, 16], color: 'amber', label: { text: 'f″', x: 2.1 }, at: 13 },
          { type: 'tex', tex: R`f''(x) = \dfrac{d}{dx}\,f'(x)`, pos: [0.5, 0.1], size: 'lg', at: 18 },
          { type: 'area', f: 'x', a: -2.3, b: 0, color: 'amber', opacity: 0.12, edges: false, at: 22.5 },
          { type: 'area', f: 'x', a: 0, b: 2.3, color: 'amber', opacity: 0.12, edges: false, at: 22.5 },
        ],
        questions: [{
          at: 32, type: 'num', q: R`Let $f(x) = x^4$. Find $f''(1)$.`, answer: '12',
          explain: R`$f'(x) = 4x^3$ and $f''(x) = 12x^2$, so $f''(1) = 12$.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 19, heading: 'What to remember',
        lines: [
          [0.8, R`(x^n)' = n\,x^{n-1}`, 'rewrite roots and fractions first'],
          [4, R`(e^x)' = e^x \qquad (\ln x)' = \dfrac{1}{x}`, 'exponentials and logs'],
          [7.5, R`(\sin x)' = \cos x \qquad (\cos x)' = -\sin x`, 'trig'],
          [11, R`(fg)' = f'g + fg' \qquad \left(\dfrac{f}{g}\right)' = \dfrac{f'g - fg'}{g^2}`, 'products and quotients'],
        ],
        captions: [
          [0, R`Power rule: bring the exponent down and lower it by one.`],
          [4, R`$e^x$ is its own derivative, and $\ln x$ differentiates to $\dfrac{1}{x}$.`],
          [7.5, R`Sine goes to cosine, cosine to minus sine, and every "co" function carries a minus sign.`],
          [11, R`Products and quotients have their own rules: each factor takes a turn changing.`],
          [15, R`Next: what to do when one function sits inside another. That is the chain rule.`],
        ],
      },
    ],
  });

  /* ===================================================================== */
  /* Film: Chain Rule & Implicit Differentiation                           */
  /* ===================================================================== */
  const gear = (cx, cy, r, turns, t0, t1) => {
    const ang = p => Math.PI / 2 + 2 * Math.PI * turns * p;
    const n = Math.max(24, Math.ceil(Math.abs(turns) * 32));
    return [lin(t0, t1, n, p => cx + r * Math.cos(ang(p))), lin(t0, t1, n, p => cy + r * Math.sin(ang(p)))];
  };
  const GA = gear(-3.6, 0, 2.4, 0.5, 6, 15), GB = gear(-0.4, 0, 0.8, -1.5, 6, 15), GC = gear(0.8, 0, 0.4, 3, 6, 15);
  const folR = th => 3 * Math.sin(2 * th) / (Math.sin(th) ** 3 + Math.cos(th) ** 3);
  const folTh = p => (p < 0.6 ? 0.1 + (1.47 - 0.1) * (p / 0.6) : 1.47 + (Math.PI / 4 - 1.47) * ((p - 0.6) / 0.4));
  const FOL = [lin(11, 20.5, 60, p => folR(folTh(p)) * Math.cos(folTh(p))), lin(11, 20.5, 60, p => folR(folTh(p)) * Math.sin(folTh(p)))];
  const INV_S = p => 0.8 + 1.2 * p;   // the point on y = x² slides from x = 0.8 to x = 2

  CJ.addFilm('chain', {
    title: 'The chain rule, in motion',
    scenes: [
      {
        title: 'Gears turning gears', kind: 'title', dur: 9,
        kicker: 'Calculus I · Lesson 6 · Film', heading: 'Chain Rule & Implicit Differentiation', sub: 'Gears turning gears.',
        captions: [
          [0.4, R`Most functions are built in layers: one function fed into another.`],
          [4.4, R`This film shows how to differentiate them, and how to find slopes on curves that are not functions at all.`],
        ],
      },
      {
        title: 'Rates multiply', kind: '2d', dur: 27, view: [-6.4, 6.4, -3.6, 3.6], equal: true, grid: false,
        captions: [
          [0, R`Three gears. Gear B is a third the size of gear A, so it turns 3 times as fast.`],
          [5, R`Gear C is half the size of B, so it turns twice as fast as B. Watch them run.`],
          [10.5, R`While A makes half a turn, B makes one and a half turns, and C makes three full turns.`],
          [16, R`So C turns $2 \cdot 3 = 6$ times as fast as A. Rates along a chain multiply.`],
          [22, R`That is the entire chain rule. The rest is learning to spot the chain.`],
        ],
        items: [
          { type: 'circle', c: [-3.6, 0], r: 2.4, trace: [0.6, 2.4] },
          { type: 'circle', c: [-0.4, 0], r: 0.8, color: 'violet', trace: [1.2, 3] },
          { type: 'circle', c: [0.8, 0], r: 0.4, color: 'amber', trace: [1.8, 3.6] },
          { type: 'line', from: [-3.6, 0], to: GA, width: 2.4, at: 3 },
          { type: 'line', from: [-0.4, 0], to: GB, color: 'violet', width: 2.4, at: 3 },
          { type: 'line', from: [0.8, 0], to: GC, color: 'amber', width: 2.4, at: 3 },
          { type: 'dot', x: GA[0], y: GA[1], at: 3 },
          { type: 'dot', x: GB[0], y: GB[1], color: 'violet', at: 3 },
          { type: 'dot', x: GC[0], y: GC[1], color: 'amber', r: 4.5, at: 3 },
          { type: 'tex', tex: R`A`, xy: [-3.6, 2.85], size: 'md', at: 1 },
          { type: 'tex', tex: R`B`, xy: [-0.4, 1.2], size: 'md', color: 'violet', at: 1.5 },
          { type: 'tex', tex: R`C`, xy: [0.8, 0.8], size: 'md', color: 'amber', at: 2 },
          { type: 'tex', tex: R`\dfrac{dC}{dA} = \dfrac{dC}{dB}\cdot\dfrac{dB}{dA}`, pos: [0.79, 0.3], size: 'lg', at: 16 },
          { type: 'tex', tex: R`= 2 \cdot 3 = 6`, pos: [0.79, 0.52], size: 'lg', at: 18 },
        ],
      },
      {
        title: 'The chain rule', kind: 'board', dur: 29, heading: 'Chain rule',
        keys: [{ at: 0, label: 'The chain rule' }],
        lines: [
          [1, R`\dfrac{d}{dx}\,f\big(g(x)\big) = f'\big(g(x)\big)\cdot g'(x)`, 'outer at the inside, times inner'],
          [7, R`\dfrac{dy}{dx} = \dfrac{dy}{du}\cdot\dfrac{du}{dx}`, 'Leibniz form, u = g(x)'],
          [13, R`\dfrac{d}{dx}\,e^{g(x)} = e^{g(x)}\,g'(x) \qquad \dfrac{d}{dx}\,\ln g(x) = \dfrac{g'(x)}{g(x)}`, 'common patterns'],
          [18.5, R`\dfrac{d}{dx}\big[g(x)\big]^n = n\big[g(x)\big]^{n-1}\,g'(x)`, 'general power'],
        ],
        captions: [
          [0, R`In symbols: to differentiate $f(g(x))$, differentiate the outer function at the inside, then multiply by the inside's derivative.`],
          [7, R`Write $u = g(x)$. Leibniz notation makes it look like fractions canceling: $\dfrac{dy}{du}\cdot\dfrac{du}{dx}$.`],
          [13, R`A few patterns come up constantly: $e$ raised to a function, and the log of a function.`],
          [18.5, R`And a function raised to a power: power rule on the outside, times the derivative of the inside.`],
          [24, R`The habit: work from the outside in. Each layer contributes one factor.`],
        ],
      },
      {
        title: 'Speeding up the inside', kind: '2d', dur: 30, view: [-3.3, 3.3, -2.8, 2.4], piX: true,
        captions: [
          [0, R`A first chain: $\sin(bx)$. The inside function, $bx$, feeds the sine.`],
          [4.5, R`With $b = 1$ this is plain $\sin x$, and its slope at the origin is 1.`],
          [9, R`Now turn $b$ up to 3. The inside runs three times as fast, and the wave squeezes together.`],
          [15, R`The tangent at the origin steepens to slope 3. The inner rate multiplies the outer one.`],
          [19.5, R`Chain rule: outer derivative $\cos(3x)$, times inner derivative 3. So $\dfrac{d}{dx}\,\sin(3x) = 3\cos(3x)$.`],
          [25.5, R`At $x = 0$ that gives $3\cos 0 = 3$, exactly the slope on screen.`],
        ],
        items: [
          { type: 'fn', f: 'sin(x)', dash: [6, 6], color: 'muted', at: 9 },
          { type: 'fn', f: 'sin(b*x)', params: { b: { from: 1, to: 3, t: [9.5, 15] } }, trace: [0.6, 4] },
          { type: 'tangent', f: 'sin(b*x)', params: { b: { from: 1, to: 3, t: [9.5, 15] } }, x: 0, len: 0.8, color: 'amber', at: 4.5 },
          { type: 'tex', tex: R`\dfrac{d}{dx}\,\sin(3x) = 3\cos(3x)`, pos: [0.5, 0.12], size: 'lg', at: 19.5 },
        ],
        questions: [{
          at: 29.5, type: 'num', q: R`What is the slope of $y = \sin(5x)$ at $x = 0$?`, answer: '5',
          explain: R`Chain rule: $y' = 5\cos(5x)$, and $5\cos 0 = 5$.`,
        }],
      },
      {
        title: 'Peeling the layers', kind: 'board', dur: 30, heading: 'Worked examples',
        lines: [
          [1, R`y = \sin(x^3) \;\Rightarrow\; y' = \cos(x^3)\cdot 3x^2`, 'outer sin, inner x³'],
          [7.5, R`y = e^{\cos^2 x}`, 'three layers'],
          [11.5, R`y' = e^{\cos^2 x}\cdot 2\cos x\cdot(-\sin x)`, 'one factor per layer'],
          [18, R`y' = -\sin(2x)\,e^{\cos^2 x}`, 'since 2 sin x cos x = sin 2x'],
        ],
        captions: [
          [0, R`Two layers: $y = \sin(x^3)$. The outer function is sine; the inner one is $x^3$.`],
          [4, R`Differentiate the outside and leave $x^3$ alone: $\cos(x^3)$. Then multiply by $3x^2$.`],
          [7.5, R`Three layers: $y = e^{\cos^2 x}$. From the outside in: $e$ to a power, a square, and a cosine.`],
          [11.5, R`Peel them one at a time: $e^{\cos^2 x}$, then $2\cos x$, then $-\sin x$.`],
          [18, R`Tidy up with $2\sin x\cos x = \sin 2x$.`],
          [22, R`Count the layers, and you know how many factors to expect.`],
        ],
        questions: [{
          at: 29, type: 'num', q: R`Let $y = (x^2+1)^3$. Find $y'$ at $x = 1$.`, answer: '24',
          explain: R`Outer $(\square)^3$, inner $x^2 + 1$: $y' = 3(x^2+1)^2\cdot 2x$. At $x = 1$: $3 \cdot 4 \cdot 2 = 24$.`,
        }],
      },
      {
        title: 'Curves that are not functions', kind: '2d', dur: 29, view: [-8, 8, -7.5, 6.5], equal: true,
        captions: [
          [0, R`Some curves are not graphs of functions. The circle $x^2 + y^2 = 25$ is one.`],
          [5, R`Solved for $y$, it splits into two functions glued together: a top half and a bottom half.`],
          [10.5, R`Other curves cannot be solved for $y$ at all. Yet every smooth curve has tangent lines.`],
          [15, R`Slide a tangent around the top. Its slope changes smoothly: positive, then zero, then negative.`],
          [20, R`At $(3, 4)$ the slope is $-\dfrac{3}{4}$, perpendicular to the radius, which has slope $\dfrac{4}{3}$.`],
          [25, R`We want that slope without solving for $y$. The tool is implicit differentiation.`],
        ],
        items: [
          { type: 'circle', c: [0, 0], r: 5, trace: [0.6, 4] },
          { type: 'tex', tex: R`x^2 + y^2 = 25`, pos: [0.2, 0.3], size: 'lg', at: 1 },
          { type: 'fn', f: 'sqrt(25-x^2)', from: -4.999, to: 4.999, color: 'violet', width: 3.4, trace: [5.5, 7.5], at: [5, 10.5] },
          { type: 'fn', f: '-sqrt(25-x^2)', from: -4.999, to: 4.999, color: 'blue', width: 3.4, trace: [7.5, 9.5], at: [7, 10.5] },
          { type: 'tex', tex: R`y = \sqrt{25 - x^2}`, pos: [0.8, 0.24], size: 'md', color: 'violet', at: [5.5, 10.5] },
          { type: 'tex', tex: R`y = -\sqrt{25 - x^2}`, pos: [0.8, 0.7], size: 'md', color: 'blue', at: [7.5, 10.5] },
          { type: 'tangent', f: 'sqrt(25-x^2)', x: { k: [[15, -4], [19, 4], [20, 3]] }, len: 2.5, color: 'amber', at: 15 },
          { type: 'line', from: [0, 0], to: [3, 4], color: 'muted', dash: [5, 5], at: 20 },
          { type: 'tex', tex: R`\dfrac{dy}{dx} = -\dfrac{3}{4}`, pos: [0.8, 0.3], size: 'lg', color: 'amber', at: 20 },
        ],
      },
      {
        title: 'Differentiate both sides', kind: 'board', dur: 31, heading: 'Implicit differentiation',
        keys: [{ at: 6.5, label: 'Where dy/dx comes from' }],
        lines: [
          [1, R`\dfrac{d}{dx}\big[x^2 + y^2\big] = \dfrac{d}{dx}\big[25\big]`, 'y is a function of x'],
          [6.5, R`2x + 2y\,\dfrac{dy}{dx} = 0`, 'chain rule on y²'],
          [12.5, R`\dfrac{dy}{dx} = -\dfrac{x}{y}`, 'solve'],
          [16.5, R`\text{at } (3, 4): \quad \dfrac{dy}{dx} = -\dfrac{3}{4}`, 'matches the picture'],
        ],
        captions: [
          [0, R`Treat $y$ as an unknown function of $x$, and differentiate both sides of the equation.`],
          [6.5, R`The term $x^2$ gives $2x$. But $y^2$ is a function of a function, so the chain rule adds a factor: $2y\,\dfrac{dy}{dx}$.`],
          [12.5, R`Now solve for $\dfrac{dy}{dx}$. It depends on both $x$ and $y$, and that is fine.`],
          [16.5, R`At $(3, 4)$ the formula gives $-\dfrac{3}{4}$, the slope we saw.`],
          [21, R`The rule to remember: every time you differentiate a $y$, a factor of $\dfrac{dy}{dx}$ appears.`],
          [26, R`That gives slopes on the curve without ever solving for $y$.`],
        ],
        questions: [{
          at: 30, type: 'num', q: R`On the circle $x^2 + y^2 = 25$, find the tangent slope at the point $(4, 3)$.`, answer: '-4/3',
          explain: R`$\dfrac{dy}{dx} = -\dfrac{x}{y} = -\dfrac{4}{3}$.`,
        }],
      },
      {
        title: 'The folium of Descartes', kind: '2d', dur: 31, view: [-6, 6, -5.6, 5], equal: true,
        captions: [
          [0, R`A harder curve, the folium of Descartes: $x^3 + y^3 = 6xy$.`],
          [5.5, R`It has a loop, and two tails that run alongside the line $x + y = -2$.`],
          [11, R`There is no reasonable way to solve this for $y$. Yet a point moving around the loop has a direction at every moment.`],
          [16.5, R`In 1638 Descartes challenged Fermat to find its tangents, expecting him to fail. Fermat did it with ease.`],
          [21, R`Take the point $(3, 3)$. It is on the curve: $27 + 27 = 54 = 6 \cdot 3 \cdot 3$.`],
          [26, R`Its tangent slope turns out to be $-1$. Next comes the computation.`],
        ],
        items: [
          { type: 'polar', r: '3*sin(2t)/(sin(t)^3+cos(t)^3)', t: [-0.66, 2.3], trace: [0.6, 5] },
          { type: 'line', from: [-9, 7], to: [7, -9], color: 'muted', dash: [6, 6], at: 5.5 },
          { type: 'tex', tex: R`x^3 + y^3 = 6xy`, pos: [0.78, 0.12], size: 'lg', at: 1 },
          { type: 'tex', tex: R`x + y = -2`, xy: [-6.2, 3.1], size: 'sm', color: 'muted', at: 6 },
          { type: 'dot', x: FOL[0], y: FOL[1], color: 'amber', at: [11, 21] },
          { type: 'line', from: [1.6, 4.4], to: [4.4, 1.6], color: 'amber', width: 2.4, at: 21 },
          { type: 'dot', x: 3, y: 3, color: 'amber', label: '(3, 3)', at: 21 },
          { type: 'tex', tex: R`\dfrac{dy}{dx} = -1 \;\text{ at } (3, 3)`, pos: [0.24, 0.74], size: 'md', color: 'amber', at: 26 },
        ],
      },
      {
        title: 'Implicit, step by step', kind: 'board', dur: 33, heading: 'Slope on the folium',
        lines: [
          [1, R`3x^2 + 3y^2\,y' = 6y + 6x\,y'`, 'differentiate both sides'],
          [7.5, R`y'\,(3y^2 - 6x) = 6y - 3x^2`, "collect the y′ terms"],
          [13, R`y' = \dfrac{2y - x^2}{y^2 - 2x}`, 'divide, cancel the 3'],
          [18, R`\text{at } (3, 3): \quad y' = \dfrac{6 - 9}{9 - 6} = -1`, 'substitute'],
        ],
        captions: [
          [0, R`Differentiate both sides. The left gives $3x^2 + 3y^2\,y'$. On the right, $6xy$ is a product, so use the product rule.`],
          [7.5, R`Move every $y'$ term to one side, and factor $y'$ out.`],
          [13, R`Divide, and cancel the common factor of 3.`],
          [18, R`At $(3, 3)$ the slope is $-1$, matching the tangent we drew.`],
          [22.5, R`Two habits: attach $y'$ to every $y$ you differentiate, and use the product rule on terms like $xy$.`],
          [28, R`The same steps work on any equation in $x$ and $y$.`],
        ],
        questions: [{
          at: 32, type: 'mc', q: R`If $y$ is a function of $x$, what is $\dfrac{d}{dx}\,(xy)$?`,
          choices: [R`$y + x\,\dfrac{dy}{dx}$`, R`$\dfrac{dy}{dx}$`, R`$x\,\dfrac{dy}{dx}$`, R`$y$`], answer: 0,
          explain: R`It is a product of $x$ and $y$, so the product rule gives $1 \cdot y + x\,\dfrac{dy}{dx}$.`,
        }],
      },
      {
        title: 'Inverses swap rise and run', kind: '2d', dur: 33, view: [-0.6, 5.4, -0.8, 4.8], equal: true,
        keys: [{ at: 20, label: 'Reciprocal slopes of inverses' }],
        captions: [
          [0, R`Here is $f(x) = x^2$ for $x \ge 0$, and the mirror line $y = x$.`],
          [5, R`Reflect the curve across that line and you get the inverse function, $\sqrt{x}$, in violet.`],
          [10.5, R`Reflection swaps horizontal and vertical. So it swaps rise and run.`],
          [14, R`Slide the matching points. At $(2, 4)$ the slope is 4; at the mirror point $(4, 2)$ it is $\dfrac{1}{4}$.`],
          [20, R`Slopes of inverse functions are reciprocals at matching points.`],
          [23, R`The chain rule proves it: from $f(f^{-1}(x)) = x$ we get $f'(f^{-1}(x))\cdot(f^{-1})'(x) = 1$.`],
          [29, R`Divide, and that is the derivative of an inverse function.`],
        ],
        items: [
          { type: 'fn', f: 'x', from: -0.5, to: 4.8, dash: [6, 6], color: 'muted', at: 0.6 },
          { type: 'fn', f: 'x^2', from: 0, to: 2.15, trace: [0.6, 3.5], label: { text: 'f(x) = x²', x: 1.75 } },
          { type: 'fn', f: 'sqrt(x)', from: 0, to: 4.62, trace: [5, 8.5], color: 'violet', label: { text: 'f⁻¹(x) = √x', x: 3.9 }, at: 5 },
          { type: 'line', from: [lin(11, 17, 24, INV_S), lin(11, 17, 24, p => INV_S(p) ** 2)], to: [lin(11, 17, 24, p => INV_S(p) ** 2), lin(11, 17, 24, INV_S)], color: 'muted', dash: [3, 5], at: 11 },
          { type: 'tangent', f: 'x^2', x: lin(11, 17, 24, INV_S), len: 0.9, color: 'amber', at: 10.5 },
          { type: 'tangent', f: 'sqrt(x)', x: lin(11, 17, 24, p => INV_S(p) ** 2), len: 0.9, color: 'blue', at: 10.5 },
          { type: 'tex', tex: R`(f^{-1})'(x) = \dfrac{1}{f'\big(f^{-1}(x)\big)}`, pos: [0.25, 0.2], size: 'lg', at: 29 },
        ],
      },
      {
        title: 'Inverse trig', kind: 'board', dur: 35, heading: 'Derivative of arcsin',
        lines: [
          [1, R`y = \arcsin x \;\iff\; \sin y = x`, 'with −π/2 ≤ y ≤ π/2'],
          [6, R`\cos y\,\dfrac{dy}{dx} = 1 \;\Rightarrow\; \dfrac{dy}{dx} = \dfrac{1}{\cos y}`, 'differentiate implicitly'],
          [12, R`\cos y = \sqrt{1 - \sin^2 y} = \sqrt{1 - x^2}`, 'cos y ≥ 0 here'],
          [17.5, R`\dfrac{d}{dx}\,\arcsin x = \dfrac{1}{\sqrt{1 - x^2}} \qquad \dfrac{d}{dx}\,\arctan x = \dfrac{1}{1 + x^2}`, 'the results'],
          [24, R`\dfrac{d}{dx}\,\operatorname{arcsec} x = \dfrac{1}{|x|\sqrt{x^2 - 1}}`, 'and arcsec'],
        ],
        captions: [
          [0, R`Now inverse trig. Let $y = \arcsin x$. That means $\sin y = x$, with $y$ between $-\dfrac{\pi}{2}$ and $\dfrac{\pi}{2}$.`],
          [6, R`Differentiate implicitly: $\cos y\,\dfrac{dy}{dx} = 1$.`],
          [12, R`On that interval cosine is never negative, so $\cos y = \sqrt{1 - x^2}$.`],
          [17.5, R`So $\arcsin x$ differentiates to $\dfrac{1}{\sqrt{1-x^2}}$. The same method gives $\dfrac{1}{1+x^2}$ for $\arctan x$.`],
          [24, R`These functions have algebraic derivatives, which is why they return so often in integration.`],
          [30, R`With the chain rule, they handle any inside function too.`],
        ],
        questions: [{
          at: 34, type: 'num', q: R`Let $y = \arctan(x^2)$. Find $y'$ at $x = 1$.`, answer: '1',
          explain: R`$y' = \dfrac{1}{1 + (x^2)^2}\cdot 2x = \dfrac{2x}{1 + x^4}$. At $x = 1$: $\dfrac{2}{2} = 1$.`,
        }],
      },
      {
        title: 'Logarithmic differentiation', kind: '2d', dur: 31, view: [-0.4, 2.6, -0.9, 5],
        captions: [
          [0, R`One more trick. Here is $y = x^x$: the variable is in the base and in the exponent.`],
          [5, R`Neither the power rule nor the exponential rule applies. So take $\ln$ of both sides: $\ln y = x\ln x$.`],
          [11, R`Differentiate implicitly. The left gives $\dfrac{y'}{y}$; the right, by the product rule, gives $\ln x + 1$.`],
          [17, R`Multiply by $y$: $y' = x^x(\ln x + 1)$. That is logarithmic differentiation.`],
          [22, R`The slope is zero where $\ln x = -1$, at $x = \dfrac{1}{e} \approx 0.37$: the lowest point of the curve.`],
          [27, R`Use it for variable exponents, and for tangled products and quotients.`],
        ],
        items: [
          { type: 'fn', f: 'x^x', from: 0.02, to: 2.1, trace: [0.6, 4], label: { text: 'y = xˣ', x: 1.8 } },
          { type: 'tex', tex: R`\ln y = x \ln x`, pos: [0.3, 0.2], size: 'lg', at: [5, 10.6] },
          { type: 'tex', tex: R`\dfrac{y'}{y} = \ln x + 1`, pos: [0.3, 0.2], size: 'lg', at: [11, 16.6] },
          { type: 'tex', tex: R`y' = x^x\,(\ln x + 1)`, pos: [0.3, 0.2], size: 'lg', at: 17 },
          { type: 'tangent', f: 'x^x', x: { k: [[12, 1.8], [18, 0.2], [21.5, 0.3679]] }, len: 0.6, color: 'amber', at: 11.5 },
          { type: 'hline', y: 0.6922, color: 'amber', at: 22 },
        ],
      },
      {
        title: 'Recap', kind: 'board', dur: 20, heading: 'What to remember',
        lines: [
          [0.8, R`\dfrac{dy}{dx} = \dfrac{dy}{du}\cdot\dfrac{du}{dx}`, 'chain: rates multiply'],
          [4.5, R`\dfrac{d}{dx}\big[y^2\big] = 2y\,\dfrac{dy}{dx}`, 'implicit: y depends on x'],
          [8.5, R`(f^{-1})'(x) = \dfrac{1}{f'\big(f^{-1}(x)\big)}`, 'inverses: reciprocal slopes'],
          [12.5, R`\dfrac{d}{dx}\,\arctan x = \dfrac{1}{1 + x^2}`, 'inverse trig is algebraic'],
        ],
        captions: [
          [0, R`Chain rule: differentiate from the outside in, one factor per layer.`],
          [4.5, R`Implicit differentiation: differentiate both sides, and every $y$ brings a factor of $\dfrac{dy}{dx}$.`],
          [8.5, R`Inverse functions have reciprocal slopes at mirror points.`],
          [12.5, R`That gives the inverse trig derivatives, all of them algebraic.`],
          [16, R`Next: several quantities changing in time, all at once. Related rates.`],
        ],
      },
    ],
  });

  /* ===================================================================== */
  /* Film: Related Rates                                                   */
  /* ===================================================================== */
  const LX = p => 1.4 + 3.4 * p, LY = p => Math.sqrt(25 - LX(p) ** 2);     // ladder: x 1.4 → 4.8, y 4.8 → 1.4
  const LAD = (fn) => lin(8, 20, 48, fn);
  const BALL_R = p => Math.cbrt(1 + 26 * p);                                 // r³ grows linearly: steady inflow
  const BR = fn => lin(5, 24, 48, fn);
  const LEVEL = p => 2.5 * Math.cbrt(p);                                     // drawn depth (1 unit = 2 m), steady inflow
  const LV = fn => lin(5, 22, 48, fn);
  const SH = (from, to) => ({ from, to, t: [7, 19], ease: 'linear' });       // walker x 4 → 15, shadow tip 5x/3

  CJ.addFilm('related-rates', {
    title: 'Related rates, in motion',
    scenes: [
      {
        title: 'When one change drives another', kind: 'title', dur: 9,
        kicker: 'Calculus I · Lesson 7 · Film', heading: 'Related Rates', sub: 'When one change drives another.',
        captions: [
          [0.4, R`When quantities are tied together by geometry, their rates of change are tied together too.`],
          [4.6, R`This film shows how to find one rate from another.`],
        ],
      },
      {
        title: 'The sliding ladder', kind: '2d', dur: 32, view: [-1.2, 7.2, -1.2, 6], equal: true, grid: false,
        captions: [
          [0, R`A ladder 5 m long leans against a wall. Its base is 1.4 m out, so its top is 4.8 m up.`],
          [4.5, R`Pull the base away at a steady 1 m/s, shown here in slow motion. Does the top slide down at 1 m/s too?`],
          [8.5, R`Watch the arrows. The violet one, the speed of the base, never changes.`],
          [13, R`The amber one, the speed of the top, starts tiny and keeps growing. Near the floor the top falls far faster than the base moves.`],
          [20.5, R`When the base reaches 4.8 m out, the top is only 1.4 m up, and it is falling at about 3.4 m/s.`],
          [26, R`The two motions are linked by geometry, so their rates are linked too. That is a related rates problem.`],
        ],
        items: [
          { type: 'line', from: [0, 0], to: [0, 5.6], color: 'white', width: 2.4 },
          { type: 'line', from: [-0.6, 0], to: [7.6, 0], color: 'white', width: 2.4 },
          { type: 'line', from: [LAD(LX), 0], to: [0, LAD(LY)], width: 4, at: 0.6 },
          { type: 'dot', x: LAD(LX), y: 0, color: 'violet', at: 0.6 },
          { type: 'dot', x: 0, y: LAD(LY), color: 'amber', at: 0.6 },
          { type: 'arrow', from: [LAD(LX), 0], to: [LAD(p => LX(p) + 0.4), 0], color: 'violet', at: 5 },
          { type: 'arrow', from: [0, LAD(LY)], to: [0, LAD(p => LY(p) - 0.4 * LX(p) / LY(p))], color: 'amber', at: 5 },
          { type: 'tex', tex: 'x', xy: [LAD(p => LX(p) / 2), 0.35], size: 'md', color: 'violet', at: 1 },
          { type: 'tex', tex: 'y', xy: [-0.4, LAD(p => LY(p) / 2)], size: 'md', color: 'amber', at: 1 },
          { type: 'tex', tex: '5', xy: [LAD(p => LX(p) / 2 + 0.35), LAD(p => LY(p) / 2 + 0.35)], size: 'md', at: 1 },
          { type: 'tex', tex: R`\dfrac{dx}{dt} = 1`, pos: [0.8, 0.22], size: 'md', color: 'violet', at: 8.5 },
          { type: 'tex', tex: R`\dfrac{dy}{dt} = \;?`, pos: [0.8, 0.4], size: 'md', color: 'amber', at: 13 },
        ],
      },
      {
        title: 'Linking the rates', kind: 'board', dur: 30, heading: 'Differentiate with respect to time',
        keys: [{ at: 8.5, label: 'Differentiating in time' }],
        lines: [
          [1, R`x^2 + y^2 = 25`, 'true at every instant'],
          [5.5, R`2x\,\dfrac{dx}{dt} + 2y\,\dfrac{dy}{dt} = 0`, 'differentiate in t'],
          [12, R`\dfrac{dy}{dt} = -\dfrac{x}{y}\,\dfrac{dx}{dt}`, 'solve for the unknown rate'],
          [18, R`\dfrac{d}{dt}\big[f(x)\big] = f'(x)\,\dfrac{dx}{dt}`, 'the chain rule in time'],
        ],
        captions: [
          [0, R`Call the base distance $x$ and the height $y$. Pythagoras holds at every moment: $x^2 + y^2 = 25$.`],
          [5.5, R`Both $x$ and $y$ are functions of time $t$, so differentiate both sides with respect to $t$.`],
          [8.5, R`The chain rule turns $x^2$ into $2x\,\dfrac{dx}{dt}$, and $y^2$ into $2y\,\dfrac{dy}{dt}$.`],
          [12, R`Solve for $\dfrac{dy}{dt}$. The factor $\dfrac{x}{y}$ is the whole story: as $y \to 0$, it explodes.`],
          [18, R`Every related rates problem runs on this rule: differentiate in time, and each variable brings its own rate.`],
          [25, R`It is implicit differentiation, with $t$ in place of $x$.`],
        ],
      },
      {
        title: 'How fast does the top fall?', kind: '2d', dur: 31, view: [-0.3, 5.3, -5.4, 1.4],
        captions: [
          [0, R`Set $\dfrac{dx}{dt} = 1$. Then $\dfrac{dy}{dt} = -\dfrac{x}{y}$, plotted here against the base distance $x$.`],
          [6, R`Near the wall the top barely moves. As $x$ approaches 5, the rate plunges.`],
          [13.5, R`Take the moment when $x = 3$. Then $y = 4$, and $\dfrac{dy}{dt} = -\dfrac{3}{4}$.`],
          [20, R`The minus sign means $y$ is decreasing: the top is falling at $0.75$ m/s.`],
          [24.5, R`Same base speed, very different top speeds. The link between the rates changes as the shape changes.`],
        ],
        items: [
          { type: 'fn', f: '-x/sqrt(25-x^2)', from: 0, to: 4.85, trace: [0.6, 5], label: { text: 'dy/dt', x: 2 } },
          { type: 'tex', tex: R`\dfrac{dy}{dt} = -\dfrac{x}{y}\cdot 1`, pos: [0.3, 0.62], size: 'lg', at: 1 },
          { type: 'dot', f: '-x/sqrt(25-x^2)', x: { k: [[6, 0.5], [13, 4.8], [17, 3]] }, color: 'amber', coords: true, drop: true, at: 6 },
          { type: 'note', kicker: 'Signs carry meaning', html: R`A negative rate means the quantity is decreasing.`, pos: [0.32, 0.42], at: 20 },
        ],
        questions: [{
          at: 30.5, type: 'num', q: R`Same ladder ($L = 5$ m, $\dfrac{dx}{dt} = 1$ m/s). When the base is 4 m from the wall, how fast is the top sliding down? Give a positive number in m/s.`, answer: '4/3',
          explain: R`At $x = 4$, $y = 3$, so $\dfrac{dy}{dt} = -\dfrac{4}{3}$. The top slides down at $\dfrac{4}{3} \approx 1.33$ m/s.`,
        }],
      },
      {
        title: 'A strategy that always works', kind: 'board', dur: 30, heading: 'Five steps',
        lines: [
          [1, R`x,\; y,\; r,\; h,\; V`, '1 · draw and label'],
          [5.5, R`\text{given } \dfrac{dV}{dt}, \quad \text{find } \dfrac{dh}{dt}`, '2 · rates as derivatives'],
          [10.5, R`x^2 + y^2 = L^2 \qquad V = \dfrac{1}{3}\pi r^2 h`, '3 · an equation'],
          [15, R`\dfrac{d}{dt}\big[\;\text{both sides}\;\big]`, '4 · differentiate in t'],
          [19.5, R`\text{then plug in the instant}`, '5 · substitute last'],
        ],
        captions: [
          [0, R`A strategy that always works. First, draw a picture and name every changing quantity with a letter, not a number.`],
          [5.5, R`Second, write what you know and what you want, as derivatives with respect to $t$.`],
          [10.5, R`Third, find an equation connecting the variables: Pythagoras, an area or volume formula, similar triangles, or trig.`],
          [15, R`Fourth, differentiate both sides with respect to $t$.`],
          [19.5, R`Fifth, and only now, plug in the values at the instant you care about, and solve for the unknown rate.`],
          [26, R`The order of steps four and five matters. Here is why.`],
        ],
      },
      {
        title: 'Substitute last', kind: 'board', dur: 29, heading: 'Why order matters',
        keys: [{ at: 5.5, label: 'Why you substitute last' }],
        lines: [
          [1, R`x = 3: \quad 9 + y^2 = 25`, 'substituting too early'],
          [5.5, R`0 + 2y\,\dfrac{dy}{dt} = 0 \;\Rightarrow\; \dfrac{dy}{dt} = 0`, 'wrong: x was frozen'],
          [11.5, R`2x\,\dfrac{dx}{dt} + 2y\,\dfrac{dy}{dt} = 0`, 'differentiate first'],
          [15.5, R`2(3)(1) + 2(4)\,\dfrac{dy}{dt} = 0 \;\Rightarrow\; \dfrac{dy}{dt} = -\dfrac{3}{4}`, 'then substitute'],
        ],
        captions: [
          [0, R`Suppose you plug in $x = 3$ before differentiating. The equation becomes $9 + y^2 = 25$.`],
          [5.5, R`Now 9 is a constant, so its derivative is 0, as if the base were not moving. You would conclude the top stands still.`],
          [11.5, R`Instead, differentiate the always-true equation first.`],
          [15.5, R`Then substitute $x = 3$, $y = 4$, and $\dfrac{dx}{dt} = 1$. The correct rate is $-\dfrac{3}{4}$.`],
          [21.5, R`Snapshot values are true for one instant only. Rates need the equation that holds for all time.`],
        ],
        questions: [{
          at: 28.5, type: 'mc', q: R`Why must you differentiate before substituting a snapshot value such as $x = 3$?`,
          choices: [R`Substituting first freezes $x$, so its rate $\dfrac{dx}{dt}$ is lost`, R`It makes the arithmetic harder`, R`The equation is only true when $x = 3$`, R`It does not matter: either order gives the same answer`], answer: 0,
          explain: R`$x = 3$ holds for one instant. Plug it in early and $x$ becomes a constant whose derivative is 0, wiping out $\dfrac{dx}{dt}$.`,
        }],
      },
      {
        title: 'The balloon', kind: '2d', dur: 27, view: [-5, 5, -4.2, 4.6], equal: true, grid: false,
        captions: [
          [0, R`A spherical balloon is inflated at a steady $100\ \text{cm}^3/\text{s}$. How fast does its radius grow?`],
          [5, R`Watch the radius. The air flows in steadily, yet the radius grows more and more slowly.`],
          [11, R`Each new bit of air is spread over the whole surface, which has area $4\pi r^2$.`],
          [16.5, R`A bigger balloon has a bigger surface, so the same air makes a thinner new layer.`],
          [21.5, R`So $\dfrac{dr}{dt}$ shrinks as $r$ grows. Let us make that exact.`],
        ],
        items: [
          { type: 'circle', c: [-3, 0.5], r: BR(BALL_R), trace: [0.6, 2.5] },
          { type: 'circle', c: [-3, 0.5], r: BR(p => BALL_R(p) - 0.12), color: 'muted', dash: [3, 4], at: 11 },
          { type: 'arrow', from: [-3, 0.5], to: [BR(p => -3 + BALL_R(p)), 0.5], color: 'amber', at: 2.5 },
          { type: 'tex', tex: 'r', xy: [BR(p => -3 + BALL_R(p) / 2), 0.85], size: 'md', color: 'amber', at: 2.5 },
          { type: 'tex', tex: R`V = \dfrac{4}{3}\pi r^3`, pos: [0.76, 0.28], size: 'lg', at: 11 },
          { type: 'tex', tex: R`\text{surface} = 4\pi r^2`, pos: [0.76, 0.5], size: 'md', color: 'amber', at: 16.5 },
        ],
      },
      {
        title: 'Balloon, worked', kind: 'board', dur: 29, heading: 'Worked example',
        lines: [
          [1, R`V = \dfrac{4}{3}\pi r^3`, 'relationship'],
          [4.5, R`\dfrac{dV}{dt} = 4\pi r^2\,\dfrac{dr}{dt}`, 'differentiate in t'],
          [10, R`100 = 4\pi(5)^2\,\dfrac{dr}{dt} = 100\pi\,\dfrac{dr}{dt}`, 'substitute r = 5'],
          [15.5, R`\dfrac{dr}{dt} = \dfrac{1}{\pi} \approx 0.318\ \text{cm/s}`, 'solve'],
        ],
        captions: [
          [0, R`Given $\dfrac{dV}{dt} = 100$, we want $\dfrac{dr}{dt}$ at the moment $r = 5$ cm. The link is the volume formula.`],
          [4.5, R`Differentiate with respect to $t$; the chain rule brings in $\dfrac{dr}{dt}$. Notice that $4\pi r^2$ is the surface area.`],
          [10, R`Only now substitute $r = 5$ and $\dfrac{dV}{dt} = 100$.`],
          [15.5, R`Solve: at that instant the radius grows at $\dfrac{1}{\pi}$, about $0.32$ cm per second.`],
          [21, R`At $r = 10$ it would be four times slower. The rate depends on the moment.`],
        ],
        questions: [{
          at: 28.5, type: 'num', q: R`The radius of a circular ripple grows at $3$ cm/s. How fast is its area growing, in $\text{cm}^2/\text{s}$, when $r = 5$ cm?`, answer: '30*pi',
          explain: R`$A = \pi r^2$, so $\dfrac{dA}{dt} = 2\pi r\,\dfrac{dr}{dt} = 2\pi(5)(3) = 30\pi \approx 94.2$.`,
        }],
      },
      {
        title: 'A walking shadow', kind: '2d', dur: 30, view: [-2, 30, -5, 17], equal: true, grid: false,
        captions: [
          [0, R`A 6 ft person walks away from a 15 ft streetlight at 5 ft/s. How fast does the tip of the shadow move?`],
          [6, R`Let $x$ be the distance from the pole, and $s$ the length of the shadow. Watch both as the person walks, in slow motion.`],
          [12, R`The light ray over the head makes two similar triangles: a big one with the pole, and a small one with the person.`],
          [18.5, R`Matching sides give $\dfrac{15}{x+s} = \dfrac{6}{s}$.`],
          [23, R`Notice the shadow grows in step with $x$: it is always two thirds as long as $x$.`],
        ],
        items: [
          { type: 'line', from: [-2, 0], to: [32, 0], color: 'white', width: 2 },
          { type: 'line', from: [0, 0], to: [0, 15], color: 'white', width: 3 },
          { type: 'dot', x: 0, y: 15, color: 'amber', r: 7 },
          { type: 'line', from: [0, 15], to: [SH(20 / 3, 25), 0], color: 'amber', dash: [5, 5], at: 0.6 },
          { type: 'line', from: [SH(4, 15), 0], to: [SH(4, 15), 6], width: 4, at: 0.6 },
          { type: 'line', from: [SH(4, 15), 0], to: [SH(20 / 3, 25), 0], color: 'violet', width: 5, at: 0.6 },
          { type: 'dot', x: SH(20 / 3, 25), y: 0, color: 'violet', at: 0.6 },
          { type: 'tex', tex: '15', xy: [-1.2, 7.5], size: 'md', at: 1 },
          { type: 'tex', tex: '6', xy: [SH(3.1, 14.1), 3], size: 'md', at: 1 },
          { type: 'tex', tex: 'x', xy: [SH(2, 7.5), -1], size: 'md', at: 6 },
          { type: 'tex', tex: 's', xy: [SH(16 / 3, 20), -1], size: 'md', color: 'violet', at: 6 },
          { type: 'poly', points: [[0, 0], [0, 15], [SH(20 / 3, 25), 0]], color: 'amber', opacity: 0.08, at: [12, 30] },
          { type: 'poly', points: [[SH(4, 15), 0], [SH(4, 15), 6], [SH(20 / 3, 25), 0]], color: 'violet', opacity: 0.3, at: [12, 30] },
          { type: 'tex', tex: R`\dfrac{15}{x+s} = \dfrac{6}{s}`, pos: [0.72, 0.2], size: 'lg', at: 18.5 },
        ],
      },
      {
        title: 'Shadow, worked', kind: 'board', dur: 30, heading: 'Eliminate, then differentiate',
        lines: [
          [1, R`\dfrac{15}{x+s} = \dfrac{6}{s} \;\Rightarrow\; 15s = 6x + 6s \;\Rightarrow\; s = \dfrac{2}{3}\,x`, 'similar triangles'],
          [7, R`\text{tip} = x + s = \dfrac{5}{3}\,x`, 'position of the tip'],
          [12, R`\dfrac{d}{dt}(x + s) = \dfrac{5}{3}\,\dfrac{dx}{dt} = \dfrac{5}{3}\cdot 5 = \dfrac{25}{3}`, 'differentiate, then substitute'],
        ],
        captions: [
          [0, R`Cross-multiply and solve: the shadow is always $s = \dfrac{2}{3}x$. One variable is gone.`],
          [7, R`The tip sits at $x + s = \dfrac{5}{3}x$.`],
          [12, R`Differentiate with respect to $t$: the tip moves at $\dfrac{5}{3}\cdot 5 = \dfrac{25}{3} \approx 8.33$ ft/s.`],
          [18, R`That does not depend on where the person is. The tip always outruns the walker.`],
          [23, R`Using geometry to eliminate an extra variable, before differentiating, is the key move.`],
        ],
        questions: [{
          at: 29.5, type: 'num', q: R`Same streetlight and person, but now walking at $3$ ft/s. How fast does the tip of the shadow move, in ft/s?`, answer: '5',
          explain: R`The tip is at $\dfrac{5}{3}x$, so it moves at $\dfrac{5}{3}\cdot 3 = 5$ ft/s.`,
        }],
      },
      {
        title: 'Filling a cone', kind: '3d', dur: 32, range: 3, axes: false, floor: false,
        keys: [{ at: 16.5, label: 'Eliminating with similar triangles' }],
        camera: { yaw: -0.7, pitch: { from: 0.12, to: 0.42, t: [0, 32] }, zoom: 1, spin: 0.1 },
        captions: [
          [0, R`Last example. Water pours into a cone-shaped tank, vertex down, at $2\ \text{m}^3/\text{min}$.`],
          [5, R`The tank is 10 m tall with a top radius of 4 m. Watch the water rise: quickly at first, then slower as the cone widens.`],
          [11, R`The water is itself a cone, with depth $h$ and surface radius $r$. Its volume is $V = \dfrac{1}{3}\pi r^2 h$.`],
          [16.5, R`But we know nothing about $\dfrac{dr}{dt}$. Similar triangles fix the shape: $\dfrac{r}{h} = \dfrac{4}{10}$, so $r = \dfrac{2}{5}h$.`],
          [23, R`Substitute that before differentiating, and the volume depends on $h$ alone.`],
          [28, R`How fast is the level rising when the water is 5 m deep?`],
        ],
        items: [
          { type: 'psurface', x: '0.4*v*cos(u)', y: '0.4*v*sin(u)', z: 'v-2', u: [0, 6.2832], v: [0, 5], color: 'blue', opacity: 0.12 },
          { type: 'psurface', x: '0.4*v*cos(u)', y: '0.4*v*sin(u)', z: 'v-2', u: [0, 6.2832], v: [0, LV(LEVEL)], opacity: 0.6, at: 4.5 },
          { type: 'seg3d', from: [0, 0, -2], to: [0, 0, LV(p => LEVEL(p) - 2)], color: 'amber', width: 3, label: 'h', at: 11 },
          { type: 'seg3d', from: [0, 0, LV(p => LEVEL(p) - 2)], to: [LV(p => 0.4 * LEVEL(p)), 0, LV(p => LEVEL(p) - 2)], color: 'violet', width: 3, label: 'r', at: 11 },
          { type: 'tex', tex: R`V = \dfrac{1}{3}\pi r^2 h`, pos: [0.8, 0.2], size: 'md', at: 11 },
          { type: 'tex', tex: R`\dfrac{r}{h} = \dfrac{4}{10} \;\Rightarrow\; r = \dfrac{2}{5}\,h`, pos: [0.8, 0.38], size: 'md', color: 'violet', at: 16.5 },
          { type: 'tex', tex: R`V = \dfrac{4\pi}{75}\,h^3`, pos: [0.8, 0.56], size: 'lg', at: 23 },
        ],
      },
      {
        title: 'Cone, worked', kind: 'board', dur: 33, heading: 'Worked example',
        lines: [
          [1, R`V = \dfrac{1}{3}\pi\left(\dfrac{2}{5}h\right)^2 h = \dfrac{4\pi}{75}\,h^3`, 'r eliminated'],
          [7, R`\dfrac{dV}{dt} = \dfrac{4\pi}{25}\,h^2\,\dfrac{dh}{dt}`, 'differentiate in t'],
          [12.5, R`2 = \dfrac{4\pi}{25}\,(5)^2\,\dfrac{dh}{dt} = 4\pi\,\dfrac{dh}{dt}`, 'substitute h = 5'],
          [18, R`\dfrac{dh}{dt} = \dfrac{1}{2\pi} \approx 0.159\ \text{m/min}`, 'solve'],
        ],
        captions: [
          [0, R`With $r = \dfrac{2}{5}h$, the volume becomes $\dfrac{4\pi}{75}h^3$. Only $h$ is left.`],
          [7, R`Differentiate with respect to $t$: the chain rule turns $h^3$ into $3h^2\,\dfrac{dh}{dt}$.`],
          [12.5, R`Substitute the snapshot: $h = 5$ and $\dfrac{dV}{dt} = 2$.`],
          [18, R`At that instant the level rises at $\dfrac{1}{2\pi}$, about $0.16$ m per minute.`],
          [24, R`The deeper the water, the wider the surface, and the slower it rises, just as the animation showed.`],
          [29, R`The answer is a snapshot: at a different depth, the level rises at a different rate.`],
        ],
        questions: [{
          at: 32.5, type: 'num', q: R`Same tank and inflow. How fast is the level rising, in m/min, when the water is $2.5$ m deep?`, answer: '2/pi',
          explain: R`$2 = \dfrac{4\pi}{25}(2.5)^2\,\dfrac{dh}{dt} = \pi\,\dfrac{dh}{dt}$, so $\dfrac{dh}{dt} = \dfrac{2}{\pi} \approx 0.64$ m/min.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 20, heading: 'What to remember',
        lines: [
          [0.8, R`\dfrac{d}{dt}\big[f(x)\big] = f'(x)\,\dfrac{dx}{dt}`, 'each variable brings its rate'],
          [4.5, R`x^2 + y^2 = L^2 \;\Rightarrow\; x\,\dfrac{dx}{dt} + y\,\dfrac{dy}{dt} = 0`, 'the ladder'],
          [8.5, R`r = \dfrac{2}{5}\,h`, 'geometry removes extra variables'],
          [12, R`\dfrac{dy}{dt} < 0 \;\Rightarrow\; y \text{ is decreasing}`, 'signs carry meaning'],
        ],
        captions: [
          [0, R`An equation ties the quantities together, so differentiating it in $t$ ties their rates together.`],
          [4.5, R`Draw, label, find the equation, differentiate, and only then substitute.`],
          [8.5, R`Use geometry, often similar triangles, to remove a variable whose rate you do not know.`],
          [12, R`And read the signs: a negative rate means that quantity is shrinking.`],
          [15.5, R`Newton pictured every quantity as flowing in time. This is calculus in his original spirit.`],
        ],
      },
    ],
  });
})();
