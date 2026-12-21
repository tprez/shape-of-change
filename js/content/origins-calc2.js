/* Origin stories for Calc II lessons: where each idea came from and why the modern method won. */

import { CJ, R } from '../core.js';

CJ.addOrigin('techniques', {
  title: 'From Clever Tricks to a Toolbox',
  era: 'c. 1670 – 1969',
  question: R`Differentiation follows fixed rules. Is there a systematic way to run it backwards, or does every integral need its own stroke of genius?`,
  chapters: [
    {
      year: 'c. 1670', person: 'barrow',
      title: 'Integration as geometry',
      html: R`Before calculus had symbols, "integrating" meant finding the area under a specific curve with a specific geometric argument. Isaac Barrow's <i>Lectiones geometricae</i> (1670) contains geometric versions of results we would now call the Fundamental Theorem and integration by parts, but each is stated as a theorem about one figure, proved with similar triangles.`,
      limitation: R`Every new curve needed a new picture and a new argument; there was nothing you could just compute.`,
    },
    {
      year: '1673 – 1675', person: 'leibniz',
      title: 'Transmutation and the integral sign',
      html: R`Leibniz found his "transmutation theorem," a way of turning one area into another that is, in modern terms, integration by parts. Within two years he had invented the notation $\int y\,dx$ and $dx$. With it, the trade $\int u\,dv = uv - \int v\,du$ stops being a geometric miracle and becomes a line of algebra you can apply to any product.`,
      limitation: R`The notation said what to do, but nobody yet knew which integrands the rules could actually finish.`,
    },
    {
      year: '1702', person: 'bernoulli',
      title: 'Partial fractions and a famous slip',
      html: R`Leibniz and Johann Bernoulli independently showed how to integrate rational functions by splitting them into simple fractions that integrate to logarithms and arctangents. Leibniz then argued that $x^4 + a^4$ could <i>not</i> be split into real quadratic factors, so $\int\dfrac{dx}{x^4+a^4}$ would need something new. He was wrong: $x^4+a^4 = (x^2+\sqrt2\,ax+a^2)(x^2-\sqrt2\,ax+a^2)$, as Nicolaus Bernoulli pointed out in 1719.`,
      limitation: R`The method depends on factoring the denominator, which quietly assumes what became the Fundamental Theorem of Algebra.`,
    },
    {
      year: '1768 – 1770', person: 'euler',
      title: 'Euler writes the manual',
      html: R`Euler's three-volume <i>Institutiones calculi integralis</i> gathered the tricks into a system: substitutions (including the "Euler substitutions" for $\sqrt{ax^2+bx+c}$), reduction formulas for powers of sine and cosine, and rational-function methods. Much of the chapter structure of a modern integration-techniques unit can be traced to this kind of systematic catalogue.`,
      limitation: R`A catalogue tells you what works when it works; it cannot tell you when no method will ever work.`,
    },
    {
      year: '1830s – 1969',
      title: 'Some integrals are impossible',
      html: R`In the 1830s Joseph Liouville proved that certain integrals, such as $\int e^{-x^2}\,dx$ and $\int\dfrac{\sin x}{x}\,dx$, have <i>no</i> antiderivative built from elementary functions. No amount of cleverness would ever find one. In 1968–69 Robert Risch turned Liouville's ideas into an algorithm that decides, for a broad class of integrands, whether an elementary antiderivative exists, which is the core of how computer algebra systems integrate.`,
    },
  ],
  compare: {
    title: 'Why we still learn the toolbox',
    methods: [
      { name: 'Case-by-case geometry', era: 'Before 1670',
        pros: [R`Concrete and visual`, R`Rigorous in the Greek style`],
        cons: [R`A new proof for every curve`, R`No way to reuse work`] },
      { name: 'Techniques: substitution, parts, partial fractions', era: '1673 – 1770',
        pros: [R`Leibniz notation makes each step mechanical`, R`A few methods cover most integrals met in practice`, R`Reveals structure (why $\ln$ and $\arctan$ appear)`],
        cons: [R`You must choose the right tool`, R`Cannot detect impossible integrals`] },
      { name: 'Computer algebra (Risch-style)', era: '1969 –',
        pros: [R`Decides whether an elementary answer exists`, R`Fast and reliable on huge expressions`],
        cons: [R`Answers can be unreadable`, R`Gives no insight into why the answer has its shape`] },
    ],
    verdict: R`Computers now do the heavy lifting, but the techniques are how you read, check and simplify what they produce, and they are exactly the moves used to derive new formulas by hand (reduction formulas, series, probability densities). Knowing the toolbox is knowing why integrals look the way they do.`,
  },
  quiz: {
    q: R`Why will no combination of substitution, parts and partial fractions ever produce an elementary antiderivative of $e^{-x^2}$?`,
    choices: [
      R`Because nobody has been clever enough yet`,
      R`Because Liouville proved no elementary antiderivative exists`,
      R`Because $e^{-x^2}$ is not continuous`,
      R`Because the integral diverges`,
    ],
    answer: 1,
    explain: R`Liouville's theory (1830s) shows the antiderivative exists as a function but cannot be written with elementary functions. That is why the "error function" $\operatorname{erf}$ had to be named and tabulated.`,
  },
});

