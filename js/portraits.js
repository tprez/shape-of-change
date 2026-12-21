/* Icon portraits for the mathematicians: a line-drawn bust in the site's style, built from
   each person's best-known portrait (hair or wig, beard, headwear, collar), plus a small badge
   showing their signature idea. People with no surviving portrait get an honest blank silhouette.
   Portrait(id, { color, size, badge }) → SVG string. */
// h: hair · b: beard · c: collar · e: emblem · unknown: no authentic portrait exists
import { CJ } from './core.js';

const P = {
  zeno:         { h: 'curls', b: 'full', c: 'toga', e: 'arrow' },
  archimedes:   { h: 'curls', b: 'full', c: 'toga', e: 'sphere' },
  madhava:      { unknown: true, e: 'pi' },
  cavalieri:    { h: 'skullcap', c: 'cleric', e: 'slices' },
  descartes:    { h: 'long', b: 'goatee', c: 'flat', e: 'axes' },
  fermat:       { h: 'long', b: 'mustache', c: 'flat', e: 'tangent' },
  barrow:       { h: 'long', b: 'none', c: 'bands', e: 'triangle' },
  newton:       { h: 'wig', c: 'cravat', e: 'apple' },
  leibniz:      { h: 'bigwig', c: 'cravat', e: 'integral' },
  bernoulli:    { h: 'wig', c: 'cravat', e: 'cycloid' },
  lhopital:     { h: 'bigwig', c: 'cravat', e: 'zero' },
  agnesi:       { h: 'updo', c: 'dress', e: 'witch' },
  taylor:       { h: 'wig', c: 'cravat', e: 'wiggle' },
  maclaurin:    { h: 'wig', c: 'cravat', e: 'sigma' },
  euler:        { h: 'turban', c: 'cravat', e: 'e' },
  lagrange:     { h: 'swept', c: 'high', e: 'lambda' },
  gauss:        { h: 'cap', c: 'high', e: 'bell' },
  cauchy:       { h: 'side', b: 'sideburns', c: 'high', e: 'epsilon' },
  ostrogradsky: { h: 'swept', b: 'sideburns', c: 'high', e: 'flux' },
  green:        { unknown: true, e: 'loop' },
  hamilton:     { h: 'curly', b: 'sideburns', c: 'high', e: 'nabla' },
  weierstrass:  { h: 'receding', b: 'full', c: 'suit', e: 'zigzag' },
  stokes:       { h: 'receding', b: 'full', c: 'suit', e: 'swirl' },
  riemann:      { h: 'side', b: 'full', c: 'suit', e: 'bars' },
  gibbs:        { h: 'side', b: 'short', c: 'suit', e: 'vector' },
  kovalevskaya: { h: 'bun', c: 'dress', e: 'top' },
};

