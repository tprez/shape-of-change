/* Lesson films: Sequences & Series, Convergence Tests, Power & Taylor Series (Calculus II, lessons 4–6).
   Format: docs/FILM_SPEC.md. All TeX is written with String.raw, so backslashes are single. */
import { CJ, R } from '../core.js';

(function () {
  const R = String.raw;

  /* ---------- helpers: generated items and polynomial strings ---------- */
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  // Polynomial in x from terms [coefficient numerator, denominator, power].
  function poly(terms) {
    return terms.map(([c, d, p], i) => {
      const sign = c < 0 ? '-' : (i ? '+' : '');
      const m = Math.abs(c);
      const body = p === 0 ? String(m) : (m === 1 ? '' : m + '*') + (p === 1 ? 'x' : 'x^' + p);
      return sign + body + (d === 1 ? '' : '/' + d);
    }).join('');
  }
  const geoT = n => poly(range(0, n).map(k => [1, 1, k]));                                   // 1 + x + ... + x^n
  const expT = n => poly(range(0, n).map(k => [1, fact(k), k]));                              // e^x
  const sinT = n => poly(range(0, n).filter(k => k % 2).map(k => [((k - 1) / 2) % 2 ? -1 : 1, fact(k), k]));
  const atanT = n => poly(range(0, n).filter(k => k % 2).map(k => [((k - 1) / 2) % 2 ? -1 : 1, k, k]));
  const lnT = n => poly(range(1, n).map(k => [k % 2 ? 1 : -1, k, k]));                        // ln(1+x)
  const logT = n => poly(range(1, n).map(k => [1, k, k]));                                    // sum x^n / n
  const gaussT = m => poly(range(0, m).map(k => [k % 2 ? -1 : 1, fact(k), 2 * k]));           // e^(-x^2)

  // Partial sums S[1..N] of a term function.
  function partial(term, N) { const S = []; let s = 0; for (let n = 1; n <= N; n++) { s += term(n); S[n] = s; } return S; }

  // One dot per index n, appearing one after another.
  function dots(n0, n1, y, o) {
    return range(n0, n1).map((n, i) => {
      const t = o.t0 + i * o.dt;
      return { type: 'dot', x: n, y: y(n), r: o.r || 4.5, color: o.color || 'u', at: o.until ? [t, o.until] : t };
    });
  }
  // Segments joining consecutive points [n, S[n]], each traced in turn.
  function path(S, n0, n1, o) {
    const out = [];
    for (let n = n0, i = 0; n < n1; n++, i++) {
      const t = o.t0 + i * o.dt;
      out.push({ type: 'line', from: [n, S[n]], to: [n + 1, S[n + 1]], trace: [t, t + o.dt], color: o.color || 'u', width: 1.6, at: o.until ? [t, o.until] : t });
    }
    return out;
  }
  // Halving a unit square: alternate vertical and horizontal cuts.
  function squarePieces(times) {
    let x0 = 0, x1 = 1, y0 = 0, y1 = 1;
    const pieces = [];
    times.forEach((t, k) => {
      let p;
      if (k % 2 === 0) { const xm = (x0 + x1) / 2; p = [x0, xm, y0, y1]; x0 = xm; }
      else { const ym = (y0 + y1) / 2; p = [x0, x1, y0, ym]; y0 = ym; }
      pieces.push({ box: p, item: { type: 'poly', points: [[p[0], p[2]], [p[1], p[2]], [p[1], p[3]], [p[0], p[3]]], opacity: 0.32, at: t } });
    });
    return pieces;
  }

  const LN2 = Math.LN2;
  const H = partial(n => 1 / n, 40);                  // harmonic partial sums
  const Q = partial(n => 1 / (n * n), 40);            // sum 1/n^2
  const A = partial(n => (n % 2 ? 1 : -1) / n, 30);   // alternating harmonic
  const sq = squarePieces([1, 5, 7, 9, 10.5, 11.5, 12.3, 13, 13.6, 14.1, 14.5, 14.9]);
  const sqLabels = [R`\tfrac12`, R`\tfrac14`, R`\tfrac18`, R`\tfrac1{16}`].map((tex, k) => {
    const b = sq[k].box;
    return { type: 'tex', tex, xy: [(b[0] + b[1]) / 2, (b[2] + b[3]) / 2], size: k < 2 ? 'md' : 'sm', color: 'white', at: [[1, 5, 7, 9][k] + 0.4, 26] };
  });

  /* ================================================================== */
  /* Sequences & Series                                                  */
  /* ================================================================== */
  CJ.addFilm('series', {
    title: 'Sequences & Series, in motion',
    scenes: [
      {
        title: 'Adding up infinitely many things', kind: 'title', dur: 8,
        kicker: 'Calculus II · Lesson 4 · Film', heading: 'Sequences & Series', sub: 'Adding up infinitely many things.',
        captions: [[0.4, R`Can infinitely many positive numbers add up to something finite?`], [4.2, R`They can. This film shows when, and how to find the total.`]],
      },
      {
        title: 'Halfway to the wall', kind: '2d', dur: 26, view: [-0.2, 1.3, -0.6, 0.75], grid: false,
        captions: [
          [0, R`Walk halfway to a wall. Then half of the distance that is left. Then half again.`],
          [5, R`Each step is half the one before: $\dfrac12$, then $\dfrac14$, then $\dfrac18$, and so on.`],
          [10, R`You take infinitely many steps, yet you never pass the wall. The total distance is exactly 1.`],
          [15, R`Around 450 BCE, Zeno of Elea used this to argue that motion is impossible: infinitely many tasks can never be finished.`],
          [21, R`The answer took two thousand years and the idea of a limit. This film makes that sum precise.`],
        ],
        items: [
          { type: 'line', from: [0, -0.02], to: [1, -0.02], color: 'muted', width: 1.4 },
          { type: 'line', from: [1, -0.35], to: [1, 0.55], color: 'amber', width: 5 },
          { type: 'label', text: 'wall', xy: [1.04, 0.45], color: 'amber' },
          { type: 'label', text: 'start', xy: [-0.02, -0.14], color: 'muted' },
          ...range(1, 5).map(k => ({ type: 'arrow', from: [1 - Math.pow(2, 1 - k), 0.12], to: [1 - Math.pow(2, -k), 0.12], trace: [[1, 2.6, 4, 5.2, 6.2][k - 1], [2.4, 3.8, 5, 6, 6.8][k - 1]], at: [1, 2.6, 4, 5.2, 6.2][k - 1], width: 2.6 })),
          { type: 'dot', x: { k: [[0.6, 0], [2.4, 0.5], [3.8, 0.75], [5, 0.875], [6, 0.9375], [6.8, 0.96875], [12, 0.999]] }, y: 0.12, color: 'amber' },
          { type: 'tex', tex: R`\tfrac12`, xy: [0.25, 0.3], size: 'md', at: 2.4 },
          { type: 'tex', tex: R`\tfrac14`, xy: [0.625, 0.3], size: 'md', at: 3.8 },
          { type: 'tex', tex: R`\tfrac18`, xy: [0.8125, 0.3], size: 'sm', at: 5 },
          { type: 'tex', tex: R`\dfrac12 + \dfrac14 + \dfrac18 + \dfrac1{16} + \cdots = 1`, pos: [0.5, 0.14], size: 'lg', at: 10 },
        ],
      },
      {
        title: 'Sequences', kind: '2d', dur: 33, view: [0, 13, -0.25, 1.35],
        captions: [
          [0, R`A sequence is an infinite list $a_1, a_2, a_3, \dots$ Here is $a_n = \dfrac{n}{n+1}$: one half, two thirds, three quarters.`],
          [6, R`It is really a function whose inputs are the positive integers. The dashed curve $y = \dfrac{x}{x+1}$ passes through every dot.`],
          [12, R`The dots climb toward the line $y = 1$ and stay close to it. The sequence converges: $a_n \to 1$.`],
          [18, R`A second sequence, $\left(\dfrac12\right)^n$, drops toward 0. All your limit tools work on sequences.`],
          [24, R`Even L'Hôpital. Treat $\dfrac{\ln n}{n}$ as $\dfrac{\ln x}{x}$; the ratio of derivatives is $\dfrac{1/x}{1} \to 0$.`],
          [29, R`For ratios of polynomials in $n$, divide top and bottom by the highest power of $n$.`],
        ],
        items: [
          ...dots(1, 12, n => n / (n + 1), { t0: 0.8, dt: 0.35 }),
          { type: 'fn', f: 'x/(x+1)', from: 1, to: 12.8, dash: [6, 6], color: 'muted', width: 1.6, trace: [6, 9], at: 6 },
          { type: 'hline', y: 1, color: 'amber', at: 12 },
          { type: 'tex', tex: R`a_n = \dfrac{n}{n+1} \to 1`, pos: [0.62, 0.52], size: 'md', at: [12, 18] },
          ...dots(1, 12, n => Math.pow(0.5, n), { t0: 18.2, dt: 0.3, color: 'violet' }),
          { type: 'tex', tex: R`\left(\tfrac12\right)^n \to 0`, pos: [0.62, 0.52], size: 'md', color: 'violet', at: [18.6, 24] },
          { type: 'fn', f: 'ln(x)/x', from: 1, to: 12.8, dash: [6, 6], color: 'blue', width: 1.6, trace: [24, 27], at: 24 },
          ...dots(1, 12, n => Math.log(n) / n, { t0: 24.2, dt: 0.25, color: 'blue' }),
          { type: 'tex', tex: R`\dfrac{\ln n}{n} \to 0`, pos: [0.62, 0.52], size: 'md', color: 'blue', at: 24.6 },
        ],
        questions: [{
          at: 32, type: 'num', q: R`Find $\displaystyle\lim_{n\to\infty}\dfrac{2n+3}{5n-1}$.`, answer: '2/5',
          explain: R`Divide top and bottom by $n$: $\dfrac{2 + 3/n}{5 - 1/n} \to \dfrac25$.`,
        }],
      },
      {
        title: 'Terms and partial sums', kind: '2d', dur: 36, view: [0, 9.5, -0.15, 1.3],
        keys: [{ at: 21, label: 'What a series sum means' }],
        captions: [
          [0, R`A series adds up the terms of a sequence. The bars are the terms of $\sum \left(\dfrac12\right)^n$: one half, one quarter, one eighth.`],
          [6, R`We cannot add infinitely many numbers at once, so we add the first $N$ and call that the partial sum $S_N$.`],
          [11, R`Plot the partial sums: $S_1 = 0.5$, $S_2 = 0.75$, $S_3 = 0.875$. Each new bar nudges the total up.`],
          [16, R`The partial sums close in on 1. That limit is what we mean by the sum of the series.`],
          [21, R`So $\sum a_n = \lim_{N\to\infty} S_N$. The series converges when its partial sums settle down.`],
          [26, R`Keep the two sequences apart: the terms $a_n$ shrink to 0, while the partial sums $S_N$ head to 1.`],
          [31, R`Mixing them up is the most common source of errors in this whole unit.`],
        ],
        items: [
          { type: 'riemann', f: '0.5^x', a: 0.5, b: 8.5, n: 8, rule: 'mid', sum: false, color: 'violet', trace: [1, 5] },
          { type: 'tex', tex: R`S_N = a_1 + a_2 + \cdots + a_N`, pos: [0.5, 0.11], size: 'md', at: [6, 20.6] },
          ...path(partial(n => Math.pow(0.5, n), 8), 1, 8, { t0: 11.6, dt: 0.45 }),
          ...dots(1, 8, n => 1 - Math.pow(0.5, n), { t0: 11.2, dt: 0.45 }),
          { type: 'hline', y: 1, color: 'amber', at: 16 },
          { type: 'tex', tex: R`\sum_{n=1}^{\infty} a_n = \lim_{N\to\infty} S_N`, pos: [0.64, 0.47], size: 'lg', at: 21 },
          { type: 'label', text: 'terms aₙ → 0', xy: [5.6, 0.12], color: 'violet', at: 26 },
          { type: 'label', text: 'partial sums Sₙ → 1', xy: [5.6, 1.1], color: 'u', at: 26 },
        ],
        questions: [{
          at: 35, type: 'mc', q: R`A series $\sum a_n$ converges when which sequence approaches a finite limit?`,
          choices: [R`The partial sums $S_N$`, R`The terms $a_n$`, R`The ratios $\dfrac{a_{n+1}}{a_n}$`, R`The differences $a_{n+1} - a_n$`], answer: 0,
          explain: R`By definition $\sum a_n = \lim S_N$. The terms going to 0 is not enough on its own.`,
        }],
      },
      {
        title: 'The geometric trick', kind: 'board', dur: 30, heading: 'Geometric series',
        keys: [{ at: 20, label: 'The geometric series sum' }],
        lines: [
          [1, R`S_N = a + ar + ar^2 + \cdots + ar^{N-1}`, 'N terms, ratio r'],
          [5, R`r\,S_N = ar + ar^2 + \cdots + ar^{N-1} + ar^N`, 'multiply by r'],
          [10, R`S_N - r\,S_N = a - ar^N`, 'the middle cancels'],
          [15, R`S_N = \dfrac{a\,(1 - r^N)}{1 - r}`, 'solve'],
          [20, R`\sum_{n=0}^{\infty} a\,r^n = \dfrac{a}{1-r} \qquad (|r| < 1)`, 'r^N → 0'],
        ],
        captions: [
          [0, R`In a geometric series each term is the one before times a fixed ratio $r$. Here are its first $N$ terms.`],
          [5, R`Multiply every term by $r$. Each one slides over into the next position.`],
          [10, R`Now subtract. Every term in the middle cancels, leaving only the first and the last.`],
          [15, R`Solve for the partial sum: $S_N = \dfrac{a(1 - r^N)}{1 - r}$.`],
          [20, R`If $|r| < 1$, then $r^N \to 0$, and the sum is the first term over one minus the ratio.`],
          [25, R`If $|r| \ge 1$, the terms never shrink, and the series diverges.`],
        ],
      },
      {
        title: 'Filling the square', kind: '2d', dur: 26, view: [-0.6, 1.6, -0.4, 1.15], equal: true, grid: false,
        captions: [
          [0, R`Here is the same series as area. Start with a unit square and shade half of it.`],
          [5, R`Shade half of what is left: one quarter. Then half of what remains: one eighth.`],
          [10, R`Each piece is half the previous one, so the ratio is $r = \dfrac12$.`],
          [14.5, R`The pieces fill the square completely and never spill over. The total is its area, 1.`],
          [20, R`The formula agrees: $a = \dfrac12$ and $r = \dfrac12$, so the sum is $\dfrac{1/2}{1 - 1/2} = 1$.`],
        ],
        items: [
          { type: 'poly', points: [[0, 0], [1, 0], [1, 1], [0, 1]], color: 'white', opacity: 0.03 },
          ...sq.map(p => p.item),
          ...sqLabels,
          { type: 'tex', tex: R`\dfrac12 + \dfrac14 + \dfrac18 + \cdots`, pos: [0.16, 0.45], size: 'md', at: 10 },
          { type: 'tex', tex: R`\dfrac{1/2}{1 - 1/2} = 1`, pos: [0.84, 0.45], size: 'md', color: 'amber', at: 20 },
        ],
      },
      {
        title: 'When does it converge?', kind: '2d', dur: 28, view: [0, 20, -1, 8],
        captions: [
          [0, R`Here are the partial sums of $1 + r + r^2 + \cdots$, plotted against $N$. With $r = 0.5$ they level off at 2.`],
          [6, R`Push $r$ up to $0.8$. The sums rise higher and more slowly, but still level off, now at $\dfrac{1}{1 - 0.8} = 5$.`],
          [12, R`As long as $|r| < 1$, the powers $r^N$ shrink to 0 and the partial sums settle at $\dfrac{a}{1-r}$.`],
          [17.5, R`Now let $r$ pass 1. The terms stop shrinking, and the partial sums run off the top of the screen.`],
          [23, R`The dividing line is sharp: a geometric series converges exactly when $|r| < 1$.`],
        ],
        items: (function () {
          const r = { k: [[0, 0.5], [6, 0.5], [11, 0.8], [17.5, 0.8], [22, 1.08]] };
          return [
            { type: 'fn', f: '(1-r^x)/(1-r)', params: { r }, from: 0, to: 20, color: 'muted', width: 1.4, trace: [0.6, 3] },
            ...range(1, 20).map(N => ({ type: 'dot', f: '(1-r^x)/(1-r)', params: { r }, x: N, r: 4.5, at: 0.6 + N * 0.12 })),
            { type: 'fn', f: '1/(1-r)+0*x', params: { r }, dash: [6, 6], color: 'amber', width: 1.6, at: [2, 17.6] },
            { type: 'tex', tex: R`S_N = \dfrac{1 - r^N}{1 - r}`, pos: [0.25, 0.13], size: 'md', at: 0.6 },
            { type: 'tex', tex: R`r = 0.5`, pos: [0.25, 0.28], size: 'md', color: 'amber', at: [0.6, 6.5] },
            { type: 'tex', tex: R`r = 0.8`, pos: [0.25, 0.28], size: 'md', color: 'amber', at: [11, 17.4] },
            { type: 'tex', tex: R`r = 1.08`, pos: [0.8, 0.7], size: 'md', color: 'red', at: 22 },
          ];
        })(),
      },
      {
        title: 'Find a and r', kind: 'board', dur: 30, heading: 'Worked example',
        lines: [
          [1, R`0.\overline{36} = \dfrac{36}{100} + \dfrac{36}{100^2} + \dfrac{36}{100^3} + \cdots`, 'a repeating decimal'],
          [6, R`a = \dfrac{36}{100}, \qquad r = \dfrac{1}{100}`, 'first term, ratio'],
          [10.5, R`\dfrac{a}{1-r} = \dfrac{36/100}{99/100} = \dfrac{36}{99} = \dfrac{4}{11}`, 'sum'],
          [17, R`\sum_{n=1}^{\infty} \dfrac{3}{2^n} = \dfrac{3/2}{1 - 1/2} = 3`, 'a is the first term, whatever the index'],
        ],
        captions: [
          [0, R`A worked example. The repeating decimal $0.363636\ldots$ is a geometric series in disguise.`],
          [6, R`The first term is $\dfrac{36}{100}$, and each block of digits is $\dfrac{1}{100}$ of the one before.`],
          [10.5, R`First term over one minus the ratio gives $\dfrac{36}{99}$, which reduces to $\dfrac{4}{11}$.`],
          [17, R`Watch the starting index. For $\sum_{n=1}^{\infty} \dfrac{3}{2^n}$ the first term is $\dfrac32$, not 3, so the sum is 3.`],
          [24, R`Write out the first few terms: $a$ is the first one you see, and $r$ is the ratio of any term to the one before.`],
        ],
        questions: [{
          at: 29, type: 'num', q: R`Find $\displaystyle\sum_{n=2}^{\infty}\left(\dfrac12\right)^n$.`, answer: '1/2',
          explain: R`The first term is $\left(\tfrac12\right)^2 = \dfrac14$ and $r = \dfrac12$, so the sum is $\dfrac{1/4}{1/2} = \dfrac12$.`,
        }],
      },
      {
        title: 'Telescoping series', kind: 'board', dur: 30, heading: 'Telescoping',
        lines: [
          [1, R`\sum_{n=1}^{\infty} \dfrac{1}{n(n+1)}`, 'not geometric'],
          [4.5, R`\dfrac{1}{n(n+1)} = \dfrac{1}{n} - \dfrac{1}{n+1}`, 'partial fractions'],
          [9.5, R`S_N = \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots + \left(\tfrac1N - \tfrac{1}{N+1}\right)`, 'write it out'],
          [15.5, R`S_N = 1 - \dfrac{1}{N+1}`, 'the middle collapses'],
          [20.5, R`\sum_{n=1}^{\infty} \dfrac{1}{n(n+1)} = \lim_{N\to\infty}\left(1 - \dfrac{1}{N+1}\right) = 1`, 'take the limit'],
        ],
        captions: [
          [0, R`Some series collapse like a folding telescope. Try $\sum \dfrac{1}{n(n+1)}$, which is not geometric.`],
          [4.5, R`Partial fractions split each term into a difference: $\dfrac1n - \dfrac{1}{n+1}$.`],
          [9.5, R`Write out the partial sum. Each negative piece cancels the positive piece right after it.`],
          [15.5, R`Only the very first and very last pieces survive: $S_N = 1 - \dfrac{1}{N+1}$.`],
          [20.5, R`As $N \to \infty$ the last piece vanishes, so the series converges to 1.`],
          [25, R`The recipe: find which pieces survive the cancellation, then let $N$ run to infinity.`],
        ],
      },
      {
        title: 'Watching it collapse', kind: '2d', dur: 24, view: [0, 13, -0.15, 1.3],
        captions: [
          [0, R`Here are the terms $\dfrac{1}{n(n+1)}$ as bars: one half, one sixth, one twelfth, shrinking fast.`],
          [4.5, R`And here are the partial sums: $\dfrac12$, $\dfrac23$, $\dfrac34$, $\dfrac45$, a pattern you can now predict.`],
          [9.5, R`They sit exactly on the curve $1 - \dfrac{1}{x+1}$ and climb toward 1.`],
          [14, R`Each partial sum falls short of 1 by exactly $\dfrac{1}{N+1}$, a gap that closes as $N$ grows.`],
          [19, R`Telescoping is rare, but when you spot it, the partial sums come in closed form.`],
        ],
        items: [
          { type: 'riemann', f: '1/(x*(x+1))', a: 0.5, b: 12.5, n: 12, rule: 'mid', sum: false, color: 'violet', trace: [0.8, 4] },
          ...dots(1, 12, n => 1 - 1 / (n + 1), { t0: 4.6, dt: 0.4 }),
          { type: 'fn', f: '1-1/(x+1)', from: 1, to: 12.8, dash: [6, 6], color: 'muted', width: 1.6, trace: [9.5, 12], at: 9.5 },
          { type: 'hline', y: 1, color: 'amber', at: 10 },
          { type: 'tex', tex: R`S_N = 1 - \dfrac{1}{N+1}`, pos: [0.64, 0.5], size: 'lg', at: 10 },
        ],
        questions: [{
          at: 23, type: 'num', q: R`Find $\displaystyle\sum_{n=1}^{\infty}\left(\dfrac{1}{n+1} - \dfrac{1}{n+2}\right)$.`, answer: '1/2',
          explain: R`The partial sums telescope to $S_N = \dfrac12 - \dfrac{1}{N+2}$, which tends to $\dfrac12$.`,
        }],
      },
      {
        title: 'The nth-term test', kind: 'board', dur: 23, heading: 'Test for divergence',
        lines: [
          [1, R`\lim_{n\to\infty} a_n \ne 0 \;\Longrightarrow\; \sum a_n \text{ diverges}`, 'nth-term test'],
          [7, R`\sum_{n=1}^{\infty} \dfrac{n}{n+1}: \qquad a_n \to 1 \ne 0`, 'diverges'],
          [13, R`a_n \to 0 \;\Longrightarrow\; \text{no conclusion}`, 'the test is silent'],
        ],
        captions: [
          [0, R`If the terms do not shrink to 0, you keep adding sizable amounts forever. The sum cannot settle.`],
          [7, R`For $\sum \dfrac{n}{n+1}$ the terms head to 1, not 0. You are adding almost 1, forever. It diverges.`],
          [13, R`But the test only works one way. If the terms do go to 0, it tells you nothing at all.`],
          [18.5, R`The harmonic series is the warning. Its terms shrink to 0, and yet it diverges.`],
        ],
      },
      {
        title: 'The harmonic series', kind: '2d', dur: 32, view: [0, 31, -0.3, 4.6],
        keys: [{ at: 16.5, label: 'Why the harmonic series diverges' }],
        captions: [
          [0, R`The harmonic series $1 + \dfrac12 + \dfrac13 + \cdots$. Its bars shrink toward 0.`],
          [4.5, R`Yet its partial sums keep climbing. After 30 terms they pass 3.99, and they never level off.`],
          [11, R`They grow like $\ln N$, the dashed curve: slowly, but without any bound.`],
          [16.5, R`A proof: group the terms. $\dfrac13 + \dfrac14$ is more than $\dfrac12$, and so is $\dfrac15 + \cdots + \dfrac18$.`],
          [23, R`Each new group adds at least another $\dfrac12$. Infinitely many halves add up to infinity.`],
          [27.5, R`Terms shrinking to 0 is necessary for convergence, but it is not enough.`],
        ],
        items: [
          { type: 'riemann', f: '1/x', a: 0.5, b: 30.5, n: 30, rule: 'mid', sum: false, color: 'violet', trace: [0.8, 4] },
          ...dots(1, 30, n => H[n], { t0: 4.6, dt: 0.2 }),
          { type: 'fn', f: 'ln(x)+0.5772', from: 1, to: 30.8, dash: [6, 6], color: 'amber', width: 1.6, trace: [11, 14], at: 11 },
          { type: 'note', kicker: 'Grouping', html: R`$\dfrac13 + \dfrac14 > \dfrac12$<br>$\dfrac15 + \dfrac16 + \dfrac17 + \dfrac18 > \dfrac12$<br>$\dfrac19 + \cdots + \dfrac1{16} > \dfrac12$`, pos: [0.74, 0.55], at: 16.5 },
        ],
        questions: [{
          at: 31.5, type: 'mc', q: R`The terms of a series satisfy $a_n \to 0$. What does the nth-term test tell you?`,
          choices: [R`Nothing: the series may converge or diverge`, R`The series converges`, R`The series diverges`, R`The sum is 0`], answer: 0,
          explain: R`The test only detects divergence when $a_n \not\to 0$. The harmonic series and $\sum \dfrac{1}{n^2}$ both have $a_n \to 0$; one diverges, one converges.`,
        }],
      },
      {
        title: 'A surprise from Euler', kind: '2d', dur: 21, view: [0, 31, -0.2, 2.1],
        captions: [
          [0, R`Compare $1 + \dfrac14 + \dfrac19 + \dfrac1{16} + \cdots$. Its terms shrink much faster, and its partial sums level off.`],
          [6, R`In 1734 the young Leonhard Euler found the exact sum, a problem that had beaten the Bernoullis.`],
          [11, R`It is $\dfrac{\pi^2}{6} \approx 1.645$. Nobody expected $\pi$, a number about circles, to appear here.`],
          [16.5, R`Shrinking like $\dfrac{1}{n^2}$ is fast enough; shrinking like $\dfrac1n$ is not. The next lesson explains why.`],
        ],
        items: [
          { type: 'riemann', f: '1/x^2', a: 0.5, b: 30.5, n: 30, rule: 'mid', sum: false, color: 'violet', trace: [0.6, 3] },
          ...dots(1, 30, n => Q[n], { t0: 3, dt: 0.15 }),
          { type: 'hline', y: Math.PI * Math.PI / 6, color: 'amber', at: 11 },
          { type: 'tex', tex: R`\sum_{n=1}^{\infty}\dfrac{1}{n^2} = \dfrac{\pi^2}{6}`, pos: [0.64, 0.5], size: 'lg', at: 11 },
        ],
      },
      {
        title: 'Recap', kind: 'board', dur: 20, heading: 'What to remember',
        lines: [
          [0.8, R`\sum a_n = \lim_{N\to\infty} S_N`, 'sum = limit of partial sums'],
          [4.5, R`\sum_{n=0}^{\infty} a r^n = \dfrac{a}{1-r} \quad (|r|<1)`, 'geometric'],
          [8.5, R`S_N = 1 - \dfrac{1}{N+1} \to 1`, 'telescoping'],
          [12, R`a_n \not\to 0 \;\Longrightarrow\; \text{diverges}`, 'nth-term test, one way only'],
        ],
        captions: [
          [0, R`A series is the limit of its partial sums. Keep the terms and the partial sums apart.`],
          [4.5, R`Geometric series converge exactly when $|r| < 1$, to the first term over one minus the ratio.`],
          [8.5, R`Telescoping series collapse, leaving a partial sum you can write down.`],
          [12, R`If the terms do not shrink to 0, the series diverges. If they do, you need a sharper test.`],
          [16, R`Next: tests that decide convergence, even when the sum has no formula.`],
        ],
      },
    ],
  });

  /* ================================================================== */
  /* Convergence Tests                                                   */
  /* ================================================================== */
  CJ.addFilm('convergence', {
    title: 'Convergence Tests, in motion',
    scenes: [
      {
        title: 'Settle, or run away?', kind: 'title', dur: 9,
        kicker: 'Calculus II · Lesson 5 · Film', heading: 'Convergence Tests', sub: 'Does it settle, or run away?',
        captions: [[0.4, R`For most series there is no formula for the sum. The first question is simpler: does it converge at all?`], [4.8, R`This film builds a toolkit of tests, and the judgment to pick the right one.`]],
      },
      {
        title: 'Two look-alikes', kind: '2d', dur: 21, view: [0, 41, -0.3, 5],
        captions: [
          [0, R`Two series with shrinking terms: $\sum \dfrac1n$ and $\sum \dfrac{1}{n^2}$. Watch their partial sums.`],
          [5, R`The partial sums of $\sum \dfrac{1}{n^2}$ flatten out. That series converges.`],
          [10, R`The partial sums of $\sum \dfrac1n$ keep creeping upward, past every bound. It diverges.`],
          [15, R`Term by term they look alike. Each test in this lesson is a lens for telling such series apart.`],
        ],
        items: [
          ...dots(1, 40, n => Q[n], { t0: 0.8, dt: 0.1 }),
          ...dots(1, 40, n => H[n], { t0: 5.5, dt: 0.1, color: 'violet' }),
          { type: 'label', text: '∑ 1/n²', xy: [33, 1.95], color: 'u', at: 5 },
          { type: 'label', text: '∑ 1/n', xy: [31, 4.55], color: 'violet', at: 10 },
        ],
      },
      {
        title: 'The integral test', kind: '2d', dur: 34, view: [0, 8.5, -0.2, 1.25],
        keys: [{ at: 29.5, label: 'The integral test' }],
        captions: [
          [0, R`Draw the terms $a_n = \dfrac{1}{n^2}$ as rectangles of width 1, next to the curve $y = \dfrac{1}{x^2}$.`],
          [5, R`Placed this way, the rectangles for $a_2, a_3, a_4, \dots$ sit entirely under the curve.`],
          [10, R`So their total area is at most the area under the curve from 1 to infinity.`],
          [13.5, R`That improper integral equals 1. The partial sums keep growing but stay bounded, so the series converges.`],
          [19, R`Now $y = \dfrac1x$. Put each rectangle's left edge on the curve and they stick out above it.`],
          [24.5, R`Their area is at least $\int_1^{\infty} \dfrac{dx}{x}$, which is infinite. So the harmonic series diverges.`],
          [29.5, R`Integral test: for positive, decreasing $f$, the series and the integral converge or diverge together.`],
        ],
        items: [
          { type: 'fn', f: '1/x^2', from: 0.7, trace: [0.6, 3], at: [0, 18.5] },
          { type: 'riemann', f: '1/x^2', a: 1, b: 8, n: 7, rule: 'right', sum: false, color: 'violet', trace: [4.5, 7.5], at: [4.5, 18.5] },
          { type: 'area', f: '1/x^2', a: 1, b: 8.5, sweep: [10, 13], opacity: 0.14, at: [10, 18.5] },
          { type: 'tex', tex: R`\sum_{n=2}^{\infty}\dfrac{1}{n^2} \le \int_1^{\infty}\dfrac{dx}{x^2} = 1`, pos: [0.64, 0.3], size: 'md', at: [13.5, 18.5] },
          { type: 'fn', f: '1/x', from: 0.8, trace: [19, 21], at: 19 },
          { type: 'riemann', f: '1/x', a: 1, b: 8, n: 7, rule: 'left', sum: false, color: 'violet', trace: [21, 24], at: 21 },
          { type: 'tex', tex: R`\sum_{n=1}^{\infty}\dfrac1n \ge \int_1^{\infty}\dfrac{dx}{x} = \infty`, pos: [0.64, 0.3], size: 'md', at: 24.5 },
        ],
      },
      {
        title: 'p-series', kind: '2d', dur: 31, view: [0, 10, -0.2, 2.2],
        captions: [
          [0, R`The integral test turns the p-integrals from the last lesson into a benchmark family: the p-series $\sum \dfrac{1}{n^p}$.`],
          [6, R`The integral $\int_1^{\infty} \dfrac{dx}{x^p}$ is finite exactly when $p > 1$, so the same holds for the series.`],
          [12, R`So $\sum \dfrac{1}{\sqrt n}$ and the harmonic series diverge, while $\sum \dfrac{1}{n^2}$ converges.`],
          [18, R`One caution: the integral decides convergence, but its value is not the sum. $\int_1^{\infty}\dfrac{dx}{x^2} = 1$, yet $\sum \dfrac{1}{n^2} = \dfrac{\pi^2}{6}$.`],
          [25, R`The cutoff at $p = 1$ is sharp. Even $\sum \dfrac{1}{n^{1.01}}$ converges.`],
        ],
        items: [
          { type: 'fn', f: 'x^(-1/2)', from: 0.2, color: 'amber', trace: [0.6, 3], label: { text: 'p = 1/2', x: 8.6 } },
          { type: 'fn', f: '1/x', from: 0.45, color: 'violet', trace: [3, 5.5], label: { text: 'p = 1', x: 3.4 } },
          { type: 'fn', f: '1/x^2', from: 0.67, color: 'u', trace: [5.5, 8], label: { text: 'p = 2', x: 1.5 } },
          { type: 'note', kicker: 'p-series test', html: R`$\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^p}$ converges exactly when $p > 1$.`, pos: [0.68, 0.3], size: 'lg', at: 6 },
        ],
        questions: [{
          at: 30, type: 'mc', q: R`Which series converges?`,
          choices: [R`$\displaystyle\sum \dfrac{1}{n\sqrt n}$`, R`$\displaystyle\sum \dfrac{1}{\sqrt n}$`, R`$\displaystyle\sum \dfrac{1}{n}$`, R`$\displaystyle\sum \dfrac{1}{n^{0.9}}$`], answer: 0,
          explain: R`$n\sqrt n = n^{3/2}$, so it is a p-series with $p = \dfrac32 > 1$. The others have $p \le 1$.`,
        }],
      },
      {
        title: 'Comparison tests', kind: '2d', dur: 31, view: [0, 9.5, -0.1, 1.15],
        keys: [{ at: 26.5, label: 'The limit comparison test' }],
        captions: [
          [0, R`Big series behave like their biggest parts. Here are the terms of $\sum \dfrac{1}{n^2}$, a convergent p-series.`],
          [4, R`And here are the terms of $\sum \dfrac{1}{n^2 + 5}$. Every bar is shorter than the one behind it.`],
          [8.5, R`Direct comparison: if $0 \le a_n \le b_n$ and $\sum b_n$ converges, then $\sum a_n$ converges too.`],
          [13, R`It works the other way for divergence: a series larger than a divergent one also diverges.`],
          [17, R`Inequalities can be fiddly, so there is a forgiving version. Plot the ratio $\dfrac{a_n}{b_n}$.`],
          [22, R`It heads to 1. When the ratio tends to a positive, finite number, the two series share their fate.`],
          [26.5, R`That is the limit comparison test. Keep only the dominant terms to choose what to compare with.`],
        ],
        items: [
          { type: 'riemann', f: '1/x^2', a: 0.5, b: 8.5, n: 8, rule: 'mid', sum: false, color: 'violet', trace: [0.6, 3], at: [0, 16.5] },
          { type: 'riemann', f: '1/(x^2+5)', a: 0.5, b: 8.5, n: 8, rule: 'mid', sum: false, color: 'u', trace: [4, 7], at: [4, 16.5] },
          { type: 'tex', tex: R`0 \le \dfrac{1}{n^2+5} \le \dfrac{1}{n^2}`, pos: [0.64, 0.3], size: 'lg', at: [8.5, 16.5] },
          ...dots(1, 9, n => n * n / (n * n + 5), { t0: 17.4, dt: 0.35, color: 'amber' }),
          { type: 'hline', y: 1, color: 'muted', at: 20.5 },
          { type: 'tex', tex: R`\dfrac{a_n}{b_n} = \dfrac{n^2}{n^2+5} \to 1`, pos: [0.64, 0.55], size: 'lg', at: 22 },
        ],
      },
      {
        title: 'Limit comparison, worked', kind: 'board', dur: 30, heading: 'Worked example',
        lines: [
          [1, R`\sum_{n=1}^{\infty} \dfrac{n+1}{n^2+3}`, 'does it converge?'],
          [5, R`\dfrac{n+1}{n^2+3} \sim \dfrac{n}{n^2} = \dfrac{1}{n}`, 'dominant terms'],
          [10, R`\lim_{n\to\infty} \dfrac{(n+1)/(n^2+3)}{1/n} = \lim_{n\to\infty} \dfrac{n^2+n}{n^2+3} = 1`, 'limit comparison'],
          [16, R`0 < 1 < \infty, \quad \sum \dfrac1n \text{ diverges} \;\Longrightarrow\; \text{diverges}`, 'same fate'],
        ],
        captions: [
          [0, R`A worked example: does $\sum \dfrac{n+1}{n^2+3}$ converge?`],
          [5, R`Keep the highest power on top and bottom. For large $n$ the terms behave like $\dfrac1n$.`],
          [10, R`Divide by $\dfrac1n$ and take the limit. The ratio tends to 1, which is positive and finite.`],
          [16, R`The harmonic series diverges, so this series diverges too.`],
          [20.5, R`Notice that the terms do shrink to 0. Only the comparison reveals that they shrink too slowly.`],
          [25, R`Your turn: find the limit of the ratio for the next series.`],
        ],
        questions: [{
          at: 29, type: 'num', q: R`Limit-compare $\displaystyle\sum \dfrac{3n^2+n}{n^4+7}$ with $\displaystyle\sum \dfrac{1}{n^2}$. What is $\displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$?`, answer: '3',
          explain: R`$\dfrac{(3n^2+n)/(n^4+7)}{1/n^2} = \dfrac{3n^4 + n^3}{n^4 + 7} \to 3$. Since $0 < 3 < \infty$ and $\sum \dfrac{1}{n^2}$ converges, so does this series.`,
        }],
      },
      {
        title: 'Alternating series', kind: '2d', dur: 32, view: [0, 21, 0.2, 1.1],
        keys: [{ at: 14.5, label: 'The alternating series test' }],
        captions: [
          [0, R`When the signs alternate, the partial sums zigzag. Here is $1 - \dfrac12 + \dfrac13 - \dfrac14 + \cdots$.`],
          [5, R`Step forward, step back a little less, then forward a little less still.`],
          [9.5, R`Because the steps shrink to 0, the zigzag closes in on a single value: $\ln 2 \approx 0.693$.`],
          [14.5, R`Alternating series test: if $b_n$ decreases and $b_n \to 0$, then $\sum (-1)^n b_n$ converges.`],
          [20, R`A bonus: stop at $S_N$, and the error is at most the first term you left out, $b_{N+1}$.`],
          [25.5, R`Here $S_6 \approx 0.617$ is within $b_7 = \dfrac17$ of $\ln 2$. The true gap is only about $0.08$.`],
        ],
        items: [
          ...path(A, 1, 20, { t0: 1, dt: 0.5 }),
          ...dots(1, 20, n => A[n], { t0: 0.6, dt: 0.5, r: 4 }),
          { type: 'hline', y: LN2, color: 'amber', at: 9.5 },
          { type: 'tex', tex: R`\sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}}{n} = \ln 2`, pos: [0.72, 0.7], size: 'md', color: 'amber', at: 10 },
          { type: 'tex', tex: R`b_{n+1} \le b_n, \;\; b_n \to 0 \;\Longrightarrow\; \sum (-1)^n b_n \text{ converges}`, pos: [0.5, 0.11], size: 'md', at: 14.5 },
          { type: 'line', from: [6, A[6]], to: [6, A[6] + 1 / 7], color: 'amber', width: 3.5, trace: [20.5, 22], at: 20.5 },
          { type: 'tex', tex: R`b_7 = \tfrac17`, xy: [6.35, A[6] + 0.08], anchor: 'left', size: 'sm', color: 'amber', at: 22 },
          { type: 'dot', x: 6, y: A[6], color: 'amber', at: 20.5 },
        ],
        questions: [{
          at: 31.5, type: 'num', q: R`For $\displaystyle\sum_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{n^2}$, what does the alternating series bound give for the error $|S - S_4|$?`, answer: '1/25',
          explain: R`The error is at most the first omitted term, $b_5 = \dfrac{1}{5^2} = \dfrac{1}{25}$.`,
        }],
      },
      {
        title: 'Absolute or conditional', kind: '2d', dur: 31, view: [0, 31, -0.2, 4.3],
        captions: [
          [0, R`Take the absolute value of every term. Does $\sum |a_n|$ still converge?`],
          [4.5, R`For the alternating harmonic series, the absolute values give the harmonic series, which climbs forever.`],
          [10, R`The original converges only because the signs cancel. That is called conditional convergence.`],
          [15, R`If $\sum |a_n|$ converges, the series is absolutely convergent, and the original converges too.`],
          [20.5, R`Riemann showed that a conditionally convergent series can be rearranged to sum to any number at all.`],
          [25.5, R`Absolutely convergent series are safe: every rearrangement gives the same sum.`],
        ],
        items: [
          ...dots(1, 30, n => A[n], { t0: 0.6, dt: 0.12, r: 4 }),
          { type: 'hline', y: LN2, color: 'amber', at: 4.5 },
          ...dots(1, 30, n => H[n], { t0: 4.6, dt: 0.15, color: 'violet', r: 4 }),
          { type: 'label', text: '∑ |aₙ| = ∑ 1/n', xy: [22, 4.05], color: 'violet', at: 7 },
          { type: 'label', text: '∑ aₙ → ln 2', xy: [24, 0.95], color: 'u', at: 10 },
          { type: 'note', kicker: 'Two kinds of convergence', html: R`<b>Absolute:</b> $\sum |a_n|$ converges.<br><b>Conditional:</b> $\sum a_n$ converges, but $\sum |a_n|$ does not.`, pos: [0.7, 0.47], at: 15 },
        ],
        questions: [{
          at: 30, type: 'mc', q: R`Classify $\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^n}{n^2}$.`,
          choices: [R`Absolutely convergent`, R`Conditionally convergent`, R`Divergent`], answer: 0,
          explain: R`$\sum \left|\dfrac{(-1)^n}{n^2}\right| = \sum \dfrac{1}{n^2}$ converges (p = 2), so the series converges absolutely.`,
        }],
      },
      {
        title: 'The ratio test', kind: '2d', dur: 30, view: [0, 21, -0.3, 4.4],
        keys: [{ at: 18, label: 'The ratio test' }],
        captions: [
          [0, R`Does $\sum \dfrac{n^3}{2^n}$ converge? Ask a new question: how does each term compare with the one before?`],
          [6, R`The ratio is $\dfrac12\left(\dfrac{n+1}{n}\right)^3$. Plot it: it starts large, then settles toward $\dfrac12$.`],
          [12, R`In the long run each term is about half the previous one, so the series behaves like a geometric series with $r = \dfrac12$.`],
          [18, R`The ratio test: find $L = \lim \left|\dfrac{a_{n+1}}{a_n}\right|$. If $L < 1$ it converges absolutely; if $L > 1$ it diverges.`],
          [24.5, R`If $L = 1$, the test says nothing. That happens for every p-series, so use another test there.`],
        ],
        items: [
          ...dots(1, 20, n => Math.pow((n + 1) / n, 3) / 2, { t0: 6.4, dt: 0.25, color: 'amber' }),
          { type: 'hline', y: 0.5, color: 'u', at: 11 },
          { type: 'hline', y: 1, color: 'muted', at: 18 },
          { type: 'label', text: 'L = 1/2', xy: [18.5, 0.68], color: 'u', at: 11.5 },
          { type: 'label', text: 'boundary 1', xy: [17.5, 1.18], color: 'muted', at: 18.5 },
          { type: 'tex', tex: R`\left|\dfrac{a_{n+1}}{a_n}\right| = \dfrac12\left(\dfrac{n+1}{n}\right)^3 \to \dfrac12`, pos: [0.62, 0.3], size: 'md', at: [6.4, 18.1] },
          { type: 'note', kicker: 'Ratio and root tests', html: R`$L < 1$: converges absolutely<br>$L > 1$: diverges<br>$L = 1$: no conclusion`, pos: [0.76, 0.45], at: 18.5 },
        ],
      },
      {
        title: 'Ratio and root, worked', kind: 'board', dur: 32, heading: 'Worked examples',
        lines: [
          [1, R`\sum_{n=1}^{\infty} \dfrac{5^n}{n!}`, 'factorial: ratio test'],
          [4.5, R`\dfrac{a_{n+1}}{a_n} = \dfrac{5^{n+1}}{(n+1)!}\cdot\dfrac{n!}{5^n} = \dfrac{5}{n+1}`, 'most factors cancel'],
          [10, R`L = \lim_{n\to\infty}\dfrac{5}{n+1} = 0 < 1`, 'converges absolutely'],
          [15.5, R`L = \lim_{n\to\infty}\sqrt[n]{|a_n|}`, 'root test'],
          [19.5, R`\sqrt[n]{\left(\dfrac{n}{2n+1}\right)^n} = \dfrac{n}{2n+1} \to \dfrac12 < 1`, 'converges'],
        ],
        captions: [
          [0, R`A factorial is a strong hint for the ratio test. Try $\sum \dfrac{5^n}{n!}$.`],
          [4.5, R`Flip and multiply. The powers of 5 leave a single 5, and the factorials leave $n + 1$.`],
          [10, R`The ratio heads to 0, far below 1. The series converges; in fact its sum is $e^5 - 1$.`],
          [15.5, R`When the whole term is raised to the $n$th power, take the $n$th root instead. Cauchy proved this root test in 1821.`],
          [19.5, R`For $\left(\dfrac{n}{2n+1}\right)^n$ the root is $\dfrac{n}{2n+1}$, which tends to $\dfrac12$. Less than 1, so it converges.`],
          [25.5, R`Both tests ask the same thing: does the series eventually shrink like a convergent geometric series?`],
        ],
        questions: [{
          at: 31, type: 'num', q: R`For $\displaystyle\sum_{n=1}^{\infty} \dfrac{n}{4^n}$, compute the ratio-test limit $L$.`, answer: '1/4',
          explain: R`$\dfrac{a_{n+1}}{a_n} = \dfrac{n+1}{4^{n+1}}\cdot\dfrac{4^n}{n} = \dfrac14\cdot\dfrac{n+1}{n} \to \dfrac14$, so the series converges.`,
        }],
      },
      {
        title: 'Choosing a test', kind: 'board', dur: 34, heading: 'Which lens?', align: 'left',
        lines: [
          [1, R`a_n \not\to 0`, 'nth-term test: diverges'],
          [5, R`\sum a r^n, \;\; \sum \dfrac{1}{n^p}`, 'geometric or p-series: read it off'],
          [9.5, R`n!, \;\; c^n`, 'factorials, exponentials: ratio test'],
          [13.5, R`\left(\,\cdots\,\right)^n`, 'whole term to the nth power: root test'],
          [17.5, R`(-1)^n\,b_n`, 'alternating: alternating series test'],
          [21.5, R`\dfrac{\text{polynomial}}{\text{polynomial}}`, 'rational in n: limit comparison with a p-series'],
        ],
        captions: [
          [0, R`The skill is choosing the lens. First, always check whether the terms go to 0.`],
          [5, R`Recognize the benchmarks: geometric series and p-series can be decided at a glance.`],
          [9.5, R`Factorials or exponentials call for the ratio test.`],
          [13.5, R`If the whole term is raised to the $n$th power, use the root test.`],
          [17.5, R`Alternating signs: try the alternating series test, then check for absolute convergence.`],
          [21.5, R`Rational expressions in $n$: keep the dominant terms and limit-compare with a p-series.`],
          [26, R`And if the term is a positive, decreasing function you can integrate, the integral test is there too.`],
          [30, R`Picking well is a skill; it comes quickly with practice.`],
        ],
        questions: [{
          at: 33, type: 'mc', q: R`Which test is the natural first choice for $\displaystyle\sum \dfrac{n!}{n^n}$?`,
          choices: [R`The ratio test`, R`The alternating series test`, R`The p-series test`, R`The integral test`], answer: 0,
          explain: R`A factorial points to the ratio test: $\dfrac{a_{n+1}}{a_n} = \left(\dfrac{n}{n+1}\right)^n \to \dfrac1e < 1$, so it converges.`,
        }],
      },
      {
        title: 'Recap', kind: 'board', dur: 20, heading: 'What to remember',
        lines: [
          [0.8, R`\sum \dfrac{1}{n^p} \text{ converges} \iff p > 1`, 'benchmark'],
          [4.5, R`0 \le a_n \le b_n, \qquad \lim \dfrac{a_n}{b_n} = c > 0`, 'compare'],
          [8.5, R`|S - S_N| \le b_{N+1}`, 'alternating error'],
          [12.5, R`L < 1 \text{ converges}, \quad L > 1 \text{ diverges}`, 'ratio and root'],
        ],
        captions: [
          [0, R`The p-series are your benchmarks: they converge exactly when $p > 1$.`],
          [4.5, R`Compare unfamiliar series with a benchmark, directly or through a limit.`],
          [8.5, R`Alternating series converge when their terms shrink steadily to 0, and the error is at most the next term.`],
          [12.5, R`Ratio and root tests catch series that behave like geometric ones.`],
          [16, R`Next: power series, where these tests decide for which $x$ a series converges.`],
        ],
      },
    ],
  });

  /* ================================================================== */
  /* Power & Taylor Series                                               */
  /* ================================================================== */
  CJ.addFilm('taylor', {
    title: 'Power & Taylor Series, in motion',
    scenes: [
      {
        title: 'Functions as infinite polynomials', kind: 'title', dur: 9,
        kicker: 'Calculus II · Lesson 6 · Film', heading: 'Power & Taylor Series', sub: 'Functions as infinite polynomials.',
        captions: [[0.4, R`Polynomials are the friendliest functions: easy to evaluate, differentiate and integrate.`], [4.6, R`What if every nice function were secretly a polynomial, with infinitely many terms?`]],
      },
      {
        title: 'An infinite polynomial', kind: '2d', dur: 29, view: [-1.8, 1.8, -1.2, 6.5],
        captions: [
          [0, R`Start with a series you know. Geometric: $1 + x + x^2 + x^3 + \cdots = \dfrac{1}{1-x}$ whenever $|x| < 1$.`],
          [6, R`Each partial sum is an ordinary polynomial. Here is $1 + x$, then $1 + x + x^2$.`],
          [11.5, R`Add more terms: degree 4, then degree 8. Between $-1$ and $1$ they hug the curve more and more tightly.`],
          [18, R`Outside that interval they peel away and swing wildly. More terms only make it worse.`],
          [23.5, R`This is a power series: an infinite polynomial that matches a function, but only on a certain interval.`],
        ],
        items: [
          { type: 'fn', f: '1/(1-x)', trace: [0.6, 3] },
          { type: 'fn', f: geoT(1), color: 'amber', width: 2, at: [6, 9] },
          { type: 'fn', f: geoT(2), color: 'amber', width: 2, at: [8.6, 12] },
          { type: 'fn', f: geoT(4), color: 'amber', width: 2, at: [11.6, 15] },
          { type: 'fn', f: geoT(8), color: 'amber', width: 2, at: [14.6, 29] },
          { type: 'vline', x: -1, color: 'muted', at: 18 },
          { type: 'vline', x: 1, color: 'muted', at: 18 },
          { type: 'tex', tex: R`\dfrac{1}{1-x} = 1 + x + x^2 + x^3 + \cdots`, pos: [0.5, 0.12], size: 'md', at: 1 },
        ],
      },
      {
        title: 'Radius of convergence', kind: '2d', dur: 33, view: [-2.2, 2.2, -1.5, 4.5],
        keys: [{ at: 17, label: 'Radius of convergence' }],
        captions: [
          [0, R`A power series centered at $a$ is $\sum c_n (x-a)^n$. For each fixed $x$ it is just a series of numbers.`],
          [5.5, R`Here is $\sum \dfrac{x^n}{n}$, centered at 0. Its partial sums of degree 4, 10 and 25 home in on the curve inside $(-1, 1)$.`],
          [12, R`Beyond $x = 1$ and below $x = -1$ the terms grow, and the partial sums tear away.`],
          [17, R`Every power series converges on an interval centered at $a$. Its half-width $R$ is the radius of convergence.`],
          [23, R`Inside, where $|x - a| < R$, it converges. Outside, it diverges. At the two endpoints, anything can happen.`],
          [28.5, R`Here the interval is $[-1, 1)$: closed at $-1$, open at $1$. The next board shows why.`],
        ],
        items: [
          { type: 'fn', f: '-ln(1-x)', trace: [0.6, 3] },
          { type: 'fn', f: logT(4), color: 'amber', width: 2, at: [5.5, 9.5] },
          { type: 'fn', f: logT(10), color: 'amber', width: 2, at: [9, 13] },
          { type: 'fn', f: logT(25), color: 'amber', width: 2, at: [12.5, 33] },
          { type: 'tex', tex: R`\sum_{n=1}^{\infty}\dfrac{x^n}{n}`, pos: [0.28, 0.14], size: 'md', at: 5.5 },
          { type: 'line', from: [-1, 0], to: [1, 0], color: 'amber', width: 5, trace: [17, 19], at: 17 },
          { type: 'dot', x: -1, y: 0, color: 'amber', at: 28.5 },
          { type: 'dot', x: 1, y: 0, color: 'amber', hollow: true, at: 28.5 },
          { type: 'tex', tex: R`R = 1`, xy: [0, 0.7], size: 'md', color: 'amber', at: 19 },
          { type: 'tex', tex: R`[-1,\,1)`, xy: [-1.6, 1.2], size: 'md', color: 'amber', at: 28.5 },
        ],
      },
      {
        title: 'Finding the interval', kind: 'board', dur: 34, heading: 'Interval of convergence',
        lines: [
          [1, R`\left|\dfrac{x^{n+1}}{n+1}\cdot\dfrac{n}{x^n}\right| = |x|\,\dfrac{n}{n+1} \to |x|`, 'ratio test'],
          [7, R`|x| < 1 \;\Longrightarrow\; R = 1`, 'radius'],
          [12, R`x = 1: \quad \sum \dfrac1n \;\; \text{diverges}`, 'harmonic'],
          [17, R`x = -1: \quad \sum \dfrac{(-1)^n}{n} \;\; \text{converges}`, 'alternating series test'],
          [22, R`\text{interval: } [-1,\,1)`, 'answer'],
        ],
        captions: [
          [0, R`To find the radius, apply the ratio test to the terms, treating $x$ as a fixed number.`],
          [7, R`The series converges when this limit is less than 1, that is, when $|x| < 1$. The radius is $R = 1$.`],
          [12, R`At the endpoints the ratio test gives $L = 1$, so test them separately. At $x = 1$ we get the harmonic series: divergent.`],
          [17, R`At $x = -1$ the series alternates, and the alternating series test says it converges.`],
          [22, R`So the interval of convergence is $[-1, 1)$.`],
          [27, R`Your turn: find a radius of convergence with the ratio test.`],
        ],
        questions: [{
          at: 33, type: 'num', q: R`Find the radius of convergence of $\displaystyle\sum_{n=1}^{\infty} \dfrac{n\,x^n}{5^n}$.`, answer: '5',
          explain: R`$\left|\dfrac{a_{n+1}}{a_n}\right| = \dfrac{n+1}{n}\cdot\dfrac{|x|}{5} \to \dfrac{|x|}{5}$. This is less than 1 when $|x| < 5$, so $R = 5$.`,
        }],
      },
      {
        title: 'Calculus inside the radius', kind: '2d', dur: 28, view: [-2.2, 2.2, -1.8, 1.8],
        captions: [
          [0, R`Inside its radius, a power series can be differentiated and integrated term by term. Substitute $-x^2$ into the geometric series:`],
          [6, R`Integrate both sides, term by term, and you get a series for $\arctan x$.`],
          [11, R`Its partial sums wrap around the arctangent curve between $-1$ and $1$, and break away outside.`],
          [17, R`At $x = 1$ it gives $\dfrac{\pi}{4} = 1 - \dfrac13 + \dfrac15 - \cdots$. Madhava of the Kerala school found this around 1400.`],
          [23.5, R`Substitute, multiply by powers of $x$, differentiate, integrate: known series build new ones.`],
        ],
        items: [
          { type: 'tex', tex: R`\dfrac{1}{1+x^2} = 1 - x^2 + x^4 - \cdots`, pos: [0.5, 0.1], size: 'md', at: 0.6 },
          { type: 'tex', tex: R`\arctan x = x - \dfrac{x^3}{3} + \dfrac{x^5}{5} - \cdots`, pos: [0.5, 0.23], size: 'md', at: 6 },
          { type: 'fn', f: 'atan(x)', trace: [6, 8.5], at: 6 },
          { type: 'fn', f: atanT(3), color: 'amber', width: 2, at: [11, 14] },
          { type: 'fn', f: atanT(7), color: 'amber', width: 2, at: [13.6, 17] },
          { type: 'fn', f: atanT(15), color: 'amber', width: 2, at: [16.6, 28] },
          { type: 'dot', x: 1, y: Math.PI / 4, color: 'white', at: 17 },
          { type: 'tex', tex: R`\dfrac{\pi}{4} = 1 - \dfrac13 + \dfrac15 - \cdots`, pos: [0.78, 0.7], size: 'md', color: 'white', at: 17 },
        ],
      },
      {
        title: 'Matching derivatives', kind: 'board', dur: 32, heading: 'Where the coefficients come from',
        keys: [{ at: 16, label: 'Where Taylor coefficients come from' }],
        lines: [
          [1, R`f(x) = c_0 + c_1(x-a) + c_2(x-a)^2 + c_3(x-a)^3 + \cdots`, 'suppose'],
          [6, R`x = a: \quad c_0 = f(a)`, 'plug in'],
          [10, R`f'(a) = c_1, \qquad f''(a) = 2\,c_2, \qquad f'''(a) = 3!\,c_3`, 'differentiate, plug in'],
          [16, R`c_n = \dfrac{f^{(n)}(a)}{n!}`, 'forced'],
          [22, R`f(x) = \sum_{n=0}^{\infty} \dfrac{f^{(n)}(a)}{n!}\,(x-a)^n`, 'Taylor series'],
        ],
        captions: [
          [0, R`Suppose a function really is a power series centered at $a$. What must the coefficients be?`],
          [6, R`Plug in $x = a$. Every term but the first vanishes, so $c_0 = f(a)$.`],
          [10, R`Differentiate, then plug in: $c_1 = f'(a)$. Again: $2c_2 = f''(a)$. Again: $3!\,c_3 = f'''(a)$.`],
          [16, R`In general $n!\,c_n = f^{(n)}(a)$. The coefficients are forced: each matches one more derivative at the center.`],
          [22, R`This is the Taylor series. Centered at $a = 0$, it is called a Maclaurin series.`],
          [27, R`Brook Taylor published it in 1715; Colin Maclaurin leaned on the $a = 0$ case in 1742.`],
        ],
      },
      {
        title: 'Wrapping the exponential', kind: '2d', dur: 32, view: [-4, 3, -1.5, 8],
        captions: [
          [0, R`Now build one. For $e^x$ centered at 0, every derivative is $e^x$, and $e^0 = 1$.`],
          [5, R`So every $f^{(n)}(0) = 1$, and the coefficients are $\dfrac{1}{n!}$.`],
          [9.5, R`Degree 0 is the flat line $y = 1$. Degree 1 adds the tangent line $1 + x$.`],
          [14.5, R`Degree 2 bends to match the curvature, and degree 3 matches one more derivative.`],
          [19.5, R`Each new term matches one more derivative at the center, and the fit spreads outward from there.`],
          [25, R`For $e^x$ the series converges for every $x$: the radius is infinite.`],
        ],
        items: [
          { type: 'fn', f: 'e^x', trace: [0.6, 3] },
          { type: 'dot', x: 0, y: 1, color: 'white', at: 4 },
          { type: 'tex', tex: R`e^x = 1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \cdots`, pos: [0.36, 0.15], size: 'lg', at: 5 },
          { type: 'fn', f: expT(0), color: 'amber', width: 2, at: [9.5, 12], label: { text: 'degree 0', x: -3.6 } },
          { type: 'fn', f: expT(1), color: 'amber', width: 2, at: [11.6, 14.8], label: { text: 'degree 1', x: 2.2 } },
          { type: 'fn', f: expT(2), color: 'amber', width: 2, at: [14.5, 17], label: { text: 'degree 2', x: 1.9 } },
          { type: 'fn', f: expT(3), color: 'amber', width: 2, at: [16.6, 20], label: { text: 'degree 3', x: 1.9 } },
          { type: 'fn', f: expT(5), color: 'amber', width: 2, at: [19.6, 23], label: { text: 'degree 5', x: 1.8 } },
          { type: 'fn', f: expT(8), color: 'amber', width: 2, at: [22.6, 32], label: { text: 'degree 8', x: 1.7 } },
        ],
        questions: [{
          at: 31, type: 'num', q: R`What is the coefficient of $x^4$ in the Maclaurin series of $e^x$?`, answer: '1/24',
          explain: R`$c_4 = \dfrac{f^{(4)}(0)}{4!} = \dfrac{1}{24}$.`,
        }],
      },
      {
        title: 'Sine: odd powers only', kind: '2d', dur: 30, view: [-7.5, 7.5, -2.5, 2.5], piX: true,
        captions: [
          [0, R`Now $\sin x$. Its derivatives cycle: $\sin, \cos, -\sin, -\cos$. At 0 that gives $0, 1, 0, -1$, repeating.`],
          [6, R`So only odd powers survive, with alternating signs. Sine is an odd function, and so is its series.`],
          [11, R`Watch polynomials of degree 1, 3, 5, 7 and beyond wrap around the wave, one hump at a time.`],
          [17, R`This series converges for every $x$. Far from 0 you just need more terms.`],
          [21, R`Differentiate the sine series term by term and you get the cosine series: even powers only.`],
          [26, R`Everything you know about these functions is encoded in their coefficients.`],
        ],
        items: [
          { type: 'fn', f: 'sin(x)', trace: [0.6, 3] },
          { type: 'tex', tex: R`\sin x = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots`, pos: [0.5, 0.12], size: 'md', at: [2, 20.5] },
          { type: 'tex', tex: R`\cos x = 1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots`, pos: [0.5, 0.12], size: 'md', color: 'violet', at: 21 },
          { type: 'fn', f: sinT(1), color: 'amber', width: 2, at: [8, 11.5] },
          { type: 'fn', f: sinT(3), color: 'amber', width: 2, at: [11, 13.5] },
          { type: 'fn', f: sinT(5), color: 'amber', width: 2, at: [13, 15.5] },
          { type: 'fn', f: sinT(7), color: 'amber', width: 2, at: [15, 17.5] },
          { type: 'fn', f: sinT(9), color: 'amber', width: 2, at: [17, 19.5] },
          { type: 'fn', f: sinT(13), color: 'amber', width: 2, at: [19, 30] },
          { type: 'fn', f: 'cos(x)', color: 'violet', width: 1.8, dash: [6, 6], trace: [21.5, 24], at: 21.5 },
        ],
      },
      {
        title: 'The series to know', kind: 'board', dur: 30, heading: 'Know these by heart',
        lines: [
          [1, R`e^x = 1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \cdots`, 'all x'],
          [5, R`\sin x = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots`, 'all x'],
          [9, R`\cos x = 1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots`, 'all x'],
          [13, R`\dfrac{1}{1-x} = 1 + x + x^2 + x^3 + \cdots`, '|x| < 1'],
          [17, R`\ln(1+x) = x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \cdots`, '|x| < 1'],
        ],
        captions: [
          [0, R`Five series to know by heart. The exponential: every power, every factorial, all plus signs.`],
          [5, R`Sine: odd powers, alternating signs.`],
          [9, R`Cosine: even powers, alternating signs, starting from 1.`],
          [13, R`The geometric series, valid only for $|x| < 1$.`],
          [17, R`And $\ln(1+x)$, from integrating $\dfrac{1}{1+x} = 1 - x + x^2 - \cdots$ term by term. Also only for $|x| < 1$.`],
          [23.5, R`Most other series you meet are built from these by substitution. Try one now.`],
        ],
        questions: [{
          at: 29, type: 'mc', q: R`Substitute into a known series: which is the Maclaurin series of $\cos(2x)$?`,
          choices: [R`$1 - 2x^2 + \dfrac{2}{3}x^4 - \cdots$`, R`$1 - x^2 + \dfrac{x^4}{12} - \cdots$`, R`$2x - \dfrac{4}{3}x^3 + \cdots$`, R`$1 + 2x^2 + \dfrac{2}{3}x^4 + \cdots$`], answer: 0,
          explain: R`Replace $x$ by $2x$ in the cosine series: $1 - \dfrac{(2x)^2}{2!} + \dfrac{(2x)^4}{4!} = 1 - 2x^2 + \dfrac{2}{3}x^4$.`,
        }],
      },
      {
        title: 'Building by substitution', kind: 'board', dur: 29, heading: 'Worked example',
        lines: [
          [1, R`e^{-x^2} = 1 - x^2 + \dfrac{x^4}{2!} - \dfrac{x^6}{3!} + \dfrac{x^8}{4!} - \cdots`, 'replace x by −x²'],
          [7, R`\int_0^1 e^{-x^2}\,dx = 1 - \dfrac13 + \dfrac{1}{10} - \dfrac{1}{42} + \dfrac{1}{216} - \cdots`, 'integrate term by term'],
          [14, R`\approx 0.7475`, 'five terms'],
          [19, R`\text{error} < \dfrac{1}{1320}`, 'alternating series bound'],
        ],
        captions: [
          [0, R`A worked example. $e^{-x^2}$ has no elementary antiderivative, but it has a series: replace $x$ by $-x^2$.`],
          [7, R`Integrate from 0 to 1, term by term. Each $\dfrac{x^{2n}}{n!}$ becomes $\dfrac{1}{(2n+1)\,n!}$.`],
          [14, R`Add the first five terms: about $0.7475$.`],
          [19, R`The series alternates, so the error is below the next term, $\dfrac{1}{11 \cdot 5!} = \dfrac{1}{1320}$.`],
          [24.5, R`Next, see those partial sums as curves, and the integral as an area.`],
        ],
      },
      {
        title: 'Area under the bell', kind: '2d', dur: 26, view: [-2.2, 2.2, -0.6, 1.5],
        captions: [
          [0, R`Here is the bell-shaped curve $y = e^{-x^2}$. We want the shaded area from 0 to 1.`],
          [6.5, R`Two terms of its series give the parabola $1 - x^2$: right near 0, too low further out.`],
          [10.5, R`Add $\dfrac{x^4}{2}$ and the fit improves. Two more terms, and between 0 and 1 the curves are indistinguishable.`],
          [16.5, R`So the integral of the polynomial is an excellent stand-in for the integral of $e^{-x^2}$.`],
          [21, R`Taylor polynomials turn hard integrals into easy ones, with an error you can control.`],
        ],
        items: [
          { type: 'fn', f: 'e^(-x^2)', trace: [0.6, 2.5] },
          { type: 'area', f: 'e^(-x^2)', a: 0, b: 1, sweep: [3, 6] },
          { type: 'fn', f: gaussT(1), color: 'amber', width: 2, at: [6.5, 11] },
          { type: 'fn', f: gaussT(2), color: 'amber', width: 2, at: [10.6, 14.5] },
          { type: 'fn', f: gaussT(4), color: 'amber', width: 2, at: [14.1, 26] },
          { type: 'tex', tex: R`\int_0^1 e^{-x^2}\,dx \approx 0.7475`, pos: [0.78, 0.2], size: 'md', at: 16.5 },
        ],
        questions: [{
          at: 25, type: 'num', q: R`Using only the first three terms, $1 - \dfrac13 + \dfrac{1}{10}$, estimate $\displaystyle\int_0^1 e^{-x^2}\,dx$ as a fraction.`, answer: '23/30',
          explain: R`$1 - \dfrac13 + \dfrac1{10} = \dfrac{30 - 10 + 3}{30} = \dfrac{23}{30} \approx 0.767$, within $\dfrac{1}{42}$ of the true value.`,
        }],
      },
      {
        title: 'How good is the approximation?', kind: '2d', dur: 34, view: [-0.2, 3.3, -1.4, 1.6],
        keys: [{ at: 14, label: 'The Lagrange error bound' }],
        captions: [
          [0, R`Cut a Taylor series off after degree $n$ and you get the Taylor polynomial $T_n$. How far off can it be?`],
          [5, R`Here is $\sin x$ with its degree-3 polynomial $T_3(x) = x - \dfrac{x^3}{6}$. They agree closely near 0.`],
          [9.5, R`Further out, a gap opens. At $x = 2$ the error is about $0.24$.`],
          [14, R`Lagrange bounded that error. It looks like the next term of the series, with $M$ the largest size of $f^{(n+1)}$ between $a$ and $x$.`],
          [21, R`For $\sin x$ every derivative is at most 1 in size, so $M = 1$. At $x = 2$ the bound is $\dfrac{2^4}{4!} = \dfrac23$, safely above $0.24$.`],
          [28, R`The factorial in the denominator wins in the end: near the center, a few terms give great accuracy.`],
        ],
        items: [
          { type: 'fn', f: 'sin(x)', trace: [0.6, 2.5] },
          { type: 'fn', f: 'x-x^3/6', color: 'amber', width: 2.2, trace: [5, 7.5], at: 5, label: { text: 'T₃', x: 2.4 } },
          { type: 'area', f: 'sin(x)', g: 'x-x^3/6', a: 0, b: 3, sweep: [9.5, 12], color: 'violet', opacity: 0.2, edges: false },
          { type: 'line', from: [2, 2 - 8 / 6], to: [2, Math.sin(2)], color: 'red', width: 3.5, trace: [10, 11.5], at: 10 },
          { type: 'label', text: '≈ 0.24', xy: [1.6, 0.5], color: 'red', at: 11 },
          { type: 'tex', tex: R`|f(x) - T_n(x)| \le \dfrac{M}{(n+1)!}\,|x-a|^{n+1}`, pos: [0.5, 0.11], size: 'lg', at: 14 },
          { type: 'tex', tex: R`\dfrac{1}{4!}\cdot 2^4 = \dfrac{2}{3}`, pos: [0.25, 0.72], size: 'md', color: 'amber', at: 21 },
        ],
        questions: [{
          at: 33.5, type: 'num', q: R`Use the Lagrange bound with $M = 1$ and $n = 3$ to bound $|\sin(0.5) - T_3(0.5)|$, where $T_3(x) = x - \dfrac{x^3}{6}$.`, answer: '1/384',
          explain: R`$\dfrac{M}{4!}|0.5|^4 = \dfrac{1}{24}\cdot\dfrac{1}{16} = \dfrac{1}{384} \approx 0.0026$.`,
        }],
      },
      {
        title: 'The radius is not optional', kind: '2d', dur: 26, view: [-1.3, 3.2, -2.5, 2.5],
        captions: [
          [0, R`One warning. Here is $\ln(1+x)$ with partial sums of its series $x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \cdots$.`],
          [5.5, R`Inside $|x| < 1$, more terms mean a better fit.`],
          [10, R`Past $x = 1$, each new term is larger than the last. The polynomials flail further apart with every degree.`],
          [15.5, R`At $x = 2$ the series is useless, even though $\ln 3$ is a perfectly good number.`],
          [20.5, R`Outside the interval of convergence, more terms make things worse. Always state where a series is valid.`],
        ],
        items: [
          { type: 'fn', f: 'ln(1+x)', trace: [0.6, 2.5] },
          { type: 'fn', f: lnT(2), color: 'amber', width: 2, at: [4, 8] },
          { type: 'fn', f: lnT(5), color: 'amber', width: 2, at: [7.6, 11] },
          { type: 'fn', f: lnT(10), color: 'amber', width: 2, at: [10.6, 14] },
          { type: 'fn', f: lnT(20), color: 'amber', width: 2, at: [13.6, 26] },
          { type: 'vline', x: 1, color: 'muted', at: 10 },
          { type: 'dot', x: 2, y: Math.log(3), color: 'white', at: 15.5, label: 'ln 3' },
        ],
      },
      {
        title: 'Recap', kind: 'board', dur: 21, heading: 'What to remember',
        lines: [
          [0.8, R`\sum c_n (x-a)^n \text{ converges for } |x-a| < R`, 'test endpoints separately'],
          [4.5, R`f(x) = \sum_{n=0}^{\infty} \dfrac{f^{(n)}(a)}{n!}\,(x-a)^n`, 'Taylor series'],
          [8.5, R`e^x, \;\; \sin x, \;\; \cos x, \;\; \dfrac{1}{1-x}, \;\; \ln(1+x)`, 'know these; substitute'],
          [12.5, R`|f - T_n| \le \dfrac{M}{(n+1)!}\,|x-a|^{n+1}`, 'Lagrange'],
        ],
        captions: [
          [0, R`A power series converges on an interval of radius $R$; the endpoints need their own tests.`],
          [4.5, R`Taylor coefficients come from matching derivatives at the center.`],
          [8.5, R`Know the five core series, and build others by substitution, differentiation and integration.`],
          [12.5, R`Lagrange bounds the error, and the radius tells you where any of this is valid.`],
          [16.5, R`That is how a calculator computes $\sin$, $e^x$ and $\ln$: a few well-chosen terms of a series.`],
        ],
      },
    ],
  });
})();
