import type { RNG, Generator } from '../types.ts'
import { ri, pick, chance, shuffle, mcq, near, frac, fmt, gcd, sup, sqrt, mulberry32 } from './utils.ts'

const fact = (n: number) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r }
const nCr = (n: number, r: number) => (r < 0 || r > n) ? 0 : Math.round(fact(n) / (fact(r) * fact(n - r)))
const nPr = (n: number, r: number) => Math.round(fact(n) / fact(n - r))

const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37], [6, 8, 10], [9, 12, 15], [10, 24, 26]]
const VEC_TRIPLES = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15], [1, 12, 12, 17], [8, 9, 12, 17], [12, 15, 16, 25], [2, 5, 14, 15], [2, 10, 25, 27], [4, 8, 19, 21], [6, 10, 15, 19]]
const ELLIPSE_BASE = [[5, 3, 4], [5, 4, 3], [13, 5, 12], [13, 12, 5], [25, 7, 24], [25, 24, 7], [10, 6, 8], [10, 8, 6], [17, 8, 15], [17, 15, 8], [29, 20, 21], [29, 21, 20]]
const ELLIPSE_AB = [...ELLIPSE_BASE,
  ...ELLIPSE_BASE.map(([a, b, c]) => [2 * a, 2 * b, 2 * c]),
  ...ELLIPSE_BASE.map(([a, b, c]) => [3 * a, 3 * b, 3 * c]),
  [15, 9, 12], [15, 12, 9], [25, 15, 20], [25, 20, 15], [37, 12, 35], [37, 35, 12], [41, 9, 40], [41, 40, 9],
  [61, 11, 60], [61, 60, 11], [65, 16, 63], [65, 63, 16], [50, 14, 48], [50, 48, 14], [58, 40, 42], [58, 42, 40]]
const COS60 = [[3, 8, 7], [5, 8, 7], [7, 15, 13], [16, 21, 19], [5, 21, 19], [7, 40, 37]]

const wordArrangements = (word: string) => {
  const counts: Record<string, number> = {}
  for (const ch of word) counts[ch] = (counts[ch] || 0) + 1
  let denom = 1
  for (const k of Object.values(counts)) denom *= fact(k)
  return { total: fact(word.length) / denom, counts }
}

// Display helpers for new parametric families.
const disp = (n: number) => (n < 0 ? `−${-n}` : `${n}`)
// (x − r) rendered with a clean sign for display strings.
const xfac = (r: number) => (r > 0 ? `(x − ${r})` : r < 0 ? `(x + ${-r})` : 'x')
// n/√3 in clean rationalized form: n√3/3 (integer multiple when 3 | n).
const r3 = (n: number) => (n % 3 === 0 ? `${n / 3}√3` : `${n}√3/3`)
// (a/p)·x^p rendered cleanly, p >= 1 (used by integration / DE families).
const ipow = (a: number, p: number) => {
  const g = gcd(a, p), n = a / g, d = p / g
  const xs = p === 1 ? 'x' : `x^${p}`
  const num = n === 1 ? xs : `${n}${xs}`
  return d === 1 ? num : `${num}/${d}`
}
const VOWEL_WORDS: [string, number][] = [['DAUGHTER', 3], ['COMPUTER', 3], ['EQUATION', 5], ['TRIANGLE', 3], ['FLOWER', 2], ['ORANGE', 3], ['MASTER', 2], ['PLANET', 2], ['JUPITER', 3], ['VICTORY', 2], ['PYRAMID', 2], ['MONDAY', 2], ['FRIDAY', 2], ['SUNDAY', 2], ['FAMILY', 2]]

// ---------------- SETS ----------------
const sets = (rng: RNG) => {
  const v = ri(rng, 1, 7)
  if (v === 1) {
    const inter = ri(rng, 5, 20), aOnly = ri(rng, 8, 30), bOnly = ri(rng, 8, 30)
    const nA = aOnly + inter, nB = bOnly + inter, union = aOnly + bOnly + inter
    return mcq(rng, `In a survey, n(A) = ${nA}, n(B) = ${nB} and n(A ∩ B) = ${inter}. Find n(A ∪ B).`,
      union, [nA + nB, union - inter, inter],
      `n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = ${nA} + ${nB} − ${inter} = ${union}.`, 'Easy')
  }
  if (v === 2) {
    const nA = ri(rng, 20, 40), nB = ri(rng, 20, 40), inter = ri(rng, 5, 15)
    const union = nA + nB - inter
    const U = union + ri(rng, 5, 45), neither = U - union
    return mcq(rng, `In a group of ${U} students, ${nA} study Maths, ${nB} study Physics and ${inter} study both. How many study neither subject?`,
      neither, [union, U - nA - nB, neither + inter],
      `Union = ${nA} + ${nB} − ${inter} = ${union}. Neither = ${U} − ${union} = ${neither}.`, 'Medium')
  }
  if (v === 3) {
    const n = ri(rng, 3, 9)
    return mcq(rng, `A set A has ${n} elements. How many elements are in the power set P(A)?`,
      2 ** n, [n * n, 2 * n, 2 ** n - 1],
      `|P(A)| = 2ⁿ = 2^${n} = ${2 ** n}. (Proper subsets would be 2ⁿ − 1 = ${2 ** n - 1}.)`, 'Easy')
  }
  if (v === 4) {
    const n = ri(rng, 3, 8)
    return mcq(rng, `How many proper subsets does a set with ${n} elements have?`,
      2 ** n - 1, [2 ** n, 2 ** n - 2, n * 2],
      `Total subsets = 2^${n} = ${2 ** n}; excluding the set itself gives ${2 ** n - 1} proper subsets.`, 'Easy')
  }
  if (v === 5) {
    const nA = ri(rng, 15, 45), inter = ri(rng, 4, 12)
    return mcq(rng, `If n(A) = ${nA} and n(A ∩ B) = ${inter}, then the number of elements in A only (A − B) is:`,
      nA - inter, [nA + inter, inter, nA - 2 * inter],
      `n(A − B) = n(A) − n(A ∩ B) = ${nA} − ${inter} = ${nA - inter}.`, 'Easy')
  }
  if (v === 6) {
    const n = ri(rng, 2, 6)
    return mcq(rng, `The number of subsets of a set with ${n} elements that contain at least one element is:`,
      2 ** n - 1, [2 ** n, 2 ** n - 2, 2 * n],
      `Total subsets = 2^${n} = ${2 ** n}. Excluding the empty subset leaves ${2 ** n} − 1 = ${2 ** n - 1}.`, 'Easy')
  }
  // Three-set inclusion-exclusion: ask for the union.
  const a = ri(rng, 20, 40), b = ri(rng, 20, 40), c = ri(rng, 20, 40)
  const ab = ri(rng, 5, 15), bc = ri(rng, 5, 15), ca = ri(rng, 5, 15), abc = ri(rng, 1, 4)
  const union = a + b + c - ab - bc - ca + abc
  return mcq(rng, `In a class, ${a} students like A, ${b} like B and ${c} like C. ${ab} like A and B, ${bc} like B and C, ${ca} like C and A, and ${abc} like all three. How many students like at least one of A, B or C?`,
    union, [a + b + c - ab - bc - ca, union - abc, a + b + c],
    `n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(C ∩ A) + n(A ∩ B ∩ C) = ${a} + ${b} + ${c} − ${ab} − ${bc} − ${ca} + ${abc} = ${union}.`, 'Hard')
}

// ---------------- RELATIONS & FUNCTIONS ----------------
const relationsFunctions = (rng: RNG) => {
  const v = ri(rng, 1, 5)
  if (v === 1) {
    const m = ri(rng, 2, 4), n = ri(rng, 2, 4)
    return mcq(rng, `Set A has ${m} elements and set B has ${n} elements. How many relations can be defined from A to B?`,
      2 ** (m * n), [2 ** (m + n) + 1, m * n, (m * n) ** 2],
      `A × B has ${m * n} ordered pairs; a relation is any subset, so 2^${m * n} = ${2 ** (m * n)}.`)
  }
  if (v === 2) {
    const m = ri(rng, 2, 4), n = ri(rng, 2, 5)
    return mcq(rng, `If n(A) = ${m} and n(B) = ${n}, the number of functions from A to B is:`,
      n ** m, [m ** n, m * n, 2 ** (m * n)],
      `Each of the ${m} elements of A has ${n} choices → ${n}^${m} = ${n ** m}.`)
  }
  if (v === 3) {
    const a = ri(rng, 2, 5), b = ri(rng, 1, 9), c = ri(rng, 2, 4), d = ri(rng, 1, 9), x = ri(rng, 1, 5)
    const inner = c * x + d, ans = a * inner + b
    return mcq(rng, `If f(x) = ${a}x + ${b} and g(x) = ${c}x + ${d}, find (f ∘ g)(${x}).`,
      ans, [c * (a * x + b) + d, a * x + b + c * x + d, a * c * x + b],
      `g(${x}) = ${c}·${x} + ${d} = ${inner}; f(${inner}) = ${a}·${inner} + ${b} = ${ans}.`)
  }
  if (v === 4) {
    const a = ri(rng, 2, 9), b = ri(rng, a + 2, a + 12)
    return mcq(rng, `The domain of the real function f(x) = √(x − ${a}) / (x − ${b}) is:`,
      `[${a}, ${b}) ∪ (${b}, ∞)`, [`(${a}, ${b})`, `[${a}, ∞)`, `(−∞, ${a}] ∪ [${b}, ∞)`],
      `Need x − ${a} ≥ 0 → x ≥ ${a}, and x ≠ ${b} (denominator). Domain = [${a}, ${b}) ∪ (${b}, ∞).`)
  }
  const n = ri(rng, 3, 6)
  return mcq(rng, `The number of one-one (injective) functions from a set of ${n} elements to itself is:`,
    fact(n), [n ** n, 2 ** n, n * n],
    `A bijection of an ${n}-element set to itself is a permutation → ${n}! = ${fact(n)}.`)
}

// ---------------- COMPLEX NUMBERS ----------------
const complexNumbers = (rng: RNG) => {
  const v = ri(rng, 1, 6)
  if (v === 1) {
    const [p, q, h] = pick(rng, TRIPLES)
    return mcq(rng, `The modulus of z = ${p} + ${q}i is:`,
      h, [p + q, h * h, fmt(Math.abs(p - q))],
      `|z| = √(${p}² + ${q}²) = √${p * p + q * q} = ${h}.`)
  }
  if (v === 2) {
    const n = ri(rng, 10, 99), r = n % 4
    const vals = ['1', 'i', '−1', '−i']
    return mcq(rng, `The value of i^${n} is:`,
      vals[r], vals.filter((_, i) => i !== r),
      `Powers of i cycle with period 4. ${n} mod 4 = ${r} → i^${n} = ${vals[r]}.`)
  }
  if (v === 3) {
    const a = ri(rng, 2, 9), b = ri(rng, 2, 9)
    const re = a * a - b * b, im = 2 * a * b
    return mcq(rng, `If z = ${a} + ${b}i, then the real part of z² is:`,
      re, [a * a + b * b, im, re + im],
      `z² = (${a}² − ${b}²) + 2·${a}·${b}i = ${re} + ${im}i. Re(z²) = ${re}.`)
  }
  if (v === 4) {
    const a = ri(rng, 2, 9), b = ri(rng, 2, 9)
    return mcq(rng, `If z = ${a} + ${b}i, then z·z̄ (z times its conjugate) equals:`,
      a * a + b * b, [a * a - b * b, 2 * a * b, (a + b) ** 2],
      `z·z̄ = |z|² = ${a}² + ${b}² = ${a * a + b * b}.`)
  }
  if (v === 5) {
    const k = ri(rng, 1, 6), n = 2 * k
    const mag = 2 ** k
    const isImag = k % 2 === 1
    const ans = isImag ? `${k % 4 === 1 ? '' : '−'}${mag}i` : `${k % 4 === 0 ? '' : '−'}${mag}`
    const wrongs = isImag
      ? [`${mag}`, `${k % 4 === 1 ? '−' : ''}${mag}i`, `${mag * 2}i`]
      : [`${mag}i`, `${k % 4 === 0 ? '−' : ''}${mag}`, `${mag * 2}`]
    return mcq(rng, `The value of (1 + i)^${n} is:`,
      ans, wrongs,
      `(1 + i)² = 2i, so (1 + i)^${n} = (2i)^${k} = ${mag}·i^${k} = ${ans}.`)
  }
  const a = ri(rng, 1, 6), b = ri(rng, 1, 6), c = ri(rng, 1, 6), d = ri(rng, 1, 6)
  const im = a * d + b * c
  return mcq(rng, `The imaginary part of (${a} + ${b}i)(${c} + ${d}i) is:`,
    im, [a * c - b * d, a * c + b * d, a * d - b * c],
    `Product = (${a * c} − ${b * d}) + (${a * d} + ${b * c})i = ${a * c - b * d} + ${im}i. Im = ${im}.`)
}

// ---------------- QUADRATIC EQUATIONS ----------------
const quadraticEquations = (rng: RNG) => {
  const v = ri(rng, 1, 6)
  const r1 = ri(rng, -9, 9) || 2, r2 = ri(rng, -9, 9) || 3
  const S = r1 + r2, P = r1 * r2
  const bTerm = S === 0 ? '' : S > 0 ? ` − ${S}x` : ` + ${-S}x`
  const cTerm = P === 0 ? '' : P > 0 ? ` + ${P}` : ` − ${-P}`
  const eq = `x²${bTerm}${cTerm} = 0`
  if (v === 1) {
    return mcq(rng, `If α and β are the roots of ${eq}, then α + β equals:`,
      S, [-S, P, -P],
      `Sum of roots = −b/a = ${S}. (Product = c/a = ${P}.)`)
  }
  if (v === 2) {
    return mcq(rng, `If α and β are the roots of ${eq}, then αβ equals:`,
      P, [S, -P, -S],
      `Product of roots = c/a = ${P}.`)
  }
  if (v === 3) {
    const val = S * S - 2 * P
    return mcq(rng, `If α, β are roots of ${eq}, then α² + β² equals:`,
      val, [S * S, S * S + 2 * P, P * P - 2 * S],
      `α² + β² = (α + β)² − 2αβ = ${S}² − 2(${P}) = ${val}.`)
  }
  if (v === 4) {
    return mcq(rng, `The quadratic equation whose roots are ${r1} and ${r2} is:`,
      eq, [`x²${S === 0 ? '' : S > 0 ? ` + ${S}x` : ` − ${-S}x`}${cTerm} = 0`,
        `x²${bTerm}${P === 0 ? '' : P > 0 ? ` − ${P}` : ` + ${-P}`} = 0`,
        `x²${S === 0 ? '' : S > 0 ? ` + ${S}x` : ` − ${-S}x`}${P === 0 ? '' : P > 0 ? ` − ${P}` : ` + ${-P}`} = 0`],
      `x² − (sum)x + (product) = 0 → x² − (${S})x + (${P}) = 0 → ${eq}.`)
  }
  if (v === 5) {
    const a = ri(rng, 1, 4), b = ri(rng, 2, 9) * 2
    const k = (b * b) / (4 * a)
    if (!Number.isInteger(k)) return quadraticEquations(rng)
    return mcq(rng, `If the equation ${a}x² − ${b}x + k = 0 has equal roots, then k equals:`,
      k, [k * 2, fmt(k / 2), b * b],
      `Equal roots → discriminant 0: b² = 4ak → k = ${b}²/(4·${a}) = ${k}.`)
  }
  const a = ri(rng, 1, 5), b = ri(rng, 1, 9), c = ri(rng, 1, 9)
  const D = b * b - 4 * a * c
  const nature = D > 0 ? 'Real and distinct roots' : D === 0 ? 'Real and equal roots' : 'No real roots (complex conjugate roots)'
  const others = ['Real and distinct roots', 'Real and equal roots', 'No real roots (complex conjugate roots)'].filter(x => x !== nature)
  return mcq(rng, `The nature of the roots of ${a}x² + ${b}x + ${c} = 0 is:`,
    nature, [...others, 'Exactly one real root'],
    `D = b² − 4ac = ${b * b} − ${4 * a * c} = ${D} ${D > 0 ? '> 0' : D === 0 ? '= 0' : '< 0'} → ${nature.toLowerCase()}.`)
}

// ---------------- SEQUENCES & SERIES ----------------
const sequencesSeries = (rng: RNG) => {
  const v = ri(rng, 1, 7)
  if (v === 1) {
    const a = ri(rng, 1, 15), d = ri(rng, 2, 12), n = ri(rng, 8, 30)
    const t = a + (n - 1) * d
    return mcq(rng, `The ${n}th term of the AP ${a}, ${a + d}, ${a + 2 * d}, … is:`,
      t, [a + n * d, a * d + n, t - d],
      `aₙ = a + (n − 1)d = ${a} + ${n - 1}·${d} = ${t}.`)
  }
  if (v === 2) {
    const a = ri(rng, 1, 10), d = ri(rng, 2, 9), n = ri(rng, 10, 40)
    const s = n * (2 * a + (n - 1) * d) / 2
    return mcq(rng, `The sum of the first ${n} terms of the AP with first term ${a} and common difference ${d} is:`,
      fmt(s), [fmt(s + n), fmt(n * (a + (n - 1) * d)), fmt(s - a)],
      `Sₙ = n/2·[2a + (n−1)d] = ${n}/2·[${2 * a} + ${n - 1}·${d}] = ${fmt(s)}.`)
  }
  if (v === 3) {
    const a = ri(rng, 1, 6), r = ri(rng, 2, 4), n = ri(rng, 4, 7)
    const t = a * r ** (n - 1)
    return mcq(rng, `The ${n}th term of the GP ${a}, ${a * r}, ${a * r * r}, … is:`,
      t, [a * r ** n, a * n * r, t + a],
      `aₙ = a·rⁿ⁻¹ = ${a}·${r}^${n - 1} = ${t}.`)
  }
  if (v === 4) {
    const k = ri(rng, 2, 6), a = ri(rng, 1, 12)
    const s = frac(a * k, k - 1)
    return mcq(rng, `The sum to infinity of the GP ${a}, ${frac(a, k)}, ${frac(a, k * k)}, … is:`,
      s, [frac(a, k - 1), frac(a * k, k + 1), frac(a * (k + 1), k)],
      `r = 1/${k}; S∞ = a/(1 − r) = ${a}/(1 − 1/${k}) = ${s}.`)
  }
  if (v === 5) {
    const n = ri(rng, 10, 60)
    const s = n * (n + 1) / 2
    return mcq(rng, `The sum of the first ${n} natural numbers is:`,
      s, [n * n, s + n, n * (n - 1) / 2],
      `S = n(n + 1)/2 = ${n}·${n + 1}/2 = ${s}.`)
  }
  if (v === 6) {
    const n = ri(rng, 5, 20)
    const s = n * (n + 1) * (2 * n + 1) / 6
    return mcq(rng, `The value of 1² + 2² + 3² + … + ${n}² is:`,
      s, [(n * (n + 1) / 2) ** 2, n * (n + 1) * (n + 2) / 6, s + n],
      `Σk² = n(n+1)(2n+1)/6 = ${n}·${n + 1}·${2 * n + 1}/6 = ${s}.`)
  }
  const p = ri(rng, 2, 9), q = ri(rng, p + 2, 20)
  const hm = frac(2 * p * q, p + q)
  return mcq(rng, `The harmonic mean of ${p} and ${q} is:`,
    hm, [frac(p + q, 2), fmt(Math.sqrt(p * q)).slice(0, 6), frac(p * q, p + q)],
    `HM = 2ab/(a + b) = 2·${p}·${q}/(${p} + ${q}) = ${hm}.`)
}

