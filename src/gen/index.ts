import { MATH_GENS } from './math.ts'
import { REASONING_GENS } from './reasoning.ts'
import { COMPUTER_GENS } from './computer.ts'
import { buildEnglish } from './english.ts'
import { CUET_MATH_GENS } from './cuetMath.ts'
import { CUET_REASONING_GENS } from './cuetReasoning.ts'
import { CUET_DS_GENS, CUET_DS_BANK } from './cuetDS.ts'
import { CUET_OS_GENS, CUET_OS_BANK } from './cuetOS.ts'
import { CUET_DIGITAL_GENS, CUET_DIGITAL_BANK } from './cuetDigital.ts'
import { JMI_GENS as JMI_EXTRA_GENS, JMI_BANK } from './jmi.ts'
import { COMPUTER_BANK } from '../data/computerBank.ts'
import { CAPACITIES } from '../data/capacities.ts'
import { DEFAULT_EXAM, getExam } from '../data/exams.ts'
import { testDuration } from '../testRules.ts'
import { mulberry32, sampleUnique, shuffle, qKey, pick, mcq, impossibleNegative } from './utils.ts'
import { TEXT } from '../constants/text.ts'
import type { CuratedBank, GeneratedQuestion, Generator, McqRow, Question, Test, TestConfig, TestQuestion, TopicWithContext } from '../types.ts'

const mapBank = (rng: () => number, rows: McqRow[]) => rows.map(([q, a, w1, w2, w3, sol]) => mcq(rng, q, a, [w1, w2, w3], sol))

// Final guard for every question in a test: drop negative distractors when the
// correct answer is a non-negative number, and drop repeated stems.
function cleanOptions<T extends GeneratedQuestion>(q: T): T {
  const correct = String(q.options[q.answer])
  if (!q.options.some(o => impossibleNegative(correct, String(o)))) return q
  const used = new Set(q.options.map(String))
  const options = q.options.map((o, i) => {
    if (i === q.answer || !impossibleNegative(correct, String(o))) return o
    let cand = Math.max(1, Math.round(Math.abs(parseFloat(String(o)))))
    while (used.has(String(cand)) || String(cand) === correct) cand++
    used.add(String(cand))
    return String(cand)
  })
  return { ...q, options }
}

function dedupeQuestions<T extends GeneratedQuestion>(qs: T[]): T[] {
  const seen = new Set<string>()
  const out: T[] = []
  for (const q of qs) {
    const key = qKey(q)
    if (seen.has(key)) continue
    seen.add(key)
    out.push(cleanOptions(q))
  }
  return out
}

