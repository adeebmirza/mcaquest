import type { RNG, Generator, CuratedBank } from '../types.ts'
// JMI MCA entrance — JMI-specific topics: linear programming, C programming,
// programming concepts and discrete mathematics. Curated bank + parametric generators.
import { ri, pick, chance, shuffle, mcq, near, frac, fmt, gcd } from './utils.ts'

// ---------- LPP helpers: exact rational corner-point enumeration ----------
// ineq = [a, b, c, le] meaning a·x + b·y ≤ c (le=true) or ≥ c (le=false).
// Corners are returned as {nx, ny, d} with x = nx/d, y = ny/d, d > 0.
type LpIneq = [a: number, b: number, c: number, le: boolean]
type LpPoint = { nx: number; ny: number; d: number }
const lpCorners = (ineqs: LpIneq[]): LpPoint[] => {
  const ok = (nx: number, ny: number, d: number) => ineqs.every(([a, b, c, le]) => le ? a * nx + b * ny <= c * d : a * nx + b * ny >= c * d)
  const pts: LpPoint[] = []
  for (let i = 0; i < ineqs.length; i++) for (let j = i + 1; j < ineqs.length; j++) {
    const [a1, b1, c1] = ineqs[i], [a2, b2, c2] = ineqs[j]
    let det = a1 * b2 - a2 * b1
    if (!det) continue
    let nx = c1 * b2 - c2 * b1, ny = a1 * c2 - a2 * c1
    if (det < 0) { det = -det; nx = -nx; ny = -ny }
    if (!ok(nx, ny, det)) continue
    if (pts.some(pt => pt.nx * det === nx * pt.d && pt.ny * det === ny * pt.d)) continue
    pts.push({ nx, ny, d: det })
  }
  return pts
}
const ptStr = (pt: LpPoint) => `(${frac(pt.nx, pt.d)}, ${frac(pt.ny, pt.d)})`
const zNum = (p: number, q: number, pt: LpPoint) => p * pt.nx + q * pt.ny
const zStr = (p: number, q: number, pt: LpPoint) => frac(zNum(p, q, pt), pt.d)
const zGreater = (p: number, q: number, a: LpPoint, b: LpPoint) => zNum(p, q, a) * b.d > zNum(p, q, b) * a.d
const zEqual = (p: number, q: number, a: LpPoint, b: LpPoint) => zNum(p, q, a) * b.d === zNum(p, q, b) * a.d
const fmtIneq = ([a, b, c, le]: LpIneq) => {
  const op = le ? '≤' : '≥'
  if (b === 0) return `x ${op} ${c}`
  if (a === 0) return `y ${op} ${c}`
  return `${a}x + ${b}y ${op} ${c}`
}

function lpp(rng: RNG) {
  const t = ri(rng, 0, 3)
  if (t === 3) {
    const a1 = ri(rng, 1, 6), b1 = ri(rng, 1, 6), a2 = ri(rng, 1, 6), b2 = ri(rng, 1, 6)
    const x0 = ri(rng, 0, 8), y0 = ri(rng, 0, 8)
    const c1 = a1 * x0 + b1 * y0 + ri(rng, 0, 6), c2 = a2 * x0 + b2 * y0 + ri(rng, 0, 6)
    const ineqs: LpIneq[] = [[a1, b1, c1, true], [a2, b2, c2, true], [1, 0, 0, false], [0, 1, 0, false]]
    const feas = (x: number, y: number) => ineqs.every(([a, b, c, le]) => le ? a * x + b * y <= c : a * x + b * y >= c)
    const wrongs: string[] = []
    let guard = 0
    while (wrongs.length < 3 && guard++ < 300) {
      const x = ri(rng, 0, 16), y = ri(rng, 0, 16)
      const s = `(${x}, ${y})`
      if (!feas(x, y) && s !== `(${x0}, ${y0})` && !wrongs.includes(s)) wrongs.push(s)
    }
    if (wrongs.length < 3) return null
    return mcq(rng, `Which point satisfies ALL the constraints ${a1}x + ${b1}y ≤ ${c1}, ${a2}x + ${b2}y ≤ ${c2}, x ≥ 0, y ≥ 0?`,
      `(${x0}, ${y0})`, wrongs,
      `Substituting (${x0}, ${y0}): ${a1}·${x0} + ${b1}·${y0} = ${a1 * x0 + b1 * y0} ≤ ${c1} and ${a2}·${x0} + ${b2}·${y0} = ${a2 * x0 + b2 * y0} ≤ ${c2}, with both coordinates non-negative. Every other option violates at least one constraint.`, 'Easy')
  }
  const p = ri(rng, 2, 9), q = ri(rng, 2, 9)
  let ineqs: LpIneq[]
  if (t === 1) {
    const x0 = ri(rng, 2, 8), y0 = ri(rng, 2, 8)
    const a1 = ri(rng, 1, 5), b1 = ri(rng, 1, 5), a2 = ri(rng, 1, 5), b2 = ri(rng, 1, 5)
    const c1 = Math.max(1, a1 * x0 + b1 * y0 - ri(rng, 0, 5))
    const c2 = Math.max(1, a2 * x0 + b2 * y0 - ri(rng, 0, 5))
    const U = x0 + ri(rng, 1, 6), V = y0 + ri(rng, 1, 6)
    ineqs = [[a1, b1, c1, false], [a2, b2, c2, false], [1, 0, U, true], [0, 1, V, true], [1, 0, 0, false], [0, 1, 0, false]]
  } else {
    const a1 = ri(rng, 1, 5), b1 = ri(rng, 1, 5), c1 = ri(rng, 8, 30)
    const a2 = ri(rng, 1, 5)
    let b2 = ri(rng, 1, 5)
    if (a1 * b2 === a2 * b1) b2 += 1
    const c2 = ri(rng, 8, 30)
    ineqs = [[a1, b1, c1, true], [a2, b2, c2, true], [1, 0, 0, false], [0, 1, 0, false]]
    if (chance(rng, 0.4)) ineqs.splice(2, 0, [ri(rng, 1, 5), ri(rng, 1, 5), ri(rng, 8, 30), true])
  }
  const pts = lpCorners(ineqs)
  if (!pts.length) return null
  let best = pts[0]
  for (const pt of pts) {
    if (t === 1 ? zGreater(p, q, best, pt) : zGreater(p, q, pt, best)) best = pt
  }
  if (t === 2 && pts.filter(pt => zEqual(p, q, pt, best)).length > 1) return null
  const cons = ineqs.filter(iv => !(iv[2] === 0 && !iv[3])).map(fmtIneq).join(', ')
  const stem = `${t === 1 ? 'Minimize' : 'Maximize'} Z = ${p}x + ${q}y subject to ${cons}, x, y ≥ 0.`
  const corners = pts.map(ptStr).join(', ')
  if (t === 2) {
    const wrongs = pts.filter(pt => pt !== best).map(ptStr)
    wrongs.push(`(${frac(best.nx + best.d, best.d)}, ${frac(best.ny, best.d)})`,
      `(${frac(best.nx, best.d)}, ${frac(best.ny + best.d, best.d)})`)
    return mcq(rng, `${stem} At which corner point is Z maximized?`, ptStr(best), wrongs,
      `The feasible corner points are ${corners}. Evaluating Z = ${p}x + ${q}y at each, the largest value ${zStr(p, q, best)} occurs at ${ptStr(best)}.`, 'Medium')
  }
  const zn = zNum(p, q, best)
  const wrongs = pts.filter(pt => pt !== best).map(pt => zStr(p, q, pt))
  wrongs.push(frac(zn + best.d, best.d), frac(zn - best.d, best.d), frac(zn + 2 * best.d, best.d))
  return mcq(rng, `${stem} The ${t === 1 ? 'minimum' : 'maximum'} value of Z is:`,
    zStr(p, q, best), wrongs,
    `Corner points of the feasible region: ${corners}. By the corner-point theorem the optimum is attained at a vertex; evaluating Z at each gives the ${t === 1 ? 'minimum' : 'maximum'} ${zStr(p, q, best)} at ${ptStr(best)}.`,
    t === 1 ? 'Hard' : 'Medium')
}

// ---------- Discrete math helpers ----------
const STMTS = [
  ['n is divisible by 6', 'n is not divisible by 6'],
  ['n is divisible by 3', 'n is not divisible by 3'],
  ['it rains today', 'it does not rain today'],
  ['the ground is wet', 'the ground is not wet'],
  ['x is an even integer', 'x is not an even integer'],
  ['x² is even', 'x² is not even'],
  ['a triangle is equilateral', 'a triangle is not equilateral'],
  ['the triangle is equiangular', 'the triangle is not equiangular'],
  ['she passes the exam', 'she does not pass the exam'],
  ['she studies hard', 'she does not study hard'],
  ['the switch is on', 'the switch is not on'],
  ['the light glows', 'the light does not glow'],
]
const FORMULAS: [string, (p: boolean, q: boolean) => boolean][] = [
  ['p ∨ ¬p', (p, q) => p || !p],
  ['p ∧ ¬p', (p, q) => p && !p],
  ['p → q', (p, q) => !p || q],
  ['p ↔ q', (p, q) => p === q],
  ['(p ∧ q) → p', (p, q) => !(p && q) || p],
  ['p → (p ∨ q)', (p, q) => !p || p || q],
  ['(p → q) ↔ (¬q → ¬p)', (p, q) => (!p || q) === (q || !p)],
  ['¬(p ∧ q) ↔ (¬p ∨ ¬q)', (p, q) => (!(p && q)) === (!p || !q)],
  ['p ∧ q', (p, q) => p && q],
  ['p ∨ q', (p, q) => p || q],
  ['p ↔ ¬p', (p, q) => p === !p],
  ['(p ∨ q) ∧ ¬p', (p, q) => (p || q) && !p],
  ['p → (q → p)', (p, q) => !p || (!q || p)],
  ['(p → q) ∧ p', (p, q) => (!p || q) && p],
]
const ttCount = (f: (p: boolean, q: boolean) => boolean) => {
  let n = 0
  for (const p of [false, true]) for (const q of [false, true]) if (f(p, q)) n++
  return n
}
const lcm2 = (a: number, b: number) => a / gcd(a, b) * b
const lcm3 = (a: number, b: number, c: number) => lcm2(lcm2(a, b), c)
const QUANTS = [
  ['Every integer is even', 'Some integer is not even', 'Every integer is odd', 'No integer is even', 'Some integer is even'],
  ['All roses are red', 'At least one rose is not red', 'All roses are not red', 'No rose is red', 'Some roses are red'],
  ['Every student passed the test', 'At least one student did not pass the test', 'Every student failed the test', 'No student passed the test', 'Some students passed the test'],
  ['There exists a real x with x² < 0', 'For every real x, x² ≥ 0', 'There exists a real x with x² ≥ 0', 'For every real x, x² < 0', 'No real x satisfies x² ≥ 0'],
  ['Some prime numbers are even', 'No prime number is even', 'All prime numbers are even', 'Some prime numbers are odd', 'Every prime number is odd'],
  ['There is a largest natural number', 'There is no largest natural number', 'There is a smallest natural number', 'Every natural number is largest', 'Some natural number is largest'],
]