// ---------------- PERMUTATIONS & COMBINATIONS ----------------
const WORDS = ['LEVEL', 'BANANA', 'SUCCESS', 'ARRANGE', 'LETTER', 'MINIMUM', 'COMMITTEE', 'ALGEBRA', 'EXAMINATION', 'MATHEMATICS', 'PROBABILITY', 'ENGINEERING', 'STATISTICS', 'ALLAHABAD', 'MISSISSIPPI']
const permutationsCombinations = (rng: RNG) => {
  const v = ri(rng, 1, 18)
  if (v === 1) {
    const n = ri(rng, 5, 9), r = ri(rng, 2, 4)
    const val = nPr(n, r)
    return mcq(rng, `The value of ⁽${n}⁾P₍${r}₎ (number of permutations of ${n} things taken ${r} at a time) is:`,
      val, [nCr(n, r), n * r, val / r],
      `nPr = n!/(n − r)! = ${n}!/${n - r}! = ${val}.`)
  }
  if (v === 2) {
    const n = ri(rng, 5, 10), r = ri(rng, 2, 4)
    const val = nCr(n, r)
    return mcq(rng, `The value of C(${n}, ${r}) is:`,
      val, [nPr(n, r), val * r, nCr(n, r - 1)],
      `nCr = n!/(r!(n − r)!) = ${val}.`)
  }
  if (v === 3) {
    const word = pick(rng, WORDS)
    const { total, counts } = wordArrangements(word)
    const rep = Object.entries(counts).filter(([, c]) => c > 1).map(([ch, c]) => `${ch}×${c}`).join(', ')
    return mcq(rng, `How many distinct arrangements can be made from the letters of the word "${word}"?`,
      total, [fact(word.length), total * 2, Math.round(total / 2)],
      `${word.length} letters with repeats (${rep}): ${word.length}!/(${Object.values(counts).filter(c => c > 1).map(c => c + '!').join('·')}) = ${total}.`)
  }
  if (v === 4) {
    const m = ri(rng, 5, 9), w = ri(rng, 4, 7), k = ri(rng, 2, 4)
    const val = nCr(m, k)
    return mcq(rng, `A committee of ${k} men is to be chosen from ${m} men and ${w} women. In how many ways can this be done?`,
      val, [nCr(m + w, k), nCr(m, k) * nCr(w, k), m * k],
      `Only men are chosen: C(${m}, ${k}) = ${val}.`)
  }
  if (v === 5) {
    const n = ri(rng, 5, 9)
    return mcq(rng, `In how many ways can ${n} people be seated around a circular table (rotations considered identical)?`,
      fact(n - 1), [fact(n), fact(n) / 2, n * n],
      `Circular permutations = (n − 1)! = ${n - 1}! = ${fact(n - 1)}.`)
  }
  if (v === 6) {
    const n = ri(rng, 6, 10), r = ri(rng, 2, n - 2)
    return mcq(rng, `If C(${n}, ${r}) = C(${n}, ${n - r}), and C(${n}, 2) = ${nCr(n, 2)}, then n equals:`,
      n, [n + 1, n - 1, n + 2],
      `C(n, 2) = n(n − 1)/2 = ${nCr(n, 2)} → n(n − 1) = ${n * (n - 1)} → n = ${n}.`)
  }
  if (v === 7) {
    const n = ri(rng, 5, 10)
    const val = fact(n - 1) / 2
    return mcq(rng, `In how many ways can ${n} different flowers be strung into a garland (rotations and flips considered identical)?`,
      val, [fact(n - 1), fact(n), fact(n) / 2],
      `A garland can be flipped over, so arrangements = (n − 1)!/2 = ${n - 1}!/2 = ${val}.`)
  }
  if (v === 8) {
    const m = ri(rng, 4, 7), w = ri(rng, 3, 6), k = ri(rng, 2, 4)
    const total = nCr(m + w, k), val = total - nCr(m, k)
    return mcq(rng, `A committee of ${k} people is formed from ${m} men and ${w} women. In how many ways can it include at least one woman?`,
      val, [total, nCr(m, k), nCr(m, k) + nCr(w, k)],
      `Total = C(${m + w}, ${k}) = ${total}; all-men committees = C(${m}, ${k}) = ${nCr(m, k)}; at least one woman = ${total} − ${nCr(m, k)} = ${val}.`)
  }
  if (v === 9) {
    const n = ri(rng, 6, 14), k = ri(rng, 2, 5)
    return mcq(rng, `From ${n} people, a committee of ${k} is chosen so that a particular person is always included. The number of ways is:`,
      nCr(n - 1, k - 1), [nCr(n, k), nCr(n - 1, k), nCr(n, k - 1)],
      `Fix that person; choose the remaining ${k - 1} from ${n - 1}: C(${n - 1}, ${k - 1}) = ${nCr(n - 1, k - 1)}.`)
  }
  if (v === 10) {
    const n = ri(rng, 6, 14), k = ri(rng, 2, 5)
    return mcq(rng, `From ${n} people, a committee of ${k} is chosen so that a particular person is never included. The number of ways is:`,
      nCr(n - 1, k), [nCr(n, k), nCr(n - 1, k - 1), nCr(n, k) - 1],
      `Exclude that person; choose all ${k} from the remaining ${n - 1}: C(${n - 1}, ${k}) = ${nCr(n - 1, k)}.`)
  }
  if (v === 11) {
    const d = ri(rng, 4, 6), r = ri(rng, 2, 3)
    const digits = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, d).sort((a, b) => a - b)
    const val = nPr(d, r)
    return mcq(rng, `How many ${r}-digit numbers can be formed from the digits ${digits.join(', ')} without repeating any digit?`,
      val, [d ** r, nCr(d, r), val * r],
      `Order matters, no repetition: P(${d}, ${r}) = ${d}·${d - 1}${r === 3 ? '·' + (d - 2) : ''} = ${val}.`)
  }
  if (v === 12) {
    const d = ri(rng, 4, 6), r = ri(rng, 2, 3)
    const digits = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, d).sort((a, b) => a - b)
    return mcq(rng, `How many ${r}-digit numbers can be formed from the digits ${digits.join(', ')} if repetition of digits is allowed?`,
      d ** r, [nPr(d, r), d * r, d ** (r - 1)],
      `Each of the ${r} places has ${d} choices → ${d}^${r} = ${d ** r}.`)
  }
  if (v === 13) {
    const d = ri(rng, 4, 6)
    const digits = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, d).sort((a, b) => a - b)
    const evens = digits.filter(x => x % 2 === 0).length
    if (evens === 0 || evens === d) return permutationsCombinations(rng)
    const val = evens * nPr(d - 1, 2)
    return mcq(rng, `How many 3-digit even numbers can be formed from the digits ${digits.join(', ')} without repeating any digit?`,
      val, [nPr(d, 3), (d - evens) * nPr(d - 1, 2), evens * nPr(d, 2)],
      `Last digit must be even (${evens} choices); the first two places: P(${d - 1}, 2) = ${nPr(d - 1, 2)} → ${evens}·${nPr(d - 1, 2)} = ${val}.`)
  }
  if (v === 14) {
    const m = ri(rng, 2, 7), n = ri(rng, 2, 7)
    return mcq(rng, `A robot moves from (0, 0) to (${m}, ${n}) taking unit steps only right or up. The number of shortest paths is:`,
      nCr(m + n, m), [m * n, nCr(m + n + 1, m), 2 * nCr(m + n, m)],
      `Each path is a sequence of ${m} R-steps and ${n} U-steps: C(${m + n}, ${m}) = ${nCr(m + n, m)}.`)
  }
  if (v === 15) {
    const n = ri(rng, 6, 40)
    return mcq(rng, `At a party, each of ${n} people shakes hands once with every other person. The total number of handshakes is:`,
      nCr(n, 2), [n * (n + 1) / 2, n * n, 2 * n],
      `Each handshake is a pair: C(${n}, 2) = ${n}·${n - 1}/2 = ${nCr(n, 2)}.`)
  }
  if (v === 16) {
    const n = ri(rng, 5, 24)
    return mcq(rng, `The number of diagonals of a convex polygon with ${n} sides is:`,
      n * (n - 3) / 2, [n * (n - 1) / 2, n * (n - 2) / 2, n * (n - 3)],
      `C(${n}, 2) − ${n} = ${nCr(n, 2)} − ${n} = ${n * (n - 3) / 2} (subtract the sides).`)
  }
  if (v === 17) {
    const [word, vc] = pick(rng, VOWEL_WORDS)
    const units = word.length - vc + 1
    const val = fact(units) * fact(vc)
    return mcq(rng, `In how many arrangements of the letters of "${word}" do all the vowels come together?`,
      val, [fact(word.length), 2 * val, fact(word.length - vc) * fact(vc)],
      `Treat the ${vc} vowels as one block: ${units} units arrange in ${units}! ways × ${vc}! inside the block = ${fact(units)}·${fact(vc)} = ${val}.`)
  }
  const [word, vc] = pick(rng, VOWEL_WORDS)
  const units = word.length - vc + 1
  const together = fact(units) * fact(vc)
  const val = fact(word.length) - together
  return mcq(rng, `In how many arrangements of the letters of "${word}" do the vowels NOT all come together?`,
    val, [together, fact(word.length) / 2, fact(word.length) - fact(vc)],
    `Total ${word.length}! = ${fact(word.length)}; vowels together = ${units}!·${vc}! = ${together}; apart = ${fact(word.length)} − ${together} = ${val}.`)
}

// ---------------- BINOMIAL THEOREM ----------------
const binomialTheorem = (rng: RNG) => {
  const v = ri(rng, 1, 12)
  if (v === 1) {
    const n = ri(rng, 5, 12), r = ri(rng, 2, n - 2)
    const val = nCr(n, r)
    return mcq(rng, `The coefficient of x^${r} in the expansion of (1 + x)^${n} is:`,
      val, [nCr(n, r - 1), nCr(n + 1, r), n * r],
      `General term T(r+1) = C(${n}, ${r})·x^${r}; coefficient = C(${n}, ${r}) = ${val}.`)
  }
  if (v === 2) {
    const n = pick(rng, [4, 6, 8]), a = ri(rng, 1, 3)
    const r = n / 2
    const val = nCr(n, r) * a ** r
    return mcq(rng, `The term independent of x in the expansion of (x + ${a}/x)^${n} is:`,
      val, [nCr(n, r), val * a, nCr(n, r) * a],
      `T(r+1) = C(${n}, r)·x^(${n}−2r)·${a}^r. Independent of x → r = ${r}: C(${n}, ${r})·${a}^${r} = ${val}.`)
  }
  if (v === 3) {
    const n = ri(rng, 5, 12)
    return mcq(rng, `The sum of all binomial coefficients in the expansion of (1 + x)^${n} is:`,
      2 ** n, [n * n, 2 * n, 2 ** n - 1],
      `Put x = 1: ΣC(${n}, r) = 2^${n} = ${2 ** n}.`)
  }
  if (v === 4) {
    const n = pick(rng, [4, 6, 8, 10]), r = n / 2
    const mid = `T${r + 1} (one middle term)`
    const wrongs = [`T${r} and T${r + 1} (two middle terms)`, `T1 and T${n + 1}`, `T${r} (one middle term)`]
    return mcq(rng, `Which is/are the middle term(s) in the expansion of (a + b)^${n}?`,
      mid, wrongs,
      `(a + b)^${n} has ${n + 1} terms (odd count) → a single middle term at position n/2 + 1 = ${r + 1}.`)
  }
  if (v === 5) {
    const n = ri(rng, 4, 14), k = ri(rng, 2, 5), r = ri(rng, 1, n)
    const val = nCr(n, r) * k ** r
    return mcq(rng, `The coefficient of x^${r} in the expansion of (1 + ${k}x)^${n} is:`,
      val, [nCr(n, r), nCr(n, r) * (k + 1), val * k],
      `T(r+1) = C(${n}, ${r})·(${k}x)^${r} → coefficient = ${nCr(n, r)}·${k}^${r} = ${val}.`)
  }
  if (v === 6) {
    const n = ri(rng, 5, 20), r = ri(rng, 1, Math.floor((n - 1) / 2))
    return mcq(rng, `In the expansion of (x + a)^${n}, the term containing x^${n - r} is:`,
      `C(${n}, ${r})·x^${n - r}·a^${r}`,
      [`C(${n}, ${r})·x^${r}·a^${n - r}`, `C(${n}, ${r + 1})·x^${n - r}·a^${r}`, `C(${n}, ${r})·x^${n - r}·a^${r + 1}`],
      `T(r+1) = C(n, r)·x^(n−r)·a^r; x^${n - r} needs r = ${r} → C(${n}, ${r})·x^${n - r}·a^${r}.`)
  }
  if (v === 7) {
    const n = pick(rng, [4, 6, 8, 10, 12, 14]), k = ri(rng, 1, 3), r = n / 2
    const val = nCr(n, r) * k ** r
    return mcq(rng, `The term independent of x in the expansion of (x + ${k}/x)^${n} is:`,
      val, [nCr(n, r) * (k + 1) ** r, 2 * val, nCr(n, r) * (k === 1 ? 3 : k)],
      `T(r+1) = C(${n}, r)·x^(${n}−2r)·${k}^r; independent of x → r = ${r}: C(${n}, ${r})·${k}^${r} = ${val}.`)
  }
  if (v === 8) {
    const n = pick(rng, [5, 7, 9, 11, 13, 15]), m1 = (n + 1) / 2, m2 = (n + 3) / 2
    return mcq(rng, `Which is/are the middle term(s) in the expansion of (a + b)^${n}?`,
      `T${m1} and T${m2} (two middle terms)`,
      [`T${m1} (one middle term)`, `T${m2} (one middle term)`, `T1 and T${n + 1}`],
      `(a + b)^${n} has ${n + 1} terms (even count) → two middle terms at positions ${m1} and ${m2}.`)
  }
  if (v === 9) {
    const n = ri(rng, 4, 14), mid = Math.floor(n / 2)
    const val = nCr(n, mid)
    return mcq(rng, `The greatest binomial coefficient in the expansion of (1 + x)^${n} is:`,
      val, [2 ** n, n, nCr(n, mid - 1)],
      `Binomial coefficients peak at the middle: C(${n}, ${mid}) = ${val}${n % 2 ? ` (= C(${n}, ${mid + 1}))` : ''}.`)
  }
  if (v === 10) {
    const a = ri(rng, 1, 4), b = ri(rng, 1, 4), n = ri(rng, 3, 10)
    const val = (a + b) ** n
    return mcq(rng, `The sum of the coefficients in the expansion of (${a} + ${b}x)^${n} is:`,
      val, [2 * val, val - 1, a ** n + b ** n],
      `Put x = 1: sum = (${a} + ${b})^${n} = ${a + b}^${n} = ${val}.`)
  }
  if (v === 11) {
    const n = ri(rng, 5, 30)
    return mcq(rng, `The number of terms in the expansion of (x + a)^${n} is:`,
      n + 1, [n, n - 1, 2 * n],
      `(x + a)^${n} has terms T1 … T(n+1) → ${n + 1} terms.`)
  }
  const n = ri(rng, 4, 16), r = ri(rng, 1, Math.floor(n / 2))
  const val = nCr(n, r), sign = r % 2 ? -1 : 1
  return mcq(rng, `The coefficient of x^${r} in the expansion of (1 − x)^${n} is:`,
    disp(sign * val), [disp(-sign * val), disp(sign * nCr(n, r - 1)), disp(sign * 2 * val)],
    `T(r+1) = C(${n}, ${r})·(−x)^${r} = (−1)^${r}·C(${n}, ${r})·x^${r} → coefficient = ${disp(sign * val)}.`)
}

// ---------------- MATRICES & DETERMINANTS ----------------
const matricesDeterminants = (rng: RNG) => {
  const v = ri(rng, 1, 6)
  if (v === 1) {
    const a = ri(rng, -6, 8), b = ri(rng, -6, 8), c = ri(rng, -6, 8), d = ri(rng, -6, 8)
    const det = a * d - b * c
    return mcq(rng, `The determinant of the matrix [ ${a}  ${b} ; ${c}  ${d} ] is:`,
      det, [a * d + b * c, a * b - c * d, -det],
      `det = ad − bc = (${a})(${d}) − (${b})(${c}) = ${a * d} − (${b * c}) = ${det}.`)
  }
  if (v === 2) {
    const m = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => ri(rng, -3, 4)))
    const det = m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
    const rows = m.map(r => r.join('  ')).join(' ; ')
    return mcq(rng, `Evaluate the determinant | ${rows} | (rows separated by ;).`,
      det, [det + ri(rng, 1, 5), -det, det - ri(rng, 1, 5)],
      `Expanding along the first row: ${m[0][0]}(${m[1][1] * m[2][2] - m[1][2] * m[2][1]}) − ${m[0][1]}(${m[1][0] * m[2][2] - m[1][2] * m[2][0]}) + ${m[0][2]}(${m[1][0] * m[2][1] - m[1][1] * m[2][0]}) = ${det}.`)
  }
  if (v === 3) {
    const a = ri(rng, 1, 6), b = ri(rng, 1, 6), c = ri(rng, 1, 6)
    const k = b * c / a
    if (!Number.isInteger(k)) return matricesDeterminants(rng)
    return mcq(rng, `If the matrix [ ${a}  ${b} ; ${c}  k ] is singular, then k equals:`,
      k, [fmt(a / (b * c)), a + b + c, -k],
      `Singular → det = 0: ${a}k − ${b * c} = 0 → k = ${k}.`)
  }
  if (v === 4) {
    const a = ri(rng, -5, 6), b = ri(rng, -5, 6), c = ri(rng, -5, 6)
    return mcq(rng, `The trace of the 3×3 diagonal matrix diag(${a}, ${b}, ${c}) is:`,
      a + b + c, [a * b * c, a - b + c, Math.abs(a) + Math.abs(b) + Math.abs(c)],
      `Trace = sum of diagonal entries = ${a} + ${b} + ${c} = ${a + b + c}.`)
  }
  if (v === 5) {
    const a = ri(rng, 1, 4), b = ri(rng, 1, 4)
    const A = [[a, b], [b, a]], B = [[a, -b], [-b, a]]
    const c00 = a * a - b * b
    return mcq(rng, `If A = [ ${a}  ${b} ; ${b}  ${a} ] and B = [ ${a}  −${b} ; −${b}  ${a} ], the (1,1) entry of AB is:`,
      c00, [a * a + b * b, 2 * a * b, a * a],
      `(AB)₁₁ = ${a}·${a} + ${b}·(−${b}) = ${a * a} − ${b * b} = ${c00}.`)
  }
  const n = ri(rng, 2, 5), k = ri(rng, 2, 4)
  return mcq(rng, `If A is a ${n}×${n} matrix with det(A) = ${k}, then det(2A) equals:`,
    k * 2 ** n, [2 * k, k ** 2, 2 * n * k],
    `det(cA) = cⁿ·det(A) = 2^${n}·${k} = ${k * 2 ** n}.`)
}

// ---------------- LOGARITHMS ----------------
const logarithms = (rng: RNG) => {
  const v = ri(rng, 1, 14)
  if (v === 1) {
    const b = pick(rng, [2, 3, 5, 10]), k = ri(rng, 2, 6)
    return mcq(rng, `The value of log₍${b}₎(${b ** k}) is:`,
      k, [b * k, b ** k / b, k + 1],
      `log_b(b^k) = k. Here ${b}^${k} = ${b ** k} → answer ${k}.`)
  }
  if (v === 2) {
    const x = pick(rng, [4, 8, 16, 32, 64, 128, 256])
    const k = Math.round(Math.log2(x))
    return mcq(rng, `If log₁₀2 = 0.3010, then log₁₀(${x}) equals:`,
      fmt(k * 0.3010), [fmt((k + 1) * 0.3010), fmt(k * 0.4771), fmt(0.3010 / k)],
      `${x} = 2^${k} → log₁₀${x} = ${k}·log₁₀2 = ${k} × 0.3010 = ${fmt(k * 0.3010)}.`)
  }
  if (v === 3) {
    const k = ri(rng, 2, 5), sol = 2 ** k
    const a = ri(rng, 1, 3)
    const x2 = sol - a
    if (x2 <= 0) return logarithms(rng)
    const prod = sol * x2
    return mcq(rng, `Solve for x: log₂(x) + log₂(x − ${a}) = log₂(${prod}).`,
      sol, [x2, sol + a, prod],
      `x(x − ${a}) = ${prod} → x² − ${a}x − ${prod} = 0 → x = ${sol} or x = ${a - sol}. The root ${a - sol} ≤ 0 makes the logs undefined, so x = ${sol}.`,
      'Hard')
  }
  if (v === 4) {
    const a = ri(rng, 2, 9), b = ri(rng, 2, 9)
    const sum = a + b === a * b ? a + b + 1 : a + b
    return mcq(rng, `log(${a}) + log(${b}) equals:`,
      `log(${a * b})`, [`log(${sum})`, `log(${a})·log(${b})`, `log(${a}/${b})`],
      `Product rule: log a + log b = log(ab) = log(${a * b}).`)
  }
  if (v === 5) {
    const b = pick(rng, [2, 3, 4, 5]), k = ri(rng, 2, 4)
    return mcq(rng, `The value of log₍${b}₎(${b ** k}) × log₍${b ** k}₎(${b}) is:`,
      1, [k, k * k, frac(1, k)],
      `log_b(b^k) = k and log_(b^k)(b) = 1/k; product = k·(1/k) = 1. (Change-of-base reciprocal pair.)`)
  }
  if (v === 6) {
    const p = pick(rng, [2, 3, 5]), k = ri(rng, 1, 4), m = ri(rng, 1, 4)
    const b = p ** k, c = p ** m
    return mcq(rng, `The value of log₍${b}₎(${c}) is:`,
      frac(m, k), [frac(k, m), m + k, frac(m + 1, k)],
      `Change of base: log₍${b}₎(${c}) = log₍${p}₎(${c})/log₍${p}₎(${b}) = ${m}/${k} = ${frac(m, k)}.`)
  }
  if (v === 7) {
    const d = ri(rng, 2, 9), k = ri(rng, 2, 6), N = d * 10 ** k
    return mcq(rng, `The characteristic of log₁₀(${N}) is:`,
      k, [k + 1, k - 1, k + 2],
      `${N} has ${k + 1} digits → characteristic = ${k + 1} − 1 = ${k}.`)
  }
  if (v === 8) {
    const base = pick(rng, [2, 3]), n = ri(rng, 10, 100)
    const lg = base === 2 ? 0.3010 : 0.4771
    const approx = Math.floor(n * lg) + 1
    const exact = Math.floor(n * Math.log10(base)) + 1
    if (approx !== exact) return logarithms(rng)
    return mcq(rng, `Given log₁₀${base} = ${lg}, the number of digits in ${base}^${n} is:`,
      approx, [approx + 1, approx - 1, n],
      `log₁₀(${base}^${n}) = ${n}×${lg} = ${fmt(n * lg)}; digits = ⌊${fmt(n * lg)}⌋ + 1 = ${approx}.`)
  }
  if (v === 9) {
    const b = ri(rng, 2, 6), k = ri(rng, 2, 4)
    return mcq(rng, `If log₍${b}₎(x) = ${k}, then x equals:`,
      b ** k, [b * k, b ** (k + 1), b ** k + b],
      `log₍${b}₎x = ${k} → x = ${b}^${k} = ${b ** k}.`)
  }
  if (v === 10) {
    const i = ri(rng, 2, 3), j = ri(rng, i + 1, 5), a = ri(rng, 1, 3)
    const s = 2 ** i - a, c = 2 ** j - 2 ** i + a, k = i + j
    return mcq(rng, `Solve for x: log₂(x + ${a}) + log₂(x + ${c}) = ${k}.`,
      s, [s + 2, 2 ** i, 2 ** j],
      `(x + ${a})(x + ${c}) = 2^${k} = ${2 ** k}. x = ${s} gives ${s + a}·${s + c} = ${2 ** k} ✓; the other root of the quadratic is negative and makes the logs undefined.`,
      'Hard')
  }
  if (v === 11) {
    const b = ri(rng, 2, 4), c = ri(rng, 2, 5)
    return mcq(rng, `If log₍${b}₎(log₍${c}₎ x) = 1, then x equals:`,
      c ** b, [b ** c, b * c, c ** (b + 1)],
      `log₍${c}₎x = ${b}^1 = ${b} → x = ${c}^${b} = ${c ** b}.`, 'Hard')
  }
  if (v === 12) {
    const n = ri(rng, 1, 6), m = ri(rng, 1, 6)
    const val = fmt(n * 0.3010 + m * 0.4771)
    return mcq(rng, `If log₁₀2 = 0.3010 and log₁₀3 = 0.4771, then log₁₀(2^${n} · 3^${m}) equals:`,
      val, [fmt(m * 0.3010 + n * 0.4771), fmt((n + m) * 0.3010), fmt(n * 0.3010 + m * 0.4771 + 0.3010)],
      `log(2^${n}·3^${m}) = ${n}·log2 + ${m}·log3 = ${n}×0.3010 + ${m}×0.4771 = ${val}.`)
  }
  if (v === 13) {
    const [mant, d] = pick(rng, [['0.3010', 2], ['0.4771', 3], ['0.6021', 4], ['0.6990', 5], ['0.7782', 6], ['0.8451', 7], ['0.9031', 8], ['0.9542', 9]])
    const k = ri(rng, 1, 5), N = d * 10 ** k
    return mcq(rng, `If log₁₀ N = ${k}.${mant.slice(2)}, then N equals:`,
      N, [N * 10, d * 10 ** (k - 1), (d + 1) * 10 ** k],
      `Mantissa ${mant} = log₁₀${d}; characteristic ${k} → N = ${d} × 10^${k} = ${N}.`)
  }
  const n = ri(rng, 1, 15), m = ri(rng, 1, 15)
  const approx = Math.floor(n * 0.3010 + m * 0.6990) + 1
  const exact = Math.floor(n * Math.log10(2) + m * Math.log10(5)) + 1
  if (approx !== exact) return logarithms(rng)
  return mcq(rng, `Given log₁₀2 = 0.3010, the number of digits in 2^${n} × 5^${m} is:`,
    approx, [approx + 1, approx - 1, n + m + 1],
    `log₁₀(2^${n}·5^${m}) = ${n}×0.3010 + ${m}×0.6990 = ${fmt(n * 0.3010 + m * 0.6990)}; digits = ⌊${fmt(n * 0.3010 + m * 0.6990)}⌋ + 1 = ${approx}.`)
}

