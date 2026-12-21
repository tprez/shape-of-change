# Lesson films — script format

Each lesson gets an animated "film": a full, narrated-by-captions walkthrough of the lesson, drawn live on
canvas (2D and 3D), with check-in questions that pause playback (learners can skip them or turn them off).
Engine: `js/film.js`. Route: `#/watch/<lessonId>`. Scripts live in `js/content/film-*.js` (ES modules; a new
file also needs an `import` line in `js/content/index.js`). Keep film files free of browser APIs: scripts/voiceover.mjs
imports them in Node.

```js
import { CJ, R } from '../core.js';

CJ.addFilm('limits', {
  title: 'Limits, in motion',          // shown above the player
  scenes: [ /* 9–14 scenes, 4–7 minutes total */ ],
});
```

## Goals
- It must TEACH the whole lesson as the site lists it: every `h` section of the lesson (read `js/content/calc*.js`)
  gets at least one scene, in order, with the key formulas and at least one worked example. A learner who only
  watches should be able to do the checkpoint problems.
- Motion carries meaning: trace graphs as you talk about them, slide points, shrink h, add rectangles, grow
  surfaces, rotate the camera. Avoid static slides — something should move in nearly every scene.
- Captions are the narration. Every second of the film is covered by a caption. Conversational, 1–2 sentences
  each (≤ 200 characters), 3–6 seconds apiece. Inline math in `$...$` (use `\dfrac`, `\,dx`).
- 4–6 check-in questions per film, placed right after the idea they test (never in the first scene).
- Accurate math only. Every expression you draw must match what the captions say.

## Scene
```js
{
  title: 'The hole in the graph',      // chapter name (short)
  kind: '2d',                          // '2d' | '3d' | 'title' | 'board'
  dur: 24,                             // seconds; must cover the last caption + ~2s
  captions: [[0, 'text'], [4.5, 'text with $x \\to 1$'], ...],   // [startSec, html]; each runs until the next
  questions: [{ at: 22, ... }],        // optional; see below. `at` should be near the end of the scene
  items: [ ... ],                      // drawn in order (later on top)
}
```
Times inside a scene are LOCAL seconds (0 = scene start). Scenes fade through black at their edges (0.5s), so
don't start important motion before t≈0.6.

### kind: 'title'  — opening/section cards
`{ kind:'title', kicker:'Calculus I · Lesson 2', heading:'Limits', sub:'Approaching the unreachable.', dur:7, captions:[...] }`
Use one at the start. Optional mid-film section title.

### kind: 'board' — derivations / formula stacks
`{ kind:'board', heading:'Limit laws', lines:[[1,'\\lim (f+g) = \\lim f + \\lim g','sum law'], [5,'...'], ...] }`
Each line `[t, tex, note?]` appears at t; the newest is bright, earlier ones dim. 3–6 lines. `align:'left'` optional.

### kind: '2d'
- `view: [xmin, xmax, ymin, ymax]` — may be a tween to zoom/pan (see Values). `equal: true` for 1:1 aspect
  (circles, vectors). `piX: true` labels the x-axis in multiples of π/2. `grid:false` hides grid.

### kind: '3d'
- `range: 3` (half-width of the axes box), `zScale: 1`, `axes:false`, `floor:false` optional.
- `camera: { yaw, pitch, zoom, spin }` — yaw/pitch in radians (defaults −0.7, 0.5), zoom 1, `spin` rad/s
  auto-rotation (default 0.12; 0 to stop). All tweenable. Viewers can also drag to look around.

## Values (any numeric field, or point arrays, can animate)
- number: `2`
- tween: `{ from: -1, to: 0.99, t: [5, 11] }`  (smooth ease; add `ease:'linear'|'in'|'out'`)
- keyframes: `{ k: [[0, 0.5], [6, 0.1], [10, 0.001]] }`
- arrays tween elementwise: `{ from: [-4,4,-3,3], to: [0,2,1,3], t:[3,6] }` (great for zooming `view`).

## Item timing (every item)
- `at: 3` → appears at 3s and stays; `at: [3, 9]` → shown 3s–9s (0.45s fades). Omit = whole scene.
- `trace: [t0, t1]` → curves/lines/riemann/vectors draw progressively over that window, with a glowing pen.
- `color`: `'u'` (unit color, default), `'mint' 'blue' 'amber' 'good' 'violet' 'red' 'white' 'muted'`.
  Use the unit color for the main object, amber for tangents/secants/highlights, violet/blue for second curves.

