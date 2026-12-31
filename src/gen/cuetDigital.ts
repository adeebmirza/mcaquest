import type { RNG, Generator, CuratedBank, McqRow } from '../types.ts'
// CUET PG SCQP09 — Digital Fundamentals: K-maps, flip-flops, computer arithmetic,
// registers & counters. Number systems / complements / boolean algebra / logic
// gates / floating point / memory already live in computer.js — not duplicated here.
import { ri, pick, chance, shuffle, mcq, fmt, sup, near } from './utils.ts'

const BAR: Record<string, string> = { A: 'Ā', B: 'B̄', C: 'C̄', X: 'X̄', Y: 'Ȳ', Z: 'Z̄', P: 'P̄', Q: 'Q̄', R: 'R̄', D: 'D̄', J: 'J̄', K: 'K̄', S: 'S̄', T: 'T̄' }
const VARS: Record<number, string[][]> = { 2: [['A', 'B'], ['X', 'Y'], ['P', 'Q']], 3: [['A', 'B', 'C'], ['X', 'Y', 'Z'], ['P', 'Q', 'R']] }
const bstr = (v: number, n: number) => v.toString(2).padStart(n, '0')
const popcount = (v: number) => { let c = 0; while (v) { c += v & 1; v >>>= 1 } return c }
const ceilLog2 = (n: number) => { let k = 0; while ((1 << k) < n) k++; return k }
const AN = (x: string | number) => (/^(8|11|18)/.test(String(x)) ? 'An' : 'A')
const an = (x: string | number) => (/^(8|11|18)/.test(String(x)) ? 'an' : 'a')

// ---- Exact two-level minimizer (Quine–McCluskey + brute-force cover), n ≤ 3. ----
// A cube {mask,val}: mask bits = variables present in the term; val bits = polarity.
type Cube = { mask: number; val: number }
type LibEntry = { ms: number[]; cov: Cube[]; terms: number; lits: number }
function primesOf(minterms: number[], n: number): Cube[] {
  let cubes: Cube[] = minterms.map(m => ({ mask: (1 << n) - 1, val: m }))
  const primes = new Map<string, Cube>()
  const key = (c: Cube) => c.mask + ':' + c.val
  while (cubes.length) {
    const merged = new Set<string>(), next = new Map<string, Cube>()
    for (let i = 0; i < cubes.length; i++) for (let j = i + 1; j < cubes.length; j++) {
      const a = cubes[i], b = cubes[j], d = a.val ^ b.val
      if (a.mask === b.mask && popcount(d) === 1 && (d & a.mask) === d) {
        merged.add(key(a)); merged.add(key(b))
        const c = { mask: a.mask & ~d, val: a.val & ~d }
        next.set(key(c), c)
      }
    }
    for (const c of cubes) if (!merged.has(key(c))) primes.set(key(c), c)
    cubes = [...next.values()]
  }
  return [...primes.values()]
}
function minCover(minterms: number[], n: number): Cube[] | null {
  const P = primesOf(minterms, n)
  let best: Cube[] | null = null, bestCost = Infinity
  for (let s = 1; s < (1 << P.length); s++) {
    const sel = P.filter((_, i) => s & (1 << i))
    const cost = sel.length * 100 + sel.reduce((t, c) => t + popcount(c.mask), 0)
    if (cost >= bestCost) continue
    if (minterms.every(m => sel.some(c => (m & c.mask) === (c.val & c.mask)))) { best = sel; bestCost = cost }
  }
  return best
}
const renderSOP = (cubes: Cube[], vars: string[], n: number) => cubes.map(c => {
  let t = ''
  // minterm bit (n-1-i) belongs to vars[i] (first listed variable is the MSB)
  for (let i = n - 1; i >= 0; i--) if (c.mask & (1 << i)) t += (c.val & (1 << i)) ? vars[n - 1 - i] : BAR[vars[n - 1 - i]]
  return t || '1'
}).join(' + ')
// Pre-verified library: every non-constant 2- and 3-variable function, minimized
// programmatically and re-checked against its truth table before being admitted.
const LIB: Record<number, LibEntry[]> = { 2: [], 3: [] }
for (const n of [2, 3]) for (let f = 1; f < (1 << (1 << n)) - 1; f++) {
  const ms = []
  for (let m = 0; m < (1 << n); m++) if (f & (1 << m)) ms.push(m)
  const cov = minCover(ms, n)
  if (!cov) continue
  const got = []
  for (let m = 0; m < (1 << n); m++) if (cov.some(c => (m & c.mask) === (c.val & c.mask))) got.push(m)
  if (got.join() !== ms.join()) continue // safety: cover must reproduce truth table exactly
  LIB[n].push({ ms, cov, terms: cov.length, lits: cov.reduce((t, c) => t + popcount(c.mask), 0) })
}