function buildCurated(examId: string, seed: number): Record<string, GeneratedQuestion[]> {
  const rng = mulberry32(seed)
  const out: Record<string, GeneratedQuestion[]> = {}
  const addBank = (bank: CuratedBank) => { for (const [topic, rows] of Object.entries(bank)) out[topic] = mapBank(rng, rows) }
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

const CURATED: Record<string, Record<string, GeneratedQuestion[]>> = {
  nimcet: buildCurated('nimcet', 20270608),
  cuet: buildCurated('cuet', 20270315),
  jmi: buildCurated('jmi', 20270530)
}

const NIMCET_GENS: Record<string, Generator> = { ...MATH_GENS, ...REASONING_GENS, ...COMPUTER_GENS }
const CUET_GENS: Record<string, Generator> = {
  ...MATH_GENS, ...REASONING_GENS, ...COMPUTER_GENS,
  ...CUET_MATH_GENS, ...CUET_REASONING_GENS,
  ...CUET_DS_GENS, ...CUET_OS_GENS, ...CUET_DIGITAL_GENS
}

// Option-variant generators: same curated stem, fresh distractor sets drawn only from
// other curated rows of the same kind (meanings / substitution words / misspellings),
// so no variant can introduce a second correct option.
function crossWrongGen(pool: GeneratedQuestion[], useCorrects: boolean): Generator {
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
const JMI_GENS: Record<string, Generator> = {
  ...NIMCET_GENS,
  ...CUET_MATH_GENS, ...CUET_REASONING_GENS,
  ...CUET_DS_GENS, ...CUET_OS_GENS, ...CUET_DIGITAL_GENS,
  ...JMI_EXTRA_GENS
}
JMI_GENS['idioms'] = crossWrongGen(CURATED.jmi['idioms'], true)
JMI_GENS['one-word'] = crossWrongGen(CURATED.jmi['one-word'], true)
JMI_GENS['spelling'] = crossWrongGen(CURATED.jmi['spelling'], false)

const GENS: Record<string, Record<string, Generator>> = { nimcet: NIMCET_GENS, cuet: CUET_GENS, jmi: JMI_GENS }

const hasGenerator = (examId: string, id: string) => Boolean(GENS[examId]?.[id])
const curatedPool = (examId: string, id: string) => CURATED[examId]?.[id] || []

const capCache: Record<string, number> = {}
export function topicCapacity(examId: string, id: string): number {
  const key = `${examId}:${id}`
  if (capCache[key] != null) return capCache[key]
  // Precomputed at build time (scripts/capacities.mjs); probe is the dev/fallback path.
  const pre = CAPACITIES[key]
  if (pre != null) return (capCache[key] = pre)
  const pool = curatedPool(examId, id).length
  if (!GENS[examId]?.[id]) return (capCache[key] = pool)
  const probe = sampleUnique(GENS[examId][id], mulberry32(987654), 400, 3000).length
  return (capCache[key] = probe + pool)
}

export function topicCapacityLabel(examId: string, id: string) {
  const capacity = topicCapacity(examId, id)
  return hasGenerator(examId, id) && capacity >= 400 ? TEXT.common.highCapacity : `${capacity}`
}

export function getTopicQuestions(examId: string, topicId: string, n: number, seed = Date.now() % 100000): Question[] {
  const rng = mulberry32(seed)
  const meta = getExam(examId).getTopic(topicId)
  const tag = (q: GeneratedQuestion): Question => ({ ...q, topic: topicId, subject: meta?.subject.id, topicName: meta?.name })
  const pool = curatedPool(examId, topicId)
  if (GENS[examId]?.[topicId]) {
    const curatedPick = shuffle(rng, pool).slice(0, Math.min(pool.length, Math.ceil(n / 3)))
    const generated = sampleUnique(GENS[examId][topicId], rng, n)
    const seen = new Set<string>()
    const out: Question[] = []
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
function spreadAcross(examId: string, topics: TopicWithContext[], count: number, seed: number): Question[] {
  const rng = mulberry32(seed)
  const order = shuffle(rng, topics)
  const base = Math.floor(count / order.length)
  let rem = count - base * order.length
  const out: Question[] = []
  const seen = new Set<string>()
  const push = (q: Question) => { const key = qKey(q); if (!seen.has(key)) { seen.add(key); out.push(q) } }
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
export function buildTest(config: TestConfig): Test {
  const examId = config.exam || DEFAULT_EXAM
  const bundle = getExam(examId)
  const seed = config.seed ?? Math.floor(Math.random() * 1e9)
  let questions: Question[] = []
  let title = ''
  if (config.mode === 'topic') {
    const t = bundle.getTopic(config.id!)
    questions = getTopicQuestions(examId, config.id!, config.count, seed)
    title = t ? t.name : TEXT.testTitles.topicFallback
  } else if (config.mode === 'chapter') {
    const topics = bundle.topicsOfChapter(config.id!)
    questions = spreadAcross(examId, topics, config.count, seed)
    title = topics[0]?.chapter.name || TEXT.testTitles.chapterFallback
  } else if (config.mode === 'subject') {
    const topics = bundle.topicsOfSubject(config.id!)
    questions = spreadAcross(examId, topics, config.count, seed)
    title = TEXT.setup.subjectTitle(bundle.getSubject(config.id!)?.name || TEXT.testTitles.subjectFallback)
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
    questions: dedupeQuestions(questions).map((q, i) => ({ ...q, id: i })) as TestQuestion[]
  }
}

const statsCache: Record<string, { parametric: number; curated: number; pyq: number; total: number }> = {}
export function bankStats(examId: string) {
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