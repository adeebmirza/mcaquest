// Exam registry: each bundle carries its own syllabus, PYQs and lookup helpers.
import type { ChapterWithSubject, ExamBundle, ExamMeta, PyqQuestion, Subject, TopicWithContext } from '../types.ts'
import { SUBJECTS, EXAM, PYQ_YEARS } from './syllabus.ts'
import { PYQS } from './pyq.ts'
import { CUET_SUBJECTS, CUET_EXAM, CUET_PYQ_YEARS } from './cuetSyllabus.ts'
import { CUET_PYQS } from './cuetPyq.ts'
import { JMI_SUBJECTS, JMI_EXAM, JMI_PYQ_YEARS } from './jmiSyllabus.ts'
import { JMI_PYQS } from './jmiPyq.ts'

function makeBundle(id: string, SUBJECTS: Subject[], EXAM: ExamMeta, PYQS: PyqQuestion[], PYQ_YEARS: number[]): ExamBundle {
  const subjectIndex: Record<string, Subject> = Object.fromEntries(SUBJECTS.map(s => [s.id, s]))
  const topicIndex: Record<string, TopicWithContext> = {}
  const chapterIndex: Record<string, ChapterWithSubject> = {}
  for (const s of SUBJECTS) {
    for (const c of s.chapters) {
      chapterIndex[c.id] = { ...c, subject: s }
      for (const t of c.topics) topicIndex[t.id] = { ...t, chapter: c, subject: s }
    }
  }
  const getSubject = (sid: string) => subjectIndex[sid]
  const getTopic = (tid: string) => topicIndex[tid]
  const getChapter = (cid: string) => chapterIndex[cid]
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

export const EXAMS: Record<string, ExamBundle> = {
  nimcet: makeBundle('nimcet', SUBJECTS, EXAM, PYQS, PYQ_YEARS),
  cuet: makeBundle('cuet', CUET_SUBJECTS, CUET_EXAM, CUET_PYQS, CUET_PYQ_YEARS),
  jmi: makeBundle('jmi', JMI_SUBJECTS, JMI_EXAM, JMI_PYQS, JMI_PYQ_YEARS)
}

export const getExam = (id: string): ExamBundle => EXAMS[id] || EXAMS[DEFAULT_EXAM]
