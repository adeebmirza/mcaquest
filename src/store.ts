import { DEFAULT_EXAM } from './data/exams.ts'
import type { Attempt, BestScore, TopicStat } from './types.ts'

const KEY = 'nimcet-forge-v1'

interface StoredData {
  history?: Attempt[]
  best?: Record<string, BestScore>
  bestMock?: BestScore
}

function load(): StoredData {
  try { return JSON.parse(localStorage.getItem(KEY) as string) || {} } catch { return {} }
}
function save(data: StoredData) {
  try { localStorage.setItem(KEY, JSON.stringify(data)) } catch { /* storage full/blocked — history is best-effort */ }
}

const examOf = (a: Attempt) => a.exam || DEFAULT_EXAM

export function getHistory(examId = DEFAULT_EXAM): Attempt[] {
  return (load().history || []).filter(a => examOf(a) === examId)
}

export function saveAttempt(attempt: Attempt) {
  const data = load()
  data.history = [attempt, ...(data.history || [])].slice(0, 120)
  const exam = examOf(attempt)
  data.best ||= {}
  if (data.bestMock) { data.best[DEFAULT_EXAM] ||= data.bestMock; delete data.bestMock }
  if (attempt.mode === 'full' && (!data.best[exam] || attempt.score > data.best[exam].score)) {
    data.best[exam] = { score: attempt.score, maxScore: attempt.maxScore, date: attempt.date }
  }
  save(data)
}

export function getBestMock(examId = DEFAULT_EXAM): BestScore | null {
  const data = load()
  if (data.best) return data.best[examId] || null
  return examId === DEFAULT_EXAM ? (data.bestMock || null) : null
}

export function clearHistory(examId = DEFAULT_EXAM) {
  const data = load()
  data.history = (data.history || []).filter(a => examOf(a) !== examId)
  if (data.best) delete data.best[examId]
  if (examId === DEFAULT_EXAM) delete data.bestMock
  save(data)
}

export function getTopicStats(examId = DEFAULT_EXAM): Record<string, TopicStat> {
  const stats: Record<string, TopicStat> = {}
  for (const a of getHistory(examId)) {
    if (a.mode !== 'topic' || !a.topicId) continue
    const s = (stats[a.topicId] ||= { attempts: 0, bestPct: 0, lastDate: null })
    s.attempts++
    const pct = a.maxScore ? Math.round(100 * Math.max(0, a.score) / a.maxScore) : 0
    s.bestPct = Math.max(s.bestPct, pct)
    if (!s.lastDate || a.date > s.lastDate) s.lastDate = a.date
  }
  return stats
}