// ---------------- TRIG RATIOS ----------------
const STD: Record<string, string> = { 'sin 30°': '1/2', 'cos 30°': '√3/2', 'tan 30°': '1/√3', 'sin 45°': '1/√2', 'cos 45°': '1/√2', 'tan 45°': '1', 'sin 60°': '√3/2', 'cos 60°': '1/2', 'tan 60°': '√3', 'sin 90°': '1', 'cos 90°': '0', 'sin 0°': '0', 'cos 0°': '1' }
const trigRatios = (rng: RNG) => {
  const v = ri(rng, 1, 14)
  if (v === 1) {
    const [p, q, h] = pick(rng, TRIPLES)
    const which = pick(rng, ['cos', 'tan'])
    const ans = which === 'cos' ? frac(q, h) : frac(p, q)
    return mcq(rng, `If sin θ = ${p}/${h} and θ is acute, then ${which} θ equals:`,
      ans, [frac(q, p), frac(h, q), frac(p, h)],
      `Opposite ${p}, hypotenuse ${h} → adjacent = √(${h}² − ${p}²) = ${q}. ${which} θ = ${which === 'cos' ? `${q}/${h}` : `${p}/${q}`}.`)
  }
  if (v === 2) {
    const key = pick(rng, Object.keys(STD))
    const correct = STD[key]
    const pool = [...new Set(Object.values(STD))].filter(x => x !== correct)
    return mcq(rng, `The value of ${key} is:`,
      correct, shuffle(rng, pool).slice(0, 3),
      `${key} = ${correct} (standard angle value).`)
  }
  if (v === 3) {
    const combos: [string, string, string[], string][] = [
      ['sin 75°', '(√3 + 1)/(2√2)', ['(√3 − 1)/(2√2)', '√3/2', '1/2'], 'sin(45° + 30°) = sin45 cos30 + cos45 sin30 = (√3 + 1)/(2√2)'],
      ['sin 15°', '(√3 − 1)/(2√2)', ['(√3 + 1)/(2√2)', '1/(2√2)', '√3/4'], 'sin(45° − 30°) = sin45 cos30 − cos45 sin30 = (√3 − 1)/(2√2)'],
      ['cos 75°', '(√3 − 1)/(2√2)', ['(√3 + 1)/(2√2)', '√3/2', '1/2'], 'cos(45° + 30°) = cos45 cos30 − sin45 sin30 = (√3 − 1)/(2√2)'],
      ['tan 75°', '2 + √3', ['2 − √3', '√3 + 1', '1 + √3'], 'tan(45° + 30°) = (1 + 1/√3)/(1 − 1/√3) = 2 + √3'],
      ['tan 15°', '2 − √3', ['2 + √3', '√3 − 1', '1/√3'], 'tan(45° − 30°) = (1 − 1/√3)/(1 + 1/√3) = 2 − √3']
    ]
    const [expr, ans, wrongs, sol] = pick(rng, combos)
    return mcq(rng, `The exact value of ${expr} is:`, ans, wrongs, sol + '.', 'Hard')
  }
  if (v === 4) {
    const k = ri(rng, 2, 9)
    const identities = [
      [`If tan θ = ${k}, then (sin θ + cos θ)/(sin θ − cos θ) equals:`, frac(k + 1, k - 1), `Divide numerator and denominator by cos θ: (tan θ + 1)/(tan θ − 1) = ${frac(k + 1, k - 1)}.`],
      [`sin²θ + cos²θ + tan²θ − sec²θ equals:`, '0', 'sin²θ + cos²θ = 1 and sec²θ − tan²θ = 1, so expression = 1 − 1 = 0.'],
      [`(1 + tan²θ)·cos²θ equals:`, '1', '1 + tan²θ = sec²θ; sec²θ·cos²θ = 1.']
    ]
    const [q, ans, sol] = pick(rng, identities)
    return mcq(rng, q, ans, ['1', '2', '−1'].filter(x => x !== ans), sol)
  }
  if (v === 5) {
    const q = pick(rng, [1, 2, 3, 4])
    const signs: Record<number, string[]> = { 1: ['+', '+'], 2: ['−', '+'], 3: ['−', '−'], 4: ['+', '−'] }
    const [s, c] = signs[q]
    const ans = `sin θ ${s === '+' ? '> 0' : '< 0'}, cos θ ${c === '+' ? '> 0' : '< 0'}`
    const wrongs = [['> 0', '> 0'], ['< 0', '> 0'], ['< 0', '< 0'], ['> 0', '< 0']]
      .map(([ss, cc]) => `sin θ ${ss}, cos θ ${cc}`).filter(x => x !== ans)
    return mcq(rng, `If θ lies in the ${['first', 'second', 'third', 'fourth'][q - 1]} quadrant, then:`,
      ans, wrongs,
      `Quadrant ${q}: sin is ${s === '+' ? 'positive' : 'negative'}, cos is ${c === '+' ? 'positive' : 'negative'} (ASTC rule).`)
  }
  if (v === 6) {
    const items: [string, string, string[]][] = [
      ['sin(90° − θ)', 'cos θ', ['−cos θ', 'sin θ', '−sin θ']],
      ['sin(90° + θ)', 'cos θ', ['−cos θ', 'sin θ', '−sin θ']],
      ['cos(90° − θ)', 'sin θ', ['cos θ', '−sin θ', '−cos θ']],
      ['cos(90° + θ)', '−sin θ', ['sin θ', 'cos θ', '−cos θ']],
      ['sin(180° − θ)', 'sin θ', ['−sin θ', 'cos θ', '−cos θ']],
      ['sin(180° + θ)', '−sin θ', ['sin θ', 'cos θ', '−cos θ']],
      ['cos(180° − θ)', '−cos θ', ['cos θ', 'sin θ', '−sin θ']],
      ['cos(180° + θ)', '−cos θ', ['cos θ', 'sin θ', '−sin θ']],
      ['tan(180° + θ)', 'tan θ', ['−tan θ', 'cot θ', '−cot θ']],
      ['tan(360° − θ)', '−tan θ', ['tan θ', 'cot θ', '−cot θ']],
      ['sin(360° − θ)', '−sin θ', ['sin θ', 'cos θ', '−cos θ']],
      ['cos(360° − θ)', 'cos θ', ['−cos θ', 'sin θ', '−sin θ']],
      ['sin(−θ)', '−sin θ', ['sin θ', 'cos θ', '−cos θ']],
      ['cos(−θ)', 'cos θ', ['−cos θ', 'sin θ', '−sin θ']],
      ['tan(90° − θ)', 'cot θ', ['tan θ', '−cot θ', '−tan θ']],
      ['sec(90° − θ)', 'cosec θ', ['sec θ', '−cosec θ', 'cos θ']]
    ]
    const [expr, ans, wrongs] = pick(rng, items)
    return mcq(rng, `${expr} equals:`, ans, wrongs,
      `Allied-angle identity: ${expr} = ${ans} (ASTC rule with the co-function change for 90° shifts).`)
  }
  if (v === 7) {
    const table: Record<number, string[]> = {
      120: ['√3/2', '−1/2', '−√3'], 135: ['1/√2', '−1/√2', '−1'], 150: ['1/2', '−√3/2', '−1/√3'],
      210: ['−1/2', '−√3/2', '1/√3'], 225: ['−1/√2', '−1/√2', '1'], 240: ['−√3/2', '−1/2', '√3'],
      300: ['−√3/2', '1/2', '−√3'], 315: ['−1/√2', '1/√2', '−1'], 330: ['−1/2', '√3/2', '−1/√3']
    }
    const ang = pick(rng, Object.keys(table).map(Number))
    const fi = ri(rng, 0, 2)
    const fn = ['sin', 'cos', 'tan'][fi]
    const correct = table[ang][fi]
    const pool = [...new Set(Object.values(table).flat())].filter(x => x !== correct)
    return mcq(rng, `The value of ${fn} ${ang}° is:`,
      correct, shuffle(rng, pool).slice(0, 3),
      `${ang}° = ${ang <= 180 ? `180° − ${180 - ang}°` : ang <= 270 ? `180° + ${ang - 180}°` : `360° − ${360 - ang}°`}; apply the quadrant sign to the reference-angle value → ${fn} ${ang}° = ${correct}.`)
  }
  if (v === 8) {
    const [p, q, h] = pick(rng, TRIPLES)
    const c = ri(rng, 0, 9)
    const isMax = chance(rng, 0.5)
    const val = isMax ? h + c : c - h
    const extra = c ? ` + ${c}` : ''
    return mcq(rng, `The ${isMax ? 'maximum' : 'minimum'} value of ${p} sin x + ${q} cos x${extra} is:`,
      disp(val),
      [disp(isMax ? c - h : h + c), disp(isMax ? p + q + c : c - p - q), disp(isMax ? h * h + c : c - h * h)],
      `a sin x + b cos x ranges over [−√(a²+b²), √(a²+b²)] = [−${h}, ${h}] since √(${p}²+${q}²) = ${h}; adding ${c} → ${isMax ? 'maximum' : 'minimum'} = ${disp(val)}.`)
  }
  if (v === 9) {
    const [p, q, h] = pick(rng, TRIPLES)
    const ratios: Record<string, string> = { sin: frac(p, h), cos: frac(q, h), tan: frac(p, q), cot: frac(q, p), sec: frac(h, q), cosec: frac(h, p) }
    const fns = Object.keys(ratios)
    const g = pick(rng, fns)
    const t = pick(rng, fns.filter(f => f !== g))
    const wrongs = shuffle(rng, fns.filter(f => f !== g && f !== t).map(f => ratios[f])).slice(0, 3)
    return mcq(rng, `If ${g} θ = ${ratios[g]} and θ is acute, then ${t} θ equals:`,
      ratios[t], wrongs,
      `Right triangle with sides ${p}, ${q}, ${h} (${p}² + ${q}² = ${h}²): sin = ${p}/${h}, cos = ${q}/${h}, tan = ${p}/${q} → ${t} θ = ${ratios[t]}.`)
  }
  if (v === 10) {
    const m = ri(rng, 1, 5), n = ri(rng, 2 * m, 12)
    const form = ri(rng, 1, 3)
    if (form === 1) {
      return mcq(rng, `If sin θ cos θ = ${m}/${n}, then (sin θ + cos θ)² equals:`,
        frac(n + 2 * m, n), [frac(n + m, n), frac(2 * m, n), frac(n + 2 * m, n + 1)],
        `(sin θ + cos θ)² = sin²θ + cos²θ + 2 sin θ cos θ = 1 + 2·${m}/${n} = ${frac(n + 2 * m, n)}.`)
    }
    if (form === 2) {
      return mcq(rng, `If sin θ cos θ = ${m}/${n}, then (sin θ − cos θ)² equals:`,
        frac(n - 2 * m, n), [frac(n - m, n), frac(n + 2 * m, n), frac(n - 2 * m + 1, n + 1)],
        `(sin θ − cos θ)² = 1 − 2 sin θ cos θ = 1 − 2·${m}/${n} = ${frac(n - 2 * m, n)}.`)
    }
    return mcq(rng, `If sin θ cos θ = ${m}/${n}, then tan θ + cot θ equals:`,
      frac(n, m), [frac(m, n), frac(n + m, n), frac(n, m + 1)],
      `tan θ + cot θ = sin/cos + cos/sin = (sin²θ + cos²θ)/(sin θ cos θ) = 1/(${m}/${n}) = ${frac(n, m)}.`)
  }
  if (v === 11) {
    const items = [
      ['sin θ > 0 and cos θ < 0', 'Second quadrant'], ['sin θ < 0 and cos θ > 0', 'Fourth quadrant'],
      ['sin θ < 0 and cos θ < 0', 'Third quadrant'], ['tan θ > 0 and sin θ < 0', 'Third quadrant'],
      ['tan θ < 0 and cos θ > 0', 'Fourth quadrant'], ['tan θ > 0 and cos θ < 0', 'Third quadrant'],
      ['tan θ < 0 and sin θ > 0', 'Second quadrant'], ['sec θ > 0 and cosec θ < 0', 'Fourth quadrant']
    ]
    const [cond, ans] = pick(rng, items)
    const all = ['First quadrant', 'Second quadrant', 'Third quadrant', 'Fourth quadrant']
    return mcq(rng, `If ${cond}, then θ lies in the:`,
      ans, shuffle(rng, all.filter(x => x !== ans)),
      `ASTC: Q1 all positive; Q2 only sin/cosec; Q3 only tan/cot; Q4 only cos/sec. The signs "${cond}" hold only in the ${ans.toLowerCase()}.`)
  }
  if (v === 12) {
    const k = ri(rng, 2, 15)
    const vals: Record<string, string> = { 'sin θ cos θ': frac(k, 1 + k * k), 'sin²θ': frac(k * k, 1 + k * k), 'cos²θ': frac(1, 1 + k * k) }
    const t = pick(rng, Object.keys(vals))
    const wrongs = Object.keys(vals).filter(x => x !== t).map(x => vals[x])
    wrongs.push(frac(1, k))
    return mcq(rng, `If tan θ = ${k}, then ${t} equals:`,
      vals[t], wrongs,
      `Divide by cos²θ: sin θ cos θ = tan/(1+tan²) = ${k}/${1 + k * k}; sin²θ = tan²/(1+tan²) = ${k * k}/${1 + k * k}; cos²θ = 1/(1+tan²) = 1/${1 + k * k}.`)
  }
  if (v === 13) {
    const a = pick(rng, [30, 45, 60])
    const items: [string, string, string[], string][] = [
      [`sin ${a}° cos ${90 - a}° + cos ${a}° sin ${90 - a}°`, '1', ['0', '1/2', '√3/2'], `sin(A+B) with A+B = 90° → sin 90° = 1.`],
      [`tan ${a}° · tan ${90 - a}°`, '1', ['0', '√3', '1/√3'], `tan(90° − A) = cot A, so the product is tan A·cot A = 1.`],
      ['cos 30° cos 30° − sin 30° sin 30°', '1/2', ['0', '√3/2', '1'], 'cos(A+B) = cos 60° = 1/2.'],
      ['cos 45° cos 45° − sin 45° sin 45°', '0', ['1', '1/2', '1/√2'], 'cos(A+B) = cos 90° = 0.'],
      ['cos 60° cos 60° − sin 60° sin 60°', '−1/2', ['1/2', '0', '−√3/2'], 'cos(A+B) = cos 120° = −1/2.'],
      ['cos 30° cos 60° − sin 30° sin 60°', '0', ['1/2', '1', '√3/2'], 'cos(A+B) = cos 90° = 0.']
    ]
    const [expr, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, `The value of ${expr} is:`, ans, wrongs, sol)
  }
  const k = ri(rng, 2, 15)
  const which = chance(rng, 0.5)
  const pair = which ? ['sec θ + tan θ', 'sec θ − tan θ'] : ['cosec θ + cot θ', 'cosec θ − cot θ']
  return mcq(rng, `If ${pair[0]} = ${k}, then ${pair[1]} equals:`,
    frac(1, k), [`${k}`, frac(1, k + 1), frac(2, k)],
    `${which ? 'sec²θ − tan²θ' : 'cosec²θ − cot²θ'} = 1 → (${pair[0]})(${pair[1]}) = 1 → ${pair[1]} = 1/${k}.`)
}

// ---------------- TRIG EQUATIONS ----------------
const piFrac = (n: number, d: number) => {
  if (n === 0) return '0'
  const sign = n < 0 ? '−' : ''
  n = Math.abs(n)
  const g = gcd(n, d); n /= g; d /= g
  const num = n === 1 ? 'π' : `${n}π`
  return sign + (d === 1 ? num : `${num}/${d}`)
}
const ACUTE: [number, number][] = []
for (let q = 3; q <= 12; q++) for (let p = 1; p * 2 < q; p++) if (gcd(p, q) === 1) ACUTE.push([p, q])
const GEN_ALPHA: [number, number][] = []
for (let q = 3; q <= 12; q++) for (let p = 1; p < q; p++) if (gcd(p, q) === 1 && 2 * p !== q) GEN_ALPHA.push([p, q])

