import type { RNG, Generator } from '../types.ts'
import { ri, pick, chance, shuffle, mcq, fmt, sup } from './utils.ts'

const toBase = (n: number, b: number) => n.toString(b).toUpperCase()
const HEX = '0123456789ABCDEF'
const BAR: Record<string, string> = { A: 'Ā', B: 'B̄', C: 'C̄', D: 'D̄', E: 'Ē', X: 'X̄', Y: 'Ȳ', P: 'P̄', Q: 'Q̄' }
const art = (s: string | number) => (/^(8|11|18|[AEIOUX])/.test(String(s)) ? 'an' : 'a')
const GATES2: [string, (a: number, b: number) => number][] = [
  ['AND', (a, b) => a & b], ['OR', (a, b) => a | b], ['NAND', (a, b) => 1 - (a & b)],
  ['NOR', (a, b) => 1 - (a | b)], ['XOR', (a, b) => a ^ b], ['XNOR', (a, b) => 1 - (a ^ b)]
]

// ---------- NUMBER SYSTEMS & BASE CONVERSION ----------
const numberSystems = (rng: RNG) => {
  const type = ri(rng, 1, 7)
  if (type === 1) {
    const n = ri(rng, 13, 250)
    const bin = toBase(n, 2)
    return mcq(rng, `The binary equivalent of decimal ${n} is:`,
      bin, [toBase(n + ri(rng, 1, 5), 2), bin.split('').reverse().join(''), toBase(n, 8)],
      `Divide by 2 repeatedly: ${n} = ${bin}₂.`)
  }
  if (type === 2) {
    const n = ri(rng, 13, 250)
    const bin = toBase(n, 2)
    return mcq(rng, `The decimal equivalent of binary ${bin}₂ is:`,
      n, [n + ri(rng, 1, 9), parseInt(bin.split('').reverse().join(''), 2), n * 2],
      `Σ bit×2^position = ${n}.`)
  }
  if (type === 3) {
    const n = ri(rng, 30, 400)
    return mcq(rng, `Convert decimal ${n} to hexadecimal.`,
      toBase(n, 16), [toBase(n, 8), toBase(n + 10, 16), toBase(n, 2)],
      `${n} = ${toBase(n, 16)}₁₆ (divide by 16, collect remainders).`)
  }
  if (type === 4) {
    const n = ri(rng, 30, 400)
    const hex = toBase(n, 16)
    return mcq(rng, `The decimal value of hexadecimal ${hex}₁₆ is:`,
      n, [n + 16, parseInt(String(n), 16) || n + 7, n * 16],
      `${hex}₁₆ = ${hex.split('').map((c, i) => `${HEX.indexOf(c)}×16${sup(hex.length - 1 - i)}`).join(' + ')} = ${n}.`)
  }
  if (type === 5) {
    const n = ri(rng, 20, 500)
    return mcq(rng, `Convert octal ${toBase(n, 8)}₈ to decimal.`,
      n, [n + 8, parseInt(toBase(n, 8), 10), n * 8],
      `Each octal digit × power of 8 sums to ${n}.`)
  }
  if (type === 6) {
    const n = ri(rng, 40, 500)
    const bin = toBase(n, 2)
    return mcq(rng, `Binary ${bin}₂ in octal is:`,
      toBase(n, 8), [toBase(n, 16), toBase(n + 3, 8), bin],
      `Group bits in threes from the right → ${toBase(n, 8)}₈.`)
  }
  // fractional binary (NIMCET 2025 style)
  const whole = ri(rng, 5, 30)
  const fracs: [number, string][] = [[0.5, '1'], [0.25, '01'], [0.75, '11'], [0.125, '001'], [0.625, '101'], [0.375, '011'], [0.65625, '10101'], [0.5625, '1001']]
  const [f, bits] = pick(rng, fracs)
  const bin = `${toBase(whole, 2)}.${bits}`
  const val = whole + f
  return mcq(rng, `The decimal equivalent of binary ${bin}₂ is:`,
    fmt(val), [fmt(whole + f * 2), fmt(val + 1), fmt(parseInt(bin.replace('.', ''), 2))],
    `Integer part ${toBase(whole, 2)}₂ = ${whole}; fraction .${bits} = ${bits.split('').map((b, i) => b === '1' ? `1/${2 ** (i + 1)}` : null).filter(Boolean).join(' + ')} = ${f}. Total ${fmt(val)}.`, 'Hard')
}

// ---------- 1's & 2's COMPLEMENT ----------
const complements = (rng: RNG) => {
  const type = ri(rng, 1, 4)
  const n = ri(rng, 3, 120)
  const bin8 = n.toString(2).padStart(8, '0')
  const ones = bin8.split('').map(b => b === '0' ? '1' : '0').join('')
  const twos = ((256 - n) & 255).toString(2).padStart(8, '0')
  if (type === 1) {
    return mcq(rng, `The 1's complement of ${bin8}₂ (8-bit) is:`,
      ones, [twos, bin8.split('').reverse().join(''), ones.slice(1) + ones[0]],
      `Invert every bit: ${bin8} → ${ones}.`)
  }
  if (type === 2) {
    return mcq(rng, `The 2's complement of ${bin8}₂ (8-bit) is:`,
      twos, [ones, twos.split('').reverse().join(''), bin8],
      `1's complement ${ones} + 1 = ${twos}.`)
  }
  if (type === 3) {
    return mcq(rng, `The 8-bit 2's complement representation of decimal −${n} is:`,
      twos, [ones, '1' + bin8.slice(1), bin8],
      `+${n} = ${bin8}; invert → ${ones}; add 1 → ${twos}.`, 'Hard')
  }
  const m = ri(rng, 2, n - 1)
  const binM = m.toString(2).padStart(8, '0')
  const twosM = ((256 - m) & 255).toString(2).padStart(8, '0')
  const result = (n - m).toString(2).padStart(8, '0')
  return mcq(rng, `Using 8-bit 2's complement arithmetic, ${bin8}₂ + ${twosM}₂ (i.e., ${n} − ${m}) equals:`,
    result, [binM, ((n + m) & 255).toString(2).padStart(8, '0'), result.split('').reverse().join('')],
    `${n} + (256 − ${m}) = ${n - m + 256}; discard the carry → ${n - m} = ${result}₂.`, 'Hard')
}

