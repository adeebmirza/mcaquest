import { EXAMS } from '../data/exams.ts'

const EXAM_IDS: Record<string, string> = { NIMCET: 'nimcet', CUET: 'cuet', JMI: 'jmi' }

const KEYS: Record<string, Set<string>> = {}
for (const [label, id] of Object.entries(EXAM_IDS)) {
  KEYS[label] = new Set(EXAMS[id].PYQS.map(q => `${q.year}-${q.n}`))
}

// "NIMCET 2026 Q98" / "JMI 2025 Q81, Q94, Q95" / "JMI 2024 Q66 and Q67"
const CITE = /(NIMCET|CUET|JMI) (20\d{2}) (Q\d+(?:(?:,| and) Q\d+)*)/g
const FENCE = /```[\s\S]*?```/g

export function linkifyCitations(md: string): string {
  const link = (exam: string, year: string, q: string) => {
    const id = EXAM_IDS[exam]
    const n = q.slice(1)
    if (!KEYS[exam].has(`${year}-${n}`)) return q
    return `[${q}](/${id}/pyq/${year}/#q-${n})`
  }
  const replacer = (_: string, exam: string, year: string, qs: string) =>
    `${exam} ${year} ` + qs.replace(/Q\d+/g, q => link(exam, year, q))
  // Skip fenced code blocks so example code is never rewritten.
  let out = ''
  let last = 0
  for (const m of md.matchAll(FENCE)) {
    out += md.slice(last, m.index).replace(CITE, replacer) + m[0]
    last = m.index! + m[0].length
  }
  return out + md.slice(last).replace(CITE, replacer)
}