// ---------- 1. K-MAPS & COMBINATIONAL DESIGN ----------
const kmaps = (rng: RNG) => {
  const t = ri(rng, 1, 10)
  if (t <= 3) { // verified minimal SOP
    const n = chance(rng, 0.8) ? 3 : 2
    const vars = pick(rng, VARS[n])
    const e = pick(rng, LIB[n])
    const sop = renderSOP(e.cov, vars, n)
    const wrongs = shuffle(rng, LIB[n].filter(x => x !== e)).slice(0, 3).map(x => renderSOP(x.cov, vars, n))
    return mcq(rng, `Using a K-map, the minimal SOP of f(${vars.join(',')}) = Σm(${e.ms.join(',')}) is:`,
      sop, wrongs,
      `Group the 1-cells {${e.ms.join(',')}}: the minimal cover is ${sop} — ${e.terms} product term(s), ${e.lits} literal(s). A group of 2ᵏ cells eliminates k variables.`,
      n === 3 ? 'Hard' : 'Medium')
  }
  if (t === 4 || t === 5) { // term / literal counts of the verified minimum
    const n = chance(rng, 0.7) ? 3 : 2
    const vars = pick(rng, VARS[n])
    const e = pick(rng, LIB[n])
    const sop = renderSOP(e.cov, vars, n)
    const askTerms = t === 4
    const ans = askTerms ? e.terms : e.lits
    return mcq(rng, `The minimal SOP of f(${vars.join(',')}) = Σm(${e.ms.join(',')}) contains how many ${askTerms ? 'product terms' : 'literals (counting repetitions)'}?`,
      ans, near(rng, ans, 3),
      `K-map grouping gives ${sop}: ${e.terms} term(s) and ${e.lits} literal(s) in total.`, 'Hard')
  }
  if (t === 6) { // map size
    const n = ri(rng, 2, 6)
    return mcq(rng, `A Karnaugh map for a Boolean function of ${n} variables contains how many cells?`,
      2 ** n, [2 ** (n - 1), 2 ** (n + 1), n * n],
      `One cell per minterm: 2${sup(n)} = ${2 ** n}.`)
  }
  if (t === 7) { // group size ↔ literals / eliminated variables
    const n = ri(rng, 3, 5), k = ri(rng, 1, Math.min(4, n)), g = 2 ** k
    const elim = chance(rng, 0.5)
    const ans = elim ? k : n - k
    return mcq(rng, `In a ${n}-variable K-map, a valid group of ${g} adjacent 1-cells ${elim ? 'eliminates how many variables' : 'yields a product term with how many literals'}?`,
      ans, near(rng, ans, 3),
      `${g} = 2${sup(k)} cells → ${k} variable(s) eliminated; the term keeps ${n} − ${k} = ${n - k} literal(s).`)
  }
  if (t === 8) { // invalid group size
    const bad = pick(rng, [3, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15])
    const wrongs = shuffle(rng, [1, 2, 4, 8, 16]).slice(0, 3)
    return mcq(rng, 'Which of the following is NOT a valid group size on a Karnaugh map?',
      bad, wrongs,
      `Groups must contain 2ᵏ cells (1, 2, 4, 8, 16…). ${bad} is not a power of two.`)
  }
  if (t === 9) { // Σm ↔ ΠM, or don't-care cell budget
    const n = chance(rng, 0.6) ? 3 : 2
    if (chance(rng, 0.7)) {
      const vars = pick(rng, VARS[n])
      const all = [...Array(1 << n).keys()]
      let ms = shuffle(rng, all).slice(0, ri(rng, 1, (1 << n) - 1)).sort((a, b) => a - b)
      const comp = all.filter(m => !ms.includes(m))
      const alt = comp.includes(0) ? comp.filter(x => x !== 0) : [0, ...comp]
      return mcq(rng, `f(${vars.join(',')}) = Σm(${ms.join(',')}) written in canonical POS form is:`,
        `ΠM(${comp.join(',')})`, [`ΠM(${ms.join(',')})`, `Σm(${comp.join(',')})`, `ΠM(${alt.join(',')})`],
        `Maxterm indices are the rows where f = 0, i.e. the complement of {${ms.join(',')}} within 0…${(1 << n) - 1} → {${comp.join(',')}}.`)
    }
    const N = 2 ** n, m = ri(rng, 1, N - 2), d = ri(rng, 1, N - m - 1)
    return mcq(rng, `A ${n}-variable function has ${m} minterms and ${d} don't-care terms. At most how many K-map cells may be covered by groups of 1s?`,
      m + d, near(rng, m + d, 3),
      `Don't-cares may be used as 1s to enlarge groups: ${m} + ${d} = ${m + d} cells.`)
  }
  // t === 10: adder expressions & NAND-only realization counts (verified constructions)
  const items: [string, string, string[], string][] = [
    ['The SUM output of a half adder with inputs A, B is:', 'A ⊕ B', ['A·B', 'A + B', 'A ⊙ B'], 'Sum is 1 when inputs differ → XOR; carry is A·B.'],
    ['The CARRY output of a half adder with inputs A, B is:', 'A·B', ['A ⊕ B', 'A + B', 'Ā·B̄'], 'Carry is 1 only when both inputs are 1.'],
    ['The SUM output of a full adder (A, B, Cin) is:', 'A ⊕ B ⊕ Cin', ['A·B·Cin', 'A + B + Cin', 'A ⊕ B'], 'Sum = odd parity of the three inputs.'],
    ['The CARRY output of a full adder (A, B, Cin) is:', 'A·B + Cin·(A ⊕ B)', ['A ⊕ B ⊕ Cin', 'A·B + Cin', 'A·B·Cin'], 'Cout = AB + ACin + BCin = AB + Cin(A ⊕ B).'],
    ['A full adder can be built from:', 'Two half adders and one OR gate', ['Two half adders and one AND gate', 'Three half adders', 'One half adder and one OR gate'], 'HA1 adds A,B; HA2 adds that sum to Cin; OR combines the two carries.'],
    ['Minimum 2-input NAND gates needed to realize A ⊕ B:', '4', ['2', '3', '5'], 'Standard 4-NAND XOR construction.'],
    ['Minimum 2-input NAND gates needed to realize A ⊙ B (XNOR):', '5', ['3', '4', '6'], 'XOR (4 NANDs) plus one inverting NAND.'],
    ['Minimum 2-input NAND gates needed for a half adder:', '5', ['4', '6', '3'], 'Shared-inverter construction: 4 NANDs give XOR, one more gives the carry.'],
    ['Minimum 2-input NAND gates needed for a full adder:', '9', ['8', '10', '6'], 'Two 4-NAND XORs plus one NAND for the carry (shared internal node).'],
    ['Minimum 2-input NAND gates to realize F = A·B + C·D:', '3', ['4', '5', '2'], 'F = ((AB)′·(CD)′)′ = NAND(NAND(A,B), NAND(C,D)).']
  ]
  const [q, a, w, s] = pick(rng, items)
  return mcq(rng, q, a, w, s, 'Hard')
}
// ---------- 2. FLIP-FLOPS ----------
// Next-state logic: SR = S + R̄Q (SR=0), JK = JQ̄ + K̄Q, D = D, T = T ⊕ Q.
const ffNext = (type: string, q: number, x: Record<string, number>) => {
  if (type === 'SR') return (x.S && x.R) ? null : (x.S | ((1 - x.R) & q))
  if (type === 'JK') return (x.J & (1 - q)) | ((1 - x.K) & q)
  if (type === 'D') return x.D
  return x.T ^ q
}
const flipFlops = (rng: RNG) => {
  const t = ri(rng, 1, 10)
  if (t <= 2) { // present state + inputs → next state
    const type = pick<'SR' | 'JK' | 'D' | 'T'>(rng, ['SR', 'JK', 'D', 'T'])
    const q = ri(rng, 0, 1)
    const x: Record<string, number> = type === 'SR' ? { S: ri(rng, 0, 1), R: ri(rng, 0, 1) }
      : type === 'JK' ? { J: ri(rng, 0, 1), K: ri(rng, 0, 1) }
      : type === 'D' ? { D: ri(rng, 0, 1) } : { T: ri(rng, 0, 1) }
    const inStr = Object.entries(x).map(([k, v]) => `${k}=${v}`).join(', ')
    const nx = ffNext(type, q, x)
    if (nx === null) return mcq(rng, `An SR flip-flop has Q=${q} and inputs ${inStr}. Just after the active clock edge, Q(next) is:`,
      'Indeterminate (forbidden input)', ['0', '1', 'Q̄ (toggles)'],
      'S=R=1 violates the SR=0 constraint: both outputs are forced equal and the next state is undefined.', 'Hard')
    const eq = { SR: 'Q⁺ = S + R̄·Q', JK: 'Q⁺ = J·Q̄ + K̄·Q', D: 'Q⁺ = D', T: 'Q⁺ = T ⊕ Q' }[type]
    return mcq(rng, `A ${type} flip-flop has present state Q=${q} and inputs ${inStr}. Just after the active clock edge, Q(next) is:`,
      nx, [1 - nx, 'No change possible', 'Indeterminate'],
      `${eq}; substituting ${inStr}, Q=${q} gives Q(next) = ${nx}.`)
  }
  if (t === 3) { // excitation tables
    const type = pick<'SR' | 'JK' | 'D' | 'T'>(rng, ['SR', 'JK', 'D', 'T'])
    const q = ri(rng, 0, 1), qn = ri(rng, 0, 1)
    let ans: string, wrongs: string[]
    if (type === 'JK') {
      ans = q === 0 ? (qn === 0 ? 'J=0, K=X' : 'J=1, K=X') : (qn === 0 ? 'J=X, K=1' : 'J=X, K=0')
      wrongs = ['J=0, K=X', 'J=1, K=X', 'J=X, K=1', 'J=X, K=0'].filter(s => s !== ans)
    } else if (type === 'SR') {
      ans = q === 0 ? (qn === 0 ? 'S=0, R=X' : 'S=1, R=0') : (qn === 0 ? 'S=0, R=1' : 'S=X, R=0')
      wrongs = ['S=0, R=X', 'S=1, R=0', 'S=0, R=1', 'S=X, R=0'].filter(s => s !== ans)
    } else if (type === 'D') {
      ans = `D=${qn}`; wrongs = [`D=${1 - qn}`, 'D=Q', 'D=Q̄']
    } else {
      ans = `T=${q ^ qn}`; wrongs = [`T=${1 - (q ^ qn)}`, 'T=Q', 'T=1']
    }
    return mcq(rng, `To make a ${type} flip-flop transition from Q=${q} to Q(next)=${qn}, the required inputs are:`,
      ans, wrongs,
      `From the ${type} excitation table, the ${q}→${qn} transition needs ${ans} (X = don't-care).`)
  }
  if (t === 4 || t === 5) { // input sequence → final state (traced step by step)
    const type = pick(rng, ['T', 'JK', 'D'])
    const len = ri(rng, 4, 6)
    let q = ri(rng, 0, 1)
    const q0 = q, trace = [q], ins = []
    for (let i = 0; i < len; i++) {
      const x: Record<string, number> = type === 'T' ? { T: ri(rng, 0, 1) } : type === 'D' ? { D: ri(rng, 0, 1) } : { J: ri(rng, 0, 1), K: ri(rng, 0, 1) }
      ins.push(type === 'JK' ? `(${x.J},${x.K})` : String(Object.values(x)[0]))
      q = ffNext(type, q, x)!; trace.push(q)
    }
    return mcq(rng, `A ${type} flip-flop starts at Q=${q0}. On successive clock edges its ${type === 'JK' ? '(J,K) inputs' : type + ' inputs'} are ${ins.join(', ')}. The final value of Q is:`,
      q, [1 - q, 'Cannot be determined', 'It oscillates'],
      `Apply ${type === 'T' ? 'Q⁺=T⊕Q' : type === 'D' ? 'Q⁺=D' : 'Q⁺=JQ̄+K̄Q'} at each edge: Q goes ${trace.join('→')}.`)
  }
  if (t === 6) { // T flip-flop chain as frequency divider
    const n = ri(rng, 1, 6), k = ri(rng, 2, 60), f = k * (2 ** n)
    return mcq(rng, `A cascade of ${n} T flip-flop${n > 1 ? 's' : ''} (each with T=1, output clocking the next) is driven by a ${f} kHz clock. The frequency at the final output is:`,
      `${k} kHz`, [`${f} kHz`, `${k * 2} kHz`, `${fmt(k / 2)} kHz`],
      `Each T flip-flop with T=1 toggles once per input cycle → divides by 2. ${n} stage(s): ${f}/2${sup(n)} = ${k} kHz.`)
  }
  if (t === 7) { // flip-flop count for n states
    const N = ri(rng, 5, 100)
    const ans = ceilLog2(N)
    return mcq(rng, `A sequential circuit must cycle through ${N} distinct states. The minimum number of flip-flops required is:`,
      ans, near(rng, ans, 2),
      `Need 2ᵏ ≥ ${N}: 2${sup(ans - 1)} = ${2 ** (ans - 1)} < ${N} ≤ ${2 ** ans} = 2${sup(ans)} → k = ${ans}.`)
  }
  if (t === 8) { // race-around condition, numeric
    const w = ri(rng, 10, 100), d = ri(rng, 5, 60)
    const yes = w > d
    return mcq(rng, `A level-triggered JK flip-flop has J=K=1. The clock pulse width is ${w} ns and its propagation delay is ${d} ns. Will the race-around condition occur?`,
      yes ? 'Yes — the output toggles repeatedly while the clock is high' : 'No — the pulse ends before the output change can feed back',
      [yes ? 'No — the pulse ends before the output change can feed back' : 'Yes — the output toggles repeatedly while the clock is high',
        'Only if J≠K', 'Race-around is independent of pulse width'],
      `Race-around needs pulse width > propagation delay: ${w} ns ${yes ? '>' : '≤'} ${d} ns → ${yes ? 'oscillation (fix: master-slave or edge triggering)' : 'safe'}.`, 'Hard')
  }
  if (t === 9) { // characteristic equations & type conversions
    const items: [string, string, string[], string][] = [
      ['The characteristic equation of an SR flip-flop (with constraint SR=0) is:', 'Q(next) = S + R̄·Q', ['Q(next) = S·R̄ + Q', 'Q(next) = S ⊕ Q', 'Q(next) = R + S̄·Q'], 'Set dominates; reset clears; otherwise hold: Q⁺ = S + R̄Q.'],
      ['The characteristic equation of a JK flip-flop is:', 'Q(next) = J·Q̄ + K̄·Q', ['Q(next) = J·Q + K̄·Q̄', 'Q(next) = J ⊕ K', 'Q(next) = J + K̄'], 'J sets when Q=0; K resets when Q=1; J=K=1 toggles.'],
      ['The characteristic equation of a D flip-flop is:', 'Q(next) = D', ['Q(next) = D ⊕ Q', 'Q(next) = D̄', 'Q(next) = D·Q'], 'The output simply follows (delays) the D input by one clock.'],
      ['The characteristic equation of a T flip-flop is:', 'Q(next) = T ⊕ Q', ['Q(next) = T·Q', 'Q(next) = T + Q', 'Q(next) = T̄ ⊕ Q'], 'T=1 toggles, T=0 holds.'],
      ['To convert a JK flip-flop into a D flip-flop, connect:', 'J = D and K = D̄ (one inverter)', ['J = K = D', 'J = D̄ and K = D', 'J = D ⊕ Q, K = D'], 'K = J̄ makes Q⁺ = JQ̄ + JQ = J = D.'],
      ['To convert a D flip-flop into a T flip-flop, connect:', 'D = T ⊕ Q', ['D = T', 'D = T·Q̄', 'D = T ⊙ Q'], 'Feeding T ⊕ Q back makes Q⁺ = T ⊕ Q, the T characteristic.'],
      ['To convert a JK flip-flop into a T flip-flop, connect:', 'J = K = T', ['J = T, K = T̄', 'J = T̄, K = T', 'J = T ⊕ Q, K = T'], 'J=K=T gives Q⁺ = TQ̄ + T̄Q = T ⊕ Q, the toggle characteristic.'],
      ['To convert an SR flip-flop into a D flip-flop, connect:', 'S = D and R = D̄ (one inverter)', ['S = R = D', 'S = D̄, R = D', 'S = D ⊕ Q, R = D'], 'The inverter guarantees SR=0 and Q⁺ = D + D·Q = D.'],
      ['A JK flip-flop with J=K=1 behaves exactly like a:', 'T flip-flop with T=1', ['D flip-flop', 'SR flip-flop with S=R=0', 'Latch'], 'Q⁺ = Q̄: it toggles on every active clock edge.']
    ]
    const [q, a, w, s] = pick(rng, items)
    return mcq(rng, q, a, w, s)
  }
  // t === 10: timing & triggering concepts
  const items: [string, string, string[], string][] = [
    ['Setup time of a flip-flop is the minimum time the data input must be stable:', 'Before the active clock edge', ['After the active clock edge', 'Only while the clock is low', 'Between two clock pulses'], 'Setup is measured before the sampling edge.'],
    ['Hold time of a flip-flop is the minimum time the data input must remain stable:', 'After the active clock edge', ['Before the active clock edge', 'During the entire clock period', 'Only at power-up'], 'Hold is measured after the sampling edge.'],
    ['An edge-triggered flip-flop samples its inputs:', 'Only at the rising or falling clock transition', ['During the whole clock-high level', 'During the whole clock-low level', 'Continuously, like a latch'], 'Edge triggering ignores input changes away from the transition.'],
    ['The race-around problem of level-triggered JK flip-flops is solved by:', 'Master-slave construction or edge triggering', ['Raising the clock frequency', 'Keeping J=K=0', 'Adding an OR gate at the output'], 'Two-phase (master-slave) or edge sampling breaks the feedback loop during the pulse.'],
    ['In a positive-level master-slave flip-flop, the master is transparent while:', 'Clock is high; the slave updates the output when clock goes low', ['Clock is low; the slave updates when clock goes high', 'Both stages are always transparent', 'The enable input is low'], 'Master samples on high, slave transfers on the falling edge.'],
    ['A latch differs from a flip-flop because a latch is:', 'Level-sensitive (transparent while enabled)', ['Edge-triggered', 'Unable to store a bit', 'Always master-slave'], 'Latches follow inputs while enable is active; flip-flops sample at edges.']
  ]
  const [q, a, w, s] = pick(rng, items)
  return mcq(rng, q, a, w, s)
}

