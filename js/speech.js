/* Spoken text for lesson films: turns caption HTML with $TeX$ into words a narrator can read.
   Shared by the film player (browser) and scripts/voiceover.mjs (Node), so recorded clips and
   live speech always read the same text. Also provides clipKey(), the file name for a recorded clip. */
function speakable(html, say) {
  if (say) return respell(String(say).replace(/[’‘ʼ]/g, "'").replace(/[“”]/g, '"'));
  let s = String(html).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, 'and').replace(/&lt;/g, ' less than ').replace(/&gt;/g, ' greater than ').replace(/&nbsp;/g, ' ');
  s = s.replace(/\$\$?([^$]+)\$\$?/g, (m, tex) => ' ' + texSay(tex) + ' ');
  s = s.replace(/[’‘ʼ]/g, "'").replace(/[“”]/g, '"');   // curly quotes trip the TTS (doesn’t → gibberish)
  s = s.replace(/\b(Calc|Calculus|Type|Part|Unit)\s+(III|II|I)\b/g, (m, w, r) => `${w} ${{ I: 'one', II: 'two', III: 'three' }[r]}`);   // "Calc I" is Calc one, not calc-eye
  s = s.replace(/\bvs\.?/g, 'versus').replace(/\be\.g\./g, 'for example').replace(/\bi\.e\./g, 'that is').replace(/—/g, ', ').replace(/–/g, ' to ');
  return respell(s.replace(/\s+([,.;:?!])/g, '$1').replace(/,+([.;:?!,])/g, '$1').replace(/\s+/g, ' ').trim());
}
/* Spellings the voice gets right. Kokoro reads through espeak-ng (British): these were checked against its phonemes,
   e.g. "ay" comes out as "eye", "theta" as "THEE-ta", "Fermat" as "FUR-mat". The captions on screen keep the real spelling. */
