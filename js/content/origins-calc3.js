/* Origin stories for Calc III lessons: where each idea came from and why the modern method won. */

import { CJ, R } from '../core.js';

CJ.addOrigin('vectors', {
  title: 'From Coordinates to the Vector Wars',
  era: '1637 – 1901',
  question: R`Physics is full of quantities with a size <i>and</i> a direction (force, velocity, rotation). How do you add, multiply, and calculate with directions in three-dimensional space, instead of juggling three separate equations every time?`,
  chapters: [
    {
      year: '1637', person: 'descartes',
      title: 'Directions become lists of numbers',
      html: R`In <i>La Géométrie</i>, René Descartes showed that geometric curves could be described by equations in coordinates. A point became a pair (later a triple) of numbers, and geometry turned into algebra. Every 3D direction could now be written as components $(x,y,z)$.`,
      limitation: R`Coordinates gave you three numbers but no single object to calculate with: every physical law had to be written out three times, once per axis, and nothing told you which combinations were geometrically meaningful.`,
    },
    {
      year: 'c. 1799 – 1831', person: 'gauss',
      title: 'Numbers that rotate the plane',
      html: R`Caspar Wessel (1799), Jean-Robert Argand (1806), and above all Carl Friedrich Gauss (whose 1831 account made the idea respectable) pictured complex numbers $a+bi$ as arrows in the plane. Adding them adds arrows tip-to-tail; multiplying them multiplies lengths and <i>adds angles</i>. For the first time, a direction could be treated as a single number you can add and multiply.`,
      limitation: R`It only worked in two dimensions. For years, people searched for a similar algebra of triples that would do the same for 3D space, and none existed.`,
    },
    {
      year: '1843 – 1844', person: 'hamilton',
      title: 'Quaternions, and Grassmann in the shadows',
      html: R`William Rowan Hamilton realised triples would not work, but <i>four</i>-part numbers $a+b\mathbf{i}+c\mathbf{j}+d\mathbf{k}$ would, if he gave up the rule $xy=yx$. Multiply two pure "vector" quaternions and you get $\mathbf{u}\mathbf{v}=-(\mathbf{u}\cdot\mathbf{v})+\mathbf{u}\times\mathbf{v}$: a scalar part and a vector part glued together. Meanwhile, in 1844, the German schoolteacher Hermann Grassmann published his <i>Ausdehnungslehre</i>, a theory of vectors in any number of dimensions with a new "outer" product, but it was so abstract that almost nobody read it.`,
      limitation: R`For physics the glued-together product was clumsy: the square of a vector came out <i>negative</i>, and you usually wanted only one of the two pieces, so you spent your time taking quaternions apart.`,
    },
    {
      year: '1881 – 1884', person: 'gibbs',
      title: 'Gibbs and Heaviside split the product',
      html: R`Studying Maxwell's 1873 <i>Treatise on Electricity and Magnetism</i>, which used quaternion ideas alongside components, Josiah Willard Gibbs at Yale and Oliver Heaviside in England independently threw away the fourth component. They kept two separate products: the <b>dot product</b> (a number) and the <b>cross product</b> (a vector). Gibbs printed his <i>Elements of Vector Analysis</i> privately for his students in two parts (1881 and 1884); Heaviside used the same tools to compress Maxwell's equations into the four vector equations we know today.`,
      limitation: R`Defenders of quaternions, led by Peter Guthrie Tait, attacked the new system as a mutilation of Hamilton's elegant algebra, and the cross product only works in exactly three dimensions.`,
    },
    {
      year: '1890s – 1901',
      title: 'The vector wars and their end',
      html: R`Through the 1890s, Tait, Gibbs, Heaviside, and others traded sharp arguments in the journal <i>Nature</i> and elsewhere over which system physicists should adopt. Practicality decided it: engineers and physicists found Gibbs–Heaviside vectors easier to learn and to compute with. In 1901 Edwin Bidwell Wilson turned Gibbs's lecture notes into the textbook <i>Vector Analysis</i>, and its notation became the standard you are learning now.`,
      limitation: R`Quaternions did not die: since the 1980s they have been the preferred way to store and smoothly interpolate 3D rotations in computer graphics, spacecraft, and game engines, and Grassmann's outer product lives on in modern differential forms.`,
    },
  ],
  compare: {
    title: 'Why Gibbs vectors beat quaternions for physics',
    methods: [
      { name: 'Raw coordinates', era: 'Descartes, 1637',
        pros: [R`Concrete: everything is ordinary arithmetic on numbers`, R`Works in any number of dimensions`],
        cons: [R`Every law is written three times, once per axis`, R`Hides geometry: it is not obvious which formulas are independent of how you tilt your axes`] },
      { name: 'Quaternions', era: 'Hamilton, 1843',
        pros: [R`A genuine algebra: you can multiply <i>and divide</i> directions`, R`Superb for composing rotations (still used in graphics and aerospace)`],
        cons: [R`One product mixes a scalar and a vector, which you must constantly separate`, R`A vector squared is negative, which clashes with physical intuition (kinetic energy, lengths)`] },
      { name: 'Gibbs–Heaviside vector analysis', era: '1880s',
        pros: [R`Two clean products, each with a clear geometric meaning: $\mathbf{u}\cdot\mathbf{v}=|\mathbf{u}||\mathbf{v}|\cos\theta$ and $|\mathbf{u}\times\mathbf{v}|=$ parallelogram area`, R`Pairs perfectly with components, so formulas are easy to compute and easy to read`],
        cons: [R`The cross product exists only in 3D`, R`No vector division; rotations need separate machinery (matrices)`] },
    ],
    verdict: R`Physics mostly asks two questions: "how much do these point the same way?" (work, projection) and "what is perpendicular to both, and how big is the area they span?" (torque, flux). Gibbs's dot and cross products answer exactly those, with no unwanted leftovers, while still letting you compute in components. That match between notation and the questions people actually ask is why vectors won, and why quaternions survived only where rotation itself is the point.`,
  },
  quiz: {
    q: R`Why did many physicists find Hamilton's quaternions awkward compared with Gibbs's vector analysis?`,
    choices: [
      R`Quaternions could not describe directions in three dimensions at all`,
      R`Gibbs had proven quaternions were logically inconsistent`,
      R`The quaternion product of two vectors mixed a scalar part and a vector part, which physicists usually had to split apart anyway`,
      R`Quaternions required working in exactly two dimensions`,
    ],
    answer: 2,
    explain: R`For vectors $\mathbf{u},\mathbf{v}$, the quaternion product is $-(\mathbf{u}\cdot\mathbf{v})+\mathbf{u}\times\mathbf{v}$. Gibbs and Heaviside simply made the two pieces separate operations: the dot and cross products.`,
  },
});

