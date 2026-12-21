/* Origin stories for Calculus I: where each idea came from, and why the modern method won. */

/* ------------------------------------------------------------------ functions */
import { CJ, R } from '../core.js';

CJ.addOrigin('functions', {
  title: 'From Curves to Functions',
  era: 'c. 1350 – 1837',
  question: R`Before there were formulas like $y=x^2$, how could anyone describe one quantity <i>depending on</i> another, such as distance depending on time or temperature depending on height?`,
  chapters: [
    {
      year: 'c. 1350',
      title: 'Oresme draws a quantity',
      html: R`The French scholar Nicole Oresme pictured a changing quality, such as the speed of a moving body, as a figure: time runs along a base line, and the "intensity" at each instant is drawn as a vertical segment above it. A uniformly increasing speed becomes a triangle, and its area represents the distance covered. This is recognizably a graph, nearly three centuries before coordinates.`,
      limitation: R`Oresme had no algebra to go with the pictures, so each figure had to be reasoned about geometrically, one case at a time.`,
    },
    {
      year: '1637',
      person: 'descartes',
      title: 'Curves become equations',
      html: R`In <i>La Géométrie</i>, Descartes attached numbers to points and turned curves into equations in $x$ and $y$. Fermat reached the same idea independently around the same time. Suddenly a parabola was not just a conic section cut from a cone; it was $y=x^2$, and algebra could answer geometric questions.`,
      limitation: R`The central object was still the <i>curve</i>. Descartes even excluded "mechanical" curves such as spirals that could not be written as polynomial equations.`,
    },
    {
      year: '1692 – 1718',
      person: 'leibniz',
      title: 'A name: "function"',
      html: R`Leibniz began using the Latin word <i>functio</i> in the 1690s for quantities tied to a curve, such as its tangent length or ordinate, in correspondence and papers with Johann Bernoulli. In 1718 Bernoulli gave an early explicit definition: a function of a variable is a quantity built from that variable and constants in any way.`,
      limitation: R`"Built in any way" still meant "built by a formula." Nobody yet imagined a function that no formula could describe.`,
    },
    {
      year: '1748',
      person: 'euler',
      title: 'The function takes center stage',
      html: R`Euler's <i>Introductio in analysin infinitorum</i> made the function, not the curve, the main subject of analysis: an "analytic expression" in a variable. He sorted functions into algebraic and transcendental, treated $e^x$, $\ln x$, and $\sin x$ as functions in their own right, and called a function "continuous" if a single expression described it everywhere.`,
      limitation: R`The vibrating-string debate of the 1750s exposed the weakness: a plucked string has a corner-shaped starting position given by two different formulas. Was that a legitimate function? Euler's definition could not say cleanly.`,
    },
    {
      year: '1837',
      title: 'Dirichlet: any rule will do',
      html: R`Spurred by Fourier's work on heat (1822), which represented wildly different shapes by trigonometric series, Peter Gustav Lejeune Dirichlet adopted the modern view: $y$ is a function of $x$ if each $x$ in an interval is assigned a definite $y$, no matter how the assignment is made. He also studied a function equal to one value on rationals and another on irrationals, a "function" no one could draw.`,
    },
  ],
  compare: {
    title: 'Why the "rule" definition won',
    methods: [
      { name: 'Function as curve', era: '1630s', pros: [R`Visual and intuitive`, R`Connects directly to geometry problems`], cons: [R`Ties the idea to drawing`, R`Hard to compose, invert, or reason about algebraically`] },
      { name: 'Function as formula', era: 'Euler, 1748', pros: [R`Allows symbolic computation`, R`Treats $\sin$, $e^x$, $\ln$ as objects you can combine`], cons: [R`Depends on how you write it: $|x|$ and $\sqrt{x^2}$ are the same function`, R`Cannot handle piecewise or data-defined relationships cleanly`] },
      { name: 'Function as rule (mapping)', era: 'Dirichlet, 1837', pros: [R`Covers formulas, pieces, tables, and data alike`, R`Domain and range become precise`], cons: [R`Allows "monsters" that break intuition`, R`Needs extra conditions (continuity, differentiability) to say anything useful`] },
    ],
    verdict: R`The rule definition is what you learned in this lesson: an input, one output. It won because it is the most general and it separates the <i>object</i> from the <i>way it is written</i>. The price, a zoo of strange functions, is exactly why calculus later needed careful definitions of limits and continuity.`,
  },
  quiz: {
    q: R`Who first used the word "function" in roughly its mathematical sense?`,
    choices: [R`Leonhard Euler`, R`Gottfried Leibniz`, R`René Descartes`],
    answer: 1,
    explain: R`Leibniz introduced the term in the 1690s. Euler came later and made functions central, popularizing the notation $f(x)$.`,
  },
});