const trigEquations = (rng: RNG) => {
  const v = ri(rng, 1, 6)
  if (v === 1) {
    const items: [string, string, string[], string][] = [
      ['The general solution of sin x = 0 is:', 'x = nπ, n ∈ ℤ', ['x = 2nπ', 'x = nπ/2', 'x = (2n+1)π/2'], 'sin x = 0 at every integer multiple of π.'],
      ['The general solution of cos x = 0 is:', 'x = (2n + 1)π/2, n ∈ ℤ', ['x = nπ', 'x = 2nπ', 'x = nπ/2'], 'cos x = 0 at odd multiples of π/2.'],
      ['The general solution of tan x = 1 is:', 'x = nπ + π/4, n ∈ ℤ', ['x = 2nπ + π/4', 'x = nπ/2 + π/4', 'x = nπ − π/4'], 'tan has period π; tan(π/4) = 1 → x = nπ + π/4.'],
      ['The general solution of sin x = 1/2 is:', 'x = nπ + (−1)ⁿ·π/6, n ∈ ℤ', ['x = 2nπ + π/6 only', 'x = nπ + π/6', 'x = nπ ± π/3'], 'sin x = sin(π/6) → x = nπ + (−1)ⁿπ/6.'],
      ['The number of solutions of sin x = 1/2 in [0, 2π] is:', '2', ['1', '3', '4'], 'x = π/6 and 5π/6 both lie in [0, 2π].'],
      ['The number of solutions of cos x = −1/2 in [0, 2π] is:', '2', ['1', '3', '4'], 'x = 2π/3 and 4π/3.'],
      ['The number of solutions of tan x = √3 in [0, 2π] is:', '2', ['1', '3', '4'], 'x = π/3 and 4π/3 (period π).'],
      ['The number of solutions of sin x = 1 in [0, 2π] is:', '1', ['0', '2', '4'], 'Only x = π/2.'],
      ['If sin 2x = 1, then the smallest positive x is:', 'π/4', ['π/2', 'π/6', 'π/3'], '2x = π/2 → x = π/4.'],
      ['The general solution of cos x = 1 is:', 'x = 2nπ, n ∈ ℤ', ['x = nπ', 'x = (2n+1)π', 'x = nπ/2'], 'cos x = 1 only at even multiples of π.'],
      ['If 2cos²x = 1 with x acute, then x equals:', 'π/4', ['π/6', 'π/3', 'π/2'], 'cos²x = 1/2 → cos x = 1/√2 → x = 45° = π/4.'],
      ['If sin x = cos x with 0 < x < π/2, then x equals:', 'π/4', ['π/6', 'π/3', 'π/8'], 'tan x = 1 → x = π/4.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol)
  }
  if (v === 2) {
    const [p, q] = pick(rng, GEN_ALPHA)
    const k = pick(rng, [1, 1, 2, 3])
    const a = piFrac(p, q * k)
    const alpha = piFrac(p, q)
    const fn = pick(rng, ['sin', 'cos', 'tan'])
    const npi = (d: number) => d === 1 ? 'nπ' : `nπ/${d}`
    const twoNpi = (d: number) => d === 1 ? '2nπ' : d === 2 ? 'nπ' : `2nπ/${d}`
    const lhs = `${fn} ${k === 1 ? '' : k}x`
    if (fn === 'sin') {
      return mcq(rng, `The general solution of ${lhs} = sin ${alpha} is:`,
        `x = ${npi(k)} + (−1)ⁿ·${a}, n ∈ ℤ`,
        [`x = ${twoNpi(k)} + ${a}, n ∈ ℤ`, `x = ${npi(k)} + ${a}, n ∈ ℤ`, `x = ${twoNpi(k)} ± ${a}, n ∈ ℤ`],
        `sin θ = sin α → θ = nπ + (−1)ⁿα. With θ = ${k === 1 ? 'x' : k + 'x'}: x = ${npi(k)} + (−1)ⁿ·${a}.`)
    }
    if (fn === 'cos') {
      return mcq(rng, `The general solution of ${lhs} = cos ${alpha} is:`,
        `x = ${twoNpi(k)} ± ${a}, n ∈ ℤ`,
        [`x = ${npi(k)} ± ${a}, n ∈ ℤ`, `x = ${twoNpi(k)} + ${a}, n ∈ ℤ`, `x = ${npi(k)} + (−1)ⁿ·${a}, n ∈ ℤ`],
        `cos θ = cos α → θ = 2nπ ± α. Divide by ${k}: x = ${twoNpi(k)} ± ${a}.`)
    }
    return mcq(rng, `The general solution of ${lhs} = tan ${alpha} is:`,
      `x = ${npi(k)} + ${a}, n ∈ ℤ`,
      [`x = ${twoNpi(k)} + ${a}, n ∈ ℤ`, `x = ${npi(k)} − ${a}, n ∈ ℤ`, `x = ${npi(k)} ± ${a}, n ∈ ℤ`],
      `tan θ = tan α → θ = nπ + α (period π). Divide by ${k}: x = ${npi(k)} + ${a}.`)
  }
  if (v === 3) {
    const [p, q] = pick(rng, ACUTE)
    const alpha = piFrac(p, q)
    const fn = pick(rng, ['sin²', 'cos²'])
    return mcq(rng, `The general solution of ${fn}x = ${fn}${alpha} is:`,
      `x = nπ ± ${alpha}, n ∈ ℤ`,
      [`x = 2nπ ± ${alpha}, n ∈ ℤ`, `x = nπ + (−1)ⁿ·${alpha}, n ∈ ℤ`, `x = 2nπ + ${alpha}, n ∈ ℤ`],
      `${fn}x = ${fn}α → sin²x − sin²α = 0 → sin(x + α)·sin(x − α) = 0 → x = nπ ± α.`)
  }
  if (v === 4) {
    const fn = pick(rng, ['sin', 'cos', 'tan'])
    const ivs = fn === 'tan' ? ['[0, 2π]', '[0, 4π]'] : ['[0, 2π]', '[0, 4π]', '[−π, π]', '[0, π]']
    const iv = pick(rng, ivs)
    const ii = ivs.indexOf(iv)
    let val, n
    if (fn === 'sin') {
      const t = pick<[string, number, number[]]>(rng, [['0', 0, [3, 5, 3, 2]], ['1', 4, [1, 2, 1, 1]], ['−1', -4, [1, 2, 1, 0]], ['1/2', 1, [2, 4, 2, 2]], ['−1/2', -1, [2, 4, 2, 0]], ['1/√2', 2, [2, 4, 2, 2]], ['−1/√2', -2, [2, 4, 2, 0]], ['√3/2', 3, [2, 4, 2, 2]], ['−√3/2', -3, [2, 4, 2, 0]]])
      val = t[0]; n = t[2][ii]
    } else if (fn === 'cos') {
      const t = pick<[string, number, number[]]>(rng, [['0', 0, [2, 4, 2, 1]], ['1', 4, [2, 3, 1, 1]], ['−1', -4, [1, 2, 2, 1]], ['1/2', 1, [2, 4, 2, 1]], ['−1/2', -1, [2, 4, 2, 1]], ['1/√2', 2, [2, 4, 2, 1]], ['−1/√2', -2, [2, 4, 2, 1]], ['√3/2', 3, [2, 4, 2, 1]], ['−√3/2', -3, [2, 4, 2, 1]]])
      val = t[0]; n = t[2][ii]
    } else {
      val = pick(rng, ['0', '1', '−1', '√3', '−√3', '1/√3', '−1/√3'])
      n = val === '0' ? [3, 5][ii] : [2, 4][ii]
    }
    const wrongs = n === 0 ? ['1', '2', '3'] : [String(n - 1), String(n + 1), String(n + 2)]
    return mcq(rng, `The number of solutions of ${fn} x = ${val} in ${iv} is:`,
      String(n), wrongs,
      `Sketch y = ${fn} x over ${iv} and count intersections with the horizontal line y = ${val}: ${n}.`)
  }
  const types: [string, string, number, number, string][] = [
    ['sin', '1', 1, 2, 'π/2'], ['cos', '1', 2, 1, '2π'], ['tan', '1', 1, 4, 'π/4'],
    ['sin', '0', 1, 1, 'π'], ['cos', '0', 1, 2, 'π/2'], ['tan', '0', 1, 1, 'π'],
    ['sin', '1/2', 1, 6, 'π/6'], ['cos', '1/2', 1, 3, 'π/3'], ['tan', '√3', 1, 3, 'π/3']
  ]
  const [fn, rhs, bn, bd, base] = pick(rng, types)
  const k = ri(rng, 2, 24)
  const ans = piFrac(bn, bd * k)
  return mcq(rng, `The smallest positive x satisfying ${fn} ${k}x = ${rhs} is:`,
    ans, [piFrac(2 * bn, bd * k), piFrac(bn, bd * k + 1), piFrac(bn, 2 * bd * k)],
    `${fn} θ = ${rhs} first occurs at θ = ${base}; so ${k}x = ${base} → x = ${ans}.`)
}

// ---------------- INVERSE TRIG ----------------
const inverseTrig = (rng: RNG) => {
  const v = ri(rng, 1, 6)
  if (v === 1) {
    const tables: Record<string, string[][]> = {
      'sin⁻¹': [['0', '0'], ['1/2', 'π/6'], ['−1/2', '−π/6'], ['1/√2', 'π/4'], ['−1/√2', '−π/4'], ['√3/2', 'π/3'], ['−√3/2', '−π/3'], ['1', 'π/2'], ['−1', '−π/2']],
      'cos⁻¹': [['0', 'π/2'], ['1/2', 'π/3'], ['−1/2', '2π/3'], ['1/√2', 'π/4'], ['−1/√2', '3π/4'], ['√3/2', 'π/6'], ['−√3/2', '5π/6'], ['1', '0'], ['−1', 'π']],
      'tan⁻¹': [['0', '0'], ['1', 'π/4'], ['−1', '−π/4'], ['√3', 'π/3'], ['−√3', '−π/3'], ['1/√3', 'π/6'], ['−1/√3', '−π/6']]
    }
    const fn = pick(rng, Object.keys(tables))
    const table = tables[fn]
    const [val, ans] = pick(rng, table)
    const wrongs = shuffle(rng, table.filter(r => r[1] !== ans)).slice(0, 3).map(r => r[1])
    const range = fn === 'sin⁻¹' ? '[−π/2, π/2]' : fn === 'cos⁻¹' ? '[0, π]' : '(−π/2, π/2)'
    return mcq(rng, `The principal value of ${fn}(${val}) is:`,
      ans, wrongs, `${fn} has principal range ${range}; the angle in that range with the required ratio is ${ans}.`, 'Hard')
  }
  if (v === 2 || v === 3 || v === 4) {
    const [p, q] = pick(rng, ACUTE)
    const alpha = piFrac(p, q)
    const negAlpha = piFrac(-p, q)
    const comp = piFrac(q - p, q)
    const negComp = piFrac(p - q, q)
    const forms: [number, string][] = v === 2
      ? [[q - p, alpha], [q + p, negAlpha], [2 * q + p, alpha], [2 * q - p, negAlpha], [-(q + p), alpha], [p - q, negAlpha]]
      : v === 3
        ? [[2 * q - p, alpha], [q + p, comp], [2 * q + p, alpha], [3 * q - p, comp], [p - 2 * q, alpha], [-(q + p), comp]]
        : [[q + p, alpha], [q - p, negAlpha], [2 * q - p, negAlpha], [2 * q + p, alpha], [p - q, alpha], [-(q + p), negAlpha]]
    const [tn, ans] = pick(rng, forms)
    const theta = piFrac(tn, q)
    const fn = v === 2 ? 'sin⁻¹' : v === 3 ? 'cos⁻¹' : 'tan⁻¹'
    const inner = v === 2 ? 'sin' : v === 3 ? 'cos' : 'tan'
    const negAns = ans === alpha ? negAlpha : ans === negAlpha ? alpha : ans === comp ? negComp : comp
    const wrongs = ans === comp
      ? [theta, alpha, negComp]
      : [theta, negAns, piFrac(p, q + 1)]
    const range = v === 2 ? '[−π/2, π/2]' : v === 3 ? '[0, π]' : '(−π/2, π/2)'
    return mcq(rng, `The value of ${fn}(${inner} ${theta}) is:`,
      ans, wrongs,
      `${inner} ${theta} = ${inner} of the reference angle; the principal range ${range} forces the answer ${ans}.`, 'Hard')
  }
  if (v === 5) {
    const k = ri(rng, 2, 40)
    const m = k * k + k + 1
    if (chance(rng, 0.5)) {
      return mcq(rng, `tan⁻¹(1/${k}) − tan⁻¹(1/${k + 1}) equals:`,
        `tan⁻¹(1/${m})`, [`tan⁻¹(1/${m - 1})`, `tan⁻¹(1/${m + 1})`, `tan⁻¹(1/${2 * k + 1})`],
        `tan(A − B) = (1/${k} − 1/${k + 1})/(1 + 1/${k * (k + 1)}) = 1/${m}.`, 'Hard')
    }
    return mcq(rng, `tan⁻¹(1/${m}) + tan⁻¹(1/${k + 1}) equals:`,
      `tan⁻¹(1/${k})`, [`tan⁻¹(1/${k + 2})`, `tan⁻¹(1/${m - 1})`, `tan⁻¹(2/${2 * k + 1})`],
      `tan(A + B) = (1/${m} + 1/${k + 1})/(1 − 1/(${m}·${k + 1})) = 1/${k} (telescoping identity).`, 'Hard')
  }
  const items: [string, string, string[], string][] = [
    ['tan⁻¹(1/2) + tan⁻¹(1/3) equals:', 'π/4', ['π/2', 'π/6', 'π/3'], 'tan(sum) = (1/2 + 1/3)/(1 − 1/6) = (5/6)/(5/6) = 1 → π/4.'],
    ['sin⁻¹(x) + cos⁻¹(x) equals (for x ∈ [−1, 1]):', 'π/2', ['π', '0', '2π'], 'Standard complementary identity.'],
    ['tan⁻¹(x) + cot⁻¹(x) equals:', 'π/2', ['π', '0', 'π/4'], 'Standard complementary identity.'],
    ['sec⁻¹(x) + cosec⁻¹(x) equals (for |x| ≥ 1):', 'π/2', ['π', '0', '2π'], 'Complementary identity, same as sin⁻¹ + cos⁻¹.'],
    ['The value of tan⁻¹(1) + tan⁻¹(2) + tan⁻¹(3) is:', 'π', ['π/2', '3π/4', '2π'], 'tan⁻¹2 + tan⁻¹3 = 3π/4 (ab > 1 branch); + π/4 = π.'],
    ['If sin⁻¹x + sin⁻¹y = π/2, then cos⁻¹x + cos⁻¹y equals:', 'π/2', ['π', '0', 'π/4'], 'cos⁻¹t = π/2 − sin⁻¹t → sum = π − (sin⁻¹x + sin⁻¹y) = π/2.'],
    ['The domain of sin⁻¹(2x) is:', '[−1/2, 1/2]', ['[−1, 1]', '[0, 1]', '[−2, 2]'], 'Need −1 ≤ 2x ≤ 1 → x ∈ [−1/2, 1/2].'],
    ['The value of cos⁻¹(cos(−π/3)) is:', 'π/3', ['−π/3', '2π/3', '5π/3'], 'cos is even: cos(−π/3) = cos(π/3); principal value π/3.'],
    ['tan⁻¹(√3) − tan⁻¹(1/√3) equals:', 'π/6', ['π/3', 'π/4', 'π/2'], 'π/3 − π/6 = π/6.'],
    ['If tan⁻¹x = π/6, then x equals:', '1/√3', ['√3', '1', '1/2'], 'tan(π/6) = 1/√3.'],
    ['The value of sin⁻¹(sin 5π/6) is:', 'π/6', ['5π/6', '−π/6', 'π/3'], 'sin(5π/6) = sin(π/6); principal range forces π/6.'],
    ['2tan⁻¹(1/2) equals:', 'tan⁻¹(4/3)', ['tan⁻¹(3/4)', 'tan⁻¹(1/4)', 'tan⁻¹(2)'], 'tan 2θ = 2·(1/2)/(1 − 1/4) = 4/3.']
  ]
  const [q, ans, wrongs, sol] = pick(rng, items)
  return mcq(rng, q, ans, wrongs, sol, 'Hard')
}

// ---------------- HEIGHTS & DISTANCES ----------------
const heightsDistances = (rng: RNG) => {
  const v = ri(rng, 1, 11)
  if (v === 1) {
    const d = ri(rng, 10, 60)
    const angle = pick(rng, [30, 45, 60])
    const ans = angle === 45 ? `${d} m` : angle === 60 ? `${d}√3 m` : `${r3(d)} m`
    const wrongs = angle === 45 ? [`${d}√3 m`, `${r3(d)} m`, `${d * 2} m`] : angle === 60 ? [`${d} m`, `${r3(d)} m`, `${d * 3} m`] : [`${d} m`, `${d}√3 m`, `${d * 3} m`]
    const sol = angle === 45 ? `tan 45° = h/${d} = 1 → h = ${d} m.` : angle === 60 ? `tan 60° = h/${d} = √3 → h = ${d}√3 m.` : `tan 30° = h/${d} = 1/√3 → h = ${d}/√3 = ${r3(d)} m.`
    return mcq(rng, `The angle of elevation of the top of a tower from a point ${d} m away from its base is ${angle}°. The height of the tower is:`,
      ans, wrongs, sol)
  }
  if (v === 2) {
    const h = ri(rng, 2, 20) * 3
    const angle = pick(rng, [30, 60])
    const ans = angle === 30 ? `${h}√3 m` : `${h / 3}√3 m`
    return mcq(rng, `A tower is ${h} m tall. The angle of elevation of its top from a point on the ground is ${angle}°. The distance of the point from the base is:`,
      ans, [angle === 30 ? `${h / 3}√3 m` : `${h}√3 m`, `${h} m`, `${h * 2} m`],
      `tan ${angle}° = ${h}/d → d = ${angle === 30 ? `${h}√3` : `${h}/√3 = ${h / 3}√3`} m.`)
  }
  if (v === 3) {
    const h = ri(rng, 2, 12) * 3
    const ans = `${2 * h / 3}√3 m`
    return mcq(rng, `From two points on the same side of a ${h} m tower, the angles of elevation of the top are 30° and 60°. The distance between the two points is:`,
      ans, [`${h}√3 m`, `${h / 3}√3 m`, `${h} m`],
      `Distances are h√3 and h/√3; difference = h(√3 − 1/√3) = 2h/√3 = ${2 * h / 3}√3 m.`)
  }
  if (v === 4) {
    const h = ri(rng, 5, 40)
    return mcq(rng, `The angle of depression of a boat from the top of a ${h} m lighthouse is 45°. The distance of the boat from the lighthouse base is:`,
      `${h} m`, [`${h}√3 m`, `${h * 2} m`, `${frac(h, 2)} m`],
      `Angle of depression = angle of elevation from boat = 45° → distance = height = ${h} m.`)
  }
  if (v === 5) {
    const k = ri(rng, 1, 5), m = ri(rng, 2, 5), n = ri(rng, m + 1, 6)
    const a = k * m * m, b = k * n * n, h = k * m * n
    return mcq(rng, `From two points on the same side of a tower, at distances ${a} m and ${b} m from its base along one line, the angles of elevation of the top are complementary. The height of the tower is:`,
      `${h} m`, [`${h * 2} m`, `${fmt((a + b) / 2)} m`, `${h + k} m`],
      `Complementary angles: tan θ = h/${a}, cot θ = h/${b} → h² = ${a}·${b} = ${a * b} → h = ${h} m.`)
  }
  if (v === 6) {
    const h = 3 * ri(rng, 5, 40)
    const angle = pick(rng, [30, 60])
    const ans = angle === 30 ? `${h}√3 m` : `${h / 3}√3 m`
    return mcq(rng, `From the top of a ${h} m cliff, the angle of depression of a boat is ${angle}°. The distance of the boat from the base of the cliff is:`,
      ans, [angle === 30 ? `${h / 3}√3 m` : `${h}√3 m`, `${h} m`, `${h * 2} m`],
      `Depression ${angle}° = elevation from the boat: tan ${angle}° = ${h}/d → d = ${angle === 30 ? `${h}√3` : `${h}/√3 = ${h / 3}√3`} m.`)
  }
  if (v === 7) {
    const [p, q, h] = pick(rng, TRIPLES)
    const findHeight = chance(rng, 0.5)
    const wrongs = [`${p + q} m`, `${h + 1} m`, `${h - Math.min(p, q)} m`]
    if (findHeight) {
      return mcq(rng, `A ladder of length ${h} m leans against a wall with its foot ${p} m from the wall. The height reached on the wall is:`,
        `${q} m`, wrongs,
        `Pythagoras: height = √(${h}² − ${p}²) = √${h * h - p * p} = ${q} m.`)
    }
    return mcq(rng, `A ladder reaches a height of ${q} m on a wall with its foot ${p} m from the wall. The length of the ladder is:`,
      `${h} m`, wrongs,
      `Pythagoras: length = √(${p}² + ${q}²) = √${p * p + q * q} = ${h} m.`)
  }
  if (v === 8) {
    const [h, d, hyp] = pick(rng, TRIPLES)
    return mcq(rng, `A tree breaks at a height of ${h} m and its top touches the ground ${d} m from the base. The original height of the tree was:`,
      `${h + hyp} m`, [`${hyp} m`, `${h + d} m`, `${2 * hyp} m`],
      `Broken part = √(${h}² + ${d}²) = √${h * h + d * d} = ${hyp} m; original height = ${h} + ${hyp} = ${h + hyp} m.`)
  }
  if (v === 9) {
    const d = 2 * ri(rng, 5, 40)
    return mcq(rng, `From a point on the ground the angle of elevation of the top of a tower is 60°. Moving ${d} m directly away from the tower, the angle becomes 30°. The height of the tower is:`,
      `${d / 2}√3 m`, [`${d}√3 m`, `${d / 2} m`, `${d} m`],
      `h√3 − h/√3 = ${d} → 2h/√3 = ${d} → h = ${d}√3/2 = ${d / 2}√3 m.`)
  }
  if (v === 10) {
    const h = 3 * ri(rng, 2, 15)
    return mcq(rng, `Two observers on opposite sides of a ${h} m tower, in line with its base, see the top at elevations of 30° and 60°. The distance between them is:`,
      `${4 * h / 3}√3 m`, [`${2 * h / 3}√3 m`, `${h}√3 m`, `${h / 3}√3 m`],
      `Distances from the base: h√3 and h/√3; sum = h(√3 + 1/√3) = 4h/√3 = ${4 * h / 3}√3 m.`)
  }
  const h = 3 * ri(rng, 2, 20)
  const angle = pick(rng, [30, 60])
  const ans = angle === 30 ? `${h}√3 m` : `${h / 3}√3 m`
  return mcq(rng, `A ${h} m tall tower casts a shadow when the sun's elevation is ${angle}°. The length of the shadow is:`,
    ans, [angle === 30 ? `${h / 3}√3 m` : `${h}√3 m`, `${h} m`, `${h * 2} m`],
    `tan ${angle}° = ${h}/shadow → shadow = ${angle === 30 ? `${h}/tan30° = ${h}√3` : `${h}/tan60° = ${h}/√3 = ${h / 3}√3`} m.`)
}

// ---------------- PROPERTIES OF TRIANGLE ----------------
const propertiesTriangle = (rng: RNG) => {
  const v = ri(rng, 1, 4)
  if (v === 1) {
    const a = ri(rng, 3, 15), b = ri(rng, 3, 15)
    const C = pick(rng, [30, 90, 150])
    const area = C === 90 ? a * b / 2 : a * b / 4
    return mcq(rng, `In triangle ABC, a = ${a}, b = ${b} and angle C = ${C}°. The area of the triangle is:`,
      fmt(area), [fmt(a * b), fmt(area * 2), fmt(a * b / 3)],
      `Area = ½·a·b·sin C = ½·${a}·${b}·sin ${C}° = ${fmt(area)}.`)
  }
  if (v === 2) {
    const [a, b, c] = pick(rng, COS60)
    return mcq(rng, `In triangle ABC, a = ${a}, b = ${b} and C = 60°. The side c equals:`,
      c, [c + 1, c - 1, a + b - c],
      `Cosine rule: c² = a² + b² − 2ab·cos 60° = ${a * a} + ${b * b} − ${a * b} = ${c * c} → c = ${c}.`)
  }
  if (v === 3) {
    const k = ri(rng, 3, 15)
    return mcq(rng, `In triangle ABC, angle A = 30° and side a = ${k}. The circumradius R equals:`,
      k, [frac(k, 2), k * 2, fmt(k * Math.sqrt(3)).slice(0, 5)],
      `Sine rule: a/sin A = 2R → ${k}/(1/2) = 2R → R = ${k}.`)
  }
  const ratios = pick(rng, [[1, 2, 3], [1, 1, 2], [2, 3, 4], [1, 2, 9], [3, 4, 5], [2, 3, 5]])
  const sum = ratios.reduce((s, x) => s + x, 0)
  const largest = 180 * Math.max(...ratios) / sum
  return mcq(rng, `The angles of a triangle are in the ratio ${ratios.join(' : ')}. The largest angle is:`,
    `${fmt(largest)}°`, [`${fmt(largest / 2)}°`, `${fmt(180 * Math.min(...ratios) / sum)}°`, '90°'].filter(x => x !== `${fmt(largest)}°`),
    `Angles = 180·(${ratios.join(', ')})/${sum}; largest = 180×${Math.max(...ratios)}/${sum} = ${fmt(largest)}°.`)
}

// ---------------- STRAIGHT LINES ----------------
const straightLines = (rng: RNG) => {
  const v = ri(rng, 1, 8)
  if (v === 1) {
    const x1 = ri(rng, -8, 8), y1 = ri(rng, -8, 8), dx = ri(rng, 2, 8), dy = ri(rng, 2, 8)
    const m = frac(dy, dx)
    return mcq(rng, `The slope of the line through (${x1}, ${y1}) and (${x1 + dx}, ${y1 + dy}) is:`,
      m, [frac(dx, dy), frac(-dy, dx), frac(dy, dx + dy)],
      `m = (y₂ − y₁)/(x₂ − x₁) = ${dy}/${dx} = ${m}.`)
  }
  if (v === 2) {
    const [p, q, h] = pick(rng, TRIPLES)
    const x1 = ri(rng, -6, 6), y1 = ri(rng, -6, 6)
    return mcq(rng, `The distance between (${x1}, ${y1}) and (${x1 + p}, ${y1 + q}) is:`,
      h, [p + q, h * h, Math.abs(p - q)],
      `d = √(${p}² + ${q}²) = √${p * p + q * q} = ${h}.`)
  }
  if (v === 3) {
    const x1 = ri(rng, -9, 9), y1 = ri(rng, -9, 9), x2 = x1 + 2 * ri(rng, 1, 6), y2 = y1 + 2 * ri(rng, 1, 6)
    return mcq(rng, `The midpoint of (${x1}, ${y1}) and (${x2}, ${y2}) is:`,
      `(${(x1 + x2) / 2}, ${(y1 + y2) / 2})`, [`(${x1 + x2}, ${y1 + y2})`, `(${(x2 - x1) / 2}, ${(y2 - y1) / 2})`, `(${(x1 + x2) / 2}, ${(y2 - y1) / 2})`],
      `Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2) = (${(x1 + x2) / 2}, ${(y1 + y2) / 2}).`)
  }
  if (v === 4) {
    const a = ri(rng, 2, 6), b = ri(rng, 2, 6), k = ri(rng, 2, 6)
    const c = b * k / a
    if (!Number.isInteger(c)) return straightLines(rng)
    return mcq(rng, `If the lines ${a}x + ${b}y = 5 and ${k}x + cy = 9 are parallel, then c equals:`,
      c, [a * k * b, frac(a, b * k), c + 1],
      `Parallel → a₁/a₂ = b₁/b₂: ${a}/${k} = ${b}/c → c = ${b}·${k}/${a} = ${c}.`)
  }
  if (v === 5) {
    const a = ri(rng, 1, 5), b = ri(rng, 1, 5), c = ri(rng, 1, 9)
    const [p, q] = pick(rng, TRIPLES.slice(0, 5))
    const norm = Math.sqrt(a * a + b * b)
    if (!Number.isInteger(norm)) return straightLines(rng)
    const val = frac(Math.abs(a * p + b * q + c), norm)
    return mcq(rng, `The perpendicular distance from the point (${p}, ${q}) to the line ${a}x + ${b}y + ${c} = 0 is:`,
      val, [frac(Math.abs(a * p + b * q + c), a + b), frac(Math.abs(a * p - b * q + c), norm), fmt(Math.abs(a * p + b * q + c))],
      `d = |ax₁ + by₁ + c|/√(a² + b²) = |${a * p} + ${b * q} + ${c}|/${norm} = ${val}.`)
  }
  if (v === 6) {
    const m = ri(rng, -5, 5) || 2, x1 = ri(rng, -5, 5), y1 = ri(rng, -5, 5)
    const c = y1 - m * x1
    const eq = `y = ${m}x ${c >= 0 ? '+ ' + c : '− ' + (-c)}`
    return mcq(rng, `The equation of the line with slope ${m} passing through (${x1}, ${y1}) is:`,
      eq, [`y = ${m}x ${c >= 0 ? '− ' + c : '+ ' + (-c)}`, `y = ${-m}x + ${c}`, `y = ${x1}x + ${y1}`],
      `y − y₁ = m(x − x₁) → y = ${m}x + (${y1} − ${m}·${x1}) → ${eq}.`)
  }
  if (v === 7) {
    const a = ri(rng, 2, 9), b = ri(rng, 2, 9)
    return mcq(rng, `A line makes intercepts ${a} and ${b} on the x-axis and y-axis. Its equation is:`,
      `${b}x + ${a}y = ${a * b}`, [`${a}x + ${b}y = ${a * b}`, `${b}x − ${a}y = ${a * b}`, `x/${b} + y/${a} = 1`],
      `Intercept form x/${a} + y/${b} = 1 → multiply by ${a * b}: ${b}x + ${a}y = ${a * b}.`)
  }
  const x1 = ri(rng, 0, 4), y1 = ri(rng, 1, 4), x2 = x1 + ri(rng, 2, 8), y2 = y1 + ri(rng, 2, 8)
  const area = fmt(Math.abs(x1 * y2 - x2 * y1) / 2)
  if (parseFloat(area) === 0) return straightLines(rng)
  return mcq(rng, `The area of the triangle with vertices (0, 0), (${x1}, ${y1}) and (${x2}, ${y2}) is:`,
    area, [fmt(parseFloat(area) * 2), fmt(parseFloat(area) + 1), fmt(Math.abs(x1 * y2 + x2 * y1) / 2)],
    `Area = ½|x₁y₂ − x₂y₁| = ½|${x1}·${y2} − ${x2}·${y1}| = ${area}.`)
}

// ---------------- CIRCLES ----------------
const circles = (rng: RNG) => {
  const v = ri(rng, 1, 5)
  if (v === 1) {
    const g = ri(rng, -6, 6), f = ri(rng, -6, 6)
    const [p, q, h] = pick(rng, TRIPLES)
    const c = g * g + f * f - h * h
    return mcq(rng, `The centre and radius of the circle x² + y² ${g * 2 >= 0 ? '+ ' + 2 * g : '− ' + (-2 * g)}x ${f * 2 >= 0 ? '+ ' + 2 * f : '− ' + (-2 * f)}y ${c >= 0 ? '+ ' + c : '− ' + (-c)} = 0 are:`,
      `(${-g}, ${-f}), r = ${h}`, [`(${g}, ${f}), r = ${h}`, `(${-g}, ${-f}), r = ${h * h}`, `(${g}, ${f}), r = ${h + 1}`],
      `Compare with x² + y² + 2gx + 2fy + c = 0: centre (−g, −f) = (${-g}, ${-f}); r = √(g² + f² − c) = √${h * h} = ${h}.`)
  }
  if (v === 2) {
    const h = ri(rng, -5, 5), k = ri(rng, -5, 5), r = ri(rng, 2, 9)
    return mcq(rng, `The equation of the circle with centre (${h}, ${k}) and radius ${r} is:`,
      `(x ${h >= 0 ? '− ' + h : '+ ' + (-h)})² + (y ${k >= 0 ? '− ' + k : '+ ' + (-k)})² = ${r * r}`,
      [`(x ${h >= 0 ? '+ ' + h : '− ' + (-h)})² + (y ${k >= 0 ? '+ ' + k : '− ' + (-k)})² = ${r * r}`,
        `(x ${h >= 0 ? '− ' + h : '+ ' + (-h)})² + (y ${k >= 0 ? '− ' + k : '+ ' + (-k)})² = ${r}`,
        `(x ${h >= 0 ? '− ' + h : '+ ' + (-h)})² − (y ${k >= 0 ? '− ' + k : '+ ' + (-k)})² = ${r * r}`],
      `(x − h)² + (y − k)² = r² with (h, k) = (${h}, ${k}), r = ${r}.`)
  }
  if (v === 3) {
    const r = ri(rng, 2, 8), d = r + ri(rng, 1, 8)
    const len = Math.sqrt(d * d - r * r)
    if (!Number.isInteger(len)) return circles(rng)
    return mcq(rng, `A circle has radius ${r}. From a point at distance ${d} from its centre, the length of the tangent to the circle is:`,
      len, [d + r, d - r, fmt(Math.sqrt(d * d + r * r))],
      `Tangent length = √(d² − r²) = √(${d * d} − ${r * r}) = √${len * len} = ${len}.`)
  }
  if (v === 4) {
    const x1 = ri(rng, -6, 6), y1 = ri(rng, -6, 6), x2 = x1 + 2 * ri(rng, 1, 5), y2 = y1 + 2 * ri(rng, 1, 5)
    const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2
    return mcq(rng, `The circle has diameter endpoints (${x1}, ${y1}) and (${x2}, ${y2}). Its centre is:`,
      `(${cx}, ${cy})`, [`(${x1 + x2}, ${y1 + y2})`, `(${x2 - x1}, ${y2 - y1})`, `(${cx + 1}, ${cy})`],
      `Centre = midpoint of diameter = (${cx}, ${cy}).`)
  }
  const r = ri(rng, 2, 9)
  return mcq(rng, `If the line y = x + k touches the circle x² + y² = ${r * r}, then k² equals:`,
    2 * r * r, [r * r, 4 * r * r, r * r / 2],
    `Tangency: distance from centre (0,0) to x − y + k = 0 equals r → |k|/√2 = r → k² = 2r² = ${2 * r * r}.`)
}

// ---------------- PARABOLA ----------------
const parabola = (rng: RNG) => {
  const a = ri(rng, 1, 15)
  const v = ri(rng, 1, 10)
  const vertical = chance(rng, 0.5)
  const eq = vertical ? `y² = ${4 * a}x` : `x² = ${4 * a}y`
  if (v === 1) {
    const focus = vertical ? `(${a}, 0)` : `(0, ${a})`
    return mcq(rng, `The focus of the parabola ${eq} is:`,
      focus, [vertical ? `(−${a}, 0)` : `(0, −${a})`, vertical ? `(${2 * a}, 0)` : `(0, ${2 * a})`, vertical ? `(0, ${a})` : `(${a}, 0)`],
      `${eq} is ${vertical ? 'y² = 4ax' : 'x² = 4ay'} with a = ${a} → focus ${focus}.`)
  }
  if (v === 2) {
    const dir = vertical ? `x = −${a}` : `y = −${a}`
    return mcq(rng, `The directrix of the parabola ${eq} is:`,
      dir, [vertical ? `x = ${a}` : `y = ${a}`, vertical ? `y = −${a}` : `x = −${a}`, vertical ? `x = −${2 * a}` : `y = −${2 * a}`],
      `Directrix of ${vertical ? 'y² = 4ax is x = −a' : 'x² = 4ay is y = −a'} → ${dir}.`)
  }
  if (v === 3) {
    return mcq(rng, `The length of the latus rectum of the parabola ${eq} is:`,
      4 * a, [a, 2 * a, 8 * a],
      `Latus rectum = 4a = ${4 * a}.`)
  }
  if (v === 4) {
    return mcq(rng, `If the focus of the parabola y² = 4ax is (${a}, 0), the equation of the parabola is:`,
      `y² = ${4 * a}x`, [`y² = ${a}x`, `x² = ${4 * a}y`, `y² = ${2 * a}x`],
      `Focus (a, 0) → a = ${a} → y² = ${4 * a}x.`)
  }
  if (v === 5) {
    const t = ri(rng, 1, 5)
    const pt = vertical ? `(${a * t * t}, ${2 * a * t})` : `(${2 * a * t}, ${a * t * t})`
    return mcq(rng, `The focal distance of the point ${pt} on the parabola ${eq} is:`,
      a * (t * t + 1), [a * t * t, a * (t * t + 2), a * (t + 1) * (t + 1)],
      `Focal distance = ${vertical ? 'x₁' : 'y₁'} + a = ${a * t * t} + ${a} = ${a * (t * t + 1)}.`)
  }
  if (v === 6) {
    const ends = vertical ? `(${a}, ${2 * a}) and (${a}, −${2 * a})` : `(${2 * a}, ${a}) and (−${2 * a}, ${a})`
    const wrongs = vertical
      ? [`(${a}, ${a}) and (${a}, −${a})`, `(${2 * a}, ${2 * a}) and (${2 * a}, −${2 * a})`, `(−${a}, ${2 * a}) and (−${a}, −${2 * a})`]
      : [`(${a}, ${a}) and (−${a}, ${a})`, `(${2 * a}, ${2 * a}) and (−${2 * a}, ${2 * a})`, `(${2 * a}, −${a}) and (−${2 * a}, −${a})`]
    return mcq(rng, `The endpoints of the latus rectum of the parabola ${eq} are:`,
      ends, wrongs,
      `The latus rectum passes through the focus ${vertical ? `(${a}, 0)` : `(0, ${a})`} perpendicular to the axis, with half-length 2a = ${2 * a} → ${ends}.`)
  }
  if (v === 7) {
    const m = ri(rng, 1, 6)
    return mcq(rng, `If the line y = ${m}x + c touches the parabola y² = ${4 * a}x, then c equals:`,
      frac(a, m), [frac(a, m + 1), frac(a + 1, m), frac(3 * a, m)],
      `Tangency condition for y² = 4ax: c = a/m = ${a}/${m} = ${frac(a, m)}.`)
  }
  if (v === 8) {
    const t = ri(rng, 1, 5)
    const correct = vertical ? `(${a * t * t}, ${2 * a * t})` : `(${2 * a * t}, ${a * t * t})`
    const wrongs = vertical
      ? [`(${a * t * t}, ${a * t})`, `(${a * t * t}, ${4 * a * t})`, `(${2 * a * t * t}, ${2 * a * t})`]
      : [`(${a * t}, ${a * t * t})`, `(${4 * a * t}, ${a * t * t})`, `(${2 * a * t}, ${2 * a * t * t})`]
    return mcq(rng, `Which of these points lies on the parabola ${eq}?`,
      correct, wrongs,
      `Parametric point: ${vertical ? '(at², 2at)' : '(2at, at²)'} with t = ${t} → ${correct}; substituting the others fails ${eq}.`)
  }
  if (v === 9) {
    const dir = vertical ? `x = −${a}` : `y = −${a}`
    const wrongs = vertical
      ? [`x² = ${4 * a}y`, `y² = ${2 * a}x`, `y² = ${8 * a}x`]
      : [`y² = ${4 * a}x`, `x² = ${2 * a}y`, `x² = ${8 * a}y`]
    return mcq(rng, `The directrix of a parabola with vertex at the origin is ${dir}. Its equation is:`,
      eq, wrongs,
      `Directrix ${dir} → a = ${a}, axis along the ${vertical ? 'x' : 'y'}-axis → ${eq}.`)
  }
  const t = ri(rng, 1, 5)
  const ts = t === 1 ? '' : `${t}`
  const at2 = a * t * t
  const w3 = at2 === 1 ? (vertical ? `${ts}y = x + 2` : `${ts}x = y + 2`) : (vertical ? `${ts}y = ${at2}x + 1` : `${ts}x = ${at2}y + 1`)
  const correct = vertical ? `${ts}y = x + ${at2}` : `${ts}x = y + ${at2}`
  const wrongs = vertical
    ? [`${ts}y = x − ${at2}`, `${ts}x = y + ${at2}`, w3]
    : [`${ts}x = y − ${at2}`, `${ts}y = x + ${at2}`, w3]
  const pt = vertical ? `(${a * t * t}, ${2 * a * t})` : `(${2 * a * t}, ${a * t * t})`
  return mcq(rng, `The equation of the tangent to the parabola ${eq} at the point ${pt} is:`,
    correct, wrongs,
    `Tangent at parameter t: ${vertical ? 'ty = x + at²' : 'tx = y + at²'} with a = ${a}, t = ${t} → ${correct}.`, 'Hard')
}

// ---------------- ELLIPSE ----------------
const ellipse = (rng: RNG) => {
  const [a, b, c] = pick(rng, ELLIPSE_AB)
  const v = ri(rng, 1, 10)
  if (v === 1) {
    return mcq(rng, `The eccentricity of the ellipse x²/${a * a} + y²/${b * b} = 1 is:`,
      frac(c, a), [frac(b, a), frac(c, b), frac(a, c)],
      `c = √(a² − b²) = √(${a * a} − ${b * b}) = ${c}; e = c/a = ${frac(c, a)}.`)
  }
  if (v === 2) {
    return mcq(rng, `The foci of the ellipse x²/${a * a} + y²/${b * b} = 1 are:`,
      `(±${c}, 0)`, [`(0, ±${c})`, `(±${a}, 0)`, `(±${b}, 0)`],
      `a > b → major axis along x; c = √(${a * a} − ${b * b}) = ${c} → foci (±${c}, 0).`)
  }
  if (v === 3) {
    return mcq(rng, `The length of the latus rectum of the ellipse x²/${a * a} + y²/${b * b} = 1 is:`,
      frac(2 * b * b, a), [frac(2 * a * a, b), frac(b * b, a), frac(2 * b, a)],
      `LR = 2b²/a = 2·${b * b}/${a} = ${frac(2 * b * b, a)}.`)
  }
  if (v === 4) {
    return mcq(rng, `The length of the major axis of the ellipse x²/${a * a} + y²/${b * b} = 1 is:`,
      2 * a, [2 * b, a, a + b],
      `Major axis = 2a = ${2 * a} (a = ${a} > b = ${b}).`)
  }
  const vert = chance(rng, 0.5)
  const eq = vert ? `x²/${b * b} + y²/${a * a} = 1` : `x²/${a * a} + y²/${b * b} = 1`
  if (v === 5) {
    return mcq(rng, `The length of the minor axis of the ellipse ${eq} is:`,
      2 * b, [2 * a, b, a + b],
      `a = ${a} > b = ${b} → minor axis = 2b = ${2 * b}.`)
  }
  if (v === 6) {
    return mcq(rng, `For any point P on the ellipse ${eq}, the sum of its distances from the two foci is:`,
      2 * a, [2 * b, 2 * c, a],
      `Defining property: PF₁ + PF₂ = 2a = ${2 * a}.`)
  }
  if (v === 7) {
    return mcq(rng, `An ellipse centred at the origin has semi-major axis ${a} along the x-axis and eccentricity ${frac(c, a)}. Its equation is:`,
      `x²/${a * a} + y²/${b * b} = 1`,
      [`x²/${b * b} + y²/${a * a} = 1`, `x²/${a * a} − y²/${b * b} = 1`, `x²/${a * a} + y²/${c * c} = 1`],
      `c = ae = ${a}·${frac(c, a)} = ${c}; b² = a² − c² = ${a * a} − ${c * c} = ${b * b} → x²/${a * a} + y²/${b * b} = 1.`)
  }
  if (v === 8) {
    return mcq(rng, `The distance between the foci of the ellipse ${eq} is:`,
      2 * c, [2 * a, 2 * b, c],
      `c = √(a² − b²) = √(${a * a} − ${b * b}) = ${c}; distance = 2c = ${2 * c}.`)
  }
  if (v === 9) {
    const dr = vert ? `y = ±${frac(a * a, c)}` : `x = ±${frac(a * a, c)}`
    const wrongs = vert
      ? [`y = ±${a}`, `y = ±${frac(a * a, b)}`, `x = ±${frac(a * a, c)}`]
      : [`x = ±${a}`, `x = ±${frac(a * a, b)}`, `y = ±${frac(a * a, c)}`]
    return mcq(rng, `The equations of the directrices of the ellipse ${eq} are:`,
      dr, wrongs,
      `Directrices: ${vert ? 'y' : 'x'} = ±a/e = ±a²/c = ±${a * a}/${c} = ±${frac(a * a, c)}.`)
  }
  return mcq(rng, `The length of the latus rectum of the ellipse ${eq} is:`,
    frac(2 * b * b, a), [frac(2 * a * a, b), frac(b * b, a), frac(2 * b, a)],
    `LR = 2b²/a = 2·${b * b}/${a} = ${frac(2 * b * b, a)} (a = ${a} is the semi-major axis).`)
}

// ---------------- HYPERBOLA ----------------
const hyperbola = (rng: RNG) => {
  const base = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29]]
  const pairs = [...base,
    ...base.map(([a, b, c]) => [2 * a, 2 * b, 2 * c]),
    ...base.map(([a, b, c]) => [3 * a, 3 * b, 3 * c]),
    [9, 40, 41], [40, 9, 41], [12, 35, 37], [35, 12, 37], [11, 60, 61], [60, 11, 61],
    [28, 45, 53], [45, 28, 53], [33, 56, 65], [56, 33, 65], [16, 63, 65], [63, 16, 65],
    [48, 55, 73], [55, 48, 73], [13, 84, 85], [84, 13, 85], [36, 77, 85], [77, 36, 85],
    [39, 80, 89], [80, 39, 89], [65, 72, 97], [72, 65, 97]]
  const [a, b, c] = pick(rng, pairs)
  const v = ri(rng, 1, 12)
  if (v === 1) {
    return mcq(rng, `The eccentricity of the hyperbola x²/${a * a} − y²/${b * b} = 1 is:`,
      frac(c, a), [frac(c, b), frac(a, c), frac(b, a)],
      `c = √(a² + b²) = √(${a * a} + ${b * b}) = ${c}; e = c/a = ${frac(c, a)} (> 1 ✓).`)
  }
  if (v === 2) {
    return mcq(rng, `The equations of the asymptotes of x²/${a * a} − y²/${b * b} = 1 are:`,
      `y = ±(${b}/${a})x`, [`y = ±(${a}/${b})x`, `y = ±${b}x`, `x = ±${a}`],
      `Asymptotes: y = ±(b/a)x = ±(${b}/${a})x.`)
  }
  if (v === 3) {
    return mcq(rng, `The length of the latus rectum of the hyperbola x²/${a * a} − y²/${b * b} = 1 is:`,
      frac(2 * b * b, a), [frac(2 * a * a, b), frac(b * b, a), frac(2 * c, a)],
      `LR = 2b²/a = ${frac(2 * b * b, a)}.`)
  }
  const eq = `x²/${a * a} − y²/${b * b} = 1`
  if (v === 4) {
    return mcq(rng, `The foci of the hyperbola ${eq} are:`,
      `(±${c}, 0)`, [`(0, ±${c})`, `(±${a}, 0)`, `(±${b}, 0)`],
      `c = √(a² + b²) = √(${a * a} + ${b * b}) = ${c}; transverse axis along x → foci (±${c}, 0).`)
  }
  if (v === 5) {
    return mcq(rng, `The equations of the directrices of the hyperbola ${eq} are:`,
      `x = ±${frac(a * a, c)}`, [`x = ±${frac(c, a)}`, `x = ±${frac(a * a, b)}`, `y = ±${frac(a * a, c)}`],
      `Directrices: x = ±a/e = ±a²/c = ±${a * a}/${c} = ±${frac(a * a, c)}.`)
  }
  if (v === 6) {
    return mcq(rng, `For any point P on the hyperbola ${eq}, the absolute difference of its distances from the two foci is:`,
      2 * a, [2 * b, 2 * c, a],
      `Defining property: |PF₁ − PF₂| = 2a = ${2 * a}.`)
  }
  if (v === 7) {
    const k = ri(rng, 2, 20)
    const form = ri(rng, 1, 3)
    if (form === 1) {
      return mcq(rng, `The eccentricity of the rectangular hyperbola xy = ${k * k} is:`,
        '√2', ['2', '1/√2', '1'],
        `xy = c² is a rectangular hyperbola (asymptotes at right angles) → e = √2, independent of c.`)
    }
    if (form === 2) {
      return mcq(rng, `The asymptotes of the hyperbola xy = ${k * k} are:`,
        'x = 0 and y = 0', ['y = ±x', `x = ±${k}`, `y = ±${k}`],
        `xy = c² approaches the coordinate axes → asymptotes x = 0 and y = 0.`)
    }
    return mcq(rng, `The eccentricity of the hyperbola x² − y² = ${k * k} is:`,
      '√2', ['2', '1/√2', '1'],
      `a = b = ${k} → e = √(1 + b²/a²) = √2 (rectangular hyperbola).`)
  }
  if (v === 8) {
    return mcq(rng, `The vertices of the hyperbola ${eq} are:`,
      `(±${a}, 0)`, [`(0, ±${a})`, `(±${b}, 0)`, `(±${c}, 0)`],
      `Vertices lie on the transverse axis at distance a = ${a} from the centre → (±${a}, 0).`)
  }
  if (v === 9) {
    return mcq(rng, `The length of the transverse axis of the hyperbola ${eq} is:`,
      2 * a, [2 * b, a, 2 * c],
      `Transverse axis = 2a = ${2 * a}.`)
  }
  if (v === 10) {
    return mcq(rng, `The length of the conjugate axis of the hyperbola ${eq} is:`,
      2 * b, [2 * a, b, 2 * c],
      `Conjugate axis = 2b = ${2 * b}.`)
  }
  if (v === 11) {
    return mcq(rng, `The distance between the foci of the hyperbola ${eq} is:`,
      2 * c, [2 * a, 2 * b, c],
      `c = √(a² + b²) = ${c}; distance between foci = 2c = ${2 * c}.`)
  }
  return mcq(rng, `The length of the latus rectum of the conjugate hyperbola y²/${b * b} − x²/${a * a} = 1 is:`,
    frac(2 * a * a, b), [frac(2 * b * b, a), frac(a * a, b), frac(2 * a, b)],
    `For the conjugate hyperbola the roles swap: LR = 2a²/b = 2·${a * a}/${b} = ${frac(2 * a * a, b)}.`)
}

