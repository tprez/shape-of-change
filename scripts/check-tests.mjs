#!/usr/bin/env node
/*
  Check every lesson-test and unit-test variant.
    node scripts/check-tests.mjs            # all tests
    node scripts/check-tests.mjs limits     # only keys containing "limits"
  For each variant B, C … it compares with variant A: same number of problems, same topics (lesson
  tests) or lessons (unit tests), same mix of problem types, and no copied questions. For every
  variant it checks answers (num evaluates, expr parses and is finite over its domain, mc index valid)
  and renders every bit of math with KaTeX. Exit code 1 if anything fails.
*/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import katex from 'katex';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = f => import(pathToFileURL(path.join(ROOT, f)).href);
const { CJ } = await load('js/core.js');
for (const f of ['calc1.js', 'calc2.js', 'calc3.js', ...fs.readdirSync(path.join(ROOT, 'js/content')).filter(f => /^(l?test)-.*\.js$/.test(f)).sort()]) await load('js/content/' + f);
const { MathParse } = await load('js/mathparse.js');

const filter = process.argv[2] || '';
let errors = 0, warnings = 0, checked = 0;
const err = (where, msg) => { errors++; console.log(`  ✗ ${where}: ${msg}`); };
const warn = (where, msg) => { warnings++; console.log(`  ! ${where}: ${msg}`); };

function renderAll(where, s) {
  if (typeof s !== 'string') return;
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g; let m;
  while ((m = re.exec(s))) {
    const tex = m[1] || m[2];
    try { katex.renderToString(tex, { throwOnError: true, displayMode: !!m[1], strict: 'ignore', trust: true }); }
    catch (e) { err(where, `KaTeX: ${e.message.split('\n')[0].slice(0, 140)}  in  ${tex.slice(0, 80)}`); }
  }
}
const strings = p => [p.q, p.explain, p.reveal, p.topic, ...(p.choices || []), ...(p.steps || []).flatMap(s => typeof s === 'string' ? [s] : [s.title, s.html])].filter(Boolean);
const norm = s => String(s || '').replace(/\s+/g, ' ').trim();
const tally = (arr) => arr.reduce((o, k) => (o[k] = (o[k] || 0) + 1, o), {});
const sameTally = (a, b) => JSON.stringify(Object.entries(tally(a)).sort()) === JSON.stringify(Object.entries(tally(b)).sort());

function checkProblem(where, p) {
  for (const s of strings(p)) renderAll(where, s);
  if (!p.q) err(where, 'no question text');
  if (!(p.steps || []).length) err(where, 'no guided-solution steps');
  else if (p.steps.length < 2) warn(where, 'only one solution step');
  if (!p.explain && p.type !== 'self') warn(where, 'no explain line');
  switch (p.type) {
    case 'num': {
      let v; try { v = MathParse.evaluate(String(p.answer)); } catch (e) { return err(where, `num answer does not parse: ${p.answer} (${e.message})`); }
      if (!isFinite(v)) err(where, `num answer is not finite: ${p.answer}`);
      break;
    }
    case 'expr': {
      const vars = p.vars || ['x'];
      let f; try { f = MathParse.compile(String(p.answer), vars); } catch (e) { return err(where, `expr answer does not parse: ${p.answer} (${e.message})`); }
      const [a, b] = p.domain || [-3, 3]; let ok = 0;
      for (let i = 0; i < 12; i++) { const x = a + (b - a) * (i + 0.37) / 12; const args = vars.map((_, k) => x + k * 0.31); try { if (isFinite(f(...args))) ok++; } catch (e) { } }
      if (ok < 6) err(where, `expr answer is undefined over most of its domain [${a}, ${b}]: ${p.answer}`);
      // the answer must match itself through the same checker students go through
      try { const r = MathParse.equivalent(String(p.answer), String(p.answer), vars, p.domain, { upToConstant: p.antideriv || /C\s*=\s*0/.test(p.q || '') }); if (!r.ok) err(where, 'answer does not match itself in the grader'); } catch (e) { err(where, 'grader threw: ' + e.message); }
      break;
    }
    case 'mc': {
      const n = (p.choices || []).length;
      if (n < 3) err(where, `mc has ${n} choices`);
      if (!(Number.isInteger(p.answer) && p.answer >= 0 && p.answer < n)) err(where, `mc answer index ${p.answer} out of range`);
      if (new Set((p.choices || []).map(norm)).size !== n) err(where, 'mc has duplicate choices');
      break;
    }
    case 'self': if (!p.reveal) err(where, 'self-graded problem has no reveal (answer key)'); break;
    default: err(where, `unknown type ${p.type}`);
  }
}

const keys = Object.keys(CJ.testVariants).filter(k => k.includes(filter)).sort();
for (const key of keys) {
  const vs = CJ.variantsOf(key), A = vs[0], isL = key.startsWith('lesson:');
  const groupOf = p => isL ? (p.topic || 'General') : p.lesson;
  console.log(`${key}: ${vs.map(v => `${v.variant} (${v.problems.length})`).join(', ')}`);
  if (vs.length < 2) warn(key, 'only one variant');
  for (const T of vs) {
    T.problems.forEach((p, i) => { checked++; checkProblem(`${key} ${T.variant} Q${i + 1}`, p); });
    if (!isL) T.problems.forEach((p, i) => { if (!CJ.lesson(p.lesson)) err(`${key} ${T.variant} Q${i + 1}`, `unknown lesson "${p.lesson}"`); });
    if (T === A) continue;
    const w = `${key} ${T.variant}`;
    if (T.problems.length !== A.problems.length) err(w, `${T.problems.length} problems, version A has ${A.problems.length}`);
    if (!sameTally(T.problems.map(groupOf), A.problems.map(groupOf))) err(w, `${isL ? 'topics' : 'lessons'} differ from version A: ${JSON.stringify(tally(T.problems.map(groupOf)))} vs ${JSON.stringify(tally(A.problems.map(groupOf)))}`);
    if (!sameTally(T.problems.map(p => p.type), A.problems.map(p => p.type))) err(w, `problem types differ from version A: ${JSON.stringify(tally(T.problems.map(p => p.type)))} vs ${JSON.stringify(tally(A.problems.map(p => p.type)))}`);
    const aq = new Set(A.problems.map(p => norm(p.q)));
    T.problems.forEach((p, i) => { if (aq.has(norm(p.q))) err(`${w} Q${i + 1}`, 'same question as version A'); });
    if (T.minutes !== A.minutes) warn(w, `minutes ${T.minutes} vs ${A.minutes}`);
  }
}
console.log(`\n${keys.length} tests · ${checked} problems checked · ${errors} errors · ${warnings} warnings`);
process.exitCode = errors ? 1 : 0;