/* ------------------------------------------------------------------ limits */
CJ.addOrigin('limits', {
  title: 'Taming the Infinitely Small',
  era: 'c. 450 BC – 1870s',
  question: R`Speed is distance divided by time. But what is the speed at a single <i>instant</i>, when both distance and time are zero? How do you talk about a value you approach but never reach without dividing by zero?`,
  chapters: [
    {
      year: 'c. 450 BC',
      person: 'zeno',
      title: 'The paradoxes',
      html: R`Zeno's arguments (the runner who must first cover half the distance, Achilles and the tortoise, the arrow that is motionless at every instant) made infinite division look self-contradictory. Greek mathematicians responded by avoiding completed infinities altogether.`,
      limitation: R`Avoiding the infinite was safe but costly: it ruled out ever saying "the value at the end of an infinite process."`,
    },
    {
      year: 'c. 370 – 250 BC',
      person: 'archimedes',
      title: 'Proof by squeezing',
      html: R`Eudoxus and then Archimedes developed an airtight workaround. To show an area equals $A$, prove it cannot be more than $A$ (that leads to a contradiction) and cannot be less (another contradiction). Inner and outer approximations get as close as you like, so only $A$ is left. Hidden inside this "double contradiction" is the logic of the modern limit.`,
      limitation: R`You had to already know the answer $A$ before you could prove it, and each new shape demanded a fresh, long argument.`,
    },
    {
      year: '1665 – 1734',
      person: 'newton',
      title: 'Infinitesimals, and a bishop objects',
      html: R`Newton spoke of "ultimate ratios" of vanishing quantities; Leibniz worked with infinitely small differentials $dx$. Both methods produced correct answers astonishingly fast. But in <i>The Analyst</i> (1734), Bishop George Berkeley pointed out the logical gap: an increment is treated as nonzero so you can divide by it, then as zero so you can throw it away.`,
      limitation: R`Nobody could say what an infinitesimal actually <i>was</i>. The answers were right, but the reasoning was not a proof.`,
    },
    {
      year: '1754 – 1821',
      person: 'cauchy',
      title: 'Limits become the foundation',
      html: R`Jean d'Alembert argued in the <i>Encyclopédie</i> (around 1754) that the limit, not the infinitesimal, should be the basic idea. Cauchy carried it out in his <i>Cours d'analyse</i> (1821): a limit is the value a variable quantity approaches "indefinitely," so that the difference becomes as small as one wishes. In his proofs he increasingly worked with explicit small quantities, essentially $\varepsilon$ and $\delta$.`,
      limitation: R`Cauchy's wording still talked about quantities "moving" toward a value, and a few of his theorems were stated too broadly and later needed correction.`,
    },
    {
      year: '1850s – 1870s',
      person: 'weierstrass',
      title: 'Epsilon and delta',
      html: R`In his Berlin lectures, Weierstrass stripped out all motion: $\lim_{x\to a}f(x)=L$ means that for every $\varepsilon>0$ there is a $\delta>0$ such that $0<|x-a|<\delta$ guarantees $|f(x)-L|<\varepsilon$. No moving points, no infinitely small numbers, just inequalities. His students, including Eduard Heine, spread the approach in print.`,
    },
  ],
  compare: {
    title: 'Why ε–δ replaced infinitesimals',
    methods: [
      { name: 'Infinitesimals', era: 'Leibniz, 1680s', pros: [R`Fast and intuitive: $dy/dx$ really looks like a ratio`, R`Great for discovering results`], cons: [R`No consistent definition at the time`, R`Easy to get wrong answers with infinite series and strange functions`] },
      { name: 'Ultimate ratios / fluxions', era: 'Newton, 1680s', pros: [R`Grounded in motion, natural for physics`], cons: [R`Same logical gap Berkeley attacked`, R`Notation was clumsy for complicated expressions`] },
      { name: 'ε–δ limits', era: 'Cauchy → Weierstrass', pros: [R`Uses only real numbers and inequalities`, R`Every step can be checked; settles hard cases like $\sin(1/x)$`], cons: [R`Abstract and slower to learn`, R`Not how most people discover results`] },
    ],
    verdict: R`Infinitesimals were how calculus was discovered; ε–δ is how it was secured. By about 1900 the limit-based approach was standard because it made calculus provable using ordinary numbers. (In the 1960s Abraham Robinson showed infinitesimals can also be made rigorous, but limits had long since become the common language.)`,
  },
  quiz: {
    q: R`What was the core of Berkeley's 1734 objection to calculus?`,
    choices: [R`Its answers disagreed with experiment`, R`It treated an increment as nonzero, then as zero, in the same argument`, R`It relied on Greek geometry instead of algebra`],
    answer: 1,
    explain: R`Berkeley did not dispute the results. He attacked the logic: dividing by $o$ and then setting $o=0$. Limits were the eventual answer to his challenge.`,
  },
});

/* ------------------------------------------------------------------ continuity */
CJ.addOrigin('continuity', {
  title: 'What Does "Unbroken" Mean?',
  era: '1748 – 1872',
  question: R`Everyone "knows" a curve that starts below a line and ends above it must cross it. Can that be proved, and what exactly does "no breaks" mean?`,
  chapters: [
    {
      year: '1748',
      person: 'euler',
      title: 'Continuous = one formula',
      html: R`For Euler, a function was "continuous" if a single analytic expression described it, and "discontinuous" if it was stitched together from different formulas, even if the graph had no gap. This was about the <i>formula</i>, not the picture.`,
      limitation: R`$|x|$ is "discontinuous" written piecewise but "continuous" written as $\sqrt{x^2}$. A definition that depends on notation cannot be right.`,
    },
    {
      year: '1817',
      title: 'Bolzano: prove the obvious',
      html: R`The Prague priest-mathematician Bernard Bolzano published a "purely analytic proof" that a continuous function taking values of opposite sign has a root in between. He insisted the proof should use no geometric intuition, and he defined continuity much as we do: $f(x+\omega)-f(x)$ can be made as small as you like by taking $\omega$ small enough.`,
      limitation: R`Published in Prague and little read, Bolzano's work had small influence at first and was largely rediscovered decades later.`,
    },
    {
      year: '1821',
      person: 'cauchy',
      title: 'Small change in, small change out',
      html: R`Cauchy's <i>Cours d'analyse</i> defined $f$ as continuous when an infinitely small increase in $x$ always produces an infinitely small increase in $f(x)$, and proved the Intermediate Value Theorem by repeatedly subdividing the interval, the same idea as the bisection in this lesson's visualization.`,
      limitation: R`Cauchy also "proved" that a convergent sum of continuous functions is continuous. Niels Abel pointed out a counterexample in 1826, showing that intuition about continuity was still slippery.`,
    },
    {
      year: '1872',
      title: 'Dedekind finds the hidden assumption',
      html: R`Richard Dedekind noticed that every IVT proof secretly assumed the number line has no gaps. Over the rational numbers the theorem fails: $f(x)=x^2-2$ is negative at 1 and positive at 2, yet no rational $c$ makes it zero. His "cuts" (1872) built the real numbers so that the gap-free property, called completeness, is guaranteed.`,
    },
    {
      year: '1872',
      person: 'weierstrass',
      title: 'Monsters force precision',
      html: R`André-Marie Ampère had tried in 1806 to prove that continuous functions are differentiable except at isolated points. Weierstrass's everywhere-continuous, nowhere-differentiable function demolished that hope. With the ε–δ definition of continuity, such surprises could be handled by proof instead of by intuition.`,
    },
  ],
  compare: {
    title: 'Three ideas of "continuous"',
    methods: [
      { name: '"One formula"', era: 'Euler, 1748', pros: [R`Easy to check by looking at the expression`], cons: [R`Depends on how a function is written`, R`Disagrees with the graph`] },
      { name: '"Draw without lifting the pen"', era: 'Intuition', pros: [R`Instant mental picture`, R`Right for most everyday functions`], cons: [R`Cannot be used in a proof`, R`Fails for functions no one can draw, like Weierstrass's`] },
      { name: R`Limit definition: $\lim_{x\to a}f(x)=f(a)$`, era: 'Bolzano, Cauchy, Weierstrass', pros: [R`Precise and checkable at each point`, R`Makes the IVT and EVT provable`], cons: [R`Requires limits and the completeness of the reals`] },
    ],
    verdict: R`We teach "limit equals value" because it is the only version that is both precise and matches the graph. Keep the pen picture for intuition, but when you check a piecewise boundary, you are doing exactly what Bolzano and Cauchy insisted on.`,
  },
  quiz: {
    q: R`Dedekind's 1872 work showed the Intermediate Value Theorem quietly depends on what?`,
    choices: [R`The function being a polynomial`, R`The real number line having no gaps (completeness)`, R`The function being differentiable`],
    answer: 1,
    explain: R`Over the rationals, $x^2-2$ changes sign on $[1,2]$ but never equals 0. The IVT needs the reals' completeness.`,
  },
});