CJ.addOrigin('curves', {
  title: 'Curves of Double Curvature',
  era: 'c. 1670 – 1901',
  question: R`A planet, a thrown ball, or a coil of wire traces a path through 3D space. How do you describe such a path, its velocity, and how sharply it bends and twists, when it does not lie in any single plane?`,
  chapters: [
    {
      year: '1670s', person: 'newton',
      title: 'Curvature as a kissing circle',
      html: R`Christiaan Huygens (in 1673, for his pendulum clocks) and Isaac Newton (in manuscripts from around 1671) both measured how much a plane curve bends by finding the circle that hugs it best at a point, the <i>osculating circle</i>. Its radius is the radius of curvature: a small radius means a sharp bend. This is the ancestor of the curvature $\kappa$ you compute today.`,
      limitation: R`Everything happened in a flat plane. A curve like a helix bends <i>and</i> climbs out of every plane, and a single circle could not capture both.`,
    },
    {
      year: '1731',
      title: 'Clairaut writes the first book on space curves',
      html: R`At just eighteen, Alexis Clairaut published <i>Recherches sur les courbes à double courbure</i> ("curves of double curvature"). His idea: describe a space curve by its shadows, projecting it onto two coordinate planes, so the curve becomes the intersection of two surfaces such as $y=f(x)$ and $z=g(x)$.`,
      limitation: R`Projections are awkward: a curve that doubles back in $x$ (like a helix seen side-on) needs to be cut into pieces, and the shadows hide the motion along the path.`,
    },
    {
      year: '1770s', person: 'euler',
      title: 'Euler parametrizes by arc length',
      html: R`Leonhard Euler attacked space curves by writing all three coordinates as functions of a single parameter, in particular the arc length $s$ measured along the curve. With $x(s),y(s),z(s)$ the unit tangent is just the derivative, and the rate at which it turns measures the bending. This is the parametric viewpoint you use when you write $\mathbf{r}(t)$.`,
      limitation: R`Euler still had to manage three separate coordinate equations, and there was no tidy description of how the curve twists out of its plane of bending.`,
    },
    {
      year: '1847 – 1851',
      title: 'The moving frame of Frenet and Serret',
      html: R`Jean Frédéric Frenet (in his 1847 thesis) and Joseph Serret (1851) independently attached three perpendicular unit vectors to every point of a curve: tangent $\mathbf{T}$, normal $\mathbf{N}$, binormal $\mathbf{B}$. Their formulas say how this frame rotates as you move: curvature $\kappa$ tilts $\mathbf{T}$ toward $\mathbf{N}$, and torsion $\tau$ twists the frame around $\mathbf{T}$. Together $\kappa$ and $\tau$ determine the curve completely, up to its position in space.`,
      limitation: R`Written out in coordinates, their nine scalar equations were heavy going; the geometry was clearer than the algebra.`,
    },
    {
      year: '1880s – 1901', person: 'gibbs',
      title: 'One vector function does it all',
      html: R`Gibbs–Heaviside vector notation collapsed the three coordinate equations into one: a single vector function $\mathbf{r}(t)$, with velocity $\mathbf{r}'(t)$, acceleration $\mathbf{r}''(t)$, and curvature $\kappa=|\mathbf{r}'\times\mathbf{r}''|/|\mathbf{r}'|^3$. Newton's law became the single equation $\mathbf{F}=m\mathbf{r}''$, and the Frenet–Serret formulas fit on three short lines.`,
    },
  ],
  compare: {
    title: 'Why we describe curves with r(t)',
    methods: [
      { name: 'Intersection of two surfaces', era: 'Clairaut, 1731',
        pros: [R`Natural when the curve really is where two surfaces meet`, R`Uses familiar $y=f(x)$-style equations`],
        cons: [R`Fails or splits into pieces when the curve doubles back`, R`Contains no notion of motion, speed, or direction of travel`] },
      { name: 'Vector function of time, r(t)', era: 'Euler to Gibbs',
        pros: [R`Handles any path, including loops and knots, in one formula`, R`Derivatives give velocity and acceleration directly: ready-made for physics`],
        cons: [R`The same curve has infinitely many parametrizations, so speed depends on your choice of $t$`] },
      { name: 'Arc length and the Frenet frame', era: '1847 – 1851',
        pros: [R`Intrinsic: $\kappa$ and $\tau$ depend only on the shape, not on speed or axes`, R`Two functions $\kappa(s),\tau(s)$ pin down the whole curve`],
        cons: [R`The arc-length integral is often impossible in closed form, so reparametrizing by $s$ is rarely practical by hand`] },
    ],
    verdict: R`We compute with $\mathbf{r}(t)$ because it is general and its derivatives are physically meaningful, then extract shape information ($\mathbf{T}$, $\kappa$) through formulas that do not care which parametrization you used. You get the convenience of time-based motion and the honesty of intrinsic geometry.`,
  },
  quiz: {
    q: R`What did Frenet and Serret contribute to the study of space curves?`,
    choices: [
      R`A moving frame $\mathbf{T},\mathbf{N},\mathbf{B}$ whose rotation is governed by curvature and torsion`,
      R`The first proof that planets move in ellipses`,
      R`The idea of projecting a curve onto two coordinate planes`,
      R`The cross product`,
    ],
    answer: 0,
    explain: R`Frenet (1847) and Serret (1851) found the formulas for how the tangent–normal–binormal frame turns as you move along a curve; curvature and torsion describe the curve completely.`,
  },
});

