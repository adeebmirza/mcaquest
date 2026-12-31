import type { RNG, Generator } from '../types.ts'
// CUET PG math topics not covered by the NIMCET generators:
// simultaneous equations and algebraic identities / factorization.
import { ri, mcq, near, fmt } from './utils.ts'

const sgn = (n: number, lead = false) => n < 0 ? `− ${Math.abs(n)}` : lead ? `${n}` : `+ ${n}`

function linearEquations(rng: RNG) {
  const kind = ri(rng, 0, 7)
  if (kind <= 2) {
    const x = ri(rng, -6, 8), y = ri(rng, -6, 8)
    const a1 = ri(rng, 1, 6), b1 = ri(rng, 1, 6)
    let a2 = ri(rng, 1, 6), b2 = ri(rng, 1, 6)
    if (a1 * b2 === a2 * b1) { a2 += 1 }
    const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y
    const stem = `Solve: ${a1}x ${sgn(b1)}y = ${c1} and ${a2}x ${sgn(b2)}y = ${c2}.`
    const v = kind === 0 ? x : kind === 1 ? y : x + y
    const ask = kind === 0 ? 'x =' : kind === 1 ? 'y =' : 'x + y ='
    return mcq(rng, `${stem} Then ${ask}`, fmt(v), near(rng, v, 5),
      `Eliminate one variable: multiply the equations to match coefficients and subtract → x = ${x}, y = ${y}.`, kind === 2 ? 'Medium' : 'Easy')
  }
  if (kind === 3) {
    const a1 = ri(rng, 1, 5), b1 = ri(rng, 1, 5), k = ri(rng, 2, 4)
    const c1 = ri(rng, 3, 20), c2 = ri(rng, 3, 20)
    if (c1 * k === c2) return null
    const a2 = a1 * k, b2 = b1 * k
    return mcq(rng, `The system ${a1}x ${sgn(b1)}y = ${c1} and ${a2}x ${sgn(b2)}y = ${c2} has:`,
      'No solution', ['A unique solution', 'Infinitely many solutions', 'Exactly two solutions'],
      `a₁/a₂ = b₁/b₂ = 1/${k} but c₁/c₂ = ${c1}/${c2} ≠ 1/${k} → parallel lines → inconsistent.`, 'Medium')
  }
  if (kind === 4) {
    const a1 = ri(rng, 1, 5), b1 = ri(rng, 1, 5), m = ri(rng, 2, 4)
    const c1 = ri(rng, 2, 9), c2 = c1 * m
    const a2 = a1 * m, k = b1 * m
    return mcq(rng, `For what value of k does ${a1}x ${sgn(b1)}y = ${c1} and ${a2}x + ky = ${c2} have infinitely many solutions?`,
      fmt(k), near(rng, k, 4),
      `Infinitely many solutions need a₁/a₂ = b₁/k = c₁/c₂. Here a₂ = ${m}a₁ and c₂ = ${m}c₁, so k = ${m}b₁ = ${k}.`, 'Hard')
  }
  if (kind === 5) {
    const x = ri(rng, 2, 12), y = ri(rng, 2, 12)
    const s = x + y, d = Math.abs(x - y)
    const big = Math.max(x, y)
    return mcq(rng, `The sum of two numbers is ${s} and their difference is ${d}. The larger number is:`,
      fmt(big), near(rng, big, 4),
      `Larger = (sum + difference)/2 = (${s} + ${d})/2 = ${big}.`, 'Easy')
  }
  if (kind === 6) {
    const p = ri(rng, 2, 9), q = ri(rng, 2, 9)
    const n1 = ri(rng, 2, 5), n2 = ri(rng, 2, 5)
    const m1 = ri(rng, 2, 5), m2 = ri(rng, 2, 5)
    if (n1 * m2 === n2 * m1) return null
    const t1 = n1 * p + m1 * q, t2 = n2 * p + m2 * q
    return mcq(rng, `${n1} pens and ${m1} pencils cost ₹${t1}; ${n2} pens and ${m2} pencils cost ₹${t2}. The cost of one pen is:`,
      `₹${p}`, [`₹${q}`, `₹${p + q}`, `₹${Math.abs(p - q) || p + 1}`],
      `Let pen = p, pencil = q. ${n1}p + ${m1}q = ${t1}, ${n2}p + ${m2}q = ${t2}. Solving gives p = ${p}, q = ${q}.`, 'Medium')
  }
  const x = ri(rng, 1, 6), y = ri(rng, 1, 6), z = ri(rng, 1, 6)
  const s1 = x + y + z, s2 = x + 2 * y + 3 * z, s3 = 2 * x + y + z
  return mcq(rng, `If x + y + z = ${s1}, x + 2y + 3z = ${s2} and 2x + y + z = ${s3}, then y + z equals:`,
  fmt(y + z), near(rng, y + z, 4),
  `Third − first: x = ${s3 - s1} = ${x}. Then y + z = ${s1} − ${x} = ${y + z}.`, 'Medium')
}