/* ------------------------------------------------------------------ derivative */
CJ.addOrigin('derivative', {
  title: 'The Tangent Problem',
  era: 'c. 1630 – 1870s',
  question: R`How do you find the line that just touches a curve at one point, or the speed of a body at a single instant, when "rise over run" needs two points?`,
  chapters: [
    {
      year: '1630s',
      person: 'fermat',
      title: 'Adequality',
      html: R`To split a length $b$ into two parts with the largest product, Fermat compared $x(b-x)$ with $(x+e)(b-x-e)$, treated them as "adequal," cancelled, divided by $e$, and then dropped the leftover $e$: $b-2x=0$, so $x=b/2$. He adapted the trick to tangents too. Around the same time, Descartes found tangents by a heavier algebraic method based on circles touching the curve.`,
      limitation: R`A recipe that worked, with no explanation of why you could divide by $e$ and then pretend $e=0$.`,
    },
    {
      year: '1670',
      person: 'barrow',
      title: 'The characteristic triangle',
      html: R`In his <i>Lectiones Geometricae</i>, Isaac Barrow studied a tiny triangle at a point of the curve, with sides a small change in $x$, a small change in $y$, and a piece of the curve. As the triangle shrinks, it becomes similar to the triangle formed by the tangent line. That shrinking triangle is today's secant slope $\dfrac{\Delta y}{\Delta x}$.`,
      limitation: R`Barrow wrote everything as geometry. Each curve still needed its own argument.`,
    },
    {
      year: '1665 – 1671',
      person: 'newton',
      title: 'Fluxions',
      html: R`Newton treated every quantity as "flowing" in time. In a tiny moment $o$, $x$ becomes $x+\dot{x}o$ and $y$ becomes $y+\dot{y}o$. Substituting into the curve's equation, dividing by $o$, and dropping terms still containing $o$ gives the ratio $\dot{y}/\dot{x}$: the slope. With his binomial series he could do this for a huge family of curves at once.`,
      limitation: R`Newton circulated his work privately for years and published it only much later, so the method spread slowly. His dot notation also became hard to read for repeated or composite rates.`,
    },
    {
      year: '1684',
      person: 'leibniz',
      title: 'Differentials',
      html: R`Leibniz published first. His $dx$ and $dy$ were infinitely small differences, and the slope was literally their quotient $\dfrac{dy}{dx}$. The real breakthrough was the <i>algorithm</i>: a short list of rules let anyone differentiate sums, products, quotients, and powers without drawing a single triangle.`,
      limitation: R`Like Newton's moments, Leibniz's differentials had no rigorous definition, the gap Berkeley would attack in 1734.`,
    },
    {
      year: '1823 – 1870s',
      person: 'cauchy',
      title: 'The derivative as a limit',
      html: R`In his 1823 <i>Résumé</i>, Cauchy defined the derivative as the limit of the difference quotient $\dfrac{f(x+h)-f(x)}{h}$ as $h\to0$, exactly the definition in this lesson. Weierstrass's ε–δ limits then made it fully rigorous. The tangent line became the limit of secant lines, and Fermat's "drop the $e$" finally had a justification.`,
    },
  ],
  compare: {
    title: "Whose notation? Newton's dots vs Leibniz's d vs Lagrange's prime",
    methods: [
      { name: R`Newton's fluxions $\dot{y}$`, era: '1660s', pros: [R`Compact for rates in time`, R`Still standard in physics: $\dot{x}$ for velocity`], cons: [R`Hides the variable you differentiate with respect to`, R`Chain rule and substitutions are invisible`] },
      { name: R`Leibniz's $\dfrac{dy}{dx}$`, era: '1684', pros: [R`Shows both variables`, R`Chain rule and substitution look like fraction algebra: $\dfrac{dy}{du}\dfrac{du}{dx}$`], cons: [R`Tempts you to treat it as a true fraction where that fails`] },
      { name: "Lagrange's $f'(x)$", era: '1797', pros: [R`Clean when the function has a name`, R`Easy to write $f'(3)$ or $f''$`], cons: [R`Silent about the variable in multi-variable settings`] },
    ],
    verdict: R`Leibniz's notation won the 18th century because it computes for you. In Britain, loyalty to Newton's dots lasted until Cambridge's Analytical Society (founded 1812 by Babbage, Herschel, Peacock and others) campaigned for the continental "d." Today we use all three: $\dfrac{dy}{dx}$ for calculation, $f'$ for functions, dots for time in physics.`,
  },
  quiz: {
    q: R`Who published the first account of differential calculus?`,
    choices: [R`Isaac Newton, in the <i>Principia</i> (1687)`, R`Pierre de Fermat, in the 1630s`, R`Gottfried Leibniz, in 1684`],
    answer: 2,
    explain: R`Newton's fluxions came first (1665–66) but stayed unpublished for decades; Leibniz's <i>Nova Methodus</i> appeared in 1684. The priority dispute that followed was bitter.`,
  },
});