function discreteMath(rng: RNG) {
  const t = ri(rng, 0, 7)
  if (t === 0) {
    const i = ri(rng, 0, STMTS.length - 1)
    let j = ri(rng, 0, STMTS.length - 1)
    if (j === i) j = (j + 1) % STMTS.length
    const [p, np] = STMTS[i], [q, nq] = STMTS[j]
    const orig = `If ${p}, then ${q}.`
    const conv = `If ${q}, then ${p}.`
    const inv = `If ${np}, then ${nq}.`
    const contr = `If ${nq}, then ${np}.`
    const kind = ri(rng, 0, 4)
    if (kind === 0) return mcq(rng, `The contrapositive of "${orig}" is:`, contr, [conv, inv, orig],
      'Contrapositive negates and swaps: p → q becomes ¬q → ¬p. It is logically equivalent to the original.', 'Easy')
    if (kind === 1) return mcq(rng, `The converse of "${orig}" is:`, conv, [contr, inv, orig],
      'Converse swaps hypothesis and conclusion: p → q becomes q → p. It is NOT equivalent to the original.', 'Easy')
    if (kind === 2) return mcq(rng, `The inverse of "${orig}" is:`, inv, [conv, contr, orig],
      'Inverse negates both parts without swapping: p → q becomes ¬p → ¬q. It is equivalent to the converse, not the original.', 'Easy')
    if (kind === 3) return mcq(rng, `The negation of "${orig}" is:`, `${p[0].toUpperCase()}${p.slice(1)} and ${nq}.`, [contr, conv, inv],
      'p → q ≡ ¬p ∨ q, so its negation is p ∧ ¬q: the hypothesis holds but the conclusion fails.', 'Medium')
    return mcq(rng, `Which statement is logically equivalent to "${orig}"?`, contr, [conv, inv, `If ${nq}, then ${p}.`],
      'A conditional is equivalent only to its contrapositive ¬q → ¬p; converse and inverse can differ in truth value.', 'Medium')
  }
  if (t === 1) {
    const div = pick(rng, [3, 4, 8, 9, 11])
    const digs = [ri(rng, 1, 9), ri(rng, 0, 9), ri(rng, 0, 9), ri(rng, 0, 9)]
    const pos = ri(rng, 0, 3)
    if (div === 4 && pos < 2) return null
    if (div === 8 && pos < 1) return null
    const sols = []
    for (let d = pos === 0 ? 1 : 0; d <= 9; d++) {
      const dd = [...digs]; dd[pos] = d
      const n = dd[0] * 1000 + dd[1] * 100 + dd[2] * 10 + dd[3]
      if (n % div === 0) sols.push(d)
    }
    if (sols.length !== 1) return null
    const d = sols[0]
    const dd = [...digs]; dd[pos] = d
    const n = dd[0] * 1000 + dd[1] * 100 + dd[2] * 10 + dd[3]
    const shown = digs.map((v, k) => k === pos ? 'x' : v).join('')
    const rule = div === 3 || div === 9 ? `the digit sum is divisible by ${div}`
      : div === 4 ? 'the last two digits form a number divisible by 4'
      : div === 8 ? 'the last three digits form a number divisible by 8'
      : 'the alternating sum of digits is divisible by 11'
    const wrongs = shuffle(rng, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(v => v !== d)).slice(0, 3).map(String)
    return mcq(rng, `The four-digit number ${shown} (x is a single digit) is divisible by ${div}. The digit x is:`,
      String(d), wrongs,
      `A number is divisible by ${div} when ${rule}. Testing the digits, only x = ${d} works: ${n} = ${div} × ${n / div}.`, 'Medium')
  }
  if (t === 2) {
    const kind = ri(rng, 0, 6)
    if (kind === 0) {
      const a = ri(rng, 12, 120), b = ri(rng, 12, 120), g = gcd(a, b)
      return mcq(rng, `The HCF (GCD) of ${a} and ${b} is:`, fmt(g), near(rng, g, 5),
        `By Euclid's algorithm gcd(${a}, ${b}) = ${g}; it is the largest number dividing both.`, 'Easy')
    }
    if (kind === 1) {
      const a = ri(rng, 4, 24), b = ri(rng, 4, 24), g = gcd(a, b), l = lcm2(a, b)
      return mcq(rng, `The LCM of ${a} and ${b} is:`, fmt(l), [fmt(a * b), fmt(g), fmt(l + g)],
        `LCM = (a × b)/HCF = (${a} × ${b})/${g} = ${l}.`, 'Easy')
    }
    if (kind === 2) {
      const a = ri(rng, 3, 12), b = ri(rng, 3, 12), c = ri(rng, 3, 12), l = lcm3(a, b, c)
      return mcq(rng, `The LCM of ${a}, ${b} and ${c} is:`, fmt(l), near(rng, l, 8),
        `Take the highest power of each prime appearing in ${a}, ${b}, ${c}: LCM = ${l}.`, 'Medium')
    }
    if (kind === 3) {
      const a = ri(rng, 3, 15), b = ri(rng, 3, 15), c = ri(rng, 3, 15), l = lcm3(a, b, c)
      return mcq(rng, `Three bells toll at intervals of ${a}, ${b} and ${c} minutes. If they toll together now, after how many minutes will they next toll together?`,
        fmt(l), [fmt(a * b * c), fmt(a + b + c), fmt(gcd(gcd(a, b), c))],
        `They coincide again after LCM(${a}, ${b}, ${c}) = ${l} minutes — the smallest time divisible by all three intervals.`, 'Medium')
    }
    if (kind === 4) {
      const h = ri(rng, 2, 12)
      let m = ri(rng, 2, 12), n = ri(rng, 2, 12)
      if (gcd(m, n) !== 1) n += 1
      if (gcd(m, n) !== 1) return null
      const a = h * m, b = h * n, l = lcm2(a, b)
      return mcq(rng, `The HCF of two numbers is ${h} and their product is ${a * b}. Their LCM is:`,
        fmt(l), near(rng, l, 8),
        `HCF × LCM = product of the numbers → LCM = ${a * b}/${h} = ${l}.`, 'Medium')
    }
    if (kind === 5) {
      const g = ri(rng, 4, 15)
      let u = ri(rng, 2, 9), v = ri(rng, 2, 9)
      if (gcd(u, v) !== 1) v += 1
      if (gcd(u, v) !== 1) return null
      const r1 = ri(rng, 1, g - 1), r2 = ri(rng, 1, g - 1)
      const A = g * u + r1, B = g * v + r2
      return mcq(rng, `The greatest number that divides ${A} and ${B} leaving remainders ${r1} and ${r2} respectively is:`,
        fmt(g), near(rng, g, 4),
        `The number must divide ${A} − ${r1} = ${g * u} and ${B} − ${r2} = ${g * v} exactly; HCF(${g * u}, ${g * v}) = ${g}.`, 'Hard')
    }
    const a = ri(rng, 4, 12), b = ri(rng, 4, 12), c = ri(rng, 4, 12)
    const r = ri(rng, 1, Math.min(a, b, c) - 1), l = lcm3(a, b, c)
    return mcq(rng, `The least number which when divided by ${a}, ${b} and ${c} leaves remainder ${r} in each case is:`,
      fmt(l + r), [fmt(l), fmt(l - r), fmt(a * b * c + r)],
      `The number minus ${r} must be divisible by all three → least such number = LCM(${a}, ${b}, ${c}) + ${r} = ${l} + ${r} = ${l + r}.`, 'Hard')
  }
  if (t === 3) {
    const kind = ri(rng, 0, 2)
    if (kind === 0) {
      const [s, f] = pick(rng, FORMULAS)
      const n = ttCount(f)
      return mcq(rng, `In the truth table of ${s} (variables p, q), how many of the 4 rows make the proposition TRUE?`,
        fmt(n), near(rng, n, 2),
        `Evaluate ${s} for (p,q) = (T,T), (T,F), (F,T), (F,F): it is true in exactly ${n} row${n === 1 ? '' : 's'}.`, 'Medium')
    }
    if (kind === 1) {
      const tauts = FORMULAS.filter(([, f]) => ttCount(f) === 4)
      const others = FORMULAS.filter(([, f]) => ttCount(f) < 4)
      const correct = pick(rng, tauts)[0]
      const wrongs = shuffle(rng, others).slice(0, 3).map(([s]) => s)
      return mcq(rng, 'Which of the following is a tautology (true for every truth assignment)?', correct, wrongs,
        `${correct} evaluates to true in all 4 rows of its truth table; each other option is false in at least one row.`, 'Medium')
    }
    const [s, f] = pick(rng, FORMULAS)
    const n = ttCount(f)
    const correct = n === 4 ? 'Tautology' : n === 0 ? 'Contradiction' : 'Contingency'
    const wrongs = ['Tautology', 'Contradiction', 'Contingency', 'Both a tautology and a contradiction'].filter(w => w !== correct)
    return mcq(rng, `The compound proposition ${s} is a:`, correct, wrongs,
      `Its truth table has ${n} true row${n === 1 ? '' : 's'} out of 4: ${n === 4 ? 'always true → tautology' : n === 0 ? 'always false → contradiction' : 'true in some rows and false in others → contingency'}.`, 'Easy')
  }
  if (t === 4) {
    const kind = ri(rng, 0, 5)
    if (kind === 0) {
      const n = ri(rng, 4, 7)
      const deg = Array.from({ length: n }, () => ri(rng, 1, n - 1))
      let sum = deg.reduce((s, d) => s + d, 0)
      if (sum % 2) { deg[0] += deg[0] < n - 1 ? 1 : -1; sum = deg.reduce((s, d) => s + d, 0) }
      const e = sum / 2
      return mcq(rng, `A graph has ${n} vertices with degrees ${deg.join(', ')}. How many edges does it have?`,
        fmt(e), near(rng, e, 4),
        `Handshake lemma: sum of degrees = 2E → E = ${sum}/2 = ${e}.`, 'Medium')
    }
    if (kind === 1) {
      const n = ri(rng, 4, 10)
      let d = ri(rng, 2, n - 1)
      if ((n * d) % 2) d += 1
      if (d > n - 1) return null
      const e = n * d / 2
      return mcq(rng, `A simple graph has ${n} vertices, each of degree ${d}. The number of edges is:`,
        fmt(e), near(rng, e, 4),
        `Sum of degrees = ${n} × ${d} = ${n * d} = 2E → E = ${e}.`, 'Medium')
    }
    if (kind === 2) {
      const n = ri(rng, 4, 12), e = n * (n - 1) / 2
      return mcq(rng, `The number of edges in the complete graph K${n} is:`, fmt(e), near(rng, e, 6),
        `Every pair of the ${n} vertices is joined once: C(${n},2) = ${n}×${n - 1}/2 = ${e}.`, 'Easy')
    }
    if (kind === 3) {
      const n = ri(rng, 5, 40)
      return mcq(rng, `A tree has ${n} vertices. How many edges does it have?`, fmt(n - 1), near(rng, n - 1, 4),
        `A tree is connected and acyclic, so it has exactly n − 1 = ${n - 1} edges.`, 'Easy')
    }
    if (kind === 4) {
      const V = ri(rng, 5, 12), E = ri(rng, V, 3 * V - 6), F = E - V + 2
      return mcq(rng, `A connected planar graph has ${V} vertices and ${E} edges. The number of faces (including the outer face) is:`,
        fmt(F), near(rng, F, 4),
        `Euler's formula V − E + F = 2 → F = 2 − ${V} + ${E} = ${F}.`, 'Medium')
    }
    const E = ri(rng, 5, 40)
    return mcq(rng, `A graph has ${E} edges. The sum of the degrees of all its vertices is:`,
      fmt(2 * E), near(rng, 2 * E, 6),
      `Each edge contributes 2 to the total degree (one at each end) → sum = 2 × ${E} = ${2 * E}.`, 'Easy')
  }
  if (t === 5) {
    const kind = ri(rng, 0, 5)
    if (kind === 0) {
      const a = ri(rng, 10, 40), b = ri(rng, 10, 40), c = ri(rng, 0, Math.min(a, b))
      const v = a + b - c
      return mcq(rng, `If |A| = ${a}, |B| = ${b} and |A ∩ B| = ${c}, then |A ∪ B| =`, fmt(v), near(rng, v, 6),
        `Inclusion–exclusion: |A ∪ B| = |A| + |B| − |A ∩ B| = ${a} + ${b} − ${c} = ${v}.`, 'Easy')
    }
    if (kind === 1) {
      const n = ri(rng, 3, 10), v = 2 ** n
      return mcq(rng, `A set has ${n} elements. The number of elements in its power set is:`,
        fmt(v), [fmt(v - 1), fmt(n * n), fmt(2 * n)],
        `Each element is either in or out of a subset → 2 choices per element → 2^${n} = ${v}.`, 'Easy')
    }
    if (kind === 2) {
      const n = ri(rng, 3, 10), v = 2 ** n - 1
      return mcq(rng, `The number of PROPER subsets of a set with ${n} elements is:`,
        fmt(v), [fmt(v + 1), fmt(2 ** n - 2), fmt(n * n)],
        `Total subsets 2^${n} = ${v + 1}; excluding the set itself leaves ${v} proper subsets.`, 'Medium')
    }
    if (kind === 3) {
      const a = ri(rng, 2, 9), b = ri(rng, 2, 9)
      return mcq(rng, `If |A| = ${a} and |B| = ${b}, then |A × B| =`, fmt(a * b), near(rng, a * b, 5),
        `Each ordered pair picks one of ${a} elements and one of ${b} → ${a} × ${b} = ${a * b}.`, 'Easy')
    }
    if (kind === 4) {
      const n = ri(rng, 2, 7)
      return mcq(rng, `A truth table for a compound proposition with ${n} distinct variables has how many rows?`,
        fmt(2 ** n), near(rng, 2 ** n, 5),
        `Each variable takes T/F independently → 2^${n} = ${2 ** n} rows.`, 'Easy')
    }
    const n = ri(rng, 3, 9)
    return mcq(rng, `A set S has ${n} elements. How many subsets of S contain a particular fixed element a?`,
      fmt(2 ** (n - 1)), [fmt(2 ** n), fmt(2 ** (n - 1) - 1), fmt(n - 1)],
      `With a forced in, each of the remaining ${n - 1} elements is freely in/out → 2^${n - 1} = ${2 ** (n - 1)}.`, 'Medium')
  }
  if (t === 6) {
    const kind = ri(rng, 0, 2)
    if (kind === 0) {
      const [s, neg, w1, w2, w3] = pick(rng, QUANTS)
      return mcq(rng, `The negation of "${s}" is:`, neg, [w1, w2, w3],
        'Negating ∀ gives ∃ with the predicate negated, and negating ∃ gives ∀ with the predicate negated.', 'Medium')
    }
    if (kind === 1) {
      const i = ri(rng, 0, STMTS.length - 1)
      let j = ri(rng, 0, STMTS.length - 1)
      if (j === i) j = (j + 1) % STMTS.length
      const [p, np] = STMTS[i], [q, nq] = STMTS[j]
      return mcq(rng, `By De Morgan's law, the negation of "${p} AND ${q}" is:`,
        `${np} OR ${nq}`, [`${np} AND ${nq}`, `${p} OR ${nq}`, `${np} OR ${q}`],
        '¬(p ∧ q) ≡ ¬p ∨ ¬q: negate each part and switch AND to OR.', 'Easy')
    }
    return mcq(rng, 'The implication p → q is logically equivalent to:', '¬p ∨ q', ['p ∨ ¬q', '¬p ∧ q', 'p ∧ ¬q'],
      'p → q is false only when p is true and q is false — exactly the truth table of ¬p ∨ q.', 'Easy')
  }
  const kind = ri(rng, 0, 3)
  if (kind === 0) {
    const d = ri(rng, 3, 25), v = 999 - 999 % d
    return mcq(rng, `The largest 3-digit number divisible by ${d} is:`, fmt(v), near(rng, v, 6),
      `999 = ${d} × ${Math.floor(999 / d)} + ${999 % d} → subtract the remainder: 999 − ${999 % d} = ${v}.`, 'Medium')
  }
  if (kind === 1) {
    const d = ri(rng, 3, 25), v = 1000 + (d - 1000 % d) % d
    return mcq(rng, `The smallest 4-digit number divisible by ${d} is:`, fmt(v), near(rng, v, 6),
      `1000 leaves remainder ${1000 % d} on division by ${d}; add ${d} − ${1000 % d} = ${(d - 1000 % d) % d} to reach ${v}.`, 'Medium')
  }
  if (kind === 2) {
    const N = ri(rng, 50, 500), d = ri(rng, 3, 15), v = Math.floor(N / d)
    return mcq(rng, `How many integers from 1 to ${N} are divisible by ${d}?`, fmt(v), near(rng, v, 5),
      `They are ${d}, 2·${d}, …, ${v}·${d} = ${v * d} ≤ ${N} → floor(${N}/${d}) = ${v}.`, 'Easy')
  }
  const b = ri(rng, 3, 15), q = ri(rng, 3, 15), r = ri(rng, 0, b - 1), a = b * q + r
  return mcq(rng, `When a number is divided by ${b}, the quotient is ${q} and the remainder is ${r}. The number is:`,
    fmt(a), near(rng, a, 6),
    `Dividend = divisor × quotient + remainder = ${b} × ${q} + ${r} = ${a}.`, 'Easy')
}

