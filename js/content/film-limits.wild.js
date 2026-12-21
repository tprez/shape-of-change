/* Alternate narration for the Limits film: a hushed nature-documentary voice crossed with battle-anime
   hype. Same scenes, same animations, same check-ins; only the narration (captions + voiceover) changes.
   One line per original caption, in the same order, so every line keeps its moment on screen. */
import { CJ } from '../core.js';

CJ.addFilmTrack('limits', {
  id: 'wild',
  name: 'Wild',
  blurb: 'Nature documentary meets sorcery battle. Same lesson, more drama.',
  scenes: [
    [ // Approaching the unreachable
      'Here, at the edge of the known plane, every creature of calculus answers to one question: where is the function heading?',
      'The elders have a name for it. A technique older than the derivative itself. The limit.',
    ],
    [ // A hole in the graph
      'Observe $f(x) = \\dfrac{x^2-1}{x-1}$, emerging from the undergrowth. Watch it being drawn.',
      'To the untrained eye, it is merely the line $y = x+1$. But look closer. One spot is wrong.',
      'At $x = 1$ the formula collapses into $\\dfrac{0}{0}$. A hole. A cursed point. $f(1)$ does not exist.',
      'Yet the outputs are undeterred. Sliding in from the left, they close in on 2. Silently. Patiently.',
      'From the right, the same instinct. They, too, close in on 2.',
      'And so the verdict is sealed: $\\lim_{x\\to 1} f(x) = 2$, even though $f(1)$ is undefined. It never arrives. It doesn’t need to.',
    ],
    [ // Zooming in
      'To truly see a limit, one must zoom in. And then zoom again. Few observers have the patience.',
      'However deep we go, the curve keeps its gaze locked on the height 2.',
      'Within $0.04$ of $x = 1$, every output stays within $0.04$ of 2. Not a coincidence. A binding vow.',
      'This is the precise law: get as close to $L$ as you like, simply by taking $x$ close enough to $a$.',
    ],
    [ // One-sided limits
      'But not every territory is peaceful. Here $f(x) = 1$ for $x<0$, and $f(x) = x^2 + 2$ for $x \\ge 0$. Two clans. One border.',
      'The left clan holds its ground at 1. We record it: $\\lim_{x\\to 0^-} f(x) = 1$.',
      'The right clan surges toward 2. $\\lim_{x\\to 0^+} f(x) = 2$.',
      'The sides refuse to agree. And so, brutally, the two-sided limit does not exist.',
      'Remember the law of this land: a limit exists exactly when both one-sided limits exist and agree.',
    ],
    [ // Limit laws
      'Limits, it turns out, cooperate with arithmetic. The limit of a sum is the sum of the limits. A rare alliance.',
      'Constants step out front, unbothered.',
      'Products and quotients obey the same code, with one taboo: never divide by zero.',
      'Combine these laws, and a lethal shortcut unlocks for polynomials and other well-behaved functions:',
      'just substitute. The limit of $3x^2 - x + 4$ as $x \\to 2$ is $14$. One strike.',
      'Direct substitution works whenever the function is defined and unbroken at the point. Where it isn’t, the hunt gets harder.',
    ],
    [ // When substitution gives 0/0
      'Substitute into $\\dfrac{x^2-9}{x-3}$ at $x = 3$, and you get $\\dfrac{0}{0}$. Not an answer. A warning sign, left in the snow.',
      'Something is hiding: a common factor. Factor the top, and flush it out.',
      'Cancel it. This is permitted, because the limit never looks at $x = 3$ itself.',
      'Now substitute into what remains. The limit is 6. The hunt is over.',
      'Whenever $\\dfrac{0}{0}$ appears, simplify first: factor, rationalize, or combine fractions.',
    ],
    [ // The squeeze theorem
      'Some creatures cannot be simplified. $x^2\\sin\\left(\\dfrac{1}{x}\\right)$ thrashes faster and faster as it nears 0.',
      'But $\\sin$ is bound between $-1$ and $1$. And so this function is caged between $-x^2$ and $x^2$.',
      'Both walls close in on 0 as $x \\to 0$.',
      'Domain expansion. Squeezed between the walls, our function has nowhere else to go. Its limit is 0 too.',
      'This is the squeeze theorem. The same technique proves the legendary limit $\\lim_{x\\to0}\\dfrac{\\sin x}{x} = 1$.',
    ],
    [ // Infinite limits and asymptotes
      'Some functions never settle. Near 0, $\\dfrac{1}{x^2}$ erupts upward: a surge of raw, uncontrolled output.',
      'We write $\\lim_{x\\to 0}\\dfrac{1}{x^2} = \\infty$. It is not a number; the symbol records how the limit fails.',
      'The line $x = 0$ is a vertical asymptote. The graph runs alongside it forever, never touching.',
      'Track them where a denominator hits zero but the numerator does not.',
    ],
    [ // End behavior
      'Now, the great migration. Let $x$ run off to infinity. Here is $f(x) = \\dfrac{3x^2+1}{x^2+2}$.',
      'At enormous $x$, the $+1$ and $+2$ are dust. Only the leading terms matter.',
      'So $f(x)$ behaves like $\\dfrac{3x^2}{x^2} = 3$. Zoom out, and watch it hug the line $y = 3$.',
      'A horizontal asymptote: $\\lim_{x\\to\\infty} f(x) = 3$. The journey’s end.',
      'For rational functions, compare degrees: equal degrees give the ratio of the leading coefficients.',
      'A smaller top degree gives 0. A bigger one sends $f$ off to infinity, never to return.',
    ],
    [ // Recap
      'A limit describes where a function is heading. Not where it is.',
      'It exists only when both sides agree.',
      'Substitute when you can. When $\\dfrac{0}{0}$ appears, simplify first.',
      'Cage stubborn functions with the squeeze theorem, and compare degrees at infinity.',
      'Next, we use limits to make a curve unbroken. Its name is continuity. And it is waiting.',
    ],
  ],
});
