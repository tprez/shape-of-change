/* Practice layer — Calc I, part A: functions, limits, continuity, derivative, rules, chain.
   Extra worked examples (variations the lessons skip) + switchable Practice / Challenge sets. */

/* ===================================================================== */
import { CJ, R } from '../core.js';

CJ.addPractice('functions', {
  examples: [
    {
      variation: 'Domain',
      title: 'Finding a domain with a root and a fraction',
      problem: R`Find the domain of $f(x)=\dfrac{\sqrt{x-2}}{x-5}$.`,
      steps: [
        R`Two restrictions to check: the square root needs a non-negative input, and the denominator can't be zero.`,
        R`Square root: $$x-2\ge 0 \;\Rightarrow\; x\ge 2$$`,
        R`Denominator: $$x-5\ne 0 \;\Rightarrow\; x\ne 5$$`,
        R`Combine both conditions: every $x\ge2$ except $5$.`,
      ],
      answer: R`$[2,5)\cup(5,\infty)$`,
    },
    {
      variation: 'Composition',
      title: 'Composing both ways (order matters)',
      problem: R`Let $f(x)=\sqrt{x}$ and $g(x)=x^2-4$. Find $f(g(x))$ and $g(f(x))$, with their domains.`,
      steps: [
        R`$f(g(x))$ feeds $g$'s output into $f$: $$f(g(x))=\sqrt{x^2-4}$$ This needs $x^2-4\ge0$, i.e. $|x|\ge 2$.`,
        R`$g(f(x))$ feeds $f$'s output into $g$: $$g(f(x))=(\sqrt{x})^2-4=x-4$$`,
        R`The simplified formula $x-4$ looks defined everywhere, but the inner $\sqrt{x}$ still requires $x\ge0$. A composition inherits the inner function's domain.`,
        R`So $f\circ g\ne g\circ f$: composition is not commutative.`,
      ],
      answer: R`$f(g(x))=\sqrt{x^2-4}$ on $(-\infty,-2]\cup[2,\infty)$; $\;g(f(x))=x-4$ on $[0,\infty)$`,
    },
    {
      variation: 'Even / odd',
      title: 'Testing for symmetry',
      problem: R`Classify each as even, odd, or neither: $f(x)=x^3-x$, $\;g(x)=x^2\cos x$, $\;h(x)=x^2+x$.`,
      steps: [
        R`Replace $x$ with $-x$ and compare. Even means $f(-x)=f(x)$ (mirror in the $y$-axis); odd means $f(-x)=-f(x)$ (180° rotation about the origin).`,
        R`$$f(-x)=(-x)^3-(-x)=-x^3+x=-(x^3-x)=-f(x)\;\Rightarrow\;\text{odd}$$`,
        R`$$g(-x)=(-x)^2\cos(-x)=x^2\cos x=g(x)\;\Rightarrow\;\text{even}$$ (cosine is even).`,
        R`$$h(-x)=x^2-x$$ which is neither $h(x)$ nor $-h(x)$, so $h$ is neither.`,
      ],
      answer: R`$f$ odd, $g$ even, $h$ neither`,
    },
    {
      variation: 'Reflect + stretch',
      title: 'Reading a chain of transformations',
      problem: R`Describe how $y=-2(x+1)^2+3$ is obtained from $y=x^2$, and give its vertex.`,
      steps: [
        R`Match to $y=a\,f(x-h)+k$ with $f(x)=x^2$: here $a=-2$, $h=-1$, $k=3$.`,
        R`$x+1=x-(-1)$: shift <b>left</b> 1.`,
        R`$a=-2$: stretch vertically by a factor of 2 and <b>reflect</b> across the $x$-axis (the parabola now opens down).`,
        R`$k=3$: shift up 3. The vertex $(0,0)$ moves to $(-1,3)$, now a maximum point.`,
      ],
      answer: R`Left 1, stretch ×2, reflect, up 3; vertex $(-1,3)$`,
    },
    {
      variation: 'Piecewise',
      title: 'Evaluating a piecewise function',
      problem: R`Let $f(x)=\begin{cases}x^2 & x<0\\ 2x+1 & 0\le x<3\\ 5 & x\ge 3\end{cases}$. Find $f(-2)$, $f(0)$, and $f(3)$.`,
      steps: [
        R`For each input, first decide <i>which piece</i> applies by checking the conditions, then evaluate only that piece.`,
        R`$-2<0$: first piece, $$f(-2)=(-2)^2=4$$`,
        R`$0$ satisfies $0\le x<3$: second piece, $$f(0)=2(0)+1=1$$`,
        R`$3$ satisfies $x\ge3$: third piece, $f(3)=5$. Watch the endpoints: $\le$ vs $<$ decides which piece owns them.`,
      ],
      answer: R`$f(-2)=4,\ f(0)=1,\ f(3)=5$`,
    },
    {
      variation: 'Exp & log',
      title: 'Solving an exponential equation with ln',
      problem: R`Solve $3e^{2x}-5=7$.`,
      steps: [
        R`Isolate the exponential first: $$3e^{2x}=12\;\Rightarrow\;e^{2x}=4$$`,
        R`Apply $\ln$, the inverse of $e^x$, to both sides: $$2x=\ln 4$$`,
        R`Use $\ln(a^r)=r\ln a$: $\ln 4=2\ln 2$, so $$x=\frac{\ln 4}{2}=\ln 2\approx0.693$$`,
      ],
      answer: R`$x=\ln 2$`,
    },
    {
      variation: 'Decompose',
      title: 'Writing a function as a composition',
      problem: R`Write $h(x)=\sqrt{\sin x+1}$ as $f(g(x))$, and $k(x)=e^{-x^2}$ as $f(g(x))$.`,
      steps: [
        R`Ask: "what is computed <i>first</i>?" That's the inner function $g$. What's done to the result is the outer function $f$.`,
        R`For $h$: first compute $\sin x+1$, then take a square root. $$g(x)=\sin x+1,\quad f(u)=\sqrt u$$`,
        R`For $k$: first compute $-x^2$, then exponentiate. $$g(x)=-x^2,\quad f(u)=e^u$$`,
        R`This skill is exactly what the chain rule will need: you must see the layers before you can differentiate them.`,
      ],
      answer: R`$h=f\circ g$ with $f(u)=\sqrt u,\ g=\sin x+1$; $\;k=f\circ g$ with $f(u)=e^u,\ g=-x^2$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Let $f(x)=\begin{cases}3-x & x<1\\ x^2+1 & x\ge 1\end{cases}$. Compute $f(-2)+f(2)$.`,
          type: 'num', answer: '10',
          steps: [
            { title: 'Pick the piece for x = −2', html: R`$-2<1$, so use $3-x$: $$f(-2)=3-(-2)=5$$` },
            { title: 'Pick the piece for x = 2', html: R`$2\ge1$, so use $x^2+1$: $$f(2)=4+1=5$$` },
            { title: 'Add', html: R`$$f(-2)+f(2)=5+5=10$$` },
          ],
          explain: R`With piecewise functions, the condition decides the formula. Check it before you plug in.`,
        },
        {
          q: R`Let $f(x)=x^2-1$ and $g(x)=\sqrt{x+1}$. Compute $g(f(2))$.`,
          type: 'num', answer: '2',
          steps: [
            { title: 'Inside first', html: R`$g(f(2))$ means: apply $f$ to $2$, then apply $g$ to the result.` },
            { title: 'Compute f(2)', html: R`$$f(2)=2^2-1=3$$` },
            { title: 'Apply g', html: R`$$g(3)=\sqrt{3+1}=2$$` },
          ],
          explain: R`Compositions work from the inside out.`,
        },
        {
          q: R`Which function is <b>odd</b>?`,
          type: 'mc',
          choices: [R`$x^2+1$`, R`$x^3\sin x$`, R`$x^5-2x$`, R`$e^x$`],
          answer: 2,
          steps: [
            { title: 'The test', html: R`Odd means $f(-x)=-f(x)$. Substitute $-x$ into each.` },
            { title: 'Check the products', html: R`$x^3\sin x$: odd × odd = even, so $(-x)^3\sin(-x)=x^3\sin x$. Even, not odd.` },
            { title: 'Check the polynomial', html: R`$(-x)^5-2(-x)=-x^5+2x=-(x^5-2x)$. Odd!` },
            { title: 'Rule out the rest', html: R`$x^2+1$ is even; $e^{-x}$ is neither $e^x$ nor $-e^x$, so $e^x$ is neither.` },
          ],
          explain: R`A polynomial with only odd powers is odd; only even powers (including constants) is even.`,
        },
        {
          q: R`The domain of $f(x)=\sqrt{6-2x}$ is $(-\infty,c]$. Find $c$.`,
          type: 'num', answer: '3',
          steps: [
            { title: 'Restriction', html: R`A square root needs a non-negative input: $6-2x\ge0$.` },
            { title: 'Solve', html: R`$$6\ge 2x\;\Rightarrow\;x\le 3$$` },
            { title: 'Answer', html: R`The domain is $(-\infty,3]$, so $c=3$.` },
          ],
          explain: R`Domain restrictions come from even roots (input ≥ 0), denominators (≠ 0), and logs (input > 0).`,
        },
        {
          q: R`Find the inverse of $f(x)=e^{x-1}+2$. Enter $f^{-1}(x)$ in terms of $x$, e.g. <code>ln(x+3) - 1</code>.`,
          type: 'expr', answer: '1 + ln(x-2)', vars: ['x'], domain: [2.5, 8],
          steps: [
            { title: 'Swap roles', html: R`Write $y=e^{x-1}+2$ and solve for $x$.` },
            { title: 'Isolate the exponential', html: R`$$y-2=e^{x-1}$$` },
            { title: 'Undo with ln', html: R`$$\ln(y-2)=x-1\;\Rightarrow\;x=1+\ln(y-2)$$` },
            { title: 'Rename the variable', html: R`$$f^{-1}(x)=1+\ln(x-2),\quad x>2$$ The range of $f$ ($y>2$) became the domain of $f^{-1}$.` },
          ],
          explain: R`$\ln$ undoes $e^{(\cdot)}$, so solve for the exponential and then take the log.`,
        },
        {
          q: R`Solve $\ln x+\ln(x-2)=\ln 8$.`,
          type: 'num', answer: '4',
          steps: [
            { title: 'Combine the logs', html: R`$\ln a+\ln b=\ln(ab)$: $$\ln\big(x(x-2)\big)=\ln 8$$` },
            { title: 'Drop the logs', html: R`$\ln$ is one-to-one, so $$x^2-2x=8\;\Rightarrow\;x^2-2x-8=0$$` },
            { title: 'Factor', html: R`$$(x-4)(x+2)=0\;\Rightarrow\;x=4\text{ or }x=-2$$` },
            { title: 'Check the domain', html: R`$\ln x$ needs $x>0$, so $x=-2$ is extraneous. Only $x=4$ works.` },
          ],
          explain: R`Combining logs can create extraneous solutions. Always check them in the original equation.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`Let $f(x)=2x+3$. Find $x$ so that $f(f(x))=25$.`,
          type: 'num', answer: '4',
          steps: [
            { title: 'Build the composition', html: R`$$f(f(x))=2(2x+3)+3=4x+9$$` },
            { title: 'Set up the equation', html: R`$$4x+9=25$$` },
            { title: 'Solve', html: R`$$4x=16\;\Rightarrow\;x=4$$ Check: $f(4)=11$, $f(11)=25$. ✓` },
          ],
          explain: R`Simplify the composition into a single formula, then solve.`,
        },
        {
          q: R`A bacteria culture grows as $P(t)=500e^{kt}$ ($t$ in hours) and doubles every 3 hours. After how many hours will it reach $4000$?`,
          type: 'num', answer: '9',
          steps: [
            { title: 'Use the doubling time', html: R`$P(3)=1000$: $$500e^{3k}=1000\;\Rightarrow\;e^{3k}=2\;\Rightarrow\;k=\frac{\ln 2}{3}$$` },
            { title: 'Set up the target', html: R`$$500e^{kt}=4000\;\Rightarrow\;e^{kt}=8$$` },
            { title: 'Solve with ln', html: R`$$kt=\ln 8=3\ln2\;\Rightarrow\;t=\frac{3\ln 2}{(\ln 2)/3}=9$$` },
            { title: 'Sanity check', html: R`$4000/500=8=2^3$: three doublings of 3 hours each. 9 hours. ✓` },
          ],
          explain: R`Exponential models: use one data point to find $k$, then solve with $\ln$.`,
        },
        {
          q: R`On paper, sketch $y=2|x-1|-3$ by transforming $y=|x|$. Mark the vertex and all intercepts.`,
          type: 'self',
          reveal: R`A "V" with vertex $(1,-3)$, slopes $\pm2$. $x$-intercepts at $x=-\tfrac12$ and $x=\tfrac52$; $y$-intercept $(0,-1)$.`,
          plot: { fns: ['2abs(x-1)-3'], view: [-3, 5, -4, 5], points: [[1, -3, 'vertex'], [-0.5, 0, ''], [2.5, 0, ''], [0, -1, '']] },
          steps: [
            { title: 'Shift', html: R`$|x-1|$: move the V right 1, vertex at $(1,0)$.` },
            { title: 'Stretch', html: R`$2|x-1|$: slopes become $\pm2$ (narrower V).` },
            { title: 'Shift down', html: R`$-3$: vertex drops to $(1,-3)$.` },
            { title: 'Intercepts', html: R`$y$-intercept: $2|0-1|-3=-1$. $x$-intercepts: $|x-1|=\tfrac32$, so $x=1\pm\tfrac32$, i.e. $-\tfrac12$ and $\tfrac52$.` },
          ],
          explain: R`Apply transformations in order (inside first, then outside) and track a key point like the vertex.`,
        },
        {
          q: R`Let $f(x)=\dfrac{x}{x+1}$. Find and simplify $f(f(x))$. Enter it in terms of $x$.`,
          type: 'expr', answer: 'x/(2x+1)', vars: ['x'], domain: [0.5, 3],
          steps: [
            { title: 'Substitute', html: R`$$f(f(x))=\frac{\frac{x}{x+1}}{\frac{x}{x+1}+1}$$` },
            { title: 'Combine the denominator', html: R`$$\frac{x}{x+1}+1=\frac{x+(x+1)}{x+1}=\frac{2x+1}{x+1}$$` },
            { title: 'Divide fractions', html: R`$$f(f(x))=\frac{x}{x+1}\cdot\frac{x+1}{2x+1}=\frac{x}{2x+1}$$` },
          ],
          explain: R`To simplify a complex fraction, combine the inner fractions over a common denominator and then flip-and-multiply.`,
        },
      ],
    },
  ],
});

/* ===================================================================== */
CJ.addPractice('limits', {
  examples: [
    {
      variation: 'Factor',
      title: 'Factoring away a 0/0',
      problem: R`Find $\displaystyle\lim_{x\to -3}\frac{x^2+x-6}{x^2-9}$.`,
      steps: [
        R`Plug in $x=-3$: $\dfrac{9-3-6}{9-9}=\dfrac00$. Indeterminate, so there's a common factor hiding.`,
        R`Factor both: $$\frac{(x+3)(x-2)}{(x+3)(x-3)}=\frac{x-2}{x-3}\quad(x\ne-3)$$`,
        R`Now substitute: $$\lim_{x\to-3}\frac{x-2}{x-3}=\frac{-5}{-6}=\frac56$$`,
      ],
      answer: R`$\dfrac56$`,
    },
    {
      variation: 'Complex fraction',
      title: 'A fraction inside a fraction',
      problem: R`Find $\displaystyle\lim_{x\to 0}\frac{\frac{1}{x+2}-\frac12}{x}$.`,
      steps: [
        R`Substituting gives $\dfrac{0}{0}$. Combine the top over a common denominator: $$\frac1{x+2}-\frac12=\frac{2-(x+2)}{2(x+2)}=\frac{-x}{2(x+2)}$$`,
        R`Divide by $x$: $$\frac{-x}{2(x+2)}\cdot\frac1x=\frac{-1}{2(x+2)}\quad(x\ne0)$$`,
        R`$$\lim_{x\to0}\frac{-1}{2(x+2)}=-\frac14$$`,
      ],
      answer: R`$-\dfrac14$`,
    },
    {
      variation: 'One-sided',
      title: 'When left and right disagree',
      problem: R`Find $\displaystyle\lim_{x\to 2}\frac{|x-2|}{x-2}$ (or show it doesn't exist).`,
      steps: [
        R`Absolute values split into cases. For $x>2$: $|x-2|=x-2$, so the fraction is $1$.`,
        R`For $x<2$: $|x-2|=-(x-2)$, so the fraction is $-1$.`,
        R`$$\lim_{x\to2^+}=1,\qquad\lim_{x\to2^-}=-1$$`,
        R`The one-sided limits differ, so the two-sided limit does not exist. The graph has a jump.`,
      ],
      answer: R`Does not exist (left $-1$, right $1$)`,
    },
    {
      variation: 'Infinite limits',
      title: 'Vertical asymptotes and signs',
      problem: R`Find $\displaystyle\lim_{x\to 3^+}\frac{x+1}{x-3}$ and $\displaystyle\lim_{x\to 3^-}\frac{x+1}{x-3}$.`,
      steps: [
        R`At $x=3$: numerator $\to4$, denominator $\to0$. Nonzero over zero means the function blows up; only the sign is in question.`,
        R`From the right ($x$ slightly more than 3): $x-3$ is a tiny positive number, so $\dfrac{4}{0^+}\to+\infty$.`,
        R`From the left: $x-3$ is tiny negative, so $\dfrac{4}{0^-}\to-\infty$.`,
        R`So $x=3$ is a vertical asymptote, and the graph shoots in opposite directions on each side.`,
      ],
      answer: R`$+\infty$ from the right, $-\infty$ from the left`,
    },
    {
      variation: 'Squeeze',
      title: 'The Squeeze Theorem',
      problem: R`Find $\displaystyle\lim_{x\to 0}x^2\sin\!\left(\frac1x\right)$.`,
      steps: [
        R`$\sin(1/x)$ oscillates wildly and has no limit, so we can't use a product law. But it's trapped: $$-1\le\sin\!\left(\tfrac1x\right)\le1$$`,
        R`Multiply by $x^2\ge0$ (doesn't flip inequalities): $$-x^2\le x^2\sin\!\left(\tfrac1x\right)\le x^2$$`,
        R`Both outer functions go to $0$ as $x\to0$. The middle one is squeezed between them, so it must go to $0$ too.`,
      ],
      answer: R`$0$`,
    },
    {
      variation: 'Trig limit',
      title: 'Using the conjugate with cosine',
      problem: R`Find $\displaystyle\lim_{x\to 0}\frac{1-\cos x}{x^2}$.`,
      steps: [
        R`It's $\dfrac00$. Multiply by the "conjugate" $1+\cos x$: $$\frac{1-\cos x}{x^2}\cdot\frac{1+\cos x}{1+\cos x}=\frac{1-\cos^2x}{x^2(1+\cos x)}=\frac{\sin^2x}{x^2(1+\cos x)}$$`,
        R`Split into known pieces: $$\left(\frac{\sin x}{x}\right)^2\cdot\frac{1}{1+\cos x}$$`,
        R`Use $\lim\dfrac{\sin x}{x}=1$: $$1^2\cdot\frac{1}{1+1}=\frac12$$`,
      ],
      answer: R`$\dfrac12$`,
    },
    {
      variation: 'x → −∞',
      title: 'Square roots at negative infinity',
      problem: R`Find $\displaystyle\lim_{x\to -\infty}\frac{\sqrt{4x^2+1}}{x+5}$.`,
      steps: [
        R`Divide top and bottom by $x$. Careful: for $x<0$, $\sqrt{x^2}=|x|=-x$, so $x=-\sqrt{x^2}$.`,
        R`Top: $$\frac{\sqrt{4x^2+1}}{x}=-\frac{\sqrt{4x^2+1}}{\sqrt{x^2}}=-\sqrt{4+\frac1{x^2}}$$`,
        R`Bottom: $\dfrac{x+5}{x}=1+\dfrac5x$.`,
        R`$$\lim_{x\to-\infty}\frac{-\sqrt{4+1/x^2}}{1+5/x}=\frac{-2}{1}=-2$$ The sign flip is the classic trap: as $x\to+\infty$ the answer would be $+2$.`,
      ],
      answer: R`$-2$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Evaluate $\displaystyle\lim_{x\to 2}\frac{x^3-8}{x-2}$. Give an exact value or a decimal.`,
          type: 'num', answer: '12',
          steps: [
            { title: 'Spot 0/0', html: R`At $x=2$: $\dfrac{8-8}{0}=\dfrac00$. Factor.` },
            { title: 'Difference of cubes', html: R`$$x^3-8=(x-2)(x^2+2x+4)$$` },
            { title: 'Cancel and evaluate', html: R`$$\lim_{x\to2}(x^2+2x+4)=4+4+4=12$$` },
          ],
          explain: R`$a^3-b^3=(a-b)(a^2+ab+b^2)$ is the factoring tool for cubes.`,
        },
        {
          q: R`Evaluate $\displaystyle\lim_{h\to 0}\frac{(3+h)^2-9}{h}$.`,
          type: 'num', answer: '6',
          steps: [
            { title: 'Expand', html: R`$$(3+h)^2-9=9+6h+h^2-9=6h+h^2$$` },
            { title: 'Cancel h', html: R`$$\frac{6h+h^2}{h}=6+h\quad(h\ne0)$$` },
            { title: 'Evaluate', html: R`$$\lim_{h\to0}(6+h)=6$$` },
          ],
          explain: R`Expanding and cancelling $h$ is the move you'll use constantly in the derivative lesson.`,
        },
        {
          q: R`Evaluate $\displaystyle\lim_{x\to 3}\frac{\frac1x-\frac13}{x-3}$.`,
          type: 'num', answer: '-1/9',
          steps: [
            { title: 'Combine the top', html: R`$$\frac1x-\frac13=\frac{3-x}{3x}$$` },
            { title: 'Divide by x − 3', html: R`$$\frac{3-x}{3x(x-3)}=\frac{-(x-3)}{3x(x-3)}=-\frac{1}{3x}$$` },
            { title: 'Evaluate', html: R`$$\lim_{x\to3}\left(-\frac1{3x}\right)=-\frac19$$` },
          ],
          explain: R`$3-x=-(x-3)$: spotting this sign flip is what lets the factor cancel.`,
        },
        {
          q: R`Evaluate $\displaystyle\lim_{x\to\infty}\frac{4x+1}{\sqrt{x^2+3}}$.`,
          type: 'num', answer: '4',
          steps: [
            { title: 'Divide by the dominant power', html: R`The bottom behaves like $\sqrt{x^2}=x$ for $x>0$. Divide top and bottom by $x$.` },
            { title: 'Rewrite', html: R`$$\frac{4+\frac1x}{\sqrt{1+\frac3{x^2}}}$$` },
            { title: 'Take the limit', html: R`$$\frac{4+0}{\sqrt{1+0}}=4$$` },
          ],
          explain: R`Inside a square root, dividing by $x$ means dividing by $\sqrt{x^2}$.`,
        },
        {
          q: R`Evaluate $\displaystyle\lim_{x\to 0}\frac{\sin(2x)}{\tan x}$.`,
          type: 'num', answer: '2',
          steps: [
            { title: 'Rewrite tan', html: R`$$\frac{\sin 2x}{\tan x}=\frac{\sin 2x\cos x}{\sin x}$$` },
            { title: 'Double angle', html: R`$\sin2x=2\sin x\cos x$, so $$\frac{2\sin x\cos x\cdot\cos x}{\sin x}=2\cos^2x$$` },
            { title: 'Evaluate', html: R`$$\lim_{x\to0}2\cos^2x=2$$` },
          ],
          explain: R`Rewriting in sines and cosines often makes a trig limit collapse.`,
        },
        {
          q: R`What is $\displaystyle\lim_{x\to 0}\frac{|x|}{x}$?`,
          type: 'mc',
          choices: [R`$-1$`, R`$1$`, R`$0$`, R`Does not exist`],
          answer: 3,
          steps: [
            { title: 'Right side', html: R`For $x>0$, $|x|=x$, so the ratio is $1$.` },
            { title: 'Left side', html: R`For $x<0$, $|x|=-x$, so the ratio is $-1$.` },
            { title: 'Compare', html: R`The one-sided limits disagree, so the limit does not exist.` },
          ],
          explain: R`A two-sided limit exists only when both one-sided limits exist and agree.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`Evaluate $\displaystyle\lim_{x\to 1}\frac{\sqrt{x+3}-2}{x^2-1}$.`,
          type: 'num', answer: '1/8',
          steps: [
            { title: 'Identify', html: R`$\dfrac00$ with a square root: rationalize.` },
            { title: 'Multiply by the conjugate', html: R`$$\frac{(\sqrt{x+3}-2)(\sqrt{x+3}+2)}{(x^2-1)(\sqrt{x+3}+2)}=\frac{x-1}{(x-1)(x+1)(\sqrt{x+3}+2)}$$` },
            { title: 'Cancel', html: R`$$\frac{1}{(x+1)(\sqrt{x+3}+2)}$$` },
            { title: 'Evaluate', html: R`$$\frac{1}{2\cdot4}=\frac18$$` },
          ],
          explain: R`Rationalize, then factor whatever's left. Two techniques, one problem.`,
        },
        {
          q: R`Evaluate $\displaystyle\lim_{x\to 0}\frac{1-\cos(4x)}{x^2}$.`,
          type: 'num', answer: '8',
          steps: [
            { title: 'Substitute u = 4x', html: R`$x=u/4$, so $x^2=u^2/16$: $$\frac{1-\cos u}{u^2/16}=16\cdot\frac{1-\cos u}{u^2}$$` },
            { title: 'Use the known limit', html: R`$\displaystyle\lim_{u\to0}\frac{1-\cos u}{u^2}=\frac12$ (multiply by the conjugate to derive it).` },
            { title: 'Combine', html: R`$$16\cdot\frac12=8$$` },
          ],
          explain: R`Substitution lets you reuse a known limit with a scaled argument.`,
        },
        {
          q: R`Evaluate $\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2+x}-\sqrt{x^2-x}\right)$.`,
          type: 'num', answer: '1',
          steps: [
            { title: 'Identify ∞ − ∞', html: R`Both roots grow like $x$; the difference is indeterminate. Multiply by the conjugate.` },
            { title: 'Conjugate', html: R`$$\frac{(x^2+x)-(x^2-x)}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\frac{2x}{\sqrt{x^2+x}+\sqrt{x^2-x}}$$` },
            { title: 'Divide by x', html: R`$$\frac{2}{\sqrt{1+\frac1x}+\sqrt{1-\frac1x}}$$` },
            { title: 'Limit', html: R`$$\frac{2}{1+1}=1$$` },
          ],
          explain: R`$\infty-\infty$ with roots: the conjugate turns it into a ratio you can handle.`,
        },
        {
          q: R`There is exactly one value of $a$ for which $\displaystyle\lim_{x\to 2}\frac{x^2+ax-6}{x-2}$ exists. For that $a$, what is the limit?`,
          type: 'num', answer: '5',
          steps: [
            { title: 'Why a must be special', html: R`The denominator $\to0$. If the numerator didn't also $\to0$, the limit would be infinite. So we need $0/0$.` },
            { title: 'Find a', html: R`$$4+2a-6=0\;\Rightarrow\;a=1$$` },
            { title: 'Factor', html: R`$$\frac{x^2+x-6}{x-2}=\frac{(x+3)(x-2)}{x-2}=x+3$$` },
            { title: 'Evaluate', html: R`$$\lim_{x\to2}(x+3)=5$$` },
          ],
          explain: R`If the denominator → 0 and the limit is finite, the numerator must → 0 too.`,
        },
      ],
    },
  ],
});