// ---------------- LIMITS ----------------
const limits = (rng: RNG) => {
  const v = ri(rng, 1, 7)
  if (v === 1) {
    const a = ri(rng, 2, 12)
    return mcq(rng, `lim(x→${a}) (x² − ${a * a})/(x − ${a}) equals:`,
      2 * a, [a, a * a, 0],
      `Factor: (x − ${a})(x + ${a})/(x − ${a}) = x + ${a} → limit = ${2 * a}.`)
  }
  if (v === 2) {
    const a = ri(rng, 2, 9), b = ri(rng, 2, 9)
    return mcq(rng, `lim(x→0) sin(${a}x)/(${b}x) equals:`,
      frac(a, b), [frac(b, a), a * b, 1],
      `sin(ax)/(bx) = (a/b)·[sin(ax)/(ax)] → a/b = ${frac(a, b)}.`)
  }
  if (v === 3) {
    const a = ri(rng, 1, 6)
    return mcq(rng, `lim(x→0) (1 − cos(${a === 1 ? '' : a}x))/x² equals:`,
      frac(a * a, 2), [a, a * a, frac(a, 2)],
      `1 − cos(ax) ≈ (ax)²/2 → limit = a²/2 = ${frac(a * a, 2)}.`)
  }
  if (v === 4) {
    const a = ri(rng, 2, 9), b = ri(rng, 2, 9)
    return mcq(rng, `lim(x→0) tan(${a}x)/sin(${b}x) equals:`,
      frac(a, b), [frac(b, a), 1, a * b],
      `tan(ax) ~ ax, sin(bx) ~ bx → limit = a/b = ${frac(a, b)}.`)
  }
  if (v === 5) {
    const k = ri(rng, 2, 9)
    return mcq(rng, `lim(x→0) (e^(${k}x) − 1)/x equals:`,
      k, [1, k * k, frac(1, k)],
      `Standard limit (e^t − 1)/t → 1 with t = ${k}x → answer ${k}.`)
  }
  if (v === 6) {
    const a = ri(rng, 2, 9), b = ri(rng, 2, 9), c = ri(rng, 1, 9), d = ri(rng, 1, 9)
    return mcq(rng, `lim(x→∞) (${a}x² + ${c}x + 1)/(${b}x² + ${d}) equals:`,
      frac(a, b), [0, '∞', frac(c, d)],
      `Same degree → ratio of leading coefficients = ${frac(a, b)}.`)
  }
  const n = ri(rng, 2, 5), a = ri(rng, 1, 3)
  const val = n * a ** (n - 1)
  return mcq(rng, `lim(x→${a}) (x^${n} − ${a ** n})/(x − ${a}) equals:`,
    val, [a ** n, n * a ** n, a ** (n - 1)],
    `Standard result: n·a^(n−1) = ${n}·${a}^${n - 1} = ${val}.`)
}

