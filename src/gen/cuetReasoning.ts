import type { RNG, Generator } from '../types.ts'
// CUET PG "Thinking & Decision Making" figure topics — text-describable figure reasoning.
import { ri, pick, chance, mcq, near, fmt } from './utils.ts'

const DIRS = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West']

function figurePatterns(rng: RNG) {
  const kind = ri(rng, 0, 6)
  if (kind === 0) {
    const start = ri(rng, 0, 7)
    const steps = pick(rng, [1, 2, 3, 5, 6])
    const cw = chance(rng, 0.5)
    const end = (start + (cw ? steps : -steps) + 16) % 8
    return mcq(rng, `An arrow points ${DIRS[start]}. It is rotated ${steps * 45}° ${cw ? 'clockwise' : 'anticlockwise'}. It now points:`,
      DIRS[end], DIRS.filter((_, i) => i !== end && Math.abs(i - end) !== 4).slice(0, 3),
      `Each 45° step moves one compass point ${cw ? 'clockwise' : 'anticlockwise'}: ${DIRS[start]} → ${DIRS[end]}.`, 'Easy')
  }
  if (kind === 1) {
    const water = chance(rng, 0.5)
    const pairs = water
      ? [['M', 'W'], ['W', 'M'], ['6', '9'], ['9', '6'], ['b', 'p'], ['p', 'b'], ['d', 'q'], ['q', 'd']]
      : [['b', 'd'], ['d', 'b'], ['p', 'q'], ['q', 'p']]
    const [ch, mir] = pick(rng, pairs)
    const pool = water ? ['M', 'W', '6', '9', 'b', 'p', 'd', 'q'] : ['b', 'd', 'p', 'q']
    const wrongs = pool.filter(c => c !== mir && c !== ch)
    return mcq(rng, water
      ? `The water image (reflection in water) of the character "${ch}" is:`
      : `The mirror image (vertical mirror) of the character "${ch}" is:`,
      mir, wrongs.slice(0, 3),
      water
        ? `Water flips top↔bottom: "${ch}" becomes "${mir}".`
        : `A vertical mirror flips left↔right: "${ch}" becomes "${mir}".`, 'Easy')
  }
  if (kind === 2) {
    const h = ri(rng, 1, 12), m = pick(rng, [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55])
    let mh = 11 - h, mm = 60 - m
    if (m === 0) { mh = 12 - h; mm = 0 }
    if (mh <= 0) mh += 12
    const pad = (v: number) => String(v).padStart(2, '0')
    const t = `${mh}:${pad(mm)}`
    const cands = [`${h}:${pad(m)}`, `${h}:${pad(mm)}`, `${(mh % 12) + 1}:${pad(mm)}`, `${mh}:${pad((m + 15) % 60)}`]
    const wrongs = [...new Set(cands)].filter(c => c !== t).slice(0, 3)
    return mcq(rng, `A clock shows ${h}:${pad(m)}. Its mirror image shows:`,
      t, wrongs,
      `Mirror time = 11:60 − actual time (12:00 when minutes are 0): 11:60 − ${h}:${pad(m)} = ${t}.`, 'Medium')
  }
  if (kind === 3) {
    const corners = ['top-left', 'top-right', 'bottom-right', 'bottom-left']
    const start = ri(rng, 0, 3)
    const steps = ri(rng, 1, 9)
    const cw = chance(rng, 0.5)
    const end = (start + (cw ? steps : -steps) + 40) % 4
    return mcq(rng, `A dot sits at the ${corners[start]} corner of a square. Each step it moves one corner ${cw ? 'clockwise' : 'anticlockwise'}. After ${steps} steps it is at:`,
      corners[end], corners.filter((_, i) => i !== end),
      `${steps} mod 4 = ${steps % 4} net moves ${cw ? 'clockwise' : 'anticlockwise'} from ${corners[start]} → ${corners[end]}.`, 'Easy')
  }
  if (kind === 4) {
    const sym = ['A', 'H', 'I', 'M', 'O', 'T', 'U', 'V', 'W', 'X', 'Y']
    const asym = ['B', 'C', 'D', 'E', 'F', 'G', 'J', 'K', 'L', 'N', 'P', 'Q', 'R', 'S', 'Z']
    const a = pick(rng, sym)
    const wrongs = pick(rng, asym)
    const rest = asym.filter(c => c !== wrongs)
    return mcq(rng, `Which capital letter looks unchanged in a vertical mirror?`,
      a, [wrongs, rest[0], rest[1]],
      `${a} has a vertical line of symmetry, so its mirror image is identical; the others flip.`, 'Easy')
  }
  if (kind === 5) {
    const pos = pick(rng, ['top-left', 'top-right', 'bottom-left', 'bottom-right'])
    const vertical = chance(rng, 0.5)
    const flip = (p: string, axis: string) => p.split('-').map((w: string) => axis === 'h' ? (w === 'left' ? 'right' : w === 'right' ? 'left' : w) : (w === 'top' ? 'bottom' : w === 'bottom' ? 'top' : w)).join('-')
    const pair = [...new Set([pos, flip(pos, vertical ? 'h' : 'v')])]
    const all = ['top-left', 'top-right', 'bottom-left', 'bottom-right']
    const wrongs = [
      pair[0],
      all.filter(c => !pair.includes(c)).join(' and '),
      pair[1]
    ]
    return mcq(rng, `A square sheet is folded in half ${vertical ? 'vertically (left over right)' : 'horizontally (top over bottom)'} and a hole is punched at the ${pos} of the folded sheet. When unfolded, the holes appear at:`,
      pair.join(' and '), wrongs,
      `Unfolding reflects the punch across the fold line: ${pos} → ${pair.join(' and ')}.`, 'Medium')
  }
  const rightAngleAt = pick(rng, ['bottom-left', 'bottom-right', 'top-left', 'top-right'])
  const opp: Record<string, string> = { 'bottom-left': 'top-right', 'bottom-right': 'top-left', 'top-left': 'bottom-right', 'top-right': 'bottom-left' }
  const rotated = opp[rightAngleAt]
  const all = ['bottom-left', 'bottom-right', 'top-left', 'top-right']
  return mcq(rng, `A right triangle has its right angle at the ${rightAngleAt}. The figure is rotated 180°. The right angle is now at:`,
    rotated, all.filter(c => c !== rotated),
    `180° rotation maps each corner to the diagonally opposite corner: ${rightAngleAt} → ${rotated}.`, 'Easy')
}

