const KEY = 'nimcet-forge-v1'

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} }
}
function save(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)) } catch { /* storage full/blocked — history is best-effort */ }
}

export function getHistory() {
  return load().history || []
}

export function saveAttempt(attempt) {
  const data = load()
  data.history = [attempt, ...(data.history || [])].slice(0, 60)
  if (attempt.mode === 'full' && (!data.bestMock || attempt.score > data.bestMock.score)) {
    data.bestMock = { score: attempt.score, maxScore: attempt.maxScore, date: attempt.date }
  }
  save(data)
}

export function getBestMock() {
  return load().bestMock || null
}

export function clearHistory() {
  const data = load()
  data.history = []
  data.bestMock = null
  save(data)
}

export function getTopicStats() {
  const stats = {}
  for (const a of getHistory()) {
    if (a.mode !== 'topic' || !a.topicId) continue
    const s = (stats[a.topicId] ||= { attempts: 0, bestPct: 0, lastDate: null })
    s.attempts++
    const pct = a.maxScore ? Math.round(100 * Math.max(0, a.score) / a.maxScore) : 0
    s.bestPct = Math.max(s.bestPct, pct)
    if (!s.lastDate || a.date > s.lastDate) s.lastDate = a.date
  }
  return stats
}