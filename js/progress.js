/* Progress store (localStorage). All pages read through this API. */
import { App } from './app-registry.js';
import { CJ } from './core.js';

const KEY = 'shapeofchange.v1';
const blank = () => ({ v: 1, visited: {}, solved: {}, attempted: {}, origins: {}, quizzes: {}, tests: {}, films: {}, terms: {}, xp: 0, last: null, streak: { day: null, count: 0 }, badges: {} });
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = blank(); }
const listeners = new Set();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } listeners.forEach(f => f(S)); }
function today() { return new Date().toISOString().slice(0, 10); }
function bumpStreak() {
  const d = today();
  if (S.streak.day === d) return;
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  S.streak.count = S.streak.day === y ? S.streak.count + 1 : 1; S.streak.day = d;
}

const P = {
  get state() { return S; },
  on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  /* problem keys: `${lessonId}:${setName}:${index}`  (setName: 'Checkpoint' | 'Practice' | 'Challenge' | ...) */
  key(lessonId, set, i) { return `${lessonId}:${set}:${i}`; },
  result(key) { return S.solved[key] || null; },           // 'ok' | 'assist' | null
  record(key, how) {                                       // how: 'ok' | 'assist'
    const prev = S.solved[key];
    if (prev === 'ok') return 0;
    if (prev === 'assist' && how === 'assist') return 0;
    S.solved[key] = how;
    const xp = how === 'ok' ? (prev ? 6 : 10) : 4;
    S.xp += xp; bumpStreak(); save(); checkBadges();
    return xp;
  },
  /* a problem answered wrong: counts as an attempt (correct answers go through record) */
  attempt(key) { S.attempted = S.attempted || {}; if (S.solved[key] || S.attempted[key]) return; S.attempted[key] = Date.now(); save(); },
  /* true once any problem in the lesson (checkpoint, exercise set or lesson test) has been answered */
  lessonStarted(lessonId) {
    const pre = lessonId + ':', has = o => Object.keys(o || {}).some(k => k.startsWith(pre));
    return has(S.solved) || has(S.attempted) || !!S.tests['lesson:' + lessonId];
  },
  visit(lessonId) { if (!S.visited[lessonId]) S.visited[lessonId] = Date.now(); S.last = lessonId; bumpStreak(); save(); },
  originRead(lessonId) { if (!S.origins[lessonId]) { S.origins[lessonId] = Date.now(); save(); } },
  quiz(lessonId, correct) { if (S.quizzes[lessonId] === true) return 0; S.quizzes[lessonId] = !!correct; if (correct) S.xp += 5; save(); checkBadges(); return correct ? 5 : 0; },
  testResult(unitId, score, total, details, extra = {}) {
    const t = S.tests[unitId] || { best: 0, attempts: 0 };
    // every attempt, newest last. Saves from before this only kept the latest attempt: carry that one over.
    if (!t.history) t.history = t.last ? [{ score: t.last.score, total: t.last.total, date: t.last.date, mins: null, missed: null, details: t.last.details }] : [];
    t.attempts++; t.last = { score, total, date: Date.now(), details }; t.best = Math.max(t.best, score / total);
    t.history = t.history.concat({ score, total, date: Date.now(), variant: extra.variant || 'A', mins: extra.mins || null, missed: extra.missed || [], details }).slice(-40);
    S.tests[unitId] = t; S.xp += Math.round(score * 3); save(); checkBadges();
  },
  /* key terms whose definition card was opened: key → { first, last, n } */
  terms() { return S.terms || {}; },
  termSeen(key) {
    S.terms = S.terms || {};
    const t = S.terms[key] || { first: Date.now(), n: 0 };
    t.last = Date.now(); t.n++; S.terms[key] = t; save();
  },
  /* lesson films: furthest fraction watched (0..1) and check-in results */
  film(lessonId) { return (S.films || {})[lessonId] || null; },
  filmProgress(lessonId, frac, qs) {
    S.films = S.films || {};
    const f = S.films[lessonId] || { best: 0, done: false };
    const was = f.done;
    f.best = Math.max(f.best, Math.min(1, frac)); if (f.best >= 0.97) f.done = true;
    if (qs) f.qs = qs;
    S.films[lessonId] = f;
    if (f.done && !was) { S.xp += 15; bumpStreak(); }
    save(); return f.done && !was;
  },
  /* remembered check-in results per film: { questionIndex: 'right' | 'wrong' | 'skipped' } (latest answer wins; a skip never hides an answer) */
  filmMark(lessonId, i, st) {
    S.films = S.films || {};
    const f = S.films[lessonId] || (S.films[lessonId] = { best: 0, done: false });
    f.marks = f.marks || {};
    if (st === 'skipped' && f.marks[i]) return;
    f.marks[i] = st; save();
  },
  lessonTest(lessonId) { return S.tests['lesson:' + lessonId] || null; },
  setStats(lessonId, set, n) { let ok = 0, assist = 0; for (let i = 0; i < n; i++) { const r = S.solved[`${lessonId}:${set}:${i}`]; if (r === 'ok') ok++; else if (r === 'assist') assist++; } return { ok, assist, done: ok + assist, total: n }; },
  /* 'complete' when every Checkpoint problem is solved; 'progress' once any problem is attempted; else 'new' */
  lessonStatus(lessonId) {
    const L = CJ.lesson(lessonId); if (!L) return 'new';
    const st = P.setStats(lessonId, 'Checkpoint', L.checkpoints.length);
    if (L.checkpoints.length && st.done === L.checkpoints.length) return 'complete';
    return P.lessonStarted(lessonId) ? 'progress' : 'new';
  },
  unitStats(unitId) {
    const ls = CJ.lessons.filter(l => l.unit === unitId);
    const complete = ls.filter(l => P.lessonStatus(l.id) === 'complete').length;
    const progress = ls.filter(l => P.lessonStatus(l.id) === 'progress').length;
    return { total: ls.length, complete, progress, pct: ls.length ? complete / ls.length : 0 };
  },
  overall() { const t = CJ.lessons.length, c = CJ.lessons.filter(l => P.lessonStatus(l.id) === 'complete').length; return { total: t, complete: c, pct: t ? c / t : 0 }; },
  level() { return { level: 1 + Math.floor(S.xp / 120), into: S.xp % 120, need: 120 }; },
  reset() { S = blank(); save(); },
};

