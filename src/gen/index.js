import { MATH_GENS } from './math.js'
import { REASONING_GENS } from './reasoning.js'
import { COMPUTER_GENS } from './computer.js'
import { buildEnglish } from './english.js'
import { CUET_MATH_GENS } from './cuetMath.js'
import { CUET_REASONING_GENS } from './cuetReasoning.js'
import { CUET_DS_GENS, CUET_DS_BANK } from './cuetDS.js'
import { CUET_OS_GENS, CUET_OS_BANK } from './cuetOS.js'
import { CUET_DIGITAL_GENS, CUET_DIGITAL_BANK } from './cuetDigital.js'
import { JMI_GENS as JMI_EXTRA_GENS, JMI_BANK } from './jmi.js'
import { COMPUTER_BANK } from '../data/computerBank.js'
import { getExam } from '../data/exams.js'
import { mulberry32, sampleUnique, shuffle, qKey, pick, mcq } from './utils.js'

const shuffleOpts = (rng, q, correct, wrongs, sol) => {
  const pool = []
  for (const w of wrongs) if (w !== correct && !pool.includes(w)) pool.push(w)
  const options = shuffle(rng, [correct, ...pool.slice(0, 3)])
  return { q, options, answer: options.indexOf(correct), sol, difficulty: 'Medium' }
}

const mapBank = (rng, rows) => rows.map(([q, a, w1, w2, w3, sol]) => shuffleOpts(rng, q, a, [w1, w2, w3], sol))

function buildCurated(examId, seed) {
  const rng = mulberry32(seed)
  const out = {}
  const addBank = bank => { for (const [topic, rows] of Object.entries(bank)) out[topic] = mapBank(rng, rows) }
  if (examId === 'nimcet') {
    addBank(COMPUTER_BANK)
    Object.assign(out, buildEnglish(seed + 1))
  } else if (examId === 'jmi') {
    addBank(COMPUTER_BANK)
    Object.assign(out, buildEnglish(seed + 1))
    addBank(CUET_DS_BANK)
    addBank(CUET_OS_BANK)
    addBank(CUET_DIGITAL_BANK)
    addBank(JMI_BANK)
  } else {
    addBank(CUET_DS_BANK)
    addBank(CUET_OS_BANK)
    addBank(CUET_DIGITAL_BANK)
    // NIMCET computer rows that sit inside the CUET syllabus
    out['memory'] = mapBank(rng, COMPUTER_BANK['memory'] || [])
    out['floating-point'] = mapBank(rng, COMPUTER_BANK['floating-point'] || [])
    out['os-basics'] = [...(out['os-basics'] || []), ...mapBank(rng, COMPUTER_BANK['operating-systems'] || [])]
    out['file-io-systems'] = [...(out['file-io-systems'] || []), ...mapBank(rng, COMPUTER_BANK['io-devices'] || [])]
  }
  return out
}

const CURATED = {
  nimcet: buildCurated('nimcet', 20270608),
  cuet: buildCurated('cuet', 20270315),
  jmi: buildCurated('jmi', 20270530)
}

const NIMCET_GENS = { ...MATH_GENS, ...REASONING_GENS, ...COMPUTER_GENS }
const CUET_GENS = {
  ...MATH_GENS, ...REASONING_GENS, ...COMPUTER_GENS,
  ...CUET_MATH_GENS, ...CUET_REASONING_GENS,
  ...CUET_DS_GENS, ...CUET_OS_GENS, ...CUET_DIGITAL_GENS
}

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
NIMCET_GENS['idioms'] = crossWrongGen(CURATED.nimcet['idioms'], true)
NIMCET_GENS['one-word'] = crossWrongGen(CURATED.nimcet['one-word'], true)
NIMCET_GENS['spelling'] = crossWrongGen(CURATED.nimcet['spelling'], false)