// ---------------- CONTINUITY ----------------
const continuity = (rng: RNG) => {
  const v = ri(rng, 1, 9)
  if (v === 1) {
    const a = ri(rng, 2, 9)
    return mcq(rng, `f(x) = (x² − ${a * a})/(x − ${a}) for x ≠ ${a}, and f(${a}) = k. If f is continuous at x = ${a}, then k equals:`,
      2 * a, [a, 0, a * a],
      `Continuity needs k = lim(x→${a}) (x + ${a}) = ${2 * a}.`)
  }
  if (v === 2) {
    const a = ri(rng, -6, 6)
    const term = a < 0 ? `|x + ${-a}|` : a === 0 ? '|x|' : `|x − ${a}|`
    return mcq(rng, `The function f(x) = ${term} is not differentiable at:`,
      `x = ${a}`, [`x = ${a + 1}`, `x = ${a - 1}`, 'Nowhere — it is differentiable everywhere'],
      `|x − a| has a corner at x = a = ${a}; continuous everywhere but not differentiable there.`)
  }
  if (v === 3) {
    const c = ri(rng, 1, 4), b = ri(rng, 1, 9)
    const a = (c * c + b) / c
    if (!Number.isInteger(a)) return continuity(rng)
    return mcq(rng, `f(x) = ax − ${b} for x < ${c}, and f(x) = x² for x ≥ ${c}. The value of a that makes f continuous at x = ${c} is:`,
      a, [a + 1, c, frac(c * c, a)],
      `Left limit = a·${c} − ${b}; right value = ${c}² = ${c * c}. Equate: ${c}a = ${c * c + b} → a = ${a}.`, 'Hard')
  }
  if (v === 4) {
    const m = ri(rng, 2, 6), n = pick(rng, [1, 2, 3].filter(x => x !== m))
    const b = ri(rng, 1, 9), c = ri(rng, 2, 6)
    const k = (m - n) * c + b
    return mcq(rng, `f(x) = ${m}x + ${b} for x < ${c}, and f(x) = ${n}x + k for x ≥ ${c}. The value of k that makes f continuous at x = ${c} is:`,
      k, [k + c, m * c + b, k - c],
      `Left limit = ${m}·${c} + ${b} = ${m * c + b}; right value = ${n}·${c} + k. Equate: k = ${m * c + b} − ${n * c} = ${k}.`, 'Hard')
  }
  if (v === 5) {
    const c = ri(rng, 2, 6), j = ri(rng, 1, 4), a = c * j
    const k = c + j
    return mcq(rng, `f(x) = x² + ${a} for x < ${c}, and f(x) = kx for x ≥ ${c}. The value of k that makes f continuous at x = ${c} is:`,
      k, [c * c + a, k + 1, c],
      `Left limit = ${c}² + ${a} = ${c * c + a}; right value = ${c}k → k = ${c * c + a}/${c} = ${k}.`, 'Hard')
  }
  if (v === 6) {
    let r1 = ri(rng, -5, 5), r2 = ri(rng, -5, 6)
    if (r1 === r2) return continuity(rng)
    if (r1 > r2) { const t = r1; r1 = r2; r2 = t }
    const p = ri(rng, 1, 9)
    if (p === -r1 || p === -r2) return continuity(rng)
    const fac = (r: number) => r < 0 ? `(x + ${-r})` : `(x − ${r})`
    return mcq(rng, `The function f(x) = (x + ${p})/(${fac(r1)}${fac(r2)}) is discontinuous at:`,
      `x = ${r1} and x = ${r2}`, [`x = ${r1} only`, `x = ${r2} only`, `x = ${-p}`],
      `The denominator vanishes at x = ${r1} and x = ${r2}; the numerator x + ${p} cancels neither factor → discontinuities at both.`)
  }
  if (v === 7) {
    const a = ri(rng, -6, 6)
    const abs = (t: number) => t < 0 ? `|x + ${-t}|` : t === 0 ? '|x|' : `|x − ${t}|`
    if (chance(rng, 0.5)) {
      let b = ri(rng, -6, 6)
      if (b === a) b = a + 1
      return mcq(rng, `The function f(x) = ${abs(a)} + ${abs(b)} fails to be differentiable at exactly how many points?`,
        '2', ['1', '0', '3'],
        `Corners occur where each modulus vanishes: x = ${a} and x = ${b} → 2 points (continuous everywhere).`)
    }
    return mcq(rng, `The function f(x) = ${abs(a)} + ${ri(rng, 1, 9)} is not differentiable at exactly how many points?`,
      '1', ['2', '0', '3'],
      `A single corner at x = ${a}; adding a constant does not change differentiability → 1 point.`)
  }
  if (v === 8) {
    if (chance(rng, 0.5)) {
      const a = ri(rng, 2, 9)
      const w2 = a - 1 === 1 ? 'x = n, n ∈ ℤ' : `x = ${a - 1}n, n ∈ ℤ`
      return mcq(rng, `If [·] denotes the greatest integer function, f(x) = [x/${a}] is discontinuous at:`,
        `x = ${a}n, n ∈ ℤ`, [`x = ${a + 1}n, n ∈ ℤ`, w2, 'nowhere — it is continuous everywhere'],
        `[x/${a}] jumps whenever x/${a} crosses an integer, i.e. at multiples of ${a}.`)
    }
    const n = ri(rng, 2, 20)
    return mcq(rng, `If [x] denotes the greatest integer ≤ x, then lim(x→${n}⁻) [x] equals:`,
      n - 1, [n, n + 1, 0],
      `Just left of the integer ${n}, [x] = ${n - 1} (the right limit would be ${n}).`)
  }
  const a = ri(rng, 2, 9)
  const form = ri(rng, 1, 4)
  if (form === 1) {
    return mcq(rng, `f(x) = sin(${a}x)/x for x ≠ 0 and f(0) = k. If f is continuous at x = 0, then k equals:`,
      a, [1, 0, a * a],
      `lim(x→0) sin(${a}x)/x = ${a}·lim sin(${a}x)/(${a}x) = ${a} → k = ${a}.`)
  }
  if (form === 2) {
    return mcq(rng, `f(x) = tan(${a}x)/x for x ≠ 0 and f(0) = k. If f is continuous at x = 0, then k equals:`,
      a, [1, 0, a * a],
      `lim(x→0) tan(${a}x)/x = ${a} → k = ${a}.`)
  }
  if (form === 3) {
    return mcq(rng, `f(x) = (e^(${a}x) − 1)/x for x ≠ 0 and f(0) = k. If f is continuous at x = 0, then k equals:`,
      a, [1, 0, a * a],
      `Standard limit (e^t − 1)/t → 1 with t = ${a}x → k = ${a}.`)
  }
  return mcq(rng, `f(x) = (1 − cos(${a}x))/x² for x ≠ 0 and f(0) = k. If f is continuous at x = 0, then k equals:`,
    frac(a * a, 2), [frac(a, 2), a * a, frac(a * a, 4)],
    `1 − cos(${a}x) ≈ (${a}x)²/2 → limit = ${a}²/2 = ${frac(a * a, 2)} → k = ${frac(a * a, 2)}.`, 'Hard')
}

// ---------------- DIFFERENTIATION ----------------
const differentiation = (rng: RNG) => {
  const v = ri(rng, 1, 7)
  if (v === 1) {
    const a = ri(rng, 2, 6), b = ri(rng, 1, 9), c = ri(rng, 1, 9), x = ri(rng, 1, 4)
    const val = 2 * a * x + b
    return mcq(rng, `If y = ${a}x² + ${b}x + ${c}, then dy/dx at x = ${x} is:`,
      val, [2 * a * x, a * x + b, val + c],
      `dy/dx = ${2 * a}x + ${b}; at x = ${x}: ${2 * a}·${x} + ${b} = ${val}.`)
  }
  if (v === 2) {
    const a = ri(rng, 2, 6), n = ri(rng, 2, 5)
    return mcq(rng, `d/dx [sin(${a}x)] equals:`,
      `${a}cos(${a}x)`, [`cos(${a}x)`, `−${a}cos(${a}x)`, `${a}sin(${a}x)`],
      `Chain rule: d/dx sin(ax) = a·cos(ax).`)
  }
  if (v === 3) {
    const a = ri(rng, 2, 6), n = ri(rng, 2, 4), x = ri(rng, 0, 2)
    const inner = a * x + 1
    const val = n * a * inner ** (n - 1)
    return mcq(rng, `If y = (${a}x + 1)^${n}, then dy/dx at x = ${x} is:`,
      val, [n * inner ** (n - 1), a * inner ** n, val / a],
      `dy/dx = ${n}·${a}·(${a}x + 1)^${n - 1}; at x = ${x}, inner = ${inner} → ${n * a}·${inner ** (n - 1)} = ${val}.`)
  }
  if (v === 4) {
    const a = ri(rng, 2, 7)
    return mcq(rng, `d/dx [e^(${a}x)] equals:`,
      `${a}e^(${a}x)`, [`e^(${a}x)`, `${a}x·e^(${a}x − 1)`, `e^(${a}x)/${a}`],
      `d/dx e^(ax) = a·e^(ax).`)
  }
  if (v === 5) {
    const n = ri(rng, 2, 6), x = ri(rng, 1, 3)
    const val = (n + 1) * x ** n - n * x ** (n - 1)
    return mcq(rng, `If y = x^${n + 1} − x^${n}, then dy/dx at x = ${x} is:`,
      val, [(n + 1) * x ** n, n * x ** (n - 1), val + 1],
      `dy/dx = ${n + 1}x^${n} − ${n}x^${n - 1}; at x = ${x}: ${val}.`)
  }
  if (v === 6) {
    const a = ri(rng, 2, 5)
    return mcq(rng, `d/dx [tan(${a === 1 ? '' : a}x)] at x = 0 equals:`,
      a, [1, 0, a * a],
      `d/dx tan(ax) = a·sec²(ax); sec²0 = 1 → ${a}.`)
  }
  const x = ri(rng, 1, 4)
  const val = frac(1, (x + 1) ** 2)
  return mcq(rng, `If y = x/(x + 1), then dy/dx at x = ${x} is:`,
    val, [frac(1, x + 1), frac(x, (x + 1) ** 2), frac(-1, (x + 1) ** 2)],
    `Quotient rule: dy/dx = [(x+1) − x]/(x+1)² = 1/(x+1)² = ${val}.`)
}

// ---------------- APPLICATION OF DERIVATIVES ----------------
const applicationDerivatives = (rng: RNG) => {
  const v = ri(rng, 1, 15)
  if (v === 1) {
    const b = 2 * ri(rng, 1, 8), c = ri(rng, 1, 15)
    const xmax = b / 2, vmax = c + b * b / 4
    return mcq(rng, `The maximum value of f(x) = ${c} + ${b}x − x² is:`,
      vmax, [c, xmax, vmax + 1],
      `f′(x) = ${b} − 2x = 0 → x = ${xmax}; f(${xmax}) = ${c} + ${b * xmax} − ${xmax * xmax} = ${vmax} (f″ = −2 < 0 → maximum).`)
  }
  if (v === 2) {
    const a = ri(rng, 1, 5)
    return mcq(rng, `The local minimum value of f(x) = x³ − ${3 * a * a}x is:`,
      -2 * a ** 3, [2 * a ** 3, 0, -(a ** 3)],
      `f′ = 3x² − ${3 * a * a} = 0 → x = ±${a}; f″ = 6x > 0 at x = ${a} → min f(${a}) = ${a ** 3} − ${3 * a * a}·${a} = ${-2 * a ** 3}.`)
  }
  if (v === 3) {
    const a = ri(rng, 1, 6), x = ri(rng, 1, 5)
    const m = 2 * x - a
    return mcq(rng, `The slope of the tangent to y = x² − ${a}x at x = ${x} is:`,
      m, [x * x - a * x, 2 * x, m + a],
      `dy/dx = 2x − ${a}; at x = ${x} → ${m}.`)
  }
  if (v === 4) {
    const x = ri(rng, 1, 4)
    const m = 2 * x
    return mcq(rng, `The slope of the normal to the curve y = x² at x = ${x} is:`,
      frac(-1, m), [m, frac(1, m), -m],
      `Tangent slope = 2x = ${m}; normal slope = −1/${m} = ${frac(-1, m)}.`)
  }
  if (v === 5) {
    const b = 2 * ri(rng, 1, 6)
    return mcq(rng, `f(x) = x² − ${b}x is strictly increasing for:`,
      `x > ${b / 2}`, [`x < ${b / 2}`, `x > ${b}`, 'all real x'],
      `f′(x) = 2x − ${b} > 0 → x > ${b / 2}.`)
  }
  if (v === 6) {
    const a = ri(rng, 1, 4), x = ri(rng, 1, 3)
    const m = 3 * x * x - a
    const y = x ** 3 - a * x
    const c = y - m * x
    return mcq(rng, `The equation of the tangent to y = x³ − ${a}x at x = ${x} is:`,
      `y = ${m}x ${c >= 0 ? '+ ' + c : '− ' + (-c)}`,
      [`y = ${m}x ${c >= 0 ? '− ' + c : '+ ' + (-c)}`, `y = ${3 * x * x}x + ${y}`, `y = ${m + 1}x ${c >= 0 ? '+ ' + c : '− ' + (-c)}`],
      `Point (${x}, ${y}); slope = 3x² − ${a} = ${m}; tangent y − ${y} = ${m}(x − ${x}) → y = ${m}x ${c >= 0 ? '+ ' + c : '− ' + (-c)}.`, 'Hard')
  }
  if (v === 7) {
    const p = ri(rng, -4, 4), d = ri(rng, 1, 3), q = p + 2 * d
    const fp = p ** 3 + 3 * d * p * p
    const fq = (p + 2 * d) ** 2 * (p - d)
    const b2 = 3 * (p + d), c1 = 3 * p * (p + 2 * d)
    const fstr = `x³${b2 === 0 ? '' : b2 > 0 ? ` − ${b2}x²` : ` + ${-b2}x²`}${c1 === 0 ? '' : c1 > 0 ? ` + ${c1}x` : ` − ${-c1}x`}`
    const isMax = chance(rng, 0.5)
    const val = isMax ? fp : fq
    const wrongs = isMax ? [disp(fq), disp(fp + 3 * d), disp(fp - 3 * d)] : [disp(fp), disp(fq + 3 * d), disp(fq - 3 * d)]
    return mcq(rng, `The local ${isMax ? 'maximum' : 'minimum'} value of f(x) = ${fstr} is:`,
      disp(val), wrongs,
      `f′(x) = 3·${xfac(p)}·${xfac(q)} → critical points ${disp(p)}, ${disp(q)}. f″ changes sign: local max at x = ${disp(p)} (value ${disp(fp)}), local min at x = ${disp(q)} (value ${disp(fq)}).`, 'Hard')
  }
  if (v === 8) {
    const a = ri(rng, 1, 9)
    const incr = chance(rng, 0.5)
    const b = 3 * a * a
    if (incr) {
      return mcq(rng, `f(x) = x³ − ${b}x is strictly increasing for:`,
        `x < −${a} or x > ${a}`, [`−${a} < x < ${a}`, `x > ${a} only`, 'all real x'],
        `f′(x) = 3x² − ${b} = 3(x − ${a})(x + ${a}) > 0 outside the roots → x < −${a} or x > ${a}.`)
    }
    return mcq(rng, `f(x) = x³ − ${b}x is strictly decreasing for:`,
      `−${a} < x < ${a}`, [`x < −${a} or x > ${a}`, `x > ${a}`, `x < −${a}`],
      `f′(x) = 3(x − ${a})(x + ${a}) < 0 between the roots → −${a} < x < ${a}.`)
  }
  if (v === 9) {
    const r = ri(rng, 2, 12), k = ri(rng, 1, 5)
    return mcq(rng, `The radius of a circle increases at ${k} cm/s. When the radius is ${r} cm, the area increases at:`,
      `${2 * r * k}π cm²/s`, [`${r * k}π cm²/s`, `${2 * r * k + 2 * k}π cm²/s`, `${4 * r * k}π cm²/s`],
      `A = πr² → dA/dt = 2πr·dr/dt = 2π·${r}·${k} = ${2 * r * k}π cm²/s.`)
  }
  if (v === 10) {
    const a = ri(rng, 2, 10), k = ri(rng, 1, 5)
    const val = 3 * a * a * k
    return mcq(rng, `The edge of a cube grows at ${k} cm/s. When the edge is ${a} cm, the volume increases at:`,
      val, [a * a * k, ...near(rng, val, 4)],
      `V = x³ → dV/dt = 3x²·dx/dt = 3·${a * a}·${k} = ${val} cm³/s.`)
  }
  if (v === 11) {
    const k = ri(rng, 3, 15)
    return mcq(rng, `A rectangle has perimeter ${4 * k} cm. Its maximum possible area (in cm²) is:`,
      k * k, [k * k + k, k * k - k, 4 * k * k],
      `Sides sum to ${2 * k}; area is maximised by the square ${k}×${k} → ${k * k} cm² (AM–GM).`)
  }
  if (v === 12) {
    const a = ri(rng, 1, 9)
    return mcq(rng, `For f(x) = x³ − ${3 * a}x² + ${3 * a * a}x, the critical point x = ${a} is:`,
      'neither a maximum nor a minimum (point of inflection)',
      ['a local maximum', 'a local minimum', 'a global maximum'],
      `f′(x) = 3(x − ${a})² ≥ 0 never changes sign at x = ${a}; f″(${a}) = 0 → inflection, not an extremum.`)
  }
  if (v === 13) {
    const a = ri(rng, 1, 6), x = ri(rng, 1, 5)
    const m = 2 * x - a
    if (m === 0) return applicationDerivatives(rng)
    return mcq(rng, `The slope of the normal to y = x² − ${a}x at x = ${x} is:`,
      frac(-1, m), [frac(1, m), `${m}`, `${-m}`],
      `Tangent slope = 2x − ${a} = ${m}; normal slope = −1/${m} = ${frac(-1, m)}.`)
  }
  if (v === 14) {
    const a = ri(rng, 1, 6), x = ri(rng, 1, 5)
    const m = 3 * x * x - 2 * a * x
    return mcq(rng, `The slope of the tangent to y = x³ − ${a}x² at x = ${x} is:`,
      m, [3 * x * x, 2 * a * x, m + a],
      `dy/dx = 3x² − ${2 * a}x; at x = ${x}: ${3 * x * x} − ${2 * a * x} = ${m}.`)
  }
  const a = ri(rng, 2, 6), b = ri(rng, 1, 9), x = ri(rng, 1, 5)
  const m = 2 * a * x + b
  return mcq(rng, `The slope of the tangent to y = ${a}x² + ${b}x at x = ${x} is:`,
    m, [2 * a * x, a * x + b, m + b],
    `dy/dx = ${2 * a}x + ${b}; at x = ${x}: ${2 * a * x} + ${b} = ${m}.`)
}