CJ.addOrigin('applications', {
  title: 'Slicing Solids: From Archimedes to the Disk Method',
  era: 'c. 250 BC – 1690s',
  question: R`How do you find the volume of a curved solid, like a sphere or a barrel, when you only know how to measure boxes and cylinders?`,
  chapters: [
    {
      year: 'c. 250 BC', person: 'archimedes',
      title: 'Weighing slices on a lever',
      html: R`In a letter now called <i>The Method</i>, Archimedes explained how he first <i>discovered</i> volumes such as the sphere's: he imagined slicing the solids into thin cross-sections and balancing the slices of one against another on a lever. He then proved the results separately with the method of exhaustion. The letter was lost for centuries until Johan Heiberg identified it in 1906 in a palimpsest, a prayer book written over an older manuscript.`,
      limitation: R`Archimedes himself did not consider slicing a proof, and the double argument had to be invented anew for each solid.`,
    },
    {
      year: '1615',
      title: 'Kepler measures wine barrels',
      html: R`After buying wine for his wedding, Johannes Kepler was struck by how merchants measured a barrel's contents with a single dipstick. In <i>Nova stereometria doliorum vinariorum</i> (1615) he computed volumes of many solids of revolution by treating them as made of infinitely many thin slices or wedges, which is the disk idea in embryo.`,
      limitation: R`His infinitesimal pieces were used freely, without any clear rules for when the reasoning was valid.`,
    },
    {
      year: '1635', person: 'cavalieri',
      title: 'Indivisibles',
      html: R`Cavalieri turned slicing into a general principle: if two solids have equal cross-sectional areas at every height, they have equal volumes. Comparing a hemisphere with a cylinder-minus-cone this way gives the sphere's volume in a few lines. Torricelli, Roberval and others used indivisibles to compute many new areas and volumes in the following decades.`,
      limitation: R`Treating a solid as a stack of planes with no thickness led to paradoxes, and critics (notably some Jesuit mathematicians) attacked it as unsound.`,
    },
    {
      year: '1670s – 1690s', person: 'leibniz',
      title: 'The integral does the summing',
      html: R`With Newton's and Leibniz's calculus, a slice became a term $\pi r^2\,dx$ and the stack became an integral, $V = \int_a^b \pi [f(x)]^2\,dx$. The Fundamental Theorem then evaluated the sum by antidifferentiation, so volumes that had taken Archimedes a treatise became routine exercises. Cylindrical shells are the same idea with a different slicing direction.`,
      limitation: R`The thickness $dx$ was still a vague "infinitely small" quantity until limits and Riemann sums put it on firm ground in the 1800s.`,
    },
  ],
  compare: {
    title: 'Why disks and shells beat indivisibles',
    methods: [
      { name: 'Archimedes: lever + exhaustion', era: 'Ancient Greece',
        pros: [R`Fully rigorous proofs`, R`Physical intuition from balancing`],
        cons: [R`Needs the answer in advance to prove it`, R`Ingenious construction for each solid`] },
      { name: 'Cavalieri\'s indivisibles', era: '1635',
        pros: [R`Fast, general comparison principle`, R`Still useful today (e.g. sheared stacks of coins)`],
        cons: [R`Only compares two solids; does not compute from scratch`, R`Logically shaky "zero-thickness" slices`] },
      { name: 'Disk / shell integrals', era: 'Late 1600s, made rigorous 1800s',
        pros: [R`Computes the volume directly from a formula`, R`Works for any profile curve you can integrate`, R`Rigorous through Riemann sums`],
        cons: [R`Requires choosing the slicing direction well`, R`Some integrals remain hard to evaluate`] },
    ],
    verdict: R`The disk and shell methods keep Cavalieri's slicing intuition but turn "add up the slices" into an integral the Fundamental Theorem can evaluate. You no longer need to know the answer ahead of time or find a clever comparison solid.`,
  },
  quiz: {
    q: R`Cavalieri's principle says two solids have equal volume when...`,
    choices: [
      R`they have the same surface area`,
      R`they have equal cross-sectional areas at every height`,
      R`they have the same height and the same base`,
    ],
    answer: 1,
    explain: R`Equal slices at every level give equal volumes. The disk method is this principle made computational: add up $A(x)\,dx$ with an integral.`,
  },
});

