/* Practice layer, Calc III part A: vectors, curves, partials, gradient */

/* ------------------------------------------------------------------ */
import { CJ, R } from '../core.js';

CJ.addPractice('vectors', {
  examples: [
    {
      variation: 'Decomposition',
      title: 'Scalar component and orthogonal split',
      problem: R`Write $\mathbf{v}=\langle5,-1,3\rangle$ as a sum of a vector parallel to $\mathbf{u}=\langle1,2,2\rangle$ and a vector perpendicular to $\mathbf{u}$.`,
      steps: [
        R`Dot product and length: $\mathbf{u}\cdot\mathbf{v}=5-2+6=9$, $\;|\mathbf{u}|=\sqrt{1+4+4}=3$.`,
        R`Scalar component (signed length of the shadow): $$\operatorname{comp}_{\mathbf{u}}\mathbf{v}=\frac{\mathbf{u}\cdot\mathbf{v}}{|\mathbf{u}|}=\frac93=3$$`,
        R`Parallel part: $$\operatorname{proj}_{\mathbf{u}}\mathbf{v}=\frac{9}{9}\langle1,2,2\rangle=\langle1,2,2\rangle$$`,
        R`Perpendicular part: $\mathbf{v}-\operatorname{proj}_{\mathbf{u}}\mathbf{v}=\langle4,-3,1\rangle$.`,
        R`Check: $\langle4,-3,1\rangle\cdot\langle1,2,2\rangle=4-6+2=0$. Perpendicular, as promised.`,
      ],
      answer: R`$\mathbf{v}=\langle1,2,2\rangle+\langle4,-3,1\rangle$; scalar component $3$`,
    },
    {
      variation: 'Work',
      title: 'Work done by a slanted force',
      problem: R`A wagon is pulled $20$ m along level ground by a handle that makes a $30^\circ$ angle with the ground. The tension in the handle is $50$ N. How much work is done?`,
      steps: [
        R`Only the part of the force along the motion does work: $W=\mathbf{F}\cdot\mathbf{d}=|\mathbf{F}|\,|\mathbf{d}|\cos\theta$.`,
        R`$$W=50\cdot20\cdot\cos30^\circ=1000\cdot\frac{\sqrt3}{2}$$`,
        R`$$W=500\sqrt3\approx866\ \text{J}$$`,
        R`The vertical part of the pull, $50\sin30^\circ=25$ N, does no work at all: it is perpendicular to the displacement.`,
      ],
      answer: R`$500\sqrt3\approx866$ J`,
    },
    {
      variation: 'Angle (geometry)',
      title: 'Diagonal of a cube meets an edge',
      problem: R`Find the angle between the main diagonal of a cube and one of its edges.`,
      steps: [
        R`Place the unit cube at the origin. The diagonal is $\mathbf{d}=\langle1,1,1\rangle$; an edge is $\mathbf{e}=\langle1,0,0\rangle$.`,
        R`$\mathbf{d}\cdot\mathbf{e}=1$, $\;|\mathbf{d}|=\sqrt3$, $\;|\mathbf{e}|=1$.`,
        R`$$\cos\theta=\frac{1}{\sqrt3}\;\Rightarrow\;\theta=\arccos\frac{1}{\sqrt3}\approx54.7^\circ$$`,
        R`The cube's size never mattered: the angle is the same for every cube.`,
      ],
      answer: R`$\arccos(1/\sqrt3)\approx54.7^\circ$`,
    },
    {
      variation: 'Triple product',
      title: 'Volume of a parallelepiped',
      problem: R`Find the volume of the parallelepiped spanned by $\mathbf{u}=\langle1,2,0\rangle$, $\mathbf{v}=\langle0,1,3\rangle$, $\mathbf{w}=\langle2,0,1\rangle$.`,
      steps: [
        R`Volume $=|\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})|$, which equals the absolute value of a $3\times3$ determinant.`,
        R`$$\begin{vmatrix}1&2&0\\0&1&3\\2&0&1\end{vmatrix}=1(1\cdot1-3\cdot0)-2(0\cdot1-3\cdot2)+0$$`,
        R`$$=1-2(-6)=1+12=13$$`,
        R`Volume $=|13|=13$. (If the determinant were $0$, the three vectors would be <b>coplanar</b>.)`,
      ],
      answer: R`$13$`,
    },
    {
      variation: 'Line, 2 points',
      title: 'Line through two points',
      problem: R`Find parametric and symmetric equations of the line through $P(1,-2,3)$ and $Q(4,0,-1)$. Where does it cross the $xy$-plane?`,
      steps: [
        R`Direction: $\mathbf{v}=\vec{PQ}=\langle3,2,-4\rangle$.`,
        R`Parametric: $x=1+3t,\;y=-2+2t,\;z=3-4t$.`,
        R`Symmetric (solve each for $t$): $$\frac{x-1}{3}=\frac{y+2}{2}=\frac{z-3}{-4}$$`,
        R`The $xy$-plane is $z=0$: $3-4t=0\Rightarrow t=\tfrac34$, giving $\left(\tfrac{13}{4},-\tfrac12,0\right)$.`,
      ],
      answer: R`$\langle1+3t,-2+2t,3-4t\rangle$; crosses at $\left(\tfrac{13}{4},-\tfrac12,0\right)$`,
    },
    {
      variation: 'Point to plane',
      title: 'Distance from a point to a plane',
      problem: R`Find the distance from $(2,1,-1)$ to the plane $2x-y+2z=7$.`,
      steps: [
        R`Formula: for the plane $ax+by+cz=d$, $$D=\frac{|ax_0+by_0+cz_0-d|}{\sqrt{a^2+b^2+c^2}}$$ It is the scalar component of any point-to-plane vector along the normal.`,
        R`Numerator: $|2(2)-1+2(-1)-7|=|4-1-2-7|=6$.`,
        R`Denominator: $|\mathbf{n}|=\sqrt{4+1+4}=3$.`,
        R`$D=6/3=2$.`,
      ],
      answer: R`$2$`,
    },
    {
      variation: 'Two planes',
      title: 'Angle and line of intersection of two planes',
      problem: R`For the planes $x+y+z=1$ and $x-2y+3z=1$, find the angle between them and their line of intersection.`,
      steps: [
        R`The angle between planes is the angle between their normals $\mathbf{n}_1=\langle1,1,1\rangle$, $\mathbf{n}_2=\langle1,-2,3\rangle$.`,
        R`$$\cos\theta=\frac{1-2+3}{\sqrt3\,\sqrt{14}}=\frac{2}{\sqrt{42}}\;\Rightarrow\;\theta\approx72.0^\circ$$`,
        R`The line lies in both planes, so it is perpendicular to both normals: $$\mathbf{n}_1\times\mathbf{n}_2=\langle1\cdot3-1\cdot(-2),\;1\cdot1-1\cdot3,\;1\cdot(-2)-1\cdot1\rangle=\langle5,-2,-3\rangle$$`,
        R`A point on both: set $z=0$, so $x+y=1$ and $x-2y=1$, giving $(1,0,0)$.`,
        R`Line: $\mathbf{r}(t)=\langle1+5t,\;-2t,\;-3t\rangle$.`,
      ],
      answer: R`$\theta\approx72.0^\circ$; $\mathbf{r}(t)=\langle1+5t,-2t,-3t\rangle$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time', problems: [
        {
          q: R`Find the scalar component $\operatorname{comp}_{\mathbf{u}}\mathbf{v}$ of $\mathbf{v}=\langle4,1,3\rangle$ along $\mathbf{u}=\langle2,-1,2\rangle$. Give an exact value or a decimal.`,
          type: 'num', answer: '13/3',
          steps: [
            { title: 'Formula', html: R`$\operatorname{comp}_{\mathbf{u}}\mathbf{v}=\dfrac{\mathbf{u}\cdot\mathbf{v}}{|\mathbf{u}|}$: divide by the length of $\mathbf{u}$ once (not squared).` },
            { title: 'Dot product', html: R`$\mathbf{u}\cdot\mathbf{v}=8-1+6=13$.` },
            { title: 'Length', html: R`$|\mathbf{u}|=\sqrt{4+1+4}=3$.` },
            { title: 'Divide', html: R`$\operatorname{comp}_{\mathbf{u}}\mathbf{v}=\tfrac{13}{3}\approx4.33$.` },
          ],
          explain: R`The scalar component is a signed length; the projection is that length times the unit vector $\mathbf{u}/|\mathbf{u}|$.`,
        },
        {
          q: R`A force $\mathbf{F}=\langle2,3,5\rangle$ N moves an object in a straight line from $(1,0,2)$ to $(4,4,2)$ (meters). How much work (in J) is done?`,
          type: 'num', answer: '18',
          steps: [
            { title: 'Displacement', html: R`$\mathbf{d}=\langle4-1,\;4-0,\;2-2\rangle=\langle3,4,0\rangle$.` },
            { title: 'Work is a dot product', html: R`$W=\mathbf{F}\cdot\mathbf{d}$.` },
            { title: 'Compute', html: R`$W=2(3)+3(4)+5(0)=6+12=18$ J.` },
          ],
          explain: R`The $z$-part of the force does no work because the object never moves vertically.`,
        },
        {
          q: R`Find the value of $c$ that makes $\langle c,2,-1\rangle$ perpendicular to $\langle3,c,4\rangle$.`,
          type: 'num', answer: '4/5',
          steps: [
            { title: 'Perpendicular means dot = 0', html: R`$\langle c,2,-1\rangle\cdot\langle3,c,4\rangle=0$.` },
            { title: 'Expand', html: R`$3c+2c-4=0$.` },
            { title: 'Solve', html: R`$5c=4\Rightarrow c=\tfrac45=0.8$.` },
          ],
          explain: R`Orthogonality turns into a single linear equation through the dot product.`,
        },
        {
          q: R`Find the volume of the parallelepiped spanned by $\langle2,1,0\rangle$, $\langle0,3,1\rangle$, and $\langle1,0,4\rangle$.`,
          type: 'num', answer: '25',
          steps: [
            { title: 'Triple product', html: R`Volume $=|\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})|=|\det|$ with the vectors as rows.` },
            { title: 'Expand along row 1', html: R`$$\begin{vmatrix}2&1&0\\0&3&1\\1&0&4\end{vmatrix}=2(12-0)-1(0-1)+0(0-3)$$` },
            { title: 'Arithmetic', html: R`$24+1=25$.` },
            { title: 'Answer', html: R`Volume $=25$.` },
          ],
          explain: R`The triple product is the determinant; its absolute value is the volume of the slanted box.`,
        },
        {
          q: R`Which gives the line through $(2,-1,0)$ and $(5,1,4)$?`,
          type: 'mc',
          choices: [R`$\langle2+5t,\;-1+t,\;4t\rangle$`, R`$\langle2+3t,\;-1+2t,\;4t\rangle$`, R`$\langle3+2t,\;2-t,\;4\rangle$`, R`$\langle5+2t,\;1-t,\;4\rangle$`],
          answer: 1,
          steps: [
            { title: 'Direction from the two points', html: R`$\mathbf{v}=\langle5-2,\;1-(-1),\;4-0\rangle=\langle3,2,4\rangle$.` },
            { title: 'Start point', html: R`Use $(2,-1,0)$.` },
            { title: 'Assemble', html: R`$\mathbf{r}(t)=\langle2,-1,0\rangle+t\langle3,2,4\rangle=\langle2+3t,-1+2t,4t\rangle$. Check: $t=1$ gives $(5,1,4)$.` },
          ],
          explain: R`Direction = difference of points; a common trap is using a point as the direction vector.`,
        },
        {
          q: R`Find the distance from the point $(1,2,3)$ to the plane $x+2y+2z=4$. Give an exact value or a decimal.`,
          type: 'num', answer: '7/3',
          steps: [
            { title: 'Formula', html: R`$D=\dfrac{|ax_0+by_0+cz_0-d|}{\sqrt{a^2+b^2+c^2}}$.` },
            { title: 'Numerator', html: R`$|1+4+6-4|=7$.` },
            { title: 'Denominator', html: R`$\sqrt{1+4+4}=3$.` },
            { title: 'Answer', html: R`$D=\tfrac73\approx2.33$.` },
          ],
          explain: R`Distance to a plane is the component of a connecting vector along the unit normal.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step', problems: [
        {
          q: R`The plane through $(1,0,2)$, $(2,1,0)$, and $(0,3,1)$ crosses the $z$-axis at $(0,0,k)$. Find $k$. Give an exact value or a decimal.`,
          type: 'num', answer: '13/4',
          steps: [
            { title: 'Two vectors in the plane', html: R`$\vec{PQ}=\langle1,1,-2\rangle$, $\vec{PR}=\langle-1,3,-1\rangle$.` },
            { title: 'Normal by cross product', html: R`$$\vec{PQ}\times\vec{PR}=\langle1(-1)-(-2)(3),\;(-2)(-1)-1(-1),\;1(3)-1(-1)\rangle=\langle5,3,4\rangle$$` },
            { title: 'Plane equation', html: R`$5(x-1)+3(y-0)+4(z-2)=0\Rightarrow5x+3y+4z=13$. (Check $Q$: $10+3=13$. Check $R$: $9+4=13$.)` },
            { title: 'z-intercept', html: R`Set $x=y=0$: $4z=13\Rightarrow k=\tfrac{13}{4}=3.25$.` },
          ],
          explain: R`Three points, two edge vectors, one cross product: that's the whole recipe for a plane.`,
        },
        {
          q: R`Find the distance from the point $P(3,1,2)$ to the line through the origin in the direction $\langle1,2,2\rangle$. Give an exact value or a decimal.`,
          type: 'num', answer: 'sqrt(5)',
          steps: [
            { title: 'Picture', html: R`The distance is the height of the parallelogram spanned by $\vec{OP}$ and $\mathbf{v}$: area divided by base, $D=\dfrac{|\vec{OP}\times\mathbf{v}|}{|\mathbf{v}|}$.` },
            { title: 'Cross product', html: R`$$\langle3,1,2\rangle\times\langle1,2,2\rangle=\langle1\cdot2-2\cdot2,\;2\cdot1-3\cdot2,\;3\cdot2-1\cdot1\rangle=\langle-2,-4,5\rangle$$` },
            { title: 'Lengths', html: R`$|\langle-2,-4,5\rangle|=\sqrt{45}=3\sqrt5$; $\;|\mathbf{v}|=3$.` },
            { title: 'Divide', html: R`$D=\sqrt5\approx2.236$.` },
          ],
          explain: R`Cross-product magnitude is an area; dividing an area by a base gives a height, here a distance.`,
        },
        {
          q: R`A mechanic pushes on a $0.25$ m wrench with a $40$ N force directed at $60^\circ$ to the wrench handle. Find the magnitude of the torque $\boldsymbol{\tau}=\mathbf{r}\times\mathbf{F}$ in N·m. Give an exact value or a decimal.`,
          type: 'num', answer: '5*sqrt(3)',
          steps: [
            { title: 'Torque is a cross product', html: R`$|\boldsymbol{\tau}|=|\mathbf{r}|\,|\mathbf{F}|\sin\theta$, where $\theta$ is the angle between handle and force.` },
            { title: 'Substitute', html: R`$|\boldsymbol{\tau}|=0.25\cdot40\cdot\sin60^\circ=10\cdot\dfrac{\sqrt3}{2}$.` },
            { title: 'Answer', html: R`$5\sqrt3\approx8.66$ N·m.` },
          ],
          explain: R`Only the part of the force perpendicular to the handle turns the bolt, hence $\sin\theta$ instead of $\cos\theta$.`,
        },
        {
          q: R`A box measures $3\times4\times12$. Find the angle, in <b>degrees</b>, between the box's main diagonal and its $3\times4$ base.`,
          type: 'num', answer: 'acos(5/13)*180/pi',
          steps: [
            { title: 'Vectors', html: R`Diagonal $\mathbf{d}=\langle3,4,12\rangle$. Its shadow on the base is $\mathbf{b}=\langle3,4,0\rangle$; the angle with the base is the angle between these.` },
            { title: 'Dot product and lengths', html: R`$\mathbf{d}\cdot\mathbf{b}=9+16=25$, $|\mathbf{d}|=\sqrt{169}=13$, $|\mathbf{b}|=5$.` },
            { title: 'Cosine', html: R`$\cos\theta=\dfrac{25}{65}=\dfrac{5}{13}$.` },
            { title: 'Angle', html: R`$\theta=\arccos\tfrac{5}{13}\approx67.4^\circ$.` },
          ],
          explain: R`The angle between a line and a plane is measured to the line's projection onto the plane.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
CJ.addPractice('curves', {
  examples: [
    {
      variation: 'Tangent line',
      title: 'Tangent line to a space curve',
      problem: R`Find the tangent line to $\mathbf{r}(t)=\langle t^2,\;t^3,\;2t\rangle$ at $t=1$.`,
      steps: [
        R`Point on the curve: $\mathbf{r}(1)=\langle1,1,2\rangle$.`,
        R`Velocity: $\mathbf{r}'(t)=\langle2t,\;3t^2,\;2\rangle$, so $\mathbf{r}'(1)=\langle2,3,2\rangle$ is the tangent direction.`,
        R`Line = point + $s\cdot$direction: $$\mathbf{L}(s)=\langle1+2s,\;1+3s,\;2+2s\rangle$$`,
      ],
      answer: R`$\langle1+2s,\;1+3s,\;2+2s\rangle$`,
    },
    {
      variation: 'Unit tangent',
      title: 'Unit tangent of a conical spiral',
      problem: R`Find $\mathbf{T}(t)$ for $\mathbf{r}(t)=\langle e^t\cos t,\;e^t\sin t,\;e^t\rangle$, and evaluate it at $t=0$.`,
      steps: [
        R`Product rule in each component: $\mathbf{r}'(t)=e^t\langle\cos t-\sin t,\;\sin t+\cos t,\;1\rangle$.`,
        R`Length: $(\cos t-\sin t)^2+(\sin t+\cos t)^2=2$ (the cross terms cancel), so $|\mathbf{r}'(t)|=e^t\sqrt{2+1}=\sqrt3\,e^t$.`,
        R`$$\mathbf{T}(t)=\frac{\mathbf{r}'}{|\mathbf{r}'|}=\frac{1}{\sqrt3}\langle\cos t-\sin t,\;\sin t+\cos t,\;1\rangle$$`,
        R`At $t=0$: $\mathbf{T}(0)=\tfrac{1}{\sqrt3}\langle1,1,1\rangle$. The $e^t$ (speed) cancels: $\mathbf{T}$ only knows direction.`,
      ],
      answer: R`$\mathbf{T}(t)=\tfrac{1}{\sqrt3}\langle\cos t-\sin t,\sin t+\cos t,1\rangle$`,
    },
    {
      variation: 'Arc length (poly)',
      title: 'Arc length with a hidden perfect square',
      problem: R`Find the length of $\mathbf{r}(t)=\left\langle2t,\;t^2,\;\tfrac13t^3\right\rangle$ for $0\le t\le3$.`,
      steps: [
        R`$\mathbf{r}'(t)=\langle2,\;2t,\;t^2\rangle$.`,
        R`$|\mathbf{r}'|^2=4+4t^2+t^4=(t^2+2)^2$. A perfect square, by design.`,
        R`$$L=\int_0^3(t^2+2)\,dt=\left[\tfrac{t^3}{3}+2t\right]_0^3=9+6$$`,
      ],
      answer: R`$15$`,
    },
    {
      variation: 'Curvature (space)',
      title: 'Curvature of a helix',
      problem: R`Find the curvature of the helix $\mathbf{r}(t)=\langle\cos t,\sin t,t\rangle$.`,
      steps: [
        R`$\mathbf{r}'=\langle-\sin t,\cos t,1\rangle$, $\;\mathbf{r}''=\langle-\cos t,-\sin t,0\rangle$.`,
        R`$$\mathbf{r}'\times\mathbf{r}''=\langle\cos t\cdot0-1\cdot(-\sin t),\;1\cdot(-\cos t)-(-\sin t)\cdot0,\;\sin^2t+\cos^2t\rangle=\langle\sin t,-\cos t,1\rangle$$`,
        R`$|\mathbf{r}'\times\mathbf{r}''|=\sqrt2$ and $|\mathbf{r}'|^3=(\sqrt2)^3=2\sqrt2$.`,
        R`$$\kappa=\frac{\sqrt2}{2\sqrt2}=\frac12$$ Constant: every bit of the helix bends equally, like a circle of radius $2$.`,
      ],
      answer: R`$\kappa=\tfrac12$`,
    },
    {
      variation: 'Curvature y = f(x)',
      title: 'How sharply does a parabola bend?',
      problem: R`Find the curvature of $y=x^2$ at $x=0$ and at $x=1$.`,
      steps: [
        R`$f'(x)=2x$, $f''(x)=2$, and $\kappa(x)=\dfrac{|f''|}{(1+f'^2)^{3/2}}=\dfrac{2}{(1+4x^2)^{3/2}}$.`,
        R`At the vertex: $\kappa(0)=2$. The best-fitting circle there has radius $1/\kappa=\tfrac12$.`,
        R`At $x=1$: $\kappa(1)=\dfrac{2}{5^{3/2}}\approx0.179$.`,
        R`Notice $f''=2$ everywhere, yet the curvature drops: the second derivative alone overstates bending where the graph is steep.`,
      ],
      answer: R`$\kappa(0)=2$, $\kappa(1)=2/5^{3/2}\approx0.179$`,
    },
    {
      variation: 'Projectile',
      title: 'Projectile motion from acceleration',
      problem: R`A ball is launched from the ground at $20$ m/s, $30^\circ$ above horizontal ($g=9.8$ m/s²). Find its range and maximum height.`,
      steps: [
        R`Start from $\mathbf{a}=\langle0,-9.8\rangle$ and $\mathbf{v}(0)=\langle20\cos30^\circ,20\sin30^\circ\rangle=\langle10\sqrt3,\,10\rangle$.`,
        R`Integrate twice (with $\mathbf{r}(0)=\mathbf{0}$): $$\mathbf{r}(t)=\langle10\sqrt3\,t,\;10t-4.9t^2\rangle$$`,
        R`Lands when $y=0$: $t=\tfrac{10}{4.9}\approx2.04$ s, so range $=10\sqrt3\cdot2.04\approx35.3$ m.`,
        R`Peak when $y'=10-9.8t=0$: $t\approx1.02$ s, height $=\tfrac{10^2}{2\cdot9.8}\approx5.10$ m.`,
      ],
      answer: R`Range $\approx35.3$ m, max height $\approx5.10$ m`,
    },
    {
      variation: 'From a(t) to r(t)',
      title: 'Recover position from acceleration',
      problem: R`Given $\mathbf{a}(t)=\langle6t,\;2,\;e^t\rangle$, $\mathbf{v}(0)=\langle1,0,0\rangle$, $\mathbf{r}(0)=\langle0,0,1\rangle$, find $\mathbf{r}(t)$.`,
      steps: [
        R`Integrate componentwise: $\mathbf{v}(t)=\langle3t^2,\;2t,\;e^t\rangle+\mathbf{C}$.`,
        R`$\mathbf{v}(0)=\langle0,0,1\rangle+\mathbf{C}=\langle1,0,0\rangle\Rightarrow\mathbf{C}=\langle1,0,-1\rangle$, so $\mathbf{v}=\langle3t^2+1,\;2t,\;e^t-1\rangle$.`,
        R`Integrate again: $\mathbf{r}(t)=\langle t^3+t,\;t^2,\;e^t-t\rangle+\mathbf{D}$.`,
        R`$\mathbf{r}(0)=\langle0,0,1\rangle+\mathbf{D}=\langle0,0,1\rangle\Rightarrow\mathbf{D}=\mathbf{0}$.`,
      ],
      answer: R`$\mathbf{r}(t)=\langle t^3+t,\;t^2,\;e^t-t\rangle$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time', problems: [
        {
          q: R`Find the speed of $\mathbf{r}(t)=\langle e^t,\;e^{-t},\;\sqrt2\,t\rangle$. Enter your answer in terms of $t$, e.g. <code>2t + e^t</code>.`,
          type: 'expr', answer: 'e^t+e^(-t)', vars: ['t'], domain: [-2, 2],
          steps: [
            { title: 'Velocity', html: R`$\mathbf{r}'(t)=\langle e^t,\;-e^{-t},\;\sqrt2\rangle$.` },
            { title: 'Square and add', html: R`$e^{2t}+e^{-2t}+2$.` },
            { title: 'Perfect square', html: R`$(e^t+e^{-t})^2=e^{2t}+2+e^{-2t}$. Exactly our sum.` },
            { title: 'Root', html: R`Speed $=e^t+e^{-t}$ (always positive).` },
          ],
          explain: R`When a speed integrand looks ugly, check whether the sum of squares is secretly a perfect square.`,
        },
        {
          q: R`For $\mathbf{r}(t)=\langle t^3,\;2t^2,\;5t\rangle$, find the magnitude of the acceleration at $t=1$. Give an exact value or a decimal.`,
          type: 'num', answer: 'sqrt(52)',
          steps: [
            { title: 'Velocity', html: R`$\mathbf{r}'(t)=\langle3t^2,\;4t,\;5\rangle$.` },
            { title: 'Acceleration', html: R`$\mathbf{r}''(t)=\langle6t,\;4,\;0\rangle$, so $\mathbf{a}(1)=\langle6,4,0\rangle$.` },
            { title: 'Magnitude', html: R`$|\mathbf{a}(1)|=\sqrt{36+16}=\sqrt{52}=2\sqrt{13}\approx7.21$.` },
          ],
          explain: R`Differentiate twice componentwise, then take the length.`,
        },
        {
          q: R`Which line is tangent to $\mathbf{r}(t)=\langle\cos t,\;\sin t,\;2t\rangle$ at $t=\pi/2$?`,
          type: 'mc',
          choices: [R`$\langle s,\;1,\;\pi+2s\rangle$`, R`$\langle -s,\;1+s,\;\pi+2s\rangle$`, R`$\langle -s,\;1,\;\pi+2s\rangle$`, R`$\langle 0,\;1-s,\;\pi+2s\rangle$`],
          answer: 2,
          steps: [
            { title: 'Point', html: R`$\mathbf{r}(\pi/2)=\langle0,1,\pi\rangle$.` },
            { title: 'Direction', html: R`$\mathbf{r}'(t)=\langle-\sin t,\cos t,2\rangle$, so $\mathbf{r}'(\pi/2)=\langle-1,0,2\rangle$.` },
            { title: 'Line', html: R`$\langle0,1,\pi\rangle+s\langle-1,0,2\rangle=\langle-s,\;1,\;\pi+2s\rangle$.` },
          ],
          explain: R`Tangent line = point on the curve plus a multiple of the velocity there.`,
        },
        {
          q: R`Find the arc length of the plane curve $\mathbf{r}(t)=\langle t^2,\;t^3\rangle$ for $0\le t\le1$. Give an exact value or a decimal.`,
          type: 'num', answer: '(13*sqrt(13)-8)/27',
          steps: [
            { title: 'Speed', html: R`$\mathbf{r}'=\langle2t,3t^2\rangle$, $|\mathbf{r}'|=\sqrt{4t^2+9t^4}=t\sqrt{4+9t^2}$ (for $t\ge0$).` },
            { title: 'Set up', html: R`$$L=\int_0^1t\sqrt{4+9t^2}\,dt$$` },
            { title: 'Substitute', html: R`$u=4+9t^2$, $du=18t\,dt$: $$L=\frac1{18}\int_4^{13}\sqrt u\,du=\frac1{27}\left[u^{3/2}\right]_4^{13}$$` },
            { title: 'Evaluate', html: R`$L=\dfrac{13\sqrt{13}-8}{27}\approx1.440$.` },
          ],
          explain: R`Not every arc length is a perfect square; sometimes a $u$-substitution does the job.`,
        },
        {
          q: R`Find the curvature of $y=x^3$ at $x=1$. Give an exact value or a decimal.`,
          type: 'num', answer: '6/10^1.5',
          steps: [
            { title: 'Formula for graphs', html: R`$\kappa=\dfrac{|f''(x)|}{(1+f'(x)^2)^{3/2}}$.` },
            { title: 'Derivatives at x = 1', html: R`$f'=3x^2=3$, $\;f''=6x=6$.` },
            { title: 'Substitute', html: R`$\kappa=\dfrac{6}{(1+9)^{3/2}}=\dfrac{6}{10\sqrt{10}}\approx0.190$.` },
          ],
          explain: R`For $y=f(x)$, curvature mixes concavity ($f''$) with steepness ($f'$).`,
        },
        {
          q: R`A stone is thrown horizontally at $15$ m/s from the top of a $20$ m cliff ($g=9.8$ m/s²). How far from the base of the cliff does it land (in m)?`,
          type: 'num', answer: '15*sqrt(40/9.8)',
          steps: [
            { title: 'Position', html: R`With the base below the launch point: $\mathbf{r}(t)=\langle15t,\;20-4.9t^2\rangle$.` },
            { title: 'Time to land', html: R`$20-4.9t^2=0\Rightarrow t=\sqrt{20/4.9}\approx2.02$ s.` },
            { title: 'Horizontal distance', html: R`$x=15t\approx30.3$ m.` },
          ],
          explain: R`Horizontal and vertical motions are independent: gravity only acts on the $y$-component.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step', problems: [
        {
          q: R`Find the curvature of the twisted cubic $\mathbf{r}(t)=\langle t,\;t^2,\;t^3\rangle$ at $t=1$. Give an exact value or a decimal.`,
          type: 'num', answer: 'sqrt(76)/14^1.5',
          steps: [
            { title: 'Derivatives', html: R`$\mathbf{r}'(1)=\langle1,2,3\rangle$, $\;\mathbf{r}''(1)=\langle0,2,6\rangle$.` },
            { title: 'Cross product', html: R`$$\langle1,2,3\rangle\times\langle0,2,6\rangle=\langle12-6,\;0-6,\;2-0\rangle=\langle6,-6,2\rangle$$` },
            { title: 'Magnitudes', html: R`$|\mathbf{r}'\times\mathbf{r}''|=\sqrt{76}$; $\;|\mathbf{r}'|^3=14^{3/2}=14\sqrt{14}$.` },
            { title: 'Curvature', html: R`$\kappa=\dfrac{\sqrt{76}}{14\sqrt{14}}\approx0.166$.` },
          ],
          explain: R`The cross-product formula avoids differentiating $\mathbf{T}$, which is usually messy.`,
        },
        {
          q: R`A ball launched from ground level at $30$ m/s must land $45$ m away ($g=9.8$ m/s²). Find the <b>smaller</b> launch angle that works, in degrees.`,
          type: 'num', answer: 'asin(0.49)/2*180/pi',
          steps: [
            { title: 'Range formula', html: R`From $\mathbf{r}(t)=\langle v_0\cos\theta\,t,\;v_0\sin\theta\,t-4.9t^2\rangle$: flight time $\tfrac{2v_0\sin\theta}{g}$, range $R=\dfrac{v_0^2\sin2\theta}{g}$.` },
            { title: 'Solve for sin 2θ', html: R`$\sin2\theta=\dfrac{45\cdot9.8}{900}=0.49$.` },
            { title: 'Two solutions', html: R`$2\theta\approx29.3^\circ$ or $180^\circ-29.3^\circ$. So $\theta\approx14.7^\circ$ or $75.3^\circ$.` },
            { title: 'Answer', html: R`The smaller angle is about $14.7^\circ$.` },
          ],
          explain: R`Complementary angles give the same range: one low and fast, one high and slow.`,
        },
        {
          q: R`A particle moves along $\mathbf{r}(t)=\langle t^2-4t,\;3t,\;t^2\rangle$. What is its minimum speed? Give an exact value or a decimal.`,
          type: 'num', answer: 'sqrt(17)',
          steps: [
            { title: 'Velocity', html: R`$\mathbf{v}=\langle2t-4,\;3,\;2t\rangle$.` },
            { title: 'Speed squared', html: R`$|\mathbf{v}|^2=(2t-4)^2+9+4t^2=8t^2-16t+25$.` },
            { title: 'Minimize', html: R`Minimize the square instead (same minimizer): derivative $16t-16=0\Rightarrow t=1$.` },
            { title: 'Evaluate', html: R`$|\mathbf{v}|^2=8-16+25=17$, so minimum speed $\sqrt{17}\approx4.12$.` },
          ],
          explain: R`Calc I optimization still works on vector quantities: build a scalar function of $t$, then minimize.`,
        },
        {
          q: R`On paper, sketch the plane curve $\mathbf{r}(t)=\langle t,\;t^2\rangle$. At $t=1$, draw the velocity vector and the acceleration vector starting at the point, and the osculating circle (the best-fitting circle) there.`,
          type: 'self',
          reveal: R`The curve is the parabola $y=x^2$. At $(1,1)$: velocity $\langle1,2\rangle$ (tangent, pointing up-right), acceleration $\langle0,2\rangle$ (straight up, into the bowl). Curvature $\kappa=2/5^{3/2}\approx0.179$, so the osculating circle has radius $5^{3/2}/2\approx5.59$, sitting on the concave (upper-left) side.`,
          plot: { fns: ['x^2', '2x-1'], view: [-3, 4, -1, 8], points: [[1, 1, 't = 1']] },
          steps: [
            { title: 'Identify the curve', html: R`$x=t$, $y=t^2$, so $y=x^2$: a parabola, traced left to right.` },
            { title: 'Velocity', html: R`$\mathbf{r}'(1)=\langle1,2\rangle$: draw it tangent to the parabola at $(1,1)$ (the tangent line is $y=2x-1$).` },
            { title: 'Acceleration', html: R`$\mathbf{r}''=\langle0,2\rangle$: straight up, pointing into the curve's bend.` },
            { title: 'Osculating circle', html: R`$\kappa(1)=\dfrac{2}{5^{3/2}}$, radius $\approx5.59$. Its center lies along the inward normal, on the concave side.` },
          ],
          explain: R`Acceleration always points toward the concave side of the path: it is what bends the motion.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
CJ.addPractice('partials', {
  examples: [
    {
      variation: 'Quotient rule',
      title: 'Partials of a quotient',
      problem: R`Find $f_x$ and $f_y$ for $f(x,y)=\dfrac{x}{x^2+y^2}$.`,
      steps: [
        R`For $f_x$, numerator and denominator both depend on $x$, so use the quotient rule: $$f_x=\frac{(1)(x^2+y^2)-x(2x)}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2}$$`,
        R`For $f_y$, the numerator $x$ is a constant, so write $f=x(x^2+y^2)^{-1}$ and use the chain rule: $$f_y=-x(x^2+y^2)^{-2}\cdot2y=\frac{-2xy}{(x^2+y^2)^2}$$`,
        R`Lesson: when the variable appears only in the denominator, a quotient rule is overkill.`,
      ],
      answer: R`$f_x=\dfrac{y^2-x^2}{(x^2+y^2)^2},\;f_y=\dfrac{-2xy}{(x^2+y^2)^2}$`,
    },
    {
      variation: 'Product + chain',
      title: 'A product with a logarithm inside',
      problem: R`Find $f_x$ and $f_y$ for $f(x,y)=y\ln(x^2+y^2)$.`,
      steps: [
        R`$f_x$: $y$ is a constant multiplier; chain rule on the log: $$f_x=y\cdot\frac{2x}{x^2+y^2}=\frac{2xy}{x^2+y^2}$$`,
        R`$f_y$: now $y$ appears in <b>both</b> factors, so use the product rule: $$f_y=1\cdot\ln(x^2+y^2)+y\cdot\frac{2y}{x^2+y^2}$$`,
        R`$$f_y=\ln(x^2+y^2)+\frac{2y^2}{x^2+y^2}$$`,
      ],
      answer: R`$f_x=\dfrac{2xy}{x^2+y^2},\;f_y=\ln(x^2+y^2)+\dfrac{2y^2}{x^2+y^2}$`,
    },
    {
      variation: 'Second partials',
      title: 'All four second partials',
      problem: R`Find all second partial derivatives of $f(x,y)=x^4-3x^2y^3+y$ and confirm Clairaut's theorem.`,
      steps: [
        R`First partials: $f_x=4x^3-6xy^3$, $\;f_y=-9x^2y^2+1$.`,
        R`Pure second partials: $f_{xx}=12x^2-6y^3$, $\;f_{yy}=-18x^2y$.`,
        R`Mixed: $f_{xy}=\dfrac{\partial}{\partial y}(4x^3-6xy^3)=-18xy^2$ and $f_{yx}=\dfrac{\partial}{\partial x}(-9x^2y^2+1)=-18xy^2$.`,
        R`$f_{xy}=f_{yx}$, exactly as Clairaut promises for a polynomial (whose partials are all continuous).`,
      ],
      answer: R`$f_{xx}=12x^2-6y^3,\;f_{yy}=-18x^2y,\;f_{xy}=f_{yx}=-18xy^2$`,
    },
    {
      variation: 'Tangent plane eq.',
      title: 'Tangent plane to a hemisphere',
      problem: R`Find the tangent plane to $z=\sqrt{9-x^2-y^2}$ at the point where $(x,y)=(1,2)$.`,
      steps: [
        R`Height: $z=\sqrt{9-1-4}=2$, so the point is $(1,2,2)$.`,
        R`Partials (chain rule): $f_x=\dfrac{-x}{\sqrt{9-x^2-y^2}}=-\tfrac12$, $\;f_y=\dfrac{-y}{\sqrt{9-x^2-y^2}}=-1$.`,
        R`$$z=2-\tfrac12(x-1)-1(y-2)$$`,
        R`Clear fractions: $x+2y+2z=9$. Its normal $\langle1,2,2\rangle$ points straight out from the center of the sphere, as geometry says it should.`,
      ],
      answer: R`$x+2y+2z=9$`,
    },
    {
      variation: 'Differentials',
      title: 'Error propagation with differentials',
      problem: R`A cylinder is measured as $r=5$ cm, $h=10$ cm, each with possible error $\pm0.1$ cm. Estimate the maximum error in the computed volume $V=\pi r^2h$.`,
      steps: [
        R`Total differential: $dV=V_r\,dr+V_h\,dh=2\pi rh\,dr+\pi r^2\,dh$.`,
        R`At the measurements: $V_r=2\pi(5)(10)=100\pi$, $\;V_h=\pi(25)=25\pi$.`,
        R`Worst case, both errors push the same way: $dV=100\pi(0.1)+25\pi(0.1)=12.5\pi$.`,
        R`$dV\approx39.3\ \text{cm}^3$, out of $V=250\pi\approx785\ \text{cm}^3$ (about $5\%$). The radius error matters $4\times$ more.`,
      ],
      answer: R`$12.5\pi\approx39.3\ \text{cm}^3$`,
    },
    {
      variation: 'Chain (2 params)',
      title: 'Chain rule with two parameters',
      problem: R`Let $z=e^x\sin y$ with $x=st^2$, $y=s^2t$. Find $\dfrac{\partial z}{\partial s}$.`,
      steps: [
        R`Tree diagram: $z$ branches to $x$ and $y$; each of those branches to $s$ and $t$. Follow every path from $z$ down to $s$.`,
        R`$$\frac{\partial z}{\partial s}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial s}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial s}$$`,
        R`$z_x=e^x\sin y$, $x_s=t^2$; $\;z_y=e^x\cos y$, $y_s=2st$.`,
        R`$$\frac{\partial z}{\partial s}=t^2e^{st^2}\sin(s^2t)+2st\,e^{st^2}\cos(s^2t)$$`,
      ],
      answer: R`$e^{st^2}\left(t^2\sin(s^2t)+2st\cos(s^2t)\right)$`,
    },
    {
      variation: 'Implicit',
      title: 'Implicit partial derivatives',
      problem: R`The equation $x^3+y^3+z^3+6xyz=1$ defines $z$ as a function of $x$ and $y$. Find $\dfrac{\partial z}{\partial x}$.`,
      steps: [
        R`Write $F(x,y,z)=x^3+y^3+z^3+6xyz$. The shortcut (from the chain rule) is $$\frac{\partial z}{\partial x}=-\frac{F_x}{F_z}$$`,
        R`$F_x=3x^2+6yz$, $\;F_z=3z^2+6xy$.`,
        R`$$\frac{\partial z}{\partial x}=-\frac{3x^2+6yz}{3z^2+6xy}=-\frac{x^2+2yz}{z^2+2xy}$$`,
        R`The same idea in 2D gives the Calc I implicit derivative instantly: $\dfrac{dy}{dx}=-\dfrac{F_x}{F_y}$.`,
      ],
      answer: R`$-\dfrac{x^2+2yz}{z^2+2xy}$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time', problems: [
        {
          q: R`For $f(x,y)=\dfrac{x+y}{x-y}$, compute $f_x(3,1)$.`,
          type: 'num', answer: '-0.5',
          steps: [
            { title: 'Quotient rule in x', html: R`$$f_x=\frac{(1)(x-y)-(x+y)(1)}{(x-y)^2}$$` },
            { title: 'Simplify', html: R`$f_x=\dfrac{-2y}{(x-y)^2}$.` },
            { title: 'Evaluate', html: R`$f_x(3,1)=\dfrac{-2}{4}=-\tfrac12$.` },
          ],
          explain: R`$y$ is a constant, but it still lives inside both numerator and denominator.`,
        },
        {
          q: R`For $f(x,y,z)=xy^2z^3+e^{xz}$, compute $f_z(1,1,1)$. Give an exact value or a decimal.`,
          type: 'num', answer: '3+e',
          steps: [
            { title: 'Freeze x and y', html: R`Only $z$ varies.` },
            { title: 'Differentiate', html: R`$f_z=3xy^2z^2+x\,e^{xz}$ (chain rule gives the factor $x$).` },
            { title: 'Evaluate', html: R`$f_z(1,1,1)=3+e\approx5.718$.` },
          ],
          explain: R`Three variables, same rule: freeze all but one.`,
        },
        {
          q: R`For $f(x,y)=e^{2x}\cos(3y)$, compute $f_{xy}(0,\pi/6)$.`,
          type: 'num', answer: '-6',
          steps: [
            { title: 'First in x', html: R`$f_x=2e^{2x}\cos(3y)$.` },
            { title: 'Then in y', html: R`$f_{xy}=2e^{2x}\cdot(-3\sin3y)=-6e^{2x}\sin(3y)$.` },
            { title: 'Evaluate', html: R`At $(0,\pi/6)$: $-6\cdot1\cdot\sin(\pi/2)=-6$.` },
            { title: 'Clairaut check', html: R`$f_y=-3e^{2x}\sin3y$, $f_{yx}=-6e^{2x}\sin3y$. Same.` },
          ],
          explain: R`Order of mixed partials doesn't matter here; pick whichever order is easier.`,
        },
        {
          q: R`Which is the tangent plane to $z=\ln(x+2y)$ at the point $(1,0,0)$?`,
          type: 'mc',
          choices: [R`$z=x+2y$`, R`$z=(x-1)+y$`, R`$z=(x-1)+2y$`, R`$z=2(x-1)+y$`],
          answer: 2,
          steps: [
            { title: 'Partials', html: R`$f_x=\dfrac{1}{x+2y}$, $\;f_y=\dfrac{2}{x+2y}$.` },
            { title: 'At (1,0)', html: R`$f(1,0)=\ln1=0$, $f_x=1$, $f_y=2$.` },
            { title: 'Plane', html: R`$z=0+1(x-1)+2(y-0)=(x-1)+2y$.` },
          ],
          explain: R`Tangent plane = height + $f_x\cdot\Delta x$ + $f_y\cdot\Delta y$.`,
        },
        {
          q: R`A cone has $r=3$ and $h=4$. If $r$ increases by $0.05$ and $h$ decreases by $0.1$, use differentials to estimate the change in $V=\tfrac13\pi r^2h$. Give an exact value or a decimal.`,
          type: 'num', answer: '0.1*pi',
          steps: [
            { title: 'Differential', html: R`$dV=\tfrac23\pi rh\,dr+\tfrac13\pi r^2\,dh$.` },
            { title: 'Coefficients', html: R`$\tfrac23\pi(3)(4)=8\pi$ and $\tfrac13\pi(9)=3\pi$.` },
            { title: 'Plug in changes', html: R`$dV=8\pi(0.05)+3\pi(-0.1)=0.4\pi-0.3\pi=0.1\pi$.` },
            { title: 'Answer', html: R`$dV\approx0.314$.` },
          ],
          explain: R`Each partial derivative measures how sensitive the output is to that input.`,
        },
        {
          q: R`The surface $xz+yz^3=2$ passes through $(1,1,1)$. Find $\dfrac{\partial z}{\partial y}$ there.`,
          type: 'num', answer: '-1/4',
          steps: [
            { title: 'Implicit formula', html: R`With $F=xz+yz^3$: $\dfrac{\partial z}{\partial y}=-\dfrac{F_y}{F_z}$.` },
            { title: 'Partials of F', html: R`$F_y=z^3$, $\;F_z=x+3yz^2$.` },
            { title: 'Evaluate', html: R`At $(1,1,1)$: $F_y=1$, $F_z=4$, so $\dfrac{\partial z}{\partial y}=-\tfrac14$.` },
          ],
          explain: R`Implicit partials: $-F_{\text{variable}}/F_z$, no solving for $z$ required.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step', problems: [
        {
          q: R`Let $w=x^2y+y^2$ where $x=s+t$ and $y=st$. Find $\dfrac{\partial w}{\partial s}$ when $s=1$, $t=2$.`,
          type: 'num', answer: '38',
          steps: [
            { title: 'Tree diagram', html: R`$$\frac{\partial w}{\partial s}=w_x\,x_s+w_y\,y_s$$` },
            { title: 'Partials', html: R`$w_x=2xy$, $w_y=x^2+2y$, $x_s=1$, $y_s=t$.` },
            { title: 'Values', html: R`At $s=1,t=2$: $x=3$, $y=2$. So $w_x=12$, $w_y=9+4=13$, $y_s=2$.` },
            { title: 'Combine', html: R`$\dfrac{\partial w}{\partial s}=12(1)+13(2)=38$.` },
          ],
          explain: R`Evaluate the intermediate variables first, then plug into the chain-rule sum.`,
        },
        {
          q: R`Find the positive constant $k$ for which $u(x,y)=e^{kx}\sin(3y)$ satisfies Laplace's equation $u_{xx}+u_{yy}=0$.`,
          type: 'num', answer: '3',
          steps: [
            { title: 'Second partial in x', html: R`$u_{xx}=k^2e^{kx}\sin3y$.` },
            { title: 'Second partial in y', html: R`$u_{yy}=-9e^{kx}\sin3y$.` },
            { title: 'Add and set to zero', html: R`$(k^2-9)e^{kx}\sin3y=0$ for all $x,y$, so $k^2=9$.` },
            { title: 'Answer', html: R`$k=3$.` },
          ],
          explain: R`Laplace's equation describes steady temperatures and electric potentials; second partials are its language.`,
        },
        {
          q: R`A cylinder's radius grows at $0.2$ cm/s while its height shrinks at $0.5$ cm/s. How fast is the volume changing (cm³/s) when $r=4$ and $h=10$? Give an exact value or a decimal.`,
          type: 'num', answer: '8*pi',
          steps: [
            { title: 'Chain rule in time', html: R`$\dfrac{dV}{dt}=V_r\dfrac{dr}{dt}+V_h\dfrac{dh}{dt}$ with $V=\pi r^2h$.` },
            { title: 'Partials', html: R`$V_r=2\pi rh=80\pi$, $\;V_h=\pi r^2=16\pi$.` },
            { title: 'Rates', html: R`$\dfrac{dV}{dt}=80\pi(0.2)+16\pi(-0.5)=16\pi-8\pi$.` },
            { title: 'Answer', html: R`$8\pi\approx25.1$ cm³/s, increasing.` },
          ],
          explain: R`Related rates from Calc I are just the multivariable chain rule with $t$ at the bottom of the tree.`,
        },
        {
          q: R`Use a linear approximation of $f(x,y)=\sqrt{x^2+y^2}$ at $(3,4)$ to estimate $\sqrt{3.02^2+3.97^2}$.`,
          type: 'num', answer: '4.988',
          steps: [
            { title: 'Base value', html: R`$f(3,4)=5$.` },
            { title: 'Partials', html: R`$f_x=\dfrac{x}{\sqrt{x^2+y^2}}=\tfrac35$, $\;f_y=\dfrac{y}{\sqrt{x^2+y^2}}=\tfrac45$.` },
            { title: 'Linearize', html: R`$L=5+0.6(0.02)+0.8(-0.03)=5+0.012-0.024$.` },
            { title: 'Answer', html: R`$\approx4.988$ (true value $4.98812\ldots$).` },
          ],
          explain: R`Pick a nearby base point where everything is easy to compute exactly.`,
        },
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
CJ.addPractice('gradient', {
  examples: [
    {
      variation: 'Direction by angle',
      title: 'Directional derivative from an angle',
      problem: R`Find $D_{\mathbf{u}}f(2,0)$ for $f(x,y)=xe^y$, where $\mathbf{u}$ makes angle $\theta=\pi/3$ with the positive $x$-axis.`,
      steps: [
        R`An angle gives a unit vector directly: $\mathbf{u}=\langle\cos\tfrac\pi3,\sin\tfrac\pi3\rangle=\left\langle\tfrac12,\tfrac{\sqrt3}{2}\right\rangle$.`,
        R`$\nabla f=\langle e^y,\;xe^y\rangle$, so $\nabla f(2,0)=\langle1,2\rangle$.`,
        R`$$D_{\mathbf{u}}f=1\cdot\tfrac12+2\cdot\tfrac{\sqrt3}{2}=\tfrac12+\sqrt3\approx2.23$$`,
      ],
      answer: R`$\tfrac12+\sqrt3\approx2.23$`,
    },
    {
      variation: 'Three variables',
      title: 'Directional derivative toward a point in 3D',
      problem: R`For $f(x,y,z)=xyz$, find the rate of change at $P(1,2,3)$ in the direction toward $Q(3,3,5)$, and the maximum rate of change at $P$.`,
      steps: [
        R`$\nabla f=\langle yz,\;xz,\;xy\rangle$, so $\nabla f(1,2,3)=\langle6,3,2\rangle$.`,
        R`Direction: $\vec{PQ}=\langle2,1,2\rangle$, length $3$, so $\mathbf{u}=\tfrac13\langle2,1,2\rangle$.`,
        R`$$D_{\mathbf{u}}f=\frac{12+3+4}{3}=\frac{19}{3}\approx6.33$$`,
        R`Maximum rate $=|\nabla f|=\sqrt{36+9+4}=7$, in the direction $\langle6,3,2\rangle$.`,
      ],
      answer: R`$D_{\mathbf{u}}f=\tfrac{19}{3}$; max rate $7$`,
    },
    {
      variation: 'Steepest ascent',
      title: 'Which way is warmest?',
      problem: R`The temperature on a plate is $T(x,y)=100-x^2-2y^2$. At $(2,1)$, in which direction does $T$ increase fastest, how fast, and in which directions does $T$ not change?`,
      steps: [
        R`$\nabla T=\langle-2x,\;-4y\rangle$, so $\nabla T(2,1)=\langle-4,-4\rangle$.`,
        R`Fastest increase: along $\nabla T$, i.e. unit direction $\tfrac{1}{\sqrt2}\langle-1,-1\rangle$ (toward the hot center).`,
        R`Maximum rate $=|\nabla T|=\sqrt{32}=4\sqrt2\approx5.66$ degrees per unit.`,
        R`No change: perpendicular to $\nabla T$, so $\pm\tfrac{1}{\sqrt2}\langle1,-1\rangle$ (along the isotherm).`,
      ],
      answer: R`Direction $\langle-1,-1\rangle/\sqrt2$, rate $4\sqrt2$; level along $\pm\langle1,-1\rangle/\sqrt2$`,
    },
    {
      variation: 'Normal to level curve',
      title: 'Tangent line to an ellipse via the gradient',
      problem: R`Find the tangent line to the ellipse $x^2+4y^2=8$ at $(2,1)$.`,
      steps: [
        R`The ellipse is a level curve of $F(x,y)=x^2+4y^2$, so $\nabla F$ is normal to it.`,
        R`$\nabla F=\langle2x,\;8y\rangle$, so $\nabla F(2,1)=\langle4,8\rangle$.`,
        R`A line with normal $\langle4,8\rangle$ through $(2,1)$: $4(x-2)+8(y-1)=0$.`,
        R`Simplify: $x+2y=4$. No implicit differentiation needed.`,
      ],
      answer: R`$x+2y=4$`,
    },
    {
      variation: 'Normal to surface',
      title: 'Tangent plane and normal line to an ellipsoid',
      problem: R`Find the tangent plane and normal line to $x^2+2y^2+3z^2=6$ at $(1,1,1)$.`,
      steps: [
        R`$F=x^2+2y^2+3z^2$, $\;\nabla F=\langle2x,4y,6z\rangle$, so $\nabla F(1,1,1)=\langle2,4,6\rangle$, or simply $\langle1,2,3\rangle$.`,
        R`Tangent plane: $1(x-1)+2(y-1)+3(z-1)=0\Rightarrow x+2y+3z=6$.`,
        R`Normal line: $\langle1+t,\;1+2t,\;1+3t\rangle$.`,
      ],
      answer: R`Plane $x+2y+3z=6$; line $\langle1+t,1+2t,1+3t\rangle$`,
    },
    {
      variation: 'Two critical pts',
      title: 'A min and a saddle from a cubic',
      problem: R`Find and classify all critical points of $f(x,y)=x^3+y^3-3xy$.`,
      steps: [
        R`$f_x=3x^2-3y=0\Rightarrow y=x^2$; $\;f_y=3y^2-3x=0\Rightarrow x=y^2$.`,
        R`Substitute: $x=x^4\Rightarrow x(x^3-1)=0$, so $x=0$ or $x=1$. Critical points $(0,0)$ and $(1,1)$.`,
        R`$f_{xx}=6x$, $f_{yy}=6y$, $f_{xy}=-3$, so $D=36xy-9$.`,
        R`$(0,0)$: $D=-9<0$, saddle. $\;(1,1)$: $D=27>0$, $f_{xx}=6>0$, local min with $f(1,1)=-1$.`,
      ],
      answer: R`Saddle at $(0,0)$; local min $-1$ at $(1,1)$`,
    },
    {
      variation: 'Absolute extrema',
      title: 'Absolute max and min on a rectangle',
      problem: R`Find the absolute max and min of $f(x,y)=x^2-2xy+2y$ on the rectangle $0\le x\le3$, $0\le y\le2$.`,
      steps: [
        R`Interior: $f_x=2x-2y=0$, $f_y=-2x+2=0\Rightarrow(1,1)$, with $f(1,1)=1$.`,
        R`Edges: $y=0$: $f=x^2\in[0,9]$. $\;x=3$: $f=9-4y\in[1,9]$. $\;y=2$: $f=(x-2)^2\in[0,4]$. $\;x=0$: $f=2y\in[0,4]$.`,
        R`Candidate values: $1$ (interior), $0$ at $(0,0)$ and $(2,2)$, $9$ at $(3,0)$, $4$ at $(0,2)$, $1$ at $(3,2)$.`,
        R`Compare: max $9$ at $(3,0)$; min $0$ at $(0,0)$ and $(2,2)$. The interior critical point is neither.`,
      ],
      answer: R`Max $9$ at $(3,0)$; min $0$ at $(0,0)$ and $(2,2)$`,
    },
  ],
  sets: [
    {
      name: 'Practice', blurb: 'Core skills, one technique at a time', problems: [
        {
          q: R`For $f(x,y)=\ln(x^2+y^2)$, find the maximum rate of change at $(1,2)$. Give an exact value or a decimal.`,
          type: 'num', answer: '2/sqrt(5)',
          steps: [
            { title: 'Gradient', html: R`$\nabla f=\left\langle\dfrac{2x}{x^2+y^2},\;\dfrac{2y}{x^2+y^2}\right\rangle$.` },
            { title: 'At (1,2)', html: R`$\nabla f=\left\langle\tfrac25,\tfrac45\right\rangle$.` },
            { title: 'Magnitude', html: R`$|\nabla f|=\tfrac15\sqrt{4+16}=\tfrac{\sqrt{20}}{5}=\tfrac{2}{\sqrt5}\approx0.894$.` },
          ],
          explain: R`The maximum rate of change is the length of the gradient.`,
        },
        {
          q: R`For $f(x,y)=x^2-xy+y^2$, find $D_{\mathbf{u}}f(1,-1)$ where $\mathbf{u}$ points at angle $\theta=\pi/6$. Give an exact value or a decimal.`,
          type: 'num', answer: '(3*sqrt(3)-3)/2',
          steps: [
            { title: 'Unit vector', html: R`$\mathbf{u}=\langle\cos\tfrac\pi6,\sin\tfrac\pi6\rangle=\left\langle\tfrac{\sqrt3}{2},\tfrac12\right\rangle$.` },
            { title: 'Gradient', html: R`$\nabla f=\langle2x-y,\;-x+2y\rangle$, so $\nabla f(1,-1)=\langle3,-3\rangle$.` },
            { title: 'Dot', html: R`$D_{\mathbf{u}}f=\tfrac{3\sqrt3}{2}-\tfrac32=\tfrac{3\sqrt3-3}{2}\approx1.098$.` },
          ],
          explain: R`An angle gives a unit vector for free: $\langle\cos\theta,\sin\theta\rangle$.`,
        },
        {
          q: R`For $f(x,y,z)=x^2+yz$, find the directional derivative at $(1,2,3)$ in the direction of $\langle2,-1,2\rangle$. Give an exact value or a decimal.`,
          type: 'num', answer: '5/3',
          steps: [
            { title: 'Gradient', html: R`$\nabla f=\langle2x,\;z,\;y\rangle=\langle2,3,2\rangle$ at $(1,2,3)$.` },
            { title: 'Normalize', html: R`$|\langle2,-1,2\rangle|=3$, so $\mathbf{u}=\tfrac13\langle2,-1,2\rangle$.` },
            { title: 'Dot', html: R`$D_{\mathbf{u}}f=\tfrac{4-3+4}{3}=\tfrac53$.` },
          ],
          explain: R`Same recipe in three dimensions: gradient, unit vector, dot product.`,
        },
        {
          q: R`Which is the tangent plane to the surface $xy+yz+zx=11$ at $(1,2,3)$?`,
          type: 'mc',
          choices: [R`$5x+4y+3z=22$`, R`$x+2y+3z=14$`, R`$3x+4y+5z=26$`, R`$5x+4y+3z=11$`],
          answer: 0,
          steps: [
            { title: 'Level surface', html: R`$F=xy+yz+zx$; $\nabla F=\langle y+z,\;x+z,\;x+y\rangle$.` },
            { title: 'Normal at the point', html: R`$\nabla F(1,2,3)=\langle5,4,3\rangle$.` },
            { title: 'Plane', html: R`$5(x-1)+4(y-2)+3(z-3)=0\Rightarrow5x+4y+3z=22$.` },
          ],
          explain: R`For a level surface $F=k$, the gradient is the normal vector of the tangent plane.`,
        },
        {
          q: R`Classify the critical point $(0,0)$ of $f(x,y)=x^2+4xy+y^2$.`,
          type: 'mc',
          choices: [R`Local minimum`, R`Local maximum`, R`Saddle point`, R`The test is inconclusive`],
          answer: 2,
          steps: [
            { title: 'Critical?', html: R`$f_x=2x+4y$, $f_y=4x+2y$: both $0$ at the origin.` },
            { title: 'Second partials', html: R`$f_{xx}=2$, $f_{yy}=2$, $f_{xy}=4$.` },
            { title: 'Discriminant', html: R`$D=2\cdot2-4^2=-12<0$.` },
            { title: 'Classify', html: R`Saddle. (Along $y=-x$: $f=-2x^2$, down; along $y=x$: $f=6x^2$, up.)` },
          ],
          explain: R`Positive $f_{xx}$ and $f_{yy}$ don't guarantee a minimum: a big mixed term can make a saddle.`,
        },
        {
          q: R`Find the absolute maximum of $f(x,y)=2x^2+y^2-4x$ on the square $0\le x\le2$, $-1\le y\le1$.`,
          type: 'num', answer: '1',
          steps: [
            { title: 'Interior', html: R`$f_x=4x-4=0$, $f_y=2y=0$: $(1,0)$, $f=-2$.` },
            { title: 'Edges x = 0 and x = 2', html: R`$f=y^2$ in both cases (since $8-8=0$), ranging over $[0,1]$.` },
            { title: 'Edges y = ±1', html: R`$f=2x^2-4x+1$, minimum $-1$ at $x=1$, maximum $1$ at $x=0,2$.` },
            { title: 'Compare', html: R`Values found: $-2,0,1,-1$. Absolute max $=1$ (at the four corners); absolute min $=-2$.` },
          ],
          explain: R`On a closed region, always compare interior critical values with the boundary's extremes.`,
        },
      ],
    },
    {
      name: 'Challenge', blurb: 'Mixed and multi-step', problems: [
        {
          q: R`A hill's height (m) is $h(x,y)=1000-0.01x^2-0.02y^2$, with $x$ east and $y$ north. A hiker stands at $(60,40)$. What is the steepest slope available to her (rise per meter)?`,
          type: 'num', answer: '2',
          steps: [
            { title: 'Gradient', html: R`$\nabla h=\langle-0.02x,\;-0.04y\rangle$.` },
            { title: 'At (60,40)', html: R`$\nabla h=\langle-1.2,\;-1.6\rangle$.` },
            { title: 'Steepest slope', html: R`$|\nabla h|=\sqrt{1.44+2.56}=\sqrt4=2$.` },
            { title: 'Direction', html: R`Uphill steepest toward $\langle-3,-4\rangle/5$, i.e. southwest-ish, toward the summit at the origin.` },
          ],
          explain: R`The gradient's length is the steepest slope; its direction is the way to climb.`,
        },
        {
          q: R`Find the minimum value of $f(x,y)=x^4+y^4-4xy+1$.`,
          type: 'num', answer: '-1',
          steps: [
            { title: 'Critical points', html: R`$f_x=4x^3-4y=0\Rightarrow y=x^3$; $f_y=4y^3-4x=0\Rightarrow x=y^3=x^9$. So $x=0,\pm1$: points $(0,0),(1,1),(-1,-1)$.` },
            { title: 'Discriminant', html: R`$f_{xx}=12x^2$, $f_{yy}=12y^2$, $f_{xy}=-4$: $D=144x^2y^2-16$.` },
            { title: 'Classify', html: R`$(0,0)$: $D=-16$, saddle. $(1,1)$ and $(-1,-1)$: $D=128>0$, $f_{xx}=12>0$, minima.` },
            { title: 'Value', html: R`$f(1,1)=1+1-4+1=-1$. As $f\to\infty$ far away, this is the global minimum.` },
          ],
          explain: R`Solve the gradient system by substitution, then let $D$ sort the points.`,
        },
        {
          q: R`An open-top rectangular box must hold $32$ cm³. What is the least possible surface area (cm²)?`,
          type: 'num', answer: '48',
          steps: [
            { title: 'Set up', html: R`$S=xy+2xz+2yz$ with $xyz=32$, so $z=\dfrac{32}{xy}$ and $S=xy+\dfrac{64}{y}+\dfrac{64}{x}$.` },
            { title: 'Gradient = 0', html: R`$S_x=y-\dfrac{64}{x^2}=0$, $S_y=x-\dfrac{64}{y^2}=0$. Symmetry gives $x=y$, then $x^3=64$, so $x=y=4$.` },
            { title: 'Height', html: R`$z=\dfrac{32}{16}=2$.` },
            { title: 'Area', html: R`$S=16+16+16=48$. ($D=S_{xx}S_{yy}-1=4-1>0$ with $S_{xx}>0$: a minimum.)` },
          ],
          explain: R`Use the constraint to eliminate a variable, then optimize a function of two variables.`,
        },
        {
          q: R`On paper, sketch the level curves $f(x,y)=c$ of $f(x,y)=y-x^2$ for $c=-1,0,1$. Then draw $\nabla f$ at the point $(1,1)$.`,
          type: 'self',
          reveal: R`The level curves are the parabolas $y=x^2-1$, $y=x^2$, $y=x^2+1$: identical shapes stacked vertically, one unit apart. $(1,1)$ lies on the $c=0$ curve, and $\nabla f=\langle-2x,1\rangle=\langle-2,1\rangle$ there: an arrow pointing up and to the left, perpendicular to the parabola, toward higher $c$.`,
          plot: { fns: ['x^2-1', 'x^2', 'x^2+1'], view: [-3, 3, -2, 5], points: [[1, 1, '(1,1), c = 0']] },
          steps: [
            { title: 'Solve for y', html: R`$y-x^2=c\Rightarrow y=x^2+c$: each level curve is the parabola $y=x^2$ shifted by $c$.` },
            { title: 'Draw three curves', html: R`$c=-1,0,1$: vertex at $(0,-1)$, $(0,0)$, $(0,1)$. Label each with its $c$.` },
            { title: 'Gradient', html: R`$\nabla f=\langle-2x,\;1\rangle$, so $\nabla f(1,1)=\langle-2,1\rangle$.` },
            { title: 'Check perpendicularity', html: R`The tangent to $y=x^2$ at $x=1$ has direction $\langle1,2\rangle$, and $\langle-2,1\rangle\cdot\langle1,2\rangle=0$.` },
          ],
          explain: R`Gradient arrows cross level curves at right angles and point toward higher values.`,
        },
      ],
    },
  ],
});
