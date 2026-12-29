// Exam registry: each bundle carries its own syllabus, PYQs and lookup helpers.
import { SUBJECTS, EXAM, PYQ_YEARS } from './syllabus.js'
import { PYQS } from './pyq.js'
import { CUET_SUBJECTS, CUET_EXAM, CUET_PYQ_YEARS } from './cuetSyllabus.js'
import { CUET_PYQS } from './cuetPyq.js'
import { JMI_SUBJECTS, JMI_EXAM, JMI_PYQ_YEARS } from './jmiSyllabus.js'
import { JMI_PYQS } from './jmiPyq.js'

function makeBundle(id, SUBJECTS, EXAM, PYQS, PYQ_YEARS) {
  const subjectIndex = Object.fromEntries(SUBJECTS.map(s => [s.id, s]))
  const topicIndex = {}
  const chapterIndex = {}
  for (const s of SUBJECTS) {
    for (const c of s.chapters) {
      chapterIndex[c.id] = { ...c, subject: s }
      for (const t of c.topics) topicIndex[t.id] = { ...t, chapter: c, subject: s }
    }
  }
  const getSubject = sid => subjectIndex[sid]
  const getTopic = tid => topicIndex[tid]
  const getChapter = cid => chapterIndex[cid]
  const allTopics = () => Object.values(topicIndex)
  const yearsLabel = `${Math.min(...PYQ_YEARS)}–${Math.max(...PYQ_YEARS)}`
  return {
    id,
    shortName: EXAM.shortName,
    EXAM, SUBJECTS, PYQS, PYQ_YEARS, yearsLabel,
    chapterCount: Object.keys(chapterIndex).length,
    topicCount: Object.keys(topicIndex).length,
    getSubject, getTopic, getChapter, allTopics,
    topicsOfSubject: sid => allTopics().filter(t => t.subject.id === sid),
    topicsOfChapter: cid => (chapterIndex[cid]?.topics || []).map(t => topicIndex[t.id]),
    pyqsOfYear: (year, subject = 'all') => PYQS.filter(p => p.year === Number(year) && (subject === 'all' || p.subject === subject)),
    pyqsOfTopic: t => PYQS.filter(p => p.topic === t),
    pyqsOfSubject: s => PYQS.filter(p => p.subject === s)
  }
}

export const DEFAULT_EXAM = 'nimcet'

export const EXAMS = {
  nimcet: makeBundle('nimcet', SUBJECTS, EXAM, PYQS, PYQ_YEARS),
  cuet: makeBundle('cuet', CUET_SUBJECTS, CUET_EXAM, CUET_PYQS, CUET_PYQ_YEARS),
  jmi: makeBundle('jmi', JMI_SUBJECTS, JMI_EXAM, JMI_PYQS, JMI_PYQ_YEARS)
}

export const getExam = id => EXAMS[id] || EXAMS[DEFAULT_EXAM]