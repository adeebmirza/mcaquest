import type { RNG, Generator } from '../types.ts'
import { ri, pick, chance, shuffle, mcq, frac, fmt, gcd, pickNames } from './utils.ts'

const L = (i: number) => String.fromCharCode(65 + ((i % 26) + 26) % 26)
const CODE_WORDS = ['TIGER', 'PLANT', 'RIVER', 'CLOUD', 'BRAIN', 'STONE', 'LIGHT', 'DREAM', 'HOUSE', 'MONEY', 'TRAIN', 'WATER', 'EARTH', 'MUSIC', 'POWER', 'QUEEN', 'SMART', 'FIELD', 'GLASS', 'HEART']
const DICT_WORDS = ['Apple', 'Application', 'Apply', 'Appliance', 'Appoint', 'Approach', 'Apparent', 'Appeal', 'Append', 'Appetite', 'Banana', 'Bandage', 'Bandit', 'Bangalore', 'Banker', 'Banner', 'Carbon', 'Carpet', 'Cartoon', 'Carve', 'Cascade', 'Castle', 'Damage', 'Damsel', 'Danger', 'Dangle', 'Dapper', 'Daring', 'Eagle', 'Eager', 'Earth', 'Easel', 'Eaten', 'Ebbing', 'Fabric', 'Fable', 'Facet', 'Factor', 'Faded', 'Falcon']
const NOUNS = ['poets', 'doctors', 'rivers', 'tables', 'pens', 'stars', 'cats', 'pilots', 'books', 'flowers', 'lamps', 'chairs']

// ---------- NUMBER SERIES ----------
const numberSeries = (rng: RNG) => {
  const type = ri(rng, 1, 7)
  let seq = [], next = 0, rule = ''
  if (type === 1) {
    const a = ri(rng, 2, 20), d = ri(rng, 3, 15)
    seq = [0, 1, 2, 3, 4].map(i => a + i * d); next = a + 5 * d
    rule = `Arithmetic progression with common difference ${d}.`
  } else if (type === 2) {
    const a = ri(rng, 1, 5), r = ri(rng, 2, 3)
    seq = [0, 1, 2, 3, 4].map(i => a * r ** i); next = a * r ** 5
    rule = `Geometric progression, each term ×${r}.`
  } else if (type === 3) {
    const s = ri(rng, 2, 8), c = ri(rng, -5, 9)
    seq = [0, 1, 2, 3, 4].map(i => (s + i) ** 2 + c); next = (s + 5) ** 2 + c
    rule = `Terms are n² ${c >= 0 ? '+ ' + c : '− ' + (-c)} for n = ${s}, ${s + 1}, …`
  } else if (type === 4) {
    const s = ri(rng, 2, 5), c = ri(rng, -4, 6)
    seq = [0, 1, 2, 3, 4].map(i => (s + i) ** 3 + c); next = (s + 5) ** 3 + c
    rule = `Terms are n³ ${c >= 0 ? '+ ' + c : '− ' + (-c)}.`
  } else if (type === 5) {
    const a = ri(rng, 2, 12), d0 = ri(rng, 2, 6), dd = ri(rng, 2, 5)
    seq = [a]
    for (let i = 0; i < 4; i++) seq.push(seq[i] + d0 + i * dd)
    next = seq[4] + d0 + 4 * dd
    rule = `Differences form an AP: ${d0}, ${d0 + dd}, ${d0 + 2 * dd}, … (second-order AP).`
  } else if (type === 6) {
    const a = ri(rng, 2, 15), p = ri(rng, 3, 9), q = ri(rng, 2, 7)
    seq = [a]
    for (let i = 0; i < 4; i++) seq.push(seq[i] + (i % 2 === 0 ? p : q))
    next = seq[4] + p
    rule = `Alternately add ${p} and ${q}.`
  } else {
    const a = ri(rng, 1, 5), b = ri(rng, 2, 7)
    seq = [a, b]
    for (let i = 2; i < 6; i++) seq.push(seq[i - 1] + seq[i - 2])
    next = seq[5]; seq = seq.slice(0, 5)
    rule = 'Each term is the sum of the previous two (Fibonacci-type).'
  }
  const wrongs = [next + ri(rng, 1, 4), next - ri(rng, 1, 4), seq[4] + (seq[4] - seq[3])]
  return mcq(rng, `Find the next term of the series: ${seq.join(', ')}, ?`,
    next, wrongs, rule, type >= 5 ? 'Hard' : 'Easy')
}

// ---------- LETTER SERIES ----------
const letterSeries = (rng: RNG) => {
  const type = ri(rng, 1, 10)
  if (type === 1) {
    const s = ri(rng, 0, 15), d = ri(rng, 2, 5)
    const seq = [0, 1, 2, 3].map(i => L(s + i * d))
    const next = L(s + 4 * d)
    return mcq(rng, `Find the next letter: ${seq.join(', ')}, ?`,
      next, [L(s + 4 * d + 1), L(s + 4 * d - 1), L(s + 3 * d)],
      `Each letter advances ${d} positions in the alphabet, wrapping around after Z.`)
  }
  if (type === 2) {
    const s = ri(rng, 0, 10), d1 = ri(rng, 1, 3), d2 = ri(rng, 1, 3)
    const seq = [0, 1, 2, 3].map(i => L(s + i * d1) + L(s + 12 + i * d2))
    const next = L(s + 4 * d1) + L(s + 12 + 4 * d2)
    return mcq(rng, `Find the next pair: ${seq.join(', ')}, ?`,
      next, [L(s + 4 * d1 + 1) + L(s + 12 + 4 * d2), L(s + 4 * d1) + L(s + 12 + 4 * d2 + 1), L(s + 3 * d1) + L(s + 12 + 3 * d2)],
      `First letters advance by ${d1}, second letters by ${d2}.`, 'Hard')
  }
  if (type === 3) {
    const s = ri(rng, 15, 25), d = ri(rng, 2, 4)
    const seq = [0, 1, 2, 3].map(i => L(s - i * d))
    const next = L(s - 4 * d)
    return mcq(rng, `Find the next letter: ${seq.join(', ')}, ?`,
      next, [L(s - 4 * d - 1), L(s - 4 * d + 1), L(s - 3 * d)],
      `Letters move backwards ${d} steps each time.`)
  }
  if (type === 4) {
    const s = ri(rng, 0, 12), d = ri(rng, 2, 4)
    const seq = [0, 1, 2, 3].map(i => L(s + i * d) + (i + 1) * d)
    const next = L(s + 4 * d) + 5 * d
    return mcq(rng, `Find the next term: ${seq.join(', ')}, ?`,
      next, [L(s + 4 * d) + 4 * d, L(s + 4 * d + 1) + 5 * d, L(s + 5 * d) + 5 * d],
      `Letter advances ${d} positions; number increases by ${d} each step.`, 'Hard')
  }
  if (type === 5) {
    // alternating skips (+d1, +d2, …)
    const s = ri(rng, 0, 14)
    const [d1, d2] = pick(rng, [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [2, 4], [3, 2], [4, 3]])
    const pos = [s]
    for (let i = 0; i < 5; i++) pos.push(pos[i] + (i % 2 === 0 ? d1 : d2))
    const seq = pos.slice(0, 5).map(p => L(p))
    const next = L(pos[5])
    return mcq(rng, `Find the next letter: ${seq.join(', ')}, ?`,
      next, [L(pos[5] + 1), L(pos[5] - 1), L(pos[4])],
      `Skips alternate: +${d1}, +${d2}, +${d1}, +${d2}, … so the next step is +${d1} → ${next}.`)
  }
  if (type === 6) {
    // reverse-alphabet positions (Z = 1)
    const d = ri(rng, 2, 4), p0 = ri(rng, 1, 25 - 4 * d)
    const RL = (p: number) => String.fromCharCode(91 - p)
    const pos = [0, 1, 2, 3, 4].map(i => p0 + i * d)
    const seq = pos.slice(0, 4).map(RL)
    return mcq(rng, `Counting from the end of the alphabet (Z = 1, Y = 2, …, A = 26), find the next letter: ${seq.join(', ')}, ?`,
      RL(pos[4]), [RL(pos[4] + 1), RL(pos[4] - 1), RL(pos[3])],
      `Reverse positions form an AP: ${pos.slice(0, 4).join(', ')} (difference ${d}); position ${pos[4]} from the end is ${RL(pos[4])}.`, 'Hard')
  }
  if (type === 7) {
    // alternating letter / number series
    const s = ri(rng, 0, 10), d = ri(rng, 2, 4), n0 = ri(rng, 2, 9), m = ri(rng, 3, 7)
    const terms = []
    for (let i = 0; i < 3; i++) terms.push(L(s + i * d), n0 + i * m)
    const next = L(s + 3 * d)
    return mcq(rng, `Find the next term: ${terms.join(', ')}, ?`,
      next, [L(s + 3 * d + 1), L(s + 3 * d - 1), `${n0 + 3 * m}`],
      `Letters advance ${d} positions; the interleaved numbers rise by ${m}. The next term is a letter: ${next}.`, 'Hard')
  }
  if (type === 8) {
    // constant position-sum pairs
    const d = ri(rng, 1, 2), off = ri(rng, 12, 18), s = ri(rng, 0, 25 - off)
    const pair = (i: number) => L(s + i * d) + L(s + off - i * d)
    const seq = [0, 1, 2].map(pair)
    const K = 2 * s + off + 2
    return mcq(rng, `Find the next pair: ${seq.join(', ')}, ?`,
      pair(3), [L(s + 3 * d + 1) + L(s + off - 3 * d), L(s + 3 * d) + L(s + off - 3 * d + 1), pair(2)],
      `First letter moves +${d}, second −${d}, so the sum of alphabet positions stays ${K}. Next: ${pair(3)}.`, 'Hard')
  }
  if (type === 9) {
    // vowel positions shifted by a fixed offset
    const k = ri(rng, 0, 25)
    const rev = chance(rng, 0.5)
    const vpos = rev ? [21, 15, 9, 5, 1] : [1, 5, 9, 15, 21]
    const seq = vpos.slice(0, 4).map(p => L(p - 1 + k))
    const next = L(vpos[4] - 1 + k)
    return mcq(rng, `These letters sit at the vowel positions (A=1, E=5, I=9, O=15, U=21) shifted by a fixed amount${rev ? ', taken in reverse order' : ''}. Find the next letter: ${seq.join(', ')}, ?`,
      next, [L(vpos[4] + k), L(vpos[4] - 2 + k), L(vpos[3] - 1 + k)],
      `Vowel positions ${rev ? '21, 15, 9, 5, 1' : '1, 5, 9, 15, 21'} each shifted by ${k} (wrapping after Z) → next is ${next}.`, 'Hard')
  }
  // type 10: squared positions
  const s = ri(rng, 1, 6), c = ri(rng, 0, 3)
  const pos = [0, 1, 2, 3, 4].map(i => (s + i) ** 2 + c)
  const seq = pos.slice(0, 4).map(p => L(p - 1))
  const next = L(pos[4] - 1)
  return mcq(rng, `Find the next letter: ${seq.join(', ')}, ?`,
    next, [L(pos[4]), L(pos[4] - 2), L(pos[3] - 1)],
    `Alphabet positions are consecutive squares${c ? ` plus ${c}` : ''} (wrapping after Z): ${pos.slice(0, 4).join(', ')}, next ${pos[4]} → ${next}.`, 'Hard')
}