// ---------- 3. COMPUTER ARITHMETIC ----------
// Column carries for n-bit addition: cs[i] = carry INTO column i; cs[n] = carry out.
const addCarries = (a: number, b: number, n: number) => {
  let c = 0; const cs: number[] = []
  for (let i = 0; i < n; i++) {
    const ai = (a >> i) & 1, bi = (b >> i) & 1
    cs.push(c); c = (ai & bi) | (c & (ai ^ bi))
  }
  cs.push(c)
  return cs
}
const computerArithmetic = (rng: RNG) => {
  const t = ri(rng, 1, 14)
  if (t === 1 || t === 2) { // binary addition / carry counting
    const n = ri(rng, 5, 8)
    const a = ri(rng, 1, (1 << n) - 1), b = ri(rng, 1, (1 << n) - 1)
    const ab = bstr(a, n), bb = bstr(b, n)
    const cs = addCarries(a, b, n)
    if (t === 1) return mcq(rng, `Add the binary numbers ${ab}₂ and ${bb}₂. The sum is:`,
      (a + b).toString(2), [(a + b + 1).toString(2), (a ^ b).toString(2), (a + b - 1).toString(2)],
      `Column-wise addition with carries (into each column, LSB first): ${cs.join(',')}. ${a} + ${b} = ${a + b} = ${(a + b).toString(2)}₂.`)
    const cnt = cs.slice(1).reduce((s, c) => s + c, 0)
    return mcq(rng, `How many carries of 1 are generated (carry-out of any column, including the final carry) when adding ${ab}₂ + ${bb}₂?`,
      cnt, near(rng, cnt, 3),
      `Carry-out of each column, LSB→MSB: ${cs.slice(1).join(',')} → ${cnt} ones.`, 'Hard')
  }
  if (t === 3 || t === 4) { // 2's-complement addition: overflow & sign-bit carries
    const n = ri(rng, 4, 8), R = 1 << (n - 1)
    const a = ri(rng, -R, R - 1), b = ri(rng, -R, R - 1)
    const s = a + b, ov = s < -R || s > R - 1
    const wrapped = (((s + R) % (2 * R)) + 2 * R) % (2 * R) - R
    const cs = addCarries(a & (2 * R - 1), b & (2 * R - 1), n)
    const cin = cs[n - 1], cout = cs[n]
    if ((cin ^ cout) !== (ov ? 1 : 0)) return null // internal consistency guard
    const sol = `${a} + ${b} = ${s}; the ${n}-bit 2's-complement range is [−${R}, ${R - 1}]. Carry into sign bit = ${cin}, carry out = ${cout}; V = ${cin} ⊕ ${cout} = ${cin ^ cout}.`
    if (t === 3) return mcq(rng, `In ${n}-bit 2's-complement arithmetic, ${a} + ${b} gives:`,
      ov ? 'Overflow — the true sum is out of range' : String(s),
      ov ? [String(wrapped), String(s), `No overflow; result ${wrapped}`]
         : [String(wrapped === s ? s + 1 : wrapped), 'Overflow — the true sum is out of range', String(s + 1)],
      sol, 'Hard')
    return mcq(rng, `When adding two ${n}-bit 2's-complement numbers, the carry INTO the sign bit is ${cin} and the carry OUT of the sign bit is ${cout}. The overflow flag V is:`,
      cin ^ cout, [1 - (cin ^ cout), 'Always 0', 'Equal to the final carry-out'],
      `V = carry-in(sign) ⊕ carry-out(sign) = ${cin} ⊕ ${cout} = ${cin ^ cout}.`, 'Hard')
  }
  if (t === 5) { // representation ranges & value counts
    const n = ri(rng, 3, 12), R = 1 << (n - 1)
    const scheme = pick(rng, ["2's complement", "1's complement", "sign-magnitude"])
    const twos = scheme === "2's complement"
    if (chance(rng, 0.6)) {
      const ans = twos ? `[−${R}, +${R - 1}]` : `[−${R - 1}, +${R - 1}]`
      const wrongs = [twos ? `[−${R - 1}, +${R - 1}]` : `[−${R}, +${R - 1}]`, `[0, ${2 * R - 1}]`, `[−${R}, +${R}]`]
      return mcq(rng, `The range of integers representable in ${n}-bit ${scheme} is:`, ans, wrongs,
        twos ? `2's complement: −2${sup(n - 1)} … 2${sup(n - 1)}−1 = −${R} … ${R - 1} (one zero, ${2 * R} values).`
             : `${scheme}: −(2${sup(n - 1)}−1) … +(2${sup(n - 1)}−1) = −${R - 1} … ${R - 1} (two zeros).`)
    }
    const ans = twos ? 2 * R : 2 * R - 1
    return mcq(rng, `How many distinct integer values can ${n}-bit ${scheme} represent?`,
      ans, near(rng, ans, 3),
      twos ? `All ${2 * R} bit patterns are distinct values.` : `+0 and −0 are duplicate encodings → ${2 * R} − 1 = ${ans} distinct values.`)
  }
  if (t === 6) { // Booth recoding operation count
    const m = ri(rng, 4, 8), v = ri(rng, 1, (1 << m) - 1)
    let prev = 0, adds = 0, subs = 0
    const steps = []
    for (let i = 0; i < m; i++) {
      const bit = (v >> i) & 1, pair = `${bit}${prev}`
      const op = pair === '01' ? 'add' : pair === '10' ? 'subtract' : 'shift only'
      if (pair === '01') adds++; if (pair === '10') subs++
      steps.push(`${pair}:${op}`); prev = bit
    }
    const askSubs = chance(rng, 0.4)
    const ans = askSubs ? subs : adds + subs
    return mcq(rng, `In Booth's multiplication algorithm, the multiplier ${bstr(v, m)}₂ (an implicit 0 is appended to its right) requires how many ${askSubs ? 'subtract' : 'add/subtract'} operation(s)?`,
      ans, near(rng, ans, 3),
      `Scan (current,previous) pairs LSB→MSB: ${steps.join('; ')}. 01→add, 10→subtract, 00/11→shift only.`, 'Hard')
  }
  if (t === 7) { // partial products & product width
    const n = ri(rng, 3, 8), m = ri(rng, 3, 8)
    const askWidth = chance(rng, 0.5)
    const ans = askWidth ? n + m : m
    return mcq(rng, askWidth
      ? `Multiplying ${an(n)} ${n}-bit unsigned number by ${an(m)} ${m}-bit unsigned number, the product needs at most how many bits?`
      : `In shift-and-add binary multiplication of ${an(n)} ${n}-bit multiplicand by ${an(m)} ${m}-bit multiplier, how many partial products are generated?`,
      ans, near(rng, ans, 3),
      askWidth ? `Max product (2${sup(n)}−1)(2${sup(m)}−1) < 2${sup(n + m)} → ${n + m} bits suffice.`
               : `One partial product per multiplier bit → ${m}.`)
  }
  if (t === 8) { // parity bit generation
    const len = ri(rng, 6, 12), v = ri(rng, 0, (1 << len) - 1)
    const s = bstr(v, len), ones = popcount(v)
    const even = chance(rng, 0.5)
    const ans = even ? ones & 1 : 1 - (ones & 1)
    return mcq(rng, `The ${even ? 'even' : 'odd'}-parity bit to be appended to the data word ${s} is:`,
      ans, [1 - ans, 'No parity bit is needed', 'Two parity bits are needed'],
      `The word has ${ones} one(s). ${even ? 'Even' : 'Odd'} parity makes the total count of 1s ${even ? 'even' : 'odd'} → parity bit = ${ans}.`)
  }
  if (t === 9) { // Hamming parity-bit budget
    const d = ri(rng, 2, 30)
    let p = 1; while ((1 << p) < d + p + 1) p++
    const askTotal = chance(rng, 0.4)
    const ans = askTotal ? d + p : p
    return mcq(rng, askTotal
      ? `A single-error-correcting Hamming code for ${d} data bits has a total codeword length of:`
      : `The minimum number of parity bits for a single-error-correcting Hamming code with ${d} data bits is:`,
      ans, near(rng, ans, 3),
      `Need 2ᵖ ≥ d + p + 1: p=${p - 1} gives ${1 << (p - 1)} < ${d + p}, p=${p} gives ${1 << p} ≥ ${d + p + 1}. ${askTotal ? `Length = ${d} + ${p} = ${ans}.` : ''}`, 'Hard')
  }
  if (t === 10) { // Hamming syndrome ↔ error position
    const len = pick(rng, [7, 15]), e = ri(rng, 1, len)
    if (chance(rng, 0.5)) return mcq(rng, `A Hamming-coded word (length ${len}) arrives with a single-bit error. The syndrome bits, read as a binary number, equal ${bstr(e, 4)}₂. The erroneous bit position is:`,
      e, near(rng, e, 3),
      `For a single-bit error the syndrome equals the binary index of the bad bit: ${bstr(e, 4)}₂ = ${e}.`)
    return mcq(rng, `In a Hamming code of length ${len}, a single-bit error at position ${e} produces the syndrome (binary):`,
      bstr(e, 4), [bstr((e % len) + 1, 4), bstr(e, 4).split('').reverse().join(''), bstr(e ^ 8, 4)],
      `Syndrome = binary representation of the error position: ${e} = ${bstr(e, 4)}₂.`, 'Hard')
  }
  if (t === 11) { // BCD (8421) addition with +6 correction
    const a = ri(rng, 0, 9), b = ri(rng, 0, 9), s = a + b
    const bcd = (x: number) => x < 10 ? bstr(x, 4) : '0001 ' + bstr(x - 10, 4)
    const wrongs = s > 9 ? [bstr(s, 4), bcd(s + 1), bcd(s - 1)] : ['0001 ' + bstr(s, 4), bcd(s + 1), bcd((s + 9) % 10)]
    return mcq(rng, `The 8421 BCD sum of the decimal digits ${a} and ${b} is:`,
      bcd(s), wrongs,
      s > 9 ? `${a} + ${b} = ${s} > 9 → add the correction 0110: ${bstr(s, 4)} + 0110 = 1 ${bstr(s - 10, 4)} → BCD 0001 ${bstr(s - 10, 4)}.`
            : `${a} + ${b} = ${s} ≤ 9, so no +0110 correction is needed → ${bstr(s, 4)}.`)
  }
  if (t === 12) { // excess-3 code
    const bcdOf = (x: number) => String(x).split('').map(d => bstr(+d, 4)).join(' ')
    const xs3Of = (x: number) => String(x).split('').map(d => bstr(+d + 3, 4)).join(' ')
    if (chance(rng, 0.3)) {
      const d = ri(rng, 0, 9)
      return mcq(rng, `The excess-3 word ${bstr(d + 3, 4)} represents the decimal digit:`,
        d, near(rng, d, 3),
        `Excess-3 stores digit + 3: ${bstr(d + 3, 4)}₂ = ${d + 3} → digit ${d + 3} − 3 = ${d}.`)
    }
    const v = ri(rng, 0, 99)
    return mcq(rng, `The excess-3 code of decimal ${v} is:`,
      xs3Of(v), [bcdOf(v), xs3Of((v + 1) % 100), xs3Of(v).replace(/[01]/g, c => c === '0' ? '1' : '0')],
      `Add 3 to each digit, then encode in 4-bit binary: ${String(v).split('').map(d => `${d}+3=${+d + 3}=${bstr(+d + 3, 4)}`).join('; ')}.`)
  }
  if (t === 13) { // IEEE-754 biased exponent (fields themselves live in the FP topic)
    const e = ri(rng, -126, 127)
    const bin = chance(rng, 0.5)
    return mcq(rng, `In IEEE-754 single precision, a normalized number with true exponent ${e} stores the exponent field as ${bin ? '(8-bit binary)' : '(decimal)'}:`,
      bin ? bstr(e + 127, 8) : String(e + 127),
      bin ? [bstr(e + 128, 8), bstr(e + 126, 8), bstr(127 - e, 8)] : near(rng, e + 127, 4),
      `Single precision uses bias 127: stored field = ${e} + 127 = ${e + 127}${bin ? ` = ${bstr(e + 127, 8)}₂` : ''}.`)
  }
  // t === 14: division & adder concepts
  const items: [string, string, string[], string][] = [
    ['In restoring division, if a trial subtraction makes the partial remainder negative, the algorithm:', 'Adds the divisor back (restores) and sets quotient bit 0', ['Keeps the negative remainder and sets quotient bit 1', 'Subtracts the divisor again', 'Stops with an error'], 'Restore = add divisor back; the failed subtraction yields quotient bit 0.'],
    ['In non-restoring division, when the partial remainder is negative, the next step is:', 'Shift left and ADD the divisor', ['Shift left and subtract the divisor', 'Restore first, then subtract', 'Shift right and add the divisor'], 'Non-restoring skips the restore step: negative remainder → shift, then add.'],
    ['Restoring division of an n-bit dividend by an n-bit divisor performs how many subtract/restore iterations?', 'n', ['n − 1', '2n', 'n + 1'], 'One iteration per quotient bit.'],
    ['Booth recoding of the bit pair (current, previous) = 01 directs the algorithm to:', 'Add the multiplicand', ['Subtract the multiplicand', 'Only shift', 'Complement the multiplicand'], '01 marks the start of a run of 1s → add; 10 marks the end → subtract.'],
    ['A carry-save adder speeds up multi-operand addition by:', 'Deferring carry propagation to a final adder', ['Using larger transistors', 'Skipping the sign bit', 'Adding in decimal'], 'It outputs sum and carry vectors separately; carries are resolved once at the end.'],
    ['The end-around carry (adding the final carry back into the LSB) is used in:', "1's-complement addition", ["2's-complement addition", 'BCD addition', 'Booth multiplication'], "1's complement is modulo 2ⁿ−1, so the carry-out wraps around."]
  ]
  const [q, a, w, s] = pick(rng, items)
  return mcq(rng, q, a, w, s, 'Hard')
}