/* ===================================================================== */
CJ.addPractice('continuity', {
  examples: [
    {
      variation: 'Classify',
      title: 'Removable vs. infinite discontinuities',
      problem: R`Find and classify the discontinuities of $f(x)=\dfrac{x^2-x-2}{x^2-4}$.`,
      steps: [
        R`$f$ is undefined where $x^2-4=0$: at $x=2$ and $x=-2$.`,
        R`Factor: $$f(x)=\frac{(x-2)(x+1)}{(x-2)(x+2)}=\frac{x+1}{x+2}\quad(x\ne2)$$`,
        R`At $x=2$: the factor cancels and $\lim_{x\to2}f=\dfrac34$ exists. A <b>removable</b> discontinuity (a hole at $(2,\tfrac34)$).`,
        R`At $x=-2$: numerator $\to-1$, denominator $\to0$, so $f\to\pm\infty$. An <b>infinite</b> discontinuity (vertical asymptote).`,
      ],
      answer: R`Hole at $x=2$; vertical asymptote at $x=-2$`,
    },
    {
      variation: 'Jump',
      title: 'Spotting a jump discontinuity',
      problem: R`Is $f(x)=\begin{cases}x+2 & x<1\\ x^2 & x\ge1\end{cases}$ continuous at $x=1$?`,
      steps: [
        R`Compute each one-sided limit with its own piece.`,
        R`$$\lim_{x\to1^-}(x+2)=3,\qquad\lim_{x\to1^+}x^2=1$$`,
        R`They differ, so $\lim_{x\to1}f$ doesn't exist. The graph leaps from height 3 down to height 1.`,
        R`This is a <b>jump</b> discontinuity. No redefinition of $f(1)$ can fix it.`,
      ],
      answer: R`No: jump discontinuity at $x=1$`,
    },
    {
      variation: 'Fill the hole',
      title: 'Redefining a point to remove a discontinuity',
      problem: R`$g(x)=\dfrac{x^3-1}{x-1}$ is undefined at $x=1$. What value should $g(1)$ be given to make $g$ continuous?`,
      steps: [
        R`Continuity at 1 needs $g(1)=\lim_{x\to1}g(x)$. Find the limit.`,
        R`Difference of cubes: $$\frac{(x-1)(x^2+x+1)}{x-1}=x^2+x+1$$`,
        R`$$\lim_{x\to1}(x^2+x+1)=3$$`,
        R`Define $g(1)=3$. The hole is filled and $g$ becomes the continuous function $x^2+x+1$.`,
      ],
      answer: R`$g(1)=3$`,
    },
    {
      variation: 'Intervals',
      title: 'Where is a combination continuous?',
      problem: R`On what interval is $f(x)=\dfrac{\ln(x-1)}{\sqrt{9-x^2}}$ continuous?`,
      steps: [
        R`Logs, roots, and quotients are continuous wherever they're defined, so find the domain.`,
        R`$\ln(x-1)$ needs $x>1$.`,
        R`$\sqrt{9-x^2}$ in a <i>denominator</i> needs $9-x^2>0$ (strictly, so it isn't zero): $-3<x<3$.`,
        R`Intersect: $1<x<3$.`,
      ],
      answer: R`$(1,3)$`,
    },
    {
      variation: 'IVT target',
      title: 'IVT for a value that is not zero',
      problem: R`Show that $f(x)=x^3-x$ takes the value $3$ somewhere in $[0,2]$.`,
      steps: [
        R`$f$ is a polynomial, so it's continuous on $[0,2]$. The IVT applies.`,
        R`$$f(0)=0,\qquad f(2)=8-2=6$$`,
        R`$3$ lies between $0$ and $6$, so by the IVT some $c\in(0,2)$ has $f(c)=3$.`,
        R`The IVT works for any target height $N$ between $f(a)$ and $f(b)$, not just zero.`,
      ],
      answer: R`Some $c\in(0,2)$ has $c^3-c=3$`,
    },
    {
      variation: 'Two curves meet',
      title: 'Proving two graphs cross',
      problem: R`Show that $\cos x=x$ has a solution in $\left[0,\dfrac\pi2\right]$.`,
      steps: [
        R`Turn "two graphs meet" into "a function equals zero": let $g(x)=\cos x-x$, continuous everywhere.`,
        R`$$g(0)=1-0=1>0$$`,
        R`$$g\!\left(\tfrac\pi2\right)=0-\tfrac\pi2<0$$`,
        R`$g$ changes sign, so by the IVT $g(c)=0$ for some $c$, i.e. $\cos c=c$. (Numerically $c\approx0.739$.)`,
      ],
      answer: R`Yes, by IVT on $g(x)=\cos x-x$`,
    },
    {
      variation: 'IVT fails',
      title: 'Why continuity is required',
      problem: R`$f(x)=\dfrac1x$ has $f(-1)=-1$ and $f(1)=1$. Does $f$ have a zero in $[-1,1]$?`,
      steps: [
        R`It's tempting to say "the sign changes, so yes." But $\dfrac1x$ is never zero.`,
        R`The catch: $f$ is not continuous on $[-1,1]$. It has an infinite discontinuity at $x=0$.`,
        R`The graph jumps from $-\infty$ to $+\infty$ without ever passing through $0$.`,
        R`Always verify continuity on the <b>whole</b> closed interval before using the IVT.`,
      ],
      answer: R`No: the IVT doesn't apply because $f$ is discontinuous at $0$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`$f(x)=\dfrac{x^2-9}{x-3}$ for $x\ne3$. What value of $f(3)$ makes $f$ continuous at $3$?`,
          type: 'num', answer: '6',
          steps: [
            { title: 'Condition', html: R`Need $f(3)=\lim_{x\to3}f(x)$.` },
            { title: 'Factor', html: R`$$\frac{(x-3)(x+3)}{x-3}=x+3$$` },
            { title: 'Limit', html: R`$$\lim_{x\to3}(x+3)=6$$ So set $f(3)=6$.` },
          ],
          explain: R`A removable discontinuity is fixed by defining the function to equal its limit.`,
        },
        {
          q: R`How many points of discontinuity does $f(x)=\dfrac{x+1}{x^2-5x+6}$ have?`,
          type: 'num', answer: '2',
          steps: [
            { title: 'Where is it undefined?', html: R`A rational function is continuous except where the denominator is zero.` },
            { title: 'Factor', html: R`$$x^2-5x+6=(x-2)(x-3)$$` },
            { title: 'Count', html: R`Zero at $x=2$ and $x=3$. Neither cancels with the numerator. 2 discontinuities.` },
          ],
          explain: R`Rational functions: check the denominator's zeros.`,
        },
        {
          q: R`At $x=0$, $f(x)=\dfrac{|x|}{x}$ has which kind of discontinuity?`,
          type: 'mc',
          choices: [R`Removable`, R`Jump`, R`Infinite`, R`None, it's continuous`],
          answer: 1,
          steps: [
            { title: 'One-sided limits', html: R`$f=1$ for $x>0$ and $f=-1$ for $x<0$.` },
            { title: 'Compare', html: R`Both one-sided limits exist, but they differ ($-1$ vs $1$).` },
            { title: 'Classify', html: R`Finite but unequal one-sided limits: a jump.` },
          ],
          explain: R`Removable: limit exists. Jump: one-sided limits finite but different. Infinite: blows up.`,
        },
        {
          q: R`Find $a$ so that $f(x)=\begin{cases}\dfrac{\sin(3x)}{x} & x\ne0\\ a & x=0\end{cases}$ is continuous at $0$.`,
          type: 'num', answer: '3',
          steps: [
            { title: 'Condition', html: R`Need $a=\lim_{x\to0}\dfrac{\sin 3x}{x}$.` },
            { title: 'Match the special limit', html: R`$$\frac{\sin 3x}{x}=3\cdot\frac{\sin 3x}{3x}$$` },
            { title: 'Evaluate', html: R`$\dfrac{\sin 3x}{3x}\to1$, so the limit is $3$. Set $a=3$.` },
          ],
          explain: R`Make the argument of sine match the denominator, then use $\lim\dfrac{\sin u}{u}=1$.`,
        },
        {
          q: R`Which equation does the IVT guarantee has a solution in $[0,1]$?`,
          type: 'mc',
          choices: [R`$x^2=2$`, R`$e^x=3x$`, R`$\cos x=2$`, R`$x^3+1=0$`],
          answer: 1,
          steps: [
            { title: 'Rewrite as g = 0', html: R`For $e^x=3x$, use $g(x)=e^x-3x$, continuous on $[0,1]$.` },
            { title: 'Check endpoints', html: R`$g(0)=1>0$ and $g(1)=e-3\approx-0.28<0$. Sign change, so a root exists.` },
            { title: 'Rule out others', html: R`$x^2-2$: $-2$ and $-1$, no sign change. $\cos x=2$ is impossible. $x^3+1$: $1$ and $2$, no sign change.` },
          ],
          explain: R`Move everything to one side, then look for a sign change on the interval.`,
        },
        {
          q: R`$f(x)=x^3+x-3$ has a root in $[1,2]$. Apply two steps of bisection (test midpoints, keep the half with a sign change). The final interval is $[1,b]$. Find $b$.`,
          type: 'num', answer: '1.25',
          steps: [
            { title: 'Endpoints', html: R`$f(1)=-1<0$, $f(2)=7>0$.` },
            { title: 'Step 1: midpoint 1.5', html: R`$f(1.5)=3.375+1.5-3=1.875>0$. Sign change is on $[1,1.5]$.` },
            { title: 'Step 2: midpoint 1.25', html: R`$f(1.25)=1.953+1.25-3\approx0.203>0$. Sign change is on $[1,1.25]$.` },
            { title: 'Answer', html: R`$b=1.25$. Each step halves the uncertainty; the true root is about $1.213$.` },
          ],
          explain: R`Bisection turns the IVT into an algorithm that homes in on a root.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`$f(x)=\begin{cases}\dfrac{x^2+ax-12}{x-3} & x\ne3\\ b & x=3\end{cases}$ is continuous at $x=3$. Find $b$.`,
          type: 'num', answer: '7',
          steps: [
            { title: 'The limit must exist', html: R`The denominator $\to0$ at $3$, so the numerator must also $\to0$: $$9+3a-12=0\;\Rightarrow\;a=1$$` },
            { title: 'Factor', html: R`$$\frac{x^2+x-12}{x-3}=\frac{(x-3)(x+4)}{x-3}=x+4$$` },
            { title: 'Set b', html: R`$$b=\lim_{x\to3}(x+4)=7$$` },
          ],
          explain: R`Two unknowns, two facts: the limit must exist (fixes $a$) and equal $f(3)$ (fixes $b$).`,
        },
        {
          q: R`On paper, use the IVT to prove that $f(x)=x^5-3x+1$ has <b>at least three</b> real roots. Name three intervals, each containing one root.`,
          type: 'self',
          reveal: R`$f(-2)=-25$, $f(0)=1$, $f(1)=-1$, $f(2)=27$. Sign changes on $(-2,0)$, $(0,1)$, and $(1,2)$, and $f$ is continuous, so each interval holds a root.`,
          plot: { fns: ['x^5-3x+1'], view: [-2, 2, -5, 5] },
          steps: [
            { title: 'Continuity', html: R`$f$ is a polynomial, so it's continuous everywhere. The IVT applies on any interval.` },
            { title: 'Test some integers', html: R`$f(-2)=-32+6+1=-25$, $f(0)=1$, $f(1)=1-3+1=-1$, $f(2)=32-6+1=27$.` },
            { title: 'Find sign changes', html: R`$-\to+$ on $(-2,0)$; $+\to-$ on $(0,1)$; $-\to+$ on $(1,2)$.` },
            { title: 'Conclude', html: R`Three disjoint intervals with sign changes give three distinct roots.` },
          ],
          explain: R`Each sign change on a disjoint interval certifies a separate root.`,
        },
        {
          q: R`For $f(x)=x^2-2x$, the IVT guarantees some $c\in(0,3)$ with $f(c)=1$. Find that $c$ exactly.`,
          type: 'num', answer: '1+sqrt(2)',
          steps: [
            { title: 'Check the IVT applies', html: R`$f(0)=0$ and $f(3)=3$; $1$ is between them, and $f$ is continuous.` },
            { title: 'Solve f(c) = 1', html: R`$$c^2-2c-1=0$$` },
            { title: 'Quadratic formula', html: R`$$c=\frac{2\pm\sqrt{4+4}}{2}=1\pm\sqrt2$$` },
            { title: 'Pick the one in the interval', html: R`$1-\sqrt2<0$ is outside. So $c=1+\sqrt2\approx2.414$.` },
          ],
          explain: R`The IVT says a $c$ exists; algebra can sometimes find it exactly.`,
        },
        {
          q: R`$f$ is continuous on $[0,4]$ with $f(0)=1$, $f(1)=-2$, $f(3)=2$, $f(4)=-1$. What is the <b>minimum</b> number of zeros $f$ must have in $(0,4)$?`,
          type: 'num', answer: '3',
          steps: [
            { title: 'List signs', html: R`$+,\;-,\;+,\;-$ at $x=0,1,3,4$.` },
            { title: 'Count sign changes', html: R`$(0,1)$, $(1,3)$, $(3,4)$: three changes.` },
            { title: 'Apply the IVT', html: R`Each interval with a sign change contains at least one zero, and the intervals don't overlap. At least 3.` },
          ],
          explain: R`The IVT gives a lower bound; there could be more zeros, but not fewer.`,
        },
      ],
    },
  ],
});