// JMI shares the NIMCET syllabus closely and adds CUET-level CS depth; jmi-* topics live in gen/jmi.js.
const JMI_GENS = {
  ...NIMCET_GENS,
  ...CUET_MATH_GENS, ...CUET_REASONING_GENS,
  ...CUET_DS_GENS, ...CUET_OS_GENS, ...CUET_DIGITAL_GENS,
  ...JMI_EXTRA_GENS
}
JMI_GENS['idioms'] = crossWrongGen(CURATED.jmi['idioms'], true)
JMI_GENS['one-word'] = crossWrongGen(CURATED.jmi['one-word'], true)
JMI_GENS['spelling'] = crossWrongGen(CURATED.jmi['spelling'], false)

const GENS = { nimcet: NIMCET_GENS, cuet: CUET_GENS, jmi: JMI_GENS }

export const hasGenerator = (examId, id) => Boolean(GENS[examId]?.[id])
export const curatedPool = (examId, id) => CURATED[examId]?.[id] || []

const capCache = {}
export function topicCapacity(examId, id) {
  const key = `${examId}:${id}`
  if (capCache[key] != null) return capCache[key]
  const pool = curatedPool(examId, id).length
  if (!GENS[examId]?.[id]) return (capCache[key] = pool)
  const probe = sampleUnique(GENS[examId][id], mulberry32(987654), 400, 3000).length
  return (capCache[key] = probe + pool)
}