/* ------------------------------------------------------------------ rules */
CJ.addOrigin('rules', {
  title: 'Rules That Compute for You',
  era: '1665 – 1797',
  question: R`Fermat and Barrow needed a fresh, clever argument for every curve. Could finding a derivative become as mechanical as long multiplication?`,
  chapters: [
    {
      year: 'c. 1665',
      person: 'newton',
      title: 'The binomial key',
      html: R`Newton discovered that $(1+x)^r$ can be expanded as an infinite series for <i>any</i> exponent $r$, including fractions and negatives. This gave him the power rule for $x^r$ in one stroke and let him differentiate roots and reciprocals, not just polynomials. His 1669 manuscript <i>De analysi</i> showed it off.`,
      limitation: R`It circulated only among a few correspondents, so few people could learn the method.`,
    },
    {
      year: '1675 – 1684',
      person: 'leibniz',
      title: 'Finding the product rule',
      html: R`Leibniz's private notes from around 1675 show him testing whether $d(xy)$ might simply be $dx\,dy$, and finding that it is not. Working with $(x+dx)(y+dy)-xy=x\,dy+y\,dx+dx\,dy$ and discarding the doubly small $dx\,dy$, he arrived at $d(xy)=x\,dy+y\,dx$. In 1684 he published the sum, product, quotient, and power rules as a compact algorithm.`,
      limitation: R`The 1684 paper was terse and full of misprints; even talented readers struggled to follow it.`,
    },
    {
      year: '1696',
      person: 'lhopital',
      title: 'The first textbook',
      html: R`The Marquis de l'Hôpital paid Johann Bernoulli for private lessons and turned them into <i>Analyse des infiniment petits</i>, the first textbook of differential calculus. It laid out the rules with worked problems on tangents, maxima, and inflection points, and it taught a generation of Europe how to compute.`,
      limitation: R`It covered algebraic curves; exponential, logarithmic, and trig functions were not yet handled as functions with standard derivatives.`,
    },
    {
      year: '1748 – 1755',
      person: 'euler',
      title: 'Derivatives of everything',
      html: R`Euler treated $e^x$, $\ln x$, $\sin x$ and $\cos x$ as functions and worked out their derivatives systematically, collected in his <i>Institutiones calculi differentialis</i> (1755). The trig rules you learned, such as $\dfrac{d}{dx}\sin x=\cos x$, rely on measuring angles in radians, the convention that makes these rules clean.`,
    },
    {
      year: '1797',
      person: 'lagrange',
      title: 'The "derived function"',
      html: R`Lagrange introduced the notation $f'(x)$, $f''(x)$ and called $f'$ the <i>fonction dérivée</i>, the function derived from $f$. That is the origin of the English word "derivative": not just a slope at one point, but a new function in its own right.`,
    },
  ],
  compare: {
    title: 'Why rules beat first principles',
    methods: [
      { name: 'Geometric construction', era: 'Fermat, Barrow', pros: [R`Gives real insight into each curve`], cons: [R`A new argument for every curve`, R`Very hard for products and compositions`] },
      { name: 'Limit definition every time', era: 'Cauchy, 1823', pros: [R`Rigorous and always available`, R`How you prove the rules`], cons: [R`Slow: try $\dfrac{d}{dx}\dfrac{x^3\sin x}{e^x+1}$ from the definition`] },
      { name: 'Rule-based algorithm', era: 'Leibniz → Euler', pros: [R`Fast, mechanical, hard to get wrong`, R`A handful of rules covers almost every formula`], cons: [R`Easy to apply without understanding`] },
    ],
    verdict: R`The rules are each proved once from the limit definition, then used forever. That is the whole point of calculus as a <i>calculus</i>: a system of symbols that does the work. Knowing the definition tells you why the rules are true; knowing the rules lets you actually finish problems.`,
  },
  quiz: {
    q: R`L'Hôpital's 1696 book, the first calculus textbook, was largely based on lessons from whom?`,
    choices: [R`Isaac Newton`, R`Johann Bernoulli`, R`Leonhard Euler`],
    answer: 1,
    explain: R`L'Hôpital paid Johann Bernoulli for lessons and the right to use his discoveries, including the limit rule that now bears l'Hôpital's name.`,
  },
});