CJ.addOrigin('partials', {
  title: 'Change When Everything Varies at Once',
  era: 'c. 1690 – 1900s',
  question: R`A vibrating string's height depends on both position and time; a gas's pressure depends on temperature and volume. How do you talk about the rate of change of something that depends on several variables at once?`,
  chapters: [
    {
      year: '1690s – 1720s', person: 'leibniz',
      title: 'Families of curves',
      html: R`Leibniz and the Bernoulli brothers studied whole families of curves, like $y=f(x,a)$ where $a$ is a parameter, and differentiated with respect to $x$ along one curve or with respect to $a$ to move between curves. Around 1720 Nicolaus Bernoulli (nephew of Jakob and Johann) used the fact that the order of these two differentiations does not matter, an early form of $f_{xy}=f_{yx}$.`,
      limitation: R`These were clever special tricks inside particular problems; there was no general notation or theory of functions of several variables yet.`,
    },
    {
      year: '1734 – 1740s', person: 'euler',
      title: 'Euler and Clairaut make it systematic',
      html: R`Euler and Clairaut treated functions of two variables directly, differentiating with one variable held fixed. Euler wrote these with parentheses, $\left(\dfrac{dz}{dx}\right)$, to signal "the other variable is held constant", and both used the symmetry of mixed partials to test when an expression $P\,dx+Q\,dy$ is the differential of some function, the same test you will see again for conservative vector fields.`,
      limitation: R`The notation was easy to confuse with ordinary derivatives, and the symmetry of mixed partials was assumed rather than proved.`,
    },
    {
      year: '1747',
      title: 'The first partial differential equation',
      html: R`Jean le Rond d'Alembert modelled a vibrating string with height $u(x,t)$ and derived the wave equation $u_{tt}=c^2u_{xx}$. Euler and Daniel Bernoulli joined in, and a famous argument followed over which functions could count as solutions. Partial derivatives were no longer just a tool: they were the language of physics.`,
      limitation: R`The debate exposed that nobody had a precise definition of "function", let alone of when partial derivatives exist and behave well.`,
    },
    {
      year: '1786 / 1841',
      title: 'The curly ∂ arrives (twice)',
      html: R`Adrien-Marie Legendre introduced the curly symbol $\partial$ for partial derivatives in 1786, then dropped it. Carl Jacobi revived it in 1841, and this time it stuck: $\dfrac{\partial f}{\partial x}$ tells the reader at a glance that other variables are being held fixed.`,
    },
    {
      year: '1873 – 1900s',
      title: 'Partials are not enough',
      html: R`Hermann Schwarz gave a rigorous proof in 1873 that $f_{xy}=f_{yx}$ when the mixed partials are continuous, and others (Peano among them) produced counterexamples when they are not. Mathematicians also noticed that a function can have both partial derivatives at a point yet not even be continuous there, for example $f(x,y)=\dfrac{xy}{x^2+y^2}$ with $f(0,0)=0$. The fix, developed by Otto Stolz, later Maurice Fréchet and others, was to define "differentiable" as having a good <i>tangent-plane</i> (linear) approximation.`,
    },
  ],
  compare: {
    title: 'Why we define differentiability by tangent planes',
    methods: [
      { name: 'Partial derivatives only', era: 'Euler, 1700s',
        pros: [R`Easy to compute: freeze the other variables and use Calc I rules`, R`Directly measure rates along the axes`],
        cons: [R`They look only along two lines through the point; a function can have both partials and still jump`, R`Say nothing about other directions`] },
      { name: 'Total derivative (linear approximation)', era: 'Late 1800s – 1900s',
        pros: [R`Guarantees the surface really looks like a plane up close, so every directional derivative exists`, R`Makes the multivariable chain rule and the gradient work`],
        cons: [R`Harder to check straight from the definition`] },
    ],
    verdict: R`Modern calculus uses both: the definition of differentiability is the tangent-plane approximation, but a theorem says that if the partial derivatives exist and are continuous, the function is differentiable. So in practice you compute with easy partials and trust them because of the stronger definition behind them.`,
  },
  quiz: {
    q: R`Why did mathematicians decide partial derivatives alone were not a good enough definition of "differentiable"?`,
    choices: [
      R`Partial derivatives cannot be computed for polynomials`,
      R`A function can have both partial derivatives at a point and still fail to be continuous there`,
      R`Partial derivatives depend on which units you use`,
    ],
    answer: 1,
    explain: R`Partials only look along the $x$ and $y$ directions. For $\dfrac{xy}{x^2+y^2}$ (with value $0$ at the origin), both partials at $(0,0)$ are $0$, yet the function jumps along the line $y=x$. The tangent-plane definition rules this out.`,
  },
});