// ---------- 4. REGISTERS & COUNTERS ----------
const registersCounters = (rng: RNG) => {
  const t = ri(rng, 1, 12)
  if (t === 1) { // ring vs Johnson state counts
    const n = ri(rng, 3, 10)
    const kind = pick(rng, ['ring', 'Johnson'])
    const states = kind === 'ring' ? n : 2 * n
    const askUnused = chance(rng, 0.4)
    const ans = askUnused ? (1 << n) - states : states
    return mcq(rng, askUnused
      ? `${AN(n)} ${n}-bit ${kind} counter uses ${states} of its 2${sup(n)} possible states. How many states are unused?`
      : `${AN(n)} ${n}-bit ${kind} counter has how many distinct states in its counting sequence?`,
      ans, near(rng, ans, 4),
      `${kind === 'ring' ? `A ring counter circulates a single 1 → ${n} states` : `A Johnson (twisted-ring) counter feeds Q̄ of the last stage back → 2×${n} = ${2 * n} states`}.${askUnused ? ` Unused: ${1 << n} − ${states} = ${ans}.` : ''}`)
  }
  if (t === 2) { // mod-N flip-flop count / max counts
    const variant = ri(rng, 1, 3)
    if (variant === 1) {
      const N = ri(rng, 3, 64), ans = ceilLog2(N)
      return mcq(rng, `A MOD-${N} counter requires at least how many flip-flops?`,
        ans, near(rng, ans, 2),
        `Need 2ᵏ ≥ ${N}: 2${sup(ans - 1)} = ${2 ** (ans - 1)} < ${N} ≤ ${2 ** ans} → ${ans} flip-flops.`)
    }
    const n = ri(rng, 3, 8)
    return variant === 2
      ? mcq(rng, `${AN(n)} ${n}-bit binary ripple counter counts from 0 up to a maximum of:`,
          (1 << n) - 1, [1 << n, (1 << (n - 1)) - 1, 2 * n],
          `All ${n} bits high: 2${sup(n)} − 1 = ${(1 << n) - 1} (it is a MOD-${1 << n} counter).`)
      : mcq(rng, `With ${n} flip-flops, the largest modulus a binary counter can have is:`,
          1 << n, [(1 << n) - 1, 2 * n, 1 << (n - 1)],
          `${n} flip-flops encode 2${sup(n)} = ${1 << n} states → MOD-${1 << n} maximum.`)
  }
  if (t === 3) { // frequency division
    if (chance(rng, 0.5)) {
      const N = ri(rng, 2, 16), k = ri(rng, 2, 50), f = N * k
      return mcq(rng, `A MOD-${N} counter is driven by a ${f} kHz clock. The frequency of its terminal-count (one pulse per full cycle) output is:`,
        `${k} kHz`, [`${f} kHz`, `${k * N * 2} kHz`, `${fmt(f / 2)} kHz`],
        `f_out = f_in / modulus = ${f}/${N} = ${k} kHz.`)
    }
    const n = ri(rng, 2, 8), k = ri(rng, 1, 40), f = k * (1 << n)
    return mcq(rng, `${AN(n)} ${n}-bit ripple (binary) counter is clocked at ${f} kHz. The frequency of the MSB output is:`,
      `${k} kHz`, [`${f} kHz`, `${k * 2} kHz`, `${fmt(f / 2)} kHz`],
      `The MSB of ${an(n)} ${n}-bit binary counter toggles once per 2${sup(n)} input pulses: ${f}/2${sup(n)} = ${k} kHz.`)
  }
  if (t === 4) { // ripple counter delay & frequency limit
    const n = ri(rng, 3, 8), d = ri(rng, 4, 25)
    const total = n * d
    if (chance(rng, 0.5)) return mcq(rng, `${AN(n)} ${n}-bit ripple counter uses flip-flops with propagation delay ${d} ns each. The worst-case settling time after a clock edge is:`,
      `${total} ns`, [`${d} ns`, `${total + d} ns`, `${n + d} ns`],
      `Delays accumulate through the chain: ${n} × ${d} = ${total} ns (a synchronous counter would settle in ~${d} ns).`)
    const fmax = 1000 / total
    return mcq(rng, `${AN(n)} ${n}-bit ripple counter uses flip-flops of propagation delay ${d} ns each. The maximum clock frequency is approximately:`,
      `${fmt(fmax)} MHz`, [`${fmt(1000 / d)} MHz`, `${fmt(1000 / (total + d))} MHz`, `${fmt(fmax * 2)} MHz`],
      `f_max = 1/(n·t_pd) = 1/(${n}×${d} ns) = 1/${total} ns ≈ ${fmt(fmax)} MHz.`, 'Hard')
  }
  if (t === 5) { // decoder size
    const n = ri(rng, 2, 6)
    return chance(rng, 0.5)
      ? mcq(rng, `A binary decoder with ${n} input lines has how many output lines?`,
          1 << n, [2 * n, 1 << (n - 1), n * n],
          `An n-to-2ⁿ decoder asserts one of 2${sup(n)} = ${1 << n} outputs for each input code.`)
      : mcq(rng, `A decoder with ${1 << n} output lines (one active per code) needs how many input lines?`,
          n, near(rng, n, 2),
          `2ᵏ = ${1 << n} → k = ${n} input lines.`)
  }
  if (t === 6) { // multiplexer sizing & MUX trees
    const k = ri(rng, 2, 6), m = 1 << k
    const variant = ri(rng, 1, 3)
    if (variant === 1) return mcq(rng, `${AN(m)} ${m}-to-1 multiplexer requires how many select lines?`,
      k, near(rng, k, 2),
      `2ᵏ = ${m} data inputs → k = ${k} select lines.`)
    if (variant === 2) return mcq(rng, `A multiplexer with ${k} select lines has how many data inputs?`,
      m, [2 * k, 1 << (k - 1), k * k],
      `Each select code picks one input: 2${sup(k)} = ${m}.`)
    return mcq(rng, `How many 2-to-1 multiplexers are needed to build a ${m}-to-1 multiplexer?`,
      m - 1, [m, m / 2, m + 1],
      `A MUX tree halving each level: ${m / 2} + ${m / 4} + … + 1 = ${m} − 1 = ${m - 1}.`, 'Hard')
  }
  if (t === 7) { // demultiplexer
    const k = ri(rng, 2, 5), m = 1 << k
    return chance(rng, 0.5)
      ? mcq(rng, `A 1-to-${m} demultiplexer has how many select lines?`,
          k, near(rng, k, 2),
          `The select code chooses one of ${m} = 2${sup(k)} outputs → ${k} lines.`)
      : mcq(rng, `A demultiplexer with ${k} select lines routes its single data input to one of how many outputs?`,
          m, [2 * k, 1 << (k - 1), k + 1],
          `1-to-2ᵏ DEMUX: 2${sup(k)} = ${m} outputs.`)
  }
  if (t === 8) { // encoder
    const n = ri(rng, 2, 5)
    return chance(rng, 0.5)
      ? mcq(rng, `A binary encoder with ${1 << n} input lines (one active at a time) produces how many output bits?`,
          n, near(rng, n, 2),
          `Encoding ${1 << n} = 2${sup(n)} lines needs ${n} bits.`)
      : mcq(rng, `An octal-to-binary (8-to-3) encoder has how many inputs and outputs?`,
          '8 inputs, 3 outputs', ['3 inputs, 8 outputs', '8 inputs, 8 outputs', '4 inputs, 2 outputs'],
          `2³ = 8 input lines are encoded into 3 bits.`)
  }
  if (t === 9) { // shift register content after logical / circular shifts
    const v = ri(rng, 0, 255), k = ri(rng, 1, 3)
    const dir = pick(rng, ['left', 'right']), rot = chance(rng, 0.5)
    const shift = (x: number, kk: number, d: string, r: boolean) => d === 'left'
      ? (r ? ((x << kk) | (x >>> (8 - kk))) & 255 : (x << kk) & 255)
      : (r ? (x >>> kk) | ((x << (8 - kk)) & 255) : x >>> kk)
    const res = shift(v, k, dir, rot)
    const wrongs = [bstr(shift(v, k, dir === 'left' ? 'right' : 'left', rot), 8),
      bstr(shift(v, k, dir, !rot), 8), bstr(res ^ 255, 8)]
    return mcq(rng, `An 8-bit register holds ${bstr(v, 8)}. After ${k} ${rot ? 'circular (rotate)' : 'logical (zero-fill)'} ${dir} shift(s), it holds:`,
      bstr(res, 8), wrongs,
      rot ? `Rotation wraps bits around: ${bstr(v, 8)} → ${bstr(res, 8)} after ${k} ${dir} rotate(s).`
          : `Logical shifts fill vacated bits with 0: ${bstr(v, 8)} → ${bstr(res, 8)}.`)
  }
  if (t === 10) { // serial load clock counts
    const n = ri(rng, 3, 16)
    const kind = pick(rng, ['SISO', 'SIPO'])
    return mcq(rng, `Serially loading ${an(n)} ${n}-bit word into ${an(n)} ${n}-bit ${kind} shift register requires how many clock pulses?`,
      n, near(rng, n, 3),
      `One bit enters per clock edge → ${n} pulses. (PIPO would need just 1; a PISO needs ${n} − 1 shift pulses after parallel load.)`)
  }
  if (t === 11) { // MUX as universal function generator
    const n = ri(rng, 2, 5)
    return mcq(rng, `Any Boolean function of ${n} variables can be realized with a single multiplexer (the ${n} variables connected to the select lines) of size:`,
      `${1 << n}-to-1`, [`${1 << (n - 1)}-to-1`, `${n}-to-1`, `${2 * n}-to-1`],
      `With all ${n} variables on select lines, each data input is tied to the function's value for that minterm → 2${sup(n)} = ${1 << n} inputs.`)
  }
  // t === 12: structural concepts
  const items: [string, string, string[], string][] = [
    ['The third output state of a tri-state buffer is:', 'High impedance (electrically disconnected)', ['Logic 0.5', 'A stored previous value', 'Negative voltage'], 'Enable low → output floats, letting other devices drive the bus.'],
    ['Tri-state buffers are essential for:', 'Sharing a common bus among multiple devices', ['Increasing gate fan-in', 'Storing one bit', 'Dividing clock frequency'], 'Only one enabled driver may talk on the bus at a time.'],
    ['A universal shift register (e.g. 74194) supports which modes?', 'Hold, shift left, shift right, parallel load', ['Only shift left', 'Only parallel load', 'Shift and complement only'], 'Mode-select inputs choose among the four operations.'],
    ['In a synchronous counter, all flip-flops are clocked:', 'Simultaneously by the common clock', ['One after another by the previous stage', 'Only on reset', 'By the decoded output'], 'Hence delay ≈ one FF delay, independent of counter width.'],
    ['A priority encoder differs from a plain encoder because it:', 'Encodes the highest-priority active input when several are active', ['Uses fewer output bits', 'Needs no inputs', 'Only works with active-low outputs'], 'Plain encoders assume exactly one active input; priority encoders resolve conflicts.'],
    ['The fastest register configuration for storing an n-bit word in one clock pulse is:', 'PIPO (parallel-in, parallel-out)', ['SISO', 'SIPO', 'PISO'], 'All bits load together on a single clock edge.'],
    ['A PISO register is primarily used for:', 'Parallel-to-serial conversion', ['Serial-to-parallel conversion', 'Frequency multiplication', 'Error correction'], 'Load n bits in parallel, then shift them out one per clock.']
  ]
  const [q, a, w, s] = pick(rng, items)
  return mcq(rng, q, a, w, s)
}