CJ.addOrigin('improper', {
  title: 'Taming 0/0 and Infinity',
  era: 'c. 1641 – 1820s',
  question: R`What does it mean for a ratio like $\dfrac{0}{0}$ to have a value, or for a region that stretches forever to have a finite area?`,
  chapters: [
    {
      year: 'c. 1641',
      title: 'Torricelli\'s infinite trumpet',
      html: R`Evangelista Torricelli rotated the hyperbola $y = \dfrac1x$ for $x \ge 1$ about the axis and showed, with Cavalieri's indivisibles, that this infinitely long solid has <i>finite</i> volume, which we now write as $\pi\int_1^\infty \dfrac{dx}{x^2} = \pi$. Contemporaries found it shocking; philosophers argued about it for decades.`,
      limitation: R`There was no clear definition of what an "infinite" area or volume meant, only clever arguments for particular shapes.`,
    },
    {
      year: '1694 – 1696', person: 'lhopital',
      title: 'A rule for vanishing fractions',
      html: R`In a 1694 letter, Johann Bernoulli explained to his paying student, the Marquis de L'Hôpital, how to find the value of a fraction whose top and bottom both vanish: compare their differentials. L'Hôpital's 1696 textbook illustrated it with a famously messy example, $\dfrac{\sqrt{2a^3x - x^4} - a\sqrt[3]{a^2x}}{a - \sqrt[4]{ax^3}}$ at $x = a$, whose value turns out to be $\dfrac{16a}{9}$.`,
      limitation: R`The justification relied on infinitesimals, and the rule was applied without clear conditions on when it holds.`,
    },
    {
      year: '1729 – 1730', person: 'euler',
      title: 'Integrals that run to infinity',
      html: R`Looking for a smooth way to extend the factorial to non-integers, Euler found an integral formula for $n!$; in the form later standardized, $n! = \int_0^\infty t^n e^{-t}\,dt$. Improper integrals became working tools, appearing all over Euler's analysis and in later probability, where $\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt\pi$ became central.`,
      limitation: R`Euler often computed such integrals formally, without checking whether they actually converge.`,
    },
    {
      year: '1820s', person: 'cauchy',
      title: 'Limits make it rigorous',
      html: R`Cauchy defined an integral over an infinite interval as a <i>limit</i>, $\int_a^\infty f = \lim_{b\to\infty}\int_a^b f$, and handled integrals across infinite spikes in a similar way. He also proved a generalized mean value theorem, $\dfrac{f(b)-f(a)}{g(b)-g(a)} = \dfrac{f'(c)}{g'(c)}$, which is exactly what gives L'Hôpital's rule a proper proof and its hypotheses.`,
    },
  ],
  compare: {
    title: 'L\'Hôpital\'s rule vs. series vs. algebra',
    methods: [
      { name: 'Algebraic simplification', era: 'Always',
        pros: [R`Exact and transparent`, R`No calculus needed`],
        cons: [R`Only works when the expression factors or rationalizes`, R`Useless for $\dfrac{\sin x}{x}$ or $\dfrac{\ln x}{x}$`] },
      { name: 'L\'Hôpital\'s rule', era: '1694, proved 1820s',
        pros: [R`A single mechanical procedure for $\dfrac00$ and $\dfrac{\infty}{\infty}$`, R`Handles exponentials and logs well`],
        cons: [R`Can loop forever or grow messier (try $\dfrac{\sqrt{x^2+1}}{x}$)`, R`Easy to misuse when the form is not indeterminate`] },
      { name: 'Series expansion', era: '1700s',
        pros: [R`Shows <i>how fast</i> each part vanishes`, R`Often one step where L'Hôpital needs three or four`],
        cons: [R`You must know the series (next lessons)`, R`Needs care with how many terms to keep`] },
    ],
    verdict: R`L'Hôpital's rule won the textbooks because it is a single, memorable procedure that needs nothing beyond derivatives. Professionals often reach for series instead for hard limits, since they show the whole picture. Learn the rule now and add series once you have Taylor expansions.`,
  },
  quiz: {
    q: R`Torricelli's trumpet (rotating $y = 1/x$, $x \ge 1$) was startling because it has...`,
    choices: [
      R`infinite volume but finite surface area`,
      R`finite volume but infinite length and surface area`,
      R`zero volume`,
    ],
    answer: 1,
    explain: R`Its volume is $\pi\int_1^\infty x^{-2}\,dx = \pi$, yet its surface area integral diverges like $\int_1^\infty \dfrac{dx}{x}$. You could fill it with paint but never paint it.`,
  },
});