CJ.addOrigin('gradient', {
  title: 'Potentials, Nabla, and Steepest Descent',
  era: '1773 – 1986',
  question: R`A function of several variables can change at a different rate in every direction. Is there one object that holds all of those rates at once, and tells you which way is "most uphill"?`,
  chapters: [
    {
      year: '1773', person: 'lagrange',
      title: 'Force as the slope of a potential',
      html: R`While studying gravitational attraction, Joseph-Louis Lagrange noticed that the three components of the gravitational force could all be obtained as partial derivatives of a single function. Pierre-Simon Laplace used the same function heavily in the 1780s. One scalar function instead of three force components: this is the gradient idea, $\mathbf{F}=\nabla V$, before it had a name.`,
      limitation: R`It was a useful computational trick, written out component by component, with no single symbol or geometric picture of "the direction of steepest increase".`,
    },
    {
      year: '1828', person: 'green',
      title: 'Green names the potential',
      html: R`In his self-published 1828 essay, George Green called this function the <i>potential</i> and built a theory of electricity and magnetism on it. Level surfaces of the potential (equipotentials) and the forces crossing them at right angles became central images in physics.`,
    },
    {
      year: '1840s – 1850s', person: 'hamilton',
      title: 'An operator called nabla',
      html: R`In his quaternion work, William Rowan Hamilton introduced a single differential operator, written with a sideways triangle symbol, that combined $\dfrac{\partial}{\partial x},\dfrac{\partial}{\partial y},\dfrac{\partial}{\partial z}$ with $\mathbf{i},\mathbf{j},\mathbf{k}$. The upside-down triangle $\nabla$ took over later; around 1870 Tait and Maxwell nicknamed it "nabla" after a harp-shaped ancient instrument. Gibbs's vector analysis then gave the name <b>grad</b> to $\nabla f$.`,
      limitation: R`In quaternion form, applying $\nabla$ to a vector produced a mix of what we now call divergence and curl; it took Gibbs and Heaviside to separate the gradient, divergence, and curl cleanly.`,
    },
    {
      year: '1847', person: 'cauchy',
      title: 'Walking downhill',
      html: R`Augustin-Louis Cauchy proposed solving systems of equations by repeatedly stepping in the direction of $-\nabla f$, the steepest way down. It needs only first derivatives, and each step is cheap.`,
      limitation: R`In long, narrow valleys steepest descent zigzags back and forth and can crawl toward the bottom very slowly, which is why later methods add momentum or second-derivative (Hessian) information.`,
    },
    {
      year: '1950s – 1986',
      title: 'From ballistic tables to neural networks',
      html: R`With electronic computers, gradient methods became workhorses of numerical optimization. In 1986 David Rumelhart, Geoffrey Hinton, and Ronald Williams popularized backpropagation, an efficient way to compute the gradient of a neural network's error with respect to millions of weights. Training modern AI systems is, at heart, Cauchy's 1847 idea run at enormous scale.`,
    },
  ],
  compare: {
    title: 'Why one gradient beats infinitely many limits',
    methods: [
      { name: 'Limit definition in each direction', era: 'Definition',
        pros: [R`Works straight from first principles`, R`Makes the meaning clear: slope along a line in direction $\mathbf{u}$`],
        cons: [R`A brand-new limit for every direction: infinitely many computations`, R`Gives no overall picture of where the function increases fastest`] },
      { name: 'Gradient and dot product', era: 'Lagrange to Gibbs',
        pros: [R`Compute two (or three) partials once, then $D_{\mathbf{u}}f=\nabla f\cdot\mathbf{u}$ for every direction`, R`Geometry for free: $\nabla f$ points steepest uphill, has length equal to the max rate, and is perpendicular to level curves`],
        cons: [R`Requires $f$ to be differentiable, not just to have partials`] },
    ],
    verdict: R`The gradient packages every directional rate into a single vector, and the dot product unpacks any one of them in a line of arithmetic. Because $\nabla f\cdot\mathbf{u}=|\nabla f|\cos\theta$, the "steepest direction" falls out with no extra work, which is exactly what makes gradient methods the default engine of optimization.`,
  },
  quiz: {
    q: R`Cauchy's 1847 method of steepest descent is the ancestor of which modern technique?`,
    choices: [
      R`Gaussian elimination for linear systems`,
      R`The quadratic formula`,
      R`Simpson's rule for integrals`,
      R`Gradient descent, used to train neural networks`,
    ],
    answer: 3,
    explain: R`Cauchy proposed stepping repeatedly in the direction of $-\nabla f$. Gradient descent, with gradients computed by backpropagation, is the same idea applied to functions of millions of variables.`,
  },
});