// ---------- ANALOGY & ODD ONE OUT ----------
const WORD_ANALOGIES: [string, string, string[], string][] = [
  ['Doctor : Hospital', 'Teacher : School', ['Teacher : Student', 'Doctor : Medicine', 'Hospital : Patient'], 'A professional and their primary workplace. The distractors are profession–tool or reversed pairs.'],
  ['Milk : Butter', 'Grape : Wine', ['Butter : Milk', 'Cow : Milk', 'Milk : Glass'], 'Raw material and the product made from it by processing. Distractors reverse the pair or give source/container relations.'],
  ['Pen : Write', 'Knife : Cut', ['Write : Pen', 'Paper : Pen', 'Pen : Ink'], 'Tool and its primary function (in that order). Distractors are reversed, surface or consumable relations.'],
  ['Bird : Nest', 'Bee : Hive', ['Nest : Bird', 'Bee : Honey', 'Tree : Bird'], 'Animal and its dwelling. Distractors reverse the pair or give product/perch relations.'],
  ['Author : Book', 'Composer : Symphony', ['Book : Author', 'Reader : Book', 'Library : Book'], 'Creator and their creation. Distractors are reversed, consumer or location relations.'],
  ['Thermometer : Temperature', 'Barometer : Pressure', ['Temperature : Thermometer', 'Thermometer : Mercury', 'Weather : Temperature'], 'Instrument and the quantity it measures. Distractors reverse the pair or give material/category relations.'],
  ['Data : Graph', 'Milk : Butter', ['Mother : Father', 'Plant : Leaf', 'Water : Glass'], 'Raw input transformed into a processed output. (NIMCET 2024)'],
  ['Ice : Coldness', 'Sun : Heat', ['Coldness : Ice', 'Ice : Water', 'Winter : Ice'], 'Entity and its inherent characteristic. Distractors reverse the pair or give state/season relations.'],
  ['Newspaper : Editor', 'Film : Director', ['Editor : Newspaper', 'Reader : Newspaper', 'Press : Newspaper'], 'Product and the person responsible for its creation. Distractors reverse the pair or give consumer/place relations.'],
  ['Paw : Cat', 'Hoof : Horse', ['Cat : Paw', 'Paw : Dog', 'Cat : Kitten'], 'Body part characteristic of the animal (part : animal). Distractors reverse the pair, mismatch the animal, or give offspring.'],
  ['Oasis : Desert', 'Island : Sea', ['Desert : Oasis', 'Sea : Island', 'Sand : Oasis'], 'A contrasting feature found within a vast expanse. Distractors reverse the pair or give material relations.']
]
const analogy = (rng: RNG) => {
  const type = ri(rng, 1, 5)
  if (type <= 2) {
    const [given, ans, wrongs, sol] = pick(rng, WORD_ANALOGIES)
    return mcq(rng, `Select the pair related in the same way as ${given.toUpperCase()}.`, ans, wrongs, sol)
  }
  if (type === 3) {
    const n = ri(rng, 2, 9), m = ri(rng, 2, 9)
    const f = pick<[(x: number) => number, string]>(rng, [
      [x => x * x, 'n : n²'], [x => x * x * x, 'n : n³'],
      [x => x * (x + 1), 'n : n(n + 1)'], [x => x * x + 1, 'n : n² + 1'],
      [x => x * x - x, 'n : n² − n']
    ])
    return mcq(rng, `${n} : ${f[0](n)} :: ${m} : ?`,
      f[0](m), [f[0](m) + m, f[0](m) - 1, m * m + m + 1].filter(x => x !== f[0](m)),
      `Pattern is ${f[1]} → ${m} → ${f[0](m)}.`)
  }
  if (type === 4) {
    // odd one out: squares vs non-square
    const base = ri(rng, 3, 9)
    const squares = shuffle(rng, [base, base + 1, base + 2, base + 3]).slice(0, 3).map(x => x * x)
    let odd = pick(rng, squares) + ri(rng, 1, 3)
    while (Number.isInteger(Math.sqrt(odd))) odd++
    const opts = shuffle(rng, [...squares, odd])
    return mcq(rng, `Find the odd one out: ${opts.join(', ')}`,
      odd, opts.filter(x => x !== odd),
      `All others are perfect squares (${squares.map(x => `${x} = ${Math.sqrt(x)}²`).join(', ')}); ${odd} is not.`)
  }
  const k = ri(rng, 3, 9)
  const mults = shuffle(rng, [2, 3, 4, 5, 6, 7]).slice(0, 3).map(x => x * k)
  let odd = pick(rng, mults) + ri(rng, 1, k - 1)
  const opts = shuffle(rng, [...mults, odd])
  return mcq(rng, `Find the odd one out: ${opts.join(', ')}`,
    odd, opts.filter(x => x !== odd),
    `All others are multiples of ${k}; ${odd} is not.`)
}

// ---------- CODING-DECODING ----------
const codingDecoding = (rng: RNG) => {
  const type = ri(rng, 1, 4)
  const word = pick(rng, CODE_WORDS), word2 = pick(rng, CODE_WORDS.filter(w => w !== word))
  if (type === 1) {
    const s = ri(rng, 1, 5)
    const enc = (w: string) => w.split('').map(c => L(c.charCodeAt(0) - 65 + s)).join('')
    return mcq(rng, `In a certain code, ${word} is written as ${enc(word)}. How is ${word2} written in that code?`,
      enc(word2), [enc(word2).split('').reverse().join(''), word2.split('').map(c => L(c.charCodeAt(0) - 65 - s)).join(''), enc(word2).slice(1) + enc(word2)[0]],
      `Each letter shifts forward by ${s} positions. ${word2} → ${enc(word2)}.`)
  }
  if (type === 2) {
    const rev = (w: string) => w.split('').reverse().join('')
    return mcq(rng, `If ${word} is coded as ${rev(word)}, then ${word2} is coded as:`,
      rev(word2), [word2, rev(word2).slice(1), word2.split('').map(c => L(c.charCodeAt(0) - 65 + 1)).join('')],
      'The code simply reverses the order of letters.')
  }
  if (type === 3) {
    const sum = (w: string) => w.split('').reduce((s, c) => s + c.charCodeAt(0) - 64, 0)
    return mcq(rng, `If ${word} is coded as ${sum(word)} (sum of alphabetical positions), then ${word2} is coded as:`,
      sum(word2), [sum(word2) + word2.length, sum(word2) - ri(rng, 1, 5), word2.length * 10],
      `A=1, B=2, … Z=26. ${word2}: ${word2.split('').map(c => c.charCodeAt(0) - 64).join(' + ')} = ${sum(word2)}.`)
  }
  const s = ri(rng, 1, 4)
  const enc = (w: string) => w.split('').map(c => L(c.charCodeAt(0) - 65 + s)).join('')
  const dec = (w: string) => w.split('').map(c => L(c.charCodeAt(0) - 65 - s)).join('')
  const coded = enc(word2)
  return mcq(rng, `In a code, ${word} → ${enc(word)}. Which word does "${coded}" represent?`,
    word2, [dec(coded), word, word2.split('').reverse().join('')],
    `Shift each letter back by ${s}: ${coded} → ${word2}.`)
}

