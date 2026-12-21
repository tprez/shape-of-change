/* Spoken text for lesson films: turns caption HTML with $TeX$ into words a narrator can read.
   Shared by the film player (browser) and scripts/voiceover.mjs (Node), so recorded clips and
   live speech always read the same text. Also provides clipKey(), the file name for a recorded clip. */
function speakable(html, say) {
  if (say) return say;
  let s = String(html).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, 'and').replace(/&lt;/g, ' less than ').replace(/&gt;/g, ' greater than ').replace(/&nbsp;/g, ' ');
  s = s.replace(/\$\$?([^$]+)\$\$?/g, (m, tex) => ' ' + texSay(tex) + ' ');
  s = s.replace(/[’‘ʼ]/g, "'").replace(/[“”]/g, '"');   // curly quotes trip the TTS (doesn’t → gibberish)
  s = s.replace(/\b(Calc|Calculus|Type|Part|Unit)\s+(III|II|I)\b/g, (m, w, r) => `${w} ${{ I: 'one', II: 'two', III: 'three' }[r]}`);   // "Calc I" is Calc one, not calc-eye
  s = s.replace(/\bvs\.?/g, 'versus').replace(/\be\.g\./g, 'for example').replace(/\bi\.e\./g, 'that is').replace(/—/g, ', ').replace(/–/g, ' to ');
  return s.replace(/\s+([,.;:?!])/g, '$1').replace(/,+([.;:?!,])/g, '$1').replace(/\s+/g, ' ').trim();
}
const GREEK = { alpha: 'alpha', beta: 'beta', gamma: 'gamma', delta: 'delta', epsilon: 'epsilon', varepsilon: 'epsilon', theta: 'theta', lambda: 'lambda', mu: 'mu', pi: 'pi', rho: 'rho', sigma: 'sigma', tau: 'tau', phi: 'phi', varphi: 'phi', omega: 'omega', Delta: 'delta', Sigma: 'sigma', Omega: 'omega' };
const FUNCS = { sin: 'sine', cos: 'cosine', tan: 'tangent', sec: 'secant', csc: 'cosecant', cot: 'cotangent', ln: 'the natural log of', log: 'log', exp: 'e to the', arcsin: 'arcsine', arccos: 'arccosine', arctan: 'arctangent', sinh: 'hyperbolic sine', cosh: 'hyperbolic cosine', max: 'the maximum of', min: 'the minimum of' };
const SYMS = { infty: 'infinity', to: 'approaches', rightarrow: 'goes to', Rightarrow: 'implies', Longrightarrow: 'implies', implies: 'implies', iff: 'if and only if', cdot: 'times', times: 'times', div: 'divided by', pm: 'plus or minus', le: 'is at most', leq: 'is at most', ge: 'is at least', geq: 'is at least', ne: 'is not equal to', neq: 'is not equal to', approx: 'is approximately', sim: 'is like', equiv: 'is equivalent to', in: 'in', partial: 'partial', nabla: 'del', circ: 'composed with', ldots: 'and so on', cdots: 'and so on', dots: 'and so on', prime: 'prime', perp: 'is perpendicular to', parallel: 'is parallel to', langle: 'the vector', rangle: '', mid: 'such that', forall: 'for all', exists: 'there is' };
const SILENT = new Set(['left', 'right', 'displaystyle', 'textstyle', 'quad', 'qquad', 'big', 'Big', 'bigg', 'Bigg', 'limits', 'mathrm', 'mathbf', 'boldsymbol', 'mathit', 'operatorname', 'vec', 'hat', 'bar', 'overline', 'text', 'textbf']);
function texSay(tex) {
  let i = 0;
  const src = tex.replace(/\\[,;:! ]/g, ' ').replace(/\\\\/g, ', ');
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
    if (name === 'text' || name === 'mathrm' || name === 'textbf' || name === 'operatorname') { const a = group(); return ' ' + a + ' '; }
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
      if (c === '\\') piece = cmd();
      else if (c === '{') { i++; piece = seq('}'); i++; }
      else if (c === '^') { i++; out = out.slice(0, out.length - prevAtom.length); piece = power(prevAtom.trim()); }
      else if (c === '_') { i++; const s2 = group(); piece = ' sub ' + s2; }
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
      else if (c === ')' || c === '[' || c === ']') { i++; piece = ' '; }
      else if (c === ',') { i++; piece = ', '; }
      else { i++; piece = c; }
      prevAtom = piece; out += piece;
    }
    return out;
  }
  return seq(undefined).replace(/\bd([xyztuvrsAVS])\b/g, 'd $1')
    .replace(/(^|[^\w'])[aA](?![\w'])/g, '$1ay')   // the variable a is the letter "ay"; a TTS reads a bare "a" as the article "uh".replace(/\s+/g, ' ').replace(/\s,/g, ',').replace(/,\s*,/g, ',').trim();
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