// ---------- Small guaranteed-correct C output-prediction generator ----------
const C_WORDS = ['hello', 'world', 'pointer', 'array', 'string', 'exam', 'compiler', 'memory', 'logic', 'stack', 'queue', 'recursion', 'function', 'structure']

function cProgramming(rng: RNG) {
  const t = ri(rng, 0, 6)
  if (t === 0) {
    const n = ri(rng, 3, 60), v = n * (n + 1) / 2
    return mcq(rng, `What is the output?\nint s = 0;\nfor (int i = 1; i <= ${n}; i++) s += i;\nprintf("%d", s);`,
      fmt(v), near(rng, v, 8),
      `The loop adds 1 + 2 + … + ${n} = ${n}×${n + 1}/2 = ${v}.`, 'Easy')
  }
  if (t === 1) {
    const n = ri(rng, 3, 8)
    let f = 1
    for (let i = 2; i <= n; i++) f *= i
    return mcq(rng, `What is the output?\nint fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }\nprintf("%d", fact(${n}));`,
      fmt(f), near(rng, f, 10),
      `fact(${n}) = ${n} × ${n - 1} × … × 1 = ${f}.`, 'Easy')
  }
  if (t === 2) {
    const a = ri(rng, 10, 99), b = ri(rng, 2, 9)
    const mod = chance(rng, 0.5)
    const v = mod ? a % b : Math.floor(a / b)
    return mcq(rng, `What is the output?\nprintf("%d", ${a} ${mod ? '%' : '/'} ${b});`,
      fmt(v), near(rng, v, 4),
      mod ? `${a} = ${b} × ${Math.floor(a / b)} + ${a % b}, so ${a} % ${b} = ${a % b}.`
        : `Both operands are int, so division truncates: ${a}/${b} = ${Math.floor(a / b)} (fractional part discarded).`, 'Easy')
  }
  if (t === 3) {
    const a = ri(rng, 1, 255), b = ri(rng, 1, 255)
    const op = pick(rng, ['&', '|', '^'])
    const v = op === '&' ? (a & b) : op === '|' ? (a | b) : (a ^ b)
    return mcq(rng, `What is the output?\nprintf("%d", ${a} ${op} ${b});`,
      fmt(v), near(rng, v, 8),
      `Bitwise ${op === '&' ? 'AND keeps bits set in both' : op === '|' ? 'OR keeps bits set in either' : 'XOR keeps bits set in exactly one'}: ${a} = ${a.toString(2)}₂, ${b} = ${b.toString(2)}₂ → result ${v} = ${v.toString(2)}₂.`, 'Medium')
  }
  if (t === 4) {
    const a = ri(rng, 2, 50), pre = chance(rng, 0.5)
    const x = a + 1, y = pre ? a + 1 : a
    return mcq(rng, `What is the output?\nint x = ${a};\nint y = ${pre ? '++x' : 'x++'};\nprintf("%d %d", x, y);`,
      `${x} ${y}`, [`${a} ${a + 1}`, `${a} ${a}`, `${a + 1} ${a + 1}`],
      pre ? `Pre-increment: x becomes ${a + 1} first, then y gets the new value ${a + 1}.`
        : `Post-increment: y gets the old value ${a}, then x becomes ${a + 1}.`, 'Medium')
  }
  if (t === 5) {
    const arr = Array.from({ length: 5 }, () => ri(rng, 1, 30))
    const i = ri(rng, 0, 4), j = ri(rng, 0, 4)
    const v = arr[i] + arr[j]
    return mcq(rng, `What is the output?\nint a[5] = {${arr.join(', ')}};\nprintf("%d", *(a + ${i}) + a[${j}]);`,
      fmt(v), near(rng, v, 6),
      `*(a + ${i}) is a[${i}] = ${arr[i]} and a[${j}] = ${arr[j]}; their sum is ${arr[i]} + ${arr[j]} = ${v}.`, 'Medium')
  }
  const w = pick(rng, C_WORDS)
  return mcq(rng, `What is the output?\nprintf("%d", (int)strlen("${w}"));`,
    fmt(w.length), near(rng, w.length, 3),
    `strlen counts characters before the terminating '\\0': "${w}" has ${w.length} characters.`, 'Easy')
}