CJ.addOrigin('series', {
  title: 'Adding Infinitely Many Things',
  era: 'c. 450 BC – 1821',
  question: R`Can infinitely many positive numbers add up to something finite? And if so, which ones do, and what does "the sum" even mean?`,
  chapters: [
    {
      year: 'c. 450 BC', person: 'zeno',
      title: 'The paradox',
      html: R`Zeno argued that to cross a room you must first cover half of it, then half of what remains, and so on forever: infinitely many tasks, so motion is impossible. In modern terms he was asking how $\dfrac12 + \dfrac14 + \dfrac18 + \cdots$ can be finished. Greek mathematicians responded by avoiding completed infinities altogether.`,
      limitation: R`Without the concept of a limit, there was no way to say what an infinite sum equals.`,
    },
    {
      year: 'c. 1350',
      title: 'Oresme groups the harmonic series',
      html: R`The medieval scholar Nicole Oresme showed that $1 + \dfrac12 + \dfrac13 + \dfrac14 + \cdots$ grows without bound by grouping terms: $\dfrac13 + \dfrac14 > \dfrac12$, $\dfrac15 + \cdots + \dfrac18 > \dfrac12$, and so on, adding at least $\dfrac12$ again and again. It is the same proof you would give today, and the first clear demonstration that shrinking terms do not guarantee a finite sum.`,
      limitation: R`It was a brilliant one-off argument, not a general theory of which series converge.`,
    },
    {
      year: 'c. 1400', person: 'madhava',
      title: 'Series as a computing tool',
      html: R`In Kerala, Madhava and his school used infinite series to compute: series for $\sin$, $\cos$ and $\arctan$, and correction terms to speed up the slowly converging series for $\pi$. For them a series was a practical machine for producing digits of astronomical and trigonometric quantities.`,
      limitation: R`Their work, written in Sanskrit and Malayalam verse and prose, stayed largely unknown outside Kerala for centuries.`,
    },
    {
      year: '1734 – 1750s', person: 'euler',
      title: 'Euler\'s bold manipulations',
      html: R`Euler treated series like long polynomials. Factoring $\dfrac{\sin x}{x}$ as an infinite product over its roots, he matched coefficients and found $\sum \dfrac{1}{n^2} = \dfrac{\pi^2}{6}$. The same daring led him to accept $1 - 1 + 1 - 1 + \cdots = \dfrac12$, a value Guido Grandi had already proposed in 1703, by plugging $x = 1$ into $\dfrac{1}{1+x} = 1 - x + x^2 - \cdots$.`,
      limitation: R`Formal manipulation sometimes produced contradictions, and no one could say which results were trustworthy.`,
    },
    {
      year: '1821', person: 'cauchy',
      title: 'A sum is a limit of partial sums',
      html: R`Cauchy declared that a series has a sum only when its partial sums $S_n$ approach a limit, and that divergent series have no sum at all. Under this rule Grandi's series simply diverges, while Euler's Basel result survives because it can be proved properly. This is exactly the definition you use in this lesson.`,
    },
  ],
  compare: {
    title: 'What should an infinite sum mean?',
    methods: [
      { name: 'Formal manipulation (Euler)', era: '1700s',
        pros: [R`Discovered amazing true results like $\dfrac{\pi^2}{6}$`, R`Fast and creative`],
        cons: [R`Can "prove" false or contradictory statements`, R`No test for when a result is safe`] },
      { name: 'Limit of partial sums (Cauchy)', era: '1821',
        pros: [R`Unambiguous: either $S_n$ converges or it does not`, R`Makes the usual algebra provably safe for convergent series`],
        cons: [R`Throws away divergent series entirely`, R`Requires proving convergence before using a sum`] },
      { name: 'Summation methods (Cesàro and others)', era: 'Late 1800s',
        pros: [R`Assigns consistent values to some divergent series ($1 - 1 + 1 - \cdots \to \dfrac12$ by averaging)`],
        cons: [R`Several inequivalent methods; you must say which one you mean`, R`Specialist tool, not the default`] },
    ],
    verdict: R`Cauchy's definition is the foundation because it is unambiguous and keeps the algebra honest. Euler's instincts were often right, but only a convergence proof tells you which of his results to believe.`,
  },
  quiz: {
    q: R`How did Oresme show the harmonic series diverges?`,
    choices: [
      R`By computing a million partial sums`,
      R`By grouping terms into blocks that each exceed $\dfrac12$`,
      R`By the ratio test`,
      R`By comparison with $\int_1^\infty \dfrac{dx}{x}$`,
    ],
    answer: 1,
    explain: R`Blocks $\dfrac13+\dfrac14$, $\dfrac15+\cdots+\dfrac18$, ... each exceed $\dfrac12$, so the sum passes any bound. The ratio test (later) is actually inconclusive here.`,
  },
});

