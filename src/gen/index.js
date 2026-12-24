import { MATH_GENS } from './math.js'
import { REASONING_GENS } from './reasoning.js'
import { COMPUTER_GENS } from './computer.js'
import { buildEnglish } from './english.js'
import { COMPUTER_BANK } from '../data/computerBank.js'
import { PYQS } from '../data/pyq.js'
import { EXAM, getTopic, getSubject, topicsOfSubject, topicsOfChapter } from '../data/syllabus.js'
import { mulberry32, sampleUnique, shuffle, qKey, pick, mcq } from './utils.js'

const GENS = { ...MATH_GENS, ...REASONING_GENS, ...COMPUTER_GENS }

const shuffleOpts = (rng, q, correct, wrongs, sol) => {
  const pool = []
  for (const w of wrongs) if (w !== correct && !pool.includes(w)) pool.push(w)
  const options = shuffle(rng, [correct, ...pool.slice(0, 3)])
  return { q, options, answer: options.indexOf(correct), sol, difficulty: 'Medium' }
}

function buildCurated(seed) {
  const rng = mulberry32(seed)
  const out = {}
  for (const [topic, rows] of Object.entries(COMPUTER_BANK)) {
    out[topic] = rows.map(([q, a, w1, w2, w3, sol]) => shuffleOpts(rng, q, a, [w1, w2, w3], sol))
  }
  const eng = buildEnglish(seed + 1)
  for (const [topic, qs] of Object.entries(eng)) out[topic] = qs
  return out
}

const CURATED = buildCurated(20270608)

// Option-variant generators: same curated stem, fresh distractor sets drawn only from
// other curated rows of the same kind (meanings / substitution words / misspellings),
// so no variant can introduce a second correct option.
function crossWrongGen(pool, useCorrects) {
  const items = pool.map(q => ({ stem: q.q, correct: q.options[q.answer], sol: q.sol, wrongs: q.options.filter((_, i) => i !== q.answer) }))
  const wrongPool = [...new Set(useCorrects ? items.map(x => x.correct) : items.flatMap(x => x.wrongs))]
  return rng => {
    const base = pick(rng, items)
    const wrongs = shuffle(rng, wrongPool.filter(w => w !== base.correct)).slice(0, 3)
    return mcq(rng, base.stem, base.correct, wrongs, base.sol)
  }
}
GENS['idioms'] = crossWrongGen(CURATED['idioms'], true)
GENS['one-word'] = crossWrongGen(CURATED['one-word'], true)
GENS['spelling'] = crossWrongGen(CURATED['spelling'], false)

export const hasGenerator = id => Boolean(GENS[id])
export const curatedPool = id => CURATED[id] || []

const capCache = {}
export function topicCapacity(id) {
  if (capCache[id] != null) return capCache[id]
  const pool = curatedPool(id).length
  if (!GENS[id]) return (capCache[id] = pool)
  const probe = sampleUnique(GENS[id], mulberry32(987654), 400, 3000).length
  return (capCache[id] = probe + pool)
}

export function getTopicQuestions(topicId, n, seed = Date.now() % 100000) {
  const rng = mulberry32(seed)
  const meta = getTopic(topicId)
  const tag = q => ({ ...q, topic: topicId, subject: meta?.subject.id, topicName: meta?.name })
  const pool = curatedPool(topicId)
  if (GENS[topicId]) {
    const curatedPick = shuffle(rng, pool).slice(0, Math.min(pool.length, Math.ceil(n / 3)))
    const generated = sampleUnique(GENS[topicId], rng, n)
    const seen = new Set()
    const out = []
    for (const q of shuffle(rng, [...curatedPick, ...generated])) {
      const key = qKey(q)
      if (seen.has(key)) continue
      seen.add(key)
      out.push(tag(q))
      if (out.length >= n) break
    }
    return out
  }
  return shuffle(rng, pool).slice(0, n).map(tag)
}

// Distribute `count` questions across topics, topping up shortfalls from generous topics.
function spreadAcross(topics, count, seed) {
  const rng = mulberry32(seed)
  const order = shuffle(rng, topics)
  const base = Math.floor(count / order.length)
  let rem = count - base * order.length
  const out = []
  const seen = new Set()
  const push = q => { const key = qKey(q); if (!seen.has(key)) { seen.add(key); out.push(q) } }
  for (const t of order) {
    const quota = base + (rem-- > 0 ? 1 : 0)
    if (quota <= 0) continue
    for (const q of getTopicQuestions(t.id, quota, Math.floor(rng() * 1e9))) push(q)
  }
  let guard = 0
  while (out.length < count && guard++ < 40) {
    const t = order[guard % order.length]
    for (const q of getTopicQuestions(t.id, count - out.length + 4, Math.floor(rng() * 1e9))) push(q)
  }
  return shuffle(rng, out).slice(0, count)
}

