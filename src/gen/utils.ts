// Seeded RNG + question construction helpers shared by all topic generators.
import type { GeneratedQuestion, Generator, RNG } from '../types.ts'

export function mulberry32(seed: number): RNG {
  let a = seed >>> 0
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const ri = (rng: RNG, a: number, b: number) => a + Math.floor(rng() * (b - a + 1))
export const pick = <T>(rng: RNG, arr: T[]): T => arr[Math.floor(rng() * arr.length)]
export const chance = (rng: RNG, p: number) => rng() < p

export function shuffle<T>(rng: RNG, arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const gcd = (a: number, b: number) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b] } return a || 1 }

export function frac(a: number, b: number) {
  if (b === 0) return '∞'
  if (b < 0) { a = -a; b = -b }
  const g = gcd(a, b)
  a /= g; b /= g
  return b === 1 ? `${a}` : `${a}/${b}`
}

export function fmt(n: number) {
  if (Number.isInteger(n)) return `${n}`
  const r = Math.round(n * 10000) / 10000
  return `${r}`
}

const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', 'n': 'ⁿ', 'x': 'ˣ' }
export const sup = (s: string | number) => String(s).split('').map(c => SUP[c] || c).join('')

// A negative distractor is impossible when the answer is a count or other
// non-negative quantity, e.g. "how many students" with an option of -3.
const isPlainNumber = (s: string) => /^-?\d+(\.\d+)?$/.test(s.trim())
export function impossibleNegative(correct: string, option: string) {
  return isPlainNumber(correct) && isPlainNumber(option) && parseFloat(correct) >= 0 && parseFloat(option) < 0
}

// Build a 4-option MCQ. `correct` and `wrongs` are strings.
// Deduplicates; pads numeric wrongs automatically when needed.
export function mcq(rng: RNG, q: string, correct: string | number, wrongs: (string | number)[], sol: string, difficulty = 'Medium'): GeneratedQuestion {
  correct = String(correct)
  let pool: string[] = []
  for (const w of wrongs.map(String)) {
    if (w !== correct && !pool.includes(w) && !impossibleNegative(correct, w)) pool.push(w)
  }
  let guard = 0
  while (pool.length < 3 && guard++ < 60) {
    const num = parseFloat(correct)
    let cand: string
    if (!isNaN(num) && /^-?\d+(\.\d+)?$/.test(correct)) {
      const sign = num >= 0 && num <= 3 ? 1 : (chance(rng, 0.5) ? 1 : -1)
      const delta = ri(rng, 1, 9) * sign * (Number.isInteger(num) ? 1 : 0.25)
      cand = fmt(num + delta)
    } else {
      cand = correct + '′'.repeat(pool.length + 1)
    }
    if (cand !== correct && !pool.includes(cand) && !impossibleNegative(correct, cand)) pool.push(cand)
  }
  pool = pool.slice(0, 3)
  const options = shuffle(rng, [correct, ...pool])
  return { q, options, answer: options.indexOf(correct), sol, difficulty }
}

// numeric wrongs around a value
export const near = (rng: RNG, v: number, spread = 6) => {
  const set = new Set<string>()
  let guard = 0
  while (set.size < 3 && guard++ < 80) {
    const d = ri(rng, 1, spread) * (chance(rng, 0.5) ? 1 : -1)
    const w = fmt(v + d)
    if (w !== fmt(v)) set.add(w)
  }
  return [...set]
}

// Keyed on the question text plus its correct answer, so the same question with
// reshuffled options counts as a duplicate, while questions that share a generic
// stem (e.g. "Which of the following words is correctly spelled?") stay distinct.
const norm = (s: unknown) => String(s).replace(/\s+/g, ' ').trim().toLowerCase()
export const qKey = (q: GeneratedQuestion) => norm(q.q) + '||' + norm(q.options[q.answer])

export function sampleUnique(gen: Generator, rng: RNG, n: number, maxTries = n * 40 + 200): GeneratedQuestion[] {
  const seen = new Set<string>()
  const out: GeneratedQuestion[] = []
  let tries = 0
  while (out.length < n && tries++ < maxTries) {
    const item = gen(rng)
    if (!item) continue
    const key = qKey(item)
    if (seen.has(key)) continue
    seen.add(key)
    out.push(item)
  }
  return out
}

export const NAMES = ['Aarav', 'Bhavna', 'Chirag', 'Divya', 'Esha', 'Farhan', 'Gauri', 'Harsh', 'Isha', 'Jay', 'Kiran', 'Lata', 'Mohan', 'Nidhi', 'Om', 'Pooja', 'Rahul', 'Sneha', 'Tarun', 'Uma', 'Vikram', 'Waseem', 'Yash', 'Zoya']

export function pickNames(rng: RNG, n: number) {
  return shuffle(rng, NAMES).slice(0, n)
}

export const deg = (d: number) => `${d}°`
export const sqrt = (n: number) => `√${n}`