CJ.addOrigin('convergence', {
  title: 'Building the Convergence Tests',
  era: '1689 – 1850s',
  question: R`Once a sum means "the limit of partial sums," how can you tell whether that limit exists without computing the sum itself?`,
  chapters: [
    {
      year: '1689 – 1704', person: 'bernoulli',
      title: 'Jacob Bernoulli\'s treatise',
      html: R`Jacob Bernoulli's writings on infinite series re-proved that the harmonic series diverges and showed that $\sum \dfrac1{n^2}$ converges by comparing it with a telescoping series, $\dfrac{1}{n^2} < \dfrac{1}{n(n-1)}$. He could not find the sum and publicly asked for help, posing what became the Basel problem.`,
      limitation: R`Comparison works only if you can find the right companion series, case by case.`,
    },
    {
      year: '1742', person: 'maclaurin',
      title: 'Areas decide sums',
      html: R`In his <i>Treatise of Fluxions</i>, Colin Maclaurin compared a series with the area under a decreasing curve, the idea behind the integral test (Cauchy later gave it its standard form). Now the whole family $\sum \dfrac{1}{n^p}$ could be settled at once: it converges exactly when $\int_1^\infty x^{-p}\,dx$ does, i.e. when $p > 1$.`,
      limitation: R`You need a function you can integrate, which rules out factorials and many other terms.`,
    },
    {
      year: '1768 – 1821', person: 'cauchy',
      title: 'Ratio and root tests',
      html: R`Jean d'Alembert gave a version of the ratio test in 1768, and Cauchy's 1821 <i>Cours d'analyse</i> proved the root test and the ratio test as general theorems. The idea: if $|a_{n+1}/a_n|$ eventually stays below some $r < 1$, the series is beaten by a geometric series and must converge. This is why factorials and powers are handled so cleanly by the ratio test.`,
      limitation: R`Both tests say nothing when the limit equals $1$, which is exactly the case for every $p$-series.`,
    },
    {
      year: '1854', person: 'riemann',
      title: 'Order matters',
      html: R`In work written in 1854 and published after his death, Riemann proved that a conditionally convergent series, like $1 - \dfrac12 + \dfrac13 - \cdots$, can be rearranged to add up to <i>any</i> number you like, or to diverge. Absolutely convergent series cannot be disturbed this way. This is why the distinction between absolute and conditional convergence matters so much.`,
    },
  ],
  compare: {
    title: 'Why we need a whole toolkit of tests',
    methods: [
      { name: 'Compute partial sums', era: 'Always',
        pros: [R`Concrete; you see the numbers`, R`Good for estimating a known-convergent sum`],
        cons: [R`Can never prove convergence: $\sum\dfrac1n$ looks bounded for millions of terms`, R`Slow`] },
      { name: 'Comparison and integral tests', era: '1690s – 1740s',
        pros: [R`Settle whole families ($p$-series) at once`, R`Work when ratio and root tests fail`],
        cons: [R`Need a well-chosen companion series or an integrable function`] },
      { name: 'Ratio and root tests', era: '1768 – 1821',
        pros: [R`Mechanical; no companion series needed`, R`Ideal for factorials, exponentials, power series`],
        cons: [R`Inconclusive whenever the limit is $1$`] },
    ],
    verdict: R`No single test wins, which is the real lesson of this history. Each test was invented because the earlier ones failed on some important family of series, so the modern strategy is to recognize the shape of $a_n$ and pick the test built for it.`,
  },
  quiz: {
    q: R`Riemann's rearrangement theorem says a conditionally convergent series...`,
    choices: [
      R`always sums to the same value in any order`,
      R`can be reordered to converge to any chosen number`,
      R`must actually diverge`,
    ],
    answer: 1,
    explain: R`Positive and negative parts each diverge on their own, so you can steer the partial sums anywhere. Absolute convergence rules this out.`,
  },
});