/* ---------- parts (viewBox 0 0 100 100; head centred at 50,44) ---------- */
const HAIR_BACK = {
  wig: 'M31 40 C28 26 38 17 50 17 C62 17 72 26 69 40 C72 50 70 62 73 72 C66 77 60 76 58 70 L42 70 C40 76 34 77 27 72 C30 62 28 50 31 40 Z',
  bigwig: 'M29 40 C23 24 37 13 50 14 C63 13 77 24 71 40 C78 48 74 58 79 66 C76 76 66 80 60 74 L40 74 C34 80 24 76 21 66 C26 58 22 48 29 40 Z',
  long: 'M33 38 C31 25 40 19 50 19 C60 19 69 25 67 38 C69 50 68 60 70 69 C64 72 60 70 59 64 L41 64 C40 70 36 72 30 69 C32 60 31 50 33 38 Z',
  bun: 'M60 31 C68 27 75 33 72 40 C69 46 62 44 61 39 Z',
  updo: 'M38 24 C40 12 60 12 62 24 C58 20 42 20 38 24 Z',
};
const WIG_CURLS = (big) => {
  const pts = big ? [[27, 46], [25, 55], [26, 64], [73, 46], [75, 55], [74, 64], [30, 37], [70, 37]] : [[30, 48], [29, 57], [30, 65], [70, 48], [71, 57], [70, 65]];
  return pts.map(([x, y]) => `<path d="M${x - 4} ${y} a4 4 0 0 1 8 0" class="ln"/>`).join('');
};
const HAIR_FRONT = {
  curls: '<path d="M35 38 C34 27 42 22 50 22 C58 22 66 27 65 38" class="hf"/>' + [36, 42, 48, 54, 60].map(x => `<circle cx="${x + 2}" cy="${x === 36 || x === 60 ? 31 : 26}" r="3.6" class="hc"/>`).join(''),
  short: '<path d="M35 40 C34 27 42 23 50 23 C58 23 66 27 65 40 C61 32 56 30 50 30 C44 30 39 32 35 40 Z" class="hf"/>',
  side: '<path d="M35 41 C33 27 42 22 51 22 C60 22 67 28 65 40 C62 33 57 29 46 30 C42 31 38 35 35 41 Z" class="hf"/><path d="M46 30 C49 26 54 25 58 26" class="ln"/>',
  swept: '<path d="M35 40 C33 26 43 21 52 21 C61 22 67 29 65 39 C62 31 55 27 44 28 C40 30 37 34 35 40 Z" class="hf"/><path d="M44 28 C50 23 58 23 63 28" class="ln"/>',
  curly: '<path d="M35 39 C33 28 42 22 50 22 C58 22 67 28 65 39" class="hf"/>' + [[38, 30], [44, 25], [51, 24], [58, 26], [63, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" class="hc"/>`).join(''),
  receding: '<path d="M35 42 C34 34 37 30 40 29" class="hl"/><path d="M65 42 C66 34 63 30 60 29" class="hl"/>',
  wig: '<path d="M35 40 C34 26 42 20 50 20 C58 20 66 26 65 40 C62 31 56 27 50 27 C44 27 38 31 35 40 Z" class="hf"/><path d="M50 21 L50 27" class="ln"/>',
  bigwig: '<path d="M34 40 C32 24 41 17 50 17 C59 17 68 24 66 40 C63 30 57 26 50 26 C43 26 37 30 34 40 Z" class="hf"/><path d="M50 18 L50 26 M42 20 C40 24 39 28 38 32 M58 20 C60 24 61 28 62 32" class="ln"/>',
  long: '<path d="M35 40 C34 27 42 21 50 21 C58 21 66 27 65 40 C61 31 57 28 51 28 C47 32 40 34 35 40 Z" class="hf"/>',
  skullcap: '<path d="M37 32 C39 22 61 22 63 32 C57 29 43 29 37 32 Z" class="hf"/><path d="M35 41 C34 36 35 33 37 32 M65 41 C66 36 65 33 63 32" class="hl"/>',
  cap: '<path d="M33 35 C32 22 44 17 52 17 C62 17 70 22 69 31 C68 34 66 35 64 34 C58 30 44 31 34 37 Z" class="hf"/><path d="M34 37 C44 31 58 30 64 34" class="ln"/><path d="M35 42 C34 39 34 38 34 37 M65 42 C66 39 65 36 64 34" class="hl"/>',
  turban: '<path d="M32 36 C30 22 41 15 51 15 C62 15 71 22 68 36 C62 31 40 31 32 36 Z" class="hf"/><path d="M34 31 C44 25 58 25 67 30 M38 22 C46 19 56 19 63 23 M50 16 C46 22 47 28 52 31" class="ln"/>',
  bun: '<path d="M35 41 C33 27 42 22 50 22 C58 22 67 27 65 41 C62 32 56 28 50 28 C44 28 38 32 35 41 Z" class="hf"/><path d="M50 22 L50 28" class="ln"/>',
  updo: '<path d="M35 41 C33 27 42 21 50 21 C58 21 67 27 65 41 C61 31 56 27 50 27 C44 27 39 31 35 41 Z" class="hf"/><path d="M42 22 C46 25 54 25 58 22" class="ln"/>',
};
const BEARD = {
  full: '<path d="M35.5 47 C35 62 42 70 50 70 C58 70 65 62 64.5 47 C62 52 60 55 57 54.5 C55 52.5 45 52.5 43 54.5 C40 55 38 52 35.5 47 Z" class="hf"/><path d="M44 52.5 C47 50.5 53 50.5 56 52.5" class="ln"/>',
  short: '<path d="M36 49 C37 59 43 64 50 64 C57 64 63 59 64 49 C61 54 58 56 50 56 C42 56 39 54 36 49 Z" class="hf"/>',
  goatee: '<path d="M44 51 C47 49 53 49 56 51" class="ln"/><path d="M47 57 C48 63 52 63 53 57 Z" class="hf"/>',
  mustache: '<path d="M43 52 C46 49 50 50 50 51 C50 50 54 49 57 52" class="ln"/>',
  sideburns: '<path d="M35 40 L35 52 C36 54 38 54 38 52 L37 40 Z M65 40 L65 52 C64 54 62 54 62 52 L63 40 Z" class="hf"/>',
};
const COLLAR = {
  toga: '<path d="M30 100 L60 73 M40 100 L66 76" class="ln"/>',
  cleric: '<path d="M43 71 L57 71 L56 75 L44 75 Z" class="lt"/>',
  flat: '<path d="M34 75 C40 72 45 71 50 71 C55 71 60 72 66 75 L63 84 C58 86 54 86 50 84 C46 86 42 86 37 84 Z" class="lt"/>',
  bands: '<path d="M46 72 L45 85 L49 85 L50 74 L51 85 L55 85 L54 72 Z" class="lt"/>',
  cravat: '<path d="M44 71 C46 75 54 75 56 71 L57 78 C54 80 52 84 50 89 C48 84 46 80 43 78 Z" class="lt"/><path d="M47 79 C49 82 51 82 53 79" class="ln"/>',
  high: '<path d="M42 68 L44 78 L50 73 L56 78 L58 68" class="lt"/><path d="M38 76 L50 98 L62 76" class="ln"/>',
  suit: '<path d="M44 70 L50 76 L56 70" class="lt"/><path d="M39 75 L50 96 L61 75 M47 77 L50 84 L53 77" class="ln"/>',
  dress: '<path d="M38 74 C42 82 58 82 62 74" class="ln"/><path d="M40 77 C44 84 56 84 60 77" class="ln" opacity=".6"/>',
};
// signature ideas, drawn in a 24×24 box
const EMBLEM = {
  arrow: '<path d="M4 12 H19 M14 7 L19 12 L14 17" />',
  sphere: '<rect x="5" y="5" width="14" height="14" rx="1"/><circle cx="12" cy="12" r="6.5"/>',
  pi: '<text x="12" y="17" class="et">π</text>',
  slices: '<path d="M6 7 H18 M5 10 H19 M5 13 H19 M6 16 H18 M8 19 H16"/>',
  axes: '<path d="M5 19 H20 M5 19 V4"/><circle cx="13" cy="11" r="1.6" class="ef"/>',
  tangent: '<path d="M4 18 C9 6 15 6 20 18"/><path d="M3 8 H21" opacity=".7"/>',
  triangle: '<path d="M5 18 L19 18 L19 6 Z"/>',
  apple: '<path d="M12 8 C8 5 4 8 5 13 C6 18 9 20 12 18.5 C15 20 18 18 19 13 C20 8 16 5 12 8 Z"/><path d="M12 8 C12 6 13 4 15 3"/>',
  integral: '<text x="12" y="18" class="et">∫</text>',
  cycloid: '<path d="M4 6 C6 17 13 19 20 15"/><circle cx="4" cy="6" r="1.4" class="ef"/>',
  zero: '<text x="12" y="10.5" class="et es">0</text><path d="M8 12 H16"/><text x="12" y="21" class="et es">0</text>',
  witch: '<path d="M3 17 C8 17 9 7 12 7 C15 7 16 17 21 17"/>',
  wiggle: '<path d="M3 14 C6 6 9 6 12 12 C15 18 18 18 21 10"/>',
  sigma: '<text x="12" y="18" class="et">Σ</text>',
  e: '<text x="12" y="17.5" class="et">e</text>',
  lambda: '<text x="12" y="17.5" class="et">λ</text>',
  bell: '<path d="M3 19 C8 19 9 5 12 5 C15 5 16 19 21 19"/>',
  epsilon: '<text x="12" y="17.5" class="et">ε</text>',
  flux: '<circle cx="12" cy="12" r="5.5"/><path d="M12 6.5 V2 M12 17.5 V22 M6.5 12 H2 M17.5 12 H22"/>',
  loop: '<text x="12" y="18" class="et">∮</text>',
  nabla: '<text x="12" y="17.5" class="et">∇</text>',
  zigzag: '<path d="M3 12 L5 8 L7 15 L9 6 L11 17 L13 7 L15 16 L17 9 L19 14 L21 11"/>',
  swirl: '<path d="M12 12 C12 10 14 10 14 12 C14 15 10 15 10 12 C10 8 16 8 16 12 C16 17 8 17 8 12 C8 6 18 6 18 12"/>',
  bars: '<path d="M4 20 H20"/><rect x="5" y="13" width="3" height="7"/><rect x="9" y="9" width="3" height="11"/><rect x="13" y="7" width="3" height="13"/><rect x="17" y="10" width="3" height="10"/>',
  vector: '<path d="M5 19 L18 6 M12 6 H18 V12"/>',
  top: '<path d="M12 4 V7 M6 10 C6 8 18 8 18 10 L12 20 Z"/>',
};

/* Wikipedia articles whose lead image is the person's public-domain portrait */
const WIKI = {
  zeno: 'Zeno_of_Elea', archimedes: 'Archimedes', cavalieri: 'Bonaventura_Cavalieri', descartes: 'René_Descartes', fermat: 'Pierre_de_Fermat',
  barrow: 'Isaac_Barrow', newton: 'Isaac_Newton', leibniz: 'Gottfried_Wilhelm_Leibniz', bernoulli: 'Johann_Bernoulli', lhopital: "Guillaume_de_l'Hôpital",
  agnesi: 'Maria_Gaetana_Agnesi', taylor: 'Brook_Taylor', maclaurin: 'Colin_Maclaurin', euler: 'Leonhard_Euler', lagrange: 'Joseph-Louis_Lagrange',
  gauss: 'Carl_Friedrich_Gauss', cauchy: 'Augustin-Louis_Cauchy', ostrogradsky: 'Mikhail_Ostrogradsky', hamilton: 'William_Rowan_Hamilton',
  weierstrass: 'Karl_Weierstrass', stokes: 'Sir_George_Stokes,_1st_Baronet', riemann: 'Bernhard_Riemann', gibbs: 'Josiah_Willard_Gibbs', kovalevskaya: 'Sofya_Kovalevskaya',
};

let uid = 0;
/* line-art bust: the fallback while a halftone loads, and the honest silhouette for people with no portrait */
function lineArt(id, col, title) {
  const d = P[id] || { h: 'short', c: 'suit', e: null };
  const g = 'pg' + (++uid);
  let body;
  if (d.unknown) {
    body = `<path d="M18 104 C20 82 34 74 50 74 C66 74 80 82 82 104 Z" class="sil"/><ellipse cx="50" cy="44" rx="15" ry="18" class="sil"/><text x="50" y="50" class="q">?</text>`;
  } else {
    body = (HAIR_BACK[d.h] ? `<path d="${HAIR_BACK[d.h]}" class="hb"/>` : '') +
      (d.h === 'wig' || d.h === 'bigwig' ? WIG_CURLS(d.h === 'bigwig') : '') +
      `<path d="M16 104 C18 82 33 73 50 73 C67 73 82 82 84 104 Z" class="sh"/>` +
      `<path d="M44 58 L44 73 M56 58 L56 73" class="ln"/>` +
      (COLLAR[d.c] || '') +
      `<ellipse cx="50" cy="44" rx="15" ry="18" class="hd"/>` +
      `<path d="M41.5 39.5 C43 38.5 45 38.5 46.5 39.5 M53.5 39.5 C55 38.5 57 38.5 58.5 39.5 M50 42 L48.6 48.5 L51 48.8" class="fc"/>` +
      (HAIR_FRONT[d.h] || '') + (BEARD[d.b] || '');
  }
  return `<svg class="portrait ptr-fb" viewBox="0 0 100 100" aria-hidden="true">
      <defs><clipPath id="${g}c"><circle cx="50" cy="50" r="50"/></clipPath></defs>
      <g clip-path="url(#${g}c)">${body}</g></svg>`;
}

/* Portrait(id, { color, badge }) → markup. Halftone dots are filled in asynchronously (see hydrate). */
function Portrait(id, o = {}) {
  const d = P[id] || { h: 'short', c: 'suit', e: null };
  const col = o.color || '#f0b45a', badge = o.badge !== false && d.e && EMBLEM[d.e];
  const name = (CJ && CJ.people[id] && CJ.people[id].name) || id;
  const title = d.unknown ? `${name}: no portrait survives` : name;
  const cached = !d.unknown && WIKI[id] && fromStore(id);
  const em = badge ? `<svg class="ptr-badge" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" class="bg-b"/><g class="em" transform="translate(1 1)">${EMBLEM[d.e]}</g></svg>` : '';
  return `<span class="ptr${cached ? ' ht-on' : ''}${d.unknown ? ' ptr-unknown' : ''}" ${!d.unknown && WIKI[id] ? `data-pid="${id}"` : ''} role="img" aria-label="${title}" title="${title}" style="--pc:${col}">`
    + lineArt(id, col, title)
    + `<i class="ptr-ht"${cached ? ` style="--ht:url(${cached})"` : ''}></i>${em}</span>`;
}

/* ---------- halftone: public-domain portrait → dot mask (cached per person) ---------- */
const STORE = 'shapeofchange.portraits.v1';
let mem = null;
function store() { if (!mem) { try { mem = JSON.parse(localStorage.getItem(STORE) || '{}'); } catch (e) { mem = {}; } } return mem; }
function fromStore(id) { const v = store()[id]; return v && v !== 'x' ? v : null; }
function save(id, url) { store()[id] = url; try { localStorage.setItem(STORE, JSON.stringify(mem)); } catch (e) { } }
const loading = {};
function halftone(id) {
  if (loading[id]) return loading[id];
  return loading[id] = (async () => {
    const c = fromStore(id); if (c) return c;
    if (store()[id] === 'x') throw new Error('unavailable');
    const res = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(WIKI[id]));
    if (!res.ok) throw new Error('no summary');
    const js = await res.json();
    const src = (js.thumbnail && js.thumbnail.source) || (js.originalimage && js.originalimage.source);
    if (!src) throw new Error('no image');
    const img = new Image(); img.crossOrigin = 'anonymous'; img.src = src; await img.decode();
    // crop a square around the face: portraits put it in the upper middle
    const iw = img.naturalWidth, ih = img.naturalHeight, side = Math.min(iw, ih * 0.78);
    const sx = (iw - side) / 2, sy = Math.max(0, Math.min(ih - side, ih * 0.04));
    const N = 120, oc = document.createElement('canvas'); oc.width = oc.height = N;
    const o = oc.getContext('2d', { willReadFrequently: true }); o.drawImage(img, sx, sy, side, side, 0, 0, N, N);
    const px = o.getImageData(0, 0, N, N).data, L = new Float32Array(N * N);
    for (let k = 0; k < N * N; k++) L[k] = (0.299 * px[k * 4] + 0.587 * px[k * 4 + 1] + 0.114 * px[k * 4 + 2]) / 255;
    const sorted = Array.from(L).sort((a, b) => a - b), lo = sorted[(N * N * 0.03) | 0], hi = sorted[(N * N * 0.97) | 0];
    const border = []; for (let k = 0; k < N; k++) border.push(L[k], L[(N - 1) * N + k], L[k * N], L[k * N + N - 1]);
    border.sort((a, b) => a - b); const bg = border[border.length >> 1];
    // dots on a hex grid; radius from brightness, faded where the pixel matches the background or leaves the frame
    const S = 240, out = document.createElement('canvas'); out.width = out.height = S;
    const g = out.getContext('2d'); g.fillStyle = '#fff';
    const pitch = S / 46, rmax = pitch * 0.62;
    for (let row = 0, y = pitch / 2; y < S; row++, y += pitch * 0.866) {
      for (let x = (row % 2 ? pitch : pitch / 2); x < S; x += pitch) {
        const u = x / S * N, v = y / S * N, k = (v | 0) * N + (u | 0);
        let l = Math.min(1, Math.max(0, (L[k] - lo) / ((hi - lo) || 1)));
        const fg = Math.min(1, Math.abs(L[k] - bg) / 0.18);
        const dx = x / S - 0.5, dy = y / S - 0.5, vig = Math.max(0, 1 - Math.pow((dx * dx + dy * dy) / 0.25, 3));
        const a = Math.pow(l, 0.9) * (0.35 + 0.65 * fg) * vig;
        const r = rmax * Math.sqrt(a);
        if (r > 0.35) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
      }
    }
    const url = out.toDataURL('image/png');
    save(id, url); return url;
  })().catch(e => { if (!/unavailable/.test(e.message)) save(id, 'x'); delete loading[id]; throw e; });
}
function hydrate(el) {
  const id = el.dataset.pid; el.dataset.hydrated = '1';
  halftone(id).then(url => { const i = el.querySelector('.ptr-ht'); if (i) { i.style.setProperty('--ht', `url(${url})`); requestAnimationFrame(() => el.classList.add('ht-on')); } }).catch(() => { });
}
const scan = root => (root.querySelectorAll ? root.querySelectorAll('.ptr[data-pid]:not([data-hydrated])') : []).forEach(hydrate);
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.matches && n.matches('.ptr[data-pid]:not([data-hydrated])')) hydrate(n); scan(n); } })))
  .observe(document.documentElement, { childList: true, subtree: true });
document.addEventListener('DOMContentLoaded', () => scan(document));

Portrait.has = id => !!P[id];
Portrait.halftone = halftone;
export { Portrait };
