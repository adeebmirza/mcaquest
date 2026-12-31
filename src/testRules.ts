import { DEFAULT_EXAM, getExam } from './data/exams.ts'
import type { Analysis, Question, SectionAnalysis, Test, TestMode } from './types.ts'

interface DurationConfig {
  mode: TestMode
  count?: number
  year?: number
  pyqSubject?: string
}

export function testDuration(examId: string, config: DurationConfig, questionCount = config.count ?? 0): number {
  const { EXAM } = getExam(examId)
  if (config.mode === 'full') return EXAM.durationMin
  if (config.mode === 'pyq') {
    const fullPaper = !config.pyqSubject || config.pyqSubject === 'all'
    if (fullPaper) return EXAM.pyqDuration?.[Number(config.year)] ?? EXAM.durationMin
    return Math.max(10, Math.round(questionCount * 1.5))
  }
  const minimum = config.mode === 'topic' ? 5 : config.mode === 'chapter' ? 8 : 10
  return Math.max(minimum, Math.round(questionCount * 1.2))
}

export const marksFor = (examId: string, subjectId: string) => {
  const subject = getExam(examId).getSubject(subjectId)
  return { marks: subject?.marks ?? 4, neg: subject?.negative ?? 1 }
}

export const questionMarks = (examId: string, question: Question) => {
  const base = marksFor(examId, question.subject!)
  return { marks: question.marks ?? base.marks, neg: question.neg ?? base.neg }
}

export const isCorrect = (question: Question, selected: number | null | undefined) => selected != null && (selected === question.answer ||
  (question.options && question.options[selected] != null && question.options[selected] === question.options[question.answer]))

export const questionOutcome = (question: Question, selected: number | null | undefined) => {
  if (question.dropped) return 'correct'
  if (selected == null) return 'skipped'
  return isCorrect(question, selected) ? 'correct' : 'wrong'
}

export function analyze(test: Test, answers: (number | null)[]): Analysis {
  const examId = test.exam || DEFAULT_EXAM
  const sections: Record<string, SectionAnalysis> = {}
  let score = 0, correct = 0, wrong = 0, skipped = 0
  test.questions.forEach((question, i) => {
    const selected = answers[i]
    const outcome = questionOutcome(question, selected)
    const { marks, neg } = questionMarks(examId, question)
    const section = (sections[question.subject] ||= {
      subject: question.subject, total: 0, correct: 0, wrong: 0, skipped: 0, score: 0, maxScore: 0
    })
    section.total++
    section.maxScore += marks
    if (outcome === 'skipped') {
      skipped++
      section.skipped++
    } else if (outcome === 'correct') {
      correct++
      section.correct++
      score += marks
      section.score += marks
    } else {
      wrong++
      section.wrong++
      if (test.negative) {
        score -= neg
        section.score -= neg
      }
    }
  })
  const attempted = correct + wrong
  const maxScore = test.questions.reduce((sum, question) => sum + questionMarks(examId, question).marks, 0)
  return {
    score, maxScore, correct, wrong, skipped, attempted,
    accuracy: attempted ? Math.round(100 * correct / attempted) : 0,
    sections: Object.values(sections)
  }
}