CJ.addOrigin('taylor', {
  title: 'Functions as Infinite Polynomials',
  era: 'c. 1400 – 1823',
  question: R`How do you compute $\sin(0.3)$, $e^{0.1}$ or $\ln 1.2$ when all you can really do is add and multiply?`,
  chapters: [
    {
      year: '1614 – 1624',
      title: 'The age of tables',
      html: R`For centuries the answer was: look it up. John Napier published logarithms in 1614 and Henry Briggs produced base-10 tables over the next decade, computed laboriously by repeated square roots and differences. Astronomers and navigators relied on such tables for more than three hundred years.`,
      limitation: R`Tables were huge, took years to compute, contained copying errors, and only gave values at fixed steps.`,
    },
    {
      year: '1665 – 1671', person: 'newton',
      title: 'Newton\'s binomial series',
      html: R`As a young man Newton found that $(1+x)^r$ expands as an infinite series even when $r$ is fractional or negative, and used it to produce series for areas, logarithms and inverse sines. Around the same time James Gregory in Scotland found series for $\arctan x$ and others, apparently by a method equivalent to Taylor's. Series became, as Newton saw it, the infinite-decimal version of algebra.`,
      limitation: R`Each series still came from its own trick; there was no single recipe for any function.`,
    },
    {
      year: '1715 – 1742', person: 'taylor',
      title: 'One formula for every function',
      html: R`Brook Taylor gave the general recipe: the coefficients come from derivatives at the center, $a_n = \dfrac{f^{(n)}(a)}{n!}$. Maclaurin used the case $a = 0$ extensively. Now <i>any</i> function you could differentiate repeatedly had a candidate series, produced mechanically.`,
      limitation: R`Nobody could say how close a truncated series was to the true value, or whether the series even equalled the function.`,
    },
    {
      year: '1797', person: 'lagrange',
      title: 'The remainder term',
      html: R`Lagrange tried to base all of calculus on power series, defining derivatives through Taylor coefficients. That program failed, but along the way he gave the remainder formula $R_n(x) = \dfrac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$, which turns a series into a calculation with a guaranteed error bound.`,
    },
    {
      year: '1823', person: 'cauchy',
      title: 'A function its series misses',
      html: R`Cauchy pointed out that $f(x) = e^{-1/x^2}$ (with $f(0) = 0$) has every derivative equal to $0$ at the origin, so its Maclaurin series is identically zero, yet the function is not. A Taylor series can converge and still describe the wrong function, which is why the remainder estimate, not just convergence, is what proves $e^x$ or $\sin x$ equals its series.`,
    },
  ],
  compare: {
    title: 'Taylor polynomials vs. lookup tables',
    methods: [
      { name: 'Printed tables', era: '1600s – 1960s',
        pros: [R`Instant lookup once printed`, R`No computation by the user`],
        cons: [R`Fixed precision and spacing`, R`Years of human labor; errors propagated through editions`] },
      { name: 'Taylor polynomials', era: '1715 –',
        pros: [R`Any accuracy you want, with an error bound from the remainder`, R`Only additions and multiplications`, R`Reveals behavior near a point (limits, approximations in physics)`],
        cons: [R`Accurate only near the center; useless beyond the radius of convergence`, R`Can converge slowly far from the center`] },
      { name: 'Modern library routines', era: '1950s –',
        pros: [R`Shift the input near a center (range reduction), then use a short tuned polynomial`, R`CORDIC shift-and-add methods powered many early calculators`],
        cons: [R`Polynomials are tuned for minimum worst-case error rather than pure Taylor coefficients`, R`Invisible engineering`] },
    ],
    verdict: R`Taylor's idea replaced tables because it computes any value to any precision on demand, with a provable error. Real software refines it, but the core move is the same: reduce to a small interval and evaluate a polynomial.`,
  },
  quiz: {
    q: R`Why is $e^{-1/x^2}$ (with value $0$ at $0$) a famous warning about Taylor series?`,
    choices: [
      R`Its series diverges everywhere`,
      R`Its Maclaurin series is $0$, which converges but does not equal the function`,
      R`It has no derivatives at $0$`,
      R`Its series has radius of convergence $1$`,
    ],
    answer: 1,
    explain: R`All derivatives vanish at $0$, so the series is identically zero. Convergence alone does not guarantee the series equals $f$; you need the remainder to go to $0$.`,
  },
});

