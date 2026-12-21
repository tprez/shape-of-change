/* Practice layer — Calc III, part B: lagrange, multiple, fields, theorems */

/* ------------------------------------------------------------------ */
/* Lagrange Multipliers                                                */
/* ------------------------------------------------------------------ */
import { CJ, R } from '../core.js';

CJ.addPractice('lagrange', {
  examples: [
    {
      variation: 'Closest point',
      title: 'Closest point on a plane to a given point',
      problem: R`Find the point on the plane $x+y+z=6$ closest to $P(1,2,0)$, and the distance.`,
      steps: [
        R`Minimize the <b>squared</b> distance $f=(x-1)^2+(y-2)^2+z^2$ subject to $g=x+y+z=6$.`,
        R`$$\nabla f=\lambda\nabla g:\quad \langle 2(x-1),\,2(y-2),\,2z\rangle=\lambda\langle1,1,1\rangle$$`,
        R`So $x-1=y-2=z=t$ (with $t=\lambda/2$): the point is $(1+t,\,2+t,\,t)$, i.e. you leave $P$ along the normal $\langle1,1,1\rangle$.`,
        R`Constraint: $(1+t)+(2+t)+t=6\Rightarrow 3t=3\Rightarrow t=1$, giving $(2,3,1)$.`,
        R`Distance $=\sqrt{1^2+1^2+1^2}=\sqrt3$. (Check: $|1+2+0-6|/\sqrt3=\sqrt3$.)`,
      ],
      answer: R`$(2,3,1)$, distance $\sqrt3\approx1.732$`,
    },
    {
      variation: 'Box volume',
      title: 'Biggest open-top box for a fixed amount of material',
      problem: R`An open-top box uses $12\text{ m}^2$ of cardboard. Find the largest possible volume.`,
      steps: [
        R`Base $x\times y$, height $z$. Maximize $V=xyz$ subject to $g=xy+2xz+2yz=12$ (base plus four sides, no lid).`,
        R`$$yz=\lambda(y+2z),\qquad xz=\lambda(x+2z),\qquad xy=\lambda(2x+2y)$$`,
        R`Multiply the first by $x$ and the second by $y$: $xyz=\lambda(xy+2xz)=\lambda(xy+2yz)\Rightarrow x=y$. Likewise the second times $y$ and the third times $z$ give $\lambda(xy+2yz)=\lambda(2xz+2yz)$, so $y=2z$, i.e. $x=y=2z$.`,
        R`Constraint with $y=x=2z$: $4z^2+4z^2+4z^2=12\Rightarrow z=1$, so $x=y=2$.`,
        R`$V=2\cdot2\cdot1=4\text{ m}^3$. The best open box is twice as wide as it is tall.`,
      ],
      answer: R`$4\text{ m}^3$ (base $2\times2$, height $1$)`,
    },
    {
      variation: 'On an ellipse',
      title: 'Extremes of a product on an ellipse',
      problem: R`Find the max and min of $f(x,y)=xy$ on the ellipse $x^2+4y^2=8$.`,
      steps: [
        R`$\nabla f=\langle y,x\rangle$, $\nabla g=\langle 2x,8y\rangle$, so $y=2\lambda x$ and $x=8\lambda y$.`,
        R`Substitute: $y=2\lambda(8\lambda y)=16\lambda^2y$. If $y=0$ then $x=0$, which is not on the ellipse, so $16\lambda^2=1$, $\lambda=\pm\tfrac14$.`,
        R`$\lambda=\tfrac14$: $y=\tfrac x2$. Then $x^2+x^2=8\Rightarrow x=\pm2$: points $(2,1)$, $(-2,-1)$ with $f=2$.`,
        R`$\lambda=-\tfrac14$: $y=-\tfrac x2$: points $(2,-1)$, $(-2,1)$ with $f=-2$.`,
      ],
      answer: R`max $2$, min $-2$`,
    },
    {
      variation: 'Region boundary',
      title: 'Absolute extremes on a closed disk',
      problem: R`Find the absolute max and min of $f(x,y)=x^2+2y^2-x$ on the disk $x^2+y^2\le1$.`,
      steps: [
        R`<b>Interior:</b> $f_x=2x-1=0$, $f_y=4y=0$ gives $(\tfrac12,0)$ with $f=-\tfrac14$.`,
        R`<b>Boundary</b> $x^2+y^2=1$ with Lagrange: $2x-1=2\lambda x$ and $4y=2\lambda y$.`,
        R`Second equation: $y(4-2\lambda)=0$ (factor, don't cancel!). If $y=0$: $x=\pm1$, $f(1,0)=0$, $f(-1,0)=2$. If $\lambda=2$: $2x-1=4x\Rightarrow x=-\tfrac12$, $y=\pm\tfrac{\sqrt3}{2}$, $f=\tfrac14+\tfrac32+\tfrac12=\tfrac94$.`,
        R`Compare all candidates: $-\tfrac14,\;0,\;2,\;\tfrac94$.`,
      ],
      answer: R`max $\tfrac94$ at $\left(-\tfrac12,\pm\tfrac{\sqrt3}2\right)$; min $-\tfrac14$ at $\left(\tfrac12,0\right)$`,
    },
    {
      variation: 'Three variables',
      title: 'A product of three variables on a plane',
      problem: R`Maximize $f=xyz$ for $x,y,z>0$ subject to $x+2y+3z=18$.`,
      steps: [
        R`$$\langle yz,\;xz,\;xy\rangle=\lambda\langle1,2,3\rangle$$`,
        R`Multiply each equation by the missing variable: $xyz=\lambda x=2\lambda y=3\lambda z$. Since $\lambda\ne0$: $x=2y=3z$.`,
        R`Constraint: each term $x$, $2y$, $3z$ equals $x$, so $3x=18\Rightarrow x=6$, $y=3$, $z=2$.`,
        R`$f=6\cdot3\cdot2=36$. (Symmetric trick: the constraint's three terms end up <i>equal</i>.)`,
      ],
      answer: R`$36$ at $(6,3,2)$`,
    },
    {
      variation: 'Meaning of λ',
      title: 'The multiplier as a rate of change',
      problem: R`For "maximize $A=xy$ subject to $2x+2y=P$", show that $\lambda=\dfrac{dA_{\max}}{dP}$ at $P=40$.`,
      steps: [
        R`Lagrange: $y=2\lambda$, $x=2\lambda$, so $x=y=P/4$ and $\lambda=P/8$.`,
        R`At $P=40$: $x=y=10$, $A_{\max}=100$, $\lambda=5$.`,
        R`In general $A_{\max}(P)=P^2/16$, so $\dfrac{dA_{\max}}{dP}=\dfrac{P}{8}=5$ at $P=40$.`,
        R`Interpretation: one extra unit of fence buys about $5$ extra square units of area. Economists call $\lambda$ the <b>shadow price</b> of the constraint.`,
      ],
      answer: R`$\lambda=5=\dfrac{dA_{\max}}{dP}$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Find the minimum of $f(x,y)=x^2+y^2$ subject to $x+2y=5$.`,
          type: 'num', answer: '5',
          steps: [
            { title: 'Gradients', html: R`$\nabla f=\langle2x,2y\rangle$, $\nabla g=\langle1,2\rangle$.` },
            { title: 'Lagrange equations', html: R`$2x=\lambda$, $2y=2\lambda$, so $y=2x$.` },
            { title: 'Constraint', html: R`$x+4x=5\Rightarrow x=1$, $y=2$.` },
            { title: 'Evaluate', html: R`$f(1,2)=1+4=5$. (Geometrically: the squared distance from the origin to the line.)` },
          ],
          explain: R`Minimizing $x^2+y^2$ on a line finds the foot of the perpendicular from the origin.`,
        },
        {
          q: R`Find the maximum of $f(x,y)=3x+4y$ on the circle $x^2+y^2=25$.`,
          type: 'num', answer: '25',
          steps: [
            { title: 'Equations', html: R`$3=2\lambda x$, $4=2\lambda y$, so $\dfrac{y}{x}=\dfrac43$.` },
            { title: 'Constraint', html: R`$y=\tfrac43x$: $x^2+\tfrac{16}9x^2=25\Rightarrow x^2=9$, $x=\pm3$.` },
            { title: 'Candidates', html: R`$(3,4)$ gives $25$; $(-3,-4)$ gives $-25$.` },
            { title: 'Answer', html: R`Max $=25$. Note $(3,4)$ points exactly along $\nabla f=\langle3,4\rangle$.` },
          ],
          explain: R`A linear function on a circle peaks where the radius points along its gradient.`,
        },
        {
          q: R`Find the maximum of $f(x,y)=xy$ on the ellipse $4x^2+y^2=8$.`,
          type: 'num', answer: '2',
          steps: [
            { title: 'Equations', html: R`$y=8\lambda x$, $x=2\lambda y$.` },
            { title: 'Combine', html: R`$y=8\lambda(2\lambda y)=16\lambda^2y$. $y\ne0$ (else $x=0$, off the ellipse), so $\lambda=\pm\tfrac14$.` },
            { title: 'Positive case', html: R`$\lambda=\tfrac14$: $y=2x$, so $4x^2+4x^2=8\Rightarrow x=\pm1$, $y=\pm2$.` },
            { title: 'Evaluate', html: R`$f(1,2)=f(-1,-2)=2$; the other case gives $-2$. Max $=2$.` },
          ],
          explain: R`For $xy$ on an ellipse, the extremes sit where $|ax|=|by|$ balance in the constraint.`,
        },
        {
          q: R`Find the minimum of $x^2+y^2+z^2$ subject to $x+y+z=3$.`,
          type: 'num', answer: '3',
          steps: [
            { title: 'Equations', html: R`$\langle2x,2y,2z\rangle=\lambda\langle1,1,1\rangle\Rightarrow x=y=z$.` },
            { title: 'Constraint', html: R`$3x=3\Rightarrow(1,1,1)$.` },
            { title: 'Evaluate', html: R`$1+1+1=3$.` },
            { title: 'Check it is a min', html: R`$x^2+y^2+z^2$ grows without bound on the plane, so the single critical point is the minimum.` },
          ],
          explain: R`Symmetric constraint, symmetric function: the optimum is usually the symmetric point.`,
        },
        {
          q: R`Find the maximum of $f=xyz$ for positive $x,y,z$ with $x+y+z=12$.`,
          type: 'num', answer: '64',
          steps: [
            { title: 'Equations', html: R`$yz=\lambda$, $xz=\lambda$, $xy=\lambda$.` },
            { title: 'Compare', html: R`$yz=xz\Rightarrow x=y$ (since $z>0$); $xz=xy\Rightarrow y=z$.` },
            { title: 'Constraint', html: R`$3x=12\Rightarrow x=y=z=4$.` },
            { title: 'Evaluate', html: R`$4^3=64$.` },
          ],
          explain: R`Fixed sum, maximal product: make the pieces equal (this is the AM–GM inequality).`,
        },
        {
          q: R`Find the maximum of $f(x,y)=x^2y$ on the circle $x^2+y^2=3$.`,
          type: 'num', answer: '2',
          steps: [
            { title: 'Equations', html: R`$2xy=2\lambda x$ and $x^2=2\lambda y$.` },
            { title: "Factor, don't cancel", html: R`First equation: $x(y-\lambda)=0$, so $x=0$ or $\lambda=y$.` },
            { title: 'Case x = 0', html: R`$y=\pm\sqrt3$, $f=0$.` },
            { title: 'Case λ = y', html: R`$x^2=2y^2$, so $3y^2=3$, $y=\pm1$, $x^2=2$. $f=2\cdot y=\pm2$.` },
            { title: 'Compare', html: R`Max $=2$ at $(\pm\sqrt2,1)$.` },
          ],
          explain: R`Cancelling $x$ would have hidden the $x=0$ candidates; always factor.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`On paper, sketch the constraint line $x+y=4$ together with the level curves $xy=1$, $xy=3$, $xy=4$ of $f=xy$ (first quadrant). Mark where $f$ is maximized on the line and explain using gradients.`,
          type: 'self',
          reveal: R`The level curves are hyperbolas $y=c/x$. The line crosses $xy=1$ and $xy=3$ twice each, but only <b>touches</b> $xy=4$, at $(2,2)$. There the curves are tangent, so $\nabla f=\langle2,2\rangle$ is parallel to $\nabla g=\langle1,1\rangle$. Max value $4$.`,
          plot: { fns: ['4-x', '4/x', '1/x'], view: [0, 5, 0, 5], points: [[2, 2, 'max']] },
          steps: [
            { title: 'Draw the constraint', html: R`$y=4-x$: a line from $(0,4)$ to $(4,0)$.` },
            { title: 'Draw level curves', html: R`$xy=c$ means $y=c/x$: hyperbolas, moving outward as $c$ grows.` },
            { title: 'Find the last touch', html: R`Increase $c$ until the hyperbola just kisses the line: $c/x=4-x\Rightarrow x^2-4x+c=0$ has a double root when $c=4$, at $x=2$.` },
            { title: 'Gradient check', html: R`$\nabla f(2,2)=\langle2,2\rangle\parallel\langle1,1\rangle=\nabla g$.` },
          ],
          explain: R`Constrained extrema live where the constraint is tangent to a level curve.`,
        },
        {
          q: R`A factory's output is $P=10\sqrt{xy}$, where labor costs $2$ dollars per unit $x$ and capital $8$ dollars per unit $y$. With a budget $2x+8y=160$, what is the maximum output?`,
          type: 'num', answer: '200',
          steps: [
            { title: 'Simplify', html: R`Maximizing $10\sqrt{xy}$ is the same as maximizing $xy$.` },
            { title: 'Lagrange', html: R`$y=2\lambda$, $x=8\lambda$, so $x=4y$.` },
            { title: 'Budget', html: R`$8y+8y=160\Rightarrow y=10$, $x=40$. (Half the budget goes to each input.)` },
            { title: 'Output', html: R`$P=10\sqrt{400}=200$.` },
          ],
          explain: R`For Cobb–Douglas $x^ay^b$, the optimum spends fractions proportional to the exponents.`,
        },
        {
          q: R`Find the shortest distance from the origin to the surface $z^2=xy+1$.`,
          type: 'num', answer: '1',
          steps: [
            { title: 'Set up', html: R`Minimize $x^2+y^2+z^2$ subject to $g=z^2-xy=1$. Equations: $2x=-\lambda y$, $2y=-\lambda x$, $2z=2\lambda z$.` },
            { title: 'Case λ = 1', html: R`$2x=-y$ and $2y=-x$ force $x=y=0$; then $z^2=1$. Points $(0,0,\pm1)$, distance $1$.` },
            { title: 'Case z = 0', html: R`Then $xy=-1$; the first two equations give $x^2=y^2$, so $x=-y=\pm1$. Distance $\sqrt2$.` },
            { title: 'Compare', html: R`Minimum distance $1$.` },
          ],
          explain: R`The equation $2z=2\lambda z$ splits into cases; check every one.`,
        },
        {
          q: R`Find the maximum value of $z$ on the curve where the plane $x+y+z=1$ meets the cylinder $x^2+y^2=1$. Give an exact value or a decimal.`,
          type: 'num', answer: '1+sqrt(2)',
          steps: [
            { title: 'Two constraints', html: R`$\nabla f=\lambda\nabla g+\mu\nabla h$ with $f=z$, $g=x^2+y^2$, $h=x+y+z$: $\langle0,0,1\rangle=\lambda\langle2x,2y,0\rangle+\mu\langle1,1,1\rangle$.` },
            { title: 'Solve', html: R`Third component: $\mu=1$. Then $2\lambda x=-1=2\lambda y\Rightarrow x=y$.` },
            { title: 'Cylinder', html: R`$2x^2=1\Rightarrow x=y=\pm\tfrac{1}{\sqrt2}$.` },
            { title: 'Plane', html: R`$z=1-x-y$: with $x=y=-\tfrac1{\sqrt2}$, $z=1+\sqrt2\approx2.414$ (the other point gives $1-\sqrt2$).` },
          ],
          explain: R`With two constraints, $\nabla f$ lies in the plane spanned by both constraint gradients.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
/* Multiple Integrals                                                  */
/* ------------------------------------------------------------------ */
CJ.addPractice('multiple', {
  examples: [
    {
      variation: 'Rectangle',
      title: 'Iterated integral over a rectangle',
      problem: R`Evaluate $\iint_R x\cos y\,dA$ over $R=[0,2]\times[0,\tfrac{\pi}{2}]$.`,
      steps: [
        R`On a rectangle, Fubini lets you integrate in either order: $\displaystyle\int_0^2\!\!\int_0^{\pi/2}x\cos y\,dy\,dx$.`,
        R`Inner (in $y$, $x$ constant): $x\left[\sin y\right]_0^{\pi/2}=x$.`,
        R`Outer: $\displaystyle\int_0^2x\,dx=2$.`,
        R`Shortcut: when $f(x,y)=g(x)h(y)$ on a rectangle, the integral <b>splits</b>: $\left(\int_0^2x\,dx\right)\left(\int_0^{\pi/2}\cos y\,dy\right)=2\cdot1$.`,
      ],
      answer: R`$2$`,
    },
    {
      variation: 'Type I vs II',
      title: 'Same region, both descriptions',
      problem: R`Let $D$ be the region between $y=x^2$ and $y=x$. Compute $\iint_D x\,dA$ both as type I and type II.`,
      steps: [
        R`The curves meet at $x=0$ and $x=1$; on $[0,1]$, $x^2\le x$.`,
        R`<b>Type I</b> (vertical strips): $\displaystyle\int_0^1\!\!\int_{x^2}^{x}x\,dy\,dx=\int_0^1(x^2-x^3)\,dx=\tfrac13-\tfrac14=\tfrac1{12}$.`,
        R`<b>Type II</b> (horizontal strips): solve for $x$: left boundary $x=y$, right boundary $x=\sqrt y$, $0\le y\le1$.`,
        R`$$\int_0^1\!\!\int_{y}^{\sqrt y}x\,dx\,dy=\int_0^1\frac{y-y^2}{2}\,dy=\frac12\left(\frac12-\frac13\right)=\frac1{12}$$`,
      ],
      answer: R`$\tfrac1{12}$ either way`,
    },
    {
      variation: 'Reverse order',
      title: 'An impossible integral made easy',
      problem: R`Evaluate $\displaystyle\int_0^1\!\!\int_x^1 e^{y^2}\,dy\,dx$.`,
      steps: [
        R`$e^{y^2}$ has no elementary antiderivative, so the inner integral is stuck. Reverse the order.`,
        R`Region: $0\le x\le1$, $x\le y\le1$, the triangle below $y=1$ and above $y=x$. Described horizontally: $0\le y\le1$, $0\le x\le y$.`,
        R`$$\int_0^1\!\!\int_0^y e^{y^2}\,dx\,dy=\int_0^1 y\,e^{y^2}\,dy$$`,
        R`Substitute $u=y^2$: $\left[\tfrac12e^{y^2}\right]_0^1=\tfrac12(e-1)$.`,
      ],
      answer: R`$\tfrac{e-1}{2}\approx0.859$`,
    },
    {
      variation: 'Polar ring',
      title: 'A quarter annulus in polar',
      problem: R`Evaluate $\iint_D x\,dA$ where $D$ is the part of the ring $1\le x^2+y^2\le4$ in the first quadrant.`,
      steps: [
        R`In polar: $1\le r\le2$, $0\le\theta\le\tfrac\pi2$, $x=r\cos\theta$, $dA=r\,dr\,d\theta$.`,
        R`$$\int_0^{\pi/2}\!\!\int_1^2 r\cos\theta\cdot r\,dr\,d\theta=\left(\int_0^{\pi/2}\cos\theta\,d\theta\right)\left(\int_1^2r^2\,dr\right)$$`,
        R`$=1\cdot\dfrac{8-1}{3}=\dfrac73$.`,
      ],
      answer: R`$\tfrac73$`,
    },
    {
      variation: 'Triple, box',
      title: 'Triple integral over a box',
      problem: R`Evaluate $\iiint_B(x+yz)\,dV$ over $B=[0,1]\times[0,2]\times[0,3]$.`,
      steps: [
        R`Three nested integrals with constant limits: $\displaystyle\int_0^3\!\!\int_0^2\!\!\int_0^1(x+yz)\,dx\,dy\,dz$.`,
        R`Split it: $\iiint x\,dV=\left(\int_0^1x\,dx\right)(2)(3)=\tfrac12\cdot6=3$.`,
        R`$\iiint yz\,dV=(1)\left(\int_0^2y\,dy\right)\left(\int_0^3z\,dz\right)=1\cdot2\cdot\tfrac92=9$.`,
        R`Total: $3+9=12$.`,
      ],
      answer: R`$12$`,
    },
    {
      variation: 'Cylindrical',
      title: 'Cylindrical coordinates',
      problem: R`Evaluate $\iiint_E\sqrt{x^2+y^2}\,dV$ where $E$ is the solid cylinder $x^2+y^2\le1$, $0\le z\le2$.`,
      steps: [
        R`$\sqrt{x^2+y^2}=r$ and $dV=r\,dz\,dr\,d\theta$, with $0\le r\le1$, $0\le\theta\le2\pi$, $0\le z\le2$.`,
        R`$$\int_0^{2\pi}\!\!\int_0^1\!\!\int_0^2 r\cdot r\,dz\,dr\,d\theta$$`,
        R`$=2\pi\cdot\tfrac13\cdot2=\dfrac{4\pi}{3}$.`,
      ],
      answer: R`$\tfrac{4\pi}{3}\approx4.189$`,
    },
    {
      variation: 'Spherical cone',
      title: 'An ice-cream cone in spherical coordinates',
      problem: R`Find the volume of the solid above the cone $z=\sqrt{x^2+y^2}$ and inside the sphere $x^2+y^2+z^2=4$.`,
      steps: [
        R`The cone $z=\sqrt{x^2+y^2}$ makes a $45^\circ$ angle with the $z$-axis: $\varphi=\tfrac\pi4$. The sphere is $\rho=2$.`,
        R`$$V=\int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^2\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$$`,
        R`$=2\pi\cdot\left[-\cos\varphi\right]_0^{\pi/4}\cdot\dfrac83=2\pi\left(1-\tfrac{\sqrt2}{2}\right)\dfrac83$.`,
        R`$=\dfrac{8\pi}{3}\left(2-\sqrt2\right)\approx4.91$.`,
      ],
      answer: R`$\tfrac{8\pi}{3}(2-\sqrt2)\approx4.91$`,
    },
    {
      variation: 'Center of mass',
      title: 'Mass and center of mass of a lamina',
      problem: R`A triangular plate has vertices $(0,0)$, $(1,0)$, $(0,1)$ and density $\delta(x,y)=x$. Find its mass and center of mass.`,
      steps: [
        R`Region: $0\le x\le1$, $0\le y\le1-x$. Mass $m=\iint\delta\,dA=\int_0^1x(1-x)\,dx=\tfrac16$.`,
        R`Moment about the $y$-axis: $M_y=\iint x\,\delta\,dA=\int_0^1x^2(1-x)\,dx=\tfrac1{12}$, so $\bar x=\dfrac{M_y}{m}=\dfrac12$.`,
        R`Moment about the $x$-axis: $M_x=\iint y\,\delta\,dA=\int_0^1x\dfrac{(1-x)^2}{2}\,dx=\tfrac1{24}$, so $\bar y=\dfrac{1/24}{1/6}=\dfrac14$.`,
        R`The density is heavier on the right, so $\bar x=\tfrac12$ sits right of the uniform centroid $\tfrac13$.`,
      ],
      answer: R`$m=\tfrac16$, $(\bar x,\bar y)=\left(\tfrac12,\tfrac14\right)$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Evaluate $\displaystyle\int_0^1\!\!\int_0^{\ln2}6x\,e^{y}\,dy\,dx$.`,
          type: 'num', answer: '3',
          steps: [
            { title: 'Inner integral', html: R`$\displaystyle\int_0^{\ln2}6x\,e^y\,dy=6x\left(e^{\ln2}-1\right)=6x$.` },
            { title: 'Outer integral', html: R`$\displaystyle\int_0^16x\,dx=3$.` },
            { title: 'Check by splitting', html: R`$\left(\int_0^16x\,dx\right)\left(\int_0^{\ln2}e^y\,dy\right)=3\cdot1$.` },
          ],
          explain: R`Products over rectangles split into a product of single integrals.`,
        },
        {
          q: R`Evaluate $\iint_D y\,dA$ where $D$ is the region between $y=x^2$ and $y=2x$. Give an exact value or a decimal.`,
          type: 'num', answer: '32/15',
          steps: [
            { title: 'Intersections', html: R`$x^2=2x\Rightarrow x=0,2$. On $[0,2]$, $x^2\le2x$.` },
            { title: 'Type I set-up', html: R`$$\int_0^2\!\!\int_{x^2}^{2x}y\,dy\,dx$$` },
            { title: 'Inner', html: R`$\left[\tfrac{y^2}{2}\right]_{x^2}^{2x}=\tfrac12(4x^2-x^4)$.` },
            { title: 'Outer', html: R`$\tfrac12\left(\tfrac{32}{3}-\tfrac{32}{5}\right)=\tfrac{32}{15}\approx2.133$.` },
          ],
          explain: R`Top curve minus bottom curve become the inner limits; the outer limits are the intersections.`,
        },
        {
          q: R`Evaluate $\displaystyle\int_0^1\!\!\int_{\sqrt y}^1\sqrt{x^3+1}\,dx\,dy$ by reversing the order. Give an exact value or a decimal.`,
          type: 'num', answer: '(2/9)*(2*sqrt(2)-1)',
          steps: [
            { title: 'Describe the region', html: R`$0\le y\le1$, $\sqrt y\le x\le1$: the region under $y=x^2$ for $0\le x\le1$.` },
            { title: 'Reverse', html: R`$$\int_0^1\!\!\int_0^{x^2}\sqrt{x^3+1}\,dy\,dx=\int_0^1x^2\sqrt{x^3+1}\,dx$$` },
            { title: 'Substitute', html: R`$u=x^3+1$, $du=3x^2dx$: $\tfrac13\int_1^2\sqrt u\,du=\tfrac29\left(2^{3/2}-1\right)$.` },
            { title: 'Answer', html: R`$\tfrac29(2\sqrt2-1)\approx0.4063$.` },
          ],
          explain: R`Reversing the order produced the extra $x^2$ needed for substitution.`,
        },
        {
          q: R`Evaluate $\iint_D\sqrt{x^2+y^2}\,dA$ over the disk $x^2+y^2\le9$. Give an exact value or a decimal.`,
          type: 'num', answer: '18*pi',
          steps: [
            { title: 'Polar', html: R`$\sqrt{x^2+y^2}=r$, $dA=r\,dr\,d\theta$.` },
            { title: 'Set up', html: R`$$\int_0^{2\pi}\!\!\int_0^3r^2\,dr\,d\theta$$` },
            { title: 'Evaluate', html: R`$2\pi\cdot9=18\pi\approx56.55$.` },
          ],
          explain: R`The extra $r$ in $dA$ is easy to forget: here the integrand becomes $r^2$, not $r$.`,
        },
        {
          q: R`Find the volume of the solid between the paraboloids $z=x^2+y^2$ and $z=8-x^2-y^2$. Give an exact value or a decimal.`,
          type: 'num', answer: '16*pi',
          steps: [
            { title: 'Where they meet', html: R`$r^2=8-r^2\Rightarrow r=2$.` },
            { title: 'Cylindrical set-up', html: R`$$V=\int_0^{2\pi}\!\!\int_0^2\!\!\int_{r^2}^{8-r^2}r\,dz\,dr\,d\theta=\int_0^{2\pi}\!\!\int_0^2(8-2r^2)\,r\,dr\,d\theta$$` },
            { title: 'Inner', html: R`$\left[4r^2-\tfrac{r^4}{2}\right]_0^2=16-8=8$.` },
            { title: 'Outer', html: R`$2\pi\cdot8=16\pi\approx50.27$.` },
          ],
          explain: R`Cylindrical $z$-limits run from the bottom surface to the top surface.`,
        },
        {
          q: R`Evaluate $\iiint_B\dfrac{1}{\sqrt{x^2+y^2+z^2}}\,dV$ over the ball of radius $2$ centered at the origin. Give an exact value or a decimal.`,
          type: 'num', answer: '8*pi',
          steps: [
            { title: 'Spherical', html: R`The integrand is $1/\rho$ and $dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$.` },
            { title: 'Set up', html: R`$$\int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^2\rho\sin\varphi\,d\rho\,d\varphi\,d\theta$$` },
            { title: 'Separate', html: R`$2\pi\cdot2\cdot\tfrac{2^2}{2}=8\pi\approx25.13$.` },
          ],
          explain: R`The $\rho^2$ in $dV$ tames the singularity at the origin.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`On paper, sketch the region of integration for $\displaystyle\int_0^2\!\!\int_{x^2}^{4}f(x,y)\,dy\,dx$ and rewrite the integral with the order reversed.`,
          type: 'self',
          reveal: R`The region lies above $y=x^2$ and below $y=4$, for $0\le x\le2$ (bounded on the left by the $y$-axis). Reversed: $\displaystyle\int_0^4\!\!\int_0^{\sqrt y}f(x,y)\,dx\,dy$.`,
          plot: { fns: ['x^2', '4'], view: [-0.5, 2.5, -0.5, 4.5], points: [[0, 0, '(0,0)'], [2, 4, '(2,4)']] },
          steps: [
            { title: 'Read the limits', html: R`Outer: $0\le x\le2$. Inner: $y$ from $x^2$ (bottom) to $4$ (top).` },
            { title: 'Sketch', html: R`Draw $y=x^2$, the line $y=4$, and the $y$-axis. The region is the curved triangle with corners $(0,0)$, $(0,4)$, $(2,4)$.` },
            { title: 'Slice horizontally', html: R`For a fixed $y\in[0,4]$, $x$ runs from the $y$-axis ($x=0$) to the parabola ($x=\sqrt y$).` },
            { title: 'Write it', html: R`$\displaystyle\int_0^4\!\!\int_0^{\sqrt y}f\,dx\,dy$.` },
          ],
          explain: R`Reversing order is a geometry problem: sketch first, then re-slice.`,
        },
        {
          q: R`Find $\bar y$, the $y$-coordinate of the center of mass of a uniform half-disk $x^2+y^2\le1$, $y\ge0$. Give an exact value or a decimal.`,
          type: 'num', answer: '4/(3*pi)',
          steps: [
            { title: 'Mass (density 1)', html: R`Area of the half-disk: $m=\tfrac\pi2$.` },
            { title: 'Moment in polar', html: R`$$M_x=\iint y\,dA=\int_0^\pi\!\!\int_0^1r\sin\theta\cdot r\,dr\,d\theta=2\cdot\tfrac13=\tfrac23$$` },
            { title: 'Divide', html: R`$\bar y=\dfrac{2/3}{\pi/2}=\dfrac{4}{3\pi}\approx0.4244$.` },
            { title: 'Sanity', html: R`$\bar x=0$ by symmetry, and $\bar y$ sits below the halfway height $0.5$ since more area is near the base.` },
          ],
          explain: R`Center of mass = moment divided by mass; polar makes round plates easy.`,
        },
        {
          q: R`Use a triple integral to find the volume of the tetrahedron bounded by the coordinate planes and the plane $x+2y+z=4$. Give an exact value or a decimal.`,
          type: 'num', answer: '16/3',
          steps: [
            { title: 'Limits', html: R`$z$ from $0$ to $4-x-2y$; the shadow in the $xy$-plane is $x+2y\le4$: $0\le x\le4$, $0\le y\le\tfrac{4-x}{2}$.` },
            { title: 'Integrate z', html: R`$$V=\int_0^4\!\!\int_0^{(4-x)/2}(4-x-2y)\,dy\,dx$$` },
            { title: 'Integrate y', html: R`$\left[(4-x)y-y^2\right]_0^{(4-x)/2}=\tfrac{(4-x)^2}{4}$.` },
            { title: 'Integrate x', html: R`$\int_0^4\tfrac{(4-x)^2}{4}\,dx=\tfrac{64}{12}=\tfrac{16}{3}$. (Check: $\tfrac16\cdot4\cdot2\cdot4$.)` },
          ],
          explain: R`Peel off one variable at a time: top surface, then shadow region, then interval.`,
        },
        {
          q: R`The famous Gaussian integral: compute $I=\displaystyle\int_{-\infty}^{\infty}e^{-x^2}\,dx$ by squaring it and switching to polar coordinates. Give an exact value or a decimal.`,
          type: 'num', answer: 'sqrt(pi)',
          steps: [
            { title: 'Square it', html: R`$$I^2=\int_{-\infty}^\infty e^{-x^2}\,dx\int_{-\infty}^\infty e^{-y^2}\,dy=\iint_{\mathbb R^2}e^{-(x^2+y^2)}\,dA$$` },
            { title: 'Polar', html: R`$$I^2=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2}r\,dr\,d\theta$$` },
            { title: 'Inner', html: R`$\left[-\tfrac12e^{-r^2}\right]_0^\infty=\tfrac12$, so $I^2=2\pi\cdot\tfrac12=\pi$.` },
            { title: 'Answer', html: R`$I=\sqrt\pi\approx1.7725$ (positive since the integrand is).` },
          ],
          explain: R`A 1D integral with no antiderivative falls to a 2D trick: the bell curve's normalizing constant.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
/* Vector Fields & Line Integrals                                      */
/* ------------------------------------------------------------------ */
CJ.addPractice('fields', {
  examples: [
    {
      variation: 'Conservative?',
      title: 'Testing a 3D field with the curl',
      problem: R`Decide which is conservative: $\mathbf{F}=\langle yz,\,xz,\,xy\rangle$ or $\mathbf{G}=\langle y,\,x,\,xz\rangle$.`,
      steps: [
        R`In 3D, $\mathbf{F}=\langle P,Q,R\rangle$ (on all of space) is conservative iff $\nabla\times\mathbf{F}=\mathbf{0}$, i.e. $R_y=Q_z$, $P_z=R_x$, $Q_x=P_y$.`,
        R`$\mathbf{F}$: $R_y=x=Q_z$, $P_z=y=R_x$, $Q_x=z=P_y$. All match: conservative (in fact $\mathbf{F}=\nabla(xyz)$).`,
        R`$\mathbf{G}$: $Q_x=1=P_y$, but $P_z=0$ while $R_x=z$. One mismatch is enough: $\nabla\times\mathbf{G}=\langle0,-z,0\rangle\ne\mathbf{0}$.`,
      ],
      answer: R`$\mathbf{F}$ is conservative; $\mathbf{G}$ is not`,
    },
    {
      variation: 'Potential (trig/exp)',
      title: 'A potential with mixed functions',
      problem: R`Find a potential for $\mathbf{F}=\langle e^y+y\cos x,\;x e^y+\sin x\rangle$.`,
      steps: [
        R`Test: $P_y=e^y+\cos x$, $Q_x=e^y+\cos x$. Equal.`,
        R`Integrate $P$ in $x$: $f=xe^y+y\sin x+g(y)$.`,
        R`Match $Q$: $f_y=xe^y+\sin x+g'(y)=xe^y+\sin x\Rightarrow g'=0$.`,
        R`So $f=xe^y+y\sin x$ (plus any constant).`,
      ],
      answer: R`$f=xe^y+y\sin x$`,
    },
    {
      variation: 'Mass of a wire',
      title: 'Scalar line integral along an arc',
      problem: R`A wire bent into the upper half of the circle $x^2+y^2=4$ has density $\delta(x,y)=y$. Find its mass.`,
      steps: [
        R`Parametrize: $\mathbf{r}(t)=\langle2\cos t,2\sin t\rangle$, $0\le t\le\pi$; $|\mathbf{r}'(t)|=2$, so $ds=2\,dt$.`,
        R`$$m=\int_C y\,ds=\int_0^\pi 2\sin t\cdot2\,dt$$`,
        R`$=4\left[-\cos t\right]_0^\pi=8$.`,
      ],
      answer: R`$8$`,
    },
    {
      variation: 'Work along a parabola',
      title: 'Work by parametrization',
      problem: R`Find the work done by $\mathbf{F}=\langle xy,\;y^2\rangle$ along $y=x^2$ from $(0,0)$ to $(1,1)$.`,
      steps: [
        R`$P_y=x\ne0=Q_x$: not conservative, so we must parametrize.`,
        R`$\mathbf{r}(t)=\langle t,t^2\rangle$, $0\le t\le1$; $\mathbf{r}'(t)=\langle1,2t\rangle$.`,
        R`On the curve $\mathbf{F}=\langle t^3,t^4\rangle$, so $\mathbf{F}\cdot\mathbf{r}'=t^3+2t^5$.`,
        R`$$W=\int_0^1(t^3+2t^5)\,dt=\frac14+\frac13=\frac7{12}$$`,
      ],
      answer: R`$\tfrac7{12}$`,
    },
    {
      variation: 'FTC shortcut',
      title: 'Ignore an ugly path',
      problem: R`Compute $\int_C\mathbf{F}\cdot d\mathbf{r}$ for $\mathbf{F}=\langle2xy^3,\;3x^2y^2\rangle$, where $C$ is $\mathbf{r}(t)=\langle1+t,\;\cos(\pi t)\rangle$, $0\le t\le1$.`,
      steps: [
        R`Test: $P_y=6xy^2=Q_x$. Conservative, so look for $f$: $f=x^2y^3$ works.`,
        R`Endpoints: $\mathbf{r}(0)=(1,1)$, $\mathbf{r}(1)=(2,-1)$.`,
        R`$$\int_C\nabla f\cdot d\mathbf{r}=f(2,-1)-f(1,1)=4(-1)-1$$`,
        R`$=-5$. No need to touch the cosine at all.`,
      ],
      answer: R`$-5$`,
    },
    {
      variation: 'Path dependence',
      title: 'Two paths, two answers',
      problem: R`Compute $\int_C\mathbf{F}\cdot d\mathbf{r}$ for $\mathbf{F}=\langle-y,x\rangle$ from $(1,0)$ to $(-1,0)$ along (a) the upper and (b) the lower half of the unit circle.`,
      steps: [
        R`(a) $\mathbf{r}=\langle\cos t,\sin t\rangle$, $0\le t\le\pi$: $\mathbf{F}\cdot\mathbf{r}'=\sin^2t+\cos^2t=1$, so the integral is $\pi$.`,
        R`(b) $\mathbf{r}=\langle\cos t,-\sin t\rangle$, $0\le t\le\pi$: $\mathbf{F}=\langle\sin t,\cos t\rangle$, $\mathbf{r}'=\langle-\sin t,-\cos t\rangle$, dot $=-1$, integral $-\pi$.`,
        R`Same endpoints, different answers: the integral is <b>path dependent</b>, so $\mathbf{F}$ is not conservative (indeed $P_y=-1\ne1=Q_x$).`,
        R`Equivalently, (a) minus (b) is the full loop: $\pi-(-\pi)=2\pi\ne0$.`,
      ],
      answer: R`(a) $\pi$, (b) $-\pi$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Which vector field is conservative on the whole plane?`,
          type: 'mc',
          choices: [R`$\langle y,\,-x\rangle$`, R`$\langle 2x+y,\;x+2y\rangle$`, R`$\langle x^2y,\;xy^2\rangle$`, R`$\langle y^2,\;x^2\rangle$`],
          answer: 1,
          steps: [
            { title: 'The test', html: R`Compare $P_y$ with $Q_x$.` },
            { title: 'Check each', html: R`$\langle y,-x\rangle$: $1$ vs $-1$. $\langle2x+y,x+2y\rangle$: $1$ vs $1$. $\langle x^2y,xy^2\rangle$: $x^2$ vs $y^2$. $\langle y^2,x^2\rangle$: $2y$ vs $2x$.` },
            { title: 'Conclude', html: R`Only $\langle2x+y,x+2y\rangle$ passes; its potential is $x^2+xy+y^2$.` },
          ],
          explain: R`$P_y=Q_x$ everywhere (on a simply connected region) is the conservative test.`,
        },
        {
          q: R`$\mathbf{F}=\langle3x^2+y,\;x+2y\rangle$ is conservative. Find the work it does moving a particle from $(0,0)$ to $(1,2)$.`,
          type: 'num', answer: '7',
          steps: [
            { title: 'Integrate P', html: R`$f=x^3+xy+g(y)$.` },
            { title: 'Match Q', html: R`$f_y=x+g'(y)=x+2y\Rightarrow g=y^2$. So $f=x^3+xy+y^2$.` },
            { title: 'Endpoints', html: R`$f(1,2)-f(0,0)=1+2+4-0=7$.` },
          ],
          explain: R`Find the potential once, then work is just a subtraction.`,
        },
        {
          q: R`Compute $\int_C xy\,ds$ where $C$ is the quarter circle $x^2+y^2=9$ in the first quadrant.`,
          type: 'num', answer: '27/2',
          steps: [
            { title: 'Parametrize', html: R`$\mathbf{r}(t)=\langle3\cos t,3\sin t\rangle$, $0\le t\le\tfrac\pi2$, $ds=3\,dt$.` },
            { title: 'Substitute', html: R`$$\int_0^{\pi/2}9\cos t\sin t\cdot3\,dt=27\int_0^{\pi/2}\sin t\cos t\,dt$$` },
            { title: 'Evaluate', html: R`$\int_0^{\pi/2}\sin t\cos t\,dt=\tfrac12$, so the answer is $\tfrac{27}{2}=13.5$.` },
          ],
          explain: R`Scalar line integrals: integrand on the curve times the speed $|\mathbf{r}'|$.`,
        },
        {
          q: R`Find the work done by $\mathbf{F}=\langle x^2,\;xy\rangle$ along $y=x^2$ from $(0,0)$ to $(1,1)$. Give an exact value or a decimal.`,
          type: 'num', answer: '11/15',
          steps: [
            { title: 'Not conservative', html: R`$P_y=0$, $Q_x=y$: parametrize.` },
            { title: 'Parametrize', html: R`$\mathbf{r}=\langle t,t^2\rangle$, $\mathbf{r}'=\langle1,2t\rangle$, $\mathbf{F}=\langle t^2,t^3\rangle$.` },
            { title: 'Dot', html: R`$\mathbf{F}\cdot\mathbf{r}'=t^2+2t^4$.` },
            { title: 'Integrate', html: R`$\tfrac13+\tfrac25=\tfrac{11}{15}\approx0.733$.` },
          ],
          explain: R`Non-conservative work depends on the path, so the parametrization is unavoidable.`,
        },
        {
          q: R`Compute $\int_C\mathbf{F}\cdot d\mathbf{r}$ for $\mathbf{F}=\langle yz,\;xz,\;xy\rangle$ along any path from $(1,1,1)$ to $(2,3,4)$.`,
          type: 'num', answer: '23',
          steps: [
            { title: 'Spot the potential', html: R`$\nabla(xyz)=\langle yz,xz,xy\rangle$.` },
            { title: 'Fundamental theorem', html: R`$f(2,3,4)-f(1,1,1)=24-1$.` },
            { title: 'Answer', html: R`$23$.` },
          ],
          explain: R`"Any path" is your cue to use a potential function.`,
        },
        {
          q: R`Compute $\oint_C y\,dx$ once around the unit circle counterclockwise. Give an exact value or a decimal.`,
          type: 'num', answer: '-pi',
          steps: [
            { title: 'Parametrize', html: R`$x=\cos t$, $y=\sin t$, $dx=-\sin t\,dt$, $0\le t\le2\pi$.` },
            { title: 'Substitute', html: R`$$\oint y\,dx=\int_0^{2\pi}-\sin^2t\,dt$$` },
            { title: 'Evaluate', html: R`$\int_0^{2\pi}\sin^2t\,dt=\pi$, so the answer is $-\pi\approx-3.1416$.` },
            { title: 'Meaning', html: R`$\langle y,0\rangle$ pushes right on top and left on the bottom: against counterclockwise motion.` },
          ],
          explain: R`A nonzero loop integral proves the field is not conservative.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`Find the work done by $\mathbf{F}=\langle y,\,z,\,x\rangle$ along one turn of the helix $\mathbf{r}(t)=\langle\cos t,\sin t,t\rangle$, $0\le t\le2\pi$. Give an exact value or a decimal.`,
          type: 'num', answer: '-pi',
          steps: [
            { title: 'Field on the curve', html: R`$\mathbf{F}(\mathbf{r}(t))=\langle\sin t,\;t,\;\cos t\rangle$, $\mathbf{r}'(t)=\langle-\sin t,\cos t,1\rangle$.` },
            { title: 'Dot product', html: R`$-\sin^2t+t\cos t+\cos t$.` },
            { title: 'Integrate each term', html: R`$\int_0^{2\pi}-\sin^2t\,dt=-\pi$; $\int_0^{2\pi}t\cos t\,dt=\left[t\sin t+\cos t\right]_0^{2\pi}=0$; $\int_0^{2\pi}\cos t\,dt=0$.` },
            { title: 'Total', html: R`$W=-\pi\approx-3.1416$.` },
          ],
          explain: R`Integration by parts shows up inside line integrals too.`,
        },
        {
          q: R`Find the constant $a$ that makes $\mathbf{F}=\langle axy+3,\;x^2+2y\rangle$ conservative, then find the work along any path from $(0,0)$ to $(1,1)$.`,
          type: 'num', answer: '5',
          steps: [
            { title: 'Force the test', html: R`$P_y=ax$ must equal $Q_x=2x$, so $a=2$.` },
            { title: 'Potential', html: R`$f=x^2y+3x+g(y)$; $f_y=x^2+g'=x^2+2y\Rightarrow g=y^2$.` },
            { title: 'Work', html: R`$f(1,1)-f(0,0)=1+3+1=5$.` },
          ],
          explain: R`The cross-partials test can be used to <i>design</i> a conservative field.`,
        },
        {
          q: R`Let $\mathbf{F}=\left\langle\dfrac{-y}{x^2+y^2},\;\dfrac{x}{x^2+y^2}\right\rangle$ on the plane minus the origin. It satisfies $P_y=Q_x$ everywhere it is defined. Which statement is correct?`,
          type: 'mc',
          choices: [
            R`$\mathbf{F}$ is conservative, so every loop integral is $0$`,
            R`$\mathbf{F}$ is not conservative: around the unit circle $\oint\mathbf{F}\cdot d\mathbf{r}=2\pi$`,
            R`$P_y=Q_x$ fails at some point, so the test does not apply`,
            R`$\mathbf{F}$ is conservative with potential $\ln(x^2+y^2)$`,
          ],
          answer: 1,
          steps: [
            { title: 'Compute the loop', html: R`On $\mathbf{r}=\langle\cos t,\sin t\rangle$: $\mathbf{F}=\langle-\sin t,\cos t\rangle$, $\mathbf{F}\cdot\mathbf{r}'=1$, integral $2\pi$.` },
            { title: 'Nonzero loop', html: R`A conservative field gives $0$ around every closed loop, so $\mathbf{F}$ is not conservative.` },
            { title: 'Why the test failed', html: R`The test $P_y=Q_x\Rightarrow$ conservative needs a <b>simply connected</b> region. The punctured plane has a hole at the origin.` },
            { title: 'Locally', html: R`Away from the origin $\mathbf{F}=\nabla\theta$ (the polar angle), but $\theta$ jumps by $2\pi$ going around, so no global potential exists.` },
          ],
          explain: R`Holes in the domain break path independence even when the curl is zero.`,
        },
        {
          q: R`A spring shaped like the helix $\mathbf{r}(t)=\langle\cos t,\sin t,t\rangle$, $0\le t\le2\pi$, has density $\delta=z$. Find its mass. Give an exact value or a decimal.`,
          type: 'num', answer: '2*sqrt(2)*pi^2',
          steps: [
            { title: 'Speed', html: R`$|\mathbf{r}'(t)|=|\langle-\sin t,\cos t,1\rangle|=\sqrt2$.` },
            { title: 'Set up', html: R`$$m=\int_C z\,ds=\int_0^{2\pi}t\sqrt2\,dt$$` },
            { title: 'Evaluate', html: R`$\sqrt2\cdot\dfrac{(2\pi)^2}{2}=2\sqrt2\,\pi^2\approx27.92$.` },
          ],
          explain: R`Mass of a wire is the scalar line integral of density.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
/* Green, Stokes & Divergence                                          */
/* ------------------------------------------------------------------ */
CJ.addPractice('theorems', {
  examples: [
    {
      variation: 'Green circulation',
      title: "Green's theorem on a triangle",
      problem: R`Evaluate $\oint_C xy\,dx+x^2\,dy$, where $C$ is the triangle $(0,0)\to(1,0)\to(0,1)\to(0,0)$.`,
      steps: [
        R`The path is counterclockwise, so Green applies directly: $P=xy$, $Q=x^2$, $Q_x-P_y=2x-x=x$.`,
        R`$$\oint_C=\iint_D x\,dA=\int_0^1\!\!\int_0^{1-x}x\,dy\,dx$$`,
        R`$=\int_0^1x(1-x)\,dx=\tfrac12-\tfrac13=\tfrac16$.`,
        R`Directly, this would be three separate line integrals, one per edge.`,
      ],
      answer: R`$\tfrac16$`,
    },
    {
      variation: 'Green area',
      title: 'Area of an ellipse from its boundary',
      problem: R`Use $\text{Area}=\tfrac12\oint_C x\,dy-y\,dx$ to find the area of the ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$.`,
      steps: [
        R`Parametrize: $x=a\cos t$, $y=b\sin t$, $0\le t\le2\pi$; $dx=-a\sin t\,dt$, $dy=b\cos t\,dt$.`,
        R`$x\,dy-y\,dx=ab\cos^2t\,dt+ab\sin^2t\,dt=ab\,dt$.`,
        R`$$\text{Area}=\tfrac12\int_0^{2\pi}ab\,dt=\pi ab$$`,
        R`With $a=b=r$ you recover $\pi r^2$.`,
      ],
      answer: R`$\pi ab$`,
    },
    {
      variation: 'Curl & div',
      title: 'Computing curl and divergence',
      problem: R`For $\mathbf{F}=\langle xy,\;yz,\;zx\rangle$, find $\nabla\times\mathbf{F}$ and $\nabla\cdot\mathbf{F}$.`,
      steps: [
        R`$P=xy$, $Q=yz$, $R=zx$.`,
        R`$$\nabla\times\mathbf{F}=\langle R_y-Q_z,\;P_z-R_x,\;Q_x-P_y\rangle=\langle0-y,\;0-z,\;0-x\rangle$$`,
        R`$\nabla\cdot\mathbf{F}=P_x+Q_y+R_z=y+z+x$.`,
        R`Since the curl is not $\mathbf{0}$, $\mathbf{F}$ is not conservative. Check the identity: $\nabla\cdot(\nabla\times\mathbf{F})=0+0+0=0$.`,
      ],
      answer: R`$\nabla\times\mathbf{F}=\langle-y,-z,-x\rangle$, $\nabla\cdot\mathbf{F}=x+y+z$`,
    },
    {
      variation: 'Divergence thm',
      title: 'Flux out of a cylinder',
      problem: R`Find the outward flux of $\mathbf{F}=\langle x^3,\;y^3,\;z^2\rangle$ through the closed surface of the cylinder $x^2+y^2\le1$, $0\le z\le2$ (side, top and bottom).`,
      steps: [
        R`Three surface pieces, or one triple integral: $\nabla\cdot\mathbf{F}=3x^2+3y^2+2z=3r^2+2z$.`,
        R`$$\iiint_E(3r^2+2z)\,r\,dz\,dr\,d\theta=\int_0^{2\pi}\!\!\int_0^1\left(6r^3+4r\right)\,dr\,d\theta$$`,
        R`Inner: $\tfrac64+\tfrac42=\tfrac72$. Outer: $2\pi\cdot\tfrac72=7\pi$.`,
      ],
      answer: R`$7\pi\approx21.99$`,
    },
    {
      variation: 'Stokes: swap surface',
      title: 'Replace a curved surface by its boundary',
      problem: R`Compute $\iint_S(\nabla\times\mathbf{F})\cdot d\mathbf{S}$ for $\mathbf{F}=\langle z,\,x,\,y\rangle$ over the paraboloid $z=4-x^2-y^2$, $z\ge0$, oriented upward.`,
      steps: [
        R`Stokes: the answer equals $\oint_{\partial S}\mathbf{F}\cdot d\mathbf{r}$; the boundary is the circle $x^2+y^2=4$ in the plane $z=0$, counterclockwise.`,
        R`$\mathbf{r}(t)=\langle2\cos t,2\sin t,0\rangle$: $\mathbf{F}=\langle0,\;2\cos t,\;2\sin t\rangle$, $\mathbf{r}'=\langle-2\sin t,2\cos t,0\rangle$.`,
        R`$\mathbf{F}\cdot\mathbf{r}'=4\cos^2t$, and $\int_0^{2\pi}4\cos^2t\,dt=4\pi$.`,
        R`Cross-check: $\nabla\times\mathbf{F}=\langle1,1,1\rangle$; through the flat disk (same boundary, normal $\mathbf{k}$) the flux is $1\cdot\text{Area}=4\pi$.`,
      ],
      answer: R`$4\pi$`,
    },
    {
      variation: 'Stokes: swap curve',
      title: 'Replace a twisted curve by a flat surface',
      problem: R`Evaluate $\oint_C\mathbf{F}\cdot d\mathbf{r}$ for $\mathbf{F}=\langle-y^2,\;x,\;z^2\rangle$, where $C$ is where the plane $y+z=2$ meets the cylinder $x^2+y^2=1$, counterclockwise from above.`,
      steps: [
        R`Parametrizing the tilted ellipse is messy. Use Stokes with the flat piece of the plane inside the cylinder.`,
        R`$\nabla\times\mathbf{F}=\langle0-0,\;0-0,\;1+2y\rangle=\langle0,0,1+2y\rangle$.`,
        R`Write the surface as $z=2-y$ over the unit disk $D$; the upward normal is $d\mathbf{S}=\langle0,1,1\rangle\,dA$.`,
        R`$$\iint_D(1+2y)\,dA=\text{Area}(D)+2\iint_Dy\,dA=\pi+0$$ (the $y$ term vanishes by symmetry).`,
      ],
      answer: R`$\pi$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time',
      problems: [
        {
          q: R`Find $\nabla\cdot\mathbf{F}$ at $(1,2,3)$ for $\mathbf{F}=\langle xy,\;yz^2,\;xz\rangle$.`,
          type: 'num', answer: '12',
          steps: [
            { title: 'Partials', html: R`$P_x=y$, $Q_y=z^2$, $R_z=x$.` },
            { title: 'Sum', html: R`$\nabla\cdot\mathbf{F}=y+z^2+x$.` },
            { title: 'Evaluate', html: R`$2+9+1=12$.` },
          ],
          explain: R`Divergence: each component differentiated by its own variable, then added.`,
        },
        {
          q: R`For $\mathbf{F}=\langle-yz,\;xz,\;xy\rangle$, find the $z$-component of $\nabla\times\mathbf{F}$ at $(1,1,1)$.`,
          type: 'num', answer: '2',
          steps: [
            { title: 'Formula', html: R`The $\mathbf{k}$-component of the curl is $Q_x-P_y$.` },
            { title: 'Partials', html: R`$Q_x=z$, $P_y=-z$.` },
            { title: 'Evaluate', html: R`$z-(-z)=2z=2$ at $(1,1,1)$.` },
          ],
          explain: R`The $z$-component of curl is exactly Green's integrand $Q_x-P_y$: spin in the $xy$-plane.`,
        },
        {
          q: R`Use Green's theorem to evaluate $\oint_C y^2\,dx+3xy\,dy$ around the boundary of the unit square $[0,1]\times[0,1]$, counterclockwise.`,
          type: 'num', answer: '1/2',
          steps: [
            { title: 'Integrand', html: R`$Q_x-P_y=3y-2y=y$.` },
            { title: 'Double integral', html: R`$$\int_0^1\!\!\int_0^1y\,dy\,dx=\tfrac12$$` },
            { title: 'Answer', html: R`$\tfrac12$.` },
          ],
          explain: R`Green: one double integral instead of four edges.`,
        },
        {
          q: R`Use $\text{Area}=\tfrac12\oint_C x\,dy-y\,dx$ to find the area inside the astroid $x=\cos^3t$, $y=\sin^3t$, $0\le t\le2\pi$. Give an exact value or a decimal.`,
          type: 'num', answer: '3*pi/8',
          steps: [
            { title: 'Differentials', html: R`$dx=-3\cos^2t\sin t\,dt$, $dy=3\sin^2t\cos t\,dt$.` },
            { title: 'Combine', html: R`$x\,dy-y\,dx=3\cos^4t\sin^2t+3\sin^4t\cos^2t=3\sin^2t\cos^2t\,dt$.` },
            { title: 'Simplify', html: R`$\sin^2t\cos^2t=\tfrac14\sin^22t$, and $\int_0^{2\pi}\sin^22t\,dt=\pi$.` },
            { title: 'Area', html: R`$\tfrac12\cdot3\cdot\tfrac14\cdot\pi=\tfrac{3\pi}{8}\approx1.178$.` },
          ],
          explain: R`Green's area formula measures any region you can trace, even one with cusps.`,
        },
        {
          q: R`Find the outward flux of $\mathbf{F}=\langle2x,\;3y,\;-z\rangle$ through the unit sphere. Give an exact value or a decimal.`,
          type: 'num', answer: '16*pi/3',
          steps: [
            { title: 'Divergence', html: R`$2+3-1=4$.` },
            { title: 'Divergence theorem', html: R`Flux $=\iiint_B4\,dV=4\cdot\tfrac43\pi$.` },
            { title: 'Answer', html: R`$\tfrac{16\pi}{3}\approx16.76$.` },
          ],
          explain: R`Constant divergence means flux = divergence × volume.`,
        },
        {
          q: R`Let $S$ be the part of $z=1-x^2-y^2$ above the $xy$-plane, oriented upward, and $\mathbf{F}=\langle3y,\;-x,\;z\,e^{xy}\rangle$. Use Stokes' theorem to find $\iint_S(\nabla\times\mathbf{F})\cdot d\mathbf{S}$. Give an exact value or a decimal.`,
          type: 'num', answer: '-4*pi',
          steps: [
            { title: 'Boundary', html: R`$\partial S$ is the unit circle in $z=0$, counterclockwise: $\mathbf{r}=\langle\cos t,\sin t,0\rangle$.` },
            { title: 'Field on it', html: R`$\mathbf{F}=\langle3\sin t,\;-\cos t,\;0\rangle$, $\mathbf{r}'=\langle-\sin t,\cos t,0\rangle$.` },
            { title: 'Dot and integrate', html: R`$-3\sin^2t-\cos^2t$; integral $-3\pi-\pi=-4\pi$.` },
            { title: 'Check', html: R`On the flat disk $z=0$: $(\nabla\times\mathbf{F})\cdot\mathbf{k}=Q_x-P_y=-1-3=-4$, times area $\pi$: $-4\pi\approx-12.57$.` },
          ],
          explain: R`The messy $z\,e^{xy}$ term never matters: it vanishes on the boundary.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step',
      problems: [
        {
          q: R`Find the outward flux of $\mathbf{F}=\langle x^3,\;y^3,\;z^3\rangle$ through the unit sphere. Give an exact value or a decimal.`,
          type: 'num', answer: '12*pi/5',
          steps: [
            { title: 'Divergence', html: R`$3x^2+3y^2+3z^2=3\rho^2$.` },
            { title: 'Spherical', html: R`$$\iiint_B3\rho^2\,dV=\int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^13\rho^4\sin\varphi\,d\rho\,d\varphi\,d\theta$$` },
            { title: 'Separate', html: R`$3\cdot\tfrac15\cdot2\cdot2\pi=\tfrac{12\pi}{5}\approx7.540$.` },
          ],
          explain: R`Divergence theorem plus spherical coordinates: a classic pairing.`,
        },
        {
          q: R`Let $D$ be the ring $1\le x^2+y^2\le4$, with boundary oriented positively (outer circle counterclockwise, inner circle clockwise). Evaluate $\oint_{\partial D}-y^3\,dx+x^3\,dy$. Give an exact value or a decimal.`,
          type: 'num', answer: '45*pi/2',
          steps: [
            { title: 'Green with a hole', html: R`Green's theorem holds for regions with holes when every boundary piece keeps $D$ on its left.` },
            { title: 'Integrand', html: R`$Q_x-P_y=3x^2+3y^2=3r^2$.` },
            { title: 'Polar', html: R`$$\int_0^{2\pi}\!\!\int_1^23r^2\cdot r\,dr\,d\theta=2\pi\cdot\tfrac34(16-1)$$` },
            { title: 'Answer', html: R`$\tfrac{45\pi}{2}\approx70.69$.` },
          ],
          explain: R`For a ring, the inner boundary is traversed clockwise so the region stays on your left.`,
        },
        {
          q: R`$S$ is a sphere (a closed surface) and $\mathbf{F}$ is any smooth vector field. What is $\displaystyle\iint_S(\nabla\times\mathbf{F})\cdot d\mathbf{S}$?`,
          type: 'mc',
          choices: [R`It depends on $\mathbf{F}$`, R`$4\pi$`, R`$0$`, R`It is undefined because $S$ has no boundary`],
          answer: 2,
          steps: [
            { title: 'Divergence theorem view', html: R`$\iint_S(\nabla\times\mathbf{F})\cdot d\mathbf{S}=\iiint_E\nabla\cdot(\nabla\times\mathbf{F})\,dV$.` },
            { title: 'Identity', html: R`$\nabla\cdot(\nabla\times\mathbf{F})=0$ always.` },
            { title: 'Stokes view', html: R`Cut the sphere along the equator: the two hemispheres share the boundary circle but traverse it in opposite directions, so the circulations cancel.` },
            { title: 'Conclude', html: R`The flux is $0$.` },
          ],
          explain: R`A closed surface has empty boundary, so Stokes gives zero.`,
        },
        {
          q: R`Let $C$ be the curve where the plane $x+y+z=5$ meets the cylinder $x^2+y^2=4$, oriented counterclockwise seen from above. Evaluate $\oint_C z\,dx+x\,dy+y\,dz$. Give an exact value or a decimal.`,
          type: 'num', answer: '12*pi',
          steps: [
            { title: 'Choose Stokes', html: R`$\mathbf{F}=\langle z,x,y\rangle$ and $\nabla\times\mathbf{F}=\langle1,1,1\rangle$.` },
            { title: 'Surface', html: R`The part of the plane $z=5-x-y$ inside the cylinder. Upward normal: $d\mathbf{S}=\langle1,1,1\rangle\,dA$ over the disk of radius $2$.` },
            { title: 'Flux of the curl', html: R`$\langle1,1,1\rangle\cdot\langle1,1,1\rangle=3$, so the integral is $3\cdot\text{Area}=3\cdot4\pi$.` },
            { title: 'Answer', html: R`$12\pi\approx37.70$.` },
          ],
          explain: R`For $z=g(x,y)$ oriented up, $d\mathbf{S}=\langle-g_x,-g_y,1\rangle\,dA$.`,
        },
      ],
    },
  ],
});
