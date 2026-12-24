// Seeded RNG + question construction helpers shared by all topic generators.

export function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const ri = (rng, a, b) => a + Math.floor(rng() * (b - a + 1))
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)]
export const chance = (rng, p) => rng() < p

export function shuffle(rng, arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b] } return a || 1 }

export function frac(a, b) {
  if (b === 0) return '∞'
  if (b < 0) { a = -a; b = -b }
  const g = gcd(a, b)
  a /= g; b /= g
  return b === 1 ? `${a}` : `${a}/${b}`
}

export function fmt(n) {
  if (Number.isInteger(n)) return `${n}`
  const r = Math.round(n * 10000) / 10000
  return `${r}`
}

const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', 'n': 'ⁿ', 'x': 'ˣ' }
export const sup = s => String(s).split('').map(c => SUP[c] || c).join('')

// Build a 4-option MCQ. `correct` and `wrongs` are strings.
// Deduplicates; pads numeric wrongs automatically when needed.
export function mcq(rng, q, correct, wrongs, sol, difficulty = 'Medium') {
  correct = String(correct)
  let pool = []
  for (const w of wrongs.map(String)) {
    if (w !== correct && !pool.includes(w)) pool.push(w)
  }
  let guard = 0
  while (pool.length < 3 && guard++ < 60) {
    const num = parseFloat(correct)
    let cand
    if (!isNaN(num) && /^-?\d+(\.\d+)?$/.test(correct)) {
      const delta = (ri(rng, 1, 9)) * (chance(rng, 0.5) ? 1 : -1) * (Number.isInteger(num) ? 1 : 0.25)
      cand = fmt(num + delta)
    } else {
      cand = correct + '′'.repeat(pool.length + 1)
    }
    if (cand !== correct && !pool.includes(cand)) pool.push(cand)
  }
  pool = pool.slice(0, 3)
  const options = shuffle(rng, [correct, ...pool])
  return { q, options, answer: options.indexOf(correct), sol, difficulty }
}

// numeric wrongs around a value
export const near = (rng, v, spread = 6) => {
  const set = new Set()
  let guard = 0
  while (set.size < 3 && guard++ < 80) {
    const d = ri(rng, 1, spread) * (chance(rng, 0.5) ? 1 : -1)
    const w = fmt(v + d)
    if (w !== fmt(v)) set.add(w)
  }
  return [...set]
}

export const qKey = q => q.q + '||' + q.options.map(String).join('|')

export function sampleUnique(gen, rng, n, maxTries = n * 40 + 200) {
  const seen = new Set()
  const out = []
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

export function pickNames(rng, n) {
  return shuffle(rng, NAMES).slice(0, n)
}

export const deg = d => `${d}°`
export const sqrt = n => `√${n}`