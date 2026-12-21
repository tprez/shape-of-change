/* People referenced by history blocks and origin stories. Dates for ancient and medieval figures are approximate. */

import { CJ, R } from '../core.js';

CJ.addPeople({
  zeno: {
    name: 'Zeno of Elea', born: -490, died: -430, place: 'Elea (southern Italy)', title: 'Philosopher of paradox',
    bio: R`A Greek philosopher and follower of Parmenides; his dates are only approximate (born around 490 BC). None of his writings survive; we know his arguments mainly through Aristotle and Plato. His paradoxes, such as Achilles and the tortoise and the dichotomy, argue that motion requires completing infinitely many steps. They were not fully answered until limits and convergent series gave infinite sums a precise meaning.`,
    contributions: [R`Paradoxes of motion: the dichotomy, Achilles, the arrow`, R`Forced later mathematicians to confront infinite division`],
    fact: R`Aristotle reportedly called him the inventor of dialectic, the art of argument by drawing contradictions out of an opponent's assumptions.`,
  },
  archimedes: {
    name: 'Archimedes of Syracuse', born: -287, died: -212, place: 'Syracuse, Sicily', title: 'Greatest mathematician of antiquity',
    bio: R`Archimedes worked in the Greek city of Syracuse and anticipated integral calculus by nearly two thousand years. Using the method of exhaustion, he found the area of a parabolic segment, the volume and surface area of the sphere, and tight bounds on $\pi$. He was also an engineer and physicist who founded statics and hydrostatics. He was killed when Roman forces captured Syracuse.`,
    contributions: [R`Area of a parabolic segment by exhaustion ($\frac43$ of the inscribed triangle)`, R`Sphere has $\frac23$ the volume and surface of its circumscribing cylinder`, R`$3\frac{10}{71} < \pi < 3\frac17$ using 96-sided polygons`, R`<i>The Method</i>: discovering results by slicing and balancing`],
    fact: R`His treatise <i>The Method</i> survived only because a medieval scribe scraped it off and wrote a prayer book over it; it was identified in 1906.`,
  },
  madhava: {
    name: 'Madhava of Sangamagrama', born: 1340, died: 1425, place: 'Kerala, India', title: 'Founder of the Kerala school',
    bio: R`Madhava lived in Kerala in southern India; his dates are approximate (roughly 1340 to 1425). Almost none of his own writing survives, but later members of the Kerala school, such as Nilakantha and Jyesthadeva, credit him with infinite series for sine, cosine and arctangent. He also found correction terms that made the slowly converging series for $\pi$ practical for computation.`,
    contributions: [R`Power series for $\sin$, $\cos$, $\arctan$`, R`$\frac{\pi}{4} = 1 - \frac13 + \frac15 - \cdots$ with error-correction terms`, R`$\pi$ correct to about 11 decimal places`],
    fact: R`His series results predate their European rediscovery by Gregory, Newton and Leibniz by about 250 years.`,
  },
  cavalieri: {
    name: 'Bonaventura Cavalieri', born: 1598, died: 1647, place: 'Italy (Milan, Bologna)', title: 'Master of indivisibles',
    bio: R`Cavalieri was a member of the Jesuati religious order and a protégé of Galileo, who helped him obtain the mathematics chair at Bologna. His 1635 <i>Geometria indivisibilibus</i> treated areas as made of lines and volumes as made of planes, giving a fast way to compare shapes. The method was controversial but widely used, and it led directly toward integral calculus.`,
    contributions: [R`Cavalieri's principle: equal cross-sections imply equal volumes`, R`Effectively computed $\int_0^a x^n\,dx = \frac{a^{n+1}}{n+1}$ for many $n$`, R`Promoted logarithms in Italy`],
    fact: R`He suffered from gout for much of his life; tradition says he took up mathematics partly to take his mind off the pain.`,
  },
  descartes: {
    name: 'René Descartes', born: 1596, died: 1650, place: 'France (later the Netherlands)', title: 'Father of analytic geometry',
    bio: R`Descartes was a French philosopher and mathematician who spent most of his working life in the Netherlands. His 1637 essay <i>La Géométrie</i> joined algebra to geometry, showing that curves could be described by equations in $x$ and $y$. That idea is what made calculus possible: once a curve is an equation, its tangents and areas can be computed. He died in Stockholm after moving there to tutor Queen Christina.`,
    contributions: [R`Coordinates: curves as equations`, R`Modern notation for powers ($x^2$, $x^3$) and letters $x, y, z$ for unknowns`, R`A method of normals for finding tangent lines`],
    fact: R`He is the source of "I think, therefore I am" — he was at least as famous as a philosopher as a mathematician.`,
  },
  fermat: {
    name: 'Pierre de Fermat', born: 1601, died: 1665, place: 'Toulouse, France', title: 'Pioneer of tangents and extrema',
    bio: R`Fermat was a lawyer and magistrate in Toulouse who did mathematics in his spare time, mostly communicated by letter. His birth year is uncertain (1601 or about 1607). In the 1630s he found maxima, minima and tangent lines with a method called adequality that is essentially setting a derivative to zero, and he computed areas under $y = x^n$. He also co-founded probability theory with Pascal and shaped modern number theory.`,
    contributions: [R`Adequality: an early derivative test for maxima and minima`, R`Tangent lines to algebraic curves`, R`Areas under $y = x^n$, including fractional $n$`, R`Principle of least time in optics`],
    fact: R`His "Last Theorem," scribbled in a book margin with the claim that the margin was too small for the proof, was finally proved by Andrew Wiles in 1994.`,
  },
  barrow: {
    name: 'Isaac Barrow', born: 1630, died: 1677, place: 'England', title: 'Newton\'s predecessor at Cambridge',
    bio: R`Barrow was the first Lucasian Professor of Mathematics at Cambridge. His <i>Lectiones geometricae</i> (1670) contains, in geometric form, a version of the relationship between tangents and areas that we now call the Fundamental Theorem of Calculus. In 1669 he resigned his chair, and Newton succeeded him; Barrow turned to theology and became Master of Trinity College.`,
    contributions: [R`Geometric form of the Fundamental Theorem of Calculus`, R`Tangent methods using a "differential triangle"`, R`Editions of Euclid and Archimedes`],
    fact: R`He was also a noted classical scholar and preacher; his sermons were published and read long after his death.`,
  },
  newton: {
    name: 'Isaac Newton', born: 1643, died: 1727, place: 'England', title: 'Co-inventor of calculus',
    bio: R`Newton developed his "method of fluxions" in 1665–66, while Cambridge was closed by plague, treating quantities as flowing in time. He discovered the general binomial series and the inverse relationship between differentiation and integration, but published little of it for decades. His <i>Principia</i> (1687) used geometry and limits to derive planetary motion from universal gravitation. (He was born on Christmas Day 1642 by the calendar England then used, which is January 1643 in the modern calendar.)`,
    contributions: [R`Fluxions: derivatives as rates of change in time`, R`General binomial series $(1+x)^r$`, R`Laws of motion and universal gravitation`, R`Newton's method for solving equations`],
    fact: R`He spent his last three decades running the Royal Mint, where he personally pursued counterfeiters.`,
  },
  leibniz: {
    name: 'Gottfried Wilhelm Leibniz', born: 1646, died: 1716, place: 'Leipzig, Germany', title: 'Co-inventor of calculus',
    bio: R`Leibniz was a philosopher, diplomat and polymath who developed calculus independently of Newton during his years in Paris (1672–76). He invented the notation $dx$, $\frac{dy}{dx}$ and $\int$, which makes the rules practically do the work for you, and he published first, in 1684 and 1686. A bitter priority dispute with Newton's supporters followed, but his notation won and is what we use today.`,
    contributions: [R`The notation $\frac{dy}{dx}$ and $\int y\,dx$`, R`Product rule and rules of differentiation published in 1684`, R`Transmutation theorem (integration by parts)`, R`Binary arithmetic and a mechanical calculator`],
    fact: R`He built a calculating machine, the "stepped reckoner," that could multiply and divide, and he was elected to the Royal Society partly on the strength of it.`,
  },
  bernoulli: {
    name: 'Jacob & Johann Bernoulli', born: 1655, died: 1748, place: 'Basel, Switzerland', title: 'The brothers who spread calculus',
    bio: R`This entry covers two brothers: Jacob (1655–1705) and his younger brother Johann (1667–1748); the dates shown span Jacob's birth to Johann's death. Among the first to master Leibniz's calculus, they solved problems like the catenary and the brachistochrone and spread the new methods across Europe. They were also fierce rivals who quarrelled publicly. Johann taught the Marquis de L'Hôpital and, later, the young Euler.`,
    contributions: [R`Jacob: the law of large numbers, polar coordinates, the logarithmic spiral, divergence of the harmonic series`, R`Johann: L'Hôpital's rule, the brachistochrone challenge (1696), integration of rational functions`, R`Both: the catenary (hanging chain) problem, 1690–91`],
    fact: R`The family produced at least eight notable mathematicians across three generations, including Johann's son Daniel of Bernoulli's principle in fluid flow.`,
  },
  lhopital: {
    name: 'Guillaume de L\'Hôpital', born: 1661, died: 1704, place: 'France', title: 'Author of the first calculus textbook',
    bio: R`The Marquis de L'Hôpital was a French nobleman and capable mathematician who hired Johann Bernoulli to teach him the new calculus. In 1696 he published <i>Analyse des infiniment petits</i>, the first textbook on differential calculus, which spread Leibniz's methods widely. The rule for $\frac00$ limits in it came from Bernoulli, as their surviving correspondence shows.`,
    contributions: [R`<i>Analyse des infiniment petits</i> (1696), the first differential calculus textbook`, R`Popularized L'Hôpital's rule`, R`Solved the brachistochrone problem in 1697`],
    fact: R`His preface acknowledged a debt to Leibniz and the Bernoullis, but did not single out the rule as Bernoulli's.`,
  },
  agnesi: {
    name: 'Maria Gaetana Agnesi', born: 1718, died: 1799, place: 'Milan, Italy', title: 'Author of a landmark calculus textbook',
    bio: R`Agnesi was a child prodigy in languages who turned to mathematics. Her two-volume <i>Instituzioni analitiche</i> (1748) presented algebra, differential and integral calculus clearly in one work, and it was translated into French and English. Pope Benedict XIV appointed her to a professorship at the University of Bologna, though she seems never to have actually taught there. She later devoted her life to charity and care of the poor.`,
    contributions: [R`<i>Instituzioni analitiche</i> (1748), a unified calculus textbook`, R`Clear treatment of the curve now called the witch of Agnesi`],
    fact: R`She was one of the first women in Europe to be appointed a university professor of mathematics.`,
  },
  taylor: {
    name: 'Brook Taylor', born: 1685, died: 1731, place: 'England', title: 'Namesake of Taylor series',
    bio: R`Taylor was an English mathematician and member of the Royal Society. In <i>Methodus incrementorum directa et inversa</i> (1715) he stated the general series that now bears his name, derived from finite differences, and he discussed what is essentially integration by parts. Others, including James Gregory and Newton, had found special cases before him. Its importance was not widely recognized until Lagrange made it central decades later.`,
    contributions: [R`Taylor's theorem / Taylor series (1715)`, R`Early calculus of finite differences`, R`Vibrating-string analysis`],
    fact: R`He also wrote a book on linear perspective for artists, which was used by painters for generations.`,
  },
  maclaurin: {
    name: 'Colin Maclaurin', born: 1698, died: 1746, place: 'Scotland', title: 'Defender of Newton\'s calculus',
    bio: R`Maclaurin was a Scottish prodigy who became a professor at Marischal College, Aberdeen, at 19. His <i>Treatise of Fluxions</i> (1742) was a careful, rigorous defense of Newton's calculus against Bishop Berkeley's criticisms. It contains the integral test for series and makes heavy use of the series centered at $0$, which is why those are called Maclaurin series.`,
    contributions: [R`<i>Treatise of Fluxions</i> (1742)`, R`Maclaurin series and an early integral test`, R`Work on the shape of rotating fluid bodies like the Earth`],
    fact: R`His appointment at 19 stood for centuries as a record for the world's youngest professor. He later helped organize the defense of Edinburgh against the Jacobite army in 1745.`,
  },
  euler: {
    name: 'Leonhard Euler', born: 1707, died: 1783, place: 'Basel, Switzerland (worked in St. Petersburg and Berlin)', title: 'The most prolific mathematician in history',
    bio: R`Euler studied under Johann Bernoulli in Basel and spent his career at the academies of St. Petersburg and Berlin. He wrote influential textbooks on analysis and differential and integral calculus that organized the subject much as we teach it now. He solved the Basel problem, introduced or popularized the notations $f(x)$, $e$, $i$, $\Sigma$ and $\pi$, and worked in nearly every area of mathematics and physics. He lost most of his sight and became almost totally blind, yet his output barely slowed.`,
    contributions: [R`$\sum \frac{1}{n^2} = \frac{\pi^2}{6}$ (1734–35)`, R`$e^{i\theta} = \cos\theta + i\sin\theta$`, R`Systematized integration techniques and differential equations`, R`Founded graph theory (bridges of Königsberg)`],
    fact: R`His collected works, still being published, run to more than 80 volumes.`,
  },
  lagrange: {
    name: 'Joseph-Louis Lagrange', born: 1736, died: 1813, place: 'Turin, Italy (worked in Berlin and Paris)', title: 'Architect of analytical mechanics',
    bio: R`Born in Turin, Lagrange succeeded Euler at the Berlin Academy and later moved to Paris. He tried to found calculus on power series instead of infinitesimals, and while that program failed, it gave us the notation $f'(x)$ and the remainder term of Taylor's theorem. His <i>Mécanique analytique</i> (1788) reformulated mechanics using calculus alone, and his method of multipliers handles constrained optimization.`,
    contributions: [R`Lagrange multipliers for constrained optimization`, R`Taylor remainder $\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$`, R`Prime notation $f'(x)$`, R`Calculus of variations and Lagrangian mechanics`],
    fact: R`The preface of <i>Mécanique analytique</i> warns readers that the book contains no figures at all, only analytic calculations.`,
  },
  gauss: {
    name: 'Carl Friedrich Gauss', born: 1777, died: 1855, place: 'Brunswick, Germany', title: 'Prince of mathematicians',
    bio: R`Gauss worked at Göttingen and transformed number theory, statistics, geometry, astronomy and physics. In 1812 he gave one of the first truly careful convergence analyses of an infinite series. His work on gravitation and electrostatics led to the divergence theorem (often called Gauss's theorem) and Gauss's law, and his study of curved surfaces founded differential geometry.`,
    contributions: [R`Divergence theorem / Gauss's law (special cases)`, R`Normal distribution and least squares`, R`Rigorous convergence of the hypergeometric series (1812)`, R`Intrinsic curvature of surfaces (<i>Theorema egregium</i>)`],
    fact: R`At 19 he showed that a regular 17-sided polygon can be constructed with compass and straightedge, and reportedly wanted a 17-gon on his tombstone.`,
  },
  cauchy: {
    name: 'Augustin-Louis Cauchy', born: 1789, died: 1857, place: 'Paris, France', title: 'Founder of rigorous analysis',
    bio: R`Cauchy trained as an engineer and became a leading figure at the École Polytechnique. His <i>Cours d'analyse</i> (1821) and later lectures based calculus on limits: continuity, derivatives, integrals and series convergence were all defined through them. He also created much of complex analysis and the theory of elasticity, and wrote roughly 800 papers.`,
    contributions: [R`Limit-based definitions of continuity, derivative and integral`, R`Convergence of series: Cauchy criterion, root and ratio tests`, R`Cauchy's mean value theorem (proof of L'Hôpital's rule)`, R`Complex analysis: Cauchy's integral theorem`],
    fact: R`His name is one of the 72 engraved on the Eiffel Tower.`,
  },
  ostrogradsky: {
    name: 'Mikhail Ostrogradsky', born: 1801, died: 1862, place: 'Ukraine (Russian Empire)', title: 'Prover of the divergence theorem',
    bio: R`Ostrogradsky studied at Kharkiv and then in Paris, where he learned from Cauchy, Laplace and Fourier. He presented a general proof of the divergence theorem to the Paris Academy in the 1820s and published it in St. Petersburg around 1831, which is why it is also called Ostrogradsky's theorem. Back in St. Petersburg he became the leading Russian mathematician of his day and an influential teacher.`,
    contributions: [R`General divergence theorem (Gauss–Ostrogradsky)`, R`Integration of rational functions (Ostrogradsky's method)`, R`Change of variables in multiple integrals`, R`Work in mechanics and heat flow`],
    fact: R`Sofia Kovalevskaya's interest in calculus began as a child, when her bedroom was papered with pages of his lecture notes.`,
  },
  green: {
    name: 'George Green', born: 1793, died: 1841, place: 'Nottingham, England', title: 'The self-taught miller',
    bio: R`Green was a baker's son who ran his family's windmill and taught himself mathematics with almost no schooling. In 1828 he published, by subscription to about 50 local readers, an essay on electricity and magnetism containing the integral identity behind Green's theorem and the idea of a potential function. He entered Cambridge as an undergraduate at 40. His essay was almost forgotten until William Thomson (Lord Kelvin) rediscovered it after Green's death.`,
    contributions: [R`Green's theorem relating line integrals and double integrals`, R`Green's functions for solving differential equations`, R`The term "potential" in mathematical physics`],
    fact: R`His windmill in Sneinton, Nottingham, has been restored and works today as a science centre.`,
  },
  hamilton: {
    name: 'William Rowan Hamilton', born: 1805, died: 1865, place: 'Dublin, Ireland', title: 'Inventor of quaternions',
    bio: R`Hamilton was appointed Royal Astronomer of Ireland while still an undergraduate. He reformulated mechanics in a form (Hamiltonian mechanics) that later became the language of quantum theory. Searching for a way to multiply 3D directions, he invented quaternions in 1843; their "vector part" gave rise to the dot and cross products, and he coined the words "scalar" and "vector."`,
    contributions: [R`Quaternions (1843), ancestors of vector algebra`, R`The words "vector" and "scalar"`, R`Use of the operator later written $\nabla$`, R`Hamiltonian mechanics`],
    fact: R`On discovering quaternions he carved $i^2 = j^2 = k^2 = ijk = -1$ into Brougham Bridge in Dublin; a plaque now marks the spot.`,
  },
  weierstrass: {
    name: 'Karl Weierstrass', born: 1815, died: 1897, place: 'Germany', title: 'Father of modern analysis',
    bio: R`Weierstrass spent about fifteen years as a secondary school teacher before his research won him a post in Berlin at nearly 40. His lectures gave the precise epsilon–delta definitions of limits and continuity used today and the concept of uniform convergence. He also shocked mathematicians with a function that is continuous everywhere but differentiable nowhere.`,
    contributions: [R`Epsilon–delta definition of limits`, R`Uniform convergence of series of functions`, R`A continuous, nowhere-differentiable function (presented 1872)`, R`Extreme value and Bolzano–Weierstrass theorems`],
    fact: R`He privately tutored Sofia Kovalevskaya when the University of Berlin would not admit women.`,
  },
  stokes: {
    name: 'George Gabriel Stokes', born: 1819, died: 1903, place: 'Ireland (worked at Cambridge)', title: 'Physicist of fluids and light',
    bio: R`Born in County Sligo, Ireland, Stokes became Lucasian Professor at Cambridge, the chair once held by Newton. He did fundamental work on viscous fluids (the Navier–Stokes equations) and on light. The theorem named after him was first stated by William Thomson (Lord Kelvin) in a letter to Stokes in 1850; Stokes set it as a question on the Smith's Prize exam of 1854, and the name stuck.`,
    contributions: [R`Stokes' theorem (popularized, 1854)`, R`Navier–Stokes equations of fluid flow`, R`Stokes' law of drag`, R`Fluorescence`],
    fact: R`One student who sat the 1854 exam was James Clerk Maxwell, who would use the theorem in his equations of electromagnetism.`,
  },
  riemann: {
    name: 'Bernhard Riemann', born: 1826, died: 1866, place: 'Germany', title: 'Defined the integral we use',
    bio: R`Riemann studied under Gauss at Göttingen and, in a short life, reshaped several fields. In 1854 he gave the definition of the definite integral as a limit of sums that we still call Riemann sums, and in the same work showed that a conditionally convergent series can be rearranged to any sum. His lecture on the foundations of geometry provided the mathematics later used for general relativity. He died of tuberculosis in Italy at 39.`,
    contributions: [R`The Riemann integral and Riemann sums`, R`Riemann rearrangement theorem`, R`Riemannian geometry of curved spaces`, R`Riemann zeta function and Riemann hypothesis`],
    fact: R`His single paper on number theory (1859), only about eight pages long, contains the Riemann hypothesis, still one of the most famous unsolved problems in mathematics.`,
  },
  gibbs: {
    name: 'Josiah Willard Gibbs', born: 1839, died: 1903, place: 'New Haven, Connecticut, USA', title: 'Co-creator of vector analysis',
    bio: R`Gibbs spent his whole career at Yale, where in 1863 he received one of the first engineering doctorates awarded in the United States. Finding quaternions clumsy for physics, in the early 1880s he wrote privately printed notes that separated out the dot product, cross product, gradient, divergence and curl. Oliver Heaviside developed a similar system independently, and their vector analysis replaced quaternions. He was also a founder of chemical thermodynamics and statistical mechanics.`,
    contributions: [R`Modern vector analysis: $\mathbf{a}\cdot\mathbf{b}$, $\mathbf{a}\times\mathbf{b}$, $\nabla$ notation`, R`Chemical thermodynamics (Gibbs free energy)`, R`Statistical mechanics`],
    fact: R`The textbook that spread his vector notation (1901) was actually written up from his lectures by his student Edwin Bidwell Wilson.`,
  },
  kovalevskaya: {
    name: 'Sofia Kovalevskaya', born: 1850, died: 1891, place: 'Moscow, Russia (worked in Stockholm)', title: 'Pioneer of partial differential equations',
    bio: R`Barred from Russian universities as a woman, Kovalevskaya entered a marriage of convenience to study abroad and was tutored privately by Weierstrass in Berlin. In 1874 Göttingen awarded her a doctorate, making her the first woman in modern Europe to earn one in mathematics. She became a full professor in Stockholm in 1889, and her prize-winning work on the rotation of a rigid body earned the Paris Academy's Prix Bordin in 1888.`,
    contributions: [R`Cauchy–Kovalevskaya theorem on solutions of PDEs`, R`The Kovalevskaya top: a new solvable case of rigid-body rotation`, R`Work on Saturn's rings`],
    fact: R`She was also a published novelist and memoirist; her memoir describes the childhood room papered with Ostrogradsky's calculus lectures.`,
  },
});