const RESPELL = [
  [/\btheta\b/g, 'thayta'], [/\bbeta\b/g, 'bayta'],
  [/\bL'H[oô]pital/g, 'Low-pee-tahl'], [/\bFermat/g, 'Fair-mah'], [/\bCauchy/g, 'Koh-shee'], [/\bBernoulli/g, 'Ber-noolee'],
  [/\bLeibniz/g, 'Libe-nits'], [/\bLagrange/g, 'La-grahnj'], [/\bDescartes/g, 'Day-cart'], [/\bAgnesi/g, 'Ahn-yay-zee'],
  [/\bPythagorean/g, 'Pythagga-ree-an'],
  [/\bIVT\b/g, 'I V T'], [/\bMVT\b/g, 'M V T'], [/\bEVT\b/g, 'E V T'], [/\bLIATE\b/g, 'L I eigh T E'],
  [/\bn ?th\b/g, 'enth'], [/\bk ?th\b/g, 'kayth'],
  [/\bd ?(\w) ?\/ ?d ?(\w)\b/g, 'd $1 by d $2'],
  [/\b(\d) ?\/ ?(\d)\b/g, (m, a, b) => fracWords(+a, +b)],
  [/(\d) ?m ?\/ ?s\b/g, '$1 meters per second'], [/(\d) ?m cubed ?\/ ?min\b/g, '$1 cubic meters per minute'], [/(\d) ?cm cubed ?\/ ?s\b/g, '$1 cubic centimeters per second'],
  [/(\d) ?m squared\b/g, '$1 square meters'], [/(\d) ?m\b(?!')/g, '$1 meters'], [/(^|[^\d.])1 (meter|centimeter|foot|cubic meter|cubic centimeter)s\b/g, (m, p, u) => `${p}1 ${u}`], [/(^|[^\d.])1 feet\b/g, '$11 foot'], [/\bincreasing\/decreasing\b/g, 'increasing or decreasing'],
  [/(\d) ?ft\b/g, '$1 feet'], [/\bmph\b/g, 'miles per hour'], [/\bcm\b/g, 'centimeters'], [/\b(centimeters cubed|meters|feet|miles|centimeters) ?\/ ?s\b/g, '$1 per second'],
];
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const DENW = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['quarter', 'quarters'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'] };
const fracWords = (a, b) => DENW[b] ? `${NUMW[a]} ${DENW[b][a === 1 ? 0 : 1]}` : `${a} over ${b}`;
/* a year (after "in", "by", "around"...) is read in pairs: 1734 as "17 34", 1905 as "19 oh 5" */
const YEAR = /\b([Ii]n|[Bb]y|[Ss]ince|around|challenge of|'s) (1\d)(\d\d)\b(?![.,]?\d)/g;
const yearWords = (m, w, a, b) => `${w} ${a} ${b === '00' ? 'hundred' : b[0] === '0' ? 'oh ' + b[1] : b}`;
function respell(s) {
  s = s.replace(YEAR, yearWords);
  for (const [re, w] of RESPELL) s = s.replace(re, w);
  return s.replace(/:\s+/g, '. ');   // a colon gets a real pause: the voice runs straight through ":" otherwise
}
const GREEK = { alpha: 'alpha', beta: 'beta', gamma: 'gamma', delta: 'delta', epsilon: 'epsilon', varepsilon: 'epsilon', theta: 'theta', lambda: 'lambda', mu: 'mu', pi: 'pi', rho: 'rho', sigma: 'sigma', tau: 'tau', phi: 'phi', varphi: 'phi', omega: 'omega', Delta: 'delta', Sigma: 'sigma', Omega: 'omega' };
const FUNCS = { sin: 'sine', cos: 'cosine', tan: 'tangent', sec: 'secant', csc: 'cosecant', cot: 'cotangent', ln: 'the natural log of', log: 'log', exp: 'e to the', arcsin: 'arcsine', arccos: 'arccosine', arctan: 'arctangent', sinh: 'hyperbolic sine', cosh: 'hyperbolic cosine', max: 'the maximum of', min: 'the minimum of' };
const SYMS = { infty: 'infinity', to: 'approaches', rightarrow: 'goes to', Rightarrow: 'implies', Longrightarrow: 'implies', implies: 'implies', iff: 'if and only if', cdot: 'times', times: 'times', div: 'divided by', pm: 'plus or minus', le: 'is at most', leq: 'is at most', ge: 'is at least', geq: 'is at least', ne: 'is not equal to', neq: 'is not equal to', approx: 'is approximately', lfloor: 'the floor of', rfloor: ',', lceil: 'the ceiling of', rceil: ',', ast: 'star', sim: 'is like', equiv: 'is equivalent to', in: 'in', partial: 'partial', nabla: 'del', circ: 'composed with', ldots: 'and so on', cdots: 'and so on', dots: 'and so on', prime: 'prime', perp: 'is perpendicular to', parallel: 'is parallel to', langle: 'the vector', rangle: '', mid: 'such that', forall: 'for all', exists: 'there is' };
const SILENT = new Set(['left', 'right', 'displaystyle', 'textstyle', 'quad', 'qquad', 'big', 'Big', 'bigg', 'Bigg', 'limits', 'mathrm', 'mathbf', 'boldsymbol', 'mathit', 'operatorname', 'vec', 'hat', 'bar', 'overline', 'text', 'textbf']);
function texSay(tex) {
  let i = 0;
  const src = tex.replace(/\\[,;:! ]/g, ' ').replace(/\\\\/g, ', ').replace(/(\d)\s*\^\s*(?:\{\s*\\circ\s*\}|\\circ)/g, '$1\\text{degrees}');   // 48.2 degrees
  const peek = () => src[i];
  function group() {                       // read one argument: {…} or a single token
    while (src[i] === ' ') i++;
    if (src[i] === '{') { i++; const out = seq('}'); i++; return out; }
    if (src[i] === '\\') return cmd();
    const c = src[i++]; return c === undefined ? '' : c;
  }
  const simple = w => /^\s*[\w.]{1,3}\s*$/.test(w);
  function power(base) {
    const e = group().trim();
    if (e === '2') return base + ' squared';
    if (e === '3') return base + ' cubed';
    if ((e === '-1' || e === 'negative 1') && /sin|cos|tan/.test(base)) return 'inverse ' + base;
    if (e === '*' || e === 'ast') return base + ' star';
    if (e === '-' || e === '−') return base + ' from the left';
    if (e === '+') return base + ' from the right';
    if (e === "'" || e === 'prime') return base + ' prime';
    return base + ' to the ' + (simple(e) ? e : e + ',');
  }
  function cmd() {
    i++; let m = /^[A-Za-z]+/.exec(src.slice(i));
    if (!m) { const c = src[i++]; return c === '{' || c === '}' ? '' : c === '|' ? ' norm ' : ''; }
    const name = m[0]; i += name.length;
    if (name === 'frac' || name === 'dfrac' || name === 'tfrac') {
      const a = group(), b = group();
      const A = a.trim(), B = b.trim();
      if ((/^d\s?\w?$/.test(A) || /^partial\b/.test(A)) && (/^d\s?\w$/.test(B) || /^partial\b/.test(B))) return `${A} by ${B}`;   // dy/dx, ∂f/∂x
      const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'], DEN = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['quarter', 'quarters'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'] };
      if (/^\d$/.test(A) && DEN[B]) return `${NUM[+A]} ${DEN[B][+A === 1 ? 0 : 1]}`;
      return simple(a) && simple(b) ? `${a} over ${b}` : `the fraction ${a}, over ${b},`;
    }
    if (name === 'sqrt') {
      let n = ''; if (src[i] === '[') { const k = src.indexOf(']', i); n = src.slice(i + 1, k); i = k + 1; }
      const a = group(); return (n === '3' ? 'the cube root of ' : n ? `the ${n}th root of ` : 'the square root of ') + a + (simple(a) ? '' : ',');
    }
    if (name === 'lim') { const sub = src[i] === '_' ? (i++, group()) : ''; return sub ? `the limit as ${sub}, of` : 'the limit of'; }
    if (/^(int|iint|iiint|oint|oiint)$/.test(name)) {
      const kind = { int: 'the integral', iint: 'the double integral', iiint: 'the triple integral', oint: 'the line integral around a closed curve', oiint: 'the flux integral over a closed surface' }[name];
      let lo = '', hi = '';
      for (let k = 0; k < 2; k++) { while (src[i] === ' ') i++; if (src[i] === '_') { i++; lo = group(); } else if (src[i] === '^') { i++; hi = group(); } }
      return lo && hi ? `${kind} from ${lo} to ${hi} of` : lo ? `${kind} over ${lo} of` : `${kind} of`;
    }
    if (name === 'sum' || name === 'prod') {
      let lo = '', hi = '';
      for (let k = 0; k < 2; k++) { while (src[i] === ' ') i++; if (src[i] === '_') { i++; lo = group(); } else if (src[i] === '^') { i++; hi = group(); } }
      const w = name === 'sum' ? 'the sum' : 'the product';
      return lo && hi ? `${w} from ${lo} to ${hi} of` : `${w} of`;
    }
    if (name === 'text' || name === 'mathrm' || name === 'textbf' || name === 'operatorname') {   // words, kept whole: "cm", "min"
      while (src[i] === ' ') i++;
      if (src[i] === '{') { let depth = 0, k = i; for (; k < src.length; k++) { if (src[k] === '{') depth++; else if (src[k] === '}' && !--depth) break; } const raw = src.slice(i + 1, k); i = k + 1; return ' ' + raw + ' '; }
      return ' ' + group() + ' ';
    }
    if (name === 'begin' || name === 'end') { group(); return ', '; }
    if (FUNCS[name]) return FUNCS[name] + ' ';
    if (GREEK[name]) return ' ' + GREEK[name] + ' ';
    if (name in SYMS) return ' ' + SYMS[name] + ' ';
    if (SILENT.has(name)) return '';
    return ' ' + name + ' ';
  }
  function seq(stop) {
    let out = '', prevAtom = '';
    while (i < src.length && src[i] !== stop) {
      const c = src[i];
      let piece = '';
      if (c === '\\') piece = ' ' + cmd() + ' ';   // words from commands never run into their neighbours ("x cosine", not "xcosine")
      else if (c === '{') { i++; piece = seq('}'); i++; }
      else if (c === '^') { i++; out = out.slice(0, out.length - prevAtom.length); piece = ' ' + power(prevAtom.trim()) + ' '; }
      else if (c === '_') { i++; const s2 = group(); piece = ' sub ' + s2 + ' '; }
      else if (c === "'") { i++; piece = ' prime'; }
      else if (c === '=') { i++; piece = ' equals '; }
      else if (c === '+') { i++; piece = ' plus '; }
      else if (c === '-' || c === '−') { i++; piece = /\S\s*$/.test(out) && !/(equals|plus|minus|times|over|of|,|\()\s*$/.test(out) ? ' minus ' : ' negative '; }
      else if (c === '<') { i++; piece = ' is less than '; }
      else if (c === '>') { i++; piece = ' is greater than '; }
      else if (c === '|') { i++; const k = src.indexOf('|', i); if (k > i) { const inner = texSay(src.slice(i, k)); i = k + 1; piece = ` the absolute value of ${inner},`; } }
      else if (c === '(') {
        i++; const before = out.trim();
        piece = /(^|\s)[a-zA-Z](\s*prime)?$/.test(before) || /(sine|cosine|tangent|log of|secant)\s*$/.test(before) ? ' of ' : ' ';
      }
      else if (c === ')' || c === ']') {
        i++; let k = i; while (src[k] === ' ') k++;
        if (c === ']' && (src[k] === '_' || src[k] === '^')) {   // [F(x)] from a to b: an evaluation bar
          let lo = '', hi = ''; i = k;
          for (let n = 0; n < 2; n++) { while (src[i] === ' ') i++; if (src[i] === '_') { i++; lo = group(); } else if (src[i] === '^') { i++; hi = group(); } }
          piece = lo && hi ? `, evaluated from ${lo} to ${hi},` : ' ';
        } else if (src[k] === '^') { i = k + 1; piece = ', all ' + power('').trim() + ' '; }   // (x - 1) squared → "…, all squared"
        else piece = ' ';
      }
      else if (c === '[') { i++; piece = ' '; }
      else if (c === ',') { i++; piece = ', '; }
      else if (c === '/') { i++; piece = /\d\s*$/.test(out) && /^\s*\d/.test(src.slice(i)) ? '/' : ' over '; }   // 2/3 stays for word fractions
      else { i++; piece = /[A-Za-z]/.test(c) && /[A-Za-z0-9]$/.test(out) ? ' ' + c : c; }   // f sub x x, 2 x h: letters are read one by one
      prevAtom = piece; out += piece;
    }
    return out;
  }
  return seq(undefined).replace(/\bd([xyztuvrsAVS])\b/g, 'd $1').replace(/\bd (\w) over d (\w)\b/g, 'd $1 by d $2')
    .replace(/(^|[^\w'])[aA](?![\w'])/g, '$1eigh')   // the variable a is the letter A; a TTS reads a bare "a" as the article "uh", and "ay" as "eye".replace(/\s+/g, ' ').replace(/\s,/g, ',').replace(/,\s*,/g, ',').trim();
}

/* FNV-1a 32-bit, as 8 hex chars: stable file names for recorded clips */
function fnv(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
/* a clip is identified by voice + model + exact spoken text, so changing any of them makes a new clip */
const clipKey = (text, voice, model) => fnv(`${voice}|${model}|${text}`) + fnv(`${text}|${voice}`).slice(0, 4);

export const SpeechText = { speakable, texSay, clipKey };
export { speakable, texSay, clipKey };