// ---------- BLOOD RELATIONS ----------
const bloodRelations = (rng: RNG) => {
  const [A, B, C, D] = pickNames(rng, 4)
  const items: [string, string, string[], string][] = [
    [`${A} is the father of ${B}. ${B} is the sister of ${C}. How is ${A} related to ${C}?`, 'Father', ['Uncle', 'Brother', 'Grandfather'], `${B} and ${C} are siblings, so their father ${A} is also ${C}'s father.`],
    [`${A} is the brother of ${B}. ${B} is the mother of ${C}. How is ${A} related to ${C}?`, 'Maternal uncle', ['Paternal uncle', 'Father', 'Grandfather'], `Mother's brother = maternal uncle.`],
    [`${A} is the mother of ${B}. ${C} is the father of ${A}. How is ${C} related to ${B}?`, 'Maternal grandfather', ['Paternal grandfather', 'Father', 'Uncle'], `Mother's father = maternal grandfather.`],
    [`Pointing to a photo, ${A} said: "She is the daughter of my grandfather's only son." How is the girl related to ${A} (male)?`, 'Sister', ['Cousin', 'Daughter', 'Niece'], `Grandfather's only son = ${A}'s father; his daughter = ${A}'s sister.`],
    [`${A} is the son of ${B}. ${C} is the wife of ${A}. ${D} is the daughter of ${C}. How is ${B} related to ${D}?`, 'Grandparent', ['Parent', 'Uncle', 'Sibling'], `${D}'s father is ${A}, whose parent is ${B} → ${B} is ${D}'s grandparent.`],
    [`${A} (male) is the only child of his parents. ${B} is ${A}'s mother's only daughter-in-law. How is ${B} related to ${A}?`, 'Wife', ['Sister', 'Mother', 'Cousin'], `The only daughter-in-law of ${A}'s mother must be married to her only son, ${A}.`],
    [`${A} is the sister of ${B}. ${B} is the brother of ${C}. ${C} is the son of ${D}. How is ${D} related to ${A}?`, 'Parent', ['Uncle', 'Brother', 'Cousin'], `${A}, ${B}, ${C} are siblings; ${D} is their parent.`],
    [`Looking at a portrait, ${A} (male) said: "This person is the only child of my paternal grandmother's daughter." Whose portrait was ${A} looking at?`, 'His cousin', ['His brother', 'His uncle', 'Himself'], `Paternal grandmother's daughter = ${A}'s aunt; her only child = ${A}'s cousin. (NIMCET 2024)`],
    [`${A} is the brother of ${B}'s father. How is ${A} related to ${B}?`, 'Paternal uncle', ['Maternal uncle', 'Grandfather', 'Brother'], `Father's brother = paternal uncle.`],
    [`${A} and ${B} are a married couple. ${C} is ${A}'s brother. ${D} is ${B}'s sister. How is ${C} related to ${D}?`, 'Brother-in-law', ['Brother', 'Cousin', 'Father-in-law'], `${C} is the brother of ${D}'s sister's husband → brother-in-law.`]
  ]
  const [q, ans, wrongs, sol] = pick(rng, items)
  return mcq(rng, q, ans, wrongs, sol)
}

// ---------- DIRECTION SENSE ----------
const directionSense = (rng: RNG) => {
  const type = ri(rng, 1, 4)
  const name = pickNames(rng, 1)[0]
  const TRIP = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25]]
  if (type === 1) {
    const [a, b, h] = pick(rng, TRIP)
    const k = ri(rng, 1, 3)
    return mcq(rng, `${name} walks ${a * k} km north, then turns right and walks ${b * k} km. How far is ${name} from the starting point?`,
      `${h * k} km`, [`${(a + b) * k} km`, `${(b - a) * k} km`, `${h * k + 1} km`],
      `Right-angle path: distance = √(${a * k}² + ${b * k}²) = ${h * k} km.`)
  }
  if (type === 2) {
    const a = ri(rng, 8, 20), b = ri(rng, 2, a - 3)
    return mcq(rng, `${name} walks ${a} m north, then ${b} m south. How far and in which direction is ${name} from the start?`,
      `${a - b} m north`, [`${a - b} m south`, `${a + b} m north`, `${b} m north`],
      `Net displacement = ${a} − ${b} = ${a - b} m towards north.`)
  }
  if (type === 3) {
    const turns = ri(rng, 1, 3)
    const dirs = ['North', 'East', 'South', 'West']
    const final = dirs[(0 + turns) % 4]
    return mcq(rng, `${name} faces north and turns right ${turns} time${turns > 1 ? 's' : ''} (each turn 90°). Which direction is ${name} facing now?`,
      final, dirs.filter(d => d !== final),
      `Each right turn rotates 90° clockwise: North → East → South → West. ${turns} turn(s) → ${final}.`)
  }
  const a = ri(rng, 3, 9), b = ri(rng, 3, 9)
  return mcq(rng, `${name} walks ${a} km east, then turns left and walks ${b} km, then turns left again. In which direction is ${name} walking now?`,
    'West', ['East', 'North', 'South'],
    `East → left → North → left → West. (Distances are irrelevant to the final direction.)`)
}

// ---------- DICTIONARY ORDER & RANKING ----------
const dictionaryOrder = (rng: RNG) => {
  if (chance(rng, 0.6)) {
    const groupStart = pick(rng, [0, 6, 12, 18, 24, 30, 36])
    const words = shuffle(rng, DICT_WORDS.slice(groupStart, groupStart + 6)).slice(0, 4)
    const sorted = [...words].sort()
    const pos = ri(rng, 1, 3)
    const labels = ['first', 'second', 'third', 'last']
    return mcq(rng, `Arrange in dictionary order: ${words.join(', ')}. Which word comes ${labels[pos]}?`,
      sorted[pos], sorted.filter(w => w !== sorted[pos]),
      `Dictionary order: ${sorted.join(' < ')}.`)
  }
  const n = ri(rng, 25, 60), fromTop = ri(rng, 5, n - 10)
  const fromBottom = n - fromTop + 1
  return mcq(rng, `In a class of ${n} students, a student ranks ${fromTop}th from the top. What is the rank from the bottom?`,
    fromBottom, [n - fromTop, fromBottom + 1, fromBottom - 2],
    `Rank from bottom = total − rank from top + 1 = ${n} − ${fromTop} + 1 = ${fromBottom}.`)
}

// ---------- SEATING ARRANGEMENT ----------
const seatingArrangement = (rng: RNG) => {
  const names = pickNames(rng, 6)
  const arr = shuffle(rng, names)
  if (chance(rng, 0.5)) {
    const clues = [
      `${arr[0]} sits at the left end`,
      `${arr[1]} sits immediately to the right of ${arr[0]}`,
      `${arr[2]} sits third from the left`,
      `${arr[3]} sits immediately to the right of ${arr[2]}`,
      `${arr[4]} sits second from the right`,
      `${arr[5]} sits at the right end`
    ]
    const askPos = ri(rng, 1, 4)
    const labels = ['second from the left', 'third from the left', 'fourth from the left', 'second from the right']
    const posIdx = [1, 2, 3, 4][askPos - 1]
    return mcq(rng, `Six friends sit in a row facing north. ${clues.join('; ')}. Who sits ${labels[askPos - 1]}?`,
      arr[posIdx], names.filter(n => n !== arr[posIdx]).slice(0, 3),
      `Left → right order: ${arr.join(', ')}. ${labels[askPos - 1]} is ${arr[posIdx]}.`, 'Hard')
  }
  // circular, facing centre: left = clockwise
  const clues = [
    `${arr[1]} sits immediately to the left of ${arr[0]}`,
    `${arr[2]} sits second to the left of ${arr[0]}`,
    `${arr[3]} sits opposite ${arr[0]}`,
    `${arr[5]} sits immediately to the right of ${arr[0]}`,
    `${arr[4]} sits between ${arr[3]} and ${arr[5]}`
  ]
  const target = ri(rng, 0, 5)
  const opp = arr[(target + 3) % 6]
  return mcq(rng, `Six friends sit around a circular table facing the centre. ${clues.join('; ')}. Who sits opposite ${arr[target]}?`,
    opp, names.filter(n => n !== opp && n !== arr[target]).slice(0, 3),
    `Clockwise (= leftward, facing centre) from ${arr[0]}: ${[...arr].join(', ')}. Opposite ${arr[target]} is ${opp}.`, 'Hard')
}

