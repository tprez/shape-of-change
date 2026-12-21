# App contract (for page modules)

Vanilla JS, no frameworks, built with Vite (`npm run dev` / `npm run build`, see README.md). Every file is an
ES module: it imports what it uses and exports what it provides, so there is no load order to maintain.
index.html loads only `js/main.js`, which imports the CSS, all content (`js/content/index.js`) and every page.
A new page module needs one `import './pages/<name>.js';` line in js/main.js and its CSS import there.

## Page modules

Each page lives in `js/pages/<name>.js` with its own stylesheet `css/<name>.css` and registers itself:

```js
App.addPage('lab', {
  title: 'Lab',                               // shown in the browser tab
  render(el, params) {                        // el: an empty <div class="page page-lab"> inside the view container
    ...build DOM into el...
    return () => { /* optional cleanup when navigating away */ };
  },
});
```

Routes are hash based: `#/lab`, `#/history`, `#/history/newton` (params = ['newton']), `#/formulas`,
`#/progress`, `#/lesson/<id>`, `#/test/<unitId>`, `#/map`, `#/review`, `#/` (landing).
Navigate with `App.go('#/lesson/limits')` or plain `<a href="#/...">` links. The router handles the
animated cross-fade between pages; pages should not animate their own entry except via the stagger helper:
give children `class="rise"` and `style="--i:<n>"` for a staggered fade-up (already in the core CSS).

## Modules you can import

Import from the module that defines each name (paths relative to `js/`): `CJ`, `R` from core.js; `App` from app.js
(page modules) — low-level modules that app.js itself imports take it from app-registry.js to avoid a cycle;
`Icon` icons.js; `Progress` progress.js; `Plot2D`, `PC`, `roundRect` plot2d.js; `Plot3D`, `V3`, `runLoop`, `cmap` plot3d.js;
`VU`, `VIZ` viz-ui.js; `MathParse` mathparse.js; `World` landing.js; `GLOSSARY`, `termSlug` glossary.js;
`Portrait` portraits.js; `Terms` terms.js; `SpeechText`, `texSay` speech.js; `FilmPlayer`, `filmLength` film.js;
KaTeX: `import katex from 'katex'`.

- `CJ.units` — `[{id:'calc1', n:1, title:'Calculus I', theme:'Change', color:'var(--u1)'}, ...]`
- `CJ.lessons` — ordered lesson objects (see CONTENT_SPEC.md); `CJ.lesson(id)`, `CJ.unit(id)`
- `CJ.people` (id → {name, born, died, place, title, bio, contributions[], fact}), `CJ.origins` (lessonId → origin story),
  `CJ.practice`, `CJ.tests` — see CONTENT_SPEC.md
- `App.renderMath(el)` — renders `$...$` / `$$...$$` inside el with KaTeX; `VU.tex(str, display)` returns KaTeX HTML
- `App.toast(html)` — small notification
- `App.showPerson(id)` — opens the mathematician modal (implemented by the history page module; must work from any page)
- `Progress` (js/progress.js): `state`, `lessonStatus(id)` → 'new'|'progress'|'complete', `unitStats(unitId)`,
  `overall()`, `level()`, `setStats(lessonId, setName, n)`, `BADGES`, `reset()`, `on(fn)` (subscribe)
- `Plot2D`, `Plot3D`, `runLoop(el, fn)`, `MathParse.compile(src, vars)`, `VU` (frame/slider/seg/toggle/button/row/player/N)
  — see js/plot2d.js, js/plot3d.js, js/viz-ui.js. Visualization frames use classes `.viz`, `.viz-stage`, `.viz-hud`, `.viz-controls`.

## Style — "Technical Swiss" (the course owner rejected the earlier boxed/rainbow look)

Use the tokens in css/tokens.css only. Rules:
- **Fonts:** Space Grotesk (`var(--font-display)`) for headings, weight 300–500, tight tracking (-0.03 to -0.045em),
  never italic flourishes. Inter body. JetBrains Mono for small uppercase letter-spaced labels and numbers
  (e.g. "01.04 — CALCULUS I").
- **Open, editorial layout:** content flows on the page with generous whitespace. Do NOT wrap things in bordered
  cards, boxes or tables. Separate items with thin hairlines (`1px solid var(--line)`) and spacing; group with
  typography (mono kickers, large light headings). Panels only where something truly floats (modals, overlays,
  canvas HUDs).
- **Color:** no rainbow / multi-stop gradients. One accent at a time, per unit: Calc I mint `var(--u1)`, Calc II
  periwinkle `var(--u2)`, Calc III amber `var(--u3)`. Glows are soft single-hue (box-shadow or a big blurred
  radial). Primary buttons: solid accent background, dark text, `border-radius: var(--r)` (6px — squarer, not pills).
- **No emoji anywhere.** Use the SVG icon set in js/icons.js: `Icon('compass', {size: 18})` returns an inline SVG
  string (stroke = currentColor). Names: compass scroll cap spark tip alert check cross pen target clock flame trophy
  star bolt lock book flask timeline sigma chart refresh play pause search arrow arrowLeft down eye infinity integral
  partial nabla limit wave cube user menu sparkles copy print shuffle hourglass.
- The page background is a live particle canvas — keep page backgrounds transparent. Content max width
  `var(--maxw)`, top padding `calc(var(--nav-h) + 40px)`. Transitions `.25s var(--ease)`. Responsive to 380px.
  Prefix your CSS classes with the page name.