/* ------------------------------------------------------------------ chain */
CJ.addOrigin('chain', {
  title: 'Functions Inside Functions',
  era: '1637 – 1870s',
  question: R`How do you find tangents to curves like $x^3+y^3=6xy$ that cannot be solved for $y$, or differentiate $\sqrt{1+x^2}$, a function nested inside another?`,
  chapters: [
    {
      year: '1637',
      person: 'descartes',
      title: 'Tangents by double roots',
      html: R`Descartes found the normal to a curve by drawing a circle centered on the axis and demanding that it meet the curve in a "double" point. That gives a polynomial condition with a repeated root. It worked for implicit curves, but the algebra grew enormous even for modest equations.`,
      limitation: R`Practical only for low-degree algebraic curves; hopeless for roots of roots or trig functions.`,
    },
    {
      year: '1650s – 1673',
      title: 'Sluse and Hudde: a tangent rule',
      html: R`René-François de Sluse and Johannes Hudde found mechanical rules for the tangent to any polynomial curve $F(x,y)=0$: multiply each term by its power of $y$ (or of $x$) and compare. Sluse's rule, published in 1673, is in effect implicit differentiation for polynomials.`,
      limitation: R`Restricted to polynomial equations. Change the curve to include $\sqrt{\ }$ or $\sin$ and the rule says nothing.`,
    },
    {
      year: '1670s',
      person: 'leibniz',
      title: 'Substitute and multiply',
      html: R`In his manuscripts, Leibniz handled nested expressions by substitution: to differentiate $\sqrt{a+bz+cz^2}$, set $x=a+bz+cz^2$, differentiate $\sqrt{x}$, then multiply by $dx$ in terms of $dz$. Applying $d$ to both sides of an equation in $x$ and $y$ gives implicit differentiation for any curve. Unlike Sluse's rule, it did not care whether the equation was polynomial.`,
    },
    {
      year: '1797',
      person: 'lagrange',
      title: 'Chain rule for named functions',
      html: R`With his prime notation, Lagrange expressed the rule as we often write it: the derivative of $f(g(x))$ is $f'(g(x))\,g'(x)$. Cauchy later proved it from the limit definition in his 1823 lectures, and the careful proof needs a small trick in case $g$ takes the same value repeatedly near the point.`,
    },
    {
      year: '1830s – 1870s',
      person: 'cauchy',
      title: 'When is implicit allowed?',
      html: R`Implicit differentiation assumes the curve really <i>is</i> locally the graph of some function $y(x)$. Cauchy proved early versions of the implicit function theorem, and Ulisse Dini gave the real-variable form in the 1870s: if $\partial F/\partial y\ne0$ at a point, a smooth $y(x)$ exists nearby. At points where the tangent is vertical, it can fail, which is why $\dfrac{dy}{dx}$ blows up there.`,
    },
  ],
  compare: {
    title: 'Why the chain rule and implicit differentiation won',
    methods: [
      { name: 'Solve for $y$ first', era: 'Always tempting', pros: [R`Gives an explicit formula`], cons: [R`Often impossible (the folium) or ugly (cubic formulas)`] },
      { name: "Sluse/Hudde tangent rules", era: '1650s – 1670s', pros: [R`Mechanical, fast for polynomials`], cons: [R`Only polynomial curves`, R`A rule about tangents, not a general derivative tool`] },
      { name: 'Chain rule + implicit differentiation', era: 'Leibniz → Cauchy', pros: [R`Works for any differentiable expression, nested to any depth`, R`Leibniz notation makes it look like cancelling fractions`], cons: [R`Answer involves both $x$ and $y$`, R`Needs care where the curve is not locally a function`] },
    ],
    verdict: R`The chain rule is the reason calculus scales: every complicated function is built by composing simple ones, and the chain rule turns that structure into derivatives automatically. Implicit differentiation is just the chain rule applied to $y$, and it frees you from ever needing to solve for $y$.`,
  },
  quiz: {
    q: R`What was the main limitation of Sluse's 1673 tangent rule?`,
    choices: [R`It only worked for polynomial equations`, R`It only worked for straight lines`, R`It gave only approximate slopes`],
    answer: 0,
    explain: R`Sluse's rule is implicit differentiation for polynomials. Leibniz's differentials extended the same idea to any differentiable expression.`,
  },
});

/* ------------------------------------------------------------------ related rates */
CJ.addOrigin('related-rates', {
  title: 'Quantities That Flow',
  era: 'c. 1350 – 1750',
  question: R`When two quantities are tied together (the base and top of a sliding ladder, a planet's distance and its speed), how does the rate of one control the rate of the other?`,
  chapters: [
    {
      year: 'c. 1330 – 1360',
      title: 'The Oxford Calculators',
      html: R`Scholars at Merton College, Oxford, studied "uniformly difform" motion, which we call constant acceleration. They proved the <b>mean speed theorem</b>: a body speeding up uniformly covers the same distance as one moving steadily at its average speed. Nicole Oresme gave a picture proof using the area of a triangle.`,
      limitation: R`Purely verbal and geometric reasoning, with no way to handle rates that change irregularly.`,
    },
    {
      year: '1638',
      title: 'Galileo: distance grows like time squared',
      html: R`In <i>Two New Sciences</i>, Galileo Galilei argued that falling bodies accelerate uniformly, so distance fallen is proportional to the square of the time. He supported this with inclined-plane experiments. Two linked quantities, distance and time, with a precise relationship between their rates.`,
      limitation: R`Galileo worked with ratios and proportions, case by case. There was no general machine for "rate of change of anything."`,
    },
    {
      year: '1665 – 1671',
      person: 'newton',
      title: 'Fluents and fluxions',
      html: R`Newton made time the universal independent variable. Every quantity is a fluent; its fluxion is its rate. His <i>Method of Fluxions</i> posed the two master problems of calculus: given a relation among fluents, find the relation among fluxions (related rates), and the reverse (integration). From $x^2+y^2=L^2$ you get $2x\dot{x}+2y\dot{y}=0$, the ladder problem in one line.`,
      limitation: R`Written in 1671, the treatise was published only in 1736, after his death. And in the <i>Principia</i> (1687), Newton presented his physics in classical geometric language, hiding the fluxional method.`,
    },
    {
      year: '1684 – 1690s',
      person: 'leibniz',
      title: 'Rates without time',
      html: R`In Leibniz's calculus, any variable can play the role of time. Rates relate through $\dfrac{dy}{dt}=\dfrac{dy}{dx}\cdot\dfrac{dx}{dt}$, which the notation makes almost self-evident. Continental mathematicians such as the Bernoullis used it to solve mechanics problems (falling chains, pendulums, sliding beads) that were awkward in the geometric style.`,
    },
    {
      year: '1750',
      person: 'euler',
      title: 'Physics as rates',
      html: R`Euler wrote Newton's second law in the form we now use, as equations relating forces to the second derivatives of coordinates along fixed axes. With this, mechanics became a matter of writing down relations between quantities and differentiating: related rates on a grand scale.`,
    },
  ],
  compare: {
    title: 'Why "differentiate the relation" won',
    methods: [
      { name: 'Geometric proportions', era: 'Galileo, Principia', pros: [R`Rigorous in the classical sense`, R`Visual`], cons: [R`A new argument for every situation`, R`Hard to extend to three or more linked quantities`] },
      { name: "Newton's fluxions", era: '1670s', pros: [R`Exactly the right idea: differentiate the relation in time`], cons: [R`Dot notation hides which variable is changing`, R`Unpublished for decades`] },
      { name: "Leibniz's differentials + chain rule", era: '1680s →', pros: [R`Works with any variable as "time"`, R`Chain rule makes the bookkeeping automatic`], cons: [R`Easy to forget a $\dfrac{dx}{dt}$ factor if you rush`] },
    ],
    verdict: R`The modern recipe (write the relation, differentiate both sides with respect to $t$, then substitute numbers) is Newton's idea in Leibniz's notation. Substituting numbers <i>after</i> differentiating is the key habit: the relation holds for all time, but the numbers hold only at one instant.`,
  },
  quiz: {
    q: R`In Newton's language, what is a "fluxion"?`,
    choices: [R`A quantity that changes in time`, R`The rate at which a quantity changes`, R`An infinitely small piece of time`],
    answer: 1,
    explain: R`The changing quantity is the <i>fluent</i>; its rate of flow is the <i>fluxion</i>, written $\dot{x}$. Newton called an infinitely small increment of time a "moment."`,
  },
});

