/* Core registry shared by content files and the app. Has no imports, so it is always evaluated first.
   Also loaded by scripts/voiceover.mjs (Node), so keep it free of browser APIs. */
export const R = String.raw;
export const CJ = {
  units: [],
  lessons: [],
  people: {},
  addUnit(u) { this.units.push(u); },
  addLesson(l) { this.lessons.push(l); },
  addPeople(p) { Object.assign(this.people, p); },
  practice: {},
  addPractice(id, p) { this.practice[id] = p; },
  origins: {},
  addOrigin(id, o) { this.origins[id] = o; },
  films: {},
  addFilm(id, f) { this.films[id] = f; },
  lessonTests: {},
  /* every test has variants A, B, …: the first registered is A. lessonTests[id] / tests[unit] stay variant A. */
  testVariants: {},
  addVariant(key, t) { (this.testVariants[key] = this.testVariants[key] || []).push(t); t.variant = String.fromCharCode(64 + this.testVariants[key].length); },
  variantsOf(key) { return this.testVariants[key] || []; },
  addLessonTest(id, t) { if (!this.lessonTests[id]) this.lessonTests[id] = t; this.addVariant('lesson:' + id, t); },
  tests: {},
  addTest(unitId, t) { if (!this.tests[unitId]) this.tests[unitId] = t; this.addVariant(unitId, t); },
  /* Relative difficulty across the whole course, 1 (gentlest) to 10 (hardest).
     A lesson can override it with its own `difficulty` field. */
  difficulty: {
    functions: 1, limits: 3, continuity: 3, derivative: 4, rules: 3.5, chain: 5,
    'related-rates': 6, shape: 5.5, optimization: 6.5, integral: 5, ftc: 6,
    techniques: 7.5, applications: 7, improper: 7, series: 6.5, convergence: 8.5, taylor: 8.5, parametric: 6.5,
    vectors: 5, curves: 6, partials: 5.5, gradient: 6.5, lagrange: 7.5, multiple: 8, fields: 8.5, theorems: 9.5,
  },
  lessonDifficulty(id) { const l = this.lesson(id); return (l && l.difficulty) ?? this.difficulty[id] ?? 5; },
  lesson(id) { return this.lessons.find(l => l.id === id); },
  unit(id) { return this.units.find(u => u.id === id); },
};