## 2D items
Expressions are strings in the course syntax (same as answers): `x^2`, `sin(x)`, `e^x`, `ln(x)`, `sqrt(x)`,
`abs(x)`, `(x^2-1)/(x-1)`, `pi`. Animated parameters: `f:'a*sin(b*x)', params:{ a:{from:1,to:2,t:[2,5]}, b:1 }`.
| type | fields |
|---|---|
| `fn` | `f`, `params?`, `from?`, `to?`, `trace?`, `dash?` ([6,6]), `width?`, `label?:{text, x?}` |
| `dot` | `x`, `y` — or `f` (+`params`) to ride the curve at `x`; `hollow?`, `label?`, `coords?:true`, `drop?:true` (dashed line to x-axis) |
| `tangent` | `f`, `x` (tweenable), `len?` (half-length, default 2.2), `showSlope?` (default true) |
| `secant` | `f`, `x`, `h` (tween h → 0.01 to show the limit), `showSlope?` |
| `area` | `f`, `g?` (lower curve, default 0), `a`, `b`, `sweep?:[t0,t1]` (right edge grows), `opacity?` |
| `riemann` | `f`, `a`, `b`, `n` (tween it, e.g. `{k:[[0,4],[6,16],[10,64]]}`), `rule:'left'|'right'|'mid'`, `sum?` (shows the running sum, default true) |
| `line` / `arrow` | `from:[x,y]`, `to:[x,y]`, `dash?`, `width?` (arrow = vector) |
| `vline` / `hline` | `x` / `y` (dashed guide) |
| `param` | `x:'expr in t'`, `y:'expr in t'`, `t:[t0,t1]`, `trace?` |
| `polar` | `r:'expr in t'`, `t:[t0,t1]`, `trace?` |
| `field` | `P`, `Q` (in x,y), `step?` (grid spacing, default 1), `scale?`, `trace?` (arrows grow) |
| `poly` | `points:[[x,y],...]`, `opacity?` |
| `circle` | `c:[x,y]`, `r`, `trace?` |
| `label` | `text` (plain), `xy:[x,y]` — small mono label |
| `tex` | `tex` (KaTeX, no $), `pos:[fx,fy]` (fractions of the stage, 0..1) OR `xy:[x,y]` (graph coords) OR in 3D `xyz:[x,y,z]`; `size:'sm'|'md'|'lg'|'xl'`, `anchor:'center'|'left'|'right'`, `color?`, `display:false` for text-style math |
| `note` | `html` (may contain $math$), `kicker?`, `pos`, `anchor?`, `size?:'lg'` — a callout card |

Keep overlays out of each other's way and away from the caption strip (bottom ~15% of the stage) and the
chapter label (top-left). Good `pos` spots: `[0.5,0.12]` (top center), `[0.78,0.3]`, `[0.22,0.3]` with anchors.

## 3D items
| type | fields |
|---|---|
| `surface` | `f` (in x,y, `params?`), `domain:[x0,x1,y0,y1]`, `grow?:[t0,t1]` (rises from flat), `n?` (grid, 24–34), `opacity?`, `clip?:[zmin,zmax]`, `color?` (omit = height colormap) |
| `psurface` | `x,y,z` (in u,v), `u:[a,b]`, `v:[a,b]`, `grow?` (sweeps v), `opacity?` |
| `curve3d` | `x,y,z` (in t), `t:[a,b]`, `trace?` |
| `vector3d` / `seg3d` | `from?:[x,y,z]` (default origin), `to`, `trace?`, `label?` |
| `point3d` | `p:[x,y,z]` (tweenable), `label?`, `drop?` |
| `box3d` | `box:[x0,x1,y0,y1,z0,z1]`, `grow?` (height rises), `opacity?` — for Riemann boxes / volume slices |
| `field3d` | `P,Q,R` (in x,y,z), `extent?`, `step?`, `scale?`, `flat?:true` (only z=0 plane) |
| `tex` / `note` | as in 2D (`pos` or `xyz`) |

## Check-in questions
```js
{ at: 21, q: 'As $h \\to 0$, what does the secant slope approach?', type: 'mc',
  choices: ['$0$', 'The tangent slope $f\'(a)$', 'Infinity', 'It never settles'], answer: 1,
  explain: 'The secant slopes settle on one number — that number is the derivative.' }
{ at: 30, q: 'Evaluate $\\lim_{x\\to 3} (2x+1)$.', type: 'num', answer: '7', explain: '...' }
```
`type: 'mc' | 'num'` only. Num answers in course syntax ('7', '1/2', 'pi/4', 'sqrt(2)'). Choices are shuffled
on screen, so never say "choice B". Questions test understanding of what was just shown, not trivia.

## Style
Technical Swiss: calm, precise, no exclamation marks, no emoji. Dark stage, one accent color doing most of
the work. Big readable math (prefer `size:'lg'` for the key formula of a scene). Let ideas breathe —
a scene with one moving idea beats a cluttered one.

## Voiceover

Captions are read aloud. `js/speech.js` turns caption HTML + `$TeX$` into spoken words (`\lim_{x\to 1}` → "the limit as x approaches 1, of"). If a line reads badly, give the caption a third element with the exact words: `[3.5, 'So $f\'(x) = 2x$.', 'So f prime of x is two x.']`.

Recorded narration: `node scripts/voiceover.mjs` (needs `ELEVENLABS_API_KEY` in the environment) sends each line's spoken text to ElevenLabs once and saves `public/audio/vo/<key>.mp3` (served as `audio/vo/<key>.mp3`) and lists it in `js/content/vo-manifest.json`, which the player imports. The player plays saved clips and uses the browser voice (Microsoft Mark when available) for any line without one. Editing a caption changes its key, so only that line is regenerated on the next run. `--dry-run` shows what would be generated and the character count first.

## Pacing and key moments

The player paces every line automatically: each caption gets at least its calm narration time (~145 words/min + a beat, more for formulas and at a scene's end). If a line's window is shorter, the film slows smoothly (down to 60%) and then holds. So never cram: one idea per caption, 3–6 s windows, and let animations take their time.

Mark the 2–4 hardest moments of a film (a key definition, the crucial derivation step, a theorem's statement, the payoff of a worked example) with scene `keys: [{ at: <caption time>, label: 'Short name' }]`. Just before that caption the player pauses ~1.8 s: the stage dims to a vignette and a "Key idea · label" tag appears, then the following lines play a little slower. Give the moment a setup line before it ("Here is the crucial step.") and visual focus at that time (a highlight, a zoom, a dot appearing).
