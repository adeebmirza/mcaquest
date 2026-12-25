const KEY = 'nimcet-forge-v1'

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} }
}
function save(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)) } catch { /* storage full/blocked — history is best-effort */ }
}

const examOf = a => a.exam || 'nimcet'

export function getHistory(examId = 'nimcet') {
  return (load().history || []).filter(a => examOf(a) === examId)
}

export function saveAttempt(attempt) {
  const data = load()
  data.history = [attempt, ...(data.history || [])].slice(0, 120)
  const exam = examOf(attempt)
  data.best ||= {}
  if (data.bestMock) { data.best.nimcet ||= data.bestMock; delete data.bestMock }
  if (attempt.mode === 'full' && (!data.best[exam] || attempt.score > data.best[exam].score)) {
    data.best[exam] = { score: attempt.score, maxScore: attempt.maxScore, date: attempt.date }
  }
  save(data)
}

export function getBestMock(examId = 'nimcet') {
  const data = load()
  if (data.best) return data.best[examId] || null
  return examId === 'nimcet' ? (data.bestMock || null) : null
}

export function clearHistory(examId = 'nimcet') {
  const data = load()
  data.history = (data.history || []).filter(a => examOf(a) !== examId)
  if (data.best) delete data.best[examId]
  if (examId === 'nimcet') delete data.bestMock
  save(data)
}

export function getTopicStats(examId = 'nimcet') {
  const stats = {}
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