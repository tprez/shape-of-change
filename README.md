# The Shape of Change

An interactive, visual course through Calculus I–III: lessons, animated lesson films, a graphing lab,
history timeline, glossary, formula sheet, practice, tests and a progress tracker. Vanilla JS (ES modules),
built with [Vite](https://vite.dev). Runs entirely in the browser; progress is saved in `localStorage`.

## Run it

Needs Node 18+.

```powershell
npm install
npm run dev        # dev server with live reload: http://127.0.0.1:5180
npm run build      # production build into dist/
npm run preview    # serve dist/ at http://127.0.0.1:4173
```

`dist/` is a static site (relative paths), so it can be hosted from any folder or opened by any static server.
The build gives every JS/CSS file a content hash in its name, so browsers never serve a stale copy.

## Layout

| Path | What |
| --- | --- |
| `index.html` | Page shell; loads only `js/main.js` |
| `js/main.js` | Entry: imports CSS, all content and every page |
| `js/core.js` | `CJ` content registry and `R` (`String.raw`) |
| `js/content/` | Lessons, practice, tests, origin stories, people, films (`index.js` imports them in course order) |
| `js/app.js`, `js/app-registry.js` | Router, shared `App` API (`addPage`, `renderMath`, `toast`, …) |
| `js/pages/` | Lab, history, formulas, glossary, progress pages |
| `js/film.js`, `js/speech.js` | Film player and the spoken-text reader shared with the voiceover script |
| `css/` | Stylesheets (imported from `js/main.js`) |
| `public/` | Files served unchanged, e.g. recorded narration in `public/audio/vo/` |
| `scripts/voiceover.mjs` | Generates ElevenLabs narration clips (see docs/FILM_SPEC.md) |
| `docs/` | App contract, content spec, film spec, brand guide |

## Voiceover clips

```powershell
node scripts/voiceover.mjs --dry-run              # list clips + character count, no API calls
$env:ELEVENLABS_API_KEY = "<your key>"; node scripts/voiceover.mjs
```

Clips go to `public/audio/vo/<key>.mp3` and are listed in `js/content/vo-manifest.json`. The key is read from the
environment only and is never written to a file.

KaTeX is an npm dependency pinned to 0.16.11 (the version the site used from the CDN before the move to Vite).