// config: { mode: 'topic'|'chapter'|'subject'|'full'|'pyq', id, count, seed, year, pyqSubject }
export function buildTest(config) {
  const seed = config.seed ?? Math.floor(Math.random() * 1e9)
  let questions = []
  let title = ''
  let durationMin = 0
  if (config.mode === 'topic') {
    const t = getTopic(config.id)
    questions = getTopicQuestions(config.id, config.count, seed)
    title = t ? t.name : 'Topic Practice'
    durationMin = Math.max(5, Math.round(questions.length * 1.2))
  } else if (config.mode === 'chapter') {
    const topics = topicsOfChapter(config.id)
    questions = spreadAcross(topics, config.count, seed)
    title = topics[0]?.chapter.name || 'Chapter Practice'
    durationMin = Math.max(8, Math.round(questions.length * 1.2))
  } else if (config.mode === 'subject') {
    const topics = topicsOfSubject(config.id)
    questions = spreadAcross(topics, config.count, seed)
    title = `${getSubject(config.id)?.name || 'Subject'} Test`
    durationMin = Math.max(10, Math.round(questions.length * 1.2))
  } else if (config.mode === 'full') {
    title = 'NIMCET Full Mock Test'
    durationMin = EXAM.durationMin
    for (const sec of EXAM.sections) {
      const topics = topicsOfSubject(sec.subject)
      questions.push(...spreadAcross(topics, sec.q, seed + sec.q))
    }
  } else if (config.mode === 'pyq') {
    const yr = Number(config.year)
    let pool = PYQS.filter(p => p.year === yr)
    if (config.pyqSubject && config.pyqSubject !== 'all') pool = pool.filter(p => p.subject === config.pyqSubject)
    questions = shuffle(mulberry32(seed), pool).map(p => ({
      q: p.q, options: p.options, answer: p.answer, sol: p.sol, difficulty: 'PYQ',
      topic: p.topic, subject: p.subject, topicName: getTopic(p.topic)?.name, year: p.year, src: p.src
    }))
    title = `NIMCET ${yr} — Previous Year Paper`
    durationMin = Math.max(10, Math.round(questions.length * 1.5))
  }
  return {
    title,
    mode: config.mode,
    durationMin,
    negative: config.negative !== false,
    questions: questions.map((q, i) => ({ ...q, id: i }))
  }
}

export const marksFor = subjectId => {
  const s = getSubject(subjectId)
  return { marks: s?.marks ?? 6, neg: s?.negative ?? 1.5 }
}

export function scoreQuestion(q, selected, negative) {
  if (selected == null) return 0
  const { marks, neg } = marksFor(q.subject)
  if (selected === q.answer) return marks
  return negative ? -neg : 0
}

export function analyze(test, answers) {
  const sections = {}
  let score = 0, correct = 0, wrong = 0, skipped = 0
  test.questions.forEach((q, i) => {
    const sel = answers[i]
    const sec = (sections[q.subject] ||= { subject: q.subject, total: 0, correct: 0, wrong: 0, skipped: 0, score: 0 })
    sec.total++
    if (sel == null) { skipped++; sec.skipped++ }
    else if (sel === q.answer) { correct++; sec.correct++; const m = marksFor(q.subject).marks; score += m; sec.score += m }
    else {
      wrong++; sec.wrong++
      if (test.negative) { const n = marksFor(q.subject).neg; score -= n; sec.score -= n }
    }
  })
  const attempted = correct + wrong
  const maxScore = test.questions.reduce((s, q) => s + marksFor(q.subject).marks, 0)
  return {
    score, maxScore, correct, wrong, skipped, attempted,
    accuracy: attempted ? Math.round(100 * correct / attempted) : 0,
    sections: Object.values(sections)
  }
}

export const BANK_STATS = (() => {
  let parametric = 0, curated = 0
  const ids = new Set([...Object.keys(GENS), ...Object.keys(CURATED)])
  for (const id of ids) {
    if (GENS[id]) parametric += 400
    curated += curatedPool(id).length
  }
  return { parametric, curated, pyq: PYQS.length, total: parametric + curated + PYQS.length }
})()