// ---------- CURATED THEORY BANKS: [q, correct, w1, w2, w3, sol] ----------
const KMAP_BANK: McqRow[] = [
  ['K-map rows and columns are labelled in Gray-code order so that:',
    'Geometrically adjacent cells differ in exactly one variable',
    'Cells follow natural binary counting order', 'Diagonal cells become adjacent', 'Every row differs from the first in one bit',
    'Gray code changes one bit per step, which is what makes rectangular grouping equivalent to Boolean adjacency.'],
  ['In a 4-variable K-map, the four corner cells:',
    'Are mutually adjacent and can form a valid quad',
    'Are never adjacent', 'Can only be grouped in pairs', 'Form a group only if don\'t-cares exist',
    'The map wraps horizontally and vertically (folds into a torus), so all four corners share the same two literals.'],
  ['A group of 8 cells (octet) in a 4-variable K-map eliminates how many variables?',
    '3', '1', '2', '4',
    '8 = 2³ cells eliminate 3 variables, leaving a single literal.'],
  ['Don\'t-care conditions in K-map simplification:',
    'May be treated as 1 or 0, whichever yields larger groups',
    'Must always be treated as 1', 'Must always be treated as 0', 'Cannot be grouped with minterms',
    'Don\'t-cares are unused input combinations; assigning them freely minimizes the expression. They need not all be covered.'],
  ['An essential prime implicant is a prime implicant that:',
    'Covers at least one minterm covered by no other prime implicant',
    'Covers the largest number of cells', 'Contains every variable', 'Is formed only from don\'t-care cells',
    'Such a minterm forces the implicant into every minimal cover — it is essential.'],
  ['A prime implicant of a function is:',
    'A product term (group of 1-cells) that cannot be merged into a larger valid group',
    'Any group of adjacent cells', 'The smallest possible group', 'A group containing at least one don\'t-care',
    'Prime = maximal: removing any literal would make it cover a 0-cell.'],
  ['The canonical SOP form of a function is a:',
    'Sum (OR) of minterms', 'Product of maxterms', 'Sum of maxterms', 'Product of minterms',
    'SOP = Σm: OR of the AND-terms for every row where f = 1.'],
  ['The canonical POS form of a function is a:',
    'Product (AND) of maxterms', 'Sum of minterms', 'Product of minterms', 'Sum of maxterms',
    'POS = ΠM: AND of the OR-terms for every row where f = 0.'],
  ['f(A,B,C) = Σm(0,2,4,6) simplifies to:',
    'C̄', 'C', 'Ā', 'B̄',
    'All listed minterms have C = 0 (even indices); A and B take every combination → f = C̄.'],
  ['f(A,B,C) = Σm(1,3,5,7) simplifies to:',
    'C', 'C̄', 'A', 'B',
    'All listed minterms are odd → C = 1 throughout; A, B vary over all values → f = C.'],
  ['f(A,B) = Σm(1,2,3) simplifies to:',
    'A + B', 'A·B', 'A ⊕ B', 'Ā + B̄',
    'f = ĀB + AB̄ + AB = ĀB + A(B̄+B) = ĀB + A = A + B (the only 0 is at 00).'],
  ['f(A,B) = Σm(0,3) is equivalent to:',
    'A XNOR B (Ā·B̄ + A·B)', 'A XOR B', 'A + B', 'A·B',
    'f = 1 exactly when the inputs are equal → XNOR.'],
  ['The minimum number of 2-input NOR gates required to realize A ⊕ B (XOR) is:',
    '5', '3', '4', '2',
    'XNOR needs 4 NOR gates; one more NOR as an inverter gives XOR → 5. (From NANDs, XOR takes 4.)'],
  ['A static-1 hazard in a two-level SOP circuit appears as:',
    'A momentary 0 glitch when moving between adjacent 1-cells not covered by a common group',
    'A permanent oscillation of the output', 'A momentary 1 glitch in a POS circuit', 'An error only in sequential circuits',
    'Unequal gate delays briefly drop the output; covering the adjacent pair with a redundant (consensus) term removes it.'],
  ['Static hazards in combinational logic are eliminated by:',
    'Adding redundant prime implicants that bridge adjacent groups',
    'Adding inverters to every input', 'Increasing the fan-in of the gates', 'Treating all don\'t-cares as 0',
    'The redundant consensus term keeps the output asserted during the transition.'],
  ['The carry output of a full adder with inputs A, B, Cin is:',
    'A·B + Cin·(A ⊕ B)', 'A ⊕ B ⊕ Cin', 'A·B + Cin', 'A·B·Cin',
    'Cout = AB + ACin + BCin = AB + Cin(A ⊕ B); A·B + Cin fails for A=B=0, Cin=1.'],
  ['A full adder can be constructed from:',
    'Two half adders and one OR gate',
    'Two half adders and one AND gate', 'Three half adders', 'One half adder and two XOR gates',
    'HA1 forms A⊕B and AB; HA2 adds Cin; the OR merges the two carries.'],
  ['With the n variables applied to its select lines, any n-variable Boolean function can be realized using one:',
    '2ⁿ-to-1 multiplexer', '2ⁿ⁻¹-to-1 multiplexer', 'n-to-1 multiplexer', '1-to-2ⁿ demultiplexer',
    'Each data input is hard-wired to the function value (0/1) of the corresponding minterm.'],
  ['Using an 8-to-1 MUX to realize a 3-variable function, the data inputs are connected to:',
    'The function\'s minterm values (0 or 1)', 'The three variables', 'All logic 1', 'The maxterm values',
    'Variables drive the select lines; each data input carries f for that address.'],
  ['In a 3-variable K-map (A,B,C), cell m5 is adjacent to:',
    'm1, m4 and m7', 'm0, m2 and m6', 'm3, m6 and m7', 'm2, m4 and m6',
    'm5 = 101; flipping one bit gives 100 (m4), 111 (m7), 001 (m1).'],
  ['A 5-variable K-map is drawn as:',
    'Two 4-variable maps stacked, with corresponding cells adjacent across the layers',
    'A single 5×5 grid', 'A 32×1 strip', 'Five separate 2-variable maps',
    '32 cells = two 16-cell layers; the fifth variable selects the layer, and mirror-position cells are adjacent.'],
  ['A two-level NAND–NAND circuit directly realizes which canonical-style form?',
    'SOP (sum of products)', 'POS (product of sums)', 'XOR of minterms', 'Product of maxterms',
    'AND-OR with bubbles pushed: NAND-NAND ≡ AND-OR, i.e. SOP.'],
  ['A two-level NOR–NOR circuit directly realizes which form?',
    'POS (product of sums)', 'SOP (sum of products)', 'NAND of minterms', 'XNOR of maxterms',
    'NOR-NOR ≡ OR-AND by duality, i.e. POS.'],
  ['f(A,B,C) = Σm(0,1,2,3) simplifies to:',
    'Ā', 'A', 'B̄', 'C̄',
    'The four minterms are exactly the rows with A = 0 → the quad gives Ā.'],
  ['The maxterm M₃ of three variables (A,B,C) is:',
    'A + B̄ + C̄', 'Ā + B + C', 'Ā·B·C', 'A·B̄·C̄',
    '3 = 011: a maxterm ORs the variables, complementing those whose bit is 1 → A + B̄ + C̄ (it is 0 only at 011).'],
  ['The minterm m₅ of three variables (A,B,C) is:',
    'A·B̄·C', 'A·B·C̄', 'Ā·B·C̄', 'A + B̄ + C',
    '5 = 101: AND the variables, complementing those whose bit is 0 → A·B̄·C.']
]

