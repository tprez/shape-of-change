/* Practice layer for Calc I, part B: related-rates, shape, optimization, integral, ftc. */

/* ------------------------------------------------------------------ */
import { CJ, R } from '../core.js';

CJ.addPractice('related-rates', {
  examples: [
    {
      variation: 'Two cars',
      title: 'Cars leaving an intersection',
      problem: R`Car A leaves an intersection heading north at 60 mph; at the same moment car B heads east at 25 mph. How fast is the distance between them growing 2 hours later?`,
      steps: [
        R`Let $y$ = A's distance north, $x$ = B's distance east, $z$ = distance between them. The cars and the intersection form a right triangle: $$x^2+y^2=z^2$$`,
        R`Differentiate with respect to $t$: $$2x\frac{dx}{dt}+2y\frac{dy}{dt}=2z\frac{dz}{dt}$$`,
        R`At $t=2$: $x=50$, $y=120$, so $z=\sqrt{50^2+120^2}=130$. Rates: $\dfrac{dx}{dt}=25$, $\dfrac{dy}{dt}=60$.`,
        R`$$130\frac{dz}{dt}=50(25)+120(60)=8450\quad\Rightarrow\quad\frac{dz}{dt}=65\ \text{mph}$$`,
        R`Sanity check: both cars move in fixed perpendicular directions, so the gap grows at the constant rate $\sqrt{25^2+60^2}=65$. ✓`,
      ],
      answer: R`$65$ mph`,
    },
    {
      variation: 'Draining cone',
      title: 'A leaking conical tank: depth and radius',
      problem: R`A conical tank (vertex down) is 12 ft tall with a top radius of 6 ft. Water leaks out at $3\ \text{ft}^3/\text{min}$. When the water is 6 ft deep, how fast are the depth and the surface radius changing?`,
      steps: [
        R`Similar triangles: the water cone has the same shape as the tank, so $\dfrac{r}{h}=\dfrac{6}{12}$, i.e. $r=\dfrac h2$.`,
        R`Eliminate $r$ before differentiating: $$V=\frac13\pi r^2h=\frac13\pi\Big(\frac h2\Big)^2h=\frac{\pi h^3}{12}$$`,
        R`Differentiate: $\dfrac{dV}{dt}=\dfrac{\pi h^2}{4}\dfrac{dh}{dt}$. Leaking means $\dfrac{dV}{dt}=-3$.`,
        R`At $h=6$: $-3=9\pi\dfrac{dh}{dt}$, so $$\frac{dh}{dt}=-\frac{1}{3\pi}\approx-0.106\ \text{ft/min}$$`,
        R`Since $r=\dfrac h2$, $\dfrac{dr}{dt}=\dfrac12\dfrac{dh}{dt}=-\dfrac{1}{6\pi}\approx-0.053$ ft/min. Both shrink (negative rates).`,
      ],
      answer: R`Depth falls at $\dfrac{1}{3\pi}$ ft/min; radius shrinks at $\dfrac{1}{6\pi}$ ft/min`,
    },
    {
      variation: 'Angle of elevation',
      title: 'Tracking a rocket',
      problem: R`A rocket rises straight up at 300 m/s. A camera 4000 m from the launch pad tracks it. How fast is the camera's angle of elevation $\theta$ changing when the rocket is 3000 m high?`,
      steps: [
        R`Let $y$ = rocket height. The camera, pad and rocket form a right triangle with fixed base 4000: $$\tan\theta=\frac{y}{4000}$$`,
        R`Differentiate (chain rule on the left): $$\sec^2\theta\,\frac{d\theta}{dt}=\frac{1}{4000}\frac{dy}{dt}$$`,
        R`At $y=3000$ the hypotenuse is $5000$, so $\cos\theta=\dfrac45$ and $\sec^2\theta=\dfrac{25}{16}$.`,
        R`$$\frac{d\theta}{dt}=\frac{300}{4000}\cdot\frac{16}{25}=0.048\ \text{rad/s}$$`,
      ],
      answer: R`$0.048$ rad/s (about $2.75^\circ$ per second)`,
    },
    {
      variation: 'Radar & plane',
      title: 'A plane passing over a radar station',
      problem: R`A plane flies horizontally at an altitude of 6 km and 480 km/h, passing directly over a radar station. How fast is the distance from the plane to the station increasing when that distance is 10 km?`,
      steps: [
        R`Let $x$ = horizontal distance past the station, $s$ = straight-line distance. Altitude is constant: $$s^2=x^2+6^2$$`,
        R`Differentiate: $2s\dfrac{ds}{dt}=2x\dfrac{dx}{dt}$ (the constant 36 drops out).`,
        R`When $s=10$: $x=\sqrt{100-36}=8$.`,
        R`$$\frac{ds}{dt}=\frac{x}{s}\frac{dx}{dt}=\frac{8}{10}(480)=384\ \text{km/h}$$`,
      ],
      answer: R`$384$ km/h`,
    },
    {
      variation: 'Trough',
      title: 'Filling a triangular trough',
      problem: R`A trough is 10 ft long; its ends are isosceles triangles 3 ft across the top and 1 ft deep (vertex down). Water flows in at $12\ \text{ft}^3/\text{min}$. How fast is the water level rising when the water is 6 inches deep?`,
      steps: [
        R`The water forms a triangular prism. If the depth is $h$, similar triangles give the surface width $w$: $\dfrac wh=\dfrac31$, so $w=3h$.`,
        R`Volume = (triangle area)(length): $$V=\tfrac12(3h)(h)(10)=15h^2$$`,
        R`Differentiate: $\dfrac{dV}{dt}=30h\dfrac{dh}{dt}$.`,
        R`Convert units: 6 in $=\dfrac12$ ft. Then $12=30\cdot\dfrac12\cdot\dfrac{dh}{dt}$, so $$\frac{dh}{dt}=0.8\ \text{ft/min}$$`,
      ],
      answer: R`$0.8$ ft/min`,
    },
    {
      variation: 'Shadow on a wall',
      title: 'A spotlight and a shadow on a building',
      problem: R`A spotlight on the ground shines on a wall 12 m away. A 2 m tall person walks from the spotlight toward the wall at 1.6 m/s. How fast is the height of their shadow on the wall changing when they are 4 m from the wall?`,
      steps: [
        R`Let $x$ = person's distance from the light and $y$ = shadow height on the wall. The light ray through the top of their head makes similar triangles: $$\frac{y}{12}=\frac{2}{x}\quad\Rightarrow\quad y=\frac{24}{x}$$`,
        R`Differentiate: $\dfrac{dy}{dt}=-\dfrac{24}{x^2}\dfrac{dx}{dt}$.`,
        R`4 m from the wall means $x=12-4=8$, and $\dfrac{dx}{dt}=+1.6$ (moving away from the light).`,
        R`$$\frac{dy}{dt}=-\frac{24}{64}(1.6)=-0.6\ \text{m/s}$$ The shadow shrinks at 0.6 m/s.`,
      ],
      answer: R`Shadow height decreases at $0.6$ m/s`,
    },
    {
      variation: 'Surface area',
      title: 'A melting snowball',
      problem: R`A spherical snowball melts so that its surface area decreases at $1\ \text{cm}^2/\text{min}$. How fast is its diameter decreasing when the diameter is 10 cm?`,
      steps: [
        R`Write the surface area in terms of the diameter (the quantity asked about): $S=4\pi r^2=4\pi\big(\dfrac D2\big)^2=\pi D^2$.`,
        R`Differentiate: $\dfrac{dS}{dt}=2\pi D\dfrac{dD}{dt}$.`,
        R`Substitute $\dfrac{dS}{dt}=-1$ and $D=10$: $-1=20\pi\dfrac{dD}{dt}$.`,
        R`$$\frac{dD}{dt}=-\frac{1}{20\pi}\approx-0.0159\ \text{cm/min}$$`,
      ],
      answer: R`$\dfrac{1}{20\pi}$ cm/min`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time', problems: [
        {
          q: R`The side of a square grows at 3 cm/s. How fast (in cm²/s) is its area growing when the side is 8 cm?`,
          type: 'num', answer: '48',
          steps: [
            { title: 'Relate the quantities', html: R`Area of a square: $A=s^2$.` },
            { title: 'Differentiate in t', html: R`$$\frac{dA}{dt}=2s\frac{ds}{dt}$$` },
            { title: 'Substitute', html: R`$$\frac{dA}{dt}=2(8)(3)=48\ \text{cm}^2/\text{s}$$` },
          ],
          explain: R`Differentiate the relationship first, then plug in the moment's values.`,
        },
        {
          q: R`The radius of a sphere increases at 0.5 cm/s. How fast (in cm³/s) is its volume increasing when $r=4$ cm? Give an exact value or a decimal.`,
          type: 'num', answer: '32*pi',
          steps: [
            { title: 'Relationship', html: R`$V=\dfrac43\pi r^3$.` },
            { title: 'Differentiate', html: R`$$\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}$$` },
            { title: 'Substitute', html: R`$$\frac{dV}{dt}=4\pi(16)(0.5)=32\pi\approx100.5\ \text{cm}^3/\text{s}$$` },
          ],
          explain: R`Notice $4\pi r^2$ is the surface area: volume grows at (surface area) × (rate the radius grows).`,
        },
        {
          q: R`Variables $x$ and $y$ satisfy $xy=12$ at all times. If $\dfrac{dx}{dt}=2$, find $\dfrac{dy}{dt}$ when $x=3$.`,
          type: 'num', answer: '-8/3',
          steps: [
            { title: 'Differentiate with the product rule', html: R`$$\frac{dx}{dt}y+x\frac{dy}{dt}=0$$` },
            { title: 'Find the missing value', html: R`When $x=3$, $y=\dfrac{12}{3}=4$.` },
            { title: 'Solve', html: R`$2(4)+3\dfrac{dy}{dt}=0\Rightarrow\dfrac{dy}{dt}=-\dfrac83\approx-2.667$.` },
          ],
          explain: R`Products of changing quantities need the product rule when you differentiate in $t$.`,
        },
        {
          q: R`Water is pumped into a cylindrical tank of radius 2 m at $3\ \text{m}^3/\text{min}$. How fast (in m/min) is the water level rising? Give an exact value or a decimal.`,
          type: 'num', answer: '3/(4*pi)',
          steps: [
            { title: 'Relationship', html: R`The radius is fixed, so $V=\pi(2)^2h=4\pi h$.` },
            { title: 'Differentiate', html: R`$\dfrac{dV}{dt}=4\pi\dfrac{dh}{dt}$.` },
            { title: 'Solve', html: R`$$\frac{dh}{dt}=\frac{3}{4\pi}\approx0.239\ \text{m/min}$$ Constant, unlike a cone, because the cross-section never changes.` },
          ],
          explain: R`When a dimension is constant, treat it as a number before differentiating.`,
        },
        {
          q: R`A boat is pulled toward a dock by a rope attached to its bow and passing through a pulley 1 m above the bow. The rope is pulled in at 1 m/s. How fast (in m/s) is the boat approaching the dock when 8 m of rope is out? Give an exact value or a decimal.`,
          type: 'num', answer: '8/sqrt(63)',
          steps: [
            { title: 'Draw the triangle', html: R`Horizontal distance $x$ from the dock, vertical leg 1, rope length $L$ as hypotenuse: $x^2+1=L^2$.` },
            { title: 'Differentiate', html: R`$2x\dfrac{dx}{dt}=2L\dfrac{dL}{dt}$, so $\dfrac{dx}{dt}=\dfrac{L}{x}\dfrac{dL}{dt}$.` },
            { title: 'Values at the moment', html: R`$L=8$, $x=\sqrt{64-1}=\sqrt{63}$, $\dfrac{dL}{dt}=-1$.` },
            { title: 'Compute', html: R`$$\frac{dx}{dt}=\frac{8}{\sqrt{63}}(-1)\approx-1.008\ \text{m/s}$$ So the boat approaches at about 1.008 m/s, slightly faster than the rope moves.` },
          ],
          explain: R`The boat moves faster than the rope; as $x\to0$ that ratio $L/x$ blows up.`,
        },
        {
          q: R`A kite flies at a constant height of 100 ft, and the wind carries it horizontally away from you at 8 ft/s. How fast (in rad/s) is the angle between the string and the ground <b>decreasing</b> when 200 ft of string is out? Give a positive number.`,
          type: 'num', answer: '0.02',
          steps: [
            { title: 'Relate angle and distance', html: R`With horizontal distance $x$: $\cot\theta=\dfrac{x}{100}$ (or $\tan\theta=\dfrac{100}{x}$).` },
            { title: 'Differentiate', html: R`$$-\csc^2\theta\,\frac{d\theta}{dt}=\frac{1}{100}\frac{dx}{dt}$$` },
            { title: 'The moment', html: R`String 200, height 100: $\sin\theta=\dfrac12$, so $\csc^2\theta=4$. And $\dfrac{dx}{dt}=8$.` },
            { title: 'Solve', html: R`$-4\dfrac{d\theta}{dt}=0.08\Rightarrow\dfrac{d\theta}{dt}=-0.02$ rad/s. Decreasing at $0.02$ rad/s.` },
          ],
          explain: R`Angle problems: pick the trig ratio that uses the constant side and the changing side.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step', problems: [
        {
          q: R`Car A drives west toward an intersection at 50 mph; car B drives north toward the same intersection at 60 mph. How fast (in mph) are the cars approaching each other when A is 0.3 mi and B is 0.4 mi from the intersection? Give a positive number.`,
          type: 'num', answer: '78',
          steps: [
            { title: 'Set up', html: R`Distances to the intersection $x$ (A) and $y$ (B), gap $z$: $x^2+y^2=z^2$. Both are shrinking: $\dfrac{dx}{dt}=-50$, $\dfrac{dy}{dt}=-60$.` },
            { title: 'Differentiate', html: R`$x\dfrac{dx}{dt}+y\dfrac{dy}{dt}=z\dfrac{dz}{dt}$.` },
            { title: 'Plug in', html: R`$z=\sqrt{0.09+0.16}=0.5$. $$0.5\frac{dz}{dt}=0.3(-50)+0.4(-60)=-39$$` },
            { title: 'Answer', html: R`$\dfrac{dz}{dt}=-78$ mph: the gap closes at 78 mph.` },
          ],
          explain: R`Signs matter: distances that are decreasing get negative rates.`,
        },
        {
          q: R`Sand pours onto a conical pile at $30\ \text{ft}^3/\text{min}$. The pile's base diameter always equals its height. How fast (in ft/min) is the height increasing when the pile is 10 ft high? Give an exact value or a decimal.`,
          type: 'num', answer: '6/(5*pi)',
          steps: [
            { title: 'Eliminate r', html: R`Diameter = height means $2r=h$, so $r=\dfrac h2$.` },
            { title: 'Volume in h only', html: R`$$V=\frac13\pi\Big(\frac h2\Big)^2h=\frac{\pi h^3}{12}$$` },
            { title: 'Differentiate', html: R`$\dfrac{dV}{dt}=\dfrac{\pi h^2}{4}\dfrac{dh}{dt}$.` },
            { title: 'Solve', html: R`$30=\dfrac{100\pi}{4}\dfrac{dh}{dt}=25\pi\dfrac{dh}{dt}$, so $\dfrac{dh}{dt}=\dfrac{6}{5\pi}\approx0.382$ ft/min.` },
          ],
          explain: R`A geometric constraint lets you remove the variable whose rate you don't know.`,
        },
        {
          q: R`A lighthouse 3 km offshore has a beam rotating at 4 revolutions per minute. How fast (in km/min) is the beam moving along the straight shoreline at a point 1 km from the point $P$ on shore nearest the lighthouse? Give an exact value or a decimal.`,
          type: 'num', answer: '80*pi/3',
          steps: [
            { title: 'Set up', html: R`Let $x$ = distance along shore from $P$ and $\theta$ = angle of the beam from the line to $P$: $x=3\tan\theta$.` },
            { title: 'Convert the rotation rate', html: R`4 rev/min $=4\cdot2\pi=8\pi$ rad/min $=\dfrac{d\theta}{dt}$.` },
            { title: 'Differentiate', html: R`$\dfrac{dx}{dt}=3\sec^2\theta\,\dfrac{d\theta}{dt}$.` },
            { title: 'Evaluate at x = 1', html: R`$\tan\theta=\dfrac13$, so $\sec^2\theta=1+\dfrac19=\dfrac{10}{9}$. $$\frac{dx}{dt}=3\cdot\frac{10}{9}\cdot8\pi=\frac{80\pi}{3}\approx83.8\ \text{km/min}$$` },
          ],
          explain: R`Angular rates must be in radians per unit time for the calculus formulas to work.`,
        },
        {
          q: R`Water flows at a constant rate into an empty conical tank (vertex down). On paper, sketch a graph of the water depth $h$ against time $t$, and explain how $\dfrac{dh}{dt}$ behaves as the tank fills.`,
          type: 'self',
          reveal: R`Since $V=kh^3$ and $V$ grows linearly, $h=(ct)^{1/3}$: the graph rises steeply at first and flattens (concave down). $\dfrac{dh}{dt}\propto\dfrac{1}{h^2}$, so the level rises fast when the cone is narrow and slower as the surface widens.`,
          plot: { fns: ['(3x)^(1/3)'], view: [0, 10, 0, 3.5] },
          steps: [
            { title: 'Relate V and h', html: R`By similar triangles $r$ is proportional to $h$, so $V=\dfrac13\pi r^2h=kh^3$ for some constant $k$.` },
            { title: 'Use the constant inflow', html: R`$V=Qt$, so $kh^3=Qt$ and $h=\big(\tfrac{Q}{k}t\big)^{1/3}$, a cube-root curve.` },
            { title: 'Read off the rate', html: R`$\dfrac{dV}{dt}=3kh^2\dfrac{dh}{dt}=Q$ gives $\dfrac{dh}{dt}=\dfrac{Q}{3kh^2}$, which decreases as $h$ grows.` },
            { title: 'Sketch', html: R`Start at the origin with a vertical tangent, rising quickly, then bending over: increasing and concave down.` },
          ],
          explain: R`Same inflow, wider surface: the level rises more slowly.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
CJ.addPractice('shape', {
  examples: [
    {
      variation: '2nd derivative test',
      title: 'Classifying with f″',
      problem: R`Find and classify the critical points of $f(x)=2x^3-3x^2-12x+1$ using the second derivative test.`,
      steps: [
        R`$f'(x)=6x^2-6x-12=6(x-2)(x+1)$, so the critical points are $x=-1$ and $x=2$.`,
        R`$f''(x)=12x-6$.`,
        R`$f''(-1)=-18<0$: concave down, so a <b>local max</b>: $f(-1)=-2-3+12+1=8$.`,
        R`$f''(2)=18>0$: concave up, so a <b>local min</b>: $f(2)=16-12-24+1=-19$.`,
      ],
      answer: R`Local max $(-1,8)$; local min $(2,-19)$`,
    },
    {
      variation: 'Inflection points',
      title: 'Concavity intervals of a quartic',
      problem: R`Find the intervals of concavity and the inflection points of $f(x)=x^4-4x^3$.`,
      steps: [
        R`$f'(x)=4x^3-12x^2$, $f''(x)=12x^2-24x=12x(x-2)$.`,
        R`$f''=0$ at $x=0$ and $x=2$. Test signs: $f''(-1)=36>0$, $f''(1)=-12<0$, $f''(3)=36>0$.`,
        R`Concave up on $(-\infty,0)$ and $(2,\infty)$; concave down on $(0,2)$.`,
        R`$f''$ changes sign at both, so both are inflection points: $(0,0)$ and $(2,f(2))=(2,-16)$.`,
      ],
      answer: R`Inflection points $(0,0)$ and $(2,-16)$`,
    },
    {
      variation: 'When f″ = 0',
      title: 'The second derivative test is silent',
      problem: R`Classify the critical point $x=0$ for $f(x)=x^4$ and for $g(x)=x^3$.`,
      steps: [
        R`Both have $f'(0)=0$ and $f''(0)=0$, so the second derivative test gives <b>no information</b>.`,
        R`Fall back on the first derivative test. $f'(x)=4x^3$: negative for $x<0$, positive for $x>0$. Sign $-\to+$: <b>local min</b> at 0.`,
        R`$g'(x)=3x^2$: positive on both sides. No sign change: <b>neither</b> max nor min (a flat inflection point).`,
      ],
      answer: R`$x^4$: local min. $x^3$: neither.`,
    },
    {
      variation: 'Corner / cusp',
      title: "Critical points where f′ doesn't exist",
      problem: R`Find the local extrema of $f(x)=x^{2/3}(x-5)$.`,
      steps: [
        R`Expand: $f(x)=x^{5/3}-5x^{2/3}$. Then $$f'(x)=\tfrac53x^{2/3}-\tfrac{10}{3}x^{-1/3}=\frac{5(x-2)}{3x^{1/3}}$$`,
        R`Critical points: $f'=0$ at $x=2$, and $f'$ is <b>undefined</b> at $x=0$ (where $f$ itself is defined). Both count.`,
        R`Signs of $f'$: on $(-\infty,0)$ numerator and denominator are both negative, so $+$; on $(0,2)$, $-$; on $(2,\infty)$, $+$.`,
        R`Local max at $(0,0)$ (a cusp) and local min at $x=2$: $f(2)=2^{2/3}(-3)\approx-4.76$.`,
      ],
      answer: R`Local max $(0,0)$; local min $\big(2,-3\sqrt[3]4\big)$`,
    },
    {
      variation: 'Rational function',
      title: 'Sketching with asymptotes',
      problem: R`Analyze $f(x)=\dfrac{x^2}{x^2-1}$: asymptotes, increase/decrease, extrema and concavity.`,
      steps: [
        R`Vertical asymptotes at $x=\pm1$; horizontal asymptote $y=1$ (degrees equal, ratio of leading coefficients). $f$ is even.`,
        R`Quotient rule: $$f'(x)=\frac{2x(x^2-1)-x^2(2x)}{(x^2-1)^2}=\frac{-2x}{(x^2-1)^2}$$ Positive for $x<0$, negative for $x>0$ (skipping $\pm1$).`,
        R`So $f$ increases on $(-\infty,-1)$ and $(-1,0)$, decreases on $(0,1)$ and $(1,\infty)$: local max at $(0,0)$.`,
        R`$$f''(x)=\frac{6x^2+2}{(x^2-1)^3}$$ The numerator is always positive, so concave up for $|x|>1$, concave down for $|x|<1$, and no inflection points (the sign changes happen at asymptotes).`,
      ],
      answer: R`Local max $(0,0)$; VAs $x=\pm1$, HA $y=1$; no inflection points`,
    },
    {
      variation: "Rolle's theorem",
      title: 'Equal heights force a flat tangent',
      problem: R`Verify Rolle's theorem for $f(x)=x^3-4x$ on $[-2,2]$ and find all $c$ it guarantees.`,
      steps: [
        R`$f$ is a polynomial, so it's continuous and differentiable everywhere.`,
        R`$f(-2)=-8+8=0$ and $f(2)=8-8=0$: equal heights.`,
        R`Rolle's theorem (the MVT with a zero secant slope) promises $c$ with $f'(c)=0$: $3c^2-4=0$.`,
        R`$c=\pm\dfrac{2}{\sqrt3}\approx\pm1.155$, and both lie in $(-2,2)$.`,
      ],
      answer: R`$c=\pm\dfrac{2}{\sqrt3}$`,
    },
    {
      variation: "Reading f′",
      title: "Extrema from a formula for f′ alone",
      problem: R`Suppose $f'(x)=(x+2)(x-1)^2$. Where does $f$ have local extrema?`,
      steps: [
        R`Critical points: $x=-2$ and $x=1$.`,
        R`$(x-1)^2\ge0$ always, so the sign of $f'$ is the sign of $x+2$.`,
        R`At $x=-2$: $f'$ goes $-\to+$, a <b>local min</b>.`,
        R`At $x=1$: $f'$ is positive on both sides, so <b>no extremum</b>. A squared factor never changes sign.`,
      ],
      answer: R`Local min at $x=-2$ only`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time', problems: [
        {
          q: R`Find the $x$-value of the local maximum of $f(x)=x^3-6x^2+9x+2$.`,
          type: 'num', answer: '1',
          steps: [
            { title: 'Differentiate', html: R`$f'(x)=3x^2-12x+9=3(x-1)(x-3)$.` },
            { title: 'Critical points', html: R`$x=1$ and $x=3$.` },
            { title: 'Sign chart', html: R`$f'>0$ on $(-\infty,1)$, $<0$ on $(1,3)$, $>0$ on $(3,\infty)$. The $+\to-$ change is at $x=1$: local max.` },
          ],
          explain: R`A local max is where $f'$ changes from positive to negative.`,
        },
        {
          q: R`Find the $x$-coordinate of the inflection point of $f(x)=x^3+3x^2-x$.`,
          type: 'num', answer: '-1',
          steps: [
            { title: 'Second derivative', html: R`$f'(x)=3x^2+6x-1$, $f''(x)=6x+6$.` },
            { title: 'Solve f″ = 0', html: R`$x=-1$.` },
            { title: 'Confirm the sign change', html: R`$f''<0$ for $x<-1$ and $>0$ for $x>-1$: concavity flips, so $x=-1$ is an inflection point.` },
          ],
          explain: R`Every cubic has exactly one inflection point, at $x=-\dfrac{b}{3a}$.`,
        },
        {
          q: R`For $f(x)=x^4-8x^2$, the critical point $x=2$ is:`,
          type: 'mc', choices: [R`a local maximum`, R`a local minimum`, R`neither`, R`not a critical point`], answer: 1,
          steps: [
            { title: 'Check it is critical', html: R`$f'(x)=4x^3-16x=4x(x^2-4)$; $f'(2)=0$. ✓` },
            { title: 'Second derivative', html: R`$f''(x)=12x^2-16$; $f''(2)=48-16=32>0$.` },
            { title: 'Conclude', html: R`Concave up at a flat point: local minimum. ($f(2)=-16$.)` },
          ],
          explain: R`$f'(c)=0$ and $f''(c)>0$ means the graph is a valley at $c$.`,
        },
        {
          q: R`Find the value $c$ guaranteed by the Mean Value Theorem for $f(x)=x^2+2x$ on $[1,4]$.`,
          type: 'num', answer: '2.5',
          steps: [
            { title: 'Secant slope', html: R`$f(4)=24$, $f(1)=3$: $\dfrac{24-3}{4-1}=7$.` },
            { title: 'Set f′(c) equal to it', html: R`$f'(c)=2c+2=7$.` },
            { title: 'Solve', html: R`$c=2.5$, which lies in $(1,4)$. ✓` },
          ],
          explain: R`For a quadratic, the MVT point is always the midpoint of the interval.`,
        },
        {
          q: R`Find the local minimum <b>value</b> of $f(x)=x+\dfrac4x$ for $x>0$.`,
          type: 'num', answer: '4',
          steps: [
            { title: 'Differentiate', html: R`$f'(x)=1-\dfrac{4}{x^2}$.` },
            { title: 'Critical point', html: R`$1=\dfrac4{x^2}\Rightarrow x=2$ (taking $x>0$).` },
            { title: 'Classify', html: R`$f''(x)=\dfrac{8}{x^3}>0$ at $x=2$: local min.` },
            { title: 'Value', html: R`$f(2)=2+2=4$.` },
          ],
          explain: R`Asked for the value, so report $f(c)$, not $c$.`,
        },
        {
          q: R`Find the local maximum <b>value</b> of $f(x)=x^2e^x$. Give an exact value or a decimal.`,
          type: 'num', answer: '4/e^2',
          steps: [
            { title: 'Product rule', html: R`$f'(x)=2xe^x+x^2e^x=xe^x(x+2)$.` },
            { title: 'Critical points', html: R`$e^x>0$ always, so $x=0$ or $x=-2$.` },
            { title: 'Sign chart', html: R`$x<-2$: $(-)(+)(-)=+$. $-2<x<0$: $(-)(+)(+)=-$. $x>0$: $+$. So max at $-2$, min at $0$.` },
            { title: 'Value', html: R`$f(-2)=4e^{-2}\approx0.541$.` },
          ],
          explain: R`Factor $f'$ completely; $e^x$ never affects the sign.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step', problems: [
        {
          q: R`Find the absolute maximum <b>value</b> of $f(x)=\dfrac{\ln x}{x}$ on $(0,\infty)$. Give an exact value or a decimal.`,
          type: 'num', answer: '1/e',
          steps: [
            { title: 'Quotient rule', html: R`$$f'(x)=\frac{\frac1x\cdot x-\ln x}{x^2}=\frac{1-\ln x}{x^2}$$` },
            { title: 'Critical point', html: R`$1-\ln x=0\Rightarrow x=e$.` },
            { title: 'Classify', html: R`$f'>0$ for $x<e$, $f'<0$ for $x>e$: the only critical point is a max, so it's the absolute max.` },
            { title: 'Value', html: R`$f(e)=\dfrac1e\approx0.368$.` },
          ],
          explain: R`One critical point that's a local max on an interval is automatically the absolute max.`,
        },
        {
          q: R`The function $f(x)=x^3+ax^2+b$ has a local minimum at the point $(2,1)$. Find $b$.`,
          type: 'num', answer: '5',
          steps: [
            { title: 'Use f′(2) = 0', html: R`$f'(x)=3x^2+2ax$, so $12+4a=0\Rightarrow a=-3$.` },
            { title: 'Use f(2) = 1', html: R`$8+4a+b=1\Rightarrow8-12+b=1\Rightarrow b=5$.` },
            { title: 'Check it is a min', html: R`$f''(x)=6x-6$, $f''(2)=6>0$. ✓` },
          ],
          explain: R`A local extremum at a point gives two equations: $f'(c)=0$ and $f(c)=$ the height.`,
        },
        {
          q: R`Find the $x$-coordinate of the local minimum of $f(x)=x+2\cos x$ on $(0,\pi)$. Give an exact value or a decimal.`,
          type: 'num', answer: '5*pi/6',
          steps: [
            { title: 'Critical points', html: R`$f'(x)=1-2\sin x=0\Rightarrow\sin x=\dfrac12\Rightarrow x=\dfrac\pi6,\ \dfrac{5\pi}6$.` },
            { title: 'Second derivative', html: R`$f''(x)=-2\cos x$.` },
            { title: 'Classify', html: R`$f''(\dfrac\pi6)=-\sqrt3<0$: max. $f''(\dfrac{5\pi}6)=\sqrt3>0$: min.` },
            { title: 'Answer', html: R`$x=\dfrac{5\pi}{6}\approx2.618$.` },
          ],
          explain: R`Trig equations usually give several critical points in an interval; classify each.`,
        },
        {
          q: R`On paper, sketch $f(x)=3x^5-5x^3$. Mark its local extrema and all inflection points, and label where it is concave up/down.`,
          type: 'self',
          reveal: R`Local max $(-1,2)$, local min $(1,-2)$; $x=0$ is a flat critical point but not an extremum. Inflection points at $x=0$ and $x=\pm\dfrac1{\sqrt2}$ (heights $\mp\dfrac{7}{4\sqrt2}\approx\mp1.24$). Concave down on $(-\infty,-\dfrac1{\sqrt2})$ and $(0,\dfrac1{\sqrt2})$; up on $(-\dfrac1{\sqrt2},0)$ and $(\dfrac1{\sqrt2},\infty)$.`,
          plot: { fns: ['3x^5-5x^3'], view: [-1.6, 1.6, -3, 3], points: [[-1, 2, 'max'], [1, -2, 'min'], [0, 0, 'inflection'], [-0.7071, 1.2374, 'inflection'], [0.7071, -1.2374, 'inflection']] },
          steps: [
            { title: 'First derivative', html: R`$f'(x)=15x^4-15x^2=15x^2(x-1)(x+1)$. Critical points $0,\pm1$.` },
            { title: 'Sign of f′', html: R`$+$ on $(-\infty,-1)$, $-$ on $(-1,0)$, $-$ on $(0,1)$, $+$ on $(1,\infty)$. Max at $-1$, min at $1$, nothing at $0$.` },
            { title: 'Second derivative', html: R`$f''(x)=60x^3-30x=30x(2x^2-1)$, zero at $0,\pm\dfrac1{\sqrt2}$, changing sign at each.` },
            { title: 'Plot key points', html: R`$f(-1)=2$, $f(1)=-2$; $f(\pm\dfrac1{\sqrt2})=\mp\dfrac{7}{4\sqrt2}$; $f$ is odd, so the graph is symmetric about the origin.` },
          ],
          explain: R`$f'$ and $f''$ sign charts together determine the whole shape.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
CJ.addPractice('optimization', {
  examples: [
    {
      variation: 'Fencing + divider',
      title: 'Two pens from one fence',
      problem: R`600 m of fencing will enclose a rectangle and divide it into two pens with a fence parallel to one side. What dimensions maximize the total area?`,
      steps: [
        R`Let $x$ be the length of the 3 parallel pieces (two sides plus the divider) and $y$ the other two sides: $3x+2y=600$.`,
        R`Area in one variable: $y=300-\dfrac32x$, so $$A(x)=x\Big(300-\tfrac32x\Big)=300x-\tfrac32x^2,\quad 0\le x\le200$$`,
        R`$A'(x)=300-3x=0\Rightarrow x=100$, so $y=150$.`,
        R`$A''=-3<0$ (and $A=0$ at both endpoints), so this is the max: $A=15{,}000\ \text{m}^2$.`,
      ],
      answer: R`$100\times150$ m (divider parallel to the 100 m sides), area $15{,}000$ m²`,
    },
    {
      variation: 'Closest point',
      title: 'Closest points on a parabola',
      problem: R`Find the points on $y=x^2$ closest to $(0,2)$.`,
      steps: [
        R`Minimize the squared distance (same minimizer, no square roots): $$D(x)=x^2+(x^2-2)^2=x^4-3x^2+4$$`,
        R`$D'(x)=4x^3-6x=2x(2x^2-3)=0\Rightarrow x=0$ or $x=\pm\sqrt{3/2}$.`,
        R`$D(0)=4$ but $D(\pm\sqrt{3/2})=\dfrac94-\dfrac92+4=\dfrac74$: smaller. ($x=0$ is a local max of $D$.)`,
        R`Closest points $\big(\pm\sqrt{3/2},\ \dfrac32\big)$, at distance $\dfrac{\sqrt7}{2}\approx1.32$.`,
      ],
      answer: R`$\big(\pm\sqrt{3/2},\,\tfrac32\big)$, distance $\tfrac{\sqrt7}{2}$`,
    },
    {
      variation: 'Minimize cost',
      title: 'A box with expensive base material',
      problem: R`An open-top box with a square base must hold $8\ \text{m}^3$. Base material costs 4 dollars per m², side material 2 dollars per m². Find the cheapest box.`,
      steps: [
        R`Base side $x$, height $h$. Constraint: $x^2h=8$, so $h=\dfrac{8}{x^2}$.`,
        R`Cost = $4\cdot$(base area) $+\ 2\cdot$(four sides): $$C=4x^2+2(4xh)=4x^2+\frac{64}{x}$$`,
        R`$C'(x)=8x-\dfrac{64}{x^2}=0\Rightarrow x^3=8\Rightarrow x=2$, so $h=2$.`,
        R`$C''=8+\dfrac{128}{x^3}>0$: a min. Cost $=16+32=48$ dollars.`,
      ],
      answer: R`$2\times2\times2$ m, costing 48 dollars`,
    },
    {
      variation: 'Inscribed shape',
      title: 'Largest rectangle in a semicircle',
      problem: R`A rectangle sits on the diameter of a semicircle of radius 2, with its top corners on the arc. Find its maximum area.`,
      steps: [
        R`Put the semicircle on $x^2+y^2=4$, $y\ge0$. Top-right corner $(x,\sqrt{4-x^2})$; width $2x$.`,
        R`$A(x)=2x\sqrt{4-x^2}$ on $[0,2]$. Maximize $A^2=4x^2(4-x^2)=16x^2-4x^4$ instead.`,
        R`$\dfrac{d}{dx}(16x^2-4x^4)=32x-16x^3=16x(2-x^2)=0\Rightarrow x=\sqrt2$.`,
        R`$A(\sqrt2)=2\sqrt2\cdot\sqrt2=4$, and $A=0$ at both endpoints.`,
      ],
      answer: R`Area $4$ (a $2\sqrt2\times\sqrt2$ rectangle)`,
    },
    {
      variation: 'Revenue',
      title: 'Pricing concert tickets',
      problem: R`At 20 dollars a ticket, 1000 tickets sell. Each 1-dollar price cut sells 100 more. What price maximizes revenue?`,
      steps: [
        R`If the price is $p$, the cut is $20-p$, so tickets sold $=1000+100(20-p)=3000-100p$.`,
        R`Revenue $R(p)=p(3000-100p)=3000p-100p^2$.`,
        R`$R'(p)=3000-200p=0\Rightarrow p=15$; $R''=-200<0$, a max.`,
        R`$R(15)=15\cdot1500=22{,}500$ dollars.`,
      ],
      answer: R`Price 15 dollars, revenue 22,500 dollars`,
    },
    {
      variation: 'Least time',
      title: 'Row, then walk',
      problem: R`You're in a boat 2 km from the nearest point $P$ on a straight shore. A town is 6 km along the shore from $P$. You row at 3 km/h and walk at 5 km/h. Where should you land to reach town fastest?`,
      steps: [
        R`Land $x$ km from $P$ toward town. Row $\sqrt{x^2+4}$ km, walk $6-x$ km: $$T(x)=\frac{\sqrt{x^2+4}}{3}+\frac{6-x}{5},\quad 0\le x\le6$$`,
        R`$T'(x)=\dfrac{x}{3\sqrt{x^2+4}}-\dfrac15=0\Rightarrow5x=3\sqrt{x^2+4}\Rightarrow16x^2=36\Rightarrow x=1.5$.`,
        R`Compare: $T(0)\approx1.867$, $T(1.5)=\dfrac{2.5}{3}+0.9\approx1.733$, $T(6)\approx2.108$ h.`,
        R`Land 1.5 km from $P$; the trip takes $\dfrac{26}{15}$ h $=1$ h 44 min.`,
      ],
      answer: R`Land $1.5$ km from $P$ (time $\approx1.73$ h)`,
    },
    {
      variation: 'Endpoint wins',
      title: 'When the max is at an endpoint',
      problem: R`Find the absolute max and min of $f(x)=x-2\sin x$ on $[0,\pi]$.`,
      steps: [
        R`$f'(x)=1-2\cos x=0\Rightarrow\cos x=\dfrac12\Rightarrow x=\dfrac\pi3$ (the only one in $[0,\pi]$).`,
        R`Candidates: $f(0)=0$, $f(\dfrac\pi3)=\dfrac\pi3-\sqrt3\approx-0.685$, $f(\pi)=\pi\approx3.14$.`,
        R`Absolute min $\dfrac\pi3-\sqrt3$ at the critical point; absolute max $\pi$ at the <b>endpoint</b> $x=\pi$.`,
      ],
      answer: R`Max $\pi$ at $x=\pi$; min $\dfrac\pi3-\sqrt3$ at $x=\dfrac\pi3$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time', problems: [
        {
          q: R`Two positive numbers add to 20. What is the largest possible value of their product?`,
          type: 'num', answer: '100',
          steps: [
            { title: 'One variable', html: R`Numbers $x$ and $20-x$; product $P(x)=20x-x^2$.` },
            { title: 'Critical point', html: R`$P'(x)=20-2x=0\Rightarrow x=10$.` },
            { title: 'Max', html: R`$P''=-2<0$; $P(10)=100$.` },
          ],
          explain: R`Use the constraint to write the objective in a single variable.`,
        },
        {
          q: R`Find the absolute minimum value of $f(x)=x^3-3x$ on $[0,3]$.`,
          type: 'num', answer: '-2',
          steps: [
            { title: 'Critical points', html: R`$f'(x)=3x^2-3=0\Rightarrow x=\pm1$; only $x=1$ is in $[0,3]$.` },
            { title: 'Evaluate candidates', html: R`$f(0)=0$, $f(1)=-2$, $f(3)=18$.` },
            { title: 'Compare', html: R`Smallest: $-2$ (and the max is $18$ at the endpoint).` },
          ],
          explain: R`Closed interval method: critical points plus endpoints, then compare.`,
        },
        {
          q: R`A rectangle has area $64\ \text{cm}^2$. What is its smallest possible perimeter (in cm)?`,
          type: 'num', answer: '32',
          steps: [
            { title: 'Objective', html: R`Sides $x$ and $\dfrac{64}x$: $P(x)=2x+\dfrac{128}{x}$, $x>0$.` },
            { title: 'Critical point', html: R`$P'(x)=2-\dfrac{128}{x^2}=0\Rightarrow x=8$.` },
            { title: 'Answer', html: R`$P''>0$, a min: an $8\times8$ square, $P=32$.` },
          ],
          explain: R`For fixed area, the square has the least perimeter.`,
        },
        {
          q: R`An open-top box with a square base must have volume $32\ \text{cm}^3$. What is the least surface area (in cm²) it can have?`,
          type: 'num', answer: '48',
          steps: [
            { title: 'Constraint', html: R`$x^2h=32\Rightarrow h=\dfrac{32}{x^2}$.` },
            { title: 'Objective', html: R`$S=x^2+4xh=x^2+\dfrac{128}{x}$.` },
            { title: 'Critical point', html: R`$S'=2x-\dfrac{128}{x^2}=0\Rightarrow x^3=64\Rightarrow x=4$, $h=2$.` },
            { title: 'Value', html: R`$S=16+32=48$.` },
          ],
          explain: R`Open top: one base, four sides.`,
        },
        {
          q: R`What is the minimum distance from the origin to the line $y=5-2x$? Give an exact value or a decimal.`,
          type: 'num', answer: 'sqrt(5)',
          steps: [
            { title: 'Squared distance', html: R`$D(x)=x^2+(5-2x)^2=5x^2-20x+25$.` },
            { title: 'Minimize', html: R`$D'(x)=10x-20=0\Rightarrow x=2$, point $(2,1)$.` },
            { title: 'Distance', html: R`$D(2)=5$, so the distance is $\sqrt5\approx2.236$.` },
          ],
          explain: R`Minimize distance squared, then take the root at the end.`,
        },
        {
          q: R`Demand for a product is $q=200-4p$ units at price $p$ dollars. What is the maximum revenue (in dollars)?`,
          type: 'num', answer: '2500',
          steps: [
            { title: 'Revenue', html: R`$R(p)=pq=200p-4p^2$.` },
            { title: 'Critical point', html: R`$R'(p)=200-8p=0\Rightarrow p=25$.` },
            { title: 'Value', html: R`$R(25)=25\cdot100=2500$.` },
          ],
          explain: R`Revenue = price × quantity; write quantity in terms of price.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step', problems: [
        {
          q: R`A Norman window is a rectangle topped by a semicircle (the semicircle's diameter is the rectangle's width). If the total perimeter is 12 ft, what is the maximum possible area (in ft²)? Give an exact value or a decimal.`,
          type: 'num', answer: '72/(4+pi)',
          steps: [
            { title: 'Variables', html: R`Radius $r$ (width $2r$), rectangle height $h$. Perimeter: $2r+2h+\pi r=12$, so $h=\dfrac{12-2r-\pi r}{2}$.` },
            { title: 'Area in r', html: R`$A=2rh+\dfrac12\pi r^2=r(12-2r-\pi r)+\dfrac12\pi r^2=12r-2r^2-\dfrac\pi2r^2$.` },
            { title: 'Critical point', html: R`$A'(r)=12-4r-\pi r=0\Rightarrow r=\dfrac{12}{4+\pi}$.` },
            { title: 'Max area', html: R`$A=\dfrac{144}{4+\pi}-\Big(2+\dfrac\pi2\Big)\dfrac{144}{(4+\pi)^2}=\dfrac{144}{4+\pi}-\dfrac{72}{4+\pi}=\dfrac{72}{4+\pi}\approx10.08$.` },
          ],
          explain: R`Interesting fact: at the optimum, the rectangle's height equals the radius.`,
        },
        {
          q: R`Find the largest volume of a right circular cylinder inscribed in a sphere of radius 3. Give an exact value or a decimal.`,
          type: 'num', answer: '12*sqrt(3)*pi',
          steps: [
            { title: 'Constraint', html: R`Cylinder radius $r$, half-height $y$: $r^2+y^2=9$. Height $2y$.` },
            { title: 'Volume in y', html: R`$V=\pi r^2(2y)=2\pi y(9-y^2)=18\pi y-2\pi y^3$, $0\le y\le3$.` },
            { title: 'Critical point', html: R`$V'=18\pi-6\pi y^2=0\Rightarrow y=\sqrt3$, so $r^2=6$.` },
            { title: 'Value', html: R`$V=\pi\cdot6\cdot2\sqrt3=12\sqrt3\,\pi\approx65.3$.` },
          ],
          explain: R`Choosing the half-height as the variable keeps the algebra clean.`,
        },
        {
          q: R`A rectangular lot of $1200\ \text{m}^2$ is fenced. The side along the road costs 8 dollars/m; the other three sides cost 4 dollars/m. What is the minimum total cost (in dollars)? Give an exact value or a decimal.`,
          type: 'num', answer: '480*sqrt(2)',
          steps: [
            { title: 'Cost', html: R`Road side $x$, other side $y$: $C=8x+4x+2\cdot4y=12x+8y$, with $xy=1200$.` },
            { title: 'One variable', html: R`$C(x)=12x+\dfrac{9600}{x}$.` },
            { title: 'Critical point', html: R`$C'=12-\dfrac{9600}{x^2}=0\Rightarrow x^2=800\Rightarrow x=20\sqrt2$.` },
            { title: 'Value', html: R`$C=240\sqrt2+\dfrac{9600}{20\sqrt2}=240\sqrt2+240\sqrt2=480\sqrt2\approx678.82$.` },
          ],
          explain: R`At the optimum the two cost terms are equal, a pattern of $ax+\dfrac bx$.`,
        },
        {
          q: R`An 8 ft fence stands 1 ft from a tall building. What is the length of the shortest ladder that reaches from the ground, over the fence, to the building? Give an exact value or a decimal.`,
          type: 'num', answer: '5*sqrt(5)',
          steps: [
            { title: 'Use the angle', html: R`Let $\theta$ be the ladder's angle with the ground. The part up to the fence top has length $\dfrac{8}{\sin\theta}$; the part from there to the wall, $\dfrac{1}{\cos\theta}$. $$L(\theta)=\frac8{\sin\theta}+\frac1{\cos\theta}$$` },
            { title: 'Differentiate', html: R`$L'(\theta)=-\dfrac{8\cos\theta}{\sin^2\theta}+\dfrac{\sin\theta}{\cos^2\theta}=0\Rightarrow\sin^3\theta=8\cos^3\theta\Rightarrow\tan\theta=2$.` },
            { title: 'Trig values', html: R`$\tan\theta=2$: $\sin\theta=\dfrac2{\sqrt5}$, $\cos\theta=\dfrac1{\sqrt5}$.` },
            { title: 'Length', html: R`$L=8\cdot\dfrac{\sqrt5}{2}+\sqrt5=5\sqrt5\approx11.18$ ft.` },
          ],
          explain: R`Sometimes an angle is the most natural variable to optimize over.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
CJ.addPractice('integral', {
  examples: [
    {
      variation: 'Sigma notation',
      title: 'Writing a Riemann sum with Σ',
      problem: R`Write the right Riemann sum $R_n$ for $f(x)=x^3$ on $[0,1]$ in sigma notation, then compute $R_4$.`,
      steps: [
        R`$\Delta x=\dfrac{1-0}{n}=\dfrac1n$, and right endpoints are $x_i=\dfrac in$.`,
        R`$$R_n=\sum_{i=1}^{n}\Big(\frac in\Big)^3\frac1n=\frac{1}{n^4}\sum_{i=1}^n i^3$$`,
        R`For $n=4$: $R_4=\dfrac{1^3+2^3+3^3+4^3}{256}=\dfrac{100}{256}$.`,
        R`$R_4=0.390625$, an overestimate (the function is increasing) of the true value $\dfrac14$.`,
      ],
      answer: R`$R_4=\dfrac{25}{64}\approx0.391$`,
    },
    {
      variation: 'Limit definition',
      title: 'An exact area from the limit of sums',
      problem: R`Use the limit definition to evaluate $\displaystyle\int_0^3 x^2\,dx$. (Use $\sum_{i=1}^n i^2=\dfrac{n(n+1)(2n+1)}{6}$.)`,
      steps: [
        R`$\Delta x=\dfrac3n$, $x_i=\dfrac{3i}{n}$, $f(x_i)=\dfrac{9i^2}{n^2}$.`,
        R`$$R_n=\sum_{i=1}^n\frac{9i^2}{n^2}\cdot\frac3n=\frac{27}{n^3}\cdot\frac{n(n+1)(2n+1)}{6}$$`,
        R`As $n\to\infty$, $\dfrac{n(n+1)(2n+1)}{n^3}\to2$.`,
        R`$$\int_0^3x^2\,dx=\frac{27\cdot2}{6}=9$$`,
      ],
      answer: R`$9$`,
    },
    {
      variation: 'Sum → integral',
      title: 'Recognizing a limit as an integral',
      problem: R`Express $\displaystyle\lim_{n\to\infty}\sum_{i=1}^n\Big(1+\frac{2i}{n}\Big)^2\frac2n$ as a definite integral.`,
      steps: [
        R`Spot $\Delta x=\dfrac2n$, so the interval has length $b-a=2$.`,
        R`The sample points are $x_i=1+\dfrac{2i}{n}=1+i\Delta x$: they start at $a=1$ and so end at $b=3$.`,
        R`The function applied to $x_i$ is squaring: $f(x)=x^2$.`,
        R`$$\lim_{n\to\infty}\sum_{i=1}^n\Big(1+\frac{2i}{n}\Big)^2\frac2n=\int_1^3x^2\,dx$$ (whose value, once we have the FTC, is $\dfrac{26}3$).`,
      ],
      answer: R`$\int_1^3 x^2\,dx$`,
    },
    {
      variation: 'Signed area',
      title: 'Area below the axis counts negative',
      problem: R`Evaluate $\displaystyle\int_0^5(x-2)\,dx$ using geometry, and find the total (unsigned) area too.`,
      steps: [
        R`The line $y=x-2$ crosses the axis at $x=2$.`,
        R`On $[0,2]$: a triangle below the axis, base 2, height 2, area 2, counted as $-2$.`,
        R`On $[2,5]$: a triangle above, base 3, height 3, area $4.5$.`,
        R`Net signed area $=4.5-2=2.5$; total area $=4.5+2=6.5$.`,
      ],
      answer: R`$\int_0^5(x-2)\,dx=2.5$; total area $6.5$`,
    },
    {
      variation: 'Symmetry',
      title: 'Odd functions cancel',
      problem: R`Evaluate $\displaystyle\int_{-2}^{2}\big(x^3-4x+\sin x+3\big)\,dx$.`,
      steps: [
        R`$x^3$, $-4x$ and $\sin x$ are <b>odd</b> ($g(-x)=-g(x)$): on $[-a,a]$ the area on the left exactly cancels the area on the right.`,
        R`$$\int_{-a}^{a}g(x)\,dx=0\quad\text{for odd } g$$`,
        R`Only the constant survives: $\int_{-2}^2 3\,dx$ is a rectangle of width 4 and height 3.`,
        R`Result: $12$.`,
      ],
      answer: R`$12$`,
    },
    {
      variation: 'Trapezoid rule',
      title: 'Trapezoids instead of rectangles',
      problem: R`Use the trapezoid rule with $n=4$ to estimate $\displaystyle\int_1^3\frac1x\,dx$.`,
      steps: [
        R`$\Delta x=\dfrac{3-1}{4}=0.5$; nodes $1,1.5,2,2.5,3$ with values $1,\dfrac23,\dfrac12,\dfrac25,\dfrac13$.`,
        R`$$T_4=\frac{\Delta x}{2}\big[f(x_0)+2f(x_1)+2f(x_2)+2f(x_3)+f(x_4)\big]$$`,
        R`$T_4=0.25\big[1+2(\dfrac23+\dfrac12+\dfrac25)+\dfrac13\big]=0.25(4.4667)\approx1.1167$.`,
        R`The exact value is $\ln3\approx1.0986$; the trapezoids overestimate because $\dfrac1x$ is concave up.`,
      ],
      answer: R`$T_4\approx1.117$`,
    },
    {
      variation: 'Bounding',
      title: 'Estimating without computing',
      problem: R`Show that $\displaystyle\frac1e\le\int_0^1e^{-x^2}\,dx\le1$.`,
      steps: [
        R`Comparison property: if $m\le f(x)\le M$ on $[a,b]$, then $m(b-a)\le\int_a^bf\,dx\le M(b-a)$.`,
        R`On $[0,1]$, $e^{-x^2}$ is decreasing, from $e^0=1$ down to $e^{-1}$.`,
        R`So $e^{-1}\cdot1\le\int_0^1e^{-x^2}\,dx\le1\cdot1$. (The actual value is about $0.747$.)`,
      ],
      answer: R`$0.368\le\int_0^1e^{-x^2}\,dx\le1$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time', problems: [
        {
          q: R`Compute the right Riemann sum $R_4$ for $f(x)=x^3$ on $[0,2]$.`,
          type: 'num', answer: '6.25',
          steps: [
            { title: 'Width and points', html: R`$\Delta x=0.5$; right endpoints $0.5,1,1.5,2$.` },
            { title: 'Heights', html: R`$0.125,\ 1,\ 3.375,\ 8$; sum $=12.5$.` },
            { title: 'Multiply', html: R`$R_4=0.5\cdot12.5=6.25$.` },
          ],
          explain: R`Increasing function, right endpoints: an overestimate (the true value is 4).`,
        },
        {
          q: R`Evaluate $\displaystyle\sum_{i=1}^{10}(3i-2)$.`,
          type: 'num', answer: '145',
          steps: [
            { title: 'Split', html: R`$\sum(3i-2)=3\sum i-\sum2$.` },
            { title: 'Formulas', html: R`$\sum_{i=1}^{10}i=\dfrac{10\cdot11}{2}=55$; $\sum_{i=1}^{10}2=20$.` },
            { title: 'Combine', html: R`$3(55)-20=145$.` },
          ],
          explain: R`Sigma is linear: constants factor out, sums split.`,
        },
        {
          q: R`Using geometry, evaluate $\displaystyle\int_{-1}^{3}(x-2)\,dx$.`,
          type: 'num', answer: '-4',
          steps: [
            { title: 'Find the crossing', html: R`$x-2=0$ at $x=2$.` },
            { title: 'Below the axis', html: R`On $[-1,2]$: triangle with base 3, depth 3 (at $x=-1$, $y=-3$): area $4.5$, signed $-4.5$.` },
            { title: 'Above the axis', html: R`On $[2,3]$: base 1, height 1, area $0.5$.` },
            { title: 'Net', html: R`$-4.5+0.5=-4$.` },
          ],
          explain: R`The integral is net signed area, so it can be negative.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_{-1}^{1}\big(x^7+5\big)\,dx$.`,
          type: 'num', answer: '10',
          steps: [
            { title: 'Odd part', html: R`$x^7$ is odd, so $\int_{-1}^1x^7\,dx=0$.` },
            { title: 'Constant part', html: R`$\int_{-1}^15\,dx$ is a rectangle $2\times5$.` },
            { title: 'Total', html: R`$0+10=10$.` },
          ],
          explain: R`On symmetric intervals, odd pieces vanish.`,
        },
        {
          q: R`Given $\int_1^5f(x)\,dx=7$ and $\int_3^5f(x)\,dx=2$, find $\displaystyle\int_3^1f(x)\,dx$.`,
          type: 'num', answer: '-5',
          steps: [
            { title: 'Split the interval', html: R`$\int_1^5=\int_1^3+\int_3^5$, so $\int_1^3f=7-2=5$.` },
            { title: 'Reverse the limits', html: R`$\int_3^1f=-\int_1^3f$.` },
            { title: 'Answer', html: R`$-5$.` },
          ],
          explain: R`Swapping limits flips the sign.`,
        },
        {
          q: R`Evaluate $\displaystyle\lim_{n\to\infty}\sum_{i=1}^n\Big(1+\frac{3i}{n}\Big)\frac3n$ by recognizing it as an integral and using geometry.`,
          type: 'num', answer: '7.5',
          steps: [
            { title: 'Identify Δx and a', html: R`$\Delta x=\dfrac3n$, $x_i=1+\dfrac{3i}n$: from $a=1$ to $b=4$.` },
            { title: 'Identify f', html: R`$f(x)=x$, so the limit is $\int_1^4x\,dx$.` },
            { title: 'Geometry', html: R`A trapezoid with parallel sides 1 and 4, width 3: $\dfrac{1+4}{2}\cdot3=7.5$.` },
          ],
          explain: R`$\Delta x$ reveals the interval's length; $x_i$ reveals where it starts.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step', problems: [
        {
          q: R`Use the limit definition to evaluate $\displaystyle\int_0^2x^3\,dx$. (Use $\sum_{i=1}^n i^3=\Big(\dfrac{n(n+1)}{2}\Big)^2$.)`,
          type: 'num', answer: '4',
          steps: [
            { title: 'Set up', html: R`$\Delta x=\dfrac2n$, $x_i=\dfrac{2i}n$, $f(x_i)=\dfrac{8i^3}{n^3}$.` },
            { title: 'Riemann sum', html: R`$R_n=\sum\dfrac{8i^3}{n^3}\cdot\dfrac2n=\dfrac{16}{n^4}\Big(\dfrac{n(n+1)}2\Big)^2=\dfrac{4n^2(n+1)^2}{n^4}$.` },
            { title: 'Limit', html: R`$\dfrac{(n+1)^2}{n^2}\to1$, so $R_n\to4$.` },
          ],
          explain: R`The limit definition works whenever you have a closed form for the sum.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_{-2}^{2}\Big(3+\sqrt{4-x^2}\Big)\,dx$. Give an exact value or a decimal.`,
          type: 'num', answer: '12+2*pi',
          steps: [
            { title: 'Split', html: R`$\int_{-2}^23\,dx+\int_{-2}^2\sqrt{4-x^2}\,dx$.` },
            { title: 'Rectangle', html: R`$4\times3=12$.` },
            { title: 'Semicircle', html: R`$y=\sqrt{4-x^2}$ is the top half of a radius-2 circle: area $\dfrac12\pi(2)^2=2\pi$.` },
            { title: 'Total', html: R`$12+2\pi\approx18.28$.` },
          ],
          explain: R`Linearity plus known shapes handles many integrals without antiderivatives.`,
        },
        {
          q: R`Estimate $\displaystyle\int_0^2x^3\,dx$ with the trapezoid rule, $n=4$.`,
          type: 'num', answer: '4.25',
          steps: [
            { title: 'Nodes', html: R`$\Delta x=0.5$: $x=0,0.5,1,1.5,2$ with $f=0,0.125,1,3.375,8$.` },
            { title: 'Formula', html: R`$T_4=\dfrac{0.5}{2}\big[0+2(0.125+1+3.375)+8\big]$.` },
            { title: 'Compute', html: R`$0.25(9+8)=4.25$.` },
            { title: 'Compare', html: R`True value $4$: overestimate, since $x^3$ is concave up on $[0,2]$.` },
          ],
          explain: R`Trapezoid = average of left and right sums: here $\dfrac{2.25+6.25}2=4.25$.`,
        },
        {
          q: R`On paper, draw $f(x)=4-x^2$ on $[0,2]$ and the <b>left</b> Riemann sum with $n=4$ rectangles. Compute $L_4$ and decide whether it over- or underestimates the area.`,
          type: 'self',
          reveal: R`Rectangles of width $0.5$ with heights $f(0)=4$, $f(0.5)=3.75$, $f(1)=3$, $f(1.5)=1.75$. $L_4=0.5(12.5)=6.25$, an <b>overestimate</b> (the true area is $\dfrac{16}3\approx5.33$) because $f$ is decreasing, so each left height is the tallest on its strip.`,
          plot: { fns: ['4-x^2', '4-(floor(2x)/2)^2'], view: [0, 2.2, -0.2, 4.5] },
          steps: [
            { title: 'Partition', html: R`$\Delta x=0.5$: strips $[0,0.5],[0.5,1],[1,1.5],[1.5,2]$.` },
            { title: 'Left heights', html: R`Each rectangle uses $f$ at its strip's left edge: $4,\ 3.75,\ 3,\ 1.75$.` },
            { title: 'Draw', html: R`Each rectangle's top-left corner touches the curve; its top sticks out above the curve on the right.` },
            { title: 'Sum', html: R`$L_4=0.5(4+3.75+3+1.75)=6.25$.` },
          ],
          explain: R`For a decreasing function, left sums overestimate and right sums underestimate.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
CJ.addPractice('ftc', {
  examples: [
    {
      variation: 'FTC 1 + chain',
      title: 'A cubed upper limit',
      problem: R`Find $\dfrac{d}{dx}\displaystyle\int_2^{x^3}\ln t\,dt$ for $x>0$.`,
      steps: [
        R`If $G(u)=\int_2^u\ln t\,dt$, then $G'(u)=\ln u$ (FTC 1), and our function is $G(x^3)$.`,
        R`Chain rule: $\dfrac{d}{dx}G(x^3)=G'(x^3)\cdot3x^2$.`,
        R`$=\ln(x^3)\cdot3x^2=9x^2\ln x$.`,
      ],
      answer: R`$9x^2\ln x$`,
    },
    {
      variation: 'Variable lower limit',
      title: 'When x is at the bottom',
      problem: R`Find $\dfrac{d}{dx}\displaystyle\int_x^5e^{t^2}\,dt$.`,
      steps: [
        R`FTC 1 needs the variable on top. Flip the limits: $\int_x^5e^{t^2}\,dt=-\int_5^xe^{t^2}\,dt$.`,
        R`Now differentiate: $\dfrac{d}{dx}\Big(-\int_5^xe^{t^2}\,dt\Big)=-e^{x^2}$.`,
        R`Notice we never needed an antiderivative of $e^{t^2}$ (which has no elementary formula!).`,
      ],
      answer: R`$-e^{x^2}$`,
    },
    {
      variation: 'Both limits variable',
      title: 'Split at a constant',
      problem: R`Find $\dfrac{d}{dx}\displaystyle\int_x^{2x}\frac1t\,dt$ for $x>0$.`,
      steps: [
        R`Split at a constant: $\int_x^{2x}=\int_1^{2x}-\int_1^x$.`,
        R`Differentiate each: $\dfrac{1}{2x}\cdot2-\dfrac1x$.`,
        R`$=\dfrac1x-\dfrac1x=0$.`,
        R`Makes sense: $\int_x^{2x}\dfrac1t\,dt=\ln(2x)-\ln x=\ln2$, a constant!`,
      ],
      answer: R`$0$`,
    },
    {
      variation: 'Definite u-sub',
      title: 'Changing the bounds',
      problem: R`Evaluate $\displaystyle\int_0^3x\sqrt{x^2+16}\,dx$.`,
      steps: [
        R`Let $u=x^2+16$; $du=2x\,dx$, so $x\,dx=\dfrac12du$.`,
        R`New limits: $x=0\Rightarrow u=16$; $x=3\Rightarrow u=25$.`,
        R`$$\frac12\int_{16}^{25}u^{1/2}\,du=\frac12\cdot\frac23\Big[u^{3/2}\Big]_{16}^{25}=\frac13(125-64)$$`,
        R`$=\dfrac{61}3\approx20.33$.`,
      ],
      answer: R`$\dfrac{61}{3}$`,
    },
    {
      variation: 'Average value',
      title: 'Average height of a sine arch',
      problem: R`Find the average value of $f(x)=\sin x$ on $[0,\pi]$.`,
      steps: [
        R`$f_{\text{avg}}=\dfrac{1}{b-a}\int_a^bf(x)\,dx=\dfrac1\pi\int_0^\pi\sin x\,dx$.`,
        R`$\int_0^\pi\sin x\,dx=\big[-\cos x\big]_0^\pi=1-(-1)=2$.`,
        R`$f_{\text{avg}}=\dfrac2\pi\approx0.637$: a rectangle of height $\dfrac2\pi$ over $[0,\pi]$ has the same area as the arch.`,
      ],
      answer: R`$\dfrac2\pi$`,
    },
    {
      variation: 'Net change',
      title: 'Integrating a flow rate',
      problem: R`Water flows into a tank at $r(t)=200-4t$ liters per minute. The tank holds 1000 L at $t=0$. How much is in it at $t=20$?`,
      steps: [
        R`Net change theorem: change in volume $=\int_0^{20}r(t)\,dt$.`,
        R`$\int_0^{20}(200-4t)\,dt=\big[200t-2t^2\big]_0^{20}=4000-800=3200$ L.`,
        R`Final amount $=1000+3200=4200$ L.`,
      ],
      answer: R`$4200$ L`,
    },
    {
      variation: 'u in a denominator',
      title: 'Integrating tan x',
      problem: R`Find $\int\tan x\,dx$.`,
      steps: [
        R`Rewrite: $\tan x=\dfrac{\sin x}{\cos x}$. The derivative of the denominator, $-\sin x$, appears on top.`,
        R`Let $u=\cos x$, $du=-\sin x\,dx$: $$\int\frac{\sin x}{\cos x}\,dx=-\int\frac{du}{u}=-\ln|u|+C$$`,
        R`$=-\ln|\cos x|+C=\ln|\sec x|+C$.`,
      ],
      answer: R`$-\ln|\cos x|+C$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time', problems: [
        {
          q: R`Evaluate $\displaystyle\int_1^4\Big(\sqrt x+\frac1x\Big)\,dx$. Give an exact value or a decimal.`,
          type: 'num', answer: '14/3+ln(4)',
          steps: [
            { title: 'Antiderivative', html: R`$\sqrt x=x^{1/2}\to\dfrac23x^{3/2}$; $\dfrac1x\to\ln x$.` },
            { title: 'Upper limit', html: R`$F(4)=\dfrac23\cdot8+\ln4=\dfrac{16}3+\ln4$.` },
            { title: 'Lower limit', html: R`$F(1)=\dfrac23+0$.` },
            { title: 'Subtract', html: R`$\dfrac{14}3+\ln4\approx6.053$.` },
          ],
          explain: R`Rewrite roots as powers before antidifferentiating.`,
        },
        {
          q: R`Find $\dfrac{d}{dx}\displaystyle\int_1^{x}\sqrt{t^3+1}\,dt$. Enter your answer in terms of $x$, e.g. <code>3x^2 + sin(x)</code>.`,
          type: 'expr', answer: 'sqrt(x^3+1)', vars: ['x'], domain: [0, 2],
          steps: [
            { title: 'Recognize FTC 1', html: R`$\dfrac{d}{dx}\int_a^xf(t)\,dt=f(x)$.` },
            { title: 'Check the limits', html: R`Lower limit constant, upper limit exactly $x$: no chain rule needed.` },
            { title: 'Answer', html: R`$\sqrt{x^3+1}$.` },
          ],
          explain: R`Differentiating an accumulation function returns the integrand.`,
        },
        {
          q: R`Find $\dfrac{d}{dx}\displaystyle\int_x^{3}\cos(t^2)\,dt$.`,
          type: 'expr', answer: '-cos(x^2)', vars: ['x'], domain: [-2, 2],
          steps: [
            { title: 'Flip the limits', html: R`$\int_x^3=-\int_3^x$.` },
            { title: 'FTC 1', html: R`$\dfrac{d}{dx}\Big(-\int_3^x\cos(t^2)\,dt\Big)=-\cos(x^2)$.` },
            { title: 'Answer', html: R`$-\cos(x^2)$.` },
          ],
          explain: R`Variable in the lower limit: same rule, with a minus sign.`,
        },
        {
          q: R`Find $\displaystyle\int\frac{3x^2}{x^3+1}\,dx$ for $x>0$ (use $C=0$).`,
          type: 'expr', answer: 'ln(x^3+1)', vars: ['x'], domain: [0.2, 3],
          steps: [
            { title: 'Choose u', html: R`$u=x^3+1$, $du=3x^2\,dx$: exactly the numerator.` },
            { title: 'Substitute', html: R`$\int\dfrac{du}{u}=\ln|u|+C$.` },
            { title: 'Back-substitute', html: R`$\ln(x^3+1)+C$.` },
          ],
          explain: R`$\int\dfrac{g'(x)}{g(x)}\,dx=\ln|g(x)|+C$.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_0^{\pi/4}\tan x\sec^2x\,dx$.`,
          type: 'num', answer: '0.5',
          steps: [
            { title: 'Choose u', html: R`$u=\tan x$, $du=\sec^2x\,dx$.` },
            { title: 'Change bounds', html: R`$x=0\Rightarrow u=0$; $x=\dfrac\pi4\Rightarrow u=1$.` },
            { title: 'Integrate', html: R`$\int_0^1u\,du=\dfrac12$.` },
          ],
          explain: R`Converting the bounds means you never return to $x$.`,
        },
        {
          q: R`Find the average value of $f(x)=x^2$ on $[0,3]$.`,
          type: 'num', answer: '3',
          steps: [
            { title: 'Formula', html: R`$f_{\text{avg}}=\dfrac1{3-0}\int_0^3x^2\,dx$.` },
            { title: 'Integrate', html: R`$\int_0^3x^2\,dx=\dfrac{27}3=9$.` },
            { title: 'Divide', html: R`$\dfrac93=3$.` },
          ],
          explain: R`Average value = integral ÷ length of the interval.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step', problems: [
        {
          q: R`Oil leaks from a tank at $r(t)=100e^{-0.1t}$ liters per hour. How many liters leak out during the first 10 hours? Give an exact value or a decimal.`,
          type: 'num', answer: '1000*(1-e^(-1))',
          steps: [
            { title: 'Net change', html: R`Amount leaked $=\int_0^{10}100e^{-0.1t}\,dt$.` },
            { title: 'Antiderivative', html: R`$\int e^{-0.1t}\,dt=-10e^{-0.1t}$ (u-sub with $u=-0.1t$).` },
            { title: 'Evaluate', html: R`$100\big[-10e^{-0.1t}\big]_0^{10}=-1000e^{-1}+1000$.` },
            { title: 'Answer', html: R`$1000(1-e^{-1})\approx632.1$ L.` },
          ],
          explain: R`Integrating a rate gives the total amount over the time interval.`,
        },
        {
          q: R`Find $\dfrac{d}{dx}\displaystyle\int_x^{x^2}e^{t}\,dt$.`,
          type: 'expr', answer: '2x*e^(x^2)-e^x', vars: ['x'], domain: [-1.5, 1.5],
          steps: [
            { title: 'Split at a constant', html: R`$\int_x^{x^2}=\int_0^{x^2}-\int_0^x$.` },
            { title: 'Upper part', html: R`$\dfrac{d}{dx}\int_0^{x^2}e^tdt=e^{x^2}\cdot2x$.` },
            { title: 'Lower part', html: R`$\dfrac{d}{dx}\int_0^xe^tdt=e^x$.` },
            { title: 'Combine', html: R`$2xe^{x^2}-e^x$. (Check: the integral is $e^{x^2}-e^x$.)` },
          ],
          explain: R`General rule: $f(\text{top})\cdot\text{top}'-f(\text{bottom})\cdot\text{bottom}'$.`,
        },
        {
          q: R`A continuous function $f$ satisfies $\displaystyle\int_0^xf(t)\,dt=x^2\sin x$ for all $x$. Find $f\big(\dfrac\pi2\big)$. Give an exact value or a decimal.`,
          type: 'num', answer: 'pi',
          steps: [
            { title: 'Differentiate both sides', html: R`FTC 1 on the left gives $f(x)$.` },
            { title: 'Right side', html: R`Product rule: $\dfrac{d}{dx}(x^2\sin x)=2x\sin x+x^2\cos x$.` },
            { title: 'Evaluate', html: R`$f(\dfrac\pi2)=2\cdot\dfrac\pi2\cdot1+\dfrac{\pi^2}{4}\cdot0=\pi$.` },
          ],
          explain: R`An accumulation equation becomes an ordinary equation once you differentiate.`,
        },
        {
          q: R`Let $A(x)=\displaystyle\int_0^x(t^2-4t+3)\,dt$. On paper, sketch $A$ on $[0,4]$ and mark where it has local extrema and an inflection point.`,
          type: 'self',
          reveal: R`$A(x)=\dfrac{x^3}3-2x^2+3x$. $A'=(x-1)(x-3)$: local max at $(1,\dfrac43)$, local min at $(3,0)$. $A''=2x-4$: inflection at $(2,\dfrac23)$. $A(0)=0$ and $A(4)=\dfrac43$.`,
          plot: { fns: ['x^3/3-2x^2+3x', 'x^2-4x+3'], view: [-0.3, 4.3, -1.5, 3.5], points: [[1, 1.3333, 'max'], [3, 0, 'min'], [2, 0.6667, 'inflection']] },
          steps: [
            { title: 'A′ is the integrand', html: R`By FTC 1, $A'(x)=x^2-4x+3=(x-1)(x-3)$.` },
            { title: 'Increase/decrease', html: R`$A'>0$ on $(0,1)$ and $(3,4)$; $A'<0$ on $(1,3)$. So local max at 1, local min at 3.` },
            { title: 'Concavity', html: R`$A''(x)=2x-4$ changes sign at $x=2$: inflection point.` },
            { title: 'Heights', html: R`$A(1)=\dfrac13-2+3=\dfrac43$, $A(2)=\dfrac83-8+6=\dfrac23$, $A(3)=9-18+9=0$.` },
          ],
          explain: R`$A$ rises while the integrand is positive and falls while it is negative.`,
        },
      ],
    },
  ],
});