// ---------- SYLLOGISM ----------
const syllogism = (rng: RNG) => {
  const [A, B, C] = shuffle(rng, NOUNS).slice(0, 3)
  const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
  const items: [string, string, string[], string][] = [
    [`All ${A} are ${B}. All ${B} are ${C}.`, `All ${A} are ${C}`, [`All ${C} are ${A}`, `No ${A} are ${C}`, `Some ${C} are not ${B}`], 'Chain of universal affirmatives: A ⊆ B ⊆ C → A ⊆ C.'],
    [`All ${A} are ${B}. Some ${B} are ${C}.`, `Some ${B} are ${A}`, [`Some ${A} are ${C}`, `All ${C} are ${B}`, `No ${A} are ${C}`], 'All A are B converts to "Some B are A". The some-B-are-C group need not overlap A.'],
    [`No ${A} is ${B}. All ${C} are ${A}.`, `No ${C} is ${B}`, [`Some ${C} are ${B}`, `All ${B} are ${C}`, `Some ${A} are not ${C}`], 'C ⊆ A and A ∩ B = ∅ → C ∩ B = ∅.'],
    [`Some ${A} are ${B}. All ${B} are ${C}.`, `Some ${A} are ${C}`, [`All ${A} are ${C}`, `No ${C} is ${A}`, `All ${C} are ${B}`], 'The A that are B must also be C → some A are C.'],
    [`All ${A} are ${B}. No ${B} is ${C}.`, `No ${A} is ${C}`, [`Some ${A} are ${C}`, `All ${C} are ${A}`, `Some ${B} are not ${A}`], 'A ⊆ B, B ∩ C = ∅ → A ∩ C = ∅.'],
    [`Some ${A} are not ${B}. All ${A} are ${C}.`, `Some ${C} are not ${B}`, [`All ${C} are ${B}`, `No ${C} is ${B}`, `Some ${B} are ${C}`], 'The A outside B are also C → some C are not B.'],
    [`No ${A} is ${B}. Some ${C} are ${B}.`, `Some ${C} are not ${A}`, [`No ${C} is ${A}`, `All ${C} are ${A}`, `Some ${A} are ${C}`], 'The C inside B cannot be A → some C are not A.'],
    [`All ${A} are ${B}. All ${A} are ${C}.`, `Some ${B} are ${C}`, [`All ${B} are ${C}`, `No ${B} is ${C}`, `All ${C} are ${B}`], 'A (non-empty) lies in both B and C → some B are C.']
  ]
  const [prem, ans, wrongs, sol] = pick(rng, items)
  return mcq(rng, `Statements: ${prem} Which conclusion definitely follows?`,
    ans, wrongs, sol, 'Hard')
}

// ---------- STATEMENT & ASSUMPTION ----------
const SA_BANK = [
  ['"Buy our laptops — now with 2-year warranty." — an advertisement.', 'I. Buyers value warranty protection.|II. The company sells the cheapest laptops.', 'Only I', 'Warranty is highlighted because buyers care about it; nothing is claimed about price.'],
  ['"Please switch off your mobile phones inside the examination hall." — a notice.', 'I. Phones can disturb the examination.|II. All students cheat using phones.', 'Only I', 'The notice assumes disruption is possible, not universal cheating.'],
  ['"Join our coaching to crack NIMCET in your first attempt."', 'I. Coaching can improve exam performance.|II. Everyone who joins will get a top-10 rank.', 'Only I', 'The claim assumes coaching helps; a guaranteed top rank is not implied.'],
  ['The government announced a subsidy for electric vehicles.', 'I. EV adoption is desirable for policy goals.|II. Petrol vehicles will be banned next year.', 'Only I', 'Subsidies encourage adoption; no ban is implied.'],
  ['"Use helmet while riding." — traffic police advisory.', 'I. Helmets reduce injury risk.|II. Only careless riders meet accidents.', 'Only I', 'The advisory assumes protective value of helmets.'],
  ['The college made 75% attendance mandatory for exam eligibility.', 'I. Regular attendance aids learning.|II. Students never attend without rules.', 'Only I', 'The rule assumes attendance matters; the extreme II is not implied.'],
  ['A shopkeeper offers "Buy 2 Get 1 Free".', 'I. Offers attract more customers.|II. The shop is running at a loss.', 'Only I', 'Promotions aim to boost sales; losses are not implied.'],
  ['"Book tickets early to avoid surge pricing." — travel app tip.', 'I. Prices rise closer to the travel date.|II. Trains will stop running next month.', 'Only I', 'Surge pricing implies demand-based price rise.'],
  ['The city started rainwater harvesting in all new buildings.', 'I. Water scarcity is a concern.|II. The city receives no rainfall.', 'Only I', 'Harvesting assumes scarcity; it actually needs rainfall to work.'],
  ['"Warning: smoking causes cancer." — cigarette pack.', 'I. Some buyers will be deterred by health warnings.|II. Smokers cannot read.', 'Only I', 'Warnings assume readers may change behaviour.'],
  ['The bank lowered interest rates on home loans.', 'I. Lower rates can increase loan demand.|II. The bank wants fewer customers.', 'Only I', 'Rate cuts aim to stimulate borrowing.'],
  ['"Attend the free webinar to learn stock investing."', 'I. People are interested in learning investing.|II. All attendees will become millionaires.', 'Only I', 'Free offering assumes interest exists; extreme outcomes are not assumed.'],
  ['The school introduced coding classes from grade 6.', 'I. Early coding skills are considered valuable.|II. All students will become software engineers.', 'Only I', 'Curriculum change assumes value of the skill.'],
  ['"Carry an umbrella; the forecast says heavy rain."', 'I. Forecasts are reasonably reliable.|II. Umbrellas stop rain from falling.', 'Only I', 'Advice based on forecast assumes its reliability.'],
  ['A company asks employees to work from home during a transport strike.', 'I. Work can continue remotely.|II. The company will shut down permanently.', 'Only I', 'WFH assumes remote work is feasible.']
]
const SA_STORES = ['ShopKart', 'MegaMart', 'CityStore', 'ValueBazaar', 'TrendHub', 'NextRetail', 'UrbanCart', 'DailyNeeds', 'PrimeBazaar', 'SmartShop']
const SA_PRODUCTS = ['smartphones', 'blenders', 'headphones', 'office chairs', 'water purifiers', 'school bags', 'LED TVs', 'air conditioners', 'washing machines', 'laptops', 'bicycles', 'microwave ovens', 'desk lamps', 'pressure cookers', 'sneakers', 'table fans']
const SA_SINGLE = ['phone', 'refrigerator', 'scooter', 'laptop', 'television', 'washing machine', 'air conditioner', 'water purifier']
const SA_CITIES = ['Pune', 'Indore', 'Surat', 'Bhopal', 'Nagpur', 'Mysuru', 'Ranchi', 'Raipur', 'Kochi', 'Dehradun', 'Vijayawada', 'Guwahati', 'Jodhpur', 'Madurai']
const SA_COLLEGES = ['Sunrise College', 'Orion Institute', 'Valley College', 'Heritage Institute', 'Crescent College', 'Summit Institute', 'Lakeside College', 'Pinnacle Institute', 'Riverdale College', 'Sterling Institute']
const SA_COMPANIES = ['TechNova', 'BlueOrbit', 'Kiran Motors', 'Aster Labs', 'GreenField Foods', 'Zenith Software', 'Orbit Telecom', 'SilverLine Logistics', 'Nimbus Analytics', 'Coral Systems']
const SA_TRAINS = ['Rajdhani Express', 'Shatabdi Express', 'Duronto Express', 'Intercity Express', 'Garib Rath Express', 'Jan Shatabdi Express']
const SA_FESTIVALS = ['Diwali', 'Durga Puja', 'Onam', 'Pongal', 'Christmas', 'Eid']
const SA_SUBJECTS = ['Mathematics', 'Physics', 'English', 'Chemistry', 'Computer Science', 'Economics']
const SA_SCHEMES = ['solar rooftop subsidy', 'free bus pass', 'midday meal', 'skill voucher', 'crop insurance', 'housing grant']
const SA_MONTHS = ['March', 'June', 'July', 'September', 'October', 'December']