CJ.addOrigin('lagrange', {
  title: 'Optimizing Under Constraints',
  era: 'Antiquity – 1951',
  question: R`Finding the highest point of a landscape is one thing. But what if you are forced to stay on a path: a bead on a wire, a fence of fixed length, a budget you cannot exceed? How do you find the best point <i>on the constraint</i>?`,
  chapters: [
    {
      year: 'Antiquity',
      title: 'The isoperimetric problem',
      html: R`The legend of Queen Dido, who was granted as much land as an oxhide could enclose and cut it into a thin strip, poses a constrained problem: which shape of fixed perimeter encloses the most area? Greek geometers, notably Zenodorus (probably 2nd century BC), argued that the circle wins among figures they could compare.`,
      limitation: R`The arguments were clever comparisons between particular shapes, with no general method for other constrained problems.`,
    },
    {
      year: 'c. 1636', person: 'fermat',
      title: 'Fermat finds flat spots',
      html: R`Pierre de Fermat's method of <i>adequality</i> located maxima and minima of a single-variable expression by, in effect, setting its derivative to zero, decades before calculus was formalized. This is the "set $f'=0$" rule you learned in Calc I.`,
      limitation: R`It handled one free variable. A constraint had to be eliminated by hand first, which is often messy or impossible.`,
    },
    {
      year: '1744', person: 'euler',
      title: 'Euler and the calculus of variations',
      html: R`In his 1744 book on finding curves with extremal properties, Euler tackled isoperimetric problems in which the unknown is a whole curve and a quantity such as length is held fixed. To handle the constraint, he combined the quantity to optimize with the constrained one using an unknown constant, a multiplier in all but name.`,
      limitation: R`Euler's methods leaned on geometric approximations and varied from problem to problem.`,
    },
    {
      year: '1755 – 1797', person: 'lagrange',
      title: "Lagrange's multiplier",
      html: R`As a teenager in 1755, Lagrange wrote to Euler with a purely analytic method for these variational problems; Euler adopted it and named the subject the calculus of variations. In <i>Mécanique analytique</i> (1788), Lagrange handled mechanical constraints by adding $\lambda\cdot(\text{constraint})$ to his equations, and in his 1797 <i>Théorie des fonctions analytiques</i> he applied the same idea to ordinary maxima and minima: at a constrained extremum, $\nabla f=\lambda\nabla g$.`,
      limitation: R`The method handles equality constraints only; it says nothing about limits like "spend <i>at most</i> 100 dollars".`,
    },
    {
      year: '1939 / 1951',
      title: 'Inequalities: Karush, Kuhn and Tucker',
      html: R`William Karush, in a 1939 master's thesis, and Harold Kuhn and Albert Tucker, in a 1951 paper, extended multipliers to inequality constraints. The resulting KKT conditions are the foundation of modern optimization in economics, engineering, and machine learning, and the multiplier gained an economic name: a <i>shadow price</i>, the rate at which the optimum improves if the constraint is loosened.`,
    },
  ],
  compare: {
    title: 'Why multipliers instead of substitution?',
    methods: [
      { name: 'Substitute the constraint', era: 'Calc I style',
        pros: [R`Turns the problem into familiar one-variable optimization`, R`Quick when the constraint is easy to solve, like $y=20-x$`],
        cons: [R`Often impossible: try solving $x^3+xy+y^3=1$ for $y$`, R`Breaks symmetry and can hide solutions (e.g. solving $x^2+y^2=1$ as $y=\sqrt{1-x^2}$ loses the bottom half)`] },
      { name: 'Parametrize the constraint', era: 'Classical',
        pros: [R`Excellent when the curve has a natural parametrization, like $x=\cos t$, $y=\sin t$`],
        cons: [R`Only works for curves you can parametrize; surfaces need two parameters and it gets messy fast`] },
      { name: 'Lagrange multipliers', era: '1788 – 1797',
        pros: [R`Never requires solving the constraint: just $\nabla f=\lambda\nabla g$, $g=c$`, R`Treats all variables symmetrically, scales to many variables and several constraints`, R`$\lambda$ itself is meaningful: the sensitivity of the optimum to the constraint`],
        cons: [R`Produces a system of (often nonlinear) equations you still have to solve`, R`Finds candidates only: compare values or check boundaries to pick the max and min`] },
    ],
    verdict: R`Substitution is fine for toy problems, but real constraints rarely solve neatly. Lagrange's geometric insight (at the best point, the constraint curve is tangent to a level curve, so the gradients are parallel) turns any equality-constrained problem into a symmetric system of equations, and generalizes all the way to the KKT conditions behind modern optimization.`,
  },
  quiz: {
    q: R`Where did Lagrange first use multipliers to handle constraints, in this case physical ones like a bead confined to a wire?`,
    choices: [
      R`In <i>Mécanique analytique</i> (1788), his treatise on mechanics`,
      R`In a letter to Newton about planetary orbits`,
      R`In Kuhn and Tucker's 1951 paper`,
      R`In Fermat's work on adequality`,
    ],
    answer: 0,
    explain: R`<i>Mécanique analytique</i> used multipliers to build constraint forces into the equations of motion; Lagrange later applied the idea to ordinary constrained maxima and minima (1797). Newton died in 1727, before Lagrange's major work.`,
  },
});