// ---------------- INDEFINITE INTEGRATION ----------------
const indefiniteIntegration = (rng: RNG) => {
  const v = ri(rng, 1, 14)
  if (v === 1) {
    const n = ri(rng, 2, 7)
    return mcq(rng, `∫ x^${n} dx equals:`,
      `x^${n + 1}/${n + 1} + C`, [`${n}x^${n - 1} + C`, `x^${n + 1} + C`, `x^${n - 1}/${n - 1} + C`],
      `Power rule: ∫xⁿ dx = x^(n+1)/(n+1) + C.`)
  }
  if (v === 2) {
    const a = ri(rng, 2, 6)
    return mcq(rng, `∫ sin(${a}x) dx equals:`,
      `−cos(${a}x)/${a} + C`, [`cos(${a}x)/${a} + C`, `−${a}cos(${a}x) + C`, `−sin(${a}x)/${a} + C`],
      `∫sin(ax) dx = −cos(ax)/a + C.`)
  }
  if (v === 3) {
    const a = ri(rng, 2, 6)
    return mcq(rng, `∫ e^(${a}x) dx equals:`,
      `e^(${a}x)/${a} + C`, [`${a}e^(${a}x) + C`, `e^(${a}x) + C`, `e^(${a}x)/x + C`],
      `∫e^(ax) dx = e^(ax)/a + C.`)
  }
  if (v === 4) {
    const a = ri(rng, 2, 5), b = ri(rng, 1, 6)
    return mcq(rng, `∫ (${a}x + ${b}) dx equals:`,
      `${frac(a, 2)}x² + ${b}x + C`, [`${a}x² + ${b}x + C`, `${a} + C`, `${frac(a, 2)}x² + ${b} + C`],
      `Integrate term by term: ${a}x²/2 + ${b}x + C = ${frac(a, 2)}x² + ${b}x + C.`)
  }
  if (v === 5) {
    const a = ri(rng, 2, 5)
    return mcq(rng, `∫ sec²(${a === 1 ? '' : a}x) dx equals:`,
      `tan(${a === 1 ? '' : a}x)/${a} + C`, [`tan(${a === 1 ? '' : a}x) + C`, `${a}tan(${a === 1 ? '' : a}x) + C`, `−cot(${a === 1 ? '' : a}x)/${a} + C`],
      `∫sec²(ax) dx = tan(ax)/a + C.`)
  }
  if (v === 6) {
    const a = ri(rng, 2, 5), n = ri(rng, 2, 4)
    return mcq(rng, `∫ (${a}x + 1)^${n} dx equals:`,
      `(${a}x + 1)^${n + 1}/${a * (n + 1)} + C`,
      [`(${a}x + 1)^${n + 1}/${n + 1} + C`, `${a}(${a}x + 1)^${n + 1} + C`, `(${a}x + 1)^${n - 1}/${a * (n - 1)} + C`],
      `Substitute u = ${a}x + 1, du = ${a}dx → u^${n + 1}/(${a}·${n + 1}) + C.`, 'Hard')
  }
  if (v === 7) {
    const n = pick(rng, [-2, -3, -4, -5]), m = n + 1
    const correct = m === -1 ? '−1/x + C' : `−x^${m}/${-m} + C`
    const w1 = m === -1 ? '1/x + C' : `x^${m}/${-m} + C`
    return mcq(rng, `∫ x^${n} dx equals:`,
      correct, [w1, `${n}x^${n - 1} + C`, `−x^${n}/${-n} + C`],
      `Power rule with n = ${n}: x^${m}/(${m}) + C = ${correct}.`)
  }
  if (v === 8) {
    const a = ri(rng, 2, 9), n = ri(rng, 1, 8)
    return mcq(rng, `∫ ${a}x^${n} dx equals:`,
      `${ipow(a, n + 1)} + C`, [`${a}x^${n + 1} + C`, `${ipow(a, n)} + C`, `${ipow(a, n + 2)} + C`],
      `∫${a}x^${n} dx = ${a}x^${n + 1}/${n + 1} + C = ${ipow(a, n + 1)} + C.`)
  }
  if (v === 9) {
    const a = ri(rng, 2, 6), b = ri(rng, 1, 9)
    const u = `${a}x + ${b}`
    return mcq(rng, `∫ cos(${u}) dx equals:`,
      `sin(${u})/${a} + C`, [`−sin(${u})/${a} + C`, `${a}sin(${u}) + C`, `sin(${u}) + C`],
      `∫cos(ax+b) dx = sin(ax+b)/a + C with a = ${a}.`)
  }
  if (v === 10) {
    const a = ri(rng, 2, 6), b = ri(rng, 1, 9)
    const u = `${a}x + ${b}`
    return mcq(rng, `∫ sin(${u}) dx equals:`,
      `−cos(${u})/${a} + C`, [`cos(${u})/${a} + C`, `−${a}cos(${u}) + C`, `−sin(${u})/${a} + C`],
      `∫sin(ax+b) dx = −cos(ax+b)/a + C with a = ${a}.`)
  }
  if (v === 11) {
    const a = ri(rng, 2, 6), b = ri(rng, 1, 9)
    const u = `${a}x + ${b}`
    return mcq(rng, `∫ e^(${u}) dx equals:`,
      `e^(${u})/${a} + C`, [`${a}e^(${u}) + C`, `e^(${u}) + C`, `e^(${u})/x + C`],
      `∫e^(ax+b) dx = e^(ax+b)/a + C with a = ${a}.`)
  }
  if (v === 12) {
    const a = ri(rng, 1, 12)
    const inner = chance(rng, 0.5) ? `x + ${a}` : `x − ${a}`
    return mcq(rng, `∫ dx/(${inner}) equals:`,
      `log|${inner}| + C`, [`(${inner})²/2 + C`, `−1/(${inner})² + C`, 'log|x| + C'],
      `∫du/u = log|u| + C with u = ${inner} (du = dx).`)
  }
  if (v === 13) {
    const form = ri(rng, 1, 6)
    if (form === 1) {
      const a = ri(rng, 2, 9)
      return mcq(rng, `∫ dx/(x² + ${a * a}) equals:`,
        `tan⁻¹(x/${a})/${a} + C`, [`tan⁻¹(x/${a}) + C`, `tan⁻¹(x)/${a} + C`, `log|x² + ${a * a}| + C`],
        `Standard form: ∫dx/(x²+a²) = (1/a)tan⁻¹(x/a) + C with a = ${a}.`, 'Hard')
    }
    if (form === 2) {
      const a = ri(rng, 2, 6), b = ri(rng, 1, 9)
      const u = `${a}x + ${b}`
      return mcq(rng, `∫ sec²(${u}) dx equals:`,
        `tan(${u})/${a} + C`, [`tan(${u}) + C`, `${a}tan(${u}) + C`, `−cot(${u})/${a} + C`],
        `∫sec²(ax+b) dx = tan(ax+b)/a + C with a = ${a}.`)
    }
    if (form === 3) {
      const a = ri(rng, 2, 6)
      return mcq(rng, `∫ cosec²(${a}x) dx equals:`,
        `−cot(${a}x)/${a} + C`, [`cot(${a}x)/${a} + C`, `−${a}cot(${a}x) + C`, `−tan(${a}x)/${a} + C`],
        `d/dx cot(ax) = −a·cosec²(ax) → ∫cosec²(ax) dx = −cot(ax)/a + C.`)
    }
    const items: [string, string, string[], string][] = [
      ['∫ dx/(1 + x²) equals:', 'tan⁻¹x + C', ['sin⁻¹x + C', 'log|1 + x²| + C', 'cot⁻¹x + C'], 'Standard integral: ∫dx/(1+x²) = tan⁻¹x + C.'],
      ['∫ dx/√(1 − x²) equals:', 'sin⁻¹x + C', ['cos⁻¹x + C', 'tan⁻¹x + C', 'log|x + √(1 − x²)| + C'], 'Standard integral: ∫dx/√(1−x²) = sin⁻¹x + C. (cos⁻¹x differs by a sign: its derivative is −1/√(1−x²).)'],
      ['∫ sec x tan x dx equals:', 'sec x + C', ['tan x + C', 'sec²x + C', 'cosec x + C'], 'd/dx sec x = sec x tan x.'],
      ['∫ dx/x equals:', 'log|x| + C', ['x²/2 + C', '1/x² + C', '−1/x + C'], 'Standard integral: ∫dx/x = log|x| + C.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol)
  }
  const a = ri(rng, 1, 6), b = ri(rng, 1, 6), c = ri(rng, 1, 9)
  return mcq(rng, `∫ (${a}x² + ${b}x + ${c}) dx equals:`,
    `${ipow(a, 3)} + ${ipow(b, 2)} + ${c}x + C`,
    [`${2 * a}x + ${b} + C`, `${a}x³ + ${b}x² + ${c}x + C`, `${ipow(a, 3)} + ${ipow(b, 2)} + C`],
    `Term by term: ${a}x³/3 + ${b}x²/2 + ${c}x + C = ${ipow(a, 3)} + ${ipow(b, 2)} + ${c}x + C.`)
}

// ---------------- DEFINITE INTEGRATION ----------------
const definiteIntegration = (rng: RNG) => {
  const v = ri(rng, 1, 14)
  if (v === 1) {
    const k = ri(rng, 2, 8), a = ri(rng, 1, 5)
    const val = a * k * k / 2
    return mcq(rng, `∫₀^${k} ${a}x dx equals:`,
      fmt(val), [fmt(a * k), fmt(a * k * k), fmt(val + k)],
      `∫ax dx = ax²/2; from 0 to ${k}: ${a}·${k * k}/2 = ${fmt(val)}.`)
  }
  if (v === 2) {
    const k = ri(rng, 2, 4), n = ri(rng, 2, 3)
    const val = frac(k ** (n + 1) - 1, n + 1)
    return mcq(rng, `∫₁^${k} x^${n} dx equals:`,
      val, [frac(k ** (n + 1), n + 1), frac(k ** n - 1, n), k ** (n + 1) - 1],
      `[x^${n + 1}/${n + 1}]₁^${k} = (${k ** (n + 1)} − 1)/${n + 1} = ${val}.`)
  }
  if (v === 3) {
    const items: [string, string, string[], string][] = [
      ['∫₀^π sin x dx equals:', '2', ['0', '1', 'π'], '[−cos x]₀^π = −(−1) + 1 = 2.'],
      ['∫₀^(π/2) cos x dx equals:', '1', ['0', '2', 'π/2'], '[sin x]₀^(π/2) = 1 − 0 = 1.'],
      ['∫₋ₐ^ₐ x³ dx equals:', '0', ['2a⁴/4', 'a⁴', '2a³'], 'x³ is odd; integral over symmetric interval = 0.'],
      ['∫₋₁^1 (x⁵ + x³ + x) dx equals:', '0', ['2', '6', '1'], 'Every term is odd → integral over [−1, 1] is 0.'],
      ['∫₀^1 e^x dx equals:', 'e − 1', ['e', '1', 'e + 1'], '[e^x]₀^1 = e − 1.'],
      ['∫₀^(π/2) sin x dx equals:', '1', ['0', '2', 'π/2'], '[−cos x]₀^(π/2) = 0 + 1 = 1.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol)
  }
  if (v === 4) {
    const k = 3 * ri(rng, 1, 4)
    const val = k ** 3 / 3
    return mcq(rng, `∫₀^${k} x² dx equals:`,
      val, [k * k, val * 3, k ** 3 / 2],
      `[x³/3]₀^${k} = ${k ** 3}/3 = ${val}.`)
  }
  if (v === 5) {
    const a = ri(rng, 1, 5), b = ri(rng, 1, 9)
    const val = a * 2 + b * 2
    return mcq(rng, `∫₀² (${a}x + ${b}) dx equals:`,
      val, [2 * a + b, val / 2, val + 2],
      `[${frac(a, 2)}x² + ${b}x]₀² = ${2 * a} + ${2 * b} = ${val}.`)
  }
  if (v === 6) {
    const n = ri(rng, 2, 6)
    return mcq(rng, `If ∫₀^${n} f(x) dx = ${n * n}, then ∫₀^${n} [f(x) + 2] dx equals:`,
      n * n + 2 * n, [n * n, n * n + 2, n * n * 2],
      `Linearity: ∫f + ∫2 = ${n * n} + 2·${n} = ${n * n + 2 * n}.`)
  }
  if (v === 7) {
    const k = ri(rng, 2, 5), n = ri(rng, 2, 4), a = ri(rng, 1, 4)
    const val = frac(a * k ** (n + 1), n + 1)
    return mcq(rng, `∫₀^${k} ${a === 1 ? '' : a}x^${n} dx equals:`,
      val, [frac(a * k ** (n + 1), n), frac(a * k ** n, n + 1), `${a * k ** (n + 1)}`],
      `[${a === 1 ? '' : a}x^${n + 1}/${n + 1}]₀^${k} = ${a}·${k ** (n + 1)}/${n + 1} = ${val}.`)
  }
  if (v === 8) {
    const a = ri(rng, 1, 9), b = ri(rng, 1, 9)
    return mcq(rng, `∫₋${a}^${a} (x³ + ${b}x) dx equals:`,
      '0', [fmt(a ** 4 / 2 + b * a * a), fmt(2 * a ** 3 / 3 + b * a * a), String(2 * a)],
      `x³ + ${b}x is odd; the integral over the symmetric interval [−${a}, ${a}] is 0.`)
  }
  if (v === 9) {
    const a = ri(rng, 1, 9), b = ri(rng, 0, 9)
    const val = frac(2 * a ** 3 + 6 * b * a, 3)
    const integrand = b ? `(x² + ${b})` : 'x²'
    return mcq(rng, `∫₋${a}^${a} ${integrand} dx equals:`,
      val, [frac(a ** 3 + 3 * b * a, 3), '0', fmt(2 * a ** 3 + 6 * b * a)],
      `Even function → 2∫₀^${a} ${integrand} dx = 2(${a}³/3${b ? ` + ${b}·${a}` : ''}) = ${val}.`)
  }
  if (v === 10) {
    const form = ri(rng, 1, 4)
    const a = ri(rng, 1, 9)
    if (form === 1) {
      return mcq(rng, `∫₀^π ${a === 1 ? '' : a}sin x dx equals:`,
        2 * a, [a, 0, 4 * a],
        `${a === 1 ? '' : a}[−cos x]₀^π = ${a}·(1 + 1) = ${2 * a}.`)
    }
    if (form === 2) {
      return mcq(rng, `∫₀^(π/2) ${a === 1 ? '' : a}sin x dx equals:`,
        a, [2 * a, 0, a + 1],
        `${a === 1 ? '' : a}[−cos x]₀^(π/2) = ${a}·(0 + 1) = ${a}.`)
    }
    if (form === 3) {
      return mcq(rng, `∫₀^(π/2) ${a === 1 ? '' : a}cos x dx equals:`,
        a, [2 * a, 0, a + 1],
        `${a === 1 ? '' : a}[sin x]₀^(π/2) = ${a}·(1 − 0) = ${a}.`)
    }
    const b = ri(rng, 1, 9)
    return mcq(rng, `∫₀^(π/2) (${a} sin x + ${b} cos x) dx equals:`,
      a + b, [a, b, 2 * (a + b)],
      `[−${a} cos x + ${b} sin x]₀^(π/2) = ${b} + ${a} = ${a + b}.`)
  }
  if (v === 11) {
    const a = ri(rng, 2, 9), c = ri(rng, 1, a - 1)
    const val = frac(c * c + (a - c) ** 2, 2)
    return mcq(rng, `∫₀^${a} |x − ${c}| dx equals:`,
      val, [frac(a * a, 2), frac((a - c) ** 2, 2), frac(c * c, 2), frac(a * a + 1, 2)],
      `Split at x = ${c}: ∫₀^${c} (${c} − x)dx + ∫${c}^${a} (x − ${c})dx = ${c}²/2 + ${a - c}²/2 = ${val}.`)
  }
  if (v === 12) {
    const a = ri(rng, 2, 9), k = ri(rng, 3, 40)
    return mcq(rng, `If ∫₀^${a} f(x) dx = ${k}, then ∫₀^${a} f(${a} − x) dx equals:`,
      k, [k + a, k * a, k + 1],
      `King's property: ∫₀^a f(x)dx = ∫₀^a f(a − x)dx → the value stays ${k}.`)
  }
  if (v === 13) {
    const form = ri(rng, 1, 6)
    if (form === 1) {
      const n = ri(rng, 1, 20)
      return mcq(rng, `∫₀^1 x^${n} dx equals:`,
        frac(1, n + 1), [frac(1, n), `${n + 1}`, frac(1, n + 2)],
        `[x^${n + 1}/${n + 1}]₀^1 = 1/${n + 1} = ${frac(1, n + 1)}.`)
    }
    if (form === 2) {
      const a = ri(rng, 2, 6)
      return mcq(rng, `∫₀^1 e^(${a}x) dx equals:`,
        `(e^${a} − 1)/${a}`, [`e^${a} − 1`, `e^${a}/${a}`, `(e^${a} + 1)/${a}`],
        `[e^(${a}x)/${a}]₀^1 = (e^${a} − 1)/${a}.`)
    }
    if (form === 3) {
      const k = ri(rng, 2, 9)
      return mcq(rng, `∫₀^(ln ${k}) e^x dx equals:`,
        k - 1, [k, k + 1, k + 2],
        `[e^x]₀^(ln ${k}) = e^(ln ${k}) − e⁰ = ${k} − 1 = ${k - 1}.`)
    }
    const items: [string, string, string[], string][] = [
      ['∫₀^1 dx/(1 + x²) equals:', 'π/4', ['π/2', 'π', '1'], '[tan⁻¹x]₀^1 = π/4 − 0 = π/4.'],
      ['∫₁^e dx/x equals:', '1', ['0', 'e', 'e − 1'], '[log x]₁^e = log e − log 1 = 1 − 0 = 1.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol)
  }
  const k = ri(rng, 2, 9), b = ri(rng, 1, 9)
  const val = k * k - 1 + b * (k - 1)
  return mcq(rng, `∫₁^${k} (2x + ${b}) dx equals:`,
    val, [k * k + b * k, k * k - 1, val + b],
    `[x² + ${b}x]₁^${k} = (${k * k} + ${b * k}) − (1 + ${b}) = ${val}.`)
}

// ---------------- DIFFERENTIAL EQUATIONS ----------------
const differentialEquations = (rng: RNG) => {
  const v = ri(rng, 1, 12)
  if (v === 1) {
    const p = ri(rng, 2, 4), q = ri(rng, 2, 3)
    return mcq(rng, `The order and degree of (d²y/dx²)^${q} + (dy/dx)^${p} + y = 0 are:`,
      `Order 2, Degree ${q}`, [`Order 2, Degree ${p === q ? q + 1 : p}`, `Order 1, Degree ${q}`, `Order 3, Degree ${q}`],
      `Order = highest derivative (2nd); degree = its power (${q}) after the equation is polynomial in derivatives.`)
  }
  if (v === 2) {
    const a = ri(rng, 2, 8)
    return mcq(rng, `The general solution of dy/dx = ${a}x is:`,
      `y = ${frac(a, 2)}x² + C`, [`y = ${a}x² + C`, `y = ${a} + C`, `y = ${frac(a, 2)}x + C`],
      `Integrate: y = ${a}x²/2 + C${frac(a, 2) === `${a}/2` ? '.' : ` = ${frac(a, 2)}x² + C.`}`)
  }
  if (v === 3) {
    const k = ri(rng, 2, 6)
    return mcq(rng, `The general solution of dy/dx = ${k}y is:`,
      `y = Ce^(${k}x)`, [`y = Ce^(x/${k})`, `y = ${k}x + C`, `y = C·x^${k}`],
      `Separate: dy/y = ${k}dx → ln y = ${k}x + c → y = Ce^(${k}x).`)
  }
  if (v === 4) {
    return mcq(rng, `The general solution of dy/dx = x/y is:`,
      `y² − x² = C`, ['y² + x² = C', 'y − x = C', 'xy = C'],
      `y dy = x dx → y²/2 = x²/2 + c → y² − x² = C.`)
  }
  if (v === 5) {
    const n = ri(rng, 2, 5)
    return mcq(rng, `The differential equation of the family y = Ax^${n} (A arbitrary) obtained by eliminating A has order:`,
      1, [n, 2, n + 1],
      `One arbitrary constant → first-order DE: differentiate once, y′ = ${n}Ax^${n - 1} = ${n}y/x → xy′ = ${n}y.`)
  }
  if (v === 6) {
    const p = ri(rng, 2, 5)
    let q = ri(rng, 2, 5)
    if (q === p) q = p === 5 ? 4 : p + 1
    const r = ri(rng, 2, 6), n = ri(rng, 1, 5)
    const w2 = p === 2 ? 'Order 3, Degree 2' : `Order ${p}, Degree 2`
    return mcq(rng, `The order and degree of (d²y/dx²)^${p} + (dy/dx)^${q} + ${r}y = x^${n} are:`,
      `Order 2, Degree ${p}`, [`Order 2, Degree ${q}`, w2, `Order 1, Degree ${q}`],
      `Order = highest derivative present (2nd); degree = power of that highest derivative (${p}) since the equation is polynomial in derivatives.`)
  }
  if (v === 7) {
    const a = ri(rng, 1, 6), b = ri(rng, 1, 6)
    const fn = pick(rng, ['sin', 'log', 'exp'])
    const term = fn === 'sin' ? 'sin(dy/dx)' : fn === 'log' ? 'log(dy/dx)' : 'e^(dy/dx)'
    const name = fn === 'sin' ? 'a sine' : fn === 'log' ? 'a logarithm' : 'an exponential'
    return mcq(rng, `The degree of ${a}·d²y/dx² + ${term} + ${b}y = 0 is:`,
      'Not defined', ['1', '2', '3'],
      `dy/dx appears inside ${name}, so the equation is not a polynomial in the derivatives → degree is not defined (order is still 2).`)
  }
  if (v === 8) {
    const form = ri(rng, 1, 3)
    if (form === 1) {
      const k = ri(rng, 2, 9)
      return mcq(rng, `Eliminating the arbitrary constant A from y = Ae^(${k}x) gives:`,
        `dy/dx = ${k}y`, [`dy/dx = ${k}x`, `d²y/dx² = ${k}y`, `dy/dx = y/${k}`],
        `y′ = ${k}Ae^(${k}x) = ${k}y → dy/dx = ${k}y.`)
    }
    if (form === 2) {
      const k = ri(rng, 2, 6)
      return mcq(rng, `Eliminating A and B from y = Ae^(${k}x) + B gives:`,
        `d²y/dx² = ${k}·dy/dx`, [`d²y/dx² = ${k}y`, `dy/dx = ${k}y`, `d²y/dx² = ${k * k}y`],
        `y′ = ${k}Ae^(${k}x), y″ = ${k * k}Ae^(${k}x) = ${k}·y′ → y″ = ${k}y′.`)
    }
    return mcq(rng, `Eliminating A and B from y = Ax + B gives:`,
      'd²y/dx² = 0', ['dy/dx = 0', 'd²y/dx² = A', 'dy/dx = A'],
      `y′ = A, y″ = 0; two constants need two differentiations → d²y/dx² = 0.`)
  }
  if (v === 9) {
    const a = ri(rng, 2, 9), n = ri(rng, 1, 6)
    return mcq(rng, `The general solution of dy/dx = ${a}x^${n} is:`,
      `y = ${ipow(a, n + 1)} + C`, [`y = ${a}x^${n + 1} + C`, `y = ${ipow(a, n)} + C`, `y = ${a * (n + 1)}x^${n} + C`],
      `Integrate: y = ${a}x^${n + 1}/${n + 1} + C${ipow(a, n + 1) === `${a}x^${n + 1}/${n + 1}` ? '.' : ` = ${ipow(a, n + 1)} + C.`}`)
  }
  if (v === 10) {
    const k = ri(rng, 2, 9)
    if (chance(rng, 0.5)) {
      return mcq(rng, `The general solution of dy/dx = −${k}y is:`,
        `y = Ce^(−${k}x)`, [`y = Ce^(${k}x)`, `y = Ce^(−x/${k})`, `y = −${k}x + C`],
        `dy/y = −${k}dx → ln|y| = −${k}x + c → y = Ce^(−${k}x).`)
    }
    return mcq(rng, `The general solution of dy/dx = y/${k} is:`,
      `y = Ce^(x/${k})`, [`y = Ce^(${k}x)`, `y = Ce^(−x/${k})`, `y = x/${k} + C`],
      `dy/y = dx/${k} → ln|y| = x/${k} + c → y = Ce^(x/${k}).`)
  }
  if (v === 11) {
    const k = ri(rng, 1, 9), kk = k * k
    if (chance(rng, 0.5)) {
      return mcq(rng, `The differential equation satisfied by y = A sin(${k === 1 ? '' : k}x) + B cos(${k === 1 ? '' : k}x) is:`,
        `y″ + ${kk}y = 0`, [`y″ − ${kk}y = 0`, `y′ + ${kk}y = 0`, `y″ + ${kk + 1}y = 0`],
        `y″ = −${kk}(A sin ${k === 1 ? '' : k}x + B cos ${k === 1 ? '' : k}x) = −${kk}y → y″ + ${kk}y = 0.`)
    }
    return mcq(rng, `The differential equation satisfied by y = Ae^(${k}x) + Be^(−${k}x) is:`,
      `y″ − ${kk}y = 0`, [`y″ + ${kk}y = 0`, `y′ − ${kk}y = 0`, `y″ − ${kk + 1}y = 0`],
      `y″ = ${kk}(Ae^(${k}x) + Be^(−${k}x)) = ${kk}y → y″ − ${kk}y = 0.`)
  }
  const k = ri(rng, 2, 6)
  if (chance(rng, 0.5)) {
    return mcq(rng, `The general solution of dy/dx = ${k}y/x is:`,
      `y = Cx^${k}`, [`y = Ce^(${k}x)`, `y = Cx^${k + 1}`, `y = ${k}Cx`],
      `dy/y = ${k}dx/x → ln|y| = ${k}ln|x| + c → y = Cx^${k}.`)
  }
  return mcq(rng, `The general solution of dy/dx = ${k}(1 + y²) is:`,
    `tan⁻¹y = ${k}x + C`, [`tan⁻¹y = x/${k} + C`, `log(1 + y²) = ${k}x + C`, `tan⁻¹y = ${k}x`],
    `dy/(1+y²) = ${k}dx → tan⁻¹y = ${k}x + C.`)
}

// ---------------- VECTORS ----------------
const vectors = (rng: RNG) => {
  const v = ri(rng, 1, 7)
  const vecStr = (a: number, b: number, c: number) => `${a}î ${b >= 0 ? '+ ' + b : '− ' + (-b)}ĵ ${c >= 0 ? '+ ' + c : '− ' + (-c)}k̂`
  if (v === 1) {
    const [a, b, c, m] = pick(rng, VEC_TRIPLES)
    return mcq(rng, `The magnitude of the vector ${vecStr(a, b, c)} is:`,
      m, [a + b + c, m * m, m + 1],
      `|v| = √(${a * a} + ${b * b} + ${c * c}) = √${m * m} = ${m}.`)
  }
  if (v === 2) {
    const a = [ri(rng, -4, 5), ri(rng, -4, 5), ri(rng, -4, 5)]
    const b = [ri(rng, -4, 5), ri(rng, -4, 5), ri(rng, -4, 5)]
    const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
    return mcq(rng, `If a = (${a.join(', ')}) and b = (${b.join(', ')}), then a·b equals:`,
      dot, [a[0] * b[0] - a[1] * b[1] + a[2] * b[2], dot + ri(rng, 1, 4), -dot],
      `a·b = ${a[0]}·${b[0]} + ${a[1]}·${b[1]} + ${a[2]}·${b[2]} = ${dot}.`)
  }
  if (v === 3) {
    const a = ri(rng, 1, 6), b = ri(rng, 1, 6)
    return mcq(rng, `The angle between the vectors ${a}î + ${b}ĵ and ${b}î − ${a}ĵ is:`,
      '90°', ['0°', '45°', '180°'],
      `Dot product = ${a}·${b} + ${b}·(−${a}) = 0 → vectors are perpendicular.`)
  }
  if (v === 4) {
    const [a, b, c, m] = pick(rng, VEC_TRIPLES)
    return mcq(rng, `A unit vector in the direction of ${vecStr(a, b, c)} is:`,
      `(${a}î + ${b}ĵ + ${c}k̂)/${m}`, [`(${a}î + ${b}ĵ + ${c}k̂)/${m * m}`, `${a}î + ${b}ĵ + ${c}k̂`, `(${a}î + ${b}ĵ + ${c}k̂)·${m}`],
      `Unit vector = v/|v|; |v| = ${m}.`)
  }
  if (v === 5) {
    const k = ri(rng, 2, 6), a = ri(rng, 1, 5)
    return mcq(rng, `If the vectors ${a}î + ${a * k}ĵ and ${2 * a}î + xĵ are collinear, then x equals:`,
      2 * a * k, [a * k, k, 2 * a + k],
      `Collinear → components proportional: x/(${a * k}) = ${2 * a}/${a} = 2 → x = ${2 * a * k}.`)
  }
  if (v === 6) {
    const items: [string, string, string[], string][] = [
      ['î × ĵ equals:', 'k̂', ['−k̂', '0', 'î'], 'Right-handed cycle: î × ĵ = k̂.'],
      ['ĵ × k̂ equals:', 'î', ['−î', 'k̂', '0'], 'Cyclic: ĵ × k̂ = î.'],
      ['î · î + ĵ · ĵ + k̂ · k̂ equals:', '3', ['0', '1', '9'], 'Each dot = 1 → 3.'],
      ['î × î equals:', '0 (zero vector)', ['1', 'î', 'k̂'], 'Cross product of parallel vectors is zero.'],
      ['|î × ĵ| equals:', '1', ['0', '√2', '√3'], '|î||ĵ|sin 90° = 1.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol)
  }
  const a = [ri(rng, 1, 5), ri(rng, 1, 5), 0]
  const b = [ri(rng, 1, 5), 0, 0]
  const proj = frac(a[0] * b[0], b[0])
  return mcq(rng, `The projection of a = ${a[0]}î + ${a[1]}ĵ on b = ${b[0]}î is:`,
    proj, [a[1], b[0], a[0] + a[1]],
    `Projection = (a·b)/|b| = ${a[0] * b[0]}/${b[0]} = ${proj}.`)
}

// ---------------- PROBABILITY ----------------
const probability = (rng: RNG) => {
  const v = ri(rng, 1, 14)
  if (v === 1) {
    const s = ri(rng, 4, 10)
    let count = 0
    for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) count++
    return mcq(rng, `Two fair dice are thrown. The probability that the sum is ${s} is:`,
      frac(count, 36), [frac(count, 12), frac(count + 1, 36), frac(count + 3, 36)],
      `${count} of the 36 equally likely outcomes give sum ${s} → ${frac(count, 36)}.`)
  }
  if (v === 2) {
    const r = ri(rng, 2, 6), b = ri(rng, 2, 6), g = ri(rng, 1, 4)
    const t = r + b + g
    const color = pick<[string, number]>(rng, [['red', r], ['blue', b], ['green', g]])
    return mcq(rng, `A bag contains ${r} red, ${b} blue and ${g} green balls. One ball is drawn at random. P(${color[0]}) is:`,
      frac(color[1], t), [frac(color[1], t - color[1]), frac(t - color[1], t), frac(color[1], t + 1), frac(color[1] + 1, t + 1)],
      `P = favourable/total = ${color[1]}/${t} = ${frac(color[1], t)}.`)
  }
  if (v === 3) {
    const r = ri(rng, 3, 7), b = ri(rng, 2, 5)
    const t = r + b
    const p = frac(nCr(r, 2), nCr(t, 2))
    return mcq(rng, `A bag has ${r} red and ${b} blue balls. Two balls are drawn together at random. P(both red) is:`,
      p, [frac(r, t), frac(r * (r - 1), t * t), frac(r * r, t * t)],
      `P = C(${r},2)/C(${t},2) = ${nCr(r, 2)}/${nCr(t, 2)} = ${p}.`)
  }
  if (v === 4) {
    const items: [string, string, string[], string][] = [
      ['One card is drawn from a well-shuffled deck of 52. P(king) is:', '1/13', ['1/52', '1/4', '4/13'], '4 kings / 52 = 1/13.'],
      ['One card is drawn from 52. P(red card) is:', '1/2', ['1/4', '1/13', '1/26'], '26 red / 52 = 1/2.'],
      ['One card is drawn from 52. P(face card) is:', '3/13', ['1/13', '4/13', '12/13'], '12 face cards (J, Q, K × 4 suits) / 52 = 3/13.'],
      ['One card is drawn from 52. P(spade) is:', '1/4', ['1/2', '1/13', '13/26'], '13 spades / 52 = 1/4.'],
      ['One card is drawn from 52. P(ace or king) is:', '2/13', ['1/13', '4/13', '1/26'], '8 favourable / 52 = 2/13.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol)
  }
  if (v === 5) {
    const n = ri(rng, 2, 6)
    return mcq(rng, `${n} fair coins are tossed. The probability of getting at least one head is:`,
      frac(2 ** n - 1, 2 ** n), [frac(1, 2 ** n), frac(n, 2 ** n), frac(1, 2 ** n - 1)],
      `P(at least one H) = 1 − P(all tails) = 1 − 1/2^${n} = ${frac(2 ** n - 1, 2 ** n)}.`)
  }
  if (v === 6) {
    const k = ri(rng, 2, 5)
    return mcq(rng, `A die is thrown once. The probability of getting a number greater than ${k} is:`,
      frac(6 - k, 6), [frac(7 - k, 6), frac(6 - k, 5), frac(6 - k, 12)],
      `Favourable: ${6 - k} outcomes (${k + 1}…6) out of 6 → ${frac(6 - k, 6)}.`)
  }
  if (v === 7) {
    const pa = pick(rng, [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]])
    const pb = pick(rng, [[1, 2], [1, 3], [2, 5], [1, 4]])
    const p = frac(pa[0] * pb[0], pa[1] * pb[1])
    return mcq(rng, `Events A and B are independent with P(A) = ${pa.join('/')} and P(B) = ${pb.join('/')}. P(A ∩ B) is:`,
      p, [frac(pa[0] * pb[1] + pb[0] * pa[1], pa[1] * pb[1]), frac(pa[0] + pb[0], pa[1] + pb[1]), frac(pa[0] * pb[0], pa[1] * pb[1] + 1)],
      `Independence: P(A ∩ B) = P(A)·P(B) = ${p}.`)
  }
  if (v === 8) {
    const form = ri(rng, 1, 4)
    if (form === 1) {
      const s = ri(rng, 3, 11)
      let count = 0
      for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j >= s) count++
      return mcq(rng, `Two fair dice are thrown. The probability that the sum is at least ${s} is:`,
        frac(count, 36), [frac(36 - count, 36), frac(count, 12), frac(count + 1, 36)],
        `${count} of the 36 outcomes give sum ≥ ${s} → ${frac(count, 36)}.`)
    }
    if (form === 2) {
      const k = ri(rng, 1, 6)
      const sq = k * k + 1 > 36 ? k * k - 1 : k * k + 1
      return mcq(rng, `Two fair dice are thrown. The probability that the maximum of the two numbers is ${k} is:`,
        frac(2 * k - 1, 36), [frac(2 * k + 1, 36), frac(sq, 36), frac(2 * k, 36), frac(3 * k + 1, 36)],
        `Outcomes with max = ${k}: k² − (k−1)² = ${2 * k - 1} → ${frac(2 * k - 1, 36)}.`)
    }
    if (form === 3) {
      const d = ri(rng, 1, 5)
      const count = 2 * (6 - d)
      return mcq(rng, `Two fair dice are thrown. The probability that the absolute difference of the numbers is ${d} is:`,
        frac(count, 36), [frac(count, 12), frac(count + 1, 36), frac(6 - d, 36)],
        `Pairs with |i − j| = ${d}: 2(6 − ${d}) = ${count} → ${frac(count, 36)}.`)
    }
    const items: [string, string, string[], string][] = [
      ['Two fair dice are thrown. P(product of the numbers is even) is:', '3/4', ['1/4', '1/2', '2/3'], 'P(odd product) = P(both odd) = (1/2)² = 1/4 → even = 1 − 1/4 = 3/4.'],
      ['Two fair dice are thrown. P(product of the numbers is odd) is:', '1/4', ['3/4', '1/2', '1/36'], 'Both dice must be odd: (3/6)·(3/6) = 1/4.'],
      ['Two fair dice are thrown. P(both show the same number) is:', '1/6', ['1/36', '1/12', '1/3'], '6 doubles out of 36 outcomes → 1/6.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol)
  }
  if (v === 9) {
    const form = ri(rng, 1, 4)
    if (form === 1) {
      const rank = pick(rng, ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'jack', 'queen', 'king', 'ace'])
      return mcq(rng, `One card is drawn from a well-shuffled deck of 52. The probability that it is a ${rank} is:`,
        '1/13', ['1/52', '1/4', '4/13'],
        `4 cards of rank ${rank} out of 52 → 4/52 = 1/13.`)
    }
    if (form === 2) {
      const suit = pick(rng, ['spade', 'heart', 'diamond', 'club'])
      return mcq(rng, `One card is drawn from 52. The probability that it is a ${suit} is:`,
        '1/4', ['1/2', '1/13', '13/26'],
        `13 cards of the ${suit} suit out of 52 → 1/4.`)
    }
    if (form === 3) {
      const items: [string, string, string[], string][] = [
        ['One card is drawn from 52. P(red king) is:', '1/26', ['1/13', '1/52', '1/4'], '2 red kings / 52 = 1/26.'],
        ['One card is drawn from 52. P(black queen) is:', '1/26', ['1/13', '1/52', '1/4'], '2 black queens / 52 = 1/26.'],
        ['One card is drawn from 52. P(red card or king) is:', '7/13', ['1/2', '15/26', '2/13'], '26 red + 4 kings − 2 red kings = 28 → 28/52 = 7/13.'],
        ['One card is drawn from 52. P(neither a face card nor an ace) is:', '9/13', ['4/13', '3/13', '10/13'], '52 − 12 face − 4 aces = 36 → 36/52 = 9/13.'],
        ['One card is drawn from 52. P(club or ace) is:', '4/13', ['1/4', '17/52', '1/13'], '13 clubs + 4 aces − 1 ace of clubs = 16 → 16/52 = 4/13.']
      ]
      const [q, ans, wrongs, sol] = pick(rng, items)
      return mcq(rng, q, ans, wrongs, sol)
    }
    const items: [string, string, string[], string][] = [
      ['Two cards are drawn without replacement from 52. P(both kings) is:', '1/221', ['1/169', '2/221', '1/13'], '(4/52)·(3/51) = 12/2652 = 1/221.'],
      ['Two cards are drawn without replacement from 52. P(both red) is:', '25/102', ['1/4', '25/104', '1/2'], '(26/52)·(25/51) = 25/102.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol)
  }
  if (v === 10) {
    const r = ri(rng, 2, 8), b = ri(rng, 2, 8), t = r + b
    const form = ri(rng, 1, 4)
    if (form === 1) {
      return mcq(rng, `A bag has ${r} red and ${b} blue balls. Two balls are drawn one by one WITH replacement. P(both red) is:`,
        frac(r * r, t * t), [frac(r, t), frac(r * (r - 1), t * (t - 1)), frac(r * r, t)],
        `With replacement the draws are independent: (${r}/${t})² = ${frac(r * r, t * t)}.`)
    }
    if (form === 2) {
      return mcq(rng, `A bag has ${r} red and ${b} blue balls. Two balls are drawn one by one WITHOUT replacement. P(both red) is:`,
        frac(r * (r - 1), t * (t - 1)), [frac(r * r, t * t), frac(r, t), frac(r - 1, t - 1)],
        `(${r}/${t})·(${r - 1}/${t - 1}) = ${frac(r * (r - 1), t * (t - 1))}.`)
    }
    if (form === 3) {
      return mcq(rng, `A bag has ${r} red and ${b} blue balls. Two balls are drawn together at random. P(one of each colour) is:`,
        frac(2 * r * b, t * (t - 1)), [frac(r * b, t * (t - 1)), frac(2 * r * b, t * t), frac(r * b, t * t)],
        `Favourable pairs ${r}·${b}; total pairs C(${t},2) = ${t * (t - 1) / 2} → ${frac(2 * r * b, t * (t - 1))}.`)
    }
    return mcq(rng, `A bag has ${r} red and ${b} blue balls. A red ball is drawn and not replaced. The probability that the second ball is also red is:`,
      frac(r - 1, t - 1), [frac(r, t), frac(r - 1, t), frac(r, t - 1)],
      `After removing one red: ${r - 1} red among ${t - 1} balls → ${frac(r - 1, t - 1)}.`)
  }
  if (v === 11) {
    const n = ri(rng, 2, 6)
    if (chance(rng, 0.5)) {
      const k = ri(rng, 0, n)
      return mcq(rng, `${n} fair coins are tossed. The probability of getting exactly ${k} head${k === 1 ? '' : 's'} is:`,
        frac(nCr(n, k), 2 ** n),
        [frac(k + 1, n + 1), frac(nCr(n, k) + 1, 2 ** n), frac(nCr(n, k), 2 ** n + 1), frac(nCr(n, k) + 2, 2 ** n)],
        `Binomial: C(${n}, ${k})/2^${n} = ${nCr(n, k)}/${2 ** n} = ${frac(nCr(n, k), 2 ** n)}.`)
    }
    const k = ri(rng, 1, n)
    let count = 0
    for (let i = k; i <= n; i++) count += nCr(n, i)
    return mcq(rng, `${n} fair coins are tossed. The probability of getting at least ${k} head${k === 1 ? '' : 's'} is:`,
      frac(count, 2 ** n),
      [frac(2 ** n - count, 2 ** n), frac(count + 1, 2 ** n), frac(nCr(n, k), 2 ** n), frac(count, 2 ** n + 1)],
      `Σ C(${n}, i) for i = ${k}…${n} = ${count}; probability = ${count}/${2 ** n}${frac(count, 2 ** n) === `${count}/${2 ** n}` ? '.' : ` = ${frac(count, 2 ** n)}.`}`)
  }
  if (v === 12) {
    const pool = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6], [5, 6]]
    const pa = pick(rng, pool), pb = pick(rng, pool)
    const D = pa[1] * pb[1]
    const prod = pa[0] * pb[0]
    const sumNum = pa[0] * pb[1] + pb[0] * pa[1]
    const union = sumNum - prod
    const neither = (pa[1] - pa[0]) * (pb[1] - pb[0])
    const form = ri(rng, 1, 4)
    const head = `Events A and B are independent with P(A) = ${pa.join('/')} and P(B) = ${pb.join('/')}.`
    if (form === 1) {
      return mcq(rng, `${head} P(A ∪ B) is:`,
        frac(union, D), [frac(prod, D), frac(pa[0] + pb[0], pa[1] + pb[1]), frac(neither, D), frac(sumNum, D)],
        `P(A∪B) = P(A) + P(B) − P(A)P(B) = ${frac(union, D)}.`)
    }
    if (form === 2) {
      return mcq(rng, `${head} P(neither A nor B) is:`,
        frac(neither, D), [frac(prod, D), frac(union, D), frac(sumNum, D), frac(neither, D + 1)],
        `P(A′∩B′) = (1 − P(A))(1 − P(B)) = ${frac(neither, D)}.`)
    }
    if (form === 3) {
      return mcq(rng, `${head} P(exactly one of A, B occurs) is:`,
        frac(union - prod, D), [frac(prod, D), frac(union, D), frac(neither, D), frac(2 * prod, D), frac(union - prod, D + 1)],
        `P(exactly one) = P(A) + P(B) − 2P(A)P(B) = ${frac(union - prod, D)}.`)
    }
    return mcq(rng, `${head} P(A ∩ B) is:`,
      frac(prod, D), [frac(union, D), frac(pa[0] + pb[0], pa[1] + pb[1]), frac(neither, D), frac(2 * prod, D), frac(prod, D + 1)],
      `Independence: P(A∩B) = P(A)·P(B) = ${frac(prod, D)}.`)
  }
  if (v === 13) {
    const [p, q] = pick(rng, [[1, 6], [5, 6], [1, 4], [3, 4], [2, 5], [3, 5], [1, 8], [3, 8], [5, 8], [7, 8], [2, 7], [4, 7], [1, 10], [3, 10], [7, 10], [9, 10]])
    if (chance(rng, 0.5)) {
      return mcq(rng, `If P(A) = ${p}/${q}, then P(not A) is:`,
        frac(q - p, q), [frac(p, q), frac(q - p, p), frac(q - p, q + 1)],
        `Complement rule: P(A′) = 1 − ${p}/${q} = ${frac(q - p, q)}.`)
    }
    return mcq(rng, `If P(A) = ${p}/${q}, the odds in favour of A are:`,
      `${p}:${q - p}`, [`${q - p}:${p}`, `${p}:${q}`, `${q}:${p}`],
      `Odds in favour = P(A) : P(A′) = ${p} : ${q - p}.`)
  }
  const form = ri(rng, 1, 3)
  if (form === 1) {
    const k = ri(rng, 1, 6)
    return mcq(rng, `A die is thrown once. The probability of getting a number at least ${k} is:`,
      frac(7 - k, 6), [frac(6 - k, 6), frac(k, 6), frac(7 - k, 12), frac(6 - k, 12)],
      `Favourable: ${7 - k} outcomes (${k}…6) out of 6 → ${frac(7 - k, 6)}.`)
  }
  const items: [string, string, string[], string][] = [
    ['A die is thrown once. P(prime number) is:', '1/2', ['1/3', '2/3', '1/6'], 'Primes: 2, 3, 5 → 3/6 = 1/2.'],
    ['A die is thrown once. P(multiple of 3) is:', '1/3', ['1/2', '1/6', '2/3'], 'Multiples of 3: {3, 6} → 2/6 = 1/3.'],
    ['A die is thrown once. P(even number or a number greater than 4) is:', '2/3', ['1/2', '1/3', '5/6'], 'Favourable {2, 4, 5, 6} → 4/6 = 2/3.']
  ]
  const [q, ans, wrongs, sol] = pick(rng, items)
  return mcq(rng, q, ans, wrongs, sol)
}

// ---------------- STATISTICS ----------------
const statistics = (rng: RNG) => {
  const v = ri(rng, 1, 7)
  if (v === 1) {
    const n = ri(rng, 4, 7)
    const base = ri(rng, 5, 30)
    const data = Array.from({ length: n }, () => base + ri(rng, -8, 12))
    const sum = data.reduce((s, x) => s + x, 0)
    return mcq(rng, `The mean of the observations ${data.join(', ')} is:`,
      frac(sum, n), [frac(sum, n - 1), sum, frac(sum + n, n)],
      `Mean = Σx/n = ${sum}/${n} = ${frac(sum, n)}.`)
  }
  if (v === 2) {
    const n = 2 * ri(rng, 2, 4) + 1
    const data = shuffle(rng, Array.from({ length: n }, (_, i) => ri(rng, 1, 9) + i * 3)).sort((a, b) => a - b)
    const med = data[(n - 1) / 2]
    return mcq(rng, `The median of ${shuffle(rng, data).join(', ')} is:`,
      med, [data[0], data[n - 1], frac(data.reduce((s, x) => s + x, 0), n)],
      `Sort the ${n} values; the middle (${(n + 1) / 2}th) value is ${med}.`)
  }
  if (v === 3) {
    const mode = ri(rng, 5, 25)
    const others = Array.from({ length: 4 }, () => mode + ri(rng, 2, 9))
    const data = shuffle(rng, [mode, mode, mode, ...others])
    return mcq(rng, `The mode of the data ${data.join(', ')} is:`,
      mode, [others[0], others[1], frac(data.reduce((s, x) => s + x, 0), data.length)],
      `${mode} occurs 3 times — more than any other value.`)
  }
  if (v === 4) {
    const x = ri(rng, 10, 30), d = ri(rng, 1, 6)
    const data = [x - 2 * d, x - d, x, x + d, x + 2 * d]
    return mcq(rng, `The variance of the five observations ${data.join(', ')} is:`,
      2 * d * d, [d * d, 4 * d * d, fmt(d * Math.sqrt(2))],
      `Mean = ${x}; deviations −${2 * d}, −${d}, 0, ${d}, ${2 * d}; variance = (${4 * d * d} + ${d * d} + 0 + ${d * d} + ${4 * d * d})/5 = ${2 * d * d}.`)
  }
  if (v === 5) {
    const k = ri(rng, 2, 10), m = ri(rng, 20, 60), s = ri(rng, 2, 9)
    return mcq(rng, `Each observation of a data set with mean ${m} and SD ${s} is increased by ${k}. The new mean and SD are:`,
      `${m + k}, ${s}`, [`${m + k}, ${s + k}`, `${m}, ${s}`, `${m + k}, ${s - k}`],
      `Adding a constant shifts the mean by ${k} but leaves the spread (SD) unchanged.`)
  }
  if (v === 6) {
    const n1 = ri(rng, 10, 30), n2 = ri(rng, 10, 30), m1 = ri(rng, 30, 60), m2 = ri(rng, 30, 60)
    const cm = frac(n1 * m1 + n2 * m2, n1 + n2)
    return mcq(rng, `Group 1 has ${n1} students with mean marks ${m1}; group 2 has ${n2} students with mean ${m2}. The combined mean is:`,
      cm, [frac(m1 + m2, 2), frac(n1 * m2 + n2 * m1, n1 + n2), m1 + m2],
      `Combined mean = (n₁m₁ + n₂m₂)/(n₁ + n₂) = (${n1 * m1} + ${n2 * m2})/${n1 + n2} = ${cm}.`)
  }
  const n = ri(rng, 5, 25), k = ri(rng, 2, 9)
  const val = frac(k * (n + 1), 2)
  return mcq(rng, `The mean of the first ${n} multiples of ${k} is:`,
    val, [frac(k * n, 2), k * n, frac(k * (n - 1), 2)],
    `Multiples: ${k}, ${2 * k}, …, ${n * k}; mean = ${k}(n + 1)/2 = ${val}.`)
}

export const MATH_GENS: Record<string, Generator> = {
  'sets': sets,
  'relations-functions': relationsFunctions,
  'complex-numbers': complexNumbers,
  'quadratic-equations': quadraticEquations,
  'sequences-series': sequencesSeries,
  'permutations-combinations': permutationsCombinations,
  'binomial-theorem': binomialTheorem,
  'matrices-determinants': matricesDeterminants,
  'logarithms': logarithms,
  'trig-ratios': trigRatios,
  'trig-equations': trigEquations,
  'inverse-trig': inverseTrig,
  'heights-distances': heightsDistances,
  'properties-triangle': propertiesTriangle,
  'straight-lines': straightLines,
  'circles': circles,
  'parabola': parabola,
  'ellipse': ellipse,
  'hyperbola': hyperbola,
  'limits': limits,
  'continuity': continuity,
  'differentiation': differentiation,
  'application-derivatives': applicationDerivatives,
  'indefinite-integration': indefiniteIntegration,
  'definite-integration': definiteIntegration,
  'differential-equations': differentialEquations,
  'vectors': vectors,
  'probability': probability,
  'statistics': statistics
}