/* ------------------------------------------------------------------ shape */
CJ.addOrigin('shape', {
  title: 'Reading a Curve From Its Derivatives',
  era: '1691 – 1870s',
  question: R`You can compute $f$ and $f'$ at a few points. How can you be sure what the curve does <i>between</i> them, and why should $f'=0$ everywhere force $f$ to be constant?`,
  chapters: [
    {
      year: '1691',
      title: "Rolle's theorem, from a critic",
      html: R`Michel Rolle, a member of the Paris Academy and an outspoken critic of the new infinitesimal calculus, stated a result about polynomials: between two roots of a polynomial lies a root of a related polynomial (what we would call its derivative). He used it as an algebraic tool for locating roots.`,
      limitation: R`It was a statement about polynomials, proved algebraically. Nobody yet saw it as a general fact about smooth curves.`,
    },
    {
      year: '1696',
      person: 'lhopital',
      title: 'Inflection points and second differences',
      html: R`L'Hôpital's textbook treated maxima and minima by setting $dy=0$, and studied <i>points d'inflexion</i> where a curve switches the way it bends, using second differentials. The vocabulary of curve sketching (maximum, minimum, inflection) was in print within a dozen years of Leibniz's first paper.`,
      limitation: R`The tests were justified by infinitesimal pictures, not proofs, and odd cases (like $f'=0$ at a non-extremum) were handled loosely.`,
    },
    {
      year: '1797',
      person: 'lagrange',
      title: 'The Mean Value Theorem appears',
      html: R`In his <i>Théorie des fonctions analytiques</i>, Lagrange stated that $f(b)-f(a)=f'(c)(b-a)$ for some $c$ between $a$ and $b$, and used it to bound the error of Taylor approximations. He hoped to build all of calculus on power series, avoiding infinitesimals and limits.`,
      limitation: R`His foundation assumed every function has a power series, which turned out to be false.`,
    },
    {
      year: '1823',
      person: 'cauchy',
      title: 'Bounds instead of series',
      html: R`Cauchy's lectures put the MVT at the center of rigorous calculus. He proved inequalities like "if $m\le f'\le M$ on $[a,b]$, then $f(b)-f(a)$ lies between $m(b-a)$ and $M(b-a)$," and from them the facts you use to sketch curves: $f'>0$ means increasing, $f'=0$ on an interval means constant. He also proved a generalized MVT for two functions.`,
      limitation: R`His proofs needed $f'$ to be continuous, an extra hypothesis the modern proof drops.`,
    },
    {
      year: '1860s – 1870s',
      person: 'weierstrass',
      title: 'The modern chain of proof',
      html: R`Weierstrass's lectures established the Extreme Value Theorem: a continuous function on a closed interval attains a maximum and a minimum. With that, Rolle's theorem has a short proof (the max or min is inside, where $f'=0$), and the MVT follows by tilting Rolle's picture. Versions of this proof were circulating by the late 1860s; it is the one in textbooks today.`,
    },
  ],
  compare: {
    title: 'How to justify "f′ > 0 means increasing"',
    methods: [
      { name: 'Infinitesimal intuition', era: "l'Hôpital, 1696", pros: [R`Immediate: tiny step up means going up`], cons: [R`Not a proof`, R`Fails to warn you about special cases`] },
      { name: 'Power series', era: 'Lagrange, 1797', pros: [R`Algebraic and elegant`], cons: [R`Assumes every function has a series, which is false`] },
      { name: 'EVT → Rolle → MVT', era: 'Cauchy → Weierstrass', pros: [R`Needs only continuity and differentiability`, R`One theorem gives every curve-sketching test`], cons: [R`Rests on the completeness of the real numbers`] },
    ],
    verdict: R`The MVT is the bridge from <i>local</i> information (the derivative at points) to <i>global</i> conclusions (the shape on an interval). Every sign chart you build is secretly an application of it, which is why the modern proof chain is taught.`,
  },
  quiz: {
    q: R`Michel Rolle's 1691 theorem was originally stated for which kind of functions?`,
    choices: [R`Trigonometric functions`, R`All continuous functions`, R`Polynomials`],
    answer: 2,
    explain: R`Rolle, a critic of calculus, proved it for polynomials using algebra. Only later was it recognized as a general theorem about differentiable functions.`,
  },
});