// Each schema returns [statement, assumption I, assumption II, answer, solution].
// Logical structure is fixed within a schema; only surface nouns vary.
const SA_SCHEMAS = [
  (rng: RNG) => {
    const s = pick(rng, SA_STORES), p = pick(rng, SA_PRODUCTS)
    return [`${s} announces a buy-one-get-one-free offer on ${p}.`,
      `I. The store aims to boost sales of ${p}.`,
      `II. Customers buy ${p} only when they are free.`,
      'Only I', 'A promotional offer assumes it will stimulate sales; the extreme claim that buyers purchase only free goods is not implied.']
  },
  (rng: RNG) => {
    const c = pick(rng, SA_CITIES)
    return [`The traffic police of ${c} have made helmets mandatory for all two-wheeler riders.`,
      'I. Helmets reduce the risk of head injuries.',
      'II. All road accidents in the city involve two-wheelers.',
      'Only I', 'The rule assumes helmets protect riders; it says nothing about every accident involving two-wheelers.']
  },
  (rng: RNG) => {
    const c = pick(rng, SA_COLLEGES)
    return [`${c} will admit students strictly according to entrance-test rank.`,
      'I. An entrance test will be conducted.',
      'II. Ranks are based on performance in the test.',
      'Both I and II', 'Admission by test rank presupposes both that the test happens and that ranks reflect performance.']
  },
  (rng: RNG) => {
    const t = pick(rng, SA_TRAINS), h = ri(rng, 2, 5)
    return [`The ${t} arrived ${h} hours late today.`,
      'I. The train is always late.',
      'II. All passengers received a full refund.',
      'Neither I nor II', 'A single late arrival implies neither a daily pattern nor any refund; both go beyond the statement.']
  },
  (rng: RNG) => {
    const s = pick(rng, SA_STORES), p = pick(rng, SA_PRODUCTS)
    return [`${s} has stopped stocking ${p} because of poor demand.`,
      `I. The store made a loss on every unit of ${p} it sold.`,
      `II. Some customers used to buy ${p} from the store.`,
      'Only II', 'Poor demand presupposes that some sales existed; a per-unit loss on every sale is not implied.']
  },
  (rng: RNG) => {
    const c = pick(rng, SA_CITIES)
    return [`The ${c} municipal corporation advises residents to boil drinking water during the monsoon.`,
      'I. All residents of the city fall ill during the monsoon.',
      'II. Boiling can make drinking water safer.',
      'Only II', 'The advice assumes boiling purifies water; universal illness is an extreme, unsupported claim.']
  },
  (rng: RNG) => {
    const c = pick(rng, SA_COMPANIES)
    return [`${c} will pay a bonus to every employee who meets the annual sales target.`,
      'I. The company has set an annual sales target for its employees.',
      'II. It is possible for employees to meet the sales target.',
      'Both I and II', 'The announcement presupposes an existing target and assumes it is achievable.']
  },
  (rng: RNG) => {
    const nm = pickNames(rng, 1)[0], sub = pick(rng, SA_SUBJECTS)
    return [`${nm} scored the highest marks in the ${sub} class test.`,
      `I. ${nm} will top the board examination.`,
      `II. The teacher helped ${nm} during the test.`,
      'Neither I nor II', 'One class-test result implies neither future board performance nor any help during the test.']
  },
  (rng: RNG) => {
    const f = pick(rng, SA_FESTIVALS)
    return [`The railways advise passengers to book tickets well in advance for the ${f} season.`,
      'I. Demand for tickets rises during the festival season.',
      'II. Trains do not run during the festival season.',
      'Only I', 'Early-booking advice assumes heavy demand; it actually presupposes trains do run.']
  },
  (rng: RNG) => {
    const c = pick(rng, SA_COLLEGES)
    return [`${c} will keep its library open till midnight during examination weeks.`,
      'I. Students never study at home.',
      'II. Some students may use the library late at night.',
      'Only II', 'Extended hours assume late-night use by some students; the universal claim about home study is not implied.']
  },
  (rng: RNG) => {
    const sc = pick(rng, SA_SCHEMES), mo = pick(rng, SA_MONTHS)
    return [`Under the ${sc} scheme, benefits will be given only to applicants who register on the portal before ${mo}.`,
      `I. Applicants can register on the portal before ${mo}.`,
      'II. Registration records will be used to decide eligibility.',
      'Both I and II', 'The deadline assumes registration is possible in time, and eligibility is clearly tied to the registration record.']
  },
  (rng: RNG) => {
    const c = pick(rng, SA_CITIES)
    return [`It rained heavily in ${c} yesterday evening.`,
      `I. ${c} receives heavy rain every day.`,
      'II. All flights to the city were cancelled yesterday.',
      'Neither I nor II', 'One rainy evening implies neither a daily pattern nor flight cancellations.']
  },
  (rng: RNG) => {
    const s = pick(rng, SA_STORES), p = pick(rng, SA_SINGLE)
    return [`${s} advertises: Exchange your old ${p} and get a discount on a new one.`,
      `I. Some customers own an old ${p}.`,
      `II. Every customer will exchange their old ${p}.`,
      'Only I', 'The exchange offer assumes some customers own the old product; universal participation is not implied.']
  },
  (rng: RNG) => {
    const c = pick(rng, SA_COLLEGES)
    return [`A notice at ${c}: Candidates must carry an admit card to the examination hall.`,
      'I. Candidates without admit cards will be arrested.',
      'II. Admit cards will be issued to candidates before the examination.',
      'Only II', 'Requiring a card presupposes it will be issued; arrest is an extreme, unsupported consequence.']
  }
]
const statementAssumption = (rng: RNG) => {
  const opts = ['Only I', 'Only II', 'Both I and II', 'Neither I nor II']
  let st, i, ii, ans, sol
  if (chance(rng, 1 / 15)) {
    const row = pick(rng, SA_BANK)
    st = row[0]
    ;[i, ii] = row[1].split('|')
    ans = row[2]; sol = row[3]
  } else {
    ;[st, i, ii, ans, sol] = pick(rng, SA_SCHEMAS)(rng)
  }
  return mcq(rng, `Statement: ${st}\nAssumptions:\n${i}\n${ii}\nWhich assumption is implicit?`,
    ans, opts.filter(o => o !== ans), sol, 'Hard')
}

// ---------- AGE & ARITHMETIC PUZZLES ----------
const agePuzzles = (rng: RNG) => {
  const type = ri(rng, 1, 5)
  const [A, B] = pickNames(rng, 2)
  if (type === 1) {
    const b = ri(rng, 8, 25), d = ri(rng, 20, 35)
    const s = 2 * b + d
    return mcq(rng, `${A} is ${d} years older than ${B}. The sum of their ages is ${s}. How old is ${A}?`,
      b + d, [b, s - b + d, b + d + 2],
      `B = (${s} − ${d})/2 = ${b}; A = ${b} + ${d} = ${b + d}.`)
  }
  if (type === 2) {
    const k = ri(rng, 2, 4), b = ri(rng, 8, 15)
    const s = (k + 1) * b
    return mcq(rng, `${A} is ${k} times as old as ${B}. Together their ages total ${s} years. ${B}'s age is:`,
      b, [k * b, s / 2, b + k],
      `B + ${k}B = ${s} → B = ${s}/${k + 1} = ${b}.`)
  }
  if (type === 3) {
    const b = ri(rng, 10, 20), t = ri(rng, 4, 10)
    const a = 3 * b
    return mcq(rng, `${A} is currently 3 times as old as ${B}. ${t} years ago, ${A} was ${a - t} years old. How old is ${B} now?`,
      b, [a, b + t, a - t],
      `A now = (${a - t}) + ${t} = ${a}; B = ${a}/3 = ${b}.`)
  }
  if (type === 4) {
    const h = ri(rng, 15, 30), c = 3, s = 1
    const cycles = Math.ceil((h - c) / (c - s))
    const mins = 2 * cycles + 1
    return mcq(rng, `A monkey climbs a ${h} m pole. In the first minute it climbs ${c} m; in the next minute it slips ${s} m. In how many minutes does it reach the top?`,
      mins, [mins + 2, mins - 2, h],
      `Net ${c - s} m per 2 min. After ${2 * cycles} min it is at ${cycles * (c - s)} m; the next climb of ${c} m reaches ${cycles * (c - s) + c} ≥ ${h} m → ${mins} minutes.`)
  }
  const n = ri(rng, 6, 12)
  const total = n * (n + 1) / 2
  return mcq(rng, `In a meeting, every person shakes hands with every other person exactly once. There were ${total} handshakes. How many people attended?`,
    n, [n + 1, n - 1, total / 2],
    `Handshakes = n(n − 1)/2 = ${total} → n(n − 1) = ${n * (n - 1)} → n = ${n}.`)
}

// ---------- CLOCKS ----------
const clocks = (rng: RNG) => {
  const type = ri(rng, 1, 3)
  if (type === 1) {
    const h = ri(rng, 1, 12), m = ri(rng, 0, 59)
    let angle = Math.abs(30 * h - 5.5 * m)
    if (angle > 180) angle = 360 - angle
    return mcq(rng, `What is the angle between the hour and minute hands at ${h}:${String(m).padStart(2, '0')}?`,
      `${fmt(angle)}°`, [`${fmt(angle + 15)}°`, `${fmt(Math.abs(angle - 30))}°`, `${fmt(angle + 5)}°`].filter(x => x !== `${fmt(angle)}°`),
      `Angle = |30H − 5.5M| = |${30 * h} − ${5.5 * m}| = ${fmt(Math.abs(30 * h - 5.5 * m))}°${Math.abs(30 * h - 5.5 * m) > 180 ? '; take 360 − x → ' + fmt(angle) + '°' : ''}.`)
  }
  if (type === 2) {
    const items: [string, string, string[], string][] = [
      ['How many times do the hands of a clock coincide in 12 hours?', '11', ['12', '10', '24'], 'They coincide every 65 5/11 min → 11 times in 12 hours (not between 11 and 1 separately).'],
      ['How many times are the hands at right angles in 24 hours?', '44', ['24', '48', '22'], '22 times in 12 hours → 44 in 24 hours.'],
      ['How many times do the hands point in opposite directions in 12 hours?', '11', ['12', '10', '6'], 'Opposite (180°) occurs 11 times in 12 hours.'],
      ['At what time between 3 and 4 o\'clock do the hands coincide?', '3:16 4/11', ['3:15', '3:16', '3:18 2/11'], 'Minute hand gains 5.5°/min; at 3:00 gap is 90° → 90/5.5 = 16 4/11 min past 3.'],
      ['A clock gains 5 minutes every hour. If set right at 8 am, what does it show at 2 pm the same day?', '2:30 pm', ['2:00 pm', '2:25 pm', '2:35 pm'], '6 hours × 5 min = 30 min gained → 2:30 pm.']
    ]
    const [q, ans, wrongs, sol] = pick(rng, items)
    return mcq(rng, q, ans, wrongs, sol, 'Hard')
  }
  const h = ri(rng, 1, 10), m = ri(rng, 1, 59)
  const totalMin = h * 60 + m
  const mirrorMin = (11 * 60 + 60 - totalMin) % (12 * 60)
  const mh = Math.floor(mirrorMin / 60) || 12, mm = mirrorMin % 60
  return mcq(rng, `A clock shows ${h}:${String(m).padStart(2, '0')}. What time does its mirror image (vertical mirror) appear to show?`,
    `${mh}:${String(mm).padStart(2, '0')}`, [`${h}:${String(60 - m).padStart(2, '0')}`, `${12 - h}:${String(m).padStart(2, '0')}`, `${mh}:${String((mm + 5) % 60).padStart(2, '0')}`],
    `Mirror time = 11:60 − actual time = 11:60 − ${h}:${String(m).padStart(2, '0')} = ${mh}:${String(mm).padStart(2, '0')}.`, 'Hard')
}