export function getTopicQuestions(examId, topicId, n, seed = Date.now() % 100000) {
  const rng = mulberry32(seed)
  const meta = getExam(examId).getTopic(topicId)
  const tag = q => ({ ...q, topic: topicId, subject: meta?.subject.id, topicName: meta?.name })
  const pool = curatedPool(examId, topicId)
  if (GENS[examId]?.[topicId]) {
    const curatedPick = shuffle(rng, pool).slice(0, Math.min(pool.length, Math.ceil(n / 3)))
    const generated = sampleUnique(GENS[examId][topicId], rng, n)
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
function spreadAcross(examId, topics, count, seed) {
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
    for (const q of getTopicQuestions(examId, t.id, quota, Math.floor(rng() * 1e9))) push(q)
  }
  let guard = 0
  while (out.length < count && guard++ < 40) {
    const t = order[guard % order.length]
    for (const q of getTopicQuestions(examId, t.id, count - out.length + 4, Math.floor(rng() * 1e9))) push(q)
  }
  return shuffle(rng, out).slice(0, count)
}

// config: { exam, mode: 'topic'|'chapter'|'subject'|'full'|'pyq', id, count, seed, year, pyqSubject }
export function buildTest(config) {
  const examId = config.exam || 'nimcet'
  const bundle = getExam(examId)
  const seed = config.seed ?? Math.floor(Math.random() * 1e9)
  let questions = []
  let title = ''
  let durationMin = 0
  if (config.mode === 'topic') {
    const t = bundle.getTopic(config.id)
    questions = getTopicQuestions(examId, config.id, config.count, seed)
    title = t ? t.name : 'Topic Practice'
    durationMin = Math.max(5, Math.round(questions.length * 1.2))
  } else if (config.mode === 'chapter') {
    const topics = bundle.topicsOfChapter(config.id)
    questions = spreadAcross(examId, topics, config.count, seed)
    title = topics[0]?.chapter.name || 'Chapter Practice'
    durationMin = Math.max(8, Math.round(questions.length * 1.2))
  } else if (config.mode === 'subject') {
    const topics = bundle.topicsOfSubject(config.id)
    questions = spreadAcross(examId, topics, config.count, seed)
    title = `${bundle.getSubject(config.id)?.name || 'Subject'} Test`
    durationMin = Math.max(10, Math.round(questions.length * 1.2))
  } else if (config.mode === 'full') {
    title = `${bundle.shortName} Full Mock Test`
    durationMin = bundle.EXAM.durationMin
    for (const sec of bundle.EXAM.sections) {
      const topics = bundle.topicsOfSubject(sec.subject)
      questions.push(...spreadAcross(examId, topics, sec.q, seed + sec.q))
    }
  } else if (config.mode === 'pyq') {
    const yr = Number(config.year)
    let pool = bundle.PYQS.filter(p => p.year === yr)
    if (config.pyqSubject && config.pyqSubject !== 'all') pool = pool.filter(p => p.subject === config.pyqSubject)
    questions = shuffle(mulberry32(seed), pool).map(p => ({
      q: p.q, options: p.options, answer: p.answer, sol: p.sol, difficulty: 'PYQ',
      topic: p.topic, subject: p.subject, topicName: bundle.getTopic(p.topic)?.name, year: p.year, src: p.src,
      n: p.n, qid: p.qid, marks: p.marks, neg: p.neg, dropped: p.dropped, img: p.img, figure: p.figure
    }))
    title = `${bundle.shortName} ${yr} — Previous Year Paper`
    const fullPaper = !config.pyqSubject || config.pyqSubject === 'all'
    durationMin = fullPaper
      ? (bundle.EXAM.pyqDuration?.[yr] ?? bundle.EXAM.durationMin)
      : Math.max(10, Math.round(questions.length * 1.5))
  }
  return {
    exam: examId,
    title,
    mode: config.mode,
    durationMin,
    negative: config.negative !== false,
    questions: questions.map((q, i) => ({ ...q, id: i }))
  }
}

export const marksFor = (examId, subjectId) => {
  const s = getExam(examId).getSubject(subjectId)
  return { marks: s?.marks ?? 4, neg: s?.negative ?? 1 }
}

// Per-question marks/neg override (e.g. NIMCET 2022 used the older 960-mark scheme).
const qMarks = (examId, q) => {
  const base = marksFor(examId, q.subject)
  return { marks: q.marks ?? base.marks, neg: q.neg ?? base.neg }
}

// Tolerate identical options printed twice in a source paper (accept either).
const isCorrect = (q, sel) => sel != null && (sel === q.answer ||
  (q.options && q.options[sel] != null && q.options[sel] === q.options[q.answer]))

export function scoreQuestion(q, selected, negative, examId = 'nimcet') {
  if (selected == null) return 0
  const { marks, neg } = qMarks(examId, q)
  if (q.dropped || isCorrect(q, selected)) return marks
  return negative ? -neg : 0
}

export function analyze(test, answers) {
  const examId = test.exam || 'nimcet'
  const sections = {}
  let score = 0, correct = 0, wrong = 0, skipped = 0
  test.questions.forEach((q, i) => {
    const sel = answers[i]
    const sec = (sections[q.subject] ||= { subject: q.subject, total: 0, correct: 0, wrong: 0, skipped: 0, score: 0 })
    sec.total++
    if (sel == null) { skipped++; sec.skipped++ }
    else if (q.dropped || isCorrect(q, sel)) { correct++; sec.correct++; const m = qMarks(examId, q).marks; score += m; sec.score += m }
    else {
      wrong++; sec.wrong++
      if (test.negative) { const n = qMarks(examId, q).neg; score -= n; sec.score -= n }
    }
  })
  const attempted = correct + wrong
  const maxScore = test.questions.reduce((s, q) => s + qMarks(examId, q).marks, 0)
  return {
    score, maxScore, correct, wrong, skipped, attempted,
    accuracy: attempted ? Math.round(100 * correct / attempted) : 0,
    sections: Object.values(sections)
  }
}

const statsCache = {}
export function bankStats(examId) {
  if (statsCache[examId]) return statsCache[examId]
  const bundle = getExam(examId)
  const syllabusIds = new Set(bundle.allTopics().map(t => t.id))
  let parametric = 0, curated = 0
  const ids = new Set([...Object.keys(GENS[examId]), ...Object.keys(CURATED[examId])].filter(id => syllabusIds.has(id)))
  for (const id of ids) {
    if (GENS[examId][id]) parametric += 400
    curated += curatedPool(examId, id).length
  }
  const pyq = bundle.PYQS.length
  return (statsCache[examId] = { parametric, curated, pyq, total: parametric + curated + pyq })
}