/* ------------------------------------------------------------------ optimization */
CJ.addOrigin('optimization', {
  title: "Nature's Economy",
  era: 'c. 300 BC – 1744',
  question: R`Which shape holds the most, which path is shortest, which design costs the least? For two thousand years, each such question needed its own trick. Was there one method for all of them?`,
  chapters: [
    {
      year: 'c. 300 BC – AD 60',
      title: 'Greek extremes',
      html: R`Euclid's <i>Elements</i> contains results equivalent to "of all rectangles with a given perimeter, the square has the largest area." Heron of Alexandria showed that light reflecting off a mirror takes the <i>shortest</i> path between two points, a beautiful argument using a mirror-image point.`,
      limitation: R`Each result was a geometric gem with its own clever idea. No general method existed.`,
    },
    {
      year: '1615',
      title: "Kepler's wine barrels",
      html: R`Johannes Kepler, buying wine for his wedding, questioned how merchants gauged barrels with a single dipstick and wrote a book on barrel volumes. He noticed that near the best-proportioned barrel, small changes in dimensions barely change the volume. That is the key observation behind $f'(x)=0$: at a maximum, the function is momentarily flat.`,
      limitation: R`An observation from numbers and geometry, not yet a procedure.`,
    },
    {
      year: '1630s – 1662',
      person: 'fermat',
      title: 'Adequality becomes a method',
      html: R`Fermat turned Kepler's flatness into an algorithm: near a maximum, $f(x)$ and $f(x+e)$ are nearly equal, so set them "adequal" and solve. He applied it to geometric problems and, famously, derived the law of refraction from the principle that light takes the path of least time.`,
      limitation: R`Fermat gave no test to tell a maximum from a minimum, and the method was justified only by its success.`,
    },
    {
      year: '1684',
      person: 'leibniz',
      title: '"For maxima and minima"',
      html: R`The full title of Leibniz's first calculus paper begins <i>Nova Methodus pro Maximis et Minimis</i>: "a new method for maxima and minima." The condition is $dy=0$, and the sign of the second differential separates "hills" from "valleys." Leibniz showcased the method by re-deriving the law of refraction in a few lines.`,
    },
    {
      year: '1744',
      person: 'euler',
      title: 'Optimizing whole curves',
      html: R`After the brachistochrone challenge of 1696 asked for the best <i>curve</i>, not the best number, Euler's <i>Methodus inveniendi</i> (1744) organized the calculus of variations, and Lagrange soon gave it an analytic form. In the same year Maupertuis proposed a "principle of least action." Optimization became a way of describing nature itself.`,
    },
  ],
  compare: {
    title: 'Why the derivative test won',
    methods: [
      { name: 'Geometric insight', era: 'Euclid, Heron', pros: [R`Elegant and convincing`], cons: [R`A new idea for each problem`, R`Rarely generalizes`] },
      { name: "Fermat's adequality", era: '1630s', pros: [R`First general procedure`, R`Same computation as $f'(x)=0$`], cons: [R`No justification for dropping $e$`, R`No way to classify max vs min`] },
      { name: 'Derivative + closed-interval method', era: 'Leibniz → today', pros: [R`One method for every differentiable model`, R`First/second derivative tests classify points; EVT guarantees a max exists`], cons: [R`You must still build a good model, often the hardest part`] },
    ],
    verdict: R`The derivative reduced optimization to a routine: write one function of one variable, set its derivative to zero, check endpoints. All the cleverness moved into the modeling step, which is why this lesson spends so much time on setting up the function.`,
  },
  quiz: {
    q: R`What did Kepler notice about wine barrels that anticipates the condition $f'(x)=0$?`,
    choices: [R`Near the best shape, small changes in dimensions barely change the volume`, R`The volume doubles when the height doubles`, R`Cylindrical barrels always hold the most`],
    answer: 0,
    explain: R`At a maximum the function is flat, so small changes in the input produce almost no change in output. That flatness is $f'=0$.`,
  },
});

/* ------------------------------------------------------------------ integral */
CJ.addOrigin('integral', {
  title: 'From Exhaustion to Riemann Sums',
  era: 'c. 370 BC – 1854',
  question: R`How do you find the area of a curved region when all you know is the area of rectangles and triangles?`,
  chapters: [
    {
      year: 'c. 250 BC',
      person: 'archimedes',
      title: 'Exhausting the shape',
      html: R`Building on Eudoxus, Archimedes trapped curved regions between inscribed and circumscribed polygons. For the circle, polygons with up to 96 sides gave $3\tfrac{10}{71}<\pi<3\tfrac{1}{7}$. For the parabola, he showed the area is $\dfrac43$ of the largest inscribed triangle by summing a geometric series of triangles.`,
      limitation: R`Every shape needed a fresh, ingenious decomposition, and you had to guess the answer before proving it.`,
    },
    {
      year: '1635',
      person: 'cavalieri',
      title: 'Indivisibles',
      html: R`Cavalieri treated an area as made of infinitely many parallel lines, and compared two regions line by line. With this and related techniques, he and others found the area under $y=x^n$ for many whole-number powers $n$.`,
      limitation: R`What is the "sum" of infinitely many lines with zero width? Critics found the idea logically shaky.`,
    },
    {
      year: 'c. 1640s',
      person: 'fermat',
      title: 'Unequal rectangles',
      html: R`Fermat found the area under $y=x^n$ for fractional powers too, using rectangles whose widths shrink in a geometric progression, so the sum becomes a geometric series he could add exactly. This is a true "sum of rectangles" computation, very close to a Riemann sum.`,
      limitation: R`Still a trick tailored to powers of $x$. Each new function needed new algebra.`,
    },
    {
      year: '1823',
      person: 'cauchy',
      title: 'The integral as a limit of sums',
      html: R`For most 18th-century mathematicians, integration simply meant "undo differentiation." Cauchy instead <i>defined</i> $\int_a^b f(x)\,dx$ as the limit of sums $\sum f(x_{i-1})\,\Delta x_i$ as the pieces shrink, and proved the limit exists for continuous $f$. Area came first; antiderivatives became a theorem.`,
      limitation: R`Only continuous functions (or ones with finitely many breaks) were covered, and Fourier series were producing far wilder functions.`,
    },
    {
      year: '1854',
      person: 'riemann',
      title: 'Any sample point, any partition',
      html: R`Riemann allowed the sample point in each subinterval to be <i>anywhere</i>, and asked precisely: for which functions do all these sums approach one number? He answered with an integrability criterion and built a function with infinitely many discontinuities in every interval that is still integrable. The left, right, and midpoint sums in this lesson are all special cases of his definition.`,
    },
  ],
  compare: {
    title: 'Why Riemann sums beat exhaustion',
    methods: [
      { name: 'Method of exhaustion', era: 'Ancient Greece', pros: [R`Completely rigorous`, R`Gave spectacular results like the parabola's $\dfrac43$`], cons: [R`Need to know the answer in advance`, R`A new construction for every shape`] },
      { name: 'Indivisibles', era: '1630s', pros: [R`Fast, intuitive comparisons of areas and volumes`], cons: [R`No rigorous meaning for "sum of lines"`, R`Could produce paradoxes`] },
      { name: 'Riemann integral', era: '1854', pros: [R`One definition for every function and region`, R`Works for discontinuous functions; easy to approximate numerically`], cons: [R`Limits of sums are slow to compute by hand (the FTC fixes that)`] },
    ],
    verdict: R`Riemann sums turned "area" into a single precise definition that also tells a computer how to approximate it. Exhaustion was rigorous but bespoke; indivisibles were general but shaky. Riemann's definition is both. (In 1902 Henri Lebesgue went further still, but Riemann's integral remains the standard for calculus.)`,
  },
  quiz: {
    q: R`What did Riemann's 1854 definition handle that Cauchy's did not?`,
    choices: [R`Areas of polygons`, R`Functions with very many discontinuities, using arbitrary sample points`, R`Only polynomials`],
    answer: 1,
    explain: R`Cauchy proved continuous functions are integrable. Riemann's arbitrary sample points and integrability criterion reached much wilder functions.`,
  },
});