const FF_BANK: McqRow[] = [
  ['The key difference between a latch and a flip-flop is:',
    'A latch is level-sensitive; a flip-flop is edge-triggered',
    'A latch is edge-triggered; a flip-flop is level-sensitive',
    'A latch stores two bits', 'A flip-flop needs no clock',
    'Latches are transparent while enabled; flip-flops sample only at a clock transition.'],
  ['How many stable states does a flip-flop have?',
    '2', '1', '3', '4',
    'It is a bistable multivibrator: Q = 0 or Q = 1.'],
  ['Which input combination is forbidden in an SR flip-flop?',
    'S=1, R=1', 'S=0, R=0', 'S=1, R=0', 'S=0, R=1',
    'S=R=1 forces both outputs equal and leaves the next state indeterminate; the constraint is SR=0.'],
  ['The characteristic equation of the SR flip-flop (SR=0) is:',
    'Q(next) = S + R̄·Q', 'Q(next) = S·R + Q', 'Q(next) = S ⊕ R', 'Q(next) = R + S̄·Q',
    'Set forces 1, reset forces 0, S=R=0 holds: Q⁺ = S + R̄Q.'],
  ['The characteristic equation of the JK flip-flop is:',
    'Q(next) = J·Q̄ + K̄·Q', 'Q(next) = J·Q + K·Q̄', 'Q(next) = J ⊕ K', 'Q(next) = J + K',
    'J acts like set when Q=0, K like reset when Q=1; J=K=1 gives Q⁺ = Q̄ (toggle).'],
  ['The characteristic equation of the T flip-flop is:',
    'Q(next) = T ⊕ Q', 'Q(next) = T·Q', 'Q(next) = T + Q', 'Q(next) = T̄',
    'T=1 toggles, T=0 holds — exactly XOR.'],
  ['A JK flip-flop with J=K=1 acts as a:',
    'T flip-flop with T=1 (toggle)', 'D flip-flop', 'SR latch with S=R=0', 'Buffer',
    'Q⁺ = Q̄ on every active edge.'],
  ['The race-around condition occurs in:',
    'A level-triggered JK flip-flop with J=K=1 when the clock pulse width exceeds the propagation delay',
    'Any edge-triggered JK flip-flop', 'A D flip-flop with D=1', 'An SR flip-flop with S=R=0',
    'The toggling output feeds back while the clock is still high, causing repeated transitions within one pulse.'],
  ['Race-around is eliminated by:',
    'Using a master-slave configuration or edge triggering',
    'Increasing the clock frequency', 'Keeping J=K=0', 'Adding an OR gate at the output',
    'Both fixes prevent feedback from reaching the input while sampling is active.'],
  ['In a master-slave flip-flop (positive-level master), the master samples inputs while:',
    'The clock is high; the slave drives the output when the clock goes low',
    'The clock is low; the slave drives the output when the clock goes high',
    'Both stages are transparent at all times', 'The output is fed back to the input',
    'The two phases are never transparent together, so the output changes once per pulse.'],
  ['Setup time is the minimum interval the data must be stable:',
    'Before the active clock edge', 'After the active clock edge', 'Only while clock is low', 'Between power-up and reset',
    'Setup is a pre-edge requirement; violating it risks metastability.'],
  ['Hold time is the minimum interval the data must remain stable:',
    'After the active clock edge', 'Before the active clock edge', 'For one full clock period', 'Only during reset',
    'Hold is a post-edge requirement.'],
  ['Metastability in a flip-flop occurs when:',
    'Setup/hold violations leave the output hovering between 0 and 1 for an unpredictable time',
    'The clock frequency is too low', 'Both outputs are always 0', 'The flip-flop is edge-triggered',
    'The internal feedback loop fails to resolve quickly to a valid logic level.'],
  ['Metastability when crossing clock domains is commonly mitigated by:',
    'Cascading two or more synchronizer flip-flops',
    'Increasing gate fan-out', 'Replacing flip-flops with SR latches', 'Removing the clock',
    'Each extra stage gives the metastable state another full cycle to resolve, shrinking failure probability.'],
  ['To convert a JK flip-flop into a D flip-flop:',
    'Connect J = D and K = D̄ through an inverter',
    'Connect J = K = D', 'Connect J = D̄ and K = D', 'Connect J = D ⊕ Q and K = D',
    'K = J̄ gives Q⁺ = JQ̄ + JQ = J = D, and J·K = 0 always.'],
  ['To convert a D flip-flop into a T flip-flop:',
    'Feed D = T ⊕ Q back from the output',
    'Connect D = T', 'Connect D = T·Q', 'Connect D = T̄',
    'Then Q⁺ = T ⊕ Q, the T characteristic equation.'],
  ['To convert a JK flip-flop into a T flip-flop:',
    'Tie J = K = T', 'Tie J = T, K = T̄', 'Tie J = T̄, K = T', 'Tie J = Q, K = T',
    'J=K=T yields Q⁺ = TQ̄ + T̄Q = T ⊕ Q.'],
  ['To convert an SR flip-flop into a D flip-flop:',
    'Connect S = D and R = D̄ through an inverter',
    'Connect S = R = D', 'Connect S = D̄ and R = D', 'Connect S = D ⊕ Q and R = D',
    'The inverter enforces SR=0 and Q⁺ = D + D·Q = D.'],
  ['The D flip-flop is also known as the:',
    'Delay flip-flop', 'Divide flip-flop', 'Dual flip-flop', 'Dynamic flip-flop',
    'It delays the input by one clock: Q(next) = D.'],
  ['A T flip-flop with T=1 driven by a clock of frequency f produces at Q a frequency of:',
    'f/2', 'f', '2f', 'f/4',
    'One full output cycle takes two input cycles (toggle on each edge).'],
  ['From the JK excitation table, the transition Q: 0→1 requires:',
    'J=1, K=X', 'J=0, K=X', 'J=X, K=1', 'J=X, K=0',
    'From 0, only J=1 can set the flip-flop; K is a don\'t-care.'],
  ['From the JK excitation table, the transition Q: 1→0 requires:',
    'J=X, K=1', 'J=1, K=X', 'J=0, K=X', 'J=X, K=0',
    'From 1, only K=1 can reset it; J is a don\'t-care.'],
  ['From the SR excitation table, the transition Q: 1→1 requires:',
    'S=X, R=0', 'S=0, R=X', 'S=1, R=1', 'S=0, R=1',
    'R must be 0 to avoid resetting; S may be 0 (hold) or 1 (set) — don\'t-care.'],
  ['From the T excitation table, the transition Q: 0→0 requires:',
    'T=0', 'T=1', 'T=X', 'T=Q',
    'No change means no toggle → T=0.'],
  ['Asynchronous (ripple) counters differ from synchronous counters because:',
    'Each stage is clocked by the previous stage\'s output, not a common clock',
    'They use no flip-flops', 'All stages share one clock', 'They cannot divide frequency',
    'The clock ripples through the chain, so delays accumulate stage by stage.'],
  ['The propagation delay of a flip-flop is the time from:',
    'The active clock edge to the output change', 'Power-on to first output', 'One clock edge to the next', 'Input change to clock edge',
    't_pd limits how fast the device can be clocked reliably.'],
  ['The minimum number of flip-flops needed for a counter with 10 distinct states is:',
    '4', '3', '5', '10',
    '2³ = 8 < 10 ≤ 16 = 2⁴ → ceil(log₂10) = 4.'],
  ['A one-hot state encoding for a machine with 10 states uses how many flip-flops?',
    '10', '4', '5', '16',
    'One-hot devotes one flip-flop per state (exactly one is set), trading area for simple decode logic.']
]