/* Achievements */
const BADGES = [
  { id: 'first', name: 'First Step', icon: '✦', desc: 'Solve your first problem', test: () => Object.keys(S.solved).length >= 1 },
  { id: 'limit', name: 'Approaching', icon: '→', desc: 'Complete the Limits lesson', test: () => P.lessonStatus('limits') === 'complete' },
  { id: 'derive', name: 'Instantaneous', icon: '∂', desc: 'Complete The Derivative', test: () => P.lessonStatus('derivative') === 'complete' },
  { id: 'ftc', name: 'Fundamental', icon: '∫', desc: 'Complete the Fundamental Theorem', test: () => P.lessonStatus('ftc') === 'complete' },
  { id: 'u1', name: 'Calculus I', icon: 'I', desc: 'Complete every Calc I lesson', test: () => P.unitStats('calc1').pct === 1 },
  { id: 'u2', name: 'Calculus II', icon: 'II', desc: 'Complete every Calc II lesson', test: () => P.unitStats('calc2').pct === 1 },
  { id: 'u3', name: 'Calculus III', icon: 'III', desc: 'Complete every Calc III lesson', test: () => P.unitStats('calc3').pct === 1 },
  { id: 'hist', name: 'Historian', icon: '📜', desc: 'Answer 5 history checks correctly', test: () => Object.values(S.quizzes).filter(Boolean).length >= 5 },
  { id: 'solo', name: 'No Hints Needed', icon: '★', desc: 'Solve 25 problems without help', test: () => Object.values(S.solved).filter(v => v === 'ok').length >= 25 },
  { id: 'chal', name: 'Challenger', icon: '⚡', desc: 'Solve 10 Challenge problems', test: () => Object.keys(S.solved).filter(k => k.includes(':Challenge:')).length >= 10 },
  { id: 'ace', name: 'Ace', icon: '🏆', desc: 'Score 90%+ on a unit test', test: () => Object.entries(S.tests).some(([k, t]) => !k.startsWith('lesson:') && t.best >= 0.9) },
  { id: 'streak', name: 'On a Roll', icon: '🔥', desc: 'Study 3 days in a row', test: () => S.streak.count >= 3 },
];
function checkBadges() {
  let changed = false;
  for (const b of BADGES) if (!S.badges[b.id] && b.test()) { S.badges[b.id] = Date.now(); changed = true; if (App && App.toast) App.toast(`Achievement unlocked: <b>${b.name}</b>`, 3200, "trophy"); }
  if (changed) save();
}
P.BADGES = BADGES;
P.checkBadges = checkBadges;
export { P as Progress };
