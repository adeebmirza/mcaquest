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
import { DEFAULT_EXAM, getExam } from '../data/exams.js'
import { testDuration } from '../testRules.js'
import { mulberry32, sampleUnique, shuffle, qKey, pick, mcq } from './utils.js'
import { TEXT } from '../constants/text.js'

const mapBank = (rng, rows) => rows.map(([q, a, w1, w2, w3, sol]) => mcq(rng, q, a, [w1, w2, w3], sol))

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

const hasGenerator = (examId, id) => Boolean(GENS[examId]?.[id])
const curatedPool = (examId, id) => CURATED[examId]?.[id] || []

const capCache = {}
export function topicCapacity(examId, id) {
  const key = `${examId}:${id}`
  if (capCache[key] != null) return capCache[key]
  const pool = curatedPool(examId, id).length
  if (!GENS[examId]?.[id]) return (capCache[key] = pool)
  const probe = sampleUnique(GENS[examId][id], mulberry32(987654), 400, 3000).length
  return (capCache[key] = probe + pool)
}

export function topicCapacityLabel(examId, id) {
  const capacity = topicCapacity(examId, id)
  return hasGenerator(examId, id) && capacity >= 400 ? TEXT.common.highCapacity : `${capacity}`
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
  const examId = config.exam || DEFAULT_EXAM
  const bundle = getExam(examId)
  const seed = config.seed ?? Math.floor(Math.random() * 1e9)
  let questions = []
  let title = ''
  if (config.mode === 'topic') {
    const t = bundle.getTopic(config.id)
    questions = getTopicQuestions(examId, config.id, config.count, seed)
    title = t ? t.name : TEXT.testTitles.topicFallback
  } else if (config.mode === 'chapter') {
    const topics = bundle.topicsOfChapter(config.id)
    questions = spreadAcross(examId, topics, config.count, seed)
    title = topics[0]?.chapter.name || TEXT.testTitles.chapterFallback
  } else if (config.mode === 'subject') {
    const topics = bundle.topicsOfSubject(config.id)
    questions = spreadAcross(examId, topics, config.count, seed)
    title = TEXT.setup.subjectTitle(bundle.getSubject(config.id)?.name || TEXT.testTitles.subjectFallback)
  } else if (config.mode === 'full') {
    title = TEXT.setup.fullTitle(bundle.shortName)
    for (const sec of bundle.EXAM.sections) {
      const topics = bundle.topicsOfSubject(sec.subject)
      questions.push(...spreadAcross(examId, topics, sec.q, seed + sec.q))
    }
  } else if (config.mode === 'pyq') {
    const yr = Number(config.year)
    const pool = bundle.pyqsOfYear(yr, config.pyqSubject)
    questions = shuffle(mulberry32(seed), pool).map(p => ({
      ...p,
      difficulty: 'PYQ',
      topicName: bundle.getTopic(p.topic)?.name
    }))
    title = TEXT.setup.pyqTitle(bundle.shortName, yr)
  }
  return {
    exam: examId,
    title,
    mode: config.mode,
    durationMin: testDuration(examId, config, questions.length),
    negative: config.negative !== false,
    questions: questions.map((q, i) => ({ ...q, id: i }))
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