/* ===================================================================== */
CJ.addPractice('derivative', {
  examples: [
    {
      variation: 'Square root',
      title: 'Definition with a square root',
      problem: R`Use the definition to find $f'(x)$ for $f(x)=\sqrt{x}$.`,
      steps: [
        R`$$f'(x)=\lim_{h\to0}\frac{\sqrt{x+h}-\sqrt x}{h}$$ This is $\dfrac00$, and there's a root: rationalize.`,
        R`$$\frac{\sqrt{x+h}-\sqrt x}{h}\cdot\frac{\sqrt{x+h}+\sqrt x}{\sqrt{x+h}+\sqrt x}=\frac{(x+h)-x}{h(\sqrt{x+h}+\sqrt x)}=\frac{1}{\sqrt{x+h}+\sqrt x}$$`,
        R`Let $h\to0$: $$f'(x)=\frac{1}{2\sqrt x}$$`,
        R`Note $f'$ is undefined at $x=0$: the graph of $\sqrt x$ starts with a vertical tangent.`,
      ],
      answer: R`$f'(x)=\dfrac{1}{2\sqrt x}$`,
    },
    {
      variation: 'Polynomial',
      title: 'Definition with a linear term',
      problem: R`Use the definition to find $f'(x)$ for $f(x)=2x^2-5x$.`,
      steps: [
        R`$$f(x+h)=2(x+h)^2-5(x+h)=2x^2+4xh+2h^2-5x-5h$$`,
        R`Subtract $f(x)$: the $2x^2$ and $-5x$ cancel. $$f(x+h)-f(x)=4xh+2h^2-5h$$`,
        R`Divide by $h$: $4x+2h-5$.`,
        R`Let $h\to0$: $$f'(x)=4x-5$$`,
      ],
      answer: R`$f'(x)=4x-5$`,
    },
    {
      variation: 'x → a form',
      title: 'The alternate form of the definition',
      problem: R`Use $f'(a)=\displaystyle\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$ to find $f'(2)$ for $f(x)=x^3$.`,
      steps: [
        R`$$f'(2)=\lim_{x\to2}\frac{x^3-8}{x-2}$$ Same idea as before, but the second point is $x$ instead of $a+h$.`,
        R`Factor the difference of cubes: $$\frac{(x-2)(x^2+2x+4)}{x-2}=x^2+2x+4$$`,
        R`$$f'(2)=4+4+4=12$$`,
      ],
      answer: R`$f'(2)=12$`,
    },
    {
      variation: 'Velocity',
      title: 'Average vs. instantaneous velocity',
      problem: R`A ball's height is $s(t)=-5t^2+20t$ meters. Find its average velocity on $[0,1]$ and its instantaneous velocity at $t=1$.`,
      steps: [
        R`Average velocity is a secant slope: $$\frac{s(1)-s(0)}{1-0}=\frac{15-0}{1}=15\text{ m/s}$$`,
        R`Instantaneous velocity is the tangent slope: $$s'(1)=\lim_{h\to0}\frac{s(1+h)-s(1)}{h}$$`,
        R`$$s(1+h)=-5(1+2h+h^2)+20+20h=15+10h-5h^2$$ so the quotient is $\dfrac{10h-5h^2}{h}=10-5h$.`,
        R`$h\to0$: $s'(1)=10$ m/s. The ball is slowing down: it averaged 15 m/s on the first second but is going only 10 m/s at $t=1$.`,
      ],
      answer: R`Average $15$ m/s; instantaneous $10$ m/s`,
    },
    {
      variation: 'Spot the derivative',
      title: 'Recognizing a limit as a derivative',
      problem: R`Evaluate $\displaystyle\lim_{h\to0}\frac{\sin\!\left(\frac\pi3+h\right)-\sin\frac\pi3}{h}$.`,
      steps: [
        R`Match the pattern $\displaystyle\lim_{h\to0}\frac{f(a+h)-f(a)}{h}=f'(a)$.`,
        R`Here $f(x)=\sin x$ and $a=\dfrac\pi3$.`,
        R`Since $\dfrac{d}{dx}\sin x=\cos x$: $$f'\!\left(\tfrac\pi3\right)=\cos\tfrac\pi3=\tfrac12$$`,
      ],
      answer: R`$\dfrac12$`,
    },
    {
      variation: 'Vertical tangent',
      title: 'Not differentiable: a vertical tangent',
      problem: R`Is $f(x)=x^{1/3}$ differentiable at $x=0$?`,
      steps: [
        R`$$f'(0)=\lim_{h\to0}\frac{h^{1/3}-0}{h}=\lim_{h\to0}\frac{1}{h^{2/3}}$$`,
        R`$h^{2/3}>0$ and $\to0$, so the quotient $\to+\infty$.`,
        R`The tangent line exists but is <b>vertical</b> (infinite slope), so $f'(0)$ is undefined.`,
        R`Three ways to fail differentiability: a corner (like $|x|$), a vertical tangent (like this), or a discontinuity.`,
      ],
      answer: R`No: vertical tangent at $x=0$`,
    },
    {
      variation: 'Normal line',
      title: 'Tangent and normal lines',
      problem: R`For $f(x)=\dfrac1x$, find the tangent and normal lines at $x=2$. (Use $f'(x)=-\dfrac1{x^2}$.)`,
      steps: [
        R`Point: $f(2)=\dfrac12$. Tangent slope: $f'(2)=-\dfrac14$.`,
        R`Tangent: $$y-\tfrac12=-\tfrac14(x-2)\;\Rightarrow\;y=-\tfrac14x+1$$`,
        R`The <b>normal line</b> is perpendicular to the tangent: slope is the negative reciprocal, $4$.`,
        R`Normal: $$y-\tfrac12=4(x-2)\;\Rightarrow\;y=4x-\tfrac{15}2$$`,
      ],
      answer: R`Tangent $y=-\dfrac14x+1$; normal $y=4x-\dfrac{15}{2}$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Using the definition of the derivative, find $f'(1)$ for $f(x)=3x^2-x$.`,
          type: 'num', answer: '5',
          steps: [
            { title: 'Set up', html: R`$$f'(1)=\lim_{h\to0}\frac{f(1+h)-f(1)}{h},\quad f(1)=2$$` },
            { title: 'Expand', html: R`$$f(1+h)=3(1+2h+h^2)-1-h=2+5h+3h^2$$` },
            { title: 'Simplify', html: R`$$\frac{5h+3h^2}{h}=5+3h$$` },
            { title: 'Limit', html: R`$h\to0$: $f'(1)=5$.` },
          ],
          explain: R`Expand, subtract, divide by $h$, then let $h\to0$.`,
        },
        {
          q: R`Use the definition to find $f'(x)$ for $f(x)=\dfrac{1}{x+1}$. Enter your answer in terms of $x$, e.g. <code>3x^2 + sin(x)</code>.`,
          type: 'expr', answer: '-1/(x+1)^2', vars: ['x'], domain: [0.5, 3],
          steps: [
            { title: 'Set up', html: R`$$\frac{\frac1{x+h+1}-\frac1{x+1}}{h}$$` },
            { title: 'Common denominator', html: R`$$\frac{(x+1)-(x+h+1)}{(x+h+1)(x+1)}=\frac{-h}{(x+h+1)(x+1)}$$` },
            { title: 'Divide by h', html: R`$$\frac{-1}{(x+h+1)(x+1)}$$` },
            { title: 'Limit', html: R`$$f'(x)=-\frac{1}{(x+1)^2}$$` },
          ],
          explain: R`For fractions inside the difference quotient, combine over a common denominator first.`,
        },
        {
          q: R`The tangent line to $f(x)=x^3$ at $x=1$ is $y=mx+b$. Find $b$. (You may use $f'(x)=3x^2$.)`,
          type: 'num', answer: '-2',
          steps: [
            { title: 'Point and slope', html: R`$f(1)=1$; $m=f'(1)=3$.` },
            { title: 'Point-slope form', html: R`$$y-1=3(x-1)$$` },
            { title: 'Solve for y', html: R`$y=3x-2$, so $b=-2$.` },
          ],
          explain: R`Tangent line: $y=f(a)+f'(a)(x-a)$.`,
        },
        {
          q: R`A particle's position is $s(t)=t^2+2t$. Find its average velocity over $[1,4]$.`,
          type: 'num', answer: '7',
          steps: [
            { title: 'Formula', html: R`Average velocity $=\dfrac{s(4)-s(1)}{4-1}$.` },
            { title: 'Evaluate', html: R`$s(4)=16+8=24$, $s(1)=1+2=3$.` },
            { title: 'Divide', html: R`$$\frac{24-3}{3}=7$$` },
          ],
          explain: R`Average rate of change = slope of the secant line.`,
        },
        {
          q: R`$V(t)$ is the liters of water in a tank after $t$ minutes, and $V'(5)=-2$. What does this mean?`,
          type: 'mc',
          choices: [
            R`The tank holds $-2$ liters at 5 minutes.`,
            R`At $t=5$, water is draining at 2 liters per minute.`,
            R`The tank lost 2 liters during the first 5 minutes.`,
            R`It takes 5 minutes to drain 2 liters.`,
          ],
          answer: 1,
          steps: [
            { title: 'Units', html: R`$V'$ has units of (liters)/(minutes): a rate.` },
            { title: 'Sign', html: R`Negative means $V$ is decreasing.` },
            { title: 'Instant', html: R`$V'(5)$ describes the rate at the instant $t=5$, not over an interval.` },
          ],
          explain: R`A derivative's units are output units per input unit.`,
        },
        {
          q: R`Evaluate $\displaystyle\lim_{h\to0}\frac{\sqrt{16+h}-4}{h}$ by recognizing it as a derivative.`,
          type: 'num', answer: '1/8',
          steps: [
            { title: 'Match the pattern', html: R`$\dfrac{f(a+h)-f(a)}{h}$ with $f(x)=\sqrt x$ and $a=16$.` },
            { title: 'Use the derivative', html: R`$f'(x)=\dfrac1{2\sqrt x}$.` },
            { title: 'Evaluate', html: R`$$f'(16)=\frac1{2\cdot4}=\frac18$$` },
          ],
          explain: R`Many limits are derivatives in disguise. Spot $f$ and $a$.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`The tangent line to $y=\sqrt x$ at $x=a$ passes through the point $(-4,0)$. Find $a$. (Use $\dfrac{d}{dx}\sqrt x=\dfrac1{2\sqrt x}$.)`,
          type: 'num', answer: '4',
          steps: [
            { title: 'Tangent at a', html: R`$$y=\sqrt a+\frac{1}{2\sqrt a}(x-a)$$` },
            { title: 'Plug in (−4, 0)', html: R`$$0=\sqrt a+\frac{-4-a}{2\sqrt a}$$` },
            { title: 'Clear the fraction', html: R`Multiply by $2\sqrt a$: $$0=2a-4-a\;\Rightarrow\;a=4$$` },
            { title: 'Check', html: R`At $a=4$: $y=2+\dfrac14(x-4)$; at $x=-4$, $y=2-2=0$. ✓` },
          ],
          explain: R`Write the general tangent line at $a$, then force it through the given point.`,
        },
        {
          q: R`On paper, sketch $f(x)=x^3-3x$ and, directly below it, sketch $f'$ <i>using only the slopes of $f$</i>. Where is $f'=0$, positive, negative?`,
          type: 'self',
          reveal: R`$f'(x)=3x^2-3$: an upward parabola with zeros at $x=\pm1$ (where $f$ has flat tangents), positive for $|x|>1$ ($f$ rising), negative on $(-1,1)$ ($f$ falling).`,
          plot: { fns: ['x^3-3x', '3x^2-3'], view: [-2.5, 2.5, -4, 6], points: [[-1, 0, "f'=0"], [1, 0, "f'=0"]] },
          steps: [
            { title: 'Find flat spots', html: R`$f$ has a peak near $x=-1$ and a valley near $x=1$: slope 0 there, so $f'$ crosses zero.` },
            { title: 'Rising vs falling', html: R`$f$ rises for $x<-1$ and $x>1$ ($f'>0$) and falls between ($f'<0$).` },
            { title: 'Steepness', html: R`$f$ climbs ever more steeply far from the origin, and it falls fastest at $x=0$ (slope $-3$, the most negative): $f'$ has its minimum at $0$.` },
            { title: 'Check', html: R`Using the power rule, $f'(x)=3x^2-3$, a parabola matching the sketch.` },
          ],
          explain: R`Graph of $f'$ = a plot of the slopes of $f$. Flat spots of $f$ are zeros of $f'$.`,
        },
        {
          q: R`$f(x)=\begin{cases}x^2 & x\le1\\ ax+b & x>1\end{cases}$ is differentiable everywhere. Find $b$.`,
          type: 'num', answer: '-1',
          steps: [
            { title: 'Continuity first', html: R`Differentiable implies continuous: $1^2=a+b$.` },
            { title: 'Match slopes', html: R`Left slope at $1$: $(x^2)'=2x=2$. Right slope: $a$. So $a=2$.` },
            { title: 'Solve', html: R`$1=2+b\Rightarrow b=-1$. The line $y=2x-1$ is exactly the tangent to $x^2$ at $x=1$.` },
          ],
          explain: R`A smooth joint needs matching heights and matching slopes.`,
        },
        {
          q: R`For $f(x)=x^2$, at what $x$-value is the tangent line parallel to the secant line through $(1,f(1))$ and $(5,f(5))$?`,
          type: 'num', answer: '3',
          steps: [
            { title: 'Secant slope', html: R`$$\frac{25-1}{5-1}=6$$` },
            { title: 'Tangent slope', html: R`$f'(x)=2x$ (from the definition).` },
            { title: 'Set equal', html: R`$2x=6\Rightarrow x=3$, which lies in $(1,5)$. A preview of the Mean Value Theorem.` },
          ],
          explain: R`Parallel lines have equal slopes: set $f'(c)$ equal to the secant slope.`,
        },
      ],
    },
  ],
});