export const JMI_GENS: Record<string, Generator> = {
  'linear-programming': lpp,
  'discrete-math': discreteMath,
  'c-programming': cProgramming
}

// Curated rows: [question, correct, wrong1, wrong2, wrong3, solution]
export const JMI_BANK: CuratedBank = {
  'linear-programming': [
    ['A linear programming problem (LPP) consists of:', 'A linear objective function optimized subject to linear constraints', 'Any nonlinear function with constraints', 'Only equations with no inequalities', 'A quadratic objective with linear constraints', 'Both the objective and every constraint must be linear in the decision variables.'],
    ['In an LPP, the objective function is:', 'The linear function to be maximized or minimized', 'A restriction on the variables', 'The feasible region', 'Always equal to zero', 'It expresses the quantity of interest (profit, cost, …) as Z = ax + by.'],
    ['The variables x and y in an LPP are called:', 'Decision variables', 'Slack variables', 'Objective variables', 'Surplus variables', 'They represent the quantities to be decided, e.g. units of each product.'],
    ['Constraints in an LPP are:', 'Linear inequalities or equations restricting the decision variables', 'The function to optimize', 'Always equalities', 'Non-negativity only', 'They model limited resources, demand, capacity, etc.'],
    ['The restrictions x ≥ 0, y ≥ 0 are called:', 'Non-negativity constraints', 'Slack constraints', 'Objective constraints', 'Redundant constraints', 'Physical quantities like production counts cannot be negative.'],
    ['A feasible solution of an LPP is a point that:', 'Satisfies ALL constraints including non-negativity', 'Maximizes the objective', 'Satisfies at least one constraint', 'Lies outside the feasible region', 'Feasibility means every constraint holds simultaneously.'],
    ['The feasible region of an LPP is:', 'The set of all feasible solutions', 'The set of optimal solutions only', 'Always unbounded', 'A single point', 'It is the intersection of the half-planes defined by the constraints.'],
    ['The feasible region of a linear programming problem is always:', 'A convex set', 'A concave set', 'A circle', 'A finite set of points', 'Intersection of half-planes (convex sets) is convex; any segment between two feasible points stays feasible.'],
    ['An optimal solution is a feasible solution that:', 'Gives the best (maximum or minimum) value of the objective function', 'Satisfies only the non-negativity constraints', 'Lies at the origin always', 'Violates one constraint', 'Optimality is judged among feasible points only.'],
    ['The corner-point theorem states that an optimal solution of an LPP (if it exists) occurs at:', 'A vertex (corner point) of the feasible region', 'The centre of the feasible region', 'Any interior point', 'Outside the feasible region', 'A linear objective over a convex polygon attains its extreme value at a corner.'],
    ['If the feasible region is bounded, the objective function Z:', 'Attains both a maximum and a minimum, each at a corner point', 'Has a maximum but no minimum', 'Has no optimum', 'Is constant', 'A continuous function on a closed bounded region attains both extremes; linearity pushes them to corners.'],
    ['If the feasible region is unbounded, the maximum of Z:', 'May not exist (Z can increase without bound)', 'Always exists at a corner', 'Is always zero', 'Equals the minimum', 'With an unbounded region the objective may grow forever along a feasible ray.'],
    ['If two corner points give the same optimal value of Z, then:', 'Every point on the segment joining them is also optimal', 'Only those two points are optimal', 'The LPP is infeasible', 'The optimum is at the origin', 'Z is linear, so it is constant along the edge joining two equally-optimal corners — multiple optimal solutions.'],
    ['The graphical method of solving an LPP is convenient when there are:', 'Two decision variables', 'Three decision variables', 'Any number of variables', 'No constraints', 'The feasible region can be drawn in the plane only for two variables.'],
    ['A slack variable is added to a constraint of the type:', '≤ (to convert it into an equality)', '≥', '=', '>', 'a x + b y ≤ c becomes a x + b y + s = c with s ≥ 0 measuring unused resource.'],
    ['A surplus variable is subtracted from a constraint of the type:', '≥', '≤', '=', '<', 'a x + b y ≥ c becomes a x + b y − s = c with s ≥ 0 measuring the excess.'],
    ['The coefficient of a slack variable in the objective function is:', '0', '1', '−1', 'The constraint RHS', 'Unused resources contribute nothing to profit or cost.'],
    ['In the standard form of an LPP:', 'All constraints are equalities with non-negative RHS and all variables non-negative', 'All constraints are inequalities', 'Variables may be negative', 'The objective is nonlinear', 'Slack/surplus variables convert inequalities to equalities for the simplex method.'],
    ['An LPP whose feasible region is empty is called:', 'Infeasible', 'Unbounded', 'Degenerate', 'Optimal', 'Contradictory constraints leave no point satisfying all of them.'],
    ['A constraint that does not affect the feasible region is called:', 'Redundant', 'Binding', 'Slack', 'Surplus', 'Removing it leaves the feasible region unchanged.'],
    ['An iso-profit (iso-cost) line represents:', 'All points giving the same value of the objective function', 'A constraint boundary', 'The feasible region', 'A slack variable', 'Z = ax + by = k is a straight line; different k give parallel lines.'],
    ['In the graphical method, the maximum of Z is found by:', 'Moving the iso-profit line farthest from the origin while still touching the feasible region', 'Moving it closest to the origin', 'Checking interior points only', 'Ignoring the corners', 'For positive coefficients, larger Z means lines farther out; the last contact point is optimal.'],
    ['Corner points of the feasible region are obtained by:', 'Solving pairs of boundary-line equations simultaneously', 'Guessing random points', 'Differentiating the objective', 'Adding slack variables', 'Each vertex is the intersection of two constraint boundaries (including the axes).'],
    ['The simplex method solves an LPP by:', 'Moving from one corner point to an adjacent better corner point until no improvement is possible', 'Plotting the feasible region', 'Checking every interior point', 'Random search', 'It exploits the corner-point theorem algebraically using pivot operations.'],
    ['The number of slack variables introduced equals the number of:', '≤ constraints', '≥ constraints', 'Variables', 'Corner points', 'One non-negative slack per ≤ inequality converts it to an equality.'],
    ['Which of the following is NOT allowed in a linear programming problem?', 'A term like x·y or x² in the objective or constraints', 'A constraint x + y ≤ 10', 'Non-negativity restrictions', 'Maximizing Z = 3x + 5y', 'Products or powers of variables make the model nonlinear.'],
  ],
  'c-programming': [
    ['In C, a pointer variable stores:', 'The memory address of another variable', 'The value of another variable', 'Always an integer', 'A string', 'A pointer holds an address; dereferencing (*p) accesses the value stored at that address.'],
    [`What is the output?\nint x = 10; int *p = &x;\nprintf("%d", *p);`, '10', 'Address of x', '1', 'Compile error', '&x gives the address of x; *p reads the value at that address, which is 10.'],
    [`What is the output?\nint a[5] = {1, 2, 3, 4, 5};\nprintf("%d", *(a + 2));`, '3', '2', '5', 'Address of a[2]', 'a + 2 points to a[2]; dereferencing gives 3 (arrays are 0-indexed).'],
    [`What is the output?\nint a[] = {10, 20, 30}; int *p = a; p++;\nprintf("%d", *p);`, '20', '10', '30', '11', 'p++ advances the pointer by one element (not one byte), so p now points to a[1] = 20.'],
    [`What is the output?\nint a[5] = {1, 2, 3, 4, 5}; int *p = a + 4;\nprintf("%d", (int)(p - a));`, '4', '16', '20', '5', 'Pointer subtraction yields the number of ELEMENTS between the pointers: (a+4) − a = 4.'],
    [`What is the output?\nint a[3] = {1, 2, 3};\nprintf("%d", 2[a]);`, '3', '2', 'Compile error', '6', 'a[i] is defined as *(a + i), which equals *(i + a) = i[a]; so 2[a] = a[2] = 3.'],
    [`What is the output?\nint x = 5; int *p = &x; *p = *p + 3;\nprintf("%d", x);`, '8', '5', '3', 'Compile error', 'Writing through *p modifies x itself: x becomes 5 + 3 = 8.'],
    [`What is the output?\nint x = 10, *p = &x, **pp = &p;\nprintf("%d", **pp);`, '10', 'Address of p', 'Address of x', 'Compile error', 'pp points to p, p points to x; double dereference **pp reaches x = 10.'],
    [`What is the output?\nint a[5] = {1, 2, 3, 4, 5}; int *p = a;\nprintf("%d", *p++);`, '1', '2', '5', 'Compile error', 'Post-increment binds to p: the value at the OLD p (a[0] = 1) is printed, then p advances.'],
    [`What is the output?\nint a[3] = {1, 2, 3}; int *p = a; (*p)++;\nprintf("%d", a[0]);`, '2', '1', '3', 'Compile error', '(*p)++ increments the pointed-to VALUE, so a[0] becomes 2; p itself does not move.'],
    ['Dereferencing a NULL pointer in C causes:', 'Undefined behaviour (typically a crash/segmentation fault)', 'Returns 0', 'Returns −1', 'A compile-time error', 'NULL points to no valid object; accessing it is undefined behaviour.'],
    ['A pointer that is declared but never initialized is called a:', 'Wild pointer', 'Dangling pointer', 'NULL pointer', 'Void pointer', 'It holds an indeterminate address; dereferencing it is dangerous.'],
    ['A dangling pointer is one that points to:', 'Memory that has already been freed/deallocated', 'NULL', 'The first element of an array', 'A constant', 'After free(p), p still holds the old address but the memory is no longer valid.'],
    ['A void pointer (void *) in C can:', 'Hold the address of any data type', 'Be dereferenced directly', 'Only point to integers', 'Only point to functions', 'It is a generic pointer; it must be cast to a typed pointer before dereferencing.'],
    ['For an array int a[10], the expression &a[0] is equivalent to:', 'a', '*a', 'a[0]', '&a[1]', 'The array name decays to a pointer to its first element in most expressions.'],
    ['When an array is passed to a function in C, what is passed?', 'The base address of the array', 'A copy of all elements', 'The array size', 'A reference to a copy', 'Arrays decay to pointers, so the function can modify the original elements.'],
    [`What is the output?\nint a[10];\nprintf("%d", (int)(sizeof(a) / sizeof(a[0])));`, '10', '40', '4', 'Compile error', 'sizeof(a) is the total bytes of the array; dividing by the size of one element gives the element count, 10, on any platform.'],
    [`What is the output?\nint a[5] = {2, 4};\nprintf("%d", a[3]);`, '0', 'Garbage value', '4', 'Compile error', 'When an array is partially initialized, the remaining elements are zero-initialized.'],
    ['For int a[5]; accessing a[10] is:', 'Undefined behaviour — C does not bounds-check arrays', 'Always 0', 'A compile-time error', 'The last element', 'C performs no automatic index checking; out-of-bounds access is undefined.'],
    [`What is the output?\nchar *s = "HELLO";\nprintf("%c", *(s + 1));`, 'E', 'H', 'L', 'Address of s[1]', 's + 1 points to the second character; *(s+1) = s[1] = \'E\'.'],
    [`What is the output?\nchar s[] = "ABC";\nprintf("%d", (int)sizeof(s));`, '4', '3', '8', '1', 'The array includes the terminating \'\\0\': 3 characters + 1 = 4 bytes.'],
    [`What is the output?\nchar s[] = "ABC";\nprintf("%d", (int)strlen(s));`, '3', '4', '8', '0', 'strlen counts characters BEFORE the null terminator, so 3.'],
    [`What is the output?\nchar s[10] = "Hi";\nprintf("%d %d", (int)strlen(s), (int)sizeof(s));`, '2 10', '2 2', '10 10', '3 10', 'strlen counts "Hi" = 2; sizeof gives the declared array size 10 regardless of contents.'],
    [`What is the output?\nprintf("%d", (int)strlen(""));`, '0', '1', 'Undefined', 'Compile error', 'The empty string is just \'\\0\', so strlen returns 0.'],
    [`What is the output?\nprintf("%d", (int)strlen("a\\0bc"));`, '1', '3', '4', '0', 'strlen stops at the FIRST null character, counting only \'a\'.'],
    ['strlen(s) counts characters up to:', 'The first \'\\0\' (exclusive)', 'The end of the allocated array', 'The last non-space character', 'sizeof(s) bytes', 'C strings are null-terminated; strlen stops at the sentinel.'],
    ['Which function appends one string to another?', 'strcat', 'strcpy', 'strcmp', 'strlen', 'strcat(dest, src) copies src after the existing contents of dest.'],
    ['strcmp("abc", "abd") returns:', 'A negative value', '0', 'A positive value', '1', 'Lexicographic comparison: at the first difference \'c\' < \'d\', so the first string is smaller → negative.'],
    ['strcmp(s1, s2) == 0 means:', 'The strings have identical contents', 'They have the same address', 'Both are empty', 'They have equal length only', 'strcmp compares character by character; 0 means full equality.'],
    ['char *s = "hello"; s[0] = \'H\'; is:', 'Undefined behaviour — string literals may reside in read-only memory', 'Always valid C', 'A compile-time error', 'Valid and changes every copy of the literal', 'A string literal is not a modifiable array; writing through the pointer is undefined.'],
    ['char s[] = "hello"; s[0] = \'H\'; is:', 'Valid — s is a modifiable array initialized with a copy of the literal', 'Undefined behaviour', 'A compile-time error', 'Only valid in C++', 'Array initialization copies the characters into writable storage.'],
    ['Comparing two strings with == in C compares:', 'Their addresses, not their contents', 'Contents character by character', 'Their lengths', 'Only the first characters', '== on pointers compares addresses; use strcmp for content comparison.'],
    [`What is the output?\nint f(int n) { if (n <= 1) return 1; return n * f(n - 1); }\nprintf("%d", f(4));`, '24', '12', '16', '4', 'f(4) = 4×3×2×1 = 24 (factorial recursion).'],
    [`What is the output?\nint f(int n) { if (n == 0) return 0; return n + f(n - 1); }\nprintf("%d", f(5));`, '15', '10', '5', '120', 'f(5) = 5+4+3+2+1+0 = 15.'],
    [`What is the output?\nint fib(int n) { if (n < 2) return n; return fib(n-1) + fib(n-2); }\nprintf("%d", fib(6));`, '8', '13', '5', '6', 'fib sequence: 0,1,1,2,3,5,8 → fib(6) = 8.'],
    [`What is the output?\nvoid f(int x) { x = x + 5; }\nint a = 10; f(a);\nprintf("%d", a);`, '10', '15', '5', '0', 'C passes arguments by value; f modifies only its local copy of a.'],
    [`What is the output?\nvoid f(int *x) { *x = *x + 5; }\nint a = 10; f(&a);\nprintf("%d", a);`, '15', '10', '5', 'Compile error', 'Passing &a lets f write through the pointer, changing a to 15 (simulated call by reference).'],
    [`What is the output?\nvoid swap(int a, int b) { int t = a; a = b; b = t; }\nint x = 3, y = 7; swap(x, y);\nprintf("%d %d", x, y);`, '3 7', '7 3', '3 3', '7 7', 'Call by value: only the local copies are swapped; x and y are unchanged.'],
    [`What is the output?\nvoid swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }\nint x = 3, y = 7; swap(&x, &y);\nprintf("%d %d", x, y);`, '7 3', '3 7', '3 3', '7 7', 'The pointers let swap exchange the actual values of x and y.'],
    ['Every recursive function must have:', 'A base case that stops the recursion', 'A loop', 'A global variable', 'Two recursive calls', 'Without a base case the calls never terminate.'],
    ['Recursion in C is implemented using:', 'The call stack (activation records)', 'A queue', 'The heap only', 'Global arrays', 'Each pending call keeps its parameters, locals and return address in a stack frame.'],
    ['A recursive function with no reachable base case leads to:', 'Stack overflow', 'A compile error', 'Returning 0', 'A heap leak', 'Frames keep piling up until the stack is exhausted.'],
    [`What is the output?\nvoid f() { static int c = 0; c++; printf("%d ", c); }\nint main() { f(); f(); f(); }`, '1 2 3', '1 1 1', '0 1 2', '3 3 3', 'A static local is initialized once and retains its value between calls.'],
    [`What is the output?\nvoid f() { int c = 0; c++; printf("%d ", c); }\nint main() { f(); f(); f(); }`, '1 1 1', '1 2 3', '0 0 0', '3 3 3', 'An auto local is re-created and re-initialized on every call.'],
    ['The default storage class of a local variable in C is:', 'auto', 'static', 'extern', 'register', 'Locals are automatic unless declared otherwise.'],
    ['A static local variable is initialized:', 'Once, and retains its value between function calls', 'On every call', 'Never', 'At each return statement', 'Static storage duration means the value persists for the program\'s lifetime.'],
    ['A static global variable is visible:', 'Only within its own source file (internal linkage)', 'Across all files', 'Only inside main', 'Only inside functions', 'static at file scope restricts linkage to the translation unit.'],
    ['The register storage class:', 'Requests CPU-register storage; the & operator cannot be applied to such a variable', 'Guarantees a register', 'Makes the variable global', 'Zero-initializes the variable', 'It is only a hint to the compiler; since the variable may have no memory address, & is illegal.'],
    ['The minimum number of moves for Tower of Hanoi with 4 disks is:', '15', '16', '8', '12', 'Moves = 2ⁿ − 1 = 2⁴ − 1 = 15.'],
    ['The extern keyword is used to:', 'Declare a variable that is defined in another file', 'Define a constant', 'Allocate memory', 'Create a pointer', 'extern gives a declaration with external linkage without allocating storage.'],
    ['Members of a structure are accessed through a structure pointer using:', '->', '.', '::', '*', 'p->m is shorthand for (*p).m.'],
    [`What is the output?\nstruct P { int x; };\nstruct P a = {5}; struct P *p = &a;\nprintf("%d", p->x);`, '5', 'Address of a', '0', 'Compile error', 'p points to a; p->x reads a.x = 5.'],
    ['p->x is equivalent to:', '(*p).x', '*p.x', 'p.x', '&p.x', 'The arrow dereferences the pointer and selects the member; parentheses are needed because . binds tighter than *.'],
    ['In a union, all members:', 'Share the same memory location', 'Have separate memory', 'Are always integers', 'Are read-only', 'A union overlays its members; only one holds a meaningful value at a time.'],
    ['On a system with 4-byte int and 4-byte alignment, sizeof(struct { char c; int i; }) is typically:', '8', '5', '4', '9', '1 byte for c + 3 bytes padding + 4 bytes for i = 8 (alignment padding).'],
    ['typedef in C is used to:', 'Create an alias (new name) for an existing type', 'Define a new structure only', 'Allocate memory', 'Declare a function', 'e.g. typedef unsigned int uint; then uint behaves like unsigned int.'],
    ['Assigning one structure variable to another (a = b) of the same type:', 'Copies all members', 'Copies the address', 'Is illegal in C', 'Makes them share members', 'Struct assignment performs a member-wise copy.'],
    ['A self-referential structure contains:', 'A pointer to its own structure type', 'A copy of itself', 'Only integers', 'A function', 'struct Node { int data; struct Node *next; }; — the basis of linked lists and trees.'],
    ['Bit fields in a structure are used to:', 'Pack data into a specified number of bits', 'Speed up floating-point math', 'Declare arrays', 'Define macros', 'e.g. unsigned flag : 1; stores the member in 1 bit, saving space.'],
    [`What is the output?\nenum Color {RED, GREEN, BLUE};\nprintf("%d", GREEN);`, '1', '0', '2', 'Compile error', 'Enum constants start at 0 by default: RED=0, GREEN=1, BLUE=2.'],
    [`What is the output?\nprintf("%d", 7 / 2);`, '3', '3.5', '4', '2', 'Both operands are int → integer division truncates toward zero: 7/2 = 3.'],
    [`What is the output?\nprintf("%d", 7 % 2);`, '1', '3', '0', '3.5', '% gives the remainder: 7 = 2×3 + 1.'],
    [`What is the output?\nprintf("%.1f", 7 / 2.0);`, '3.5', '3.0', '3', '4.0', '2.0 is double, so 7 is converted to double and floating-point division gives 3.5.'],
    [`What is the output (C99 or later)?\nprintf("%d", -7 / 2);`, '-3', '-4', '3', '-3.5', 'C99 integer division truncates toward zero: −7/2 = −3.'],
    [`What is the output (C99 or later)?\nprintf("%d", -7 % 2);`, '-1', '1', '-3', '0', 'The remainder takes the sign of the dividend: −7 = 2×(−3) + (−1).'],
    [`What is the output?\nint x = 5;\nprintf("%d", x++);`, '5', '6', '4', 'Compile error', 'Post-increment yields the OLD value 5; x becomes 6 afterwards.'],
    [`What is the output?\nint x = 5;\nprintf("%d", ++x);`, '6', '5', '7', 'Compile error', 'Pre-increment increments first, then yields the new value 6.'],
    [`What is the output?\nprintf("%d", 2 + 3 * 4);`, '14', '20', '24', '9', '* has higher precedence than +: 2 + 12 = 14.'],
    [`What is the output?\nprintf("%d", (2 + 3) * 4);`, '20', '14', '24', '9', 'Parentheses force the addition first: 5 × 4 = 20.'],
    [`What is the output?\nprintf("%d", 10 - 2 * 3);`, '4', '24', '16', '8', 'Multiplication first: 10 − 6 = 4.'],
    [`What is the output?\nprintf("%d", 7 / 2 * 2);`, '6', '7', '8', '3', '/ and * associate left to right: (7/2) = 3, then 3×2 = 6.'],
    [`What is the output?\nint a = 2, b = 3;\nprintf("%d", a > b ? a : b);`, '3', '2', '1', '0', 'The condition a > b is false, so the conditional operator yields b = 3.'],
    [`What is the output?\nprintf("%d", 5 & 3);`, '1', '7', '6', '15', '101 & 011 = 001 = 1 (bitwise AND).'],
    [`What is the output?\nprintf("%d", 5 | 3);`, '7', '1', '6', '15', '101 | 011 = 111 = 7 (bitwise OR).'],
    [`What is the output?\nprintf("%d", 5 ^ 3);`, '6', '7', '1', '2', '101 ^ 011 = 110 = 6 (bitwise XOR).'],
    [`What is the output (two\'s complement machine)?\nprintf("%d", ~5);`, '-6', '4', '-5', '250', 'Bitwise NOT flips all bits; in two\'s complement ~x = −x − 1 = −6.'],
    [`What is the output?\nprintf("%d", 1 << 4);`, '16', '8', '4', '14', 'Left shift by 4 multiplies by 2⁴: 1 × 16 = 16.'],
    [`What is the output?\nprintf("%d", 32 >> 3);`, '4', '8', '16', '3', 'Right shift by 3 divides by 2³: 32 / 8 = 4.'],
    [`What is the output?\nprintf("%d", !7);`, '0', '1', '7', '-7', 'Logical NOT: any non-zero value is true, so !7 = 0.'],
    [`What is the output?\nint a = 1, b = 2;\nif (a > 1 && b++) { }\nprintf("%d", b);`, '2', '3', '1', '0', 'a > 1 is false, so && short-circuits and b++ is never evaluated.'],
    [`What is the output?\nint x = (1, 2, 3);\nprintf("%d", x);`, '3', '1', '6', 'Compile error', 'The comma operator evaluates left to right and yields the LAST value, 3.'],
    ['Which expression has UNDEFINED behaviour in C?', 'int i = 0; i++ + ++i;', 'i + 1', 'i += 2', 'i = i + 1', 'Modifying i twice between sequence points is undefined behaviour.'],
    ['The % (modulo) operator in C requires operands of type:', 'Integer', 'float', 'double', 'Any numeric type', '% is defined only for integer operands; use fmod for floating point.'],
    ['sizeof in C is:', 'An operator, not a function', 'A library function', 'A preprocessor directive', 'A loop construct', 'sizeof yields the size in bytes of a type or expression; parentheses are optional for expressions.'],
    [`What is the output?\nprintf("%d", printf("Hi"));`, 'Hi2', '2Hi', 'Hi', '2', 'The inner printf prints "Hi" and returns the number of characters printed (2), which the outer printf then prints.'],
    ['fopen(path, "w") on an existing file:', 'Truncates it to zero length', 'Appends to it', 'Fails', 'Opens it read-only', '"w" creates the file if missing and discards existing contents otherwise.'],
    ['fopen returns on failure:', 'NULL', 'EOF', '1', 'A random pointer', 'Always check the returned FILE* against NULL before using it.'],
    ['Which mode opens a file for both reading and appending (writing only at the end)?', '"a+"', '"r+"', '"w+"', '"a"', '"a+" keeps existing content and forces writes to the end; "r+" allows overwriting and needs an existing file; "a" is write-only.'],
    ['For the command line ./prog hello world, the value of argc is:', '3', '2', '1', '4', 'argv[0] is the program name, so argc = 1 + number of arguments = 3.'],
    ['argv[0] contains:', 'The program name', 'The first user argument', 'NULL', 'The argument count', 'By convention argv[0] is the invoked program name; user arguments start at argv[1].'],
    ['malloc returns:', 'A void* to uninitialized memory (NULL on failure)', 'Zero-initialized memory', 'An int', 'A FILE*', 'malloc allocates raw bytes; contents are indeterminate until written.'],
    ['Which allocation function zero-initializes the memory?', 'calloc', 'malloc', 'realloc', 'free', 'calloc(n, size) allocates and sets every byte to zero.'],
    ['free(p) is used to:', 'Release heap memory allocated by malloc/calloc/realloc', 'Delete a file', 'Clear the stack', 'Reset p to NULL', 'free returns the block to the heap; p itself still holds the old (now dangling) address.'],
    ['#define SQ(x) x*x — the expression SQ(2+3) evaluates to:', '11', '25', '13', '9', 'Macros substitute text: 2+3*2+3 = 2+6+3 = 11. Parenthesize parameters to avoid this: #define SQ(x) ((x)*(x)).'],
    ['A memory leak occurs when:', 'Allocated heap memory is never freed and its pointer is lost', 'A file is not closed', 'The stack overflows', 'A loop never ends', 'The unreachable block can never be freed, wasting memory until the program exits.'],
  ],
  'programming-concepts': [
    ['OOP stands for:', 'Object-Oriented Programming', 'Ordered Output Processing', 'Object-Oriented Protocol', 'Open Operating Platform', 'OOP organizes programs around objects combining data and behaviour.'],
    ['A class is:', 'A blueprint/template for creating objects', 'An instance of an object', 'A function', 'A variable', 'Objects are concrete instances created from the class definition.'],
    ['Encapsulation means:', 'Wrapping data and methods together and restricting direct access to internals', 'Deriving a class from another', 'One interface, many forms', 'Hiding only the implementation details', 'Bundling state with behaviour and exposing controlled access (getters/setters).'],
    ['Abstraction means:', 'Showing essential features while hiding implementation details', 'Wrapping data and methods into a unit', 'Copying objects', 'Overloading operators', 'Users interact with a simple interface without knowing internal complexity.'],
    ['Inheritance represents which relationship?', 'IS-A', 'HAS-A', 'PART-OF', 'USES-A', 'A derived class is a specialized kind of its base class.'],
    ['Polymorphism means:', 'One interface taking many forms', 'Hiding data', 'Creating objects', 'Copying classes', 'The same operation behaves differently for different types (overloading/overriding).'],
    ['Function overloading is:', 'Same function name with different parameter lists, resolved at compile time', 'Redefining a base-class method in a derived class', 'Two classes with the same name', 'A function calling itself', 'Overloading is compile-time (static) polymorphism.'],
    ['Function overriding is:', 'A derived class redefining a base-class method with the same signature, resolved at run time', 'Same name with different parameters', 'A constructor calling another constructor', 'Using the scope-resolution operator', 'Overriding gives run-time (dynamic) polymorphism via virtual dispatch.'],
    ['A constructor:', 'Has the same name as the class, no return type, and runs automatically when an object is created', 'Must return int', 'Is called when an object is destroyed', 'Cannot be overloaded', 'It initializes the new object; it can be overloaded with different parameters.'],
    ['A destructor (C++ ~ClassName):', 'Runs automatically when an object is destroyed, for cleanup', 'Initializes objects', 'Can take parameters', 'Is inherited like other methods', 'It releases resources; it has no parameters and no return type.'],
    ['A copy constructor:', 'Creates a new object as a copy of an existing object of the same class', 'Copies a file', 'Assigns one int to another', 'Destroys an object', 'e.g. ClassName(const ClassName &other); invoked on initialization from another object.'],
    ['Run-time polymorphism in C++ is achieved through:', 'Virtual functions and base-class pointers/references', 'Function overloading', 'Templates only', 'Macros', 'The virtual table selects the overridden method based on the actual object type.'],
    ['A class containing at least one pure virtual function is:', 'An abstract class that cannot be instantiated', 'A static class', 'A friend class', 'A template class', 'It serves as a base interface; derived classes must implement the pure virtual functions.'],
    ['Members declared private are accessible:', 'Only within the class (and friends)', 'Anywhere', 'In derived classes only', 'Only in main', 'Private access enforces data hiding.'],
    ['Members declared protected are accessible:', 'Within the class and its derived classes', 'Anywhere', 'Only within the class', 'Only in main', 'Protected is like private but opens access to subclasses.'],
    ['Multiple inheritance means:', 'One class derives from more than one base class', 'One base has many derived classes', 'A chain A → B → C', 'A class inherits itself', 'C++ supports it; Java uses interfaces instead to avoid ambiguity.'],
    ['The diamond problem arises from:', 'Two base classes inheriting a common base, causing ambiguity in the derived class', 'Overloading constructors', 'Deep recursion', 'Circular includes', 'C++ resolves it with virtual inheritance so only one shared base subobject exists.'],
    ['Multilevel inheritance is:', 'A chain such as A → B → C where each derives from the previous', 'One base with many derived classes', 'Two bases for one derived class', 'A class containing objects of another', 'Levels of derivation form a hierarchy chain.'],
    ['Composition represents which relationship?', 'HAS-A', 'IS-A', 'IS-AN-INSTANCE-OF', 'NONE-OF', 'A class contains objects of other classes as members.'],
    ['The this pointer in C++:', 'Points to the current object inside a member function', 'Points to the base class', 'Is a global pointer', 'Points to the next object', 'It lets a member refer to its own object, e.g. return *this.'],
    ['A friend function in C++:', 'Is a non-member granted access to private/protected members of a class', 'Is a member of two classes', 'Cannot access private data', 'Is always virtual', 'Declared with the friend keyword inside the class.'],
    ['A static data member of a class:', 'Is shared by all objects of the class (one copy)', 'Is copied per object', 'Cannot be accessed', 'Is always private', 'It belongs to the class itself, not to any individual object.'],
    ['Message passing in OOP means:', 'Objects communicating by invoking each other\'s methods', 'Copying memory between objects', 'Sending network packets only', 'Passing arguments by value', 'A method call on an object is a message requesting behaviour.'],
    ['Operator overloading allows:', 'Redefining an operator\'s meaning for user-defined types', 'Changing operator precedence', 'Creating new operator symbols', 'Overloading the sizeof operator', 'e.g. operator+ for adding two Complex objects; precedence and arity stay fixed.'],
    ['A default constructor is one that:', 'Takes no arguments (or all arguments have defaults)', 'Must be written by the programmer always', 'Takes an object of the same class', 'Returns a value', 'It can be called with no arguments to create an object.'],
    ['An algorithm is:', 'A finite, well-defined step-by-step procedure to solve a problem', 'A program in machine code only', 'A flowchart only', 'An infinite process', 'It must terminate and each step must be precisely defined.'],
    ['Which is NOT a characteristic of an algorithm?', 'Ambiguity', 'Finiteness', 'Definiteness', 'Input and output', 'Steps must be unambiguous; an algorithm also needs effectiveness and termination.'],
    ['In a flowchart, an oval/ellipse represents:', 'Start/Stop (terminal)', 'A decision', 'Input/Output', 'A process', 'Terminals mark the beginning and end of the flow.'],
    ['In a flowchart, a parallelogram represents:', 'Input/Output', 'A decision', 'A process', 'A connector', 'I/O operations like READ and PRINT use parallelograms.'],
    ['In a flowchart, a rectangle represents:', 'A process/computation step', 'A decision', 'Start/Stop', 'Input/Output', 'Processing actions such as assignments are drawn as rectangles.'],
    ['In a flowchart, a diamond represents:', 'A decision (branching)', 'A process', 'A terminal', 'A connector', 'It has one entry and two or more exits labelled by condition outcomes.'],
    ['Arrows in a flowchart indicate:', 'The direction of flow of control', 'Data types', 'Memory addresses', 'Loop counts', 'They connect symbols in execution order.'],
    ['A small circle in a flowchart is used as:', 'A connector joining flow lines', 'A decision', 'A terminal', 'An output device', 'Connectors link parts of a chart across pages or distant regions.'],
    ['Pseudocode is:', 'An informal, language-independent description of an algorithm', 'Executable machine code', 'A type of flowchart', 'A compiler', 'It mixes plain language with programming-like structure and cannot be compiled directly.'],
    ['Time complexity of an algorithm measures:', 'How running time grows with input size', 'The exact seconds on one machine', 'Memory used', 'Lines of code', 'It is expressed asymptotically (Big-O) independent of hardware.'],
    ['Space complexity measures:', 'How memory usage grows with input size', 'Running time', 'Number of functions', 'Disk speed', 'It counts auxiliary storage needed as the input grows.'],
    ['Big-O notation describes:', 'An upper bound on growth (worst case)', 'A lower bound only', 'An exact count', 'Average case only', 'O(f(n)) means the cost grows no faster than a constant times f(n).'],
    ['Ω (Omega) notation describes:', 'A lower bound on growth', 'An upper bound', 'A tight bound', 'The exact runtime', 'Ω(f(n)) means the cost grows at least as fast as f(n).'],
    ['Θ (Theta) notation describes:', 'A tight bound (both upper and lower)', 'Only an upper bound', 'Only a lower bound', 'Constant time always', 'Θ(f(n)) sandwiches the growth between two constant multiples of f(n).'],
    ['Worst-case time complexity of linear search on n elements is:', 'O(n)', 'O(log n)', 'O(1)', 'O(n log n)', 'The key may be at the last position or absent, requiring n comparisons.'],
    ['Binary search on a sorted array of n elements runs in:', 'O(log n)', 'O(n)', 'O(n log n)', 'O(1)', 'Each comparison halves the search range.'],
    ['Binary search requires the data to be:', 'Sorted', 'Unsorted', 'A linked list', 'Unique', 'Halving relies on order to discard one side.'],
    ['Worst-case time complexity of bubble sort is:', 'O(n²)', 'O(n log n)', 'O(n)', 'O(log n)', 'Nested passes compare adjacent pairs: about n²/2 comparisons.'],
    ['Selection sort\'s time complexity in ALL cases is:', 'O(n²)', 'O(n log n)', 'O(n)', 'O(n²) worst but O(n) best', 'Finding the minimum of the unsorted part always scans it fully.'],
    ['Best-case time complexity of insertion sort (already sorted input) is:', 'O(n)', 'O(n²)', 'O(n log n)', 'O(1)', 'Each element needs one comparison and no shifts.'],
    ['Merge sort\'s time complexity in all cases is:', 'O(n log n)', 'O(n²)', 'O(n)', 'O(log n)', 'log n levels of merging, each doing O(n) work.'],
    ['Quick sort\'s average and worst-case complexities are:', 'O(n log n) average, O(n²) worst', 'O(n²) average, O(n log n) worst', 'O(n log n) in all cases', 'O(n) average, O(n²) worst', 'A badly unbalanced partition (e.g. sorted input with first-element pivot) degrades to O(n²).'],
    ['Heap sort runs in:', 'O(n log n) in all cases', 'O(n²) worst', 'O(n)', 'O(log n)', 'Building the heap is O(n) and each of n extract-max operations costs O(log n).'],
    ['Which group contains only STABLE sorting algorithms?', 'Merge sort, bubble sort, insertion sort', 'Quick sort, heap sort, selection sort', 'Merge sort, quick sort, heap sort', 'Selection sort, insertion sort, heap sort', 'Stable sorts keep equal keys in their original relative order.'],
    ['Which sort is NOT stable in its standard form?', 'Quick sort', 'Merge sort', 'Bubble sort', 'Insertion sort', 'Partitioning swaps equal keys across the pivot, disturbing their order (heap and selection sorts are also unstable).'],
    ['Divide and conquer works by:', 'Splitting the problem into subproblems, solving them recursively, and combining results', 'Making the locally best choice at each step', 'Trying all possibilities', 'Caching only the last result', 'Merge sort and quick sort are classic examples.'],
    ['A greedy algorithm:', 'Makes the locally optimal choice at each step hoping for a global optimum', 'Always explores every solution', 'Uses backtracking', 'Solves subproblems bottom-up with a table', 'Works for problems like activity selection and Huffman coding.'],
    ['Dynamic programming is applicable when a problem has:', 'Overlapping subproblems and optimal substructure', 'No subproblems', 'Only one solution', 'Random inputs', 'Store subproblem answers (memoization/tabulation) to avoid recomputation.'],
    ['Best-case complexity of bubble sort with a swapped-flag optimization is:', 'O(n)', 'O(n²)', 'O(n log n)', 'O(1)', 'One pass with no swaps detects an already-sorted array.'],
    ['Average-case search time in a well-designed hash table is:', 'O(1)', 'O(n)', 'O(log n)', 'O(n log n)', 'A uniform hash spreads keys so each bucket holds few entries.'],
    ['Machine language consists of:', 'Binary instructions directly executed by the CPU', 'Mnemonics like MOV', 'English-like statements', 'Flowcharts', 'It is the only language hardware understands without translation.'],
    ['Assembly language uses:', 'Mnemonics and needs an assembler to translate to machine code', 'Binary only', 'A compiler to bytecode', 'No translation', 'One assembly instruction typically maps to one machine instruction.'],
    ['A compiler:', 'Translates the entire source program into object code at once', 'Executes line by line', 'Only checks syntax', 'Loads programs into memory', 'Errors are reported after scanning the whole program; the output runs without the compiler.'],
    ['An interpreter:', 'Translates and executes the source program line by line', 'Produces a standalone executable', 'Translates assembly only', 'Links object files', 'Execution needs the interpreter present; errors surface when a line runs.'],
    ['An assembler translates:', 'Assembly language into machine code', 'C into Java', 'High-level code into pseudocode', 'Bytecode into source', 'It is a low-level language translator.'],
    ['A linker:', 'Combines object files and libraries into a single executable', 'Translates source to object code', 'Loads the program into RAM', 'Debugs the program', 'It resolves external symbol references across modules.'],
    ['A loader:', 'Loads the executable into memory and prepares it for execution', 'Compiles source code', 'Links libraries', 'Writes the source file', 'It allocates memory, relocates addresses and starts the program.'],
    ['C is typically:', 'Compiled to native machine code', 'Interpreted line by line', 'Compiled to JVM bytecode', 'Executed without translation', 'A C compiler produces platform-specific object code.'],
    ['Java achieves platform independence by:', 'Compiling to bytecode executed by the JVM on each platform', 'Compiling directly to native code', 'Being interpreted as raw source', 'Using machine language', '"Write once, run anywhere" via the Java Virtual Machine.'],
    ['Python is generally:', 'Interpreted (source compiled to bytecode, then run by the interpreter)', 'Compiled to native code ahead of time only', 'An assembly language', 'A markup language', 'The CPython interpreter executes bytecode line-oriented from source.'],
    ['Which is system software?', 'Operating system', 'Word processor', 'Spreadsheet', 'Web browser', 'System software manages hardware and provides a platform; applications serve end-user tasks.'],
    ['Which is application software?', 'A payroll management system', 'Device driver', 'Compiler', 'Operating system kernel', 'It performs a specific user-oriented task.'],
    ['An operating system:', 'Manages hardware resources and provides services to programs', 'Is an application for writing documents', 'Translates C to assembly only', 'Is stored only in RAM', 'It handles processes, memory, files and devices.'],
    ['A device driver is:', 'System software that controls a specific hardware device', 'An application game', 'A compiler', 'A spreadsheet macro', 'It translates OS requests into device-specific commands.'],
    ['Utility software (antivirus, disk cleanup) is a category of:', 'System software', 'Application software only', 'Firmware only', 'Hardware', 'Utilities maintain and support the computer system itself.'],
    ['Syntax of a programming language refers to:', 'The grammatical rules for forming valid statements', 'The meaning of statements', 'The runtime speed', 'The memory layout', 'Semantics is meaning; syntax is structure.'],
    ['The correct translation sequence for a compiled language is:', 'Source code → object code → executable', 'Executable → source → object', 'Object → source → executable', 'Source → executable → object', 'Compilation produces object code; linking produces the executable.'],
  ],
  'discrete-math': [
    ['A proposition (statement) is a sentence that is:', 'Either true or false, but not both', 'Always true', 'A question', 'An exclamation', 'Declarative sentences with a definite truth value are propositions.'],
    ['"x + 2 = 5" (with x unspecified) is:', 'Not a proposition — its truth depends on x', 'A true proposition', 'A false proposition', 'A tautology', 'It is an open sentence/predicate until x is fixed.'],
    ['The negation of "All birds can fly" is:', 'Some bird cannot fly', 'No bird can fly', 'All birds cannot fly', 'Some birds can fly', '¬∀x P(x) ≡ ∃x ¬P(x): one counterexample suffices.'],
    ['p ∧ q is true only when:', 'Both p and q are true', 'At least one is true', 'Both are false', 'p is true', 'Conjunction requires both conjuncts true.'],
    ['p ∨ q is false only when:', 'Both p and q are false', 'Both are true', 'Exactly one is true', 'p is false', 'Inclusive OR is true if at least one disjunct is true.'],
    ['p → q is FALSE only when:', 'p is true and q is false', 'p is false and q is true', 'Both are false', 'Both are true', 'A true hypothesis with a false conclusion breaks the implication.'],
    ['p ↔ q is true when:', 'p and q have the same truth value', 'Both are true only', 'Both are false only', 'They differ', 'The biconditional asserts equivalence.'],
    ['A truth table for a proposition with n variables has:', '2ⁿ rows', 'n rows', 'n² rows', '2n rows', 'Each variable independently takes T or F.'],
    ['A tautology is a compound proposition that is:', 'True for every truth assignment', 'False for every assignment', 'True for some assignments only', 'Always a question', 'e.g. p ∨ ¬p.'],
    ['A contradiction is a compound proposition that is:', 'False for every truth assignment', 'True for every assignment', 'Sometimes true', 'Equivalent to p', 'e.g. p ∧ ¬p.'],
    ['A contingency is a proposition that is:', 'Neither a tautology nor a contradiction', 'Always true', 'Always false', 'A connective', 'Its truth value depends on the assignment.'],
    ['The converse of p → q is:', 'q → p', '¬p → ¬q', '¬q → ¬p', 'p → ¬q', 'Converse swaps hypothesis and conclusion.'],
    ['The inverse of p → q is:', '¬p → ¬q', 'q → p', '¬q → ¬p', '¬p → q', 'Inverse negates both parts without swapping.'],
    ['The contrapositive of p → q is:', '¬q → ¬p', 'q → p', '¬p → ¬q', 'p → ¬q', 'Contrapositive negates AND swaps; it is equivalent to the original.'],
    ['A conditional statement is logically equivalent to its:', 'Contrapositive', 'Converse', 'Inverse', 'Negation', 'p → q ≡ ¬q → ¬p; converse and inverse are equivalent to each other but not to the original.'],
    ['The converse and the inverse of p → q are:', 'Logically equivalent to each other', 'Equivalent to the original', 'Always false', 'Tautologies', 'The inverse is the contrapositive of the converse.'],
    ['p → q is logically equivalent to:', '¬p ∨ q', 'p ∨ ¬q', '¬p ∧ q', 'p ∧ ¬q', 'Both are false exactly when p is true and q is false.'],
    ['The negation of p → q is:', 'p ∧ ¬q', '¬p ∨ q', '¬p → ¬q', 'q → p', 'Negating ¬p ∨ q gives p ∧ ¬q by De Morgan.'],
    ['De Morgan: ¬(p ∧ q) ≡', '¬p ∨ ¬q', '¬p ∧ ¬q', 'p ∨ q', '¬p → q', 'Negation distributes over AND by flipping it to OR.'],
    ['De Morgan: ¬(p ∨ q) ≡', '¬p ∧ ¬q', '¬p ∨ ¬q', 'p ∧ q', 'p → q', 'Negation distributes over OR by flipping it to AND.'],
    ['Modus ponens is the rule:', 'From p → q and p, infer q', 'From p → q and q, infer p', 'From p → q and ¬p, infer ¬q', 'From p ∨ q and p, infer ¬q', 'Affirming the antecedent validly affirms the consequent.'],
    ['Modus tollens is the rule:', 'From p → q and ¬q, infer ¬p', 'From p → q and ¬p, infer ¬q', 'From p → q and q, infer p', 'From p ∧ q, infer ¬p', 'Denying the consequent validly denies the antecedent (contrapositive).'],
    ['The negation of ∀x P(x) is:', '∃x ¬P(x)', '∀x ¬P(x)', '∃x P(x)', '¬∃x P(x)', 'To refute "all", exhibit one counterexample.'],
    ['The negation of ∃x P(x) is:', '∀x ¬P(x)', '∃x ¬P(x)', '∀x P(x)', '¬∀x P(x)', 'To refute "some", show none satisfies P.'],
    ['"p only if q" translates to:', 'p → q', 'q → p', 'p ∧ q', 'p ↔ q', 'p can hold only when q holds.'],
    ['"p is sufficient for q" means:', 'p → q', 'q → p', 'p ∧ q', '¬p → ¬q', 'Sufficient condition is the hypothesis; the necessary condition is the conclusion.'],
    ['The number of distinct truth functions of two variables is:', '16', '4', '8', '2', 'There are 2² = 4 rows and each row can be T/F independently: 2⁴ = 16.'],
    ['Which single connective is functionally complete (can express all others)?', 'NAND', 'AND', 'OR', 'XOR', 'NAND (and NOR) alone can build NOT, AND and OR.'],
    ['p ∨ ¬p is an example of:', 'A tautology (law of excluded middle)', 'A contradiction', 'A contingency', 'A conjunction', 'One of p, ¬p is always true.'],
    ['The dual of a compound proposition is obtained by:', 'Swapping ∧ with ∨ and T with F', 'Negating every variable', 'Swapping p and q', 'Removing all negations', 'Duality interchanges the two lattice operations and constants.'],
    ['A number is divisible by 2 if:', 'Its last digit is even', 'Its digit sum is even', 'It ends in 5', 'Its last two digits are even', 'Only the units digit determines parity.'],
    ['A number is divisible by 3 if:', 'The sum of its digits is divisible by 3', 'Its last digit is 3', 'It is odd', 'The sum of its digits is even', '10 ≡ 1 (mod 3), so a number ≡ its digit sum (mod 3).'],
    ['A number is divisible by 4 if:', 'The number formed by its last two digits is divisible by 4', 'Its last digit is 4', 'Its digit sum is divisible by 4', 'It is even', '100 is divisible by 4, so only the last two digits matter.'],
    ['A number is divisible by 6 if:', 'It is divisible by both 2 and 3', 'It ends in 6', 'Its digit sum is 6', 'It is divisible by 2 only', '6 = 2 × 3 with 2 and 3 coprime.'],
    ['A number is divisible by 8 if:', 'The number formed by its last three digits is divisible by 8', 'Its last digit is 8', 'It is divisible by 4', 'Its digit sum is divisible by 8', '1000 is divisible by 8, so higher digits do not matter.'],
    ['A number is divisible by 9 if:', 'The sum of its digits is divisible by 9', 'It ends in 9', 'It is divisible by 3', 'Its last two digits are divisible by 9', '10 ≡ 1 (mod 9), so a number ≡ its digit sum (mod 9).'],
    ['A number is divisible by 11 if:', 'The alternating sum of its digits is divisible by 11', 'Its digit sum is divisible by 11', 'It ends in 1', 'It is odd', '10 ≡ −1 (mod 11), giving alternating signs on digits.'],
    ['For any two positive integers a and b:', 'HCF(a,b) × LCM(a,b) = a × b', 'HCF + LCM = a + b', 'HCF × LCM = a + b', 'LCM = a × b always', 'Prime powers split between min (HCF) and max (LCM), whose product restores a×b.'],
    ['The HCF of two co-prime numbers is:', '1', '0', 'Their product', 'Their sum', 'Co-prime numbers share no prime factor.'],
    ['Euclid\'s division lemma states that for positive integers a, b:', 'a = bq + r with 0 ≤ r < b', 'a = bq − r', 'a = b + q + r', 'r can exceed b', 'Unique quotient q and remainder r exist for every such pair.'],
    ['Euclid\'s GCD algorithm is based on:', 'gcd(a, b) = gcd(b, a mod b)', 'gcd(a, b) = a × b', 'gcd(a, b) = a − b always', 'gcd(a, b) = a + b', 'Repeated remainders shrink the pair quickly to the GCD.'],
    ['The number 1 is:', 'Neither prime nor composite', 'Prime', 'Composite', 'Even', 'Primes have exactly two distinct positive divisors; 1 has only one.'],
    ['The fundamental theorem of arithmetic states:', 'Every integer > 1 has a unique prime factorization (up to order)', 'Every number is prime', 'Every number is composite', 'Factorization is never unique', 'Primes are the multiplicative building blocks of integers.'],
    ['The LCM of two distinct primes p and q is:', 'pq', 'p + q', '1', 'p', 'They share no factor, so LCM = product.'],
    ['For any two positive integers, the HCF always:', 'Divides the LCM', 'Is greater than the LCM', 'Equals the LCM', 'Is greater than both numbers', 'Every common divisor divides every common multiple.'],
    ['The handshake lemma states that the sum of all vertex degrees equals:', '2 × (number of edges)', 'The number of edges', 'The number of vertices', '2 × (number of vertices)', 'Each edge contributes 1 to the degree of each of its two endpoints.'],
    ['In any graph, the number of vertices of odd degree is:', 'Even', 'Odd', 'Zero', 'Equal to the edge count', 'The degree sum is even, so odd degrees must pair up.'],
    ['The maximum number of edges in a simple graph with n vertices is:', 'n(n − 1)/2', 'n²', 'n(n + 1)/2', '2n', 'Each unordered pair of distinct vertices can carry at most one edge; no loops.'],
    ['The complete graph Kₙ has how many edges?', 'n(n − 1)/2', 'n', 'n − 1', 'n²', 'Every pair of the n vertices is joined exactly once.'],
    ['A tree with n vertices has:', 'n − 1 edges', 'n edges', 'n + 1 edges', '2n edges', 'Connected and acyclic forces exactly n − 1 edges.'],
    ['The minimum number of edges in a connected graph with n vertices is:', 'n − 1', 'n', 'n(n − 1)/2', '1', 'A spanning tree achieves n − 1; fewer edges leave it disconnected.'],
    ['Euler\'s formula for a connected planar graph is:', 'V − E + F = 2', 'V + E + F = 2', 'V − E − F = 2', 'V + E − F = 2', 'Faces include the unbounded outer face.'],
    ['Which graphs are the classic non-planar graphs (Kuratowski)?', 'K₅ and K₃,₃', 'K₄ and C₄', 'K₃ and K₂,₂', 'Any tree', 'A graph is planar iff it contains no subdivision of K₅ or K₃,₃.'],
    ['A loop at a vertex contributes how much to its degree?', '2', '1', '0', '4', 'Both ends of the loop touch the same vertex.'],
    ['An isolated vertex has degree:', '0', '1', '2', 'Undefined', 'No edges are incident on it.'],
    ['The complete bipartite graph K(m,n) has how many edges?', 'mn', 'm + n', 'm(m − 1)/2 + n(n − 1)/2', '2mn', 'Each of the m vertices joins each of the n vertices exactly once.'],
    ['The cycle graph Cₙ has:', 'n edges and n vertices', 'n − 1 edges', 'n + 1 edges', '2n edges', 'A single closed chain through all n vertices.'],
    ['|A ∪ B| equals:', '|A| + |B| − |A ∩ B|', '|A| + |B|', '|A| × |B|', '|A| − |B|', 'Elements in both sets get counted twice, so subtract the intersection once.'],
    ['The power set of a set with n elements has:', '2ⁿ elements', 'n² elements', '2n elements', 'n elements', 'Each element is independently in or out of a subset.'],
    ['The number of proper subsets of an n-element set is:', '2ⁿ − 1', '2ⁿ', '2ⁿ − 2', 'n − 1', 'All subsets except the set itself.'],
    ['If |A| = m and |B| = n, then |A × B| =', 'mn', 'm + n', '2^(mn)', 'm − n', 'Each ordered pair chooses one element from each set.'],
    ['The empty set is:', 'A subset of every set', 'An element of every set', 'Equal to {0}', 'Not a set', 'Vacuously, all its (zero) elements belong to any set.'],
    ['Two sets are disjoint when:', 'Their intersection is empty', 'Their union is empty', 'They are equal', 'One contains the other', 'They share no elements.'],
    ['The number of elements in P(P(∅)) is:', '2', '1', '0', '4', 'P(∅) = {∅} has 1 element, so its power set has 2¹ = 2 elements.'],
    ['De Morgan for sets: (A ∪ B)′ equals:', 'A′ ∩ B′', 'A′ ∪ B′', 'A ∩ B', 'A ∪ B′', 'Complement of a union is the intersection of complements.'],
  ],
}