// ---------- CALENDARS ----------
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const calendars = (rng: RNG) => {
  const type = ri(rng, 1, 4)
  if (type === 1) {
    const y = ri(rng, 2020, 2030), mo = ri(rng, 0, 11), d = ri(rng, 1, 28)
    const day = DAYS[new Date(y, mo, d, 12).getDay()]
    const dateStr = new Date(y, mo, d, 12).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    return mcq(rng, `What day of the week was ${dateStr}?`,
      day, shuffle(rng, DAYS.filter(x => x !== day)).slice(0, 3),
      `Counting odd days from a known anchor gives ${day}.`, 'Hard')
  }
  if (type === 2) {
    const start = ri(rng, 0, 6), n = ri(rng, 20, 300)
    const day = DAYS[(start + n) % 7]
    return mcq(rng, `If today is ${DAYS[start]}, what day will it be after ${n} days?`,
      day, shuffle(rng, DAYS.filter(x => x !== day)).slice(0, 3),
      `${n} mod 7 = ${n % 7} odd days → ${DAYS[start]} + ${n % 7} = ${day}.`)
  }
  if (type === 3) {
    const y = pick(rng, [1900, 2000, 2024, 2100, 2028, 1996, 2023, 2400, 2026, 1800])
    const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0
    return mcq(rng, `Which statement about the year ${y} is correct?`,
      `${y} is ${leap ? '' : 'not '}a leap year`,
      [`${y} is ${leap ? 'not ' : ''}a leap year`,
       `${y} has ${leap ? 365 : 366} days`,
       `${y} has ${leap ? 1 : 2} odd day${leap ? '' : 's'}`],
      leap ? `${y} satisfies the leap rule (divisible by 4, and centuries must be divisible by 400) → 366 days, 2 odd days.` : `${y} fails the leap rule (century years must be divisible by 400) → 365 days, 1 odd day.`)
  }
  const items: [string, string, string[], string][] = [
    ['How many odd days are there in an ordinary (non-leap) year?', '1', ['0', '2', '3'], '365 = 52 weeks + 1 day → 1 odd day.'],
    ['How many odd days are there in a leap year?', '2', ['1', '0', '3'], '366 = 52 weeks + 2 days → 2 odd days.'],
    ['How many odd days are there in 100 years?', '5', ['0', '1', '2'], '100 years = 76 ordinary + 24 leap → 76 + 48 = 124 ≡ 5 (mod 7).'],
    ['Which year has the same calendar as 2023?', '2034', ['2029', '2028', '2030'], 'Odd days from 2023 must total a multiple of 7 and both must be ordinary years; 2034 fits.'],
    ['The last day of a century (like 31 Dec 2100) cannot be:', 'Tuesday', ['Monday', 'Wednesday', 'Friday'], 'Century last days cycle through Friday, Wednesday, Monday, Sunday only.']
  ]
  const [q, ans, wrongs, sol] = pick(rng, items)
  return mcq(rng, q, ans, wrongs, sol, 'Hard')
}

// ---------- PERCENTAGES ----------
const percentages = (rng: RNG) => {
  const type = ri(rng, 1, 6)
  if (type === 1) {
    const p = pick(rng, [12, 15, 20, 25, 35, 40, 60, 75]), n = ri(rng, 4, 40) * 20
    return mcq(rng, `What is ${p}% of ${n}?`,
      fmt(p * n / 100), [fmt(p * n / 10), fmt(p * n / 100 + p), fmt(n / p)],
      `${p}% × ${n} = ${p * n / 100}.`)
  }
  if (type === 2) {
    const orig = ri(rng, 4, 30) * 10, p = pick(rng, [10, 15, 20, 25, 50])
    const nv = orig * (1 + p / 100)
    return mcq(rng, `A number increased by ${p}% becomes ${fmt(nv)}. The original number is:`,
      orig, [fmt(nv - p), fmt(nv * (1 - p / 100)), orig + 10],
      `x(1 + ${p}/100) = ${fmt(nv)} → x = ${fmt(nv)}/${fmt(1 + p / 100)} = ${orig}.`)
  }
  if (type === 3) {
    const p = pick(rng, [10, 20]), q = pick(rng, [10, 20, 25])
    const net = p + q + p * q / 100
    return mcq(rng, `A price is increased by ${p}% and then by ${q}%. The overall increase is:`,
      `${fmt(net)}%`, [`${p + q}%`, `${fmt(net - 5)}%`, `${p * q}%`],
      `Successive: ${p} + ${q} + ${p}·${q}/100 = ${fmt(net)}%.`)
  }
  if (type === 4) {
    const p = pick(rng, [10, 20, 25]), q = pick(rng, [10, 20])
    const net = 100 * (1 - p / 100) * (1 - q / 100)
    return mcq(rng, `Two successive discounts of ${p}% and ${q}% are equivalent to a single discount of:`,
      `${fmt(100 - net)}%`, [`${p + q}%`, `${fmt(100 - net + 2)}%`, `${fmt(p * q / 10)}%`],
      `Final price factor = ${fmt((1 - p / 100))}×${fmt((1 - q / 100))} = ${fmt(net / 100)} → discount ${fmt(100 - net)}%.`)
  }
  if (type === 5) {
    const a = ri(rng, 2, 20) * 5, b = a * pick(rng, [2, 4, 5])
    return mcq(rng, `${a} is what percent of ${b}?`,
      `${fmt(100 * a / b)}%`, [`${fmt(100 * b / a)}%`, `${fmt(a / b)}%`, `${fmt(100 * a / b + 10)}%`],
      `(${a}/${b}) × 100 = ${fmt(100 * a / b)}%.`)
  }
  const p = pick(rng, [20, 25, 40, 50])
  return mcq(rng, `If the price of sugar rises by ${p}%, by what percent must consumption fall to keep expenditure unchanged?`,
    `${fmt(100 * p / (100 + p))}%`, [`${p}%`, `${fmt(p / 2)}%`, `${fmt(100 * p / (100 - p))}%`],
    `Required reduction = p/(100 + p) × 100 = ${fmt(100 * p / (100 + p))}%.`)
}

