/* Lesson films: Partial Derivatives (partials), Gradient & Directional Derivatives (gradient),
   Lagrange Multipliers (lagrange).
   Script format: docs/FILM_SPEC.md. Strings use String.raw, so TeX backslashes are written once. */
import { CJ, R } from '../core.js';

(function () {
  const R = String.raw;
  const PI = Math.PI, TAU = 2 * Math.PI;
  const sm = p => p * p * (3 - 2 * p);

  /* Same keyframe interpolation the engine uses (smooth ease between keys). */
  function kfAt(k, t) {
    if (t <= k[0][0]) return k[0][1];
    for (let i = 1; i < k.length; i++) if (t <= k[i][0]) {
      const p = sm(Math.min(1, Math.max(0, (t - k[i - 1][0]) / ((k[i][0] - k[i - 1][0]) || 1))));
      return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * p;
    }
    return k[k.length - 1][1];
  }
  /* Dense keyframes for any value g(s) while the parameter s follows keyframes sk. */
  function ride(sk, g, dt = 0.1) {
    const out = [], t0 = sk[0][0], t1 = sk[sk.length - 1][0];
    for (let t = t0; t < t1 + 1e-9; t += dt) out.push([+t.toFixed(3), g(kfAt(sk, t))]);
    const last = out[out.length - 1];
    if (last[0] < t1) out.push([t1, g(kfAt(sk, t1))]);
    return { k: out };
  }
  const r4 = v => +v.toFixed(4);

  /* ===================================================================== */
  /* Partial Derivatives                                                    */
  /* ===================================================================== */
  const BOWL = { type: 'psurface', x: 'u*cos(v)', y: 'u*sin(v)', z: 'u^2', u: [0, 1.5], v: [0, TAU] };
  const LEVELS = [0.5, 1, 1.5, 2];
  const HILL = '3 - 0.5x^2 - 0.25y^2';                      // the hill used for f_x, f_y
  const HILL_SHIFT = '0.75 - 0.5(x+1)^2 - 0.25(y+1)^2';      // same hill, point (1,1) moved to the origin
  const PATH_S = [[6, 0], [26, TAU]];                       // one lap of the unit circle
  const SADDLE_X = y => [[-1.2, y, -1.2 * y], [1.2, y, 1.2 * y]];   // east-facing tangent on z = xy at (0, y)
  const SADDLE_Y = x => [[x, -1.2, -1.2 * x], [x, 1.2, 1.2 * x]];   // north-facing tangent at (x, 0)
  const holdMove = (pts, f) => ({ k: pts.map(([t, s]) => [t, f(s)]) });

  CJ.addFilm('partials', {
    title: 'Partial derivatives, in motion',
    scenes: [
      {
        title: 'Slopes on a landscape', kind: 'title', dur: 10,
        kicker: 'Calculus III · Lesson 3 · Film', heading: 'Partial Derivatives', sub: 'Slopes on a landscape, one direction at a time.',
        captions: [
          [0.4, R`A function of two variables takes a point on the floor and returns a height.`],
          [5, R`All those heights form a surface. Today we measure its slopes.`],
        ],
      },
      {
        title: 'A landscape and its map', kind: '3d', dur: 42, range: 2.4,
        camera: { yaw: { from: -1.0, to: -0.55, t: [0, 28] }, pitch: { k: [[0, 0.5], [28.5, 0.5], [33.5, 1.45]] }, zoom: 1.05, spin: 0 },
        captions: [
          [0, R`Take $f(x,y) = x^2 + y^2$. Each input is a point on the floor; the output is a height.`],
          [6, R`Above the input $(1,\,1)$ sits the height $f(1,1) = 2$.`],
          [10.5, R`Do that for every input at once and the heights form a surface: a bowl called a paraboloid.`],
          [16.5, R`Slice it with horizontal planes. At height $c$ the slice is the circle $x^2 + y^2 = c$.`],
          [22.5, R`Drop those circles onto the floor. They are the level curves $f(x,y) = c$, the contour lines of a hiking map.`],
          [29, R`Look straight down. The circles for $c = 0.5,\ 1,\ 1.5,\ 2$ crowd closer together as you move out.`],
          [35, R`Tightly packed contours mean steep ground. Widely spaced contours mean gentle ground.`],
        ],
        items: [
          { type: 'point3d', p: [1, 1, 0], color: 'white', at: [6, 22.5] },
          { type: 'point3d', p: { k: [[6, [1, 1, 0]], [7, [1, 1, 0]], [9.2, [1, 1, 2]]] }, color: 'amber', drop: true, at: [6, 22.5] },
          { type: 'tex', tex: R`f(1,1) = 2`, xyz: [1, 1, 2.5], size: 'sm', color: 'amber', at: [9.2, 16.5] },
          { ...BOWL, grow: [10.8, 15], opacity: 0.75, at: [10.5, 22.5] },
          { ...BOWL, opacity: 0.18, at: 22.5 },
          ...LEVELS.map((c, i) => ({ type: 'curve3d', x: `${r4(Math.sqrt(c))}*cos(t)`, y: `${r4(Math.sqrt(c))}*sin(t)`, z: `${c}`, t: [0, TAU], color: 'amber', trace: [17 + 1.1 * i, 18 + 1.1 * i], at: [16.5, 29] })),
          ...LEVELS.map((c, i) => ({ type: 'curve3d', x: `${r4(Math.sqrt(c))}*cos(t)`, y: `${r4(Math.sqrt(c))}*sin(t)`, z: '0', t: [0, TAU], color: 'u', trace: [23 + 0.9 * i, 23.8 + 0.9 * i], at: 22.5 })),
          { type: 'tex', tex: R`f(x,y) = c`, pos: [0.5, 0.12], size: 'lg', at: 22.5 },
        ],
        questions: [{
          at: 40.5, type: 'num', q: R`For $f(x,y) = x^2 + y^2$, the level curve $f(x,y) = 9$ is a circle. What is its radius?`, answer: '3',
          explain: R`The level curve is $x^2 + y^2 = 9$, a circle of radius $\sqrt{9} = 3$.`,
        }],
      },
      {
        title: 'Limits from every direction', kind: '3d', dur: 36, range: 2.2, zScale: 2,
        camera: { yaw: -0.95, pitch: 0.55, zoom: 1.05, spin: 0.07 },
        captions: [
          [0, R`Limits get subtle in two dimensions. You can approach a point from infinitely many directions, not just two.`],
          [6.5, R`Here is $f(x,y) = \dfrac{xy}{x^2+y^2}$. At the origin the formula gives $\dfrac{0}{0}$.`, 'Here is f of x, y equals x y over x squared plus y squared. At the origin the formula gives zero over zero.'],
          [12.5, R`Come in along the $x$-axis, where $y = 0$. Every value there is $0$, so this path heads to $0$.`],
          [18.5, R`Now come in along the line $y = x$. There $f = \dfrac{x^2}{2x^2} = \dfrac{1}{2}$ all the way in.`],
          [25, R`Two paths, two different answers. So $\lim_{(x,y)\to(0,0)} f(x,y)$ does not exist.`, 'Two paths, two different answers. So the limit of f as x y approaches the origin does not exist.'],
          [30.5, R`A limit in two variables exists only if every path gives the same value.`],
        ],
        items: [
          { type: 'psurface', x: 'u*cos(v)', y: 'u*sin(v)', z: 'sin(2v)/2', u: [0.04, 2], v: [0, TAU], n: 32, opacity: 0.7, grow: [6.8, 11] },
          { type: 'point3d', p: [0, 0, 0], color: 'white', at: 6.5 },
          { type: 'curve3d', x: 't', y: '0', z: '0', t: [2, 0.04], color: 'amber', trace: [13, 17] },
          { type: 'point3d', p: { k: [[13, [2, 0, 0]], [17, [0.04, 0, 0]]] }, color: 'amber', at: [13, 30.5] },
          { type: 'curve3d', x: 't', y: 't', z: '0.5', t: [1.4, 0.03], color: 'violet', trace: [19.5, 23.5] },
          { type: 'point3d', p: { k: [[19.5, [1.4, 1.4, 0.5]], [23.5, [0.03, 0.03, 0.5]]] }, color: 'violet', at: [19.5, 30.5] },
          { type: 'tex', tex: R`y = 0:\;\; f \to 0`, pos: [0.22, 0.3], color: 'amber', at: 16 },
          { type: 'tex', tex: R`y = x:\;\; f \to \tfrac{1}{2}`, pos: [0.78, 0.3], color: 'violet', at: 22.5 },
          { type: 'tex', tex: R`\lim_{(x,y)\to(0,0)} \dfrac{xy}{x^2+y^2} \;\; \text{does not exist}`, pos: [0.5, 0.12], size: 'md', at: 25 },
        ],
        questions: [{
          at: 35.5, type: 'num', q: R`Along the line $y = -x$, what value does $f(x,y) = \dfrac{xy}{x^2+y^2}$ approach as $(x,y)\to(0,0)$?`, answer: '-1/2',
          explain: R`With $y = -x$, $f = \dfrac{-x^2}{2x^2} = -\dfrac{1}{2}$ at every point of the path. (A third path, a third answer.)`,
        }],
      },
      {
        title: 'Freeze one variable', kind: '3d', dur: 37, range: 2.6,
        camera: { yaw: -0.55, pitch: 0.42, zoom: 1.0, spin: 0.05 },
        keys: [{ at: 17, label: 'The partial derivative' }],
        captions: [
          [0, R`On a surface, the slope depends on which way you face. Here is the hill $f(x,y) = 3 - \dfrac{1}{2} x^2 - \dfrac{1}{4} y^2$.`, 'On a surface, the slope depends on which way you face. Here is a hill: f equals 3, minus half x squared, minus a quarter y squared.'],
          [6.5, R`Stand at the point above $(1,\,1)$, at height $2.25$.`],
          [11, R`To face due east, freeze $y = 1$. The plane $y = 1$ cuts the hill along a curve.`],
          [17, R`On that curve only $x$ changes. Its slope is the partial derivative $f_x$, here $-1$.`],
          [23.5, R`Now freeze $x = 1$ instead and face due north. This slice has slope $f_y = -0.5$.`],
          [30, R`Two directions, two slopes. Each is an ordinary derivative with the other variable held fixed.`],
        ],
        items: [
          { type: 'surface', f: HILL, domain: [-2, 2, -2, 2], n: 28, opacity: 0.8, grow: [0.6, 4] },
          { type: 'point3d', p: [1, 1, 2.25], color: 'white', drop: true, at: 6.5 },
          { type: 'psurface', x: 'u', y: '1', z: 'v', u: [-2, 2], v: [0, 3.2], n: 8, color: 'amber', opacity: 0.14, at: [11, 23.5] },
          { type: 'curve3d', x: 't', y: '1', z: '2.75-0.5t^2', t: [-2, 2], color: 'amber', trace: [12, 15.5], at: 11 },
          { type: 'seg3d', from: [0.3, 1, 2.95], to: [1.7, 1, 1.55], color: 'amber', width: 3, trace: [17.5, 19], at: 17 },
          { type: 'tex', tex: R`f_x(1,1) = -1`, pos: [0.22, 0.3], color: 'amber', at: 18.5 },
          { type: 'psurface', x: '1', y: 'u', z: 'v', u: [-2, 2], v: [0, 3.2], n: 8, color: 'violet', opacity: 0.14, at: [23.5, 30] },
          { type: 'curve3d', x: '1', y: 't', z: '2.5-0.25t^2', t: [-2, 2], color: 'violet', trace: [24, 27], at: 23.5 },
          { type: 'seg3d', from: [1, 0.3, 2.6], to: [1, 1.7, 1.9], color: 'violet', width: 3, trace: [27, 28.5], at: 27 },
          { type: 'tex', tex: R`f_y(1,1) = -0.5`, pos: [0.78, 0.3], color: 'violet', at: 28 },
        ],
      },
      {
        title: 'A slice is an ordinary curve', kind: '2d', dur: 30, view: [-2.5, 2.5, -0.6, 4.6],
        captions: [
          [0, R`Lay the $y = 1$ slice flat. It is the curve $z = 2.75 - \dfrac{1}{2} x^2$, a function of $x$ alone.`],
          [6.5, R`Slide along it. The tangent slope at each $x$ is $-x$: the ordinary derivative of this one-variable curve.`],
          [13, R`At $x = 1$ the slope is $-1$. That is exactly $f_x(1,1)$ from the surface.`],
          [18.5, R`Formally, $f_x$ is a limit of difference quotients in which only $x$ moves.`],
          [23, R`$f_y$ is the same, with the small step $h$ added to $y$ instead of $x$.`],
        ],
        items: [
          { type: 'fn', f: '2.75-0.5x^2', trace: [0.6, 4], label: { text: 'z = f(x, 1)', x: -2.2 } },
          { type: 'tangent', f: '2.75-0.5x^2', x: { k: [[6.5, -1.8], [10.5, 1.8], [13, 1]] }, len: 1.1, color: 'amber', at: 6.5 },
          { type: 'tex', tex: R`f_x(a,b) = \lim_{h\to0}\dfrac{f(a+h,\,b)-f(a,b)}{h}`, pos: [0.5, 0.13], size: 'lg', at: 18.5 },
          { type: 'tex', tex: R`f_y(a,b) = \lim_{h\to0}\dfrac{f(a,\,b+h)-f(a,b)}{h}`, pos: [0.5, 0.27], size: 'md', color: 'violet', at: 23 },
        ],
      },
      {
        title: 'Computing partials', kind: 'board', dur: 31.5, heading: 'Worked example: computing partials',
        lines: [
          [1, R`f(x,y) = x^3 y^2 + \sin(xy)`, 'the function'],
          [5.5, R`f_x = 3x^2 y^2 + y \cos(xy)`, 'y held constant'],
          [13.5, R`f_y = 2x^3 y + x \cos(xy)`, 'x held constant'],
          [19, R`\dfrac{\partial}{\partial x}\left(x^2 y\right) = 2xy, \;\;\text{not}\;\; 2xy + x^2 y'`, 'y is not changing'],
        ],
        captions: [
          [0, R`Let's compute both partials of $f(x,y) = x^3 y^2 + \sin(xy)$.`],
          [5.5, R`For $f_x$, treat $y$ as a constant. $x^3 y^2$ gives $3x^2 y^2$, and the chain rule on $\sin(xy)$ brings out a factor $y$.`],
          [13.5, R`For $f_y$, treat $x$ as the constant instead: $2x^3 y + x \cos(xy)$.`],
          [19, R`Be strict about it. The frozen variable is a plain constant everywhere, even inside products, with no derivative of its own.`],
          [26.5, R`Try one yourself.`],
        ],
        questions: [{
          at: 31, type: 'num', q: R`For $f(x,y) = x^2 y + 3y^2$, find $f_y(2,\,1)$.`, answer: '10',
          explain: R`Freeze $x$: $f_y = x^2 + 6y$. At $(2,1)$ that is $4 + 6 = 10$.`,
        }],
      },
      {
        title: 'Mixed partials', kind: '3d', dur: 35, range: 2.3,
        camera: { yaw: -0.75, pitch: 0.5, zoom: 1.05, spin: 0.05 },
        captions: [
          [0, R`Differentiate again and you get second partials: $f_{xx}$, $f_{yy}$, and the mixed ones $f_{xy}$ and $f_{yx}$.`],
          [6.5, R`Take the saddle $f(x,y) = xy$. Facing east, the slope is $f_x = y$.`],
          [11.5, R`Watch that east-facing slope as we walk north. It starts downhill, flattens at $y = 0$, then tilts uphill.`],
          [18, R`It changes at a steady rate of $1$ per unit of $y$. That rate is the mixed partial $f_{xy} = 1$.`],
          [24, R`The other order: the north-facing slope $f_y = x$ changes at rate $f_{yx} = 1$ as we walk east.`],
          [30.5, R`The same number both ways. That is no accident.`],
        ],
        items: [
          { type: 'surface', f: 'x*y', domain: [-1.5, 1.5, -1.5, 1.5], n: 26, opacity: 0.7, grow: [0.6, 4] },
          { type: 'tex', tex: R`f_{xx},\;\; f_{yy},\;\; f_{xy},\;\; f_{yx}`, pos: [0.5, 0.12], size: 'md', at: [0.6, 6.5] },
          { type: 'seg3d', from: holdMove([[7, -1.5], [11.5, -1.5], [17.5, 1.5]], y => SADDLE_X(y)[0]), to: holdMove([[7, -1.5], [11.5, -1.5], [17.5, 1.5]], y => SADDLE_X(y)[1]), color: 'amber', width: 3, at: [7, 24] },
          { type: 'point3d', p: holdMove([[7, -1.5], [11.5, -1.5], [17.5, 1.5]], y => [0, y, 0]), color: 'amber', at: [7, 24] },
          { type: 'tex', tex: R`f_x = y \;\Rightarrow\; f_{xy} = 1`, pos: [0.22, 0.3], color: 'amber', at: 18 },
          { type: 'seg3d', from: holdMove([[24, -1.5], [24.6, -1.5], [30, 1.5]], x => SADDLE_Y(x)[0]), to: holdMove([[24, -1.5], [24.6, -1.5], [30, 1.5]], x => SADDLE_Y(x)[1]), color: 'violet', width: 3, at: 24 },
          { type: 'point3d', p: holdMove([[24, -1.5], [24.6, -1.5], [30, 1.5]], x => [x, 0, 0]), color: 'violet', at: 24 },
          { type: 'tex', tex: R`f_y = x \;\Rightarrow\; f_{yx} = 1`, pos: [0.78, 0.3], color: 'violet', at: 25.5 },
        ],
      },
      {
        title: "Clairaut's theorem", kind: 'board', dur: 32, heading: "Clairaut's theorem",
        keys: [{ at: 0, label: "Clairaut's theorem" }],
        lines: [
          [1, R`f_{xy} = f_{yx}`, 'when the second partials are continuous'],
          [6, R`f_x = 3x^2 y^2 + y \cos(xy)`, 'from the worked example'],
          [11.5, R`f_{xy} = 6x^2 y + \cos(xy) - xy \sin(xy)`, 'differentiate in y'],
          [17, R`f_{yx} = 6x^2 y + \cos(xy) - xy \sin(xy)`, 'the other order: the same'],
        ],
        captions: [
          [0, R`Clairaut's theorem: if the second partials are continuous, the order of differentiation does not matter.`],
          [6, R`Check it on our example. Start from $f_x = 3x^2 y^2 + y \cos(xy)$.`],
          [11.5, R`Differentiate in $y$. The product rule on $y \cos(xy)$ gives $\cos(xy) - xy \sin(xy)$.`],
          [17, R`Start instead from $f_y = 2x^3 y + x \cos(xy)$ and differentiate in $x$. You land on exactly the same expression.`],
          [24, R`Euler stated this symmetry in 1734. A fully rigorous proof came from Hermann Schwarz in 1873.`],
        ],
        questions: [{
          at: 31.5, type: 'mc', q: R`For $f(x,y) = x^4y^3$, you find $f_{xy} = 12x^3 y^2$. What is $f_{yx}$?`,
          choices: [R`$12x^3 y^2$`, R`$4x^3 y^3$`, R`$3x^4y^2$`, R`$0$`], answer: 0,
          explain: R`$f$ is a polynomial, so its second partials are continuous and Clairaut applies: $f_{yx} = f_{xy} = 12x^3 y^2$. Directly, $f_y = 3x^4y^2$ and then $f_{yx} = 12x^3 y^2$.`,
        }],
      },
      {
        title: 'Tangent planes', kind: '3d', dur: 35, range: 3, axes: false, floor: false,
        camera: { yaw: -0.6, pitch: 0.48, zoom: { k: [[0, 0.95], [21.5, 0.95], [28, 2.4]] }, spin: 0.04 },
        keys: [{ at: 13, label: 'The tangent plane formula' }],
        captions: [
          [0, R`Back on our hill, at the point above $(1,\,1)$. From a distance, the surface curves away in every direction.`],
          [6.5, R`The two slopes, $f_x = -1$ and $f_y = -0.5$, pin down a plane through the point: the tangent plane.`],
          [13, R`$z = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)$. Here, $z = 2.25 - (x-1) - 0.5(y-1)$.`, 'The tangent plane: z equals f at the point, plus f x times x minus a, plus f y times y minus b. Here, z equals 2.25, minus x minus 1, minus half of y minus 1.'],
          [21.5, R`Now zoom in. The closer we look, the harder it is to tell the surface from the plane.`],
          [28, R`That is linear approximation: near the point, the plane is a good stand-in for $f$ itself.`],
        ],
        items: [
          { type: 'surface', f: HILL_SHIFT, domain: [-3, 1, -3, 1], n: 34, opacity: 0.85 },
          { type: 'point3d', p: [0, 0, 0], color: 'white', at: 0.6 },
          { type: 'seg3d', from: [-0.7, 0, 0.7], to: [0.7, 0, -0.7], color: 'amber', width: 3, trace: [7, 8.5], at: [6.5, 21.5] },
          { type: 'seg3d', from: [0, -0.7, 0.35], to: [0, 0.7, -0.35], color: 'violet', width: 3, trace: [8.5, 10], at: [6.5, 21.5] },
          { type: 'surface', f: '-x-0.5y', domain: [-1, 1, -1, 1], n: 8, color: 'amber', opacity: 0.5, grow: [10.5, 12.8], at: 10.5 },
          { type: 'tex', tex: R`z = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)`, pos: [0.5, 0.1], size: 'lg', at: 13 },
          { type: 'tex', tex: R`z = 2.25 - (x-1) - 0.5\,(y-1)`, pos: [0.5, 0.21], size: 'md', color: 'amber', at: 15.5 },
        ],
      },
      {
        title: 'Linear approximation', kind: 'board', dur: 30, heading: 'Estimate without a calculator',
        lines: [
          [1, R`f(x,y) = x^2 y^3, \qquad \text{estimate } f(1.02,\,0.97)`, 'base point (1, 1)'],
          [6.5, R`f(1,1) = 1, \qquad f_x = 2xy^3 = 2, \qquad f_y = 3x^2 y^2 = 3`, 'at (1, 1)'],
          [13, R`L = 1 + 2\,(0.02) + 3\,(-0.03)`, 'Δx = 0.02, Δy = −0.03'],
          [18.5, R`L = 1 + 0.04 - 0.09 = 0.95`, 'true value ≈ 0.9496'],
        ],
        captions: [
          [0, R`A classic use: estimate $f(1.02,\,0.97)$ for $f(x,y) = x^2 y^3$. The nearby easy point is $(1,\,1)$.`],
          [6.5, R`There $f = 1$, $f_x = 2xy^3 = 2$, and $f_y = 3x^2 y^2 = 3$.`],
          [13, R`We move $0.02$ in $x$ and $-0.03$ in $y$. Each step times its slope is that variable's share of the change.`],
          [18.5, R`So $L = 0.95$. The true value is about $0.9496$: very close, with no calculator in sight.`],
          [25, R`Your turn.`],
        ],
        questions: [{
          at: 29.5, type: 'num', q: R`Use the tangent plane to $f(x,y) = xy$ at $(2,\,3)$ to estimate $f(2.1,\,2.9)$.`, answer: '6.1',
          explain: R`$f(2,3) = 6$, $f_x = y = 3$, $f_y = x = 2$. So $L = 6 + 3(0.1) + 2(-0.1) = 6.1$. (The true value is $6.09$.)`,
        }],
      },
      {
        title: 'Moving along a path', kind: '3d', dur: 34, range: 1.8,
        camera: { yaw: -0.8, pitch: 0.55, zoom: 1.0, spin: 0.06 },
        keys: [{ at: 19, label: 'The multivariable chain rule' }],
        captions: [
          [0, R`Now let the input move. Walk the unit circle $x = \cos t,\ y = \sin t$ on the floor.`],
          [6, R`Above it, on the surface $z = x^2 y$, your height changes as you go. How fast?`],
          [11.5, R`Both inputs are moving, and $z$ feels each one: its sensitivity to $x$ times the rate of $x$, plus the same for $y$.`],
          [19, R`That is the multivariable chain rule: $\dfrac{dz}{dt} = \dfrac{\partial z}{\partial x}\dfrac{dx}{dt} + \dfrac{\partial z}{\partial y}\dfrac{dy}{dt}$.`, 'That is the multivariable chain rule: d z by d t is the partial of z in x times d x by d t, plus the partial in y times d y by d t.'],
          [27.5, R`Think of a tree: $z$ branches to $x$ and $y$, each branches to $t$. Multiply along each branch, then add.`],
        ],
        items: [
          { type: 'surface', f: 'x^2*y', domain: [-1.3, 1.3, -1.3, 1.3], n: 28, opacity: 0.4 },
          { type: 'curve3d', x: 'cos(t)', y: 'sin(t)', z: '0', t: [0, TAU], color: 'blue', trace: [0.8, 4.5] },
          { type: 'point3d', p: ride(PATH_S, s => [Math.cos(s), Math.sin(s), 0]), color: 'blue', at: 0.6 },
          { type: 'curve3d', x: 'cos(t)', y: 'sin(t)', z: 'cos(t)^2*sin(t)', t: [0, TAU], color: 'amber', trace: [6.5, 11], at: 6 },
          { type: 'point3d', p: ride(PATH_S, s => [Math.cos(s), Math.sin(s), Math.cos(s) ** 2 * Math.sin(s)]), color: 'amber', drop: true, at: 6 },
          { type: 'tex', tex: R`\dfrac{dz}{dt} = \dfrac{\partial z}{\partial x}\dfrac{dx}{dt} + \dfrac{\partial z}{\partial y}\dfrac{dy}{dt}`, pos: [0.5, 0.13], size: 'lg', at: 19 },
        ],
      },
      {
        title: 'The chain rule, worked', kind: 'board', dur: 28, heading: 'Worked example: the chain rule',
        lines: [
          [1, R`z = x^2 y, \qquad x = \cos t, \qquad y = \sin t`, 'the walk from before'],
          [5.5, R`\dfrac{dz}{dt} = (2xy)(-\sin t) + (x^2)(\cos t)`, 'branch by branch'],
          [12, R`t = 0: \qquad x = 1, \;\; y = 0`, 'start of the walk'],
          [15.5, R`\dfrac{dz}{dt} = 0 + 1\cdot 1 = 1`, 'climbing at rate 1'],
        ],
        captions: [
          [0, R`Back to the walk on $z = x^2 y$ around the unit circle.`],
          [5.5, R`Branch by branch: $z_x = 2xy$ times $-\sin t$, plus $z_y = x^2$ times $\cos t$.`],
          [12, R`At $t = 0$ the walker is at $(1,\,0)$.`],
          [15.5, R`So $\dfrac{dz}{dt} = 1$. The walk starts out climbing at rate $1$, just as the path rose on the surface.`],
          [22, R`One more, for you.`],
        ],
        questions: [{
          at: 27.5, type: 'num', q: R`Let $z = xy$ with $x = t^2$ and $y = t^3$. Use the chain rule to find $\dfrac{dz}{dt}$ at $t = 1$.`, answer: '5',
          explain: R`$\dfrac{dz}{dt} = y\cdot 2t + x\cdot 3t^2$. At $t = 1$, $x = y = 1$, so $2 + 3 = 5$. Check: $z = t^5$, and $5t^4 = 5$.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 24, heading: 'What to remember',
        lines: [
          [0.8, R`f(x,y) = c`, 'level curves: the map view'],
          [4.5, R`f_x:\ \text{freeze } y, \qquad f_y:\ \text{freeze } x`, 'slopes along the axes'],
          [8.5, R`f_{xy} = f_{yx}`, 'Clairaut'],
          [12, R`z \approx f(a,b) + f_x\,\Delta x + f_y\,\Delta y`, 'tangent plane'],
          [15.5, R`\dfrac{dz}{dt} = z_x\dfrac{dx}{dt} + z_y\dfrac{dy}{dt}`, 'chain rule'],
        ],
        captions: [
          [0, R`A function of two variables is a surface, and its level curves are the map.`],
          [4.5, R`A partial derivative freezes every variable but one.`],
          [8.5, R`Mixed partials agree, whichever order you take them in.`],
          [12, R`The tangent plane gives linear approximations.`],
          [15.5, R`And the chain rule adds up each input's share. Next: the gradient, which packs all the slopes into one arrow.`],
        ],
      },
    ],
  });

  /* ===================================================================== */
  /* Gradient & Directional Derivatives                                     */
  /* ===================================================================== */
  const HILL2 = '1.5e^(-(x^2+y^2)/2)';
  const CONTOURS = [0.5, 1, 2, 4, 8];
  const contourFns = (traceAt) => CONTOURS.map((c, i) => ({
    type: 'fn', f: `${c}/x^2`, from: 0.15, to: 6.5, color: c === 2 ? 'u' : 'muted', width: c === 2 ? 2.6 : 1.6,
    ...(traceAt != null ? { trace: [traceAt + 0.6 * i, traceAt + 1 + 0.6 * i] } : {}),
    ...(c === 2 ? { label: { text: 'x²y = 2', x: 2.4 } } : {}),
  }));
  const PHI = Math.atan2(1, 4);                              // angle of grad f(1,2) = <4,1>
  const U_ANG = [[0.8, 1.15], [5.8, 1.15 + TAU], [19.5, 1.15 + TAU], [21.5, PHI + TAU], [23, PHI + TAU], [25, PHI + TAU + PI], [26, PHI + TAU + PI], [28, PHI + TAU + 1.5 * PI]];
  // gradient descent on f = x^2 + 3y^2 with step 0.14
  const GD = [[2.4, 1]];
  for (let i = 0; i < 7; i++) { const [x, y] = GD[GD.length - 1]; GD.push([r4(x - 0.14 * 2 * x), r4(y - 0.14 * 6 * y)]); }
  const ELL = [0.5, 1.5, 3, 5, 8.76];
  // sphere x^2+y^2+z^2 = 9 and the plane x + 2y + 2z = 9 through (1,2,2), spanned by unit vectors e1, e2
  const SPH = r => ({ type: 'psurface', x: `${r}*sin(u)*cos(v)`, y: `${r}*sin(u)*sin(v)`, z: `${r}*cos(u)`, u: [0, PI], v: [0, TAU] });
  const PLANE = { type: 'psurface', x: '1+0.8944u+0.2981v', y: '2-0.4472u+0.5963v', z: '2-0.7454v' };

  CJ.addFilm('gradient', {
    title: 'The gradient, in motion',
    scenes: [
      {
        title: 'The arrow that points uphill', kind: 'title', dur: 10,
        kicker: 'Calculus III · Lesson 4 · Film', heading: 'Gradient & Directional Derivatives', sub: 'The arrow that points uphill.',
        captions: [
          [0.4, R`Partial derivatives give the slope facing east or north. But you can face any direction.`],
          [5, R`Which way is steepest, and how steep is it? One vector answers both.`],
        ],
      },
      {
        title: 'One arrow for every slope', kind: '3d', dur: 31, range: 2.6, zScale: 1.3,
        camera: { yaw: -0.7, pitch: 0.62, zoom: 1.0, spin: 0.07 },
        keys: [{ at: 6.5, label: 'The gradient vector' }],
        captions: [
          [0, R`Here is a smooth hill. From any point on the floor you could face east, north, or anywhere in between.`],
          [6.5, R`Collect the two partials into one vector, the gradient: $\nabla f = \langle f_x,\, f_y\rangle$.`],
          [12.5, R`Draw it at points all over the floor. Every arrow points toward the summit: straight uphill.`],
          [19, R`The arrows are longest where the hill is steepest, and they shrink to nothing at the flat top.`],
          [25, R`With three variables, the same idea gives $\nabla f = \langle f_x,\, f_y,\, f_z\rangle$.`],
        ],
        items: [
          { type: 'surface', f: HILL2, domain: [-2.5, 2.5, -2.5, 2.5], n: 30, opacity: 0.5, grow: [0.6, 4] },
          { type: 'point3d', p: [1.2, -0.6, 0], color: 'white', at: 6.5 },
          { type: 'vector3d', from: [1.2, -0.6, 0], to: [0.468, -0.234, 0], color: 'amber', label: '∇f', trace: [7, 9], at: [6.5, 12.5] },
          { type: 'field3d', P: '-1.5x*e^(-(x^2+y^2)/2)', Q: '-1.5y*e^(-(x^2+y^2)/2)', R: '0', flat: true, extent: 2, step: 0.5, scale: 0.55, color: 'amber', trace: [12.8, 16], at: 12.5 },
          { type: 'tex', tex: R`\nabla f = \langle f_x,\, f_y \rangle`, pos: [0.5, 0.11], size: 'lg', at: 6.5 },
          { type: 'tex', tex: R`\nabla f = \langle f_x,\, f_y,\, f_z \rangle \;\text{ in 3D}`, pos: [0.5, 0.22], size: 'md', color: 'violet', at: 25 },
        ],
      },
      {
        title: 'Perpendicular to level curves', kind: '2d', dur: 31, view: [-0.3, 5.6, -0.4, 4.2], equal: true,
        captions: [
          [0, R`Now a contour map: level curves of $f(x,y) = x^2 y$, from $c = 0.5$ up to $c = 8$.`],
          [6.5, R`Take the point $(1,\,2)$, on the curve $x^2 y = 2$. There $\nabla f = \langle 2xy,\, x^2\rangle = \langle 4,\, 1\rangle$.`, 'Take the point 1, 2, on the curve x squared y equals 2. There the gradient, 2 x y comma x squared, is 4 comma 1.'],
          [13, R`Notice the angle. The gradient crosses the level curve at a right angle.`],
          [18, R`It has to. Along a level curve $f$ does not change, so all the climbing happens across the curves, never along them.`],
          [25, R`Its length, $|\nabla f| = \sqrt{17} \approx 4.12$, is the steepest slope available at that point.`, 'Its length, the square root of 17, about 4.12, is the steepest slope available at that point.'],
        ],
        items: [
          ...contourFns(0.6),
          { type: 'dot', x: 1, y: 2, color: 'white', at: 6.5 },
          { type: 'arrow', from: [1, 2], to: [5, 3], color: 'amber', trace: [8, 10], at: 7.5 },
          { type: 'label', text: '∇f = ⟨4, 1⟩', xy: [3.3, 3.15], color: 'amber', at: 10 },
          { type: 'line', from: [0.75, 3], to: [1.25, 1], color: 'white', width: 2, trace: [13.2, 14.5], at: 13 },
          { type: 'poly', points: [[1, 2], [1.2134, 2.0534], [1.2668, 1.84], [1.0534, 1.7866]], color: 'white', opacity: 0.12, at: 14.5 },
          { type: 'tex', tex: R`|\nabla f| = \sqrt{17} \approx 4.12`, pos: [0.72, 0.13], size: 'md', color: 'amber', at: 25 },
        ],
        questions: [{
          at: 30.5, type: 'mc', q: R`At a point where $\nabla f = \langle 3,\,-2\rangle$, which direction runs along the level curve through that point?`,
          choices: [R`$\langle 2,\, 3\rangle$`, R`$\langle 3,\,-2\rangle$`, R`$\langle -3,\, 2\rangle$`, R`$\langle 1,\, 1\rangle$`], answer: 0,
          explain: R`The level curve is perpendicular to the gradient, so its direction has zero dot product with $\langle 3,-2\rangle$: $3\cdot 2 + (-2)\cdot 3 = 0$.`,
        }],
      },
      {
        title: 'Directional derivatives', kind: '2d', dur: 34, view: [-0.3, 5.6, -0.4, 4.2], equal: true,
        keys: [{ at: 6, label: 'The directional derivative' }],
        captions: [
          [0, R`Now pick any unit vector $\mathbf{u}$: the direction you choose to face. Let it swing around the point.`],
          [6, R`The slope in that direction is the directional derivative, a dot product: $D_{\mathbf{u}} f = \nabla f \cdot \mathbf{u}$.`],
          [12.5, R`Since $\mathbf{u}$ has length $1$, that equals $|\nabla f| \cos\theta$, where $\theta$ is the angle between $\mathbf{u}$ and the gradient.`],
          [19.5, R`Facing along $\nabla f$, $\cos\theta = 1$: the steepest climb. Facing the opposite way, the steepest descent.`],
          [26, R`Facing along the level curve, $\theta$ is a right angle and the slope is zero. The partials are the cases $\mathbf{u} = \mathbf{i}$ and $\mathbf{u} = \mathbf{j}$.`],
        ],
        items: [
          ...contourFns(null),
          { type: 'dot', x: 1, y: 2, color: 'white' },
          { type: 'arrow', from: [1, 2], to: [5, 3], color: 'amber' },
          { type: 'arrow', from: [1, 2], to: ride(U_ANG, a => [1 + Math.cos(a), 2 + Math.sin(a)]), color: 'violet', at: 0.6 },
          { type: 'label', text: 'u', xy: ride(U_ANG, a => [1 + 1.3 * Math.cos(a) - 0.05, 2 + 1.3 * Math.sin(a)]), color: 'violet', at: 0.6 },
          { type: 'tex', tex: R`D_{\mathbf{u}} f = \nabla f\cdot\mathbf{u} = |\nabla f| \cos\theta`, pos: [0.5, 0.12], size: 'lg', at: 6 },
        ],
      },
      {
        title: 'Slope versus direction', kind: '2d', dur: 30, view: [-0.2, 6.6, -5.2, 6.6], piX: true,
        captions: [
          [0, R`Write $\mathbf{u} = \langle\cos\varphi,\, \sin\varphi\rangle$. At $(1,\,2)$ the slope is $\nabla f\cdot\mathbf{u} = 4\cos\varphi + \sin\varphi$.`],
          [7, R`Sweep through every direction. The slope rises, peaks, falls through zero, and bottoms out.`],
          [13, R`The peak is $\sqrt{17} \approx 4.12$, exactly $|\nabla f|$, at the angle of $\langle 4,\, 1\rangle$.`, 'The peak is root 17, about 4.12: exactly the length of the gradient, reached at the angle of 4, 1.'],
          [19, R`The bottom is $-\sqrt{17}$, facing straight downhill along $-\nabla f$.`],
          [24, R`The zeros sit a quarter turn from the peak: the two directions along the level curve.`],
        ],
        items: [
          { type: 'fn', f: '4cos(x)+sin(x)', from: 0, to: TAU, trace: [7.3, 12.5] },
          { type: 'dot', f: '4cos(x)+sin(x)', x: { k: [[7.3, 0.01], [12.5, 6.27], [13.8, PHI], [19, PHI], [20.5, PHI + PI], [24, PHI + PI], [25.5, PI - Math.atan(4)], [27, PI - Math.atan(4)], [28.3, TAU - Math.atan(4)]] }, color: 'amber', coords: true, at: 7.3 },
          { type: 'hline', y: Math.sqrt(17), color: 'amber', at: 13 },
          { type: 'hline', y: -Math.sqrt(17), color: 'violet', at: 19 },
          { type: 'tex', tex: R`D_{\mathbf{u}} f = 4\cos\varphi + \sin\varphi`, pos: [0.5, 0.1], size: 'lg', at: 0.6 },
        ],
        questions: [{
          at: 29.5, type: 'mc', q: R`At a point where $|\nabla f| = 5$, which of these slopes is impossible, whatever direction you face?`,
          choices: [R`$6$`, R`$5$`, R`$0$`, R`$-5$`], answer: 0,
          explain: R`$D_{\mathbf{u}} f = |\nabla f| \cos\theta$ always lies between $-5$ and $5$. A slope of $6$ would need $\cos\theta > 1$.`,
        }],
      },
      {
        title: 'A slope in a chosen direction', kind: 'board', dur: 31, heading: 'Worked example: a directional derivative',
        lines: [
          [1, R`f = x^2 y, \qquad \nabla f = \langle 2xy,\, x^2\rangle, \qquad \nabla f(1,2) = \langle 4,\, 1\rangle`, 'gradient at the point'],
          [6.5, R`\mathbf{u} = \dfrac{\langle 3,\, 4\rangle}{5} = \left\langle \dfrac{3}{5},\, \dfrac{4}{5} \right\rangle`, 'normalize first'],
          [13.5, R`D_{\mathbf{u}} f = 4\cdot\dfrac{3}{5} + 1\cdot\dfrac{4}{5} = \dfrac{16}{5} = 3.2`, 'dot product'],
          [18.5, R`\max D_{\mathbf{u}} f = |\nabla f| = \sqrt{17} \approx 4.12`, 'facing along ⟨4, 1⟩'],
        ],
        captions: [
          [0, R`Worked example: the slope of $f = x^2 y$ at $(1,\,2)$, facing the direction $\langle 3,\, 4\rangle$.`],
          [6.5, R`First make the direction a unit vector. $\langle 3,\, 4\rangle$ has length $5$, so divide by $5$. Skipping this is the most common mistake.`],
          [13.5, R`Then dot with the gradient: $D_{\mathbf{u}} f = \dfrac{16}{5} = 3.2$.`],
          [18.5, R`The steepest slope here is $|\nabla f| = \sqrt{17}$, facing along $\langle 4,\, 1\rangle$. Every other direction gives less.`, 'The steepest slope here is the length of the gradient, root 17, facing along 4, 1. Every other direction gives less.'],
          [26, R`Now you try one.`],
        ],
        questions: [{
          at: 30.5, type: 'num', q: R`For $f(x,y) = xy$, find the directional derivative at $(2,\,1)$ in the direction of $\langle 1,\, 1\rangle$.`, answer: '3/sqrt(2)',
          explain: R`$\nabla f = \langle y,\, x\rangle = \langle 1,\, 2\rangle$. Normalize: $\mathbf{u} = \dfrac{1}{\sqrt2}\langle 1,\, 1\rangle$. So $D_{\mathbf{u}} f = \dfrac{1 + 2}{\sqrt2} = \dfrac{3}{\sqrt2} \approx 2.12$.`,
        }],
      },
      {
        title: 'Downhill, step by step', kind: '2d', dur: 27, view: [-3.4, 3.4, -2.7, 2.7], equal: true,
        captions: [
          [0, R`Flip the gradient around: $-\nabla f$ points straight downhill. That one fact powers modern machine learning.`],
          [6.5, R`Gradient descent: from where you stand, take a small step $-\eta\,\nabla f$, then recompute and repeat.`, 'Gradient descent: from where you stand, take a small step against the gradient, then recompute and repeat.'],
          [13, R`Each step leaves its contour at a right angle and heads for the bottom of the bowl $f = x^2 + 3y^2$.`],
          [19.5, R`Cauchy proposed this method of steepest descent in 1847. Today it trains neural networks with millions of variables.`],
        ],
        items: [
          ...ELL.map((c, i) => ({ type: 'param', x: `${r4(Math.sqrt(c))}*cos(t)`, y: `${r4(Math.sqrt(c / 3))}*sin(t)`, t: [0, TAU], color: i === ELL.length - 1 ? 'u' : 'muted', width: i === ELL.length - 1 ? 2.2 : 1.5, trace: [0.6 + 0.5 * i, 1.6 + 0.5 * i] })),
          { type: 'dot', x: 0, y: 0, color: 'muted', at: 3 },
          { type: 'dot', x: GD[0][0], y: GD[0][1], color: 'white', at: 6.5 },
          ...GD.slice(0, -1).map((p, i) => ({ type: 'arrow', from: p, to: GD[i + 1], color: 'amber', width: 2.2, trace: [7.5 + 1.4 * i, 8.4 + 1.4 * i], at: 7.5 + 1.4 * i })),
          { type: 'tex', tex: R`\mathbf{x}_{k+1} = \mathbf{x}_k - \eta\,\nabla f(\mathbf{x}_k)`, pos: [0.5, 0.1], size: 'md', at: 6.5 },
        ],
      },
      {
        title: 'Tangent planes to level surfaces', kind: '3d', dur: 34.5, range: 3.5,
        camera: { yaw: -0.45, pitch: 0.3, zoom: 0.85, spin: 0.06 },
        captions: [
          [0, R`Gradients work one dimension up, on level surfaces $F(x,y,z) = k$, like this sphere $x^2 + y^2 + z^2 = 9$.`],
          [7, R`At $(1,\,2,\,2)$, $\nabla F = \langle 2x,\, 2y,\, 2z\rangle = \langle 2,\, 4,\, 4\rangle$, drawn here at a third of its length.`, 'At 1, 2, 2, the gradient of F, 2x, 2y, 2z, is 2, 4, 4. It is drawn here at a third of its length.'],
          [14, R`It sticks straight out of the surface, so it is a ready-made normal vector for the tangent plane.`],
          [19.5, R`$F_x(x-x_0) + F_y(y-y_0) + F_z(z-z_0) = 0$ gives $2(x-1) + 4(y-2) + 4(z-2) = 0$, or $x + 2y + 2z = 9$.`, 'Use the gradient as the normal: 2 times x minus 1, plus 4 times y minus 2, plus 4 times z minus 2, equals zero. That simplifies to x plus 2 y plus 2 z equals 9.'],
          [29, R`No need to solve for $z$. This handles spheres, ellipsoids, and any implicit surface.`],
        ],
        items: [
          { ...SPH(3), opacity: 0.3, grow: [0.6, 4.5] },
          { type: 'point3d', p: [1, 2, 2], color: 'white', at: 7 },
          { type: 'vector3d', from: [1, 2, 2], to: [1.6667, 3.3333, 3.3333], color: 'amber', label: '∇F', trace: [7.5, 9.5], at: 7 },
          { ...PLANE, u: [-1.4, 1.4], v: [-1.4, 1.4], n: 10, color: 'amber', opacity: 0.45, grow: [14.5, 17], at: 14 },
          { type: 'tex', tex: R`F_x(x-x_0) + F_y(y-y_0) + F_z(z-z_0) = 0`, pos: [0.5, 0.09], size: 'lg', at: 19.5 },
          { type: 'tex', tex: R`x + 2y + 2z = 9`, pos: [0.5, 0.19], size: 'md', color: 'amber', at: 23 },
        ],
        questions: [{
          at: 34, type: 'mc', q: R`What is the tangent plane to the sphere $x^2 + y^2 + z^2 = 9$ at $(2,\,1,\,2)$?`,
          choices: [R`$2x + y + 2z = 9$`, R`$x + 2y + 2z = 9$`, R`$2x + y + 2z = 0$`, R`$4x + 2y + 4z = 9$`], answer: 0,
          explain: R`$\nabla F = \langle 4,\, 2,\, 4\rangle$, so $4(x-2) + 2(y-1) + 4(z-2) = 0$, which simplifies to $2x + y + 2z = 9$.`,
        }],
      },
      {
        title: 'Critical points', kind: '3d', dur: 37, range: 2.4, zScale: 0.55,
        camera: { yaw: -0.5, pitch: 0.45, zoom: 1.0, spin: 0.05 },
        captions: [
          [0, R`At the top of a smooth hill the ground is flat in every direction, so $\nabla f = \mathbf{0}$. Such points are critical points.`],
          [7, R`Here is $f(x,y) = x^3 - 3x + y^2$. Setting $f_x = 3x^2 - 3 = 0$ and $f_y = 2y = 0$ gives $(1,\,0)$ and $(-1,\,0)$.`, 'Here f is x cubed minus 3x plus y squared. Setting f x, 3 x squared minus 3, and f y, 2y, both to zero gives the points 1, 0 and minus 1, 0.'],
          [16.5, R`At $(1,\,0)$ the tangent plane is flat, and the surface curves up on every side: a local minimum, $f = -2$.`],
          [23.5, R`At $(-1,\,0)$ the plane is flat too. But along $x$ the surface curves down, and along $y$ it curves up.`],
          [30.5, R`Up one way, down the other, like a mountain pass. That is a saddle point: neither a max nor a min.`],
        ],
        items: [
          { type: 'surface', f: 'x^3-3x+y^2', domain: [-2, 2, -1.5, 1.5], n: 30, opacity: 0.75, grow: [0.6, 4] },
          { type: 'tex', tex: R`f_x = 3x^2 - 3, \qquad f_y = 2y`, pos: [0.5, 0.12], size: 'md', at: [7, 16.5] },
          { type: 'point3d', p: [1, 0, -2], color: 'amber', at: 16.5 },
          { type: 'surface', f: '-2', domain: [0.6, 1.4, -0.4, 0.4], n: 4, color: 'amber', opacity: 0.6, at: 17 },
          { type: 'tex', tex: R`\text{min}`, xyz: [1, 0.9, -2], size: 'sm', color: 'amber', at: [18, 30] },
          { type: 'point3d', p: [-1, 0, 2], color: 'violet', at: 23.5 },
          { type: 'surface', f: '2', domain: [-1.4, -0.6, -0.4, 0.4], n: 4, color: 'violet', opacity: 0.6, at: 24 },
          { type: 'curve3d', x: 't', y: '0', z: 't^3-3t', t: [-1.9, -0.1], color: 'red', trace: [25, 27] },
          { type: 'curve3d', x: '-1', y: 't', z: '2+t^2', t: [-1.4, 1.4], color: 'good', trace: [27.5, 29.5] },
          { type: 'tex', tex: R`\text{saddle}`, xyz: [-1, 0.9, 3.2], size: 'sm', color: 'violet', at: 30.5 },
        ],
      },
      {
        title: 'The second derivative test', kind: 'board', dur: 42, heading: 'Second derivative test',
        keys: [{ at: 0, label: 'The second derivative test' }],
        lines: [
          [1, R`D = f_{xx}f_{yy} - f_{xy}^2`, 'at the critical point'],
          [7, R`D > 0,\;\; f_{xx} > 0 \;\Rightarrow\; \text{local min}`, 'bowl'],
          [12, R`D > 0,\;\; f_{xx} < 0 \;\Rightarrow\; \text{local max}`, 'dome'],
          [16.5, R`D < 0 \;\Rightarrow\; \text{saddle}, \qquad D = 0 \;\Rightarrow\; \text{inconclusive}`, ''],
          [22.5, R`f_{xx} = 6x, \;\; f_{yy} = 2, \;\; f_{xy} = 0 \;\Rightarrow\; D = 12x`, 'for x³ − 3x + y²'],
          [28.5, R`D(1,0) = 12 \;\Rightarrow\; \text{min}, \qquad D(-1,0) = -12 \;\Rightarrow\; \text{saddle}`, 'matches the picture'],
        ],
        captions: [
          [0, R`To classify a critical point, build the discriminant $D = f_{xx}f_{yy} - f_{xy}^2$ from the second partials there.`, 'To classify a critical point, compute the discriminant D: f x x times f y y, minus f x y squared, using the second partials there.'],
          [7, R`If $D > 0$ and $f_{xx} > 0$, the surface curves up in every direction: a local minimum.`, 'If D is positive and f x x is positive, the surface curves up in every direction: a local minimum.'],
          [12, R`If $D > 0$ and $f_{xx} < 0$, it curves down: a local maximum.`, 'If D is positive and f x x is negative, it curves down: a local maximum.'],
          [16.5, R`If $D < 0$, the curvature disagrees between directions: a saddle. If $D = 0$, the test says nothing.`, 'If D is negative, the curvature disagrees between directions: a saddle. If D is zero, the test says nothing.'],
          [22.5, R`For our surface, $f_{xx} = 6x$, $f_{yy} = 2$ and $f_{xy} = 0$, so $D = 12x$.`],
          [28.5, R`At $(1,\,0)$, $D = 12$ with $f_{xx} > 0$: a minimum. At $(-1,\,0)$, $D = -12$: a saddle. Just as we saw.`, 'At 1, 0, D is 12 and f x x is positive: a minimum. At minus 1, 0, D is minus 12: a saddle. Just as we saw.'],
          [35.5, R`On a closed, bounded region, also check the boundary, then compare values to find the absolute extremes.`],
        ],
        questions: [{
          at: 41.5, type: 'mc', q: R`At a critical point, $f_{xx} = 2$, $f_{yy} = -3$ and $f_{xy} = 1$. What kind of point is it?`,
          choices: ['A saddle point', 'A local minimum', 'A local maximum', 'The test is inconclusive'], answer: 0,
          explain: R`$D = (2)(-3) - 1^2 = -7 < 0$, so it is a saddle, whatever the sign of $f_{xx}$.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 24, heading: 'What to remember',
        lines: [
          [0.8, R`\nabla f = \langle f_x,\, f_y\rangle`, 'steepest ascent'],
          [4.5, R`D_{\mathbf{u}} f = \nabla f\cdot\mathbf{u}`, 'u a unit vector'],
          [8, R`\nabla f \perp \text{level curves and surfaces}`, 'a ready-made normal'],
          [12, R`\nabla f = \mathbf{0}, \qquad D = f_{xx}f_{yy} - f_{xy}^2`, 'find, then classify'],
        ],
        captions: [
          [0, R`The gradient points in the direction of steepest ascent, and its length is that steepest slope.`],
          [4.5, R`Dot it with a unit vector to get the slope in any direction.`],
          [8, R`It is perpendicular to level curves and level surfaces, which makes tangent planes easy.`],
          [12, R`Critical points have $\nabla f = \mathbf{0}$, and the discriminant $D$ sorts them into minima, maxima and saddles.`],
          [18, R`Next: what if you can't roam freely and must stay on a curve? Lagrange multipliers.`],
        ],
      },
    ],
  });

  /* ===================================================================== */
  /* Lagrange Multipliers                                                   */
  /* ===================================================================== */
  const LVL = [0.5, 1, 1.5, 2, 2.5];
  const ellipse = (c, extra) => ({ type: 'param', x: `${r4(Math.sqrt(c))}*cos(t)`, y: `${r4(Math.sqrt(c / 2))}*sin(t)`, t: [0, TAU], color: 'muted', width: 1.5, ...extra });
  const LG_WALK = [[6.5, -1.35], [12.5, -0.35], [13.8, 0], [20.5, 0], [22.5, PI / 2]];
  const LG_ARROWS = [[6, 0.7], [12, 1.25], [13.5, 1.25], [15.5, 0], [17, 0], [19.5, PI / 2]];
  const LIFT_S = [[19, 0], [26, TAU]];
  const RECT_X = [[12.5, 3], [15.5, 16], [18.5, 6], [20.5, 10]];
  const PLANE3 = { type: 'psurface', x: '1+0.8944u+0.2981v', y: '2-0.4472u+0.5963v', z: '2-0.7454v' };

  CJ.addFilm('lagrange', {
    title: 'Lagrange multipliers, in motion',
    scenes: [
      {
        title: 'On a leash', kind: 'title', dur: 11,
        kicker: 'Calculus III · Lesson 5 · Film', heading: 'Lagrange Multipliers', sub: 'Optimizing when you are on a leash.',
        captions: [
          [0.4, R`Real optimization problems come with strings attached: a fixed length of fence, a fixed budget, a rim you must stay on.`],
          [6.2, R`You are not free to roam the whole landscape. You must walk along a constraint.`],
        ],
      },
      {
        title: 'Walking the constraint', kind: '3d', dur: 33, range: 2, zScale: 0.8,
        camera: { yaw: -0.8, pitch: 0.5, zoom: 1.0, spin: 0.06 },
        captions: [
          [0, R`Here is $f(x,y) = x^2 + 2y^2$, an oval bowl. Left free, its lowest point is the origin.`],
          [6.5, R`Now add a leash: you must stay on the unit circle $x^2 + y^2 = 1$ on the floor.`],
          [12, R`Lift the circle onto the surface. This is the path you are allowed to walk, at heights $f = 1 + \sin^2 t$.`],
          [19, R`Walk it. The height rises to $2$ above $(0,\,\pm1)$ and falls to $1$ above $(\pm1,\,0)$.`],
          [26, R`On the constraint, the max of $f$ is $2$ and the min is $1$. Now we need a way to find them without the picture.`],
        ],
        items: [
          { type: 'psurface', x: 'u*cos(v)', y: 'u*sin(v)', z: 'u^2*(cos(v)^2+2sin(v)^2)', u: [0, 1.3], v: [0, TAU], n: 28, opacity: 0.32, grow: [0.6, 4] },
          { type: 'curve3d', x: 'cos(t)', y: 'sin(t)', z: '0', t: [0, TAU], color: 'blue', trace: [7, 10.5], at: 6.5 },
          { type: 'curve3d', x: 'cos(t)', y: 'sin(t)', z: '1+sin(t)^2', t: [0, TAU], color: 'amber', trace: [12.5, 16], at: 12 },
          { type: 'point3d', p: ride(LIFT_S, s => [Math.cos(s), Math.sin(s), 1 + Math.sin(s) ** 2]), color: 'white', drop: true, at: [19, 26.5] },
          { type: 'point3d', p: [0, 1, 2], color: 'good', label: 'max 2', at: 26 },
          { type: 'point3d', p: [0, -1, 2], color: 'good', at: 26 },
          { type: 'point3d', p: [1, 0, 1], color: 'red', label: 'min 1', at: 26 },
          { type: 'point3d', p: [-1, 0, 1], color: 'red', at: 26 },
        ],
      },
      {
        title: 'The picture that explains everything', kind: '2d', dur: 33, view: [-2.4, 2.4, -1.8, 2.4], equal: true,
        keys: [{ at: 27, label: 'Tangency at the optimum' }],
        captions: [
          [0, R`From above: the level curves of $f$ are the ellipses $x^2 + 2y^2 = c$, and the constraint is the unit circle.`],
          [6.5, R`Walk the circle. While you cross level curves, the value of $f$ is changing, so you can't be at a max or min.`],
          [13, R`At $(1,\,0)$ you stop crossing. The circle just touches the ellipse $f = 1$, tangent to it: the constrained minimum.`],
          [20.5, R`At $(0,\,1)$ it touches the ellipse $f = 2$ from inside: the constrained maximum.`],
          [27, R`At a constrained max or min, the constraint curve is tangent to a level curve of $f$.`],
        ],
        items: [
          ...LVL.map((c, i) => ellipse(c, { trace: [0.6 + 0.5 * i, 1.6 + 0.5 * i] })),
          { type: 'circle', c: [0, 0], r: 1, color: 'u', trace: [2, 4] },
          ellipse(1, { color: 'amber', width: 2.4, at: 13 }),
          ellipse(2, { color: 'good', width: 2.4, at: 20.5 }),
          { type: 'dot', x: ride(LG_WALK, a => Math.cos(a)), y: ride(LG_WALK, a => Math.sin(a)), color: 'white', at: 6.5 },
          { type: 'label', text: 'f = 1', xy: [1.12, -0.25], color: 'amber', at: 13.5 },
          { type: 'label', text: 'f = 2', xy: [0.12, 1.22], color: 'good', at: 21 },
        ],
        questions: [{
          at: 32.5, type: 'mc', q: R`Walking along a constraint curve, you cross the level curves of $f$ at a point $P$ instead of touching one. What can you conclude?`,
          choices: [R`$f$ has no constrained max or min at $P$`, R`$f$ has a constrained max at $P$`, R`$f$ has a constrained min at $P$`, R`$\nabla f = \mathbf{0}$ at $P$`], answer: 0,
          explain: R`Crossing level curves means $f$ is still increasing one way along the constraint and decreasing the other, so $P$ cannot be a constrained max or min.`,
        }],
      },
      {
        title: 'Parallel gradients', kind: '2d', dur: 34, view: [-2.4, 2.4, -1.8, 2.4], equal: true,
        keys: [{ at: 21, label: 'The Lagrange condition' }],
        captions: [
          [0, R`Tangent curves share a normal direction. And normals to level curves are gradients.`],
          [5.5, R`So watch two arrows as we walk, each at a quarter of its length: $\nabla f = \langle 2x,\, 4y\rangle$ in amber, $\nabla g = \langle 2x,\, 2y\rangle$ in violet.`],
          [13.5, R`Most of the time they point different ways. At $(1,\,0)$ they line up, and coincide, so $\lambda = 1$ there. At $(0,\,1)$ they line up again.`],
          [21, R`That is the Lagrange condition: $\nabla f = \lambda\,\nabla g$, together with the constraint $g(x,y) = c$.`],
          [27.5, R`The number $\lambda$ is the Lagrange multiplier, from Lagrange's 1788 book on mechanics, which has not a single diagram.`],
        ],
        items: [
          ...LVL.map(c => ellipse(c)),
          { type: 'circle', c: [0, 0], r: 1, color: 'u' },
          { type: 'dot', x: ride(LG_ARROWS, a => Math.cos(a)), y: ride(LG_ARROWS, a => Math.sin(a)), color: 'white', at: 5.5 },
          { type: 'arrow', from: ride(LG_ARROWS, a => [Math.cos(a), Math.sin(a)]), to: ride(LG_ARROWS, a => [1.5 * Math.cos(a), 1.5 * Math.sin(a)]), color: 'violet', width: 4, at: 6 },
          { type: 'arrow', from: ride(LG_ARROWS, a => [Math.cos(a), Math.sin(a)]), to: ride(LG_ARROWS, a => [1.5 * Math.cos(a), 2 * Math.sin(a)]), color: 'amber', width: 2.2, at: 6 },
          { type: 'tex', tex: R`\nabla f = \lambda\,\nabla g, \qquad g(x,y) = c`, pos: [0.76, 0.3], size: 'lg', at: 21 },
        ],
        questions: [{
          at: 33.5, type: 'num', q: R`At the constrained maximum $(0,\,1)$, $\nabla f = \langle 0,\, 4\rangle$ and $\nabla g = \langle 0,\, 2\rangle$. What is $\lambda$?`, answer: '2',
          explain: R`$\nabla f = \lambda\,\nabla g$ means $\langle 0, 4\rangle = \lambda\langle 0, 2\rangle$, so $\lambda = 2$.`,
        }],
      },
      {
        title: 'Solving the system', kind: 'board', dur: 35, heading: 'Worked example: extremes on a circle',
        lines: [
          [1, R`f_x = \lambda g_x, \qquad f_y = \lambda g_y, \qquad g = c`, 'three equations, three unknowns'],
          [7.5, R`2x = 2\lambda x, \qquad 4y = 2\lambda y, \qquad x^2 + y^2 = 1`, 'for f = x² + 2y²'],
          [13, R`x\,(1 - \lambda) = 0 \;\Rightarrow\; x = 0 \;\text{ or }\; \lambda = 1`, 'factor, never cancel'],
          [19.5, R`x = 0:\; y = \pm 1,\; f = 2 \qquad \lambda = 1:\; y = 0,\; x = \pm 1,\; f = 1`, 'every candidate'],
          [28, R`\max f = 2 \text{ at } (0,\pm1), \qquad \min f = 1 \text{ at } (\pm1,\, 0)`, 'compare'],
        ],
        captions: [
          [0, R`Written out, $\nabla f = \lambda\,\nabla g$ is a system: $f_x = \lambda g_x$ and $f_y = \lambda g_y$, plus the constraint.`, 'Written out, del f equals lambda del g is a system: f x equals lambda g x, and f y equals lambda g y, plus the constraint.'],
          [7.5, R`For our example: $2x = 2\lambda x$, $4y = 2\lambda y$, and $x^2 + y^2 = 1$.`],
          [13, R`Don't cancel the $x$. Factor instead: $x = 0$ or $\lambda = 1$. Cancelling would throw away solutions.`],
          [19.5, R`If $x = 0$, then $y = \pm 1$ and $f = 2$. If $\lambda = 1$, the second equation forces $y = 0$, so $x = \pm 1$ and $f = 1$.`],
          [28, R`Evaluate $f$ at every candidate and compare: the max is $2$, the min is $1$, as the picture showed.`],
        ],
      },
      {
        title: 'The best rectangle', kind: '2d', dur: 33, view: [-2, 23, -2, 22], equal: true,
        captions: [
          [0, R`A classic: fence a rectangle with $40$ m of fence and make its area as large as possible.`],
          [5.5, R`With sides $x$ and $y$, maximize $f = xy$ subject to $2x + 2y = 40$. The constraint is the line $x + y = 20$.`],
          [12.5, R`Put the far corner of the rectangle on that line and slide it. The area changes as the corner crosses the level curves $xy = c$.`],
          [20.5, R`The best corner is where the line touches a level curve: $(10,\,10)$, on the curve $xy = 100$.`],
          [27, R`So the best rectangle is a $10 \times 10$ square, with area $100\ \text{m}^2$.`],
        ],
        items: [
          ...[36, 64, 144].map(c => ({ type: 'fn', f: `${c}/x`, from: 1, to: 23, color: 'muted', width: 1.5, trace: [0.8, 3] })),
          { type: 'fn', f: '100/x', from: 1, to: 23, color: 'muted', width: 1.5, trace: [0.8, 3], at: [0, 21] },
          { type: 'fn', f: '100/x', from: 1, to: 23, color: 'amber', width: 2.4, at: 20.5, label: { text: 'xy = 100', x: 15 } },
          { type: 'fn', f: '20-x', from: 0, to: 20, color: 'u', trace: [6, 8.5], at: 5.5 },
          { type: 'poly', points: ride(RECT_X, x => [[0, 0], [x, 0], [x, 20 - x], [0, 20 - x]]), color: 'violet', opacity: 0.18, at: 12.5 },
          { type: 'dot', f: '20-x', x: { k: RECT_X }, color: 'white', coords: true, at: 12.5 },
          { type: 'tex', tex: R`f = xy, \qquad 2x + 2y = 40`, pos: [0.74, 0.16], size: 'md', at: 5.5 },
        ],
      },
      {
        title: 'The rectangle, worked', kind: 'board', dur: 27, heading: 'Worked example: the best rectangle',
        lines: [
          [1, R`\nabla f = \langle y,\, x\rangle, \qquad \nabla g = \langle 2,\, 2\rangle`, 'gradients'],
          [5.5, R`y = 2\lambda, \qquad x = 2\lambda \;\Rightarrow\; x = y`, 'Lagrange equations'],
          [10.5, R`2x + 2y = 40 \;\Rightarrow\; 4x = 40 \;\Rightarrow\; x = y = 10`, 'constraint'],
          [15, R`A = 100, \qquad \lambda = 5`, 'a square'],
        ],
        captions: [
          [0, R`Now the algebra. $\nabla f = \langle y,\, x\rangle$ and $\nabla g = \langle 2,\, 2\rangle$.`],
          [5.5, R`Matching components: $y = 2\lambda$ and $x = 2\lambda$. So $x = y$, whatever $\lambda$ is.`],
          [10.5, R`The constraint finishes it: $4x = 40$, so $x = y = 10$.`],
          [15, R`The area is $100$, and the multiplier is $\lambda = 5$. Hold on to that $5$.`],
          [20.5, R`Your turn: a field beside a river, fenced on only three sides.`],
        ],
        questions: [{
          at: 26.5, type: 'num', q: R`A field beside a river is fenced on three sides: two sides of length $x$ and one of length $y$, with $2x + y = 20$. What is the largest area $xy$?`, answer: '50',
          explain: R`$\nabla f = \langle y,\, x\rangle = \lambda\langle 2,\, 1\rangle$, so $y = 2\lambda$ and $x = \lambda$, giving $y = 2x$. Then $4x = 20$: $x = 5$, $y = 10$, area $50$.`,
        }],
      },
      {
        title: 'What λ means', kind: '2d', dur: 34, view: [-2, 25, -2, 24], equal: true,
        keys: [{ at: 20.5, label: 'What lambda measures' }],
        captions: [
          [0, R`The multiplier has a meaning. Give yourself a little more fence and watch the best area.`],
          [5.5, R`As the perimeter grows from $40$ to $44$, the constraint line slides outward and the best square grows from $10$ to $11$ on a side.`],
          [13.5, R`The best area goes from $100$ to $121$: about $5$ square meters for each extra meter of fence, at first.`],
          [20.5, R`That rate is $\lambda$. In general $\lambda \approx \dfrac{df^*}{dc}$: how fast the best value changes as the constraint relaxes.`, 'That rate is lambda. In general, lambda is approximately d f star by d c: how fast the best value changes as the constraint relaxes.'],
          [28, R`Economists call $\lambda$ a shadow price: what one more unit of the limited resource is worth.`],
        ],
        items: [
          { type: 'fn', f: '20-x', from: 0, to: 20, color: 'muted', dash: [6, 6], width: 1.5, at: 6 },
          { type: 'fn', f: '100/x', from: 1, to: 25, color: 'muted', dash: [6, 6], width: 1.5, at: 6 },
          { type: 'fn', f: 'P/2-x', params: { P: { from: 40, to: 44, t: [6, 12] } }, from: 0, to: 22, color: 'u' },
          { type: 'fn', f: '(P/4)^2/x', params: { P: { from: 40, to: 44, t: [6, 12] } }, from: 1, to: 25, color: 'amber' },
          { type: 'poly', points: { from: [[0, 0], [10, 0], [10, 10], [0, 10]], to: [[0, 0], [11, 0], [11, 11], [0, 11]], t: [6, 12] }, color: 'violet', opacity: 0.18 },
          { type: 'dot', f: 'x', x: { from: 10, to: 11, t: [6, 12] }, color: 'white', coords: true },
          { type: 'tex', tex: R`A^* = 100 \;\to\; 121`, pos: [0.74, 0.16], size: 'md', color: 'amber', at: 13.5 },
          { type: 'tex', tex: R`\lambda \approx \dfrac{df^*}{dc}`, pos: [0.74, 0.32], size: 'lg', at: 20.5 },
        ],
        questions: [{
          at: 33.5, type: 'num', q: R`With $60$ m of fence, the best rectangle is $15 \times 15$. What is $\lambda$ there?`, answer: '7.5',
          explain: R`From $y = 2\lambda$: $\lambda = \dfrac{15}{2} = 7.5$. Check: the best area is $\left(\dfrac{P}{4}\right)^2$, whose rate of change is $\dfrac{P}{8} = 7.5$ at $P = 60$.`,
        }],
      },
      {
        title: 'Three variables and beyond', kind: '3d', dur: 33, range: 3.5,
        camera: { yaw: -0.35, pitch: 0.32, zoom: 0.85, spin: 0.06 },
        captions: [
          [0, R`Nothing changes in three variables. Find the point on the plane $x + 2y + 2z = 9$ closest to the origin.`],
          [6.5, R`Minimize the squared distance $f = x^2 + y^2 + z^2$ instead: same minimizer, no square roots.`],
          [12.5, R`The level surfaces of $f$ are spheres around the origin. Let them grow until one first touches the plane.`],
          [19, R`It touches at $(1,\,2,\,2)$, radius $3$. Sphere and plane are tangent there, so their normals line up: $\nabla f = \lambda\,\nabla g$.`],
          [27, R`With two constraints $g = c$ and $h = k$, use two multipliers: $\nabla f = \lambda\,\nabla g + \mu\,\nabla h$.`],
        ],
        items: [
          { ...PLANE3, u: [-2.4, 2.4], v: [-2.4, 2.4], n: 12, color: 'amber', opacity: 0.32, grow: [0.8, 3.5] },
          { type: 'point3d', p: [0, 0, 0], color: 'white', at: 0.6 },
          { ...SPH(1), color: 'blue', opacity: 0.3, grow: [13, 14.2], at: [12.8, 19.5] },
          { ...SPH(2), color: 'blue', opacity: 0.25, grow: [14.5, 15.8], at: [14.3, 19.5] },
          { ...SPH(3), color: 'blue', opacity: 0.25, grow: [16, 18], at: 15.8 },
          { type: 'point3d', p: [1, 2, 2], color: 'amber', label: '(1, 2, 2)', at: 18.5 },
          { type: 'vector3d', from: [0, 0, 0], to: [1, 2, 2], color: 'violet', trace: [19.5, 21], at: 19 },
          { type: 'tex', tex: R`\nabla f = \lambda\,\nabla g + \mu\,\nabla h`, pos: [0.5, 0.1], size: 'md', at: 27 },
        ],
      },
      {
        title: 'Distance, worked', kind: 'board', dur: 33, heading: 'Worked example: closest point on a plane',
        lines: [
          [1, R`f = x^2 + y^2 + z^2, \qquad g = x + 2y + 2z = 9`, 'squared distance'],
          [5.5, R`\langle 2x,\, 2y,\, 2z\rangle = \lambda\,\langle 1,\, 2,\, 2\rangle`, '∇f = λ∇g'],
          [11, R`(x,\, y,\, z) = s\,\langle 1,\, 2,\, 2\rangle, \qquad s = \dfrac{\lambda}{2}`, 'along the normal'],
          [17, R`s + 4s + 4s = 9 \;\Rightarrow\; s = 1 \;\Rightarrow\; (1,\, 2,\, 2)`, 'constraint'],
          [22, R`\text{distance} = \sqrt{1 + 4 + 4} = 3`, 'done'],
        ],
        captions: [
          [0, R`The algebra: minimize $x^2 + y^2 + z^2$ subject to $x + 2y + 2z = 9$.`],
          [5.5, R`Three Lagrange equations: $\langle 2x,\, 2y,\, 2z\rangle = \lambda\,\langle 1,\, 2,\, 2\rangle$.`],
          [11, R`So the point is a multiple of the plane's normal $\langle 1,\, 2,\, 2\rangle$: straight out from the origin.`, "So the point is a multiple of the plane's normal, 1, 2, 2: straight out from the origin."],
          [17, R`Put it into the constraint: $9s = 9$, so $s = 1$ and the point is $(1,\,2,\,2)$.`],
          [22, R`The distance is $3$. The point-to-plane formula agrees: $\dfrac{9}{|\langle 1,2,2\rangle|} = \dfrac{9}{3} = 3$.`, 'The distance is 3. The point-to-plane formula agrees: 9 over the length of 1, 2, 2, which is 9 over 3.'],
          [28.5, R`One for you.`],
        ],
        questions: [{
          at: 32.5, type: 'num', q: R`Find the distance from the origin to the plane $2x + y + 2z = 6$.`, answer: '2',
          explain: R`The closest point is $s\langle 2,\, 1,\, 2\rangle$ with $4s + s + 4s = 6$, so $s = \dfrac{2}{3}$: the point $\left(\dfrac{4}{3}, \dfrac{2}{3}, \dfrac{4}{3}\right)$, at distance $\dfrac{2}{3}\cdot 3 = 2$.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 25, heading: 'What to remember',
        lines: [
          [0.8, R`\nabla f = \lambda\,\nabla g, \qquad g = c`, 'parallel gradients'],
          [5.5, R`\text{solve, then compare } f \text{ at every candidate}`, 'factor, never cancel'],
          [10, R`\lambda \approx \dfrac{df^*}{dc}`, 'the shadow price'],
          [14.5, R`\nabla f = \lambda\,\nabla g + \mu\,\nabla h`, 'one multiplier per constraint'],
        ],
        captions: [
          [0, R`At a constrained max or min, the constraint is tangent to a level curve, so the gradients are parallel.`],
          [5.5, R`Solve the system, factor instead of cancelling, and compare $f$ at every candidate.`],
          [10, R`The multiplier $\lambda$ measures how fast the best value improves as the constraint relaxes.`],
          [14.5, R`More variables or more constraints change nothing essential: one multiplier per constraint.`],
          [19.5, R`That completes derivatives in several variables. Next, we integrate over regions.`],
        ],
      },
    ],
  });
})();