/* ===================================================================== */
CJ.addPractice('rules', {
  examples: [
    {
      variation: 'Simplify first',
      title: 'Divide before you differentiate',
      problem: R`Differentiate $y=\dfrac{x^2+3x}{\sqrt x}$.`,
      steps: [
        R`You could use the quotient rule, but splitting the fraction is far faster: $$y=\frac{x^2}{x^{1/2}}+\frac{3x}{x^{1/2}}=x^{3/2}+3x^{1/2}$$`,
        R`Power rule on each term: $$y'=\tfrac32x^{1/2}+\tfrac32x^{-1/2}$$`,
        R`Optionally rewrite: $$y'=\frac32\sqrt x+\frac{3}{2\sqrt x}$$`,
      ],
      answer: R`$y'=\dfrac32\sqrt x+\dfrac{3}{2\sqrt x}$`,
    },
    {
      variation: 'Product (polynomial)',
      title: 'Product rule vs. expanding',
      problem: R`Differentiate $y=(2x+1)(x^2-3)$ two ways.`,
      steps: [
        R`Product rule with $f=2x+1$, $g=x^2-3$: $$y'=2(x^2-3)+(2x+1)(2x)=2x^2-6+4x^2+2x$$`,
        R`$$y'=6x^2+2x-6$$`,
        R`Check by expanding first: $y=2x^3+x^2-6x-3$, so $y'=6x^2+2x-6$. ✓`,
        R`Both work; the product rule shines when expanding is impossible (like $x^2\sin x$).`,
      ],
      answer: R`$y'=6x^2+2x-6$`,
    },
    {
      variation: 'Trig',
      title: 'The six trig derivatives',
      problem: R`Differentiate $y=4\cos x-\tan x+2\sec x$.`,
      steps: [
        R`Recall: $(\cos x)'=-\sin x$, $(\tan x)'=\sec^2x$, $(\sec x)'=\sec x\tan x$.`,
        R`Differentiate term by term: $$y'=-4\sin x-\sec^2x+2\sec x\tan x$$`,
        R`Memory aid: the "co-" functions ($\cos$, $\cot$, $\csc$) have derivatives with a minus sign.`,
      ],
      answer: R`$y'=-4\sin x-\sec^2x+2\sec x\tan x$`,
    },
    {
      variation: 'Other bases',
      title: 'Exponentials and logs with any base',
      problem: R`Differentiate $y=3^x+\log_2x$.`,
      steps: [
        R`$\dfrac{d}{dx}a^x=a^x\ln a$. Base $e$ is special because $\ln e=1$.`,
        R`$\dfrac{d}{dx}\log_a x=\dfrac{1}{x\ln a}$, since $\log_a x=\dfrac{\ln x}{\ln a}$.`,
        R`$$y'=3^x\ln 3+\frac{1}{x\ln 2}$$`,
      ],
      answer: R`$y'=3^x\ln3+\dfrac{1}{x\ln2}$`,
    },
    {
      variation: 'Trig quotient',
      title: 'A quotient that simplifies beautifully',
      problem: R`Differentiate $y=\dfrac{\sin x}{1+\cos x}$.`,
      steps: [
        R`Quotient rule: high $=\sin x$ (derivative $\cos x$), low $=1+\cos x$ (derivative $-\sin x$).`,
        R`$$y'=\frac{\cos x(1+\cos x)-\sin x(-\sin x)}{(1+\cos x)^2}=\frac{\cos x+\cos^2x+\sin^2x}{(1+\cos x)^2}$$`,
        R`Use $\sin^2x+\cos^2x=1$: numerator $=1+\cos x$.`,
        R`$$y'=\frac{1+\cos x}{(1+\cos x)^2}=\frac{1}{1+\cos x}$$`,
      ],
      answer: R`$y'=\dfrac{1}{1+\cos x}$`,
    },
    {
      variation: 'Triple product',
      title: 'Product of three functions',
      problem: R`Differentiate $y=xe^x\sin x$.`,
      steps: [
        R`For three factors, differentiate one at a time and keep the others: $$(fgh)'=f'gh+fg'h+fgh'$$`,
        R`$f=x$, $g=e^x$, $h=\sin x$ with $f'=1$, $g'=e^x$, $h'=\cos x$.`,
        R`$$y'=e^x\sin x+xe^x\sin x+xe^x\cos x$$`,
        R`Factor: $$y'=e^x\big(\sin x+x\sin x+x\cos x\big)$$`,
      ],
      answer: R`$y'=e^x(\sin x+x\sin x+x\cos x)$`,
    },
    {
      variation: 'Motion',
      title: 'Velocity and acceleration',
      problem: R`A particle moves with $s(t)=2t^3-9t^2+12t$. Find $v(t)$, $a(t)$, and when the particle is at rest.`,
      steps: [
        R`Velocity is the first derivative: $$v(t)=s'(t)=6t^2-18t+12$$`,
        R`Acceleration is the second: $$a(t)=v'(t)=12t-18$$`,
        R`At rest means $v=0$: $$6(t^2-3t+2)=6(t-1)(t-2)=0\Rightarrow t=1,\,2$$`,
        R`At $t=1$, $a=-6$ (slowing, about to reverse); at $t=2$, $a=6$.`,
      ],
      answer: R`$v=6t^2-18t+12$, $a=12t-18$; at rest at $t=1$ and $t=2$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Differentiate $y=\dfrac{5}{x^2}+x^{2/3}$. Enter your answer in terms of $x$, e.g. <code>3x^2 + sin(x)</code>.`,
          type: 'expr', answer: '-10/x^3 + (2/3)x^(-1/3)', vars: ['x'], domain: [0.5, 3],
          steps: [
            { title: 'Rewrite as powers', html: R`$$y=5x^{-2}+x^{2/3}$$` },
            { title: 'Power rule', html: R`$$y'=-10x^{-3}+\tfrac23x^{-1/3}$$` },
            { title: 'Rewrite', html: R`$$y'=-\frac{10}{x^3}+\frac{2}{3\sqrt[3]{x}}$$` },
          ],
          explain: R`Rewrite roots and reciprocals as powers; the power rule handles any real exponent.`,
        },
        {
          q: R`Differentiate $y=(x^2+1)(3x-2)$.`,
          type: 'expr', answer: '9x^2 - 4x + 3', vars: ['x'],
          steps: [
            { title: 'Identify', html: R`Product: $f=x^2+1$, $g=3x-2$; $f'=2x$, $g'=3$.` },
            { title: 'Apply', html: R`$$y'=2x(3x-2)+3(x^2+1)$$` },
            { title: 'Simplify', html: R`$$6x^2-4x+3x^2+3=9x^2-4x+3$$` },
          ],
          explain: R`Product rule: first's derivative times second, plus first times second's derivative.`,
        },
        {
          q: R`Differentiate $y=\dfrac{x^2}{x+1}$.`,
          type: 'expr', answer: '(x^2+2x)/(x+1)^2', vars: ['x'], domain: [0.5, 3],
          steps: [
            { title: 'Identify', html: R`Quotient: high $=x^2$, low $=x+1$.` },
            { title: 'Low d-high minus high d-low', html: R`$$y'=\frac{(x+1)(2x)-x^2(1)}{(x+1)^2}$$` },
            { title: 'Simplify', html: R`$$y'=\frac{x^2+2x}{(x+1)^2}$$` },
          ],
          explain: R`Order matters in the quotient rule's numerator: low · d(high) first.`,
        },
        {
          q: R`Differentiate $y=x^2\ln x$.`,
          type: 'expr', answer: '2x ln(x) + x', vars: ['x'], domain: [0.5, 3],
          steps: [
            { title: 'Identify', html: R`Product of $x^2$ and $\ln x$.` },
            { title: 'Apply', html: R`$$y'=2x\ln x+x^2\cdot\frac1x$$` },
            { title: 'Simplify', html: R`$$y'=2x\ln x+x$$` },
          ],
          explain: R`$\dfrac{d}{dx}\ln x=\dfrac1x$ often cancels a power of $x$ nicely.`,
        },
        {
          q: R`Differentiate $y=e^x\cos x$.`,
          type: 'expr', answer: 'e^x cos(x) - e^x sin(x)', vars: ['x'],
          steps: [
            { title: 'Identify', html: R`Product: $f=e^x$, $g=\cos x$.` },
            { title: 'Apply', html: R`$$y'=e^x\cos x+e^x(-\sin x)$$` },
            { title: 'Factor', html: R`$$y'=e^x(\cos x-\sin x)$$` },
          ],
          explain: R`Watch the sign: $(\cos x)'=-\sin x$.`,
        },
        {
          q: R`A particle moves with $s(t)=t^4-4t^3$. Find its acceleration at $t=3$.`,
          type: 'num', answer: '36',
          steps: [
            { title: 'Velocity', html: R`$$v(t)=4t^3-12t^2$$` },
            { title: 'Acceleration', html: R`$$a(t)=12t^2-24t$$` },
            { title: 'Evaluate', html: R`$$a(3)=108-72=36$$` },
          ],
          explain: R`Acceleration is the second derivative of position.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`The tangent line to $y=x\ln x$ at $x=e$ crosses the $y$-axis at $(0,b)$. Find $b$.`,
          type: 'num', answer: '-e',
          steps: [
            { title: 'Point', html: R`$y(e)=e\ln e=e$. Point $(e,e)$.` },
            { title: 'Slope', html: R`Product rule: $y'=\ln x+1$, so $y'(e)=2$.` },
            { title: 'Line', html: R`$$y-e=2(x-e)\;\Rightarrow\;y=2x-e$$` },
            { title: 'Intercept', html: R`$b=-e\approx-2.718$.` },
          ],
          explain: R`Tangent line problems need a point and a slope; the rules give the slope.`,
        },
        {
          q: R`Given $f(2)=3$, $f'(2)=-1$, $g(2)=4$, $g'(2)=5$. Let $h=\dfrac fg$. Find $h'(2)$.`,
          type: 'num', answer: '-19/16',
          steps: [
            { title: 'Quotient rule', html: R`$$h'=\frac{f'g-fg'}{g^2}$$` },
            { title: 'Plug in at 2', html: R`$$h'(2)=\frac{(-1)(4)-(3)(5)}{4^2}$$` },
            { title: 'Compute', html: R`$$\frac{-4-15}{16}=-\frac{19}{16}$$` },
          ],
          explain: R`The rules work with just numbers: you don't need formulas for $f$ and $g$.`,
        },
        {
          q: R`At which <b>positive</b> $x$ is the tangent line to $y=x^3-3x^2$ parallel to the line $y=9x+1$?`,
          type: 'num', answer: '3',
          steps: [
            { title: 'Parallel means equal slope', html: R`Need $y'=9$.` },
            { title: 'Differentiate', html: R`$$y'=3x^2-6x$$` },
            { title: 'Solve', html: R`$$3x^2-6x-9=0\;\Rightarrow\;x^2-2x-3=0\;\Rightarrow\;(x-3)(x+1)=0$$` },
            { title: 'Choose', html: R`$x=3$ or $x=-1$; the positive one is $3$.` },
          ],
          explain: R`Set the derivative equal to the required slope and solve.`,
        },
        {
          q: R`Differentiate $y=\dfrac{xe^x}{1+x}$.`,
          type: 'expr', answer: 'e^x (x^2+x+1)/(1+x)^2', vars: ['x'], domain: [0.5, 3],
          steps: [
            { title: 'Plan', html: R`Quotient rule, and the numerator $xe^x$ needs the product rule.` },
            { title: 'Derivative of the top', html: R`$$(xe^x)'=e^x+xe^x=e^x(1+x)$$` },
            { title: 'Quotient rule', html: R`$$y'=\frac{e^x(1+x)(1+x)-xe^x\cdot1}{(1+x)^2}$$` },
            { title: 'Simplify', html: R`$$y'=\frac{e^x\big((1+x)^2-x\big)}{(1+x)^2}=\frac{e^x(x^2+x+1)}{(1+x)^2}$$` },
          ],
          explain: R`Rules nest: a product inside a quotient. Work from the outside in.`,
        },
      ],
    },
  ],
});