function algebraicIdentities(rng: RNG) {
  const kind = ri(rng, 0, 8)
  if (kind === 0) {
    const s = ri(rng, 3, 12), p = ri(rng, 1, Math.floor(s * s / 4) - 1)
    if (p < 1) return null
    const v = s * s - 2 * p
    return mcq(rng, `If a + b = ${s} and ab = ${p}, then a² + b² =`, fmt(v), near(rng, v, 6),
      `a² + b² = (a + b)² − 2ab = ${s}² − 2·${p} = ${s * s} − ${2 * p} = ${v}.`, 'Easy')
  }
  if (kind === 1) {
    const k = ri(rng, 2, 7)
    const v = k * k - 2
    return mcq(rng, `If x + 1/x = ${k}, then x² + 1/x² =`, fmt(v), near(rng, v, 5),
      `Square both sides: x² + 2 + 1/x² = ${k * k} → x² + 1/x² = ${k * k} − 2 = ${v}.`, 'Medium')
  }
  if (kind === 2) {
    const k = ri(rng, 2, 5)
    const v = k * k * k - 3 * k
    return mcq(rng, `If x + 1/x = ${k}, then x³ + 1/x³ =`, fmt(v), near(rng, v, 8),
      `x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x) = ${k}³ − 3·${k} = ${k ** 3} − ${3 * k} = ${v}.`, 'Hard')
  }
  if (kind === 3) {
    const a = ri(rng, 2, 9), b = ri(rng, 2, 9)
    const v = a * a + a * b + b * b
    return mcq(rng, `If a − b = ${a - b} and ab = ${a * b}, then a³ − b³ =`,
      fmt((a - b) * v), near(rng, (a - b) * v, 10),
      `a³ − b³ = (a − b)(a² + ab + b²) = (a − b)((a − b)² + 3ab) = ${a - b} × (${(a - b) ** 2} + ${3 * a * b}) = ${(a - b) * v}.`, 'Hard')
  }
  if (kind === 4) {
    const a = ri(rng, 1, 7), b = ri(rng, 1, 7), c = -(a + b)
    const v = 3 * a * b * c
    return mcq(rng, `If a = ${a}, b = ${b} and c = ${c}, then a³ + b³ + c³ =`, fmt(v), near(rng, v, 12),
      `a + b + c = 0 → a³ + b³ + c³ = 3abc = 3·${a}·${b}·(${c}) = ${v}.`, 'Medium')
  }
  if (kind === 5) {
    const p = ri(rng, 1, 9), q = ri(rng, 1, 9)
    const b = p + q, c = p * q
    const factors = [`(x + ${p})(x + ${q})`, `(x − ${p})(x − ${q})`, `(x + ${p})(x − ${q})`, `(x − ${p})(x + ${q})`]
    return mcq(rng, `Factorize: x² + ${b}x + ${c}`, factors[0], factors.slice(1),
      `Find two numbers with sum ${b} and product ${c}: ${p} and ${q} → (x + ${p})(x + ${q}).`, 'Easy')
  }
  if (kind === 6) {
    const a = ri(rng, 2, 12), b = ri(rng, 1, a - 1)
    const v = a + b
    return mcq(rng, `Simplify: (${a}² − ${b}²) / (${a} − ${b})`, fmt(v), near(rng, v, 4),
      `a² − b² = (a − b)(a + b) → cancels to a + b = ${a} + ${b} = ${v}.`, 'Easy')
  }
  if (kind === 7) {
    const a = ri(rng, 1, 6), b = ri(rng, 1, 6), c = ri(rng, 1, 6)
    const sq = a * a + b * b + c * c, cross = a * b + b * c + c * a
    return mcq(rng, `If a + b + c = ${a + b + c} and ab + bc + ca = ${cross}, then a² + b² + c² =`,
      fmt(sq), near(rng, sq, 6),
      `(a + b + c)² = a² + b² + c² + 2(ab + bc + ca) → a² + b² + c² = ${(a + b + c) ** 2} − 2·${cross} = ${sq}.`, 'Medium')
  }
  const a = ri(rng, 2, 9), b = ri(rng, 2, 9)
  const v = a * a * a + b * b * b
  return mcq(rng, `If a + b = ${a + b} and ab = ${a * b}, then a³ + b³ =`, fmt(v), near(rng, v, 10),
    `a³ + b³ = (a + b)³ − 3ab(a + b) = ${a + b}³ − 3·${a * b}·${a + b} = ${(a + b) ** 3} − ${3 * a * b * (a + b)} = ${v}.`, 'Medium')
}

export const CUET_MATH_GENS: Record<string, Generator> = {
  'linear-equations': linearEquations,
  'algebraic-identities': algebraicIdentities
}