CJ.addOrigin('parametric', {
  title: 'Curves Traced by Motion',
  era: 'c. 225 BC – 1748',
  question: R`Many important curves (spirals, the path of a point on a rolling wheel, planetary orbits) are not graphs of $y = f(x)$. How do you describe and measure them?`,
  chapters: [
    {
      year: 'c. 225 BC', person: 'archimedes',
      title: 'The spiral of Archimedes',
      html: R`Archimedes defined his spiral by motion: a point moves steadily outward along a ray that rotates steadily, which is $r = a\theta$ in polar form. He proved that the region swept by the first full turn has one third the area of the circle with the final radius. In modern notation that is $\dfrac12\int_0^{2\pi}(a\theta)^2\,d\theta = \dfrac13\pi(2\pi a)^2$.`,
      limitation: R`The description in words and the exhaustion proof had to be crafted specifically for this one curve.`,
    },
    {
      year: '1630s – 1658',
      title: 'The cycloid craze',
      html: R`The curve traced by a point on a rolling wheel fascinated 17th-century mathematicians. Roberval found that one arch encloses three times the area of the wheel, and in 1658 Christopher Wren showed its length is eight times the radius. Pascal posed cycloid problems as a public challenge. The curve's simple description in terms of the rolling angle, $x = r(t - \sin t)$, $y = r(1 - \cos t)$, made it a perfect test case for the new methods.`,
      limitation: R`Without parametric calculus, each result took an ingenious geometric argument, and the priority quarrels were bitter.`,
    },
    {
      year: '1673',
      title: 'Huygens\' perfect clock',
      html: R`Christiaan Huygens proved that a bead sliding on an inverted cycloid reaches the bottom in the same time no matter where it starts (the tautochrone), and in <i>Horologium oscillatorium</i> (1673) designed a pendulum whose bob follows a cycloid so its period does not depend on the swing's size. Two decades later the cycloid turned out to be the brachistochrone too.`,
    },
    {
      year: '1691 – 1705', person: 'bernoulli',
      title: 'Polar coordinates and the marvelous spiral',
      html: R`Jacob Bernoulli used polar coordinates in print in 1691 (Newton had used them in unpublished work) and studied the logarithmic spiral $r = e^{a\theta}$, which reproduces itself under scaling. He named it <i>spira mirabilis</i> and asked for it on his tombstone with the words <i>Eadem mutata resurgo</i> ("changed, I rise again the same"). The stonemason in Basel carved an Archimedean spiral instead.`,
    },
    {
      year: '1748', person: 'euler',
      title: 'Coordinates as a choice',
      html: R`Euler's <i>Introductio in analysin infinitorum</i> treated polar coordinates and other coordinate systems systematically, alongside the idea of a function. From then on, choosing between $y = f(x)$, a parameter $t$, or polar $(r, \theta)$ became a matter of which description makes the problem simplest.`,
    },
  ],
  compare: {
    title: 'Cartesian vs. parametric vs. polar',
    methods: [
      { name: 'Cartesian $y = f(x)$', era: 'Descartes, 1637',
        pros: [R`Simplest calculus: one variable`, R`Graphs read directly`],
        cons: [R`Fails vertical-line test for loops, circles, spirals`, R`Says nothing about speed or direction`] },
      { name: 'Parametric $(x(t), y(t))$', era: '1600s, systematized 1700s',
        pros: [R`Any path, including loops and cusps`, R`Encodes motion: velocity $(x'(t), y'(t))$`, R`Generalizes to 3D curves (Calc III)`],
        cons: [R`Two functions to manage`, R`The same curve has many parametrizations`] },
      { name: 'Polar $r = f(\theta)$', era: 'Archimedes; Bernoulli 1691',
        pros: [R`Natural for spirals, roses, orbits, anything centered on a point`, R`Area by wedges $\dfrac12 r^2\,d\theta$`],
        cons: [R`Points have many coordinate names`, R`Lines and translations become awkward`] },
    ],
    verdict: R`No coordinate system is best; the modern skill is choosing. Parametric form is the most general and leads directly to the vector-valued curves of Calc III, while polar form wins whenever the geometry revolves around a center.`,
  },
  quiz: {
    q: R`What went wrong with Jacob Bernoulli's tombstone?`,
    choices: [
      R`It showed a cycloid`,
      R`The mason carved an Archimedean spiral instead of the logarithmic spiral`,
      R`It was never built`,
    ],
    answer: 1,
    explain: R`Bernoulli wanted his <i>spira mirabilis</i>, $r = e^{a\theta}$, whose turns grow geometrically. The carving's evenly spaced turns are the spiral $r = a\theta$.`,
  },
});