const ARITH_BANK: McqRow[] = [
  ['In 2\'s-complement addition, overflow is detected by:',
    'XOR of the carry into and the carry out of the sign bit',
    'The final carry-out alone', 'XOR of all sum bits', 'The sign of the first operand',
    'V = C_in(sign) ⊕ C_out(sign); a carry-out by itself is normal for unsigned arithmetic.'],
  ['Adding two positive 2\'s-complement numbers yields a negative result. This indicates:',
    'Overflow', 'A normal result', 'Underflow of the exponent', 'A parity error',
    'The true sum exceeded 2ⁿ⁻¹−1 and wrapped into the sign bit.'],
  ['The range of an 8-bit 2\'s-complement integer is:',
    '−128 to +127', '−127 to +127', '−128 to +128', '0 to 255',
    '−2⁷ … 2⁷−1; the extra negative value has no positive mirror.'],
  ['The range of an 8-bit 1\'s-complement integer is:',
    '−127 to +127', '−128 to +127', '−128 to +128', '0 to 255',
    '−(2⁷−1) … +(2⁷−1); both +0 (00000000) and −0 (11111111) exist.'],
  ['How many representations of zero exist in 1\'s complement?',
    '2', '1', '0', '3',
    '+0 = all zeros, −0 = all ones; 2\'s complement has only one zero.'],
  ['In Booth recoding, the pair (current bit, previous bit) = 10 directs the algorithm to:',
    'Subtract the multiplicand', 'Add the multiplicand', 'Only shift', 'Complement the accumulator',
    '10 marks the end of a run of 1s → subtract; 01 marks the start → add; 00/11 → shift only.'],
  ['Booth\'s algorithm is most advantageous when the multiplier:',
    'Contains long runs of consecutive 1s',
    'Is all zeros', 'Alternates 0 and 1 strictly', 'Is a power of two minus one only',
    'A run of k ones costs one add and one subtract instead of k additions.'],
  ['Booth\'s algorithm handles negative multipliers:',
    'Directly, because it operates on 2\'s-complement operands',
    'Only after converting them to sign-magnitude', 'Not at all', 'By using 1\'s complement instead',
    'The recoding works uniformly for signed 2\'s-complement multipliers.'],
  ['In restoring division, a negative partial remainder after trial subtraction means:',
    'Restore by adding the divisor back and write quotient bit 0',
    'Keep it and write quotient bit 1', 'Subtract the divisor once more', 'The division has failed',
    'The divisor did not "fit"; undo the subtraction, record 0, shift and continue.'],
  ['In non-restoring division, after a negative partial remainder the next step is:',
    'Shift left and add the divisor',
    'Shift left and subtract the divisor', 'Restore, then subtract', 'Shift right and add',
    'Skipping the restore step halves the average number of add/subtract operations.'],
  ['An n-bit × n-bit unsigned multiplication produces a product of at most:',
    '2n bits', 'n bits', 'n + 1 bits', 'n² bits',
    '(2ⁿ−1)² < 2²ⁿ, so 2n bits always suffice.'],
  ['Shift-and-add multiplication by an n-bit multiplier generates how many partial products?',
    'n', 'n − 1', '2n', '2ⁿ',
    'One shifted copy of the multiplicand per multiplier bit.'],
  ['With even parity, the total number of 1s in the transmitted word (data + parity bit) is:',
    'Even', 'Odd', 'Always zero', 'Equal to the word length',
    'The parity bit is chosen to make the overall count of 1s even.'],
  ['A single parity bit can:',
    'Detect any single-bit error but cannot correct it',
    'Correct any single-bit error', 'Detect all double-bit errors', 'Correct double-bit errors',
    'An odd number of flipped bits breaks parity; two flips restore it, and there is no position information.'],
  ['In a Hamming code, parity bits are placed at positions:',
    '1, 2, 4, 8, … (powers of two)', 'The last p positions', 'Every third position', 'Positions 0, 1, 2, 3',
    'Power-of-two positions let each parity cover a distinct bit of the position index, so the syndrome names the error position.'],
  ['A Hamming (7,4) code uses how many parity bits?',
    '3', '2', '4', '1',
    '2³ = 8 ≥ 4 + 3 + 1 = 8 ✓; p=2 gives 4 < 7 ✗.'],
  ['The number of Hamming parity bits p for d data bits must satisfy:',
    '2ᵖ ≥ d + p + 1', '2ᵖ ≥ d', 'p ≥ d/2', '2ᵖ ≥ d + p',
    'The syndrome must name every one of the d+p bit positions plus the no-error case.'],
  ['A Hamming syndrome of 000 indicates:',
    'No error (under the single-error model)', 'An error at position 0', 'A double-bit error', 'An error at the last bit',
    'All parity checks pass; a nonzero syndrome equals the erroneous bit\'s position.'],
  ['A Hamming code word arrives with syndrome 101₂. The error is at bit position:',
    '5', '3', '1', '7',
    '101₂ = 5 → flip bit 5 to correct.'],
  ['A SEC-DED Hamming code adds which extra element beyond single-error correction?',
    'One overall parity bit to detect double errors',
    'A second syndrome register', 'Parity at every position', 'A checksum byte',
    'Overall parity distinguishes single (odd) from double (even) errors: correct single, detect double.'],
  ['BCD (8421) addition needs the +0110 correction when a digit sum:',
    'Exceeds 9 or produces a carry', 'Exceeds 15 only', 'Is odd', 'Is less than 8',
    'Binary sums 10–15 are invalid BCD digits; adding 6 skips them and generates the decimal carry.'],
  ['The excess-3 code of decimal digit 0 is:',
    '0011', '0000', '0010', '0110',
    'Excess-3 stores digit + 3: 0 + 3 = 3 = 0011₂.'],
  ['Excess-3 is a self-complementing code because:',
    'Inverting all bits gives the 9\'s complement of the digit',
    'It uses three extra bits', 'It corrects single-bit errors', 'It is a Gray code',
    'Bitwise complement of (d+3) is 15−(d+3) = (9−d)+3, the XS3 code of 9−d — handy for decimal subtraction.'],
  ['When adding two excess-3 digits, if no carry is produced from the 4-bit sum, the correction is:',
    'Subtract 0011 from the sum', 'Add 0011 to the sum', 'Subtract 0110', 'No correction needed',
    'The raw sum carries an excess of 6; the result should carry an excess of 3 → subtract 3. (With a carry out, add 0011 instead.)'],
  ['IEEE-754 single precision allocates (sign, exponent, mantissa) bits as:',
    '1, 8, 23 with bias 127', '1, 11, 52 with bias 1023', '1, 7, 24 with bias 64', '1, 8, 23 with bias 128',
    '32 bits total: 1 + 8 + 23; stored exponent = true exponent + 127.'],
  ['IEEE-754 double precision allocates (sign, exponent, mantissa) bits as:',
    '1, 11, 52 with bias 1023', '1, 8, 23 with bias 127', '1, 10, 53 with bias 512', '1, 11, 52 with bias 1024',
    '64 bits total: 1 + 11 + 52; stored exponent = true exponent + 1023.'],
  ['Compared with fixed point, floating-point representation offers:',
    'A much wider dynamic range at roughly constant relative precision',
    'Constant absolute precision everywhere', 'Faster addition hardware', 'Exact representation of all decimals',
    'Fixed point has uniform absolute spacing; floating point scales the spacing with magnitude.'],
  ['A checksum detects transmission errors by:',
    'Sending the complement of the summed data words so the receiver\'s total sums to all 1s',
    'Counting the number of zeros', 'Encrypting the payload', 'Repeating every bit twice',
    'The receiver adds all words including the checksum; a non-all-ones result flags corruption.']
]

