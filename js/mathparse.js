/* Small safe expression parser: implicit multiplication, common functions, constants.
   MathParse.compile('2x sin(x)^2', ['x']) -> f(x)
   Also accepts: |x| (absolute value, nestable), sin^2 x, sin2x (= sin(2x)), x², √x, θ/theta,
   and letter runs split by longest match, so 'tan' stays a function even when t is a variable. */
const FUNCS = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan,
  sec: x => 1 / Math.cos(x), csc: x => 1 / Math.sin(x), cot: x => 1 / Math.tan(x),
  asin: Math.asin, acos: Math.acos, atan: Math.atan,
  arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
  ln: Math.log, log: Math.log10, sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp,
  floor: Math.floor, sign: Math.sign,
};
const CONSTS = { pi: Math.PI, e: Math.E, π: Math.PI };
const NAMES = Object.keys(FUNCS).concat(Object.keys(CONSTS)).sort((a, b) => b.length - a.length);

function tokenize(src, vars) {
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
  const s = src.replace(/\s+/g, ' ').replace(/[×·⋅]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/\*\*/g, '^')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => '^(' + [...m].map(c => SUP[c]).join('') + ')')
    .replace(/√/g, 'sqrt ');
  const out = [];
  let i = 0, absDepth = 0;
  const varNames = (vars || []).slice().sort((a, b) => b.length - a.length);
  while (i < s.length) {
    const c = s[i];
    if (c === ' ') { i++; continue; }
    if (/[0-9.]/.test(c)) {
      let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++;
      if (s[j] === 'E' && /[-+0-9]/.test(s[j + 1] || '')) { j++; if (/[-+]/.test(s[j])) j++; while (/[0-9]/.test(s[j] || '')) j++; }
      const v = parseFloat(s.slice(i, j));
      if (isNaN(v)) throw new Error('Bad number');
      out.push({ k: 'num', v }); i = j; continue;
    }
    if (/[a-zA-Zπθ_]/.test(c)) {
      // read a run of letters, then split it into known names / variables
      let j = i; while (j < s.length && /[a-zA-Zπθ_0-9]/.test(s[j]) && !(/[0-9]/.test(s[j]) && j === i)) {
        if (/[0-9]/.test(s[j])) break; j++;
      }
      let word = s.slice(i, j);
      while (word.length) {
        // longest match wins between variables and function/constant names; ties go to the variable
        let matched = null, len = 0;
        for (const v of varNames) if (word.startsWith(v) && v.length > len) { matched = { k: 'var', v }; len = v.length; }
        if (!matched && varNames.includes('θ') && word.toLowerCase().startsWith('theta')) { matched = { k: 'var', v: 'θ' }; len = 5; }
        for (const n of NAMES) if (n.length > len && word.toLowerCase().startsWith(n)) {
          matched = FUNCS[n] ? { k: 'fn', v: n } : { k: 'const', v: n }; len = n.length;
        }
        if (!matched) throw new Error('Unknown symbol "' + word + '"');
        out.push(matched);
        word = word.slice(len);
      }
      i = j; continue;
    }
    if (c === '|') {
      // open if nothing value-like precedes it (or no bar is open), otherwise close
      const prev = out[out.length - 1];
      const afterValue = prev && (prev.k === 'num' || prev.k === 'var' || prev.k === 'const' || (prev.k === 'op' && prev.v === ')'));
      if (!absDepth || !afterValue) { out.push({ k: 'fn', v: 'abs' }, { k: 'op', v: '(', bar: true }); absDepth++; }
      else { out.push({ k: 'op', v: ')' }); absDepth--; }
      i++; continue;
    }
    if ('+-*/^(),'.includes(c)) { out.push({ k: 'op', v: c }); i++; continue; }
    if (c === '[' || c === '{') { out.push({ k: 'op', v: '(' }); i++; continue; }
    if (c === ']' || c === '}') { out.push({ k: 'op', v: ')' }); i++; continue; }
    throw new Error('Unexpected "' + c + '"');
  }
  if (absDepth) throw new Error('Unmatched "|"');
  // insert implicit multiplication (marked, so function arguments like "sin 2x" can absorb it)
  const res = [];
  for (let t = 0; t < out.length; t++) {
    const a = res[res.length - 1], b = out[t];
    if (a) {
      const aEnd = a.k === 'num' || a.k === 'var' || a.k === 'const' || (a.k === 'op' && a.v === ')');
      const bStart = b.k === 'num' || b.k === 'var' || b.k === 'const' || b.k === 'fn' || (b.k === 'op' && b.v === '(');
      if (aEnd && bStart) res.push({ k: 'op', v: '*', imp: true });
    }
    res.push(b);
  }
  return res;
}

