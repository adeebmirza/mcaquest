import { DEFAULT_EXAM, EXAMS } from './data/exams.js'

export const navigate = path => { location.hash = path }

export function parseHash(hash = location.hash) {
  const h = hash.replace(/^#/, '') || '/'
  const [path, qs] = h.split('?')
  let parts = path.split('/').filter(Boolean)
  let examId = DEFAULT_EXAM
  let prefixed = false
  if (EXAMS[parts[0]]) {
    examId = parts[0]
    parts = parts.slice(1)
    prefixed = true
  }
  return { examId, prefixed, parts, query: new URLSearchParams(qs || ''), path }
}

export const makeHref = examId => path => {
  if (examId === DEFAULT_EXAM) return path === '/' ? `#/${DEFAULT_EXAM}` : `#${path}`
  return `#/${examId}${path === '/' ? '' : path}`
}