const RC_BANK: McqRow[] = [
  ['An n-bit SIPO shift register performs which conversion, and in how many clocks?',
    'Serial-to-parallel, in n clock pulses', 'Parallel-to-serial, in n clocks',
    'Serial-to-parallel, in 1 clock', 'Parallel-to-parallel, in 2n clocks',
    'One bit enters per edge; after n pulses all n bits are available in parallel.'],
  ['A ring counter built from n flip-flops has how many states in its sequence?',
    'n', '2n', '2ⁿ', 'n − 1',
    'A single 1 circulates through n positions.'],
  ['A Johnson counter built from n flip-flops has how many states?',
    '2n', 'n', '2ⁿ', 'n²',
    'The inverted feedback (twisted ring) doubles the sequence length to 2n.'],
  ['The Johnson counter is also called a:',
    'Twisted-ring (switch-tail) counter', 'Straight ring counter', 'Ripple counter', 'Decade counter',
    'The complemented output of the last stage feeds the first — the "twist".'],
  ['In a ring counter, the feedback connection is:',
    'Q of the last flip-flop to the input of the first',
    'Q̄ of the last flip-flop to the input of the first',
    'The common clock to every data input', 'Q of the first to the last',
    'Non-inverted feedback circulates the single 1 (inverted feedback would make it a Johnson counter).'],
  ['In a Johnson counter, the feedback connection is:',
    'Q̄ of the last flip-flop to the input of the first',
    'Q of the last flip-flop to the input of the first',
    'An XOR of all outputs', 'No feedback at all',
    'The inverted tail produces the 2n-state sequence of filling with 1s then 0s.'],
  ['A MOD-10 counter is commonly called a:',
    'Decade counter', 'Ring counter', 'Binary counter', 'Johnson counter',
    'It counts ten states (0–9), one decimal digit.'],
  ['A MOD-10 (decade) counter needs at least how many flip-flops?',
    '4', '3', '5', '10',
    '2³ = 8 < 10 ≤ 16 = 2⁴.'],
  ['An n-bit binary ripple counter counts from 0 up to:',
    '2ⁿ − 1', '2ⁿ', 'n − 1', '2n',
    'Its maximum count is all ones; the modulus is 2ⁿ.'],
  ['The main drawback of a ripple counter is:',
    'Cumulative propagation delay limits the maximum clock frequency',
    'It needs more flip-flops than a synchronous counter',
    'It cannot divide frequency', 'It requires a decoder to count',
    'Each stage waits for the previous one; n stages settle in n·t_pd.'],
  ['The main advantage of a synchronous counter over a ripple counter is:',
    'All flip-flops share the clock, so settling takes about one flip-flop delay regardless of width',
    'It uses fewer flip-flops', 'It needs no combinational gates', 'It never overflows',
    'State changes happen in parallel; only the carry-lookahead logic adds delay.'],
  ['For an n-stage ripple counter with flip-flop delay t_pd each, the maximum clock frequency is:',
    '1/(n·t_pd)', '1/t_pd', 'n/t_pd', '1/(2ⁿ·t_pd)',
    'The full chain must settle before the next edge: period ≥ n·t_pd.'],
  ['A MOD-N counter used as a frequency divider produces an output frequency of:',
    'f_in / N', 'f_in × N', 'f_in / 2N', 'N / f_in',
    'One output pulse per N input pulses.'],
  ['A 3-to-8 decoder has how many outputs, and how many are active for a valid input code?',
    '8 outputs, exactly one active', '8 outputs, all active', '3 outputs, one active', '6 outputs, two active',
    'Each 3-bit input selects one of 2³ = 8 minterm lines.'],
  ['The enable input of a decoder:',
    'Disables all outputs when inactive, regardless of the input code',
    'Selects which output is active', 'Doubles the number of outputs', 'Converts it to an encoder',
    'Enable gates the whole device; it also lets decoders be cascaded into larger ones.'],
  ['A 16-to-1 multiplexer requires how many select lines?',
    '4', '3', '8', '16',
    '2⁴ = 16 data inputs → 4 select bits.'],
  ['A multiplexer is also known as a:',
    'Data selector (many-to-one)', 'Data distributor (one-to-many)', 'Decoder', 'Priority encoder',
    'It selects one of many inputs onto a single output line.'],
  ['A demultiplexer is also known as a:',
    'Data distributor (one-to-many)', 'Data selector (many-to-one)', 'Encoder', 'Comparator',
    'It routes the single input to one of many outputs chosen by the select lines.'],
  ['A plain 8-to-3 binary encoder assumes:',
    'Exactly one input is active at a time',
    'All inputs may be active together', 'Inputs are always active-low', 'It needs 8 select lines',
    'With several active inputs the output is ambiguous — a priority encoder fixes this.'],
  ['A priority encoder resolves multiple active inputs by:',
    'Encoding the highest-priority active input',
    'Encoding the lowest-numbered input always', 'Outputting an error code', 'Averaging the input codes',
    'Each input has a fixed priority; the highest one wins (e.g. 74148).'],
  ['The third state of a tri-state buffer is:',
    'High impedance — the output is effectively disconnected',
    'Logic 0.5', 'A stored previous bit', 'An inverted output',
    'High-Z lets several devices share one bus without contention.'],
  ['Tri-state buffers make it possible to:',
    'Connect multiple devices to a shared bus, one driver enabled at a time',
    'Store three logic levels per wire', 'Triple the clock speed', 'Replace all flip-flops',
    'Disabled drivers float (high-Z), so exactly one enabled device drives the bus.'],
  ['Compared with standard TTL, CMOS logic offers:',
    'Much lower static power dissipation and higher noise margin',
    'Higher static power dissipation', 'Lower noise immunity', 'No supply current at any switching rate',
    'CMOS draws significant current only while switching; TTL inputs/outputs burn static power.'],
  ['The fan-out of a logic gate is:',
    'The maximum number of standard gate inputs its output can drive',
    'The number of inputs the gate has', 'Its propagation delay', 'Its supply voltage',
    'Fan-out is an output drive limit; fan-in counts inputs.'],
  ['The fan-in of a logic gate is:',
    'The number of inputs it has', 'The number of gates it can drive', 'Its switching speed', 'Its power rating',
    'E.g. a 4-input NAND has fan-in 4.'],
  ['A 74194-style universal shift register supports which modes?',
    'Hold, shift left, shift right, parallel load',
    'Only shift right', 'Only parallel load and clear', 'Rotate and complement only',
    'Two mode-select lines choose among the four operations.'],
  ['The register-transfer statement A ← B means:',
    'The contents of register B are copied into register A on the clock edge',
    'A and B are swapped', 'B is cleared', 'A is subtracted from B',
    'RTL notation describes data movement between registers; B is unchanged.'],
  ['A serial adder adds two n-bit numbers using:',
    'One full adder, a carry flip-flop, and shift registers',
    'n full adders in parallel', 'n half adders and no memory', 'A single XOR gate',
    'Bits stream through one full adder LSB-first; the carry FF stores the carry between clocks (n pulses).']
]

export const CUET_DIGITAL_GENS: Record<string, Generator> = {
  'kmaps': kmaps,
  'flip-flops': flipFlops,
  'computer-arithmetic': computerArithmetic,
  'registers-counters': registersCounters
}
export const CUET_DIGITAL_BANK: CuratedBank = {
  'kmaps': KMAP_BANK,
  'flip-flops': FF_BANK,
  'computer-arithmetic': ARITH_BANK,
  'registers-counters': RC_BANK
}