function parse(tokens) {
  let p = 0;
  const peek = () => tokens[p];
  const isOp = (v) => tokens[p] && tokens[p].k === 'op' && tokens[p].v === v;
  function expect(v) { if (!isOp(v)) throw new Error('Expected "' + v + '"'); p++; }
  function expr() {
    let node = term();
    while (isOp('+') || isOp('-')) { const op = tokens[p++].v; node = { op, a: node, b: term() }; }
    return node;
  }
  function term() {
    let node = unary();
    while (isOp('*') || isOp('/')) { const op = tokens[p++].v; node = { op, a: node, b: unary() }; }
    return node;
  }
  function unary() {
    if (isOp('-')) { p++; return { op: 'neg', a: unary() }; }
    if (isOp('+')) { p++; return unary(); }
    return power();
  }
  function power() {
    const base = call();
    if (isOp('^')) { p++; return { op: '^', a: base, b: unary() }; }
    return base;
  }
  function call() {
    const t = peek();
    if (!t) throw new Error('Unexpected end');
    if (t.k === 'fn') {
      p++;
      // allow sin^2(x)
      let pw = null;
      if (isOp('^')) { p++; pw = isOp('-') ? (p++, { op: 'neg', a: atom() }) : atom(); }
      const isImp = () => tokens[p] && tokens[p].k === 'op' && tokens[p].v === '*' && tokens[p].imp;
      if (pw && isImp()) p++;                 // sin^2 x
      let arg;
      if (isOp('(')) { p++; arg = expr(); expect(')'); }
      else {
        // bare argument: absorb an implicit product of plain factors, so sin 2x = sin(2x), but stop at
        // the next function so sin x cos x = sin(x)·cos(x)
        arg = power();
        while (isImp() && tokens[p + 1] && tokens[p + 1].k !== 'fn' && !(tokens[p + 1].k === 'op' && tokens[p + 1].v === '(')) {
          p++; arg = { op: '*', a: arg, b: power() };
        }
      }
      // sin^-1 x is the inverse function (textbook convention), not 1/sin x
      const INV = { sin: 'asin', cos: 'acos', tan: 'atan' };
      if (pw && pw.op === 'neg' && pw.a.op === 'num' && pw.a.v === 1 && INV[t.v]) return { op: 'fn', f: INV[t.v], a: arg };
      let node = { op: 'fn', f: t.v, a: arg };
      if (pw) node = { op: '^', a: node, b: pw };
      return node;
    }
    return atom();
  }
  function atom() {
    const t = tokens[p++];
    if (!t) throw new Error('Unexpected end');
    if (t.k === 'num') return { op: 'num', v: t.v };
    if (t.k === 'const') return { op: 'num', v: CONSTS[t.v] };
    if (t.k === 'var') return { op: 'var', v: t.v };
    if (t.k === 'op' && t.v === '(') { const n = expr(); expect(')'); return n; }
    if (t.k === 'op' && t.v === '-') return { op: 'neg', a: atom() };
    throw new Error('Unexpected "' + t.v + '"');
  }
  const tree = expr();
  if (p < tokens.length) throw new Error('Unexpected "' + tokens[p].v + '"');
  return tree;
}

function build(n) {
  switch (n.op) {
    case 'num': { const v = n.v; return () => v; }
    case 'var': { const k = n.v; return env => env[k]; }
    case 'neg': { const a = build(n.a); return env => -a(env); }
    case 'fn': { const f = FUNCS[n.f], a = build(n.a); return env => f(a(env)); }
    case '+': { const a = build(n.a), b = build(n.b); return env => a(env) + b(env); }
    case '-': { const a = build(n.a), b = build(n.b); return env => a(env) - b(env); }
    case '*': { const a = build(n.a), b = build(n.b); return env => a(env) * b(env); }
    case '/': { const a = build(n.a), b = build(n.b); return env => a(env) / b(env); }
    case '^': {
      const a = build(n.a), b = build(n.b);
      return env => {
        const x = a(env), y = b(env);
        if (x < 0 && !Number.isInteger(y)) {
          // real odd roots like x^(1/3)
          const inv = 1 / y;
          if (Math.abs(inv - Math.round(inv)) < 1e-9 && Math.round(inv) % 2 !== 0) return -Math.pow(-x, y);
        }
        return Math.pow(x, y);
      };
    }
  }
  throw new Error('bad node');
}

function compile(src, vars) {
  vars = vars || ['x'];
  const ev = build(parse(tokenize(String(src), vars)));
  const fn = (...args) => { const env = {}; vars.forEach((v, i) => env[v] = args[i]); return ev(env); };
  fn.env = ev;
  return fn;
}

function evaluate(src) { return compile(src, [])(); }

/* Compare two one-variable expressions numerically at sample points. */
/* opts.upToConstant: accept answers that differ by a constant (antiderivatives, "+ C"). */
function equivalent(userSrc, answerSrc, vars, domain, opts) {
  vars = vars || ['x']; opts = opts || {};
  let offset = null;
  const [lo, hi] = domain || [-2.7, 2.9];
  let f, g;
  try { f = compile(userSrc, vars); } catch (e) { return { ok: false, error: e.message }; }
  g = compile(answerSrc, vars);
  let tested = 0, good = 0;
  for (let k = 0; k < 40 && tested < 12; k++) {
    const pts = vars.map((_, i) => lo + (hi - lo) * ((k * 0.6180339887 + i * 0.37 + 0.13) % 1));
    const a = g(...pts), b = f(...pts);
    if (!isFinite(a) || Math.abs(a) > 1e8) continue;
    tested++;
    if (!isFinite(b)) continue;
    if (opts.upToConstant && offset === null) offset = b - a;
    const shift = opts.upToConstant ? offset : 0;
    if (Math.abs(a + shift - b) <= 1e-6 + 1e-4 * Math.max(Math.abs(a), Math.abs(b))) good++;
  }
  if (tested === 0) return { ok: false, error: 'Could not test' };
  return { ok: good === tested };
}

export const MathParse = { compile, evaluate, equivalent, FUNCS };