CJ.addOrigin('multiple', {
  title: 'Slicing Solids, from Archimedes to Fubini',
  era: 'c. 250 BC – 1907',
  question: R`How do you find the volume, mass, or center of gravity of a solid whose shape or density changes from point to point?`,
  chapters: [
    {
      year: 'c. 250 BC', person: 'archimedes',
      title: 'Weighing slices',
      html: R`In <i>The Method</i>, a text lost for centuries and rediscovered in a palimpsest in 1906, Archimedes imagined a sphere, a cone, and a cylinder cut into thin parallel slices and balanced the slices against each other on a lever. This is how he discovered that a sphere has two-thirds the volume of its circumscribing cylinder, which he then proved rigorously by exhaustion.`,
      limitation: R`Each solid needed its own ingenious balancing argument; there was no general procedure.`,
    },
    {
      year: 'c. 5th century / 1635', person: 'cavalieri',
      title: 'Equal slices, equal volumes',
      html: R`In China, Zu Gengzhi (son of the astronomer Zu Chongzhi) stated around the 5th century that solids with equal cross-sections at every height have equal volumes, and used it to find the volume of a sphere. Bonaventura Cavalieri reached the same principle independently in 1635. Slicing a solid and adding up cross-sectional areas is exactly an iterated integral.`,
      limitation: R`"Adding up infinitely many slices" had no rigorous meaning, and the method did not handle varying density.`,
    },
    {
      year: '1769 – 1773', person: 'euler',
      title: 'Double and triple integrals',
      html: R`Euler treated double integrals as repeated single integrals and in 1769 worked out how to change variables in them. Lagrange extended the idea to triple integrals in 1773, introducing spherical coordinates to compute the gravitational pull of an ellipsoid. The scaling factor that appears (later named the Jacobian, after Carl Jacobi's 1841 study) explains the extra $r$ in $r\,dr\,d\theta$.`,
      limitation: R`They took for granted that you could integrate in either order and always get the same answer.`,
    },
    {
      year: '1814 – 1854', person: 'cauchy',
      title: 'When the order matters',
      html: R`In an 1814 memoir, Cauchy pointed out that for some badly behaved integrands, integrating in $x$ first and in $y$ first give <i>different</i> results. Riemann's 1854 definition of the integral as a limit of sums made it possible to define a double integral directly, as a limit of tiny boxes, rather than as two single integrals stacked together.`,
    },
    {
      year: '1907',
      title: "Fubini's theorem",
      html: R`Guido Fubini proved general conditions (in the newer Lebesgue theory) under which a double integral equals either iterated integral. For the continuous functions on nice regions you meet in this course, those conditions always hold, which is why you are allowed to swap $dx\,dy$ for $dy\,dx$ to make a problem easier.`,
    },
  ],
  compare: {
    title: 'Rectangular, polar/spherical, or random?',
    methods: [
      { name: 'Rectangular coordinates', era: 'Euler, 1700s',
        pros: [R`Simple limits for boxes and regions between graphs`, R`The area element is just $dx\,dy$`],
        cons: [R`Circles and spheres give ugly limits like $\sqrt{1-x^2}$ and hard integrands`] },
      { name: 'Polar, cylindrical, spherical', era: 'Euler and Lagrange, 1769 – 1773',
        pros: [R`Disks, rings, cones, and balls become rectangles in $(r,\theta)$ or $(\rho,\phi,\theta)$`, R`Radially symmetric integrands like $e^{-(x^2+y^2)}$ become integrable`],
        cons: [R`You must remember the Jacobian factor $r$ or $\rho^2\sin\phi$`, R`Square or irregular regions become harder`] },
      { name: 'Monte Carlo (random sampling)', era: '1940s',
        pros: [R`Developed by Stanislaw Ulam, John von Neumann, and colleagues at Los Alamos; its accuracy barely depends on the number of dimensions`, R`Works for any shape you can test points against`],
        cons: [R`Only approximate, and converges slowly in low dimensions`] },
    ],
    verdict: R`Match the coordinates to the symmetry of the problem. The underlying integral is the same, but the right coordinates turn curved boundaries into constant limits and nasty integrands into easy ones; this is why Lagrange invented spherical coordinates for an ellipsoid problem in the first place. For very high-dimensional integrals, where no coordinates help, random sampling takes over.`,
  },
  quiz: {
    q: R`What does Fubini's theorem (1907) guarantee?`,
    choices: [
      R`Every function has an antiderivative`,
      R`Under suitable conditions, a double integral equals either iterated integral, so the order of integration can be swapped`,
      R`The volume of a sphere is two-thirds that of its cylinder`,
    ],
    answer: 1,
    explain: R`Cauchy had shown the order <i>can</i> matter for badly behaved integrands; Fubini identified when it does not. For continuous functions on ordinary regions, $\iint f\,dx\,dy=\iint f\,dy\,dx$.`,
  },
});