// ---------- PROFIT & LOSS ----------
const profitLoss = (rng: RNG) => {
  const type = ri(rng, 1, 10)
  const cp = ri(rng, 5, 40) * 25
  if (type === 1) {
    const p = pick(rng, [10, 20, 25, 40])
    return mcq(rng, `An article bought for ₹${cp} is sold at a profit of ${p}%. The selling price is:`,
      `₹${fmt(cp * (1 + p / 100))}`, [`₹${fmt(cp + p)}`, `₹${fmt(cp * (1 - p / 100))}`, `₹${fmt(cp * (1 + p / 100) + 25)}`],
      `SP = CP × (1 + ${p}/100) = ${cp} × ${fmt(1 + p / 100)} = ₹${fmt(cp * (1 + p / 100))}.`)
  }
  if (type === 2) {
    const l = pick(rng, [10, 20, 25])
    const sp = cp * (1 - l / 100)
    return mcq(rng, `An article sold for ₹${fmt(sp)} incurred a loss of ${l}%. Its cost price was:`,
      `₹${cp}`, [`₹${fmt(sp * (1 + l / 100))}`, `₹${fmt(sp)}`, `₹${cp + 25}`],
      `CP = SP/(1 − ${l}/100) = ${fmt(sp)}/${fmt(1 - l / 100)} = ₹${cp}.`)
  }
  if (type === 3) {
    const [markup, disc] = pick(rng, [[20, 10], [40, 10], [40, 20], [50, 10], [50, 20]])
    const mp = cp * (1 + markup / 100), sp = mp * (1 - disc / 100)
    const profit = 100 * (sp - cp) / cp
    return mcq(rng, `A shopkeeper marks goods ${markup}% above cost and gives a ${disc}% discount. The profit percent is:`,
      `${fmt(profit)}%`, [`${markup - disc}%`, `${fmt(profit + 3)}%`, `${fmt(profit - 2)}%`],
      `MP = ${fmt(mp)}, SP = ${fmt(mp)}×${fmt(1 - disc / 100)} = ${fmt(sp)} → profit = ${fmt(profit)}%.`)
  }
  if (type === 4) {
    const n = ri(rng, 8, 20), k = Math.round(n / 4)
    const g = 100 * k / n
    const gain = fmt(g)
    return mcq(rng, `By selling ${n} pens a seller gains an amount equal to the cost price of ${k} pens. The gain percent is:`,
      `${gain}%`, [`${fmt(100 * k / (n - k))}%`, `${fmt(g + 5)}%`, `${fmt(g * 2)}%`],
      `Let CP per pen = 1. SP of ${n} pens = ${n} + ${k}; gain = ${k} over cost ${n} → gain% = ${k}/${n} × 100 = ${gain}%.`,
      'Hard')
  }
  if (type === 5) {
    const [a, b] = pick(rng, [[20, 16], [25, 20], [12, 10], [15, 12], [20, 10], [10, 8]])
    const p = fmt(100 * (a / b - 1))
    return mcq(rng, `If the cost price of ${a} articles equals the selling price of ${b} articles, the profit percent is:`,
      `${p}%`, [`${fmt(100 * (a - b) / a)}%`, `${fmt(parseFloat(p) + 5)}%`, `${fmt(parseFloat(p) + 10)}%`],
      `SP/CP = ${a}/${b} = ${fmt(a / b)} → profit = ${p}%.`, 'Hard')
  }
  if (type === 6) {
    // two successive discounts on a marked price
    const mp = ri(rng, 2, 12) * 400
    const p = pick(rng, [10, 20, 25, 50]), q = pick(rng, [10, 20, 25, 50])
    const sp = mp * (1 - p / 100) * (1 - q / 100)
    return mcq(rng, `An article marked at ₹${mp} is sold after two successive discounts of ${p}% and ${q}%. The selling price is:`,
      `₹${fmt(sp)}`, [`₹${fmt(mp * (1 - (p + q) / 100))}`, `₹${fmt(mp * (1 - p / 100))}`, `₹${fmt(sp + 25)}`],
      `SP = ${mp} × ${fmt(1 - p / 100)} × ${fmt(1 - q / 100)} = ₹${fmt(sp)} (discounts apply one after the other, not added).`)
  }
  if (type === 7) {
    // marked price → discount → profit chain, find CP
    const mp = ri(rng, 2, 25) * 400
    const d = pick(rng, [10, 25]), p = pick(rng, [20, 25])
    const sp = mp * (1 - d / 100)
    const cp0 = sp / (1 + p / 100)
    return mcq(rng, `An article marked at ₹${mp} is sold at a discount of ${d}%, yet the seller still earns a profit of ${p}%. The cost price is:`,
      `₹${fmt(cp0)}`, [`₹${fmt(sp)}`, `₹${fmt(sp * (1 - p / 100))}`, `₹${fmt(mp - sp + cp0)}`],
      `SP = ${mp} × ${fmt(1 - d / 100)} = ₹${fmt(sp)}; CP = SP/(1 + ${p}/100) = ${fmt(sp)}/${fmt(1 + p / 100)} = ₹${fmt(cp0)}.`, 'Hard')
  }
  if (type === 8) {
    // dishonest shopkeeper using false weight
    const [T, w] = pick(rng, [[1000, 800], [2000, 1600], [500, 400], [1000, 625], [2000, 1250], [1000, 500], [2000, 1000], [500, 250], [1000, 400], [2000, 800], [1000, 250], [2000, 500], [500, 200], [500, 125]])
    const gain = 100 * (T - w) / w
    const phrase = chance(rng, 0.5)
      ? `A dishonest shopkeeper sells goods at cost price but uses ${w === 800 ? 'an' : 'a'} ${w} g weight instead of ${T} g.`
      : `A grocer claims to sell ${T} g of rice but actually weighs out only ${w} g, charging the price of ${T} g.`
    return mcq(rng, `${phrase} His gain percent is:`,
      `${fmt(gain)}%`, [`${fmt(100 * (T - w) / T)}%`, `${fmt(gain + 10)}%`, `${fmt(gain * 2)}%`],
      `Gain% = error/(true weight − error) × 100 = ${T - w}/${w} × 100 = ${fmt(gain)}%.`, 'Hard')
  }
  if (type === 9) {
    // CP from SP and profit%
    const cp0 = ri(rng, 2, 20) * 100, p = pick(rng, [10, 20, 25])
    const sp = cp0 * (1 + p / 100)
    return mcq(rng, `An article sold for ₹${fmt(sp)} yielded a profit of ${p}%. Its cost price was:`,
      `₹${cp0}`, [`₹${fmt(sp * (1 + p / 100))}`, `₹${fmt(sp * (1 - p / 100))}`, `₹${fmt(sp + 25)}`],
      `CP = SP/(1 + ${p}/100) = ${fmt(sp)}/${fmt(1 + p / 100)} = ₹${cp0}.`)
  }
  // type 10: break-even quantity
  const v = ri(rng, 2, 15) * 5, m = pick(rng, [5, 10, 15, 20, 25]), n = ri(rng, 10, 60)
  const F = m * n, s = v + m
  return mcq(rng, `A stall pays ₹${F} fixed rent per day. Each unit costs ₹${v} to make and sells for ₹${s}. How many units must be sold per day to break even?`,
    n, [n + 5, n - 5, 2 * n],
    `Contribution per unit = ${s} − ${v} = ₹${m}. Break-even = fixed cost/contribution = ${F}/${m} = ${n} units.`)
}

// ---------- RATIO / AVERAGES ----------
const ratioProportion = (rng: RNG) => {
  const type = ri(rng, 1, 5)
  if (type === 1) {
    const a = ri(rng, 1, 5), b = ri(rng, 2, 6), c = ri(rng, 2, 7)
    const k = ri(rng, 20, 60)
    const total = (a + b + c) * k
    return mcq(rng, `₹${total} is divided among A, B and C in the ratio ${a} : ${b} : ${c}. B's share is:`,
      `₹${b * k}`, [`₹${a * k}`, `₹${c * k}`, `₹${fmt(total / 3)}`],
      `Each part = ${total}/${a + b + c} = ${k}; B gets ${b} × ${k} = ₹${b * k}.`)
  }
  if (type === 2) {
    const n = ri(rng, 4, 9), avg = ri(rng, 20, 50)
    const newAvg = avg + ri(rng, 2, 6)
    const added = newAvg * (n + 1) - avg * n
    return mcq(rng, `The average of ${n} numbers is ${avg}. When one more number is added, the average becomes ${newAvg}. The added number is:`,
      added, [newAvg, avg + newAvg, added - n],
      `New sum − old sum = ${newAvg}×${n + 1} − ${avg}×${n} = ${added}.`)
  }
  if (type === 3) {
    const a = ri(rng, 2, 6), b = ri(rng, 2, 6), k = ri(rng, 3, 9)
    return mcq(rng, `If A : B = ${a} : ${b} and B : C = ${b} : ${a + b}, then A : C is:`,
      `${a} : ${a + b}`, [`${a} : ${b}`, `${b} : ${a + b}`, `${a + b} : ${a}`],
      `B matches in both ratios → A : B : C = ${a} : ${b} : ${a + b} → A : C = ${a} : ${a + b}.`)
  }
  if (type === 4) {
    const x = ri(rng, 2, 9), k = ri(rng, 2, 8)
    return mcq(rng, `If ${x} : ${x + 2} = ${x * k} : y, then y equals:`,
      (x + 2) * k, [x * k + 2, (x + 2) + k, x * k * 2],
      `Cross-multiply: ${x}·y = ${x * k}·${x + 2} → y = ${(x + 2) * k}.`)
  }
  const n = ri(rng, 5, 12), avg = ri(rng, 25, 60)
  const wrongEntry = ri(rng, 10, 40), correctEntry = wrongEntry + ri(rng, 9, 27)
  const newAvg = fmt(avg + (correctEntry - wrongEntry) / n)
  return mcq(rng, `The average of ${n} readings was ${avg}. One reading was wrongly noted as ${wrongEntry} instead of ${correctEntry}. The correct average is:`,
    newAvg, [fmt(avg + (correctEntry - wrongEntry)), avg, fmt(avg - (correctEntry - wrongEntry) / n)],
    `Correction = +(${correctEntry} − ${wrongEntry})/${n} = ${fmt((correctEntry - wrongEntry) / n)} → ${newAvg}.`)
}

// ---------- TIME & WORK ----------
const timeWork = (rng: RNG) => {
  const type = ri(rng, 1, 4)
  if (type === 1) {
    const pairs = [[10, 15], [12, 24], [20, 30], [6, 12], [15, 30], [10, 40], [12, 18], [8, 24], [16, 48], [9, 18]]
    const [a, b] = pick(rng, pairs)
    const t = frac(a * b, a + b)
    return mcq(rng, `A can finish a job in ${a} days and B in ${b} days. Working together, they finish it in:`,
      `${t} days`, [`${a + b} days`, `${fmt((a + b) / 2)} days`, `${frac(a * b, Math.abs(a - b))} days`],
      `Combined rate = 1/${a} + 1/${b} = ${frac(a + b, a * b)} → time = ${t} days.`)
  }
  if (type === 2) {
    const a = ri(rng, 6, 15), t = ri(rng, 3, a - 2)
    const b = a * t / (a - t)
    if (!Number.isInteger(b)) return timeWork(rng)
    return mcq(rng, `A alone finishes a job in ${a} days; A and B together finish it in ${t} days. B alone would take:`,
      `${b} days`, [`${a - t} days`, `${a + t} days`, `${b + 2} days`],
      `1/B = 1/${t} − 1/${a} = ${frac(a - t, a * t)} → B = ${b} days.`)
  }
  if (type === 3) {
    const m1 = ri(rng, 4, 10), d1 = ri(rng, 6, 15), m2 = m1 * 2
    return mcq(rng, `${m1} workers build a wall in ${d1} days. How many days will ${m2} workers take (same rate)?`,
      fmt(d1 / 2), [d1 * 2, d1, fmt(d1 / 2 + 2)],
      `Workers × days is constant: ${m1}×${d1} = ${m2}×d → d = ${fmt(d1 / 2)} days.`)
  }
  const a = ri(rng, 10, 20), b = ri(rng, 10, 25), t = ri(rng, 2, 4)
  return mcq(rng, `A (${a} days) and B (${b} days) work together for ${t} days. The fraction of work still pending is:`,
    frac(a * b - t * (a + b), a * b), [frac(t * (a + b), a * b), frac(1, t), frac(a * b - t, a * b)],
    `Done = ${t}(${frac(1, a)} + ${frac(1, b)}) = ${frac(t * (a + b), a * b)}; remaining = ${frac(a * b - t * (a + b), a * b)}.`, 'Hard')
}