const C = (n: number, k: number) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return Math.round(r) }

function countingFigures(rng: RNG) {
  const kind = ri(rng, 0, 6)
  if (kind === 0) {
    const n = ri(rng, 3, 8)
    const v = n * (n + 1) * (2 * n + 1) / 6
    return mcq(rng, `How many squares (of all sizes) are there in an ${n}×${n} grid?`,
      fmt(v), near(rng, v, 8),
      `Count k×k squares for k = 1…${n}: Σk² = ${n}(${n}+1)(2·${n}+1)/6 = ${v}.`, 'Medium')
  }
  if (kind === 1) {
    const m = ri(rng, 2, 5), n = ri(rng, 2, 5)
    const v = C(m + 1, 2) * C(n + 1, 2)
    return mcq(rng, `How many rectangles (of all sizes) are there in an ${m}×${n} grid?`,
      fmt(v), near(rng, v, 10),
      `Choose 2 of ${m + 1} horizontal lines and 2 of ${n + 1} vertical lines: C(${m + 1},2)×C(${n + 1},2) = ${C(m + 1, 2)}×${C(n + 1, 2)} = ${v}.`, 'Hard')
  }
  if (kind === 2) {
    const n = ri(rng, 3, 9)
    const v = n * (n + 1) / 2
    return mcq(rng, `A triangle's base is divided into ${n} equal parts and each division point is joined to the apex. How many triangles are in the figure?`,
      fmt(v), near(rng, v, 5),
      `Every contiguous block of base segments forms one triangle: ${n} + ${n - 1} + … + 1 = ${n}(${n}+1)/2 = ${v}.`, 'Medium')
  }
  if (kind === 3) {
    const n = ri(rng, 3, 6)
    const which = ri(rng, 0, 3)
    const vals = [8, 12 * (n - 2), 6 * (n - 2) ** 2, (n - 2) ** 3]
    const labels = ['exactly 3 faces painted', 'exactly 2 faces painted', 'exactly 1 face painted', 'no face painted']
    const sols = [
      'Only the 8 corner cubes have 3 painted faces.',
      `Edge cubes minus corners: 12 edges × (${n} − 2) = ${12 * (n - 2)}.`,
      `Face-centre cubes: 6 faces × (${n} − 2)² = ${6 * (n - 2) ** 2}.`,
      `Inner cube: (${n} − 2)³ = ${(n - 2) ** 3}.`
    ]
    return mcq(rng, `A ${n}×${n}×${n} cube is painted on all faces and cut into unit cubes. How many small cubes have ${labels[which]}?`,
      fmt(vals[which]), near(rng, vals[which], 6), sols[which], 'Medium')
  }
  if (kind === 4) {
    const n = ri(rng, 4, 12)
    const v = C(n, 2)
    return mcq(rng, `${n} points lie on a straight line. How many distinct line segments can be named using these points as endpoints?`,
      fmt(v), near(rng, v, 6),
      `Each pair of points gives one segment: C(${n},2) = ${n}×${n - 1}/2 = ${v}.`, 'Easy')
  }
  if (kind === 5) {
    const n = ri(rng, 3, 8)
    const v = C(n, 2) - n
    return mcq(rng, `How many diagonals does a convex polygon with ${n} sides have?`,
      fmt(v), near(rng, v, 5),
      `C(${n},2) − ${n} = ${C(n, 2)} − ${n} = ${v} (all vertex pairs minus the sides).`, 'Medium')
  }
  const n = ri(rng, 3, 7)
  const v = C(n, 2)
  return mcq(rng, `${n} rays share a common endpoint. How many distinct angles (less than 180°) are formed, assuming no two rays are opposite?`,
    fmt(v), near(rng, v, 5),
    `Each pair of rays forms one angle: C(${n},2) = ${v}.`, 'Medium')
}

export const CUET_REASONING_GENS: Record<string, Generator> = {
  'figure-patterns': figurePatterns,
  'counting-figures': countingFigures
}