CJ.addOrigin('fields', {
  title: 'Fields, Flows, and Work',
  era: '1757 – 1873',
  question: R`Gravity, wind, and electric force act at every point of space at once, and a moving object feels them all along its path. How do you describe a force that fills space, and how much total push it gives an object traveling along a curve?`,
  chapters: [
    {
      year: '1757', person: 'euler',
      title: 'A velocity at every point',
      html: R`Euler's equations of fluid motion described a fluid not by tracking each particle, but by giving the velocity $\mathbf{v}(x,y,z,t)$ at every point of space. This is a vector field, decades before the term existed: an arrow attached to every location.`,
      limitation: R`Without vector notation, every equation had three components and the physical picture of circulation and flow was buried in algebra.`,
    },
    {
      year: '1825', person: 'cauchy',
      title: 'Integrals along paths',
      html: R`Cauchy studied integrals of complex functions taken along paths in the plane between two points and discovered that, for well-behaved functions, the answer does not depend on which path you take, as long as you do not loop around a bad point. This is the first deep theory of line integrals and path independence.`,
    },
    {
      year: '1829',
      title: 'Coriolis defines work',
      html: R`The engineer Gaspard-Gustave Coriolis gave the name <i>work</i> (travail) to force times distance moved in the direction of the force, and tied it to the change in kinetic energy. When the force and path both vary, work becomes the line integral $\int_C\mathbf{F}\cdot d\mathbf{r}$.`,
    },
    {
      year: '1840s', person: 'green',
      title: 'Conservative forces and energy',
      html: R`For forces that come from a potential, such as gravity and electrostatics (as Lagrange, Laplace, and Green had shown), work depends only on the endpoints: the change in potential. Hermann von Helmholtz's 1847 essay on the conservation of "force" (we would say energy) made this a pillar of physics: in a conservative field, energy lost going one way is recovered coming back.`,
      limitation: R`Not every field is conservative: friction, magnetic fields around a current, and swirling flows do work around closed loops.`,
    },
    {
      year: '1830s – 1873',
      title: "Faraday's lines of force become Maxwell's fields",
      html: R`Michael Faraday, with little formal mathematics, pictured electric and magnetic effects as lines of force filling space. James Clerk Maxwell translated those pictures into mathematics in papers from 1855 onward and in his 1873 <i>Treatise</i>. The field stopped being bookkeeping for "action at a distance" and became a physical thing that stores energy and carries waves, light among them.`,
    },
  ],
  compare: {
    title: 'Three ways to compute work',
    methods: [
      { name: 'Parametrize the path', era: 'General method',
        pros: [R`Always works: $\int_a^b\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt$`, R`Needed for non-conservative fields`],
        cons: [R`Requires a parametrization and can lead to hard integrals`] },
      { name: 'Potential function', era: 'Lagrange, Green, Helmholtz',
        pros: [R`If $\mathbf{F}=\nabla f$, work is just $f(\text{end})-f(\text{start})$: no path needed`, R`Explains energy conservation`],
        cons: [R`Only for conservative fields; you must first test $P_y=Q_x$ (on a region without holes)`] },
      { name: "Green's theorem (next lesson)", era: '1828 – 1850s',
        pros: [R`Turns a hard closed-loop integral into a double integral of $Q_x-P_y$ over the inside`],
        cons: [R`Only for closed curves, and the field must be smooth everywhere inside`] },
    ],
    verdict: R`Check for a potential first: in physics, the most important fields (gravity, electrostatics) are conservative, and the fundamental theorem for line integrals turns work into simple subtraction. Fall back to parametrizing only when the field genuinely circulates, which is the case Green and Stokes made manageable.`,
  },
  quiz: {
    q: R`For a conservative field $\mathbf{F}=\nabla f$, the work done moving between two points…`,
    choices: [
      R`depends on the length of the path`,
      R`is always zero`,
      R`depends only on the endpoints: it equals $f(\text{end})-f(\text{start})$`,
      R`can only be found numerically`,
    ],
    answer: 2,
    explain: R`This is the fundamental theorem for line integrals, the mathematical form of energy conservation that Helmholtz and others championed in the 1840s.`,
  },
});