/* ------------------------------------------------------------------ ftc */
CJ.addOrigin('ftc', {
  title: 'Two Problems, One Theorem',
  era: 'c. 1640 – 1823',
  question: R`For 2000 years, finding areas and finding tangents looked like unrelated problems, each with its own bag of tricks. What if one was simply the reverse of the other?`,
  chapters: [
    {
      year: '1630s – 1660s',
      person: 'fermat',
      title: 'A suspicious pattern',
      html: R`By the mid-1600s, mathematicians knew both results for $y=x^n$: the tangent slope involves $nx^{n-1}$, and the area from 0 to $x$ is $\dfrac{x^{n+1}}{n+1}$. Fermat, Evangelista Torricelli, and others noticed links between tangent and area problems for particular curves. Differentiating one formula gives the other, but no one stated why in general.`,
      limitation: R`Observations about specific curves, not a theorem.`,
    },
    {
      year: '1668 – 1670',
      person: 'barrow',
      title: 'Proved, then buried',
      html: R`James Gregory in Scotland and Isaac Barrow at Cambridge each published a geometric theorem that is, in modern terms, the Fundamental Theorem: the curve whose ordinates measure an area under a second curve has tangents whose slopes are given by that second curve. Barrow's version sits among many theorems in a lecture on geometry.`,
      limitation: R`Stated as one geometric fact among many, it was not used as a method of computation.`,
    },
    {
      year: '1665 – 1669',
      person: 'newton',
      title: 'Area by reversing rates',
      html: R`Newton made the connection the engine of his method. In <i>De analysi</i> (1669), he argued that the area under a curve grows at a rate equal to the curve's height, so finding an area means finding a quantity whose fluxion is the given curve. He compiled tables of such "reverse fluxions," early integral tables.`,
      limitation: R`Unpublished for decades, it influenced only those in Newton's circle.`,
    },
    {
      year: '1675 – 1693',
      person: 'leibniz',
      title: 'Sum and difference are inverses',
      html: R`Leibniz saw integration as summing and differentiation as differencing: sum up a sequence of differences and you get back the total change. He published a geometric proof in 1693. In his notation, substitution comes almost for free: $\int f(g(x))\,g'(x)\,dx=\int f(u)\,du$ just by writing $du=g'(x)\,dx$. The bitter priority dispute followed; a 1712 Royal Society report favoring Newton was largely written by Newton himself.`,
    },
    {
      year: '1823',
      person: 'cauchy',
      title: 'A real proof',
      html: R`Once Cauchy defined the integral independently as a limit of sums, the FTC became something to <i>prove</i> rather than a definition. In his 1823 <i>Résumé</i>, he showed that for continuous $f$, the accumulation function $\int_a^x f(t)\,dt$ has derivative $f(x)$, using a mean value argument for integrals. This is the theorem you explore in this lesson's visualization.`,
    },
  ],
  compare: {
    title: 'Why the FTC made exhaustion obsolete',
    methods: [
      { name: 'Exhaustion / clever sums', era: 'Archimedes → Fermat', pros: [R`Rigorous for the shapes it handled`], cons: [R`Ingenious new work for every curve`, R`Many areas simply out of reach`] },
      { name: 'Riemann sums by hand', era: 'Cauchy, Riemann', pros: [R`Works for any integrable function`, R`Perfect for numerical estimates`], cons: [R`Exact values need closed-form sum formulas, which rarely exist`] },
      { name: 'Antiderivative via the FTC', era: 'Newton, Leibniz → Cauchy', pros: [R`Turns an infinite sum into subtraction: $F(b)-F(a)$`, R`Reuses every derivative rule in reverse`], cons: [R`Many functions (like $e^{-x^2}$) have no elementary antiderivative, so numerics return`] },
    ],
    verdict: R`The FTC is the single theorem that made calculus a unified subject. Archimedes needed a book for the parabola; with the FTC it takes one line. Riemann sums remain the <i>definition</i> and the fallback for computers, but the FTC is how areas, volumes, and total changes are actually found.`,
  },
  quiz: {
    q: R`Who first gave a rigorous proof that $\dfrac{d}{dx}\int_a^x f(t)\,dt=f(x)$ for continuous $f$, based on the integral as a limit of sums?`,
    choices: [R`Isaac Barrow`, R`Augustin-Louis Cauchy`, R`Archimedes`],
    answer: 1,
    explain: R`Barrow, Gregory, Newton, and Leibniz all grasped the relationship, but Cauchy's 1823 lectures first proved it from an independent definition of the integral.`,
  },
});