// ---------- TIME SPEED DISTANCE ----------
const timeSpeedDistance = (rng: RNG) => {
  const type = ri(rng, 1, 5)
  if (type === 1) {
    const v = pick(rng, [36, 54, 72, 90, 108, 126])
    return mcq(rng, `Convert ${v} km/h into m/s.`,
      `${fmt(v * 5 / 18)} m/s`, [`${fmt(v * 18 / 5)} m/s`, `${fmt(v / 3.6 + 2)} m/s`, `${fmt(v * 5 / 18 + 5)} m/s`],
      `Multiply by 5/18: ${v} × 5/18 = ${fmt(v * 5 / 18)} m/s.`)
  }
  if (type === 2) {
    const len = ri(rng, 6, 20) * 25, v = pick(rng, [10, 15, 20, 25])
    return mcq(rng, `A ${len} m long train running at ${v} m/s crosses a pole in:`,
      `${fmt(len / v)} s`, [`${fmt(len / v + 2)} s`, `${fmt(len * v)} s`, `${fmt(len / v / 2)} s`],
      `Time = length/speed = ${len}/${v} = ${fmt(len / v)} s.`)
  }
  if (type === 3) {
    const len = ri(rng, 4, 10) * 50, plat = ri(rng, 4, 10) * 50, v = pick(rng, [20, 25, 50])
    return mcq(rng, `A ${len} m train at ${v} m/s crosses a ${plat} m platform in:`,
      `${fmt((len + plat) / v)} s`, [`${fmt(plat / v)} s`, `${fmt(len / v)} s`, `${fmt((len + plat) / v + 4)} s`],
      `Distance = train + platform = ${len + plat} m → time = ${fmt((len + plat) / v)} s.`)
  }
  if (type === 4) {
    const u = ri(rng, 4, 10), v = ri(rng, 1, 3)
    return mcq(rng, `A boat's speed in still water is ${u} km/h and the stream flows at ${v} km/h. Its downstream and upstream speeds are:`,
      `${u + v} and ${u - v} km/h`, [`${u - v} and ${u + v} km/h`, `${u} and ${v} km/h`, `${u + 2 * v} and ${u - 2 * v} km/h`],
      `Downstream = u + v = ${u + v}; upstream = u − v = ${u - v}.`)
  }
  const v1 = ri(rng, 30, 60), v2 = v1 + ri(rng, 10, 30)
  const avg = fmt(2 * v1 * v2 / (v1 + v2))
  return mcq(rng, `A car travels from A to B at ${v1} km/h and returns at ${v2} km/h. The average speed for the whole trip is:`,
    `${avg} km/h`, [`${fmt((v1 + v2) / 2)} km/h`, `${fmt(v1 + v2)} km/h`, `${fmt(parseFloat(avg) + 3)} km/h`],
    `Equal distances → harmonic mean: 2v₁v₂/(v₁+v₂) = ${avg} km/h (not the arithmetic mean).`, 'Hard')
}

// ---------- INTEREST ----------
const interest = (rng: RNG) => {
  const type = ri(rng, 1, 4)
  if (type === 1) {
    const p = ri(rng, 5, 40) * 500, r = pick(rng, [4, 5, 6, 8, 10, 12]), t = ri(rng, 2, 5)
    const si = p * r * t / 100
    return mcq(rng, `The simple interest on ₹${p} at ${r}% per annum for ${t} years is:`,
      `₹${fmt(si)}`, [`₹${fmt(si + p)}`, `₹${fmt(si / 2)}`, `₹${fmt(p * r / 100)}`],
      `SI = PRT/100 = ${p}×${r}×${t}/100 = ₹${fmt(si)}.`)
  }
  if (type === 2) {
    const p = ri(rng, 2, 10) * 1000, r = pick(rng, [10, 20])
    const ci = p * ((1 + r / 100) ** 2 - 1)
    return mcq(rng, `The compound interest on ₹${p} at ${r}% per annum for 2 years (compounded annually) is:`,
      `₹${fmt(ci)}`, [`₹${fmt(p * r * 2 / 100)}`, `₹${fmt(ci + p)}`, `₹${fmt(ci * 2)}`],
      `CI = P[(1 + ${r}/100)² − 1] = ${p} × ${fmt((1 + r / 100) ** 2 - 1)} = ₹${fmt(ci)}.`)
  }
  if (type === 3) {
    const p = ri(rng, 2, 20) * 1000, r = pick(rng, [5, 10, 20])
    const diff = p * (r / 100) ** 2
    return mcq(rng, `The difference between compound and simple interest on ₹${p} for 2 years at ${r}% p.a. is:`,
      `₹${fmt(diff)}`, [`₹${fmt(diff * 2)}`, `₹${fmt(p * r / 100)}`, `₹${fmt(diff + 100)}`],
      `For 2 years, CI − SI = P(r/100)² = ${p}×${fmt((r / 100) ** 2)} = ₹${fmt(diff)}.`)
  }
  const p = ri(rng, 2, 10) * 1000, r = pick(rng, [5, 10, 20, 25])
  return mcq(rng, `At ${r}% simple interest, in how many years will a sum double itself?`,
    `${fmt(100 / r)} years`, [`${r} years`, `${fmt(100 / r + 2)} years`, `${fmt(50 / r)} years`],
    `SI must equal P → PRT/100 = P → T = 100/${r} = ${fmt(100 / r)} years.`)
}

// ---------- NUMBER SYSTEM QA ----------
const numberSystemQA = (rng: RNG) => {
  const type = ri(rng, 1, 6)
  if (type === 1) {
    const base = ri(rng, 2, 9), n = ri(rng, 10, 60)
    const cycles: Record<number, number[]> = { 2: [2, 4, 8, 6], 3: [3, 9, 7, 1], 4: [4, 6], 5: [5], 6: [6], 7: [7, 9, 3, 1], 8: [8, 4, 2, 6], 9: [9, 1] }
    const cyc = cycles[base]
    const unit = cyc[(n - 1) % cyc.length]
    return mcq(rng, `The unit digit of ${base}^${n} is:`,
      unit, [cyc[n % cyc.length], (unit + 2) % 10, base],
      `Unit digits of powers of ${base} cycle: ${cyc.join(', ')}. ${n} mod ${cyc.length} = ${n % cyc.length} → unit digit ${unit}.`)
  }
  if (type === 2) {
    const a = ri(rng, 12, 60), b = ri(rng, 12, 60)
    const g = gcd(a, b), l = a * b / g
    return mcq(rng, `The LCM of ${a} and ${b} is:`,
      l, [g, a * b, l / 2],
      `HCF(${a}, ${b}) = ${g}; LCM = ${a}×${b}/${g} = ${l}.`)
  }
  if (type === 3) {
    const g = ri(rng, 3, 12), a = g * ri(rng, 2, 7), b = g * ri(rng, 2, 7)
    const realG = gcd(a, b)
    return mcq(rng, `The HCF of ${a} and ${b} is:`,
      realG, [a * b / realG, Math.min(a, b), realG * 2],
      `Largest common divisor of ${a} and ${b} is ${realG}.`)
  }
  if (type === 4) {
    const n = ri(rng, 10, 60)
    let z = 0, k = 5
    while (k <= n) { z += Math.floor(n / k); k *= 5 }
    return mcq(rng, `How many trailing zeros does ${n}! have?`,
      z, [Math.floor(n / 10), z + 1, Math.floor(n / 5) + 1],
      `Count factors of 5: ⌊${n}/5⌋ + ⌊${n}/25⌋ + … = ${z}.`)
  }
  if (type === 5) {
    const d = pick(rng, [3, 7, 9, 11, 13]), q = ri(rng, 20, 99), r = ri(rng, 1, d - 1)
    const n = d * q + r
    return mcq(rng, `The remainder when ${n} is divided by ${d} is:`,
      r, [d - r, q % d, r + 1],
      `${n} = ${d}×${q} + ${r} → remainder ${r}.`)
  }
  const nums = shuffle(rng, [4, 6, 8, 12]).slice(0, 3)
  const lcm = nums.reduce((l, x) => l * x / gcd(l, x), 1)
  return mcq(rng, `The smallest number divisible by ${nums.join(', ')} and leaving remainder 1 in each case is:`,
    lcm + 1, [lcm, lcm - 1, lcm * 2 + 1],
    `LCM(${nums.join(', ')}) = ${lcm}; required number = ${lcm} + 1 = ${lcm + 1}.`)
}

export const REASONING_GENS: Record<string, Generator> = {
  'number-series': numberSeries,
  'letter-series': letterSeries,
  'analogy': analogy,
  'coding-decoding': codingDecoding,
  'blood-relations': bloodRelations,
  'direction-sense': directionSense,
  'dictionary-order': dictionaryOrder,
  'seating-arrangement': seatingArrangement,
  'syllogism': syllogism,
  'statement-assumption': statementAssumption,
  'age-puzzles': agePuzzles,
  'clocks': clocks,
  'calendars': calendars,
  'percentages': percentages,
  'profit-loss': profitLoss,
  'ratio-proportion': ratioProportion,
  'time-work': timeWork,
  'time-speed-distance': timeSpeedDistance,
  'interest': interest,
  'number-system-qa': numberSystemQA
}