CJ.addOrigin('theorems', {
  title: 'Inside Equals Boundary',
  era: '1813 – 1945',
  question: R`Measuring a field everywhere inside a region is hard; measuring it along the boundary is often easy (or the other way round). Is there an exact link between what a field does inside a region and what happens on its edge?`,
  chapters: [
    {
      year: '1813', person: 'gauss',
      title: "Gauss and gravity's flux",
      html: R`Studying the gravitational attraction of ellipsoids, Gauss used special cases of what we now call the divergence theorem: the total "outflow" of a field through a closed surface equals the total source strength inside. Lagrange had glimpsed related identities in 1762. Today Gauss's law in electrostatics, and the habit of calling it "Gauss's theorem", preserve the connection.`,
      limitation: R`These were tools for specific physical problems rather than a general theorem about any smooth field and any region.`,
    },
    {
      year: '1826 – 1831', person: 'ostrogradsky',
      title: "Ostrogradsky's general proof",
      html: R`Mikhail Ostrogradsky, a Ukrainian-born mathematician who studied in Paris, presented a general proof of the divergence theorem to the Paris Academy in 1826, published in 1831: the flux of $\mathbf{F}$ through a closed surface equals the triple integral of $\nabla\cdot\mathbf{F}$ inside. This is why it is sometimes called the Gauss–Ostrogradsky theorem.`,
    },
    {
      year: '1828', person: 'green',
      title: "Green's essay",
      html: R`George Green's 1828 <i>Essay</i> proved identities relating integrals over a solid to integrals over its boundary surface and used them to build the theory of electric potential. It sold to only about fifty subscribers and was ignored until William Thomson (later Lord Kelvin) found a copy in 1845. The flat, two-dimensional version we call Green's theorem was stated by Cauchy in 1846 and proved by Riemann in his 1851 doctoral dissertation; Green's name was attached because of the essay's influence.`,
      limitation: R`Each version (plane, surface, solid) was discovered and proved separately, as if they were different theorems.`,
    },
    {
      year: '1850 – 1854', person: 'stokes',
      title: 'A letter and an exam question',
      html: R`In a letter dated July 1850, Kelvin told George Gabriel Stokes about a theorem relating the circulation of a field around a loop to the curl passing through any surface spanning it. Stokes set it as a question on the 1854 Smith's Prize examination at Cambridge, and from then on it carried his name. One of the candidates sitting that exam was a young James Clerk Maxwell.`,
    },
    {
      year: '1860s – 1945',
      title: "Maxwell's equations, and one theorem to rule them all",
      html: R`Maxwell used these integral theorems to move freely between the integral form of electromagnetism (what happens around loops and through surfaces) and the differential form (what happens at each point), and Heaviside later boiled the result down to four vector equations. In the early 20th century, the work of Henri Poincaré, Élie Cartan, and others on differential forms showed that the fundamental theorem of calculus, Green, Stokes, and divergence are all one statement: $\int_M d\omega=\int_{\partial M}\omega$.`,
    },
  ],
  compare: {
    title: 'Boundary or interior: which integral should you compute?',
    methods: [
      { name: 'Compute the boundary integral directly', era: 'Line-integral methods',
        pros: [R`Needs nothing beyond parametrization`, R`Required when the field is not smooth everywhere inside`],
        cons: [R`Closed surfaces may need several pieces (a cylinder has a side, a top, a bottom), each with its own parametrization and normal`] },
      { name: 'Use the theorem (curl or divergence inside)', era: '1826 – 1854',
        pros: [R`Often replaces several messy pieces with one easy integral (divergence is frequently a constant)`, R`Turns local physical laws (a point-by-point equation) into global ones (total flux) and back again`],
        cons: [R`Requires the field to be smooth throughout the region, holes included; and orientation conventions must be followed carefully`] },
      { name: 'Generalized Stokes (differential forms)', era: 'Early 1900s',
        pros: [R`One theorem for every dimension; explains why all the versions look alike`],
        cons: [R`Requires new machinery (forms, exterior derivative) beyond a first calculus course`] },
    ],
    verdict: R`These theorems won because they let you choose the easier side of the equation, and because physics needs both views: Maxwell's equations are written pointwise with div and curl, but measured with loops and surfaces. Seeing them as one theorem, the higher-dimensional fundamental theorem of calculus, is the payoff of the entire course.`,
  },
  quiz: {
    q: R`How did Stokes' theorem come to bear Stokes' name?`,
    choices: [
      R`Stokes discovered it while deriving the Navier–Stokes equations in 1845`,
      R`It appeared in Green's 1828 essay, which Stokes published`,
      R`Gauss named it after Stokes in 1813`,
      R`Kelvin described it to Stokes in an 1850 letter, and Stokes set it as an 1854 Smith's Prize exam question`,
    ],
    answer: 3,
    explain: R`The theorem is really Kelvin's (in an 1850 letter), but Stokes put it on the 1854 Smith's Prize exam at Cambridge, which Maxwell sat, and the name stuck.`,
  },
});