/* ===================================================================== */
CJ.addPractice('chain', {
  examples: [
    {
      variation: 'Power of a function',
      title: 'General power rule with a root',
      problem: R`Differentiate $y=\sqrt{x^2+4}$.`,
      steps: [
        R`Rewrite: $y=(x^2+4)^{1/2}$. Outer: $u^{1/2}$; inner: $u=x^2+4$.`,
        R`Outer derivative (inner left alone) times inner derivative: $$y'=\tfrac12(x^2+4)^{-1/2}\cdot2x$$`,
        R`$$y'=\frac{x}{\sqrt{x^2+4}}$$`,
      ],
      answer: R`$y'=\dfrac{x}{\sqrt{x^2+4}}$`,
    },
    {
      variation: 'Exponential',
      title: 'Exponentials with a function in the exponent',
      problem: R`Differentiate $y=e^{-x^2}$ and $y=2^{x^2}$.`,
      steps: [
        R`$\dfrac{d}{dx}e^{u}=e^{u}\cdot u'$: the exponential copies itself, then multiply by the exponent's derivative.`,
        R`$$\frac{d}{dx}e^{-x^2}=e^{-x^2}\cdot(-2x)=-2xe^{-x^2}$$`,
        R`For other bases, $\dfrac{d}{dx}a^u=a^u\ln a\cdot u'$: $$\frac{d}{dx}2^{x^2}=2^{x^2}\ln2\cdot2x$$`,
      ],
      answer: R`$-2xe^{-x^2}$ and $2x\ln2\cdot2^{x^2}$`,
    },
    {
      variation: 'ln (simplify first)',
      title: 'Using log laws before differentiating',
      problem: R`Differentiate $y=\ln\!\left(\dfrac{x^3}{x^2+1}\right)$.`,
      steps: [
        R`Log laws turn a quotient into a difference and powers into coefficients: $$y=3\ln x-\ln(x^2+1)$$`,
        R`$\dfrac{d}{dx}\ln u=\dfrac{u'}{u}$: $$y'=\frac3x-\frac{2x}{x^2+1}$$`,
        R`Much easier than applying the chain rule to the whole fraction, which would require the quotient rule inside.`,
      ],
      answer: R`$y'=\dfrac3x-\dfrac{2x}{x^2+1}$`,
    },
    {
      variation: 'Nested twice',
      title: 'A power of a trig function of a linear function',
      problem: R`Differentiate $y=\tan^2(3x)$.`,
      steps: [
        R`Three layers: $y=u^2$, $u=\tan v$, $v=3x$.`,
        R`Peel from outside in: $$\underbrace{2\tan(3x)}_{\text{square}}\cdot\underbrace{\sec^2(3x)}_{\tan}\cdot\underbrace{3}_{3x}$$`,
        R`$$y'=6\tan(3x)\sec^2(3x)$$`,
      ],
      answer: R`$y'=6\tan(3x)\sec^2(3x)$`,
    },
    {
      variation: 'With product rule',
      title: 'Chain rule inside a product',
      problem: R`Differentiate $y=x\sqrt{1-x^2}$.`,
      steps: [
        R`Product rule with $f=x$ and $g=\sqrt{1-x^2}$. The chain rule gives $g'=\dfrac{-2x}{2\sqrt{1-x^2}}=\dfrac{-x}{\sqrt{1-x^2}}$.`,
        R`$$y'=\sqrt{1-x^2}+x\cdot\frac{-x}{\sqrt{1-x^2}}$$`,
        R`Common denominator: $$y'=\frac{(1-x^2)-x^2}{\sqrt{1-x^2}}=\frac{1-2x^2}{\sqrt{1-x^2}}$$`,
      ],
      answer: R`$y'=\dfrac{1-2x^2}{\sqrt{1-x^2}}$`,
    },
    {
      variation: 'Implicit + product',
      title: 'Implicit differentiation with an xy term',
      problem: R`Find $\dfrac{dy}{dx}$ for $x^2y+y^3=10$, and the slope at $(1,2)$.`,
      steps: [
        R`Differentiate both sides in $x$. $x^2y$ is a product: $2xy+x^2y'$. And $y^3$ needs the chain rule: $3y^2y'$.`,
        R`$$2xy+x^2y'+3y^2y'=0$$`,
        R`Collect $y'$ terms: $$y'(x^2+3y^2)=-2xy\;\Rightarrow\;y'=\frac{-2xy}{x^2+3y^2}$$`,
        R`At $(1,2)$: $$y'=\frac{-4}{1+12}=-\frac{4}{13}$$`,
      ],
      answer: R`$y'=\dfrac{-2xy}{x^2+3y^2}$; slope $-\dfrac4{13}$`,
    },
    {
      variation: 'Inverse trig',
      title: 'Inverse trig with an inner function',
      problem: R`Differentiate $y=\arcsin(\sqrt x)$.`,
      steps: [
        R`$\dfrac{d}{dx}\arcsin u=\dfrac{u'}{\sqrt{1-u^2}}$ with $u=\sqrt x$, $u'=\dfrac1{2\sqrt x}$.`,
        R`$$y'=\frac{1}{\sqrt{1-x}}\cdot\frac{1}{2\sqrt x}$$`,
        R`$$y'=\frac{1}{2\sqrt{x(1-x)}}$$ valid for $0<x<1$.`,
      ],
      answer: R`$y'=\dfrac{1}{2\sqrt{x(1-x)}}$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Differentiate $y=\dfrac{1}{(2x+3)^3}$. Enter your answer in terms of $x$, e.g. <code>3x^2 + sin(x)</code>.`,
          type: 'expr', answer: '-6/(2x+3)^4', vars: ['x'], domain: [0, 3],
          steps: [
            { title: 'Rewrite', html: R`$$y=(2x+3)^{-3}$$` },
            { title: 'Outer × inner', html: R`$$y'=-3(2x+3)^{-4}\cdot2$$` },
            { title: 'Simplify', html: R`$$y'=-\frac{6}{(2x+3)^4}$$` },
          ],
          explain: R`Rewrite as a negative power, then use the general power rule. No quotient rule needed.`,
        },
        {
          q: R`Differentiate $y=\cos(4x^2)$.`,
          type: 'expr', answer: '-8x sin(4x^2)', vars: ['x'],
          steps: [
            { title: 'Layers', html: R`Outer $\cos u$, inner $u=4x^2$.` },
            { title: 'Outer derivative', html: R`$-\sin(4x^2)$, inner unchanged.` },
            { title: 'Times inner derivative', html: R`$$y'=-\sin(4x^2)\cdot8x=-8x\sin(4x^2)$$` },
          ],
          explain: R`Keep the inside intact when differentiating the outside.`,
        },
        {
          q: R`Differentiate $y=e^{x^2-3x}$.`,
          type: 'expr', answer: '(2x-3)e^(x^2-3x)', vars: ['x'], domain: [-1, 2],
          steps: [
            { title: 'Layers', html: R`Outer $e^u$, inner $u=x^2-3x$.` },
            { title: 'Exponential copies itself', html: R`$e^{x^2-3x}$` },
            { title: 'Times inner derivative', html: R`$$y'=(2x-3)e^{x^2-3x}$$` },
          ],
          explain: R`$(e^u)'=e^u\,u'$.`,
        },
        {
          q: R`Differentiate $y=\ln(x^2+5x)$.`,
          type: 'expr', answer: '(2x+5)/(x^2+5x)', vars: ['x'], domain: [0.5, 3],
          steps: [
            { title: 'Rule', html: R`$\dfrac{d}{dx}\ln u=\dfrac{u'}{u}$.` },
            { title: 'Inner derivative', html: R`$u=x^2+5x$, $u'=2x+5$.` },
            { title: 'Assemble', html: R`$$y'=\frac{2x+5}{x^2+5x}$$` },
          ],
          explain: R`Derivative of $\ln(\text{stuff})$ = (stuff)$'$ / stuff.`,
        },
        {
          q: R`Differentiate $y=x^3e^{-2x}$.`,
          type: 'expr', answer: '3x^2 e^(-2x) - 2x^3 e^(-2x)', vars: ['x'], domain: [-1, 2],
          steps: [
            { title: 'Product rule outside', html: R`$f=x^3$, $g=e^{-2x}$.` },
            { title: 'Chain rule for g', html: R`$g'=e^{-2x}\cdot(-2)=-2e^{-2x}$.` },
            { title: 'Assemble', html: R`$$y'=3x^2e^{-2x}-2x^3e^{-2x}=x^2e^{-2x}(3-2x)$$` },
          ],
          explain: R`Product rule for the structure; chain rule for each piece that has an inside.`,
        },
        {
          q: R`Find the slope of the tangent line to $x^2+xy+y^2=7$ at the point $(1,2)$.`,
          type: 'num', answer: '-4/5',
          steps: [
            { title: 'Differentiate implicitly', html: R`$$2x+(y+xy')+2yy'=0$$ ($xy$ needs the product rule.)` },
            { title: 'Solve for y′', html: R`$$y'(x+2y)=-(2x+y)\;\Rightarrow\;y'=-\frac{2x+y}{x+2y}$$` },
            { title: 'Evaluate at (1, 2)', html: R`$$y'=-\frac{2+2}{1+4}=-\frac45$$` },
          ],
          explain: R`Every $y$-term gets a $y'$ from the chain rule; $xy$ also needs the product rule.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`Differentiate $y=\left(\dfrac{x-1}{x+1}\right)^3$.`,
          type: 'expr', answer: '6(x-1)^2/(x+1)^4', vars: ['x'], domain: [0.5, 3],
          steps: [
            { title: 'Outer layer', html: R`$$y'=3\left(\frac{x-1}{x+1}\right)^2\cdot\frac{d}{dx}\left(\frac{x-1}{x+1}\right)$$` },
            { title: 'Inner (quotient rule)', html: R`$$\frac{(x+1)-(x-1)}{(x+1)^2}=\frac{2}{(x+1)^2}$$` },
            { title: 'Combine', html: R`$$y'=3\frac{(x-1)^2}{(x+1)^2}\cdot\frac{2}{(x+1)^2}=\frac{6(x-1)^2}{(x+1)^4}$$` },
          ],
          explain: R`Chain rule outside, quotient rule inside.`,
        },
        {
          q: R`Use logarithmic differentiation to find $\dfrac{dy}{dx}$ for $y=x^{\sin x}$ ($x>0$).`,
          type: 'expr', answer: 'x^sin(x) (cos(x) ln(x) + sin(x)/x)', vars: ['x'], domain: [0.5, 3],
          steps: [
            { title: 'Why logs', html: R`A variable base <i>and</i> a variable exponent: neither the power rule nor the exponential rule applies.` },
            { title: 'Take ln', html: R`$$\ln y=\sin x\ln x$$` },
            { title: 'Differentiate implicitly', html: R`$$\frac{y'}{y}=\cos x\ln x+\frac{\sin x}{x}$$` },
            { title: 'Solve', html: R`$$y'=x^{\sin x}\left(\cos x\ln x+\frac{\sin x}{x}\right)$$` },
          ],
          explain: R`$\ln$ brings exponents down, turning a hard power into a product.`,
        },
        {
          q: R`Find $\dfrac{dy}{dx}$ at $(0,1)$ for the curve $e^y+xy=e$. Give an exact value or a decimal.`,
          type: 'num', answer: '-1/e',
          steps: [
            { title: 'Check the point', html: R`$e^1+0=e$. ✓` },
            { title: 'Differentiate', html: R`$$e^yy'+(y+xy')=0$$` },
            { title: 'Solve for y′', html: R`$$y'(e^y+x)=-y\;\Rightarrow\;y'=\frac{-y}{e^y+x}$$` },
            { title: 'Evaluate', html: R`$$y'=\frac{-1}{e+0}=-\frac1e\approx-0.368$$` },
          ],
          explain: R`$\dfrac{d}{dx}e^y=e^y\,y'$: the chain rule applies to $y$ as an inner function of $x$.`,
        },
        {
          q: R`Let $h(x)=f(g(x))$ where $g(1)=2$, $g'(1)=-3$, $f(2)=5$, $f'(2)=4$. Find $h'(1)$.`,
          type: 'num', answer: '-12',
          steps: [
            { title: 'Chain rule', html: R`$$h'(x)=f'(g(x))\cdot g'(x)$$` },
            { title: 'Evaluate the inside first', html: R`$g(1)=2$, so we need $f'(2)=4$ (not $f'(1)$).` },
            { title: 'Multiply', html: R`$$h'(1)=f'(2)\cdot g'(1)=4\cdot(-3)=-12$$` },
          ],
          explain: R`The outer derivative is evaluated at the inner function's value. $f(2)=5$ is a distractor.`,
        },
      ],
    },
  ],
});