// ---------- BOOLEAN ALGEBRA ----------
const booleanAlgebra = (rng: RNG) => {
  const type = ri(rng, 1, 11)
  if (type === 1) {
    const items: [string, string, string[], string][] = [
      ['A + A·B', 'A', ['B', 'A·B', 'A + B'], 'Absorption law: A + AB = A.'],
      ['A + Ā·B', 'A + B', ['A', 'B', 'A·B'], 'A + ĀB = (A + Ā)(A + B) = A + B.'],
      ['A·(A + B)', 'A', ['B', 'A + B', 'A·B'], 'Absorption law: A(A + B) = A.'],
      ['A·B + A·B̄', 'A', ['B', 'A + B', '0'], 'A(B + B̄) = A·1 = A.'],
      ['(A + B)·(A + B̄)', 'A', ['B', 'A + B', '1'], 'A + B·B̄ = A + 0 = A.'],
      ['A + Ā', '1', ['0', 'A', 'Ā'], 'Complement law.'],
      ['A·Ā', '0', ['1', 'A', 'Ā'], 'Complement law.'],
      ['A ⊕ A', '0', ['1', 'A', 'Ā'], 'XOR of identical inputs is 0.'],
      ['A ⊕ 1', 'Ā', ['A', '1', '0'], 'XOR with 1 inverts.'],
      ['A + 1', '1', ['A', '0', 'Ā'], 'Annulment law.'],
      ['(A·B)̄ (De Morgan)', 'Ā + B̄', ['Ā·B̄', 'A + B', 'A·B'], 'Break the bar, change the operator.'],
      ['(A + B)̄ (De Morgan)', 'Ā·B̄', ['Ā + B̄', 'A·B', 'A + B'], 'Break the bar, change the operator.']
    ]
    const [expr, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, `Simplify the Boolean expression: ${expr}`, ans, wrongs, sol)
  }
  if (type === 2) {
    // evaluate expression on given inputs
    const A = ri(rng, 0, 1), B = ri(rng, 0, 1), C = ri(rng, 0, 1)
    const exprs: [string, number][] = [
      ['A·B + C', (A & B) | C],
      ['(A + B)·C', (A | B) & C],
      ['A ⊕ B ⊕ C', A ^ B ^ C],
      ['Ā·B + A·B̄', ((1 - A) & B) | (A & (1 - B))],
      ['(A·B)̄ + C', (1 - (A & B)) | C],
      ['(A + B̄)·(B + C)', (A | (1 - B)) & (B | C)],
      ['A·B·C', A & B & C],
      ['A + B + C', A | B | C],
      ['Ā + B̄·C', (1 - A) | ((1 - B) & C)],
      ['A ⊕ (B·C)', A ^ (B & C)],
      ['(A ⊕ B)·C', (A ^ B) & C],
      ['Ā·B̄·C̄', (1 - A) & (1 - B) & (1 - C)]
    ]
    const [expr, val] = pick(rng, exprs)
    return mcq(rng, `For A = ${A}, B = ${B}, C = ${C}, the value of ${expr} is:`,
      val, [1 - val, 'Cannot be determined', `${A}${B}${C}`],
      `Substitute the values and evaluate step by step → ${val}.`)
  }
  if (type === 3) {
    // NAND/NOR universality & counts
    const items: [string, string, string[], string][] = [
      ['Which gate is called a universal gate?', 'NAND', ['AND', 'OR', 'XOR'], 'NAND (and NOR) can implement any Boolean function.'],
      ['The minimum number of 2-input NAND gates needed to implement an OR gate is:', '3', ['2', '4', '1'], 'Invert A and B with NANDs, then NAND the results: Ā NAND B̄ = A + B.'],
      ['The minimum number of 2-input NOR gates needed to implement an AND gate is:', '3', ['2', '4', '1'], 'Dual of the NAND construction.'],
      ['How many Boolean functions exist for n = 2 variables?', '16', ['4', '8', '256'], '2^(2ⁿ) = 2⁴ = 16.'],
      ['How many rows does a truth table with 4 variables have?', '16', ['8', '4', '32'], '2⁴ = 16.'],
      ['The dual of A + 0 = A is:', 'A·1 = A', ['A + 1 = 1', 'A·0 = 0', 'Ā + 0 = Ā'], 'Swap + ↔ · and 0 ↔ 1.'],
      ['A minterm of 3 variables contains:', 'All 3 variables (complemented or not) ANDed', ['Any 2 variables ORed', 'Only uncomplemented variables', 'The constant 1'], 'Minterm = product term with every variable present.'],
      ['The sum of all minterms of n variables equals:', '1', ['0', 'n', '2ⁿ'], 'Exactly one minterm is 1 for every input row.'],
      ['A K-map with 4 variables has how many cells?', '16', ['8', '4', '12'], 'One cell per minterm: 2⁴.'],
      ['In a K-map, adjacent cells differ in:', 'Exactly one variable', ['Two variables', 'All variables', 'No variables'], 'Gray-code ordering enables grouping.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol)
  }
  if (type === 4) {
    // X = overline((A+B)·C) style De Morgan (NIMCET 2025)
    const forms: [string, string, string[], string][] = [
      ['X = (A + B)·C̄', 'X = A·C̄ + B·C̄', ['X = Ā·B̄ + C', 'X = (A + B)̄·C', 'X = A + B + C̄'], 'Distribute: (A + B)C̄ = AC̄ + BC̄.'],
      ['X = ((A + B)·C)̄', 'X = Ā·B̄ + C̄', ['X = Ā + B̄ + C̄', 'X = (Ā + B̄)·C̄', 'X = A·B + C̄'], 'De Morgan twice: (A+B)̄ + C̄ = ĀB̄ + C̄. (NIMCET 2025)'],
      ['X = (A·B + C)̄', 'X = (Ā + B̄)·C̄', ['X = Ā·B̄ + C̄', 'X = Ā·B̄·C̄', 'X = (A + B)·C̄'], '(AB)̄·C̄ = (Ā + B̄)C̄.'],
      ['X = (Ā·B̄)̄', 'X = A + B', ['X = A·B', 'X = Ā + B̄', 'X = Ā·B̄'], 'De Morgan: Ā̄ + B̄̄ = A + B.']
    ]
    const [expr, ans, wrongs, sol] = pick(rng, forms)
    return mcq(rng, `Which expression is equivalent to ${expr}?`, ans, wrongs, sol, 'Hard')
  }
  if (type === 5) {
    // consensus / SOP count
    const n = ri(rng, 2, 4)
    return mcq(rng, `A Boolean function of ${n} variables has a truth table with 2${sup(n)} rows. How many distinct input combinations give output 1 if the function is true for exactly half the rows?`,
      2 ** (n - 1), [2 ** n, 2 ** n + 1, 2 ** n - 1],
      `Half of 2${sup(n)} = ${2 ** (n - 1)}.`)
  }
  if (type === 6) {
    // minterms / maxterms / rows / K-map cells = 2^n
    const n = ri(rng, 2, 5)
    const what = pick(rng, ['minterms', 'maxterms', 'truth-table rows', 'K-map cells'])
    return mcq(rng, `For ${n} Boolean variables, the number of ${what} is:`,
      2 ** n, [2 ** (n - 1), 2 ** (n + 1), 2 * n + 1],
      `Each variable can be 0 or 1 independently → 2${sup(n)} = ${2 ** n}.`)
  }
  if (type === 7) {
    // number of Boolean functions = 2^(2^n)
    const n = ri(rng, 1, 3)
    const ans = 2 ** (2 ** n)
    const wrongs = ({ 1: [2, 8, 16], 2: [4, 8, 32], 3: [8, 64, 512] } as Record<number, number[]>)[n]
    return mcq(rng, `How many distinct Boolean functions of ${n} variable${n > 1 ? 's' : ''} exist?`,
      ans, wrongs,
      `The truth table has 2${sup(n)} = ${2 ** n} rows and each row can output 0 or 1 → 2^(2${sup(n)}) = ${ans}.`)
  }
  if (type === 8) {
    // dual formation: swap + ↔ · and 0 ↔ 1, literals unchanged
    const duals: [string, string, string[]][] = [
      ['A + 0', 'A·1', ['A + 1', 'A·0', 'Ā + 0']],
      ['A·1', 'A + 0', ['A·0', 'A + 1', 'Ā·1']],
      ['A + (B·C)', 'A·(B + C)', ['A·(B·C)', 'A + (B + C)', 'Ā·(B̄ + C̄)']],
      ['A·(B + C)', 'A + (B·C)', ['A + (B + C)', 'A·(B·C)', 'Ā + (B̄·C̄)']],
      ['(A + B)·C', '(A·B) + C', ['(A·B)·C', '(A + B) + C', '(Ā·B̄) + C̄']],
      ['A·B + C', '(A + B)·C', ['(A + B) + C', 'A·B·C', '(Ā + B̄)·C̄']],
      ['A + 1 = 1', 'A·0 = 0', ['A + 0 = A', 'A·1 = A', 'Ā + 1 = 1']],
      ['A·0 = 0', 'A + 1 = 1', ['A·1 = A', 'A + 0 = A', 'Ā·0 = 0']],
      ['A + Ā·B', 'A·(Ā + B)', ['A·Ā·B', 'A + Ā + B', 'Ā + A·B̄']],
      ['(A + B)·(C + D)', 'A·B + C·D', ['A·B·C·D', 'A + B + C + D', '(Ā·B̄) + (C̄·D̄)']],
      ['A·(B + 0)', 'A + (B·1)', ['A·(B·1)', 'A + (B + 1)', 'Ā + (B̄·1)']],
      ['(A·B) + 1', '(A + B)·0', ['(A + B)·1', '(A·B) + 0', '(Ā + B̄)·0']]
    ]
    const [expr, ans, wrongs] = pick(rng, duals)
    return mcq(rng, `The dual of the Boolean expression ${expr} is:`,
      ans, wrongs,
      'Dual: interchange + ↔ · and 0 ↔ 1; literals (and their complements) stay unchanged.')
  }
  if (type === 9) {
    // De Morgan complement of a random 3-literal expression
    const vars = shuffle(rng, ['A', 'B', 'C', 'D', 'E']).slice(0, 3)
    const bars = vars.map(() => chance(rng, 0.5))
    const lit = (v: string, b: boolean) => b ? BAR[v] : v
    const flip = (v: string, b: boolean) => b ? v : BAR[v]
    const isAnd = chance(rng, 0.5)
    const op1 = isAnd ? '·' : '+', op2 = isAnd ? '+' : '·'
    const inner = vars.map((v, i) => lit(v, bars[i])).join(` ${op1} `)
    const ans = vars.map((v, i) => flip(v, bars[i])).join(` ${op2} `)
    const w1 = vars.map((v, i) => flip(v, bars[i])).join(` ${op1} `)
    const w2 = vars.map((v, i) => lit(v, bars[i])).join(` ${op2} `)
    const w3 = vars.map((v, i) => i === 0 ? lit(v, bars[i]) : flip(v, bars[i])).join(` ${op2} `)
    return mcq(rng, `Applying De Morgan's theorem, (${inner})̄ equals:`,
      ans, [w1, w2, w3],
      `De Morgan: complement every literal and swap ${op1} ↔ ${op2} → ${ans}.`, 'Hard')
  }
  if (type === 10) {
    // XOR / XNOR identities with a variable letter
    const X = pick(rng, ['A', 'B', 'C', 'X', 'Y'])
    const xb = BAR[X]
    const items = [
      [`${X} ⊕ ${X}`, '0', 'XOR of identical inputs is 0.'],
      [`${X} ⊕ 0`, X, 'XOR with 0 leaves the input unchanged.'],
      [`${X} ⊕ 1`, xb, 'XOR with 1 complements the input.'],
      [`${X} ⊕ ${xb}`, '1', 'A variable XOR its complement is always 1.'],
      [`${X} ⊙ ${X}`, '1', 'XNOR of identical inputs is 1.'],
      [`${X} ⊙ 0`, xb, 'XNOR with 0 complements the input.'],
      [`${X} ⊙ 1`, X, 'XNOR with 1 leaves the input unchanged.'],
      [`${X} ⊙ ${xb}`, '0', 'A variable XNOR its complement is always 0.']
    ]
    const [expr, ans, sol] = pick(rng, items)
    const wrongs = ['0', '1', X, xb].filter(o => o !== ans)
    return mcq(rng, `Simplify: ${expr}`, ans, wrongs, sol)
  }
  // type 11: XOR chains
  const [X, Y] = shuffle(rng, ['A', 'B', 'C', 'X', 'Y']).slice(0, 2)
  const xb = BAR[X]
  if (chance(rng, 0.5)) {
    return mcq(rng, `Simplify: ${X} ⊕ ${X} ⊕ ${X}`, X, ['0', '1', xb],
      `${X} ⊕ ${X} = 0, then 0 ⊕ ${X} = ${X}.`)
  }
  return mcq(rng, `Simplify: (${X} ⊕ ${Y}) ⊕ ${Y}`, X, [Y, xb, '0'],
    `XOR is associative and ${Y} ⊕ ${Y} = 0, so the expression reduces to ${X} ⊕ 0 = ${X}.`)
}

// ---------- LOGIC GATES & TRUTH TABLES ----------
const logicGates = (rng: RNG) => {
  const type = ri(rng, 1, 12)
  if (type === 1) {
    const gates: [string, (a: number, b: number) => number][] = [
      ['AND', (a, b) => a & b], ['OR', (a, b) => a | b], ['NAND', (a, b) => 1 - (a & b)],
      ['NOR', (a, b) => 1 - (a | b)], ['XOR', (a, b) => a ^ b], ['XNOR', (a, b) => 1 - (a ^ b)]
    ]
    const [name, fn] = pick(rng, gates)
    const rows = [[0, 0], [0, 1], [1, 0], [1, 1]]
    const out = rows.map(([a, b]) => fn(a, b)).join(', ')
    const wrongSet = new Set<string>()
    for (const [n2, f2] of gates) {
      const s = rows.map(([a, b]) => f2(a, b)).join(', ')
      if (s !== out) wrongSet.add(s)
    }
    return mcq(rng, `For a 2-input ${name} gate, the outputs for inputs (0,0), (0,1), (1,0), (1,1) in order are:`,
      out, shuffle(rng, [...wrongSet]).slice(0, 3),
      `${name} truth table: ${rows.map(([a, b]) => `${a},${b}→${fn(a, b)}`).join('; ')}.`)
  }
  if (type === 2) {
    const items: [string, string, string[], string][] = [
      ['Which gate outputs 1 only when all inputs are 1?', 'AND', ['OR', 'NAND', 'XOR'], 'AND = all-high detector.'],
      ['Which gate outputs 0 only when all inputs are 0?', 'OR', ['AND', 'NOR', 'XNOR'], 'OR outputs 1 if any input is 1.'],
      ['Which gate outputs 1 when inputs are different?', 'XOR', ['XNOR', 'AND', 'NOR'], 'XOR = difference detector.'],
      ['Which gate is an AND followed by a NOT?', 'NAND', ['NOR', 'XOR', 'OR'], 'NAND = NOT-AND.'],
      ['Which gate outputs 1 when inputs are equal?', 'XNOR', ['XOR', 'NAND', 'OR'], 'XNOR = equivalence.'],
      ['An inverter can be made from a NAND gate by:', 'Tying both inputs together', ['Leaving one input open', 'Grounding one input', 'Connecting output to input'], 'A NAND A = Ā.'],
      ['The output of a NOR gate with inputs 0 and 0 is:', '1', ['0', 'Undefined', 'High impedance'], 'NOR = NOT(0 OR 0) = 1.'],
      ['How many 2-input XOR gates are needed for a 3-input odd-parity function A⊕B⊕C?', '2', ['1', '3', '4'], 'XOR is associative: (A⊕B)⊕C.'],
      ['A half adder is built from:', 'One XOR and one AND gate', ['Two OR gates', 'One NAND only', 'Two NOR gates'], 'Sum = A⊕B, Carry = A·B.'],
      ['A full adder has how many inputs?', '3', ['2', '4', '1'], 'A, B and carry-in.'],
      ['A half adder\'s carry output equals:', 'A·B', ['A⊕B', 'A+B', 'A⊕B⊕C'], 'Carry is the AND of inputs.'],
      ['Which circuit selects one of several inputs?', 'Multiplexer', ['Decoder', 'Encoder', 'Flip-flop'], 'MUX = data selector.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol)
  }
  if (type === 3) {
    // identify gate from a single described behavior
    const a = ri(rng, 0, 1), b = ri(rng, 0, 1)
    const gates: [string, number][] = [
      ['AND', a & b], ['OR', a | b], ['NAND', 1 - (a & b)], ['NOR', 1 - (a | b)], ['XOR', a ^ b], ['XNOR', 1 - (a ^ b)]
    ]
    const matches = gates.filter(([, v]) => v === 1).map(([n]) => n)
    const target = pick(rng, gates)
    if (target[1] !== 1) return logicGates(rng)
    const ans = target[0]
    const wrongs = gates.filter(([n, v]) => v !== 1).map(([n]) => n).slice(0, 3)
    return mcq(rng, `A 2-input gate receives inputs ${a} and ${b} and outputs 1. Which gate could it be?`,
      ans, wrongs, `${ans}(${a}, ${b}) = 1. ${matches.length > 1 ? `(Also possible: ${matches.filter(m => m !== ans).join(', ')} — but only ${ans} appears among the options.)` : ''}`)
  }
  if (type === 4) {
    const n = ri(rng, 2, 5)
    return mcq(rng, `How many input combinations produce output 1 for a ${n}-input AND gate?`,
      1, [n, 2 ** n - 1, 2 ** n],
      'AND outputs 1 only when every input is 1 — exactly one combination.')
  }
  if (type === 5) {
    // full truth-table output column, varied row orders
    const [name, fn] = pick(rng, GATES2)
    const order = pick(rng, [
      [[0, 0], [0, 1], [1, 0], [1, 1]], [[1, 1], [1, 0], [0, 1], [0, 0]],
      [[0, 0], [1, 0], [0, 1], [1, 1]], [[1, 0], [0, 1], [1, 1], [0, 0]]
    ])
    const out = order.map(([a, b]) => fn(a, b)).join('')
    const wrongSet = new Set<string>()
    for (const [, f2] of GATES2) {
      const s = order.map(([a, b]) => f2(a, b)).join('')
      if (s !== out) wrongSet.add(s)
    }
    return mcq(rng, `The output column of a 2-input ${name} gate, for input rows ${order.map(([a, b]) => `(${a},${b})`).join(', ')} in that order, is:`,
      out, shuffle(rng, [...wrongSet]).slice(0, 3),
      `${name}: ${order.map(([a, b]) => `${a}${b}→${fn(a, b)}`).join(', ')}.`)
  }
  if (type === 6) {
    // minimum universal-gate counts
    const [fam, target, count] = pick<[string, string, number]>(rng, [
      ['NAND', 'NOT', 1], ['NAND', 'AND', 2], ['NAND', 'OR', 3],
      ['NOR', 'NOT', 1], ['NOR', 'OR', 2], ['NOR', 'AND', 3]
    ])
    const solMap: Record<string, string> = {
      'NAND-NOT': 'Tie both inputs together: A NAND A = Ā — one gate.',
      'NAND-AND': 'A NAND B, then invert with a second NAND used as NOT — two gates.',
      'NAND-OR': 'Invert A and B with two NANDs, then NAND the results: Ā NAND B̄ = A + B — three gates.',
      'NOR-NOT': 'Tie both inputs together: A NOR A = Ā — one gate.',
      'NOR-OR': 'A NOR B, then invert with a second NOR used as NOT — two gates.',
      'NOR-AND': 'Invert A and B with two NORs, then NOR the results: Ā NOR B̄ = A·B — three gates.'
    }
    return mcq(rng, `The minimum number of 2-input ${fam} gates required to implement ${art(target)} ${target} gate is:`,
      count, ['1', '2', '3', '4'].filter(x => x !== String(count)), solMap[`${fam}-${target}`])
  }
  if (type === 7) {
    // identify the gate from its expression, varied variable letters
    const [P, Q] = pick(rng, [['A', 'B'], ['B', 'C'], ['X', 'Y'], ['P', 'Q']])
    const bp = BAR[P], bq = BAR[Q]
    const items = [
      [`${P}·${Q}`, 'AND', 'Direct product of the inputs.'],
      [`${P} + ${Q}`, 'OR', 'Direct sum of the inputs.'],
      [`(${P}·${Q})̄`, 'NAND', 'Inverted AND = NAND.'],
      [`(${P} + ${Q})̄`, 'NOR', 'Inverted OR = NOR.'],
      [`${P} ⊕ ${Q}`, 'XOR', 'Exclusive-OR by definition.'],
      [`(${P} ⊕ ${Q})̄`, 'XNOR', 'Inverted XOR = XNOR.'],
      [`${bp}·${bq}`, 'NOR', `De Morgan: ${bp}·${bq} = (${P} + ${Q})̄.`],
      [`${bp} + ${bq}`, 'NAND', `De Morgan: ${bp} + ${bq} = (${P}·${Q})̄.`],
      [`${P}·${bq} + ${bp}·${Q}`, 'XOR', 'This SOP is the definition of exclusive-OR.'],
      [`${P}·${Q} + ${bp}·${bq}`, 'XNOR', 'Output 1 exactly when the inputs are equal.']
    ]
    const [expr, ans, sol] = pick(rng, items)
    const wrongs = shuffle(rng, ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'].filter(g => g !== ans)).slice(0, 3)
    return mcq(rng, `The expression Y = ${expr} is realized by which single 2-input gate (inputs ${P}, ${Q})?`,
      ans, wrongs, sol)
  }
  if (type === 8) {
    // 3-input gate output for a random bit triple
    const a = ri(rng, 0, 1), b = ri(rng, 0, 1), c = ri(rng, 0, 1)
    const [name, v] = pick<[string, number]>(rng, [
      ['AND', a & b & c], ['OR', a | b | c], ['NAND', 1 - (a & b & c)],
      ['NOR', 1 - (a | b | c)], ['XOR', a ^ b ^ c], ['XNOR', 1 - (a ^ b ^ c)]
    ])
    return mcq(rng, `A 3-input ${name} gate receives inputs ${a}, ${b}, ${c}. Its output is:`,
      v, [1 - v, 'High impedance', 'Undefined'],
      `${name}(${a}, ${b}, ${c}) = ${v}; a standard logic gate always outputs 0 or 1.`)
  }
  if (type === 9) {
    // bubbled-input / bubbled-output equivalences
    const items: [string, string, string[], string][] = [
      ['A NAND gate is equivalent to:', 'An OR gate with inverted inputs', ['An AND gate with inverted inputs', 'An OR gate with inverted output', 'An XOR gate with inverted inputs'], 'Ā + B̄ = (A·B)̄ by De Morgan.'],
      ['A NOR gate is equivalent to:', 'An AND gate with inverted inputs', ['An OR gate with inverted inputs', 'An AND gate with inverted output', 'A NAND gate with inverted inputs'], 'Ā·B̄ = (A + B)̄ by De Morgan.'],
      ['An AND gate with a bubbled (inverted) output is:', 'A NAND gate', ['A NOR gate', 'An XNOR gate', 'An XOR gate'], 'A bubble denotes inversion; NOT-AND = NAND.'],
      ['An OR gate with bubbles on both inputs implements:', 'NAND', ['NOR', 'AND', 'XNOR'], 'Ā + B̄ = (A·B)̄.'],
      ['An AND gate with bubbles on both inputs implements:', 'NOR', ['NAND', 'OR', 'XOR'], 'Ā·B̄ = (A + B)̄.'],
      ['The alternate (bubbled-OR) symbol is used for which gate?', 'NAND', ['NOR', 'XOR', 'AND'], 'NAND = OR with inverted inputs.'],
      ['Adding a bubble to the output of an XOR gate gives:', 'XNOR', ['NAND', 'NOR', 'AND'], 'Inverted XOR = equivalence gate.'],
      ['Which pair of gates are duals of each other?', 'NAND and NOR', ['AND and XOR', 'OR and XNOR', 'XOR and XNOR'], 'Swapping AND↔OR under inversion maps NAND to NOR.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol)
  }
  if (type === 10) {
    // count of 1-outputs for n-input gates
    const n = ri(rng, 2, 6)
    const [name, count] = pick<[string, number]>(rng, [['AND', 1], ['OR', 2 ** n - 1], ['NAND', 2 ** n - 1], ['NOR', 1]])
    const cand = [...new Set([2 ** n - 1, 2 ** n, 2 ** (n - 1), n, 0, 1])].filter(x => x !== count).slice(0, 3)
    return mcq(rng, `For a ${n}-input ${name} gate, how many of the 2${sup(n)} input combinations give output 1?`,
      count, cand,
      count === 1
        ? `${name} outputs 1 for exactly one combination (${name === 'AND' ? 'all inputs 1' : 'all inputs 0'}).`
        : `${name} outputs 0 for exactly one combination → 2${sup(n)} − 1 = ${count}.`)
  }
  if (type === 11) {
    // output sequence over 3 randomly ordered input pairs
    const rows = shuffle(rng, [[0, 0], [0, 1], [1, 0], [1, 1]]).slice(0, 3)
    const [name, fn] = pick(rng, GATES2)
    const out = rows.map(([a, b]) => fn(a, b)).join('')
    const set = new Set<string>()
    for (const [, f2] of GATES2) {
      const s = rows.map(([a, b]) => f2(a, b)).join('')
      if (s !== out) set.add(s)
    }
    return mcq(rng, `A 2-input ${name} gate is fed the input pairs ${rows.map(([a, b]) => `(${a},${b})`).join(', ')} in that order. The output sequence is:`,
      out, shuffle(rng, [...set]).slice(0, 3),
      `${name}: ${rows.map(([a, b]) => `${a}${b}→${fn(a, b)}`).join(', ')}.`)
  }
  // type 12: two-stage gate cascade, output as C varies
  const [n1, f1] = pick(rng, GATES2)
  const [n2, f2] = pick(rng, GATES2)
  const a = ri(rng, 0, 1), b = ri(rng, 0, 1)
  const mid = f1(a, b)
  const v0 = f2(mid, 0), v1 = f2(mid, 1)
  const ans = `${v0}, ${v1}`
  return mcq(rng, `Inputs A = ${a} and B = ${b} feed ${art(n1)} ${n1} gate; its output and input C feed ${art(n2)} ${n2} gate. As C takes values 0 then 1, the final output is:`,
    ans, ['0, 0', '0, 1', '1, 0', '1, 1'].filter(s => s !== ans),
    `First stage: ${n1}(${a}, ${b}) = ${mid}. Then ${n2}(${mid}, 0) = ${v0} and ${n2}(${mid}, 1) = ${v1}.`)
}

// ---------- MEMORY UNITS (parametric) ----------
const memoryUnits = (rng: RNG) => {
  const type = ri(rng, 1, 10)
  const k = ri(rng, 2, 64)
  if (type === 1) {
    return mcq(rng, `${k} KB equals how many bytes?`,
      `${k * 1024}`, [`${k * 1000}`, `${k * 8}`, `${k * 1024 * 8}`],
      `1 KB = 1024 bytes → ${k} KB = ${k * 1024} bytes.`)
  }
  if (type === 2) {
    return mcq(rng, `${k} MB equals how many KB?`,
      `${k * 1024}`, [`${k * 1000}`, `${k * 1024 * 1024}`, `${k * 512}`],
      `1 MB = 1024 KB → ${k} MB = ${k * 1024} KB.`)
  }
  if (type === 3) {
    return mcq(rng, `${k} GB equals how many MB?`,
      `${k * 1024}`, [`${k * 1000}`, `${k * 2048}`, `${k * 1024 * 1024}`],
      `1 GB = 1024 MB.`)
  }
  if (type === 4) {
    return mcq(rng, `How many bits are there in ${k} bytes?`,
      `${k * 8}`, [`${k * 16}`, `${k}`, `${k * 4}`],
      `1 byte = 8 bits → ${k * 8} bits.`)
  }
  if (type === 5) {
    const p = ri(rng, 10, 20)
    return mcq(rng, `A memory chip has ${p} address lines and stores 1 byte per location. Its capacity is:`,
      p >= 10 ? `${2 ** (p - 10)} KB` : `${2 ** p} bytes`,
      [`${p} KB`, `${2 ** p} KB`, `${2 ** (p - 10) * 8 || 2} KB`],
      `2${sup(p)} locations × 1 byte = ${2 ** p} bytes = ${p >= 10 ? `${2 ** (p - 10)} KB` : `${2 ** p} B`}.`)
  }
  if (type === 6) {
    // larger unit conversions
    const variants: [string, number, number[], string][] = [
      [`${k} MB equals how many bytes?`, k * 1048576, [k * 1000000, k * 1024, k * 1048576 * 8], `1 MB = 1024 × 1024 bytes → ${k} MB = ${k * 1048576} bytes.`],
      [`${k} GB equals how many KB?`, k * 1048576, [k * 1000000, k * 1024, k * 1048576 * 8], `1 GB = 1024 MB = 1024 × 1024 KB → ${k * 1048576} KB.`],
      [`${k * 8192} bytes equals how many KB?`, k * 8, [k, k * 64, k * 1024], `${k * 8192}/1024 = ${k * 8} KB.`]
    ]
    const [q, ans, wrongs, sol] = pick(rng, variants)
    return mcq(rng, q, ans, wrongs, sol)
  }
  if (type === 7) {
    // address lines ↔ capacity
    const p = ri(rng, 8, 24)
    const capStr = p >= 20 ? `${2 ** (p - 20)} MB` : p >= 10 ? `${2 ** (p - 10)} KB` : `${2 ** p} bytes`
    if (chance(rng, 0.5)) {
      return mcq(rng, `A byte-addressable memory of capacity ${capStr} needs how many address lines?`,
        p, [p + 1, p - 1, 2 * p],
        `${capStr} = 2${sup(p)} bytes → log2 gives ${p} address lines.`)
    }
    return mcq(rng, `A memory chip has ${p} address lines. How many locations can it address?`,
      2 ** p, [2 ** (p + 1), 2 ** (p - 1), p * 1024],
      `Each address line doubles the space: 2${sup(p)} = ${2 ** p} locations.`)
  }
  if (type === 8) {
    // number of chips = total capacity / chip capacity
    const c = pick(rng, [8, 10, 12, 14, 16]), d = ri(rng, 1, 8)
    const capOf = (e: number) => e >= 20 ? `${2 ** (e - 20)} MB` : e >= 10 ? `${2 ** (e - 10)} KB` : `${2 ** e} B`
    const count = 2 ** d
    return mcq(rng, `How many ${capOf(c)} memory chips are needed to build ${art(capOf(c + d))} ${capOf(c + d)} memory?`,
      count, [2 ** (d + 1), 2 ** (d - 1), 2 * d + 1],
      `Total/chip = 2${sup(c + d)}/2${sup(c)} = 2${sup(d)} = ${count} chips.`)
  }
  if (type === 9) {
    // storage for N characters
    const N = ri(rng, 3, 200)
    const variants: [string, number, number[], string][] = [
      [`How many bits are needed to store ${N} ASCII characters (one byte per character)?`, 8 * N, [7 * N, N, 16 * N], `${N} characters × 8 bits = ${8 * N} bits.`],
      [`How many bytes are needed to store ${N} ASCII characters (one byte per character)?`, N, [8 * N, 2 * N, 7 * N], `One byte per character → ${N} bytes.`],
      [`How many bits are needed to store ${N} characters in UTF-16 (2 bytes per character)?`, 16 * N, [8 * N, 2 * N, 32 * N], `${N} characters × 16 bits = ${16 * N} bits.`]
    ]
    const [q, ans, wrongs, sol] = pick(rng, variants)
    return mcq(rng, q, ans, wrongs, sol)
  }
  // type 10: memory-hierarchy facts
  const items: [string, string, string[], string][] = [
    ['Which memory is closest to the CPU cores?', 'L1 cache', ['L3 cache', 'Main memory', 'SSD'], 'L1 sits inside each core; L2/L3 are progressively farther and slower.'],
    ['Correct order of cache levels from fastest to slowest:', 'L1 → L2 → L3', ['L3 → L2 → L1', 'L2 → L1 → L3', 'L1 → L3 → L2'], 'Smaller, closer caches are faster.'],
    ['Compared with main memory, cache memory is:', 'Smaller and faster', ['Larger and slower', 'Larger and faster', 'Smaller and slower'], 'Cache uses fast SRAM in small capacity.'],
    ['Which of these typically has the largest capacity?', 'Main memory', ['L1 cache', 'L2 cache', 'Registers'], 'Capacity grows as we move down the memory hierarchy.'],
    ['Cache memory is usually built from:', 'SRAM', ['DRAM', 'Magnetic tape', 'Flash'], 'SRAM is fast and needs no refresh.'],
    ['Main memory (RAM) is typically built from:', 'DRAM', ['SRAM', 'ROM', 'Flash'], 'DRAM is dense and cheap; it needs periodic refresh.'],
    ['A cache block is also called a:', 'Cache line', ['Page frame', 'Sector', 'Segment'], 'Lines are the unit of transfer between cache and RAM.'],
    ['Which access pattern makes caches effective?', 'Locality of reference', ['Uniform random access', 'Write-only access', 'Single-pass tape access'], 'Temporal and spatial locality keep hit ratios high.']
  ]
  const [q, ans, wrongs, sol] = pick(rng, items)
  return mcq(rng, q, ans, wrongs, sol)
}

// ---------- C PROGRAMMING & BIT OPERATIONS ----------
const programmingBasics = (rng: RNG) => {
  const type = ri(rng, 1, 6)
  if (type === 1) {
    const a = ri(rng, 2, 15), b = ri(rng, 2, 15)
    const ops: [string, number][] = [['&', a & b], ['|', a | b], ['^', a ^ b]]
    const [op, val] = pick(rng, ops)
    return mcq(rng, `In C, what is the value of ${a} ${op} ${b}?`,
      val, [a + b, a * b, val + 1],
      `${a} = ${a.toString(2)}₂, ${b} = ${b.toString(2)}₂; bitwise ${op} → ${val.toString(2)}₂ = ${val}.`)
  }
  if (type === 2) {
    const a = ri(rng, 1, 31), s = ri(rng, 1, 3)
    const left = chance(rng, 0.5)
    const val = left ? a << s : a >> s
    return mcq(rng, `In C, the value of ${a} ${left ? '<<' : '>>'} ${s} is:`,
      val, [left ? a * s : a * 2, left ? a + s : a - s, left ? val / 2 : val * 2],
      `${left ? 'Left' : 'Right'} shift by ${s} = ${left ? `multiply` : `integer-divide`} by 2${sup(s)} = ${2 ** s} → ${val}.`)
  }
  if (type === 3) {
    const a = ri(rng, 2, 9), b = ri(rng, 2, 9)
    const items: [string, string, string[], string][] = [
      [`printf("%d", ${a} / ${b});`, `${Math.floor(a / b)}`, [`${fmt(a / b)}`, `${a % b}`, `${a * b}`], 'Integer division truncates the fraction.'],
      [`printf("%d", ${a} % ${b});`, `${a % b}`, [`${Math.floor(a / b)}`, `${a}`, `${b}`], `% gives the remainder.`],
      [`int x = ${a}; printf("%d", x++);`, `${a}`, [`${a + 1}`, `${a - 1}`, '0'], 'Post-increment prints the old value, then increments.'],
      [`int x = ${a}; printf("%d", ++x);`, `${a + 1}`, [`${a}`, `${a + 2}`, `${a - 1}`], 'Pre-increment increments first, then prints.'],
      [`printf("%d", ${a} > ${b} ? ${a} : ${b});`, `${Math.max(a, b)}`, [`${Math.min(a, b)}`, '1', `${a + b}`], 'Ternary picks the larger here (condition a > b).'],
      [`printf("%d", !${a});`, '0', ['1', `${a}`, '-1'], 'Logical NOT of any non-zero value is 0.'],
      [`printf("%d", ${a} && ${b});`, '1', ['0', `${a}`, `${a && b}`], 'Logical AND of two non-zero values is 1.'],
      [`printf("%d", sizeof(char));`, '1', ['2', '4', '8'], 'sizeof(char) is 1 byte by definition.']
    ]
    const [code, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, `What does this C statement print?  ${code}`, ans, wrongs, sol)
  }
  if (type === 4) {
    // toggle m bits from position p (NIMCET 2025)
    const items: [string, string, string[], string][] = [
      ['To toggle m bits starting at bit position p (LSB = 0) of an unsigned integer x, use:', 'x ^ (((1 << m) - 1) << p)', ['x | (((1 << m) - 1) << p)', 'x & ~(((1 << m) - 1) << p)', 'x ^ ((1 << m) << p)'], 'XOR with a mask of m ones shifted to p flips exactly those bits. (NIMCET 2025)'],
      ['To set (make 1) bit p of x:', 'x | (1 << p)', ['x & (1 << p)', 'x ^ (1 << p)', 'x >> p'], 'OR with a single-bit mask sets it.'],
      ['To clear (make 0) bit p of x:', 'x & ~(1 << p)', ['x | ~(1 << p)', 'x ^ ~(1 << p)', 'x & (1 << p)'], 'AND with the inverted mask clears only bit p.'],
      ['To test whether bit p of x is set:', '(x >> p) & 1', ['(x << p) & 1', 'x | (1 << p)', 'x ^ (1 << p)'], 'Shift the bit down to position 0 and mask.'],
      ['x & (x − 1) does what?', 'Clears the lowest set bit of x', ['Sets the lowest bit', 'Negates x', 'Doubles x'], 'Classic bit trick used in popcount.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol, 'Hard')
  }
  if (type === 5) {
    const n = ri(rng, 3, 8)
    const sum = n * (n + 1) / 2
    return mcq(rng, `What does this loop print?  int s = 0; for (int i = 1; i <= ${n}; i++) s += i; printf("%d", s);`,
      sum, [n * n, sum + n, n],
      `Sum 1…${n} = ${n}×${n + 1}/2 = ${sum}.`)
  }
  const items: [string, string, string[], string][] = [
    ['Who developed the C language?', 'Dennis Ritchie', ['Bjarne Stroustrup', 'James Gosling', 'Ken Thompson alone'], 'C was created at Bell Labs (1972) by Dennis Ritchie.'],
    ['Which of these is NOT a C keyword?', 'main', ['int', 'return', 'while'], 'main is an identifier (function name), not a keyword.'],
    ['The correct format specifier for a float in printf is:', '%f', ['%d', '%c', '%s'], '%d int, %c char, %s string.'],
    ['An array int a[10] has valid indices:', '0 to 9', ['1 to 10', '0 to 10', '1 to 9'], 'C arrays are zero-indexed.'],
    ['Which operator returns the address of a variable?', '&', ['*', '%', '->'], '&x is the address; *p dereferences.'],
    ['A do-while loop executes its body:', 'At least once', ['Zero or more times only if condition true', 'Exactly once', 'Never'], 'The condition is tested after the body.'],
    ['The default return type of main in modern C is:', 'int', ['void', 'char', 'float'], 'int main(void) returning 0 on success.'],
    ['Which loop is entry-controlled?', 'for', ['do-while', 'Both for and do-while', 'Neither'], 'for/while test before the body; do-while tests after.']
  ]
  const [q, ans, wrongs, sol] = pick(rng, items)
  return mcq(rng, q, ans, wrongs, sol)
}

// ---------- CPU parametric extras ----------
const cpuExtra = (rng: RNG) => {
  const type = ri(rng, 1, 8)
  if (type === 1) {
    const n = pick(rng, [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 32, 36])
    const cap = n >= 30 ? `${2 ** (n - 30)} GB` : n >= 20 ? `${2 ** (n - 20)} MB` : `${2 ** (n - 10)} KB`
    return mcq(rng, `A computer has ${art(n)} ${n}-bit address bus with byte-addressable memory. The maximum addressable memory is:`,
      cap, [`${n} MB`, `${2 ** n} MB`, `${2 ** (n - 10)} MB`],
      `2${sup(n)} bytes = ${cap}.`)
  }
  if (type === 2) {
    const d = pick(rng, [8, 16, 32, 64])
    if (chance(rng, 0.5)) {
      return mcq(rng, `A CPU has ${art(d)} ${d}-bit data bus. How many bytes can it transfer in one bus cycle?`,
        d / 8, [d, d / 4, d * 8],
        `${d} bits / 8 = ${d / 8} bytes per cycle.`)
    }
    return mcq(rng, `A machine transfers one word per cycle over its ${d}-bit data bus. Its word size is:`,
      `${d} bits`, [`${d / 8} bits`, `${d * 2} bits`, `${d / 2} bits`],
      'Word size matches the data-bus width.')
  }
  if (type === 3) {
    const cpi = pick(rng, [2, 4, 5, 8])
    const mips = ri(rng, 2, 16) * 25
    const clock = cpi * mips
    if (chance(rng, 0.5)) {
      return mcq(rng, `A CPU runs at ${clock} MHz with an average CPI of ${cpi}. Its MIPS rating is:`,
        mips, [mips * 2, fmt(mips / 2), mips + cpi],
        `MIPS = clock (MHz) / CPI = ${clock}/${cpi} = ${mips}.`)
    }
    return mcq(rng, `A program runs at ${mips} MIPS on a CPU with CPI ${cpi}. The clock frequency is:`,
      `${clock} MHz`, [`${mips} MHz`, `${clock * 2} MHz`, `${mips + cpi} MHz`],
      `Clock = MIPS × CPI = ${mips} × ${cpi} = ${clock} MHz.`)
  }
  if (type === 4) {
    const tc = pick(rng, [1, 2, 4, 5])
    const tm = pick(rng, [40, 60, 80, 100])
    const h = pick(rng, [75, 80, 90, 95])
    const miss = (100 - h) * tm / 100
    const amat = tc + miss
    const q = chance(rng, 0.5)
      ? `Cache access takes ${tc} ns and main-memory access takes ${tm} ns. With a hit ratio of ${h}%, the average memory access time (a miss costs a cache lookup plus a memory access) is:`
      : `A system has a ${100 - h}% miss ratio, cache access time ${tc} ns and main-memory access time ${tm} ns. The average access time (on a miss, the cache is checked first) is:`
    return mcq(rng, q, `${fmt(amat)} ns`, [`${fmt(tc + tm)} ns`, `${fmt(miss)} ns`, `${fmt(tc + 2 * miss)} ns`],
      `AMAT = ${tc} + ${fmt((100 - h) / 100)} × ${tm} = ${tc} + ${fmt(miss)} = ${fmt(amat)} ns.`)
  }
  if (type === 5) {
    const items: [string, string, string[], string][] = [
      ['The correct order of the basic instruction cycle is:', 'Fetch → Decode → Execute', ['Decode → Fetch → Execute', 'Execute → Decode → Fetch', 'Fetch → Execute → Decode'], 'The instruction is fetched from memory, decoded, then executed.'],
      ['During which stage is the instruction read from memory?', 'Fetch', ['Decode', 'Execute', 'Store'], 'Fetch uses the PC to read the instruction into the IR.'],
      ['During which stage does the control unit determine the operation to perform?', 'Decode', ['Fetch', 'Execute', 'Interrupt'], 'Decoding interprets the opcode.'],
      ['During which stage does the ALU perform the operation?', 'Execute', ['Fetch', 'Decode', 'Boot'], 'Arithmetic and logic happen in the execute stage.'],
      ['The program counter is normally incremented during which stage?', 'Fetch', ['Execute', 'Decode', 'DMA'], 'After fetching, the PC points to the next instruction.'],
      ['Which stage immediately follows decode?', 'Execute', ['Fetch', 'Boot', 'Spool'], 'The cycle runs fetch → decode → execute.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol)
  }
  if (type === 6) {
    const items: [string, string, string[], string][] = [
      ['Which register holds the address of the memory location to be accessed next?', 'MAR', ['MDR', 'PC', 'IR'], 'The Memory Address Register drives the address bus.'],
      ['Which register holds the data just read from (or to be written to) memory?', 'MDR', ['MAR', 'PC', 'Accumulator'], 'The Memory Data (Buffer) Register interfaces with the data bus.'],
      ['Which register points to the next instruction to be fetched?', 'PC', ['IR', 'MAR', 'MDR'], 'Program Counter = address of the next instruction.'],
      ['Which register holds the instruction currently being decoded?', 'IR', ['PC', 'MDR', 'MAR'], 'The Instruction Register holds the fetched opcode.'],
      ['Which register is connected to the address bus?', 'MAR', ['MDR', 'IR', 'Accumulator'], 'MAR supplies the address for the memory access.'],
      ['Which register is connected to the data bus for memory transfers?', 'MDR', ['MAR', 'PC', 'IR'], 'MDR buffers data moving to/from memory.'],
      ['The width of the MAR determines:', 'The number of addressable memory locations', ['The ALU word size', 'The clock frequency', 'The number of I/O devices'], 'An n-bit MAR can address 2ⁿ locations.'],
      ['The width of the MDR typically equals:', 'The memory word size', ['The address-bus width', 'The opcode length', 'The number of registers'], 'MDR holds one memory word of data.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol)
  }
  if (type === 7) {
    const f = pick(rng, [200, 250, 400, 500, 800, 1000, 2000, 2500, 4000, 5000])
    const p = 1000 / f
    if (chance(rng, 0.5)) {
      return mcq(rng, `A CPU is clocked at ${f} MHz. Its clock period is:`,
        `${fmt(p)} ns`, [`${fmt(p * 2)} ns`, `${fmt(p / 2)} ns`, `${fmt(p * 10)} ns`],
        `T = 1/f = 1000/${f} ns = ${fmt(p)} ns.`)
    }
    return mcq(rng, `A processor has a clock period of ${fmt(p)} ns. Its clock frequency is:`,
      `${f} MHz`, [`${f * 2} MHz`, `${fmt(f / 2)} MHz`, `${f * 10} MHz`],
      `f = 1/T = 1000/${fmt(p)} = ${f} MHz.`)
  }
  // type 8: execution time = instruction count × CPI / clock
  const cpi = pick(rng, [2, 4, 5, 8])
  const k = pick(rng, [2, 4, 5, 10, 20])
  const t = ri(rng, 2, 30)
  const N = k * t
  const f = cpi * k
  return mcq(rng, `A program executes ${N} million instructions on ${art(f)} ${f} MHz CPU with an average CPI of ${cpi}. Its execution time is:`,
    `${t} s`, [`${t * 2} s`, `${fmt(t / 2)} s`, `${t + 1} s`],
    `Time = (instruction count × CPI)/clock = (${N}×10⁶ × ${cpi})/(${f}×10⁶) = ${N * cpi}/${f} = ${t} s.`)
}

// ---------- NETWORKING parametric extras ----------
const networkingExtra = (rng: RNG) => {
  const type = ri(rng, 1, 6)
  if (type === 1) {
    // IP class from a randomly generated valid address
    const cls = pick(rng, ['A', 'B', 'C', 'D', 'E'])
    const first = cls === 'A' ? ri(rng, 1, 126) : cls === 'B' ? ri(rng, 128, 191) : cls === 'C' ? ri(rng, 192, 223) : cls === 'D' ? ri(rng, 224, 239) : ri(rng, 240, 254)
    const ip = `${first}.${ri(rng, 0, 255)}.${ri(rng, 0, 255)}.${ri(rng, 1, 254)}`
    const wrongs = ['Class A', 'Class B', 'Class C', 'Class D', 'Class E'].filter(c => c !== `Class ${cls}`).slice(0, 3)
    return mcq(rng, `The IP address ${ip} belongs to which class?`,
      `Class ${cls}`, wrongs,
      `First octet ${first}: A 1–126, B 128–191, C 192–223, D 224–239 (multicast), E 240–255 (reserved).`)
  }
  if (type === 2) {
    const p = ri(rng, 24, 30)
    const total = 2 ** (32 - p), hosts = total - 2
    if (chance(rng, 0.5)) {
      return mcq(rng, `How many usable host addresses are in a /${p} IPv4 subnet?`,
        hosts, [total, hosts + 1, hosts / 2],
        `2^(32−${p}) − 2 = ${total} − 2 = ${hosts} (network and broadcast addresses are reserved).`)
    }
    return mcq(rng, `How many total addresses (including network and broadcast) are in a /${p} IPv4 subnet?`,
      total, [hosts, total * 2, total - 1],
      `2^(32−${p}) = ${total} addresses.`)
  }
  if (type === 3) {
    const n = ri(rng, 4, 20)
    const [topo, count, wrongs, sol] = pick<[string, number, number[], string]>(rng, [
      ['full mesh', n * (n - 1) / 2, [n, n * (n - 1), n * n], `Every pair needs one link: n(n−1)/2 = ${n}×${n - 1}/2 = ${n * (n - 1) / 2}.`],
      ['star', n, [n - 1, n + 1, n * (n - 1) / 2], `Each of the ${n} nodes needs one link to the central device.`],
      ['ring', n, [n - 1, 2 * n, n * n], `A closed ring through ${n} nodes uses exactly ${n} links.`],
      ['bus', n - 1, [n, n + 1, n * (n - 1) / 2], `A single linear backbone connecting ${n} nodes uses ${n - 1} cable segments.`]
    ])
    return mcq(rng, `A ${topo} topology network with ${n} nodes requires how many links (cable segments)?`,
      count, wrongs, sol)
  }
  if (type === 4) {
    const layers = [
      [1, 'Physical', 'Bits'], [2, 'Data Link', 'Frame'], [3, 'Network', 'Packet'], [4, 'Transport', 'Segment'],
      [5, 'Session', 'Session data'], [6, 'Presentation', 'Presentation data'], [7, 'Application', 'Application data']
    ]
    const mode = ri(rng, 1, 4)
    if (mode === 1) {
      const [num, name] = pick(rng, layers)
      const wrongs = shuffle(rng, layers.filter(l => l[1] !== name)).slice(0, 3).map(l => l[1])
      return mcq(rng, `Which OSI layer is layer ${num}?`, name, wrongs,
        `Layer ${num} of the OSI model is the ${name} layer.`)
    }
    if (mode === 2) {
      const [num, name] = pick(rng, layers)
      const wrongs = shuffle(rng, layers.filter(l => l[0] !== num)).slice(0, 3).map(l => l[0])
      return mcq(rng, `The ${name} layer is which layer number in the OSI model?`, num, wrongs,
        `${name} is layer ${num} (Physical = 1 … Application = 7).`)
    }
    if (mode === 3) {
      const funcs = [
        ['Routing and logical addressing (IP)', 3, 'Network'],
        ['End-to-end reliable delivery (TCP)', 4, 'Transport'],
        ['MAC addressing and framing', 2, 'Data Link'],
        ['Encryption and data-format translation', 6, 'Presentation'],
        ['Dialog control and synchronization', 5, 'Session'],
        ['Transmission of raw bits over a medium', 1, 'Physical'],
        ['Network services to user applications (HTTP, FTP)', 7, 'Application']
      ]
      const [fn, num, name] = pick(rng, funcs)
      const wrongs = shuffle(rng, layers.filter(l => l[0] !== num)).slice(0, 3).map(l => `${l[1]} (layer ${l[0]})`)
      return mcq(rng, `${fn} is handled by which OSI layer?`, `${name} (layer ${num})`, wrongs,
        `${fn} → ${name} layer (${num}).`)
    }
    const [, name, pdu] = pick(rng, layers.slice(0, 4))
    const wrongs = ['Bits', 'Frame', 'Packet', 'Segment'].filter(x => x !== pdu)
    return mcq(rng, `The protocol data unit (PDU) at the ${name} layer is called:`, pdu, wrongs,
      'L1 bits, L2 frame, L3 packet, L4 segment.')
  }
  if (type === 5) {
    const maskOf = (p: number) => {
      const bits = '1'.repeat(p) + '0'.repeat(32 - p)
      return [0, 8, 16, 24].map(i => parseInt(bits.slice(i, i + 8), 2)).join('.')
    }
    const p = ri(rng, 24, 30)
    if (chance(rng, 0.5)) {
      return mcq(rng, `The subnet mask for prefix /${p} is:`,
        maskOf(p), [maskOf(p - 1), maskOf(p + 1), '255.255.255.255'],
        `/${p} means ${p} one-bits → ${maskOf(p)}.`)
    }
    return mcq(rng, `The subnet mask ${maskOf(p)} corresponds to which prefix length?`,
      `/${p}`, [`/${p - 1}`, `/${p + 1}`, `/${p + 2}`],
      `${maskOf(p)} has ${p} one-bits → /${p}.`)
  }
  // type 6: subnetting by borrowed bits
  if (chance(rng, 0.5)) {
    const b = ri(rng, 1, 8)
    return mcq(rng, `If ${b} bits are borrowed from the host portion of an IPv4 network, how many subnets are created?`,
      2 ** b, [2 ** (b + 1), 2 ** (b - 1), 2 * b + 1],
      `Each borrowed bit doubles the count: 2${sup(b)} = ${2 ** b} subnets.`)
  }
  const b2 = ri(rng, 1, 6)
  const hosts = 2 ** (8 - b2) - 2
  return mcq(rng, `A /24 network borrows ${b2} bits for subnetting. How many usable hosts remain per subnet?`,
    hosts, [2 ** (8 - b2), hosts + 1, hosts / 2],
    `New prefix /${24 + b2} → 2^(8−${b2}) − 2 = ${hosts} usable hosts.`)
}

export const COMPUTER_GENS: Record<string, Generator> = {
  'number-systems': numberSystems,
  'complements': complements,
  'boolean-algebra': booleanAlgebra,
  'logic-gates': logicGates,
  'memory': memoryUnits,
  'programming-basics': programmingBasics,
  'cpu-organization': cpuExtra,
  'networking': networkingExtra
}