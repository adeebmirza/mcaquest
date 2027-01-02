export interface Passage {
  id?: string
  title: string
  text: string
}

export interface GeneratedQuestion {
  q: string
  options: string[]
  answer: number
  sol: string
  difficulty?: string
  passage?: Passage
}

export interface Question extends GeneratedQuestion {
  id?: string | number
  qid?: string
  year?: number
  n?: number
  subject?: string
  topic?: string
  topicName?: string
  src?: 'paper' | 'verified' | 'memory'
  dropped?: boolean
  flag?: string
  img?: string
  marks?: number
  neg?: number
}

export interface PyqQuestion extends Question {
  id: string
  year: number
  n: number
  subject: string
  topic: string
  src: 'paper' | 'verified' | 'memory'
}

export type TestQuestion = Question & { id: number; subject: string }

export interface Topic {
  id: string
  name: string
}

export interface Chapter {
  id: string
  name: string
  topics: Topic[]
}

export interface Subject {
  id: string
  name: string
  short: string
  icon: string
  color: string
  questions: number
  marks: number
  negative: number
  weight: string
  blurb: string
  chapters: Chapter[]
}

export interface ChapterWithSubject extends Chapter {
  subject: Subject
}

export interface TopicWithContext extends Topic {
  chapter: Chapter
  subject: Subject
}

export interface ExamSection {
  subject: string
  q: number
  marks: number
  total: number
  neg: number
}

export interface ExamMeta {
  name: string
  fullName: string
  shortName: string
  totalQuestions: number
  totalMarks: number
  durationMin: number
  negativePct: number
  examDate: string
  dateLabel: string
  heroDate: string
  conducting: string
  mode: string
  qUnit: string
  qUnitShort: string
  markingLabel: string
  negativeRule: string
  seatLine: string
  patternNote: string
  pyqNote: string
  pyqPaperNotice?: string
  pyqDuration?: Record<number, number>
  sections: ExamSection[]
}

export interface WeightInfo {
  /** Share of total exam marks, 0–100, measured across archived PYQ papers */
  pct: number
  /** Average questions per paper across archived years */
  perPaper: number
  /** Total PYQs mapped to this area */
  count: number
}

export interface ExamBundle {
  id: string
  shortName: string
  EXAM: ExamMeta
  SUBJECTS: Subject[]
  PYQS: PyqQuestion[]
  PYQ_YEARS: number[]
  yearsLabel: string
  chapterCount: number
  topicCount: number
  getSubject(id: string): Subject | undefined
  getTopic(id: string): TopicWithContext | undefined
  getChapter(id: string): ChapterWithSubject | undefined
  allTopics(): TopicWithContext[]
  topicsOfSubject(sid: string): TopicWithContext[]
  topicsOfChapter(cid: string): TopicWithContext[]
  pyqsOfYear(year: number | string, subject?: string): PyqQuestion[]
  pyqsOfTopic(topic: string): PyqQuestion[]
  pyqsOfSubject(subject: string): PyqQuestion[]
  chapterWeight(cid: string): WeightInfo
  topicWeight(tid: string): WeightInfo
  subjectWeight(sid: string): WeightInfo
  maxChapterPct: number
}

export type TestMode = 'topic' | 'chapter' | 'subject' | 'full' | 'pyq'

export interface TestConfig {
  exam?: string
  mode: TestMode
  id?: string
  count: number
  seed?: number
  year?: number
  pyqSubject?: string
  negative?: boolean
}

export interface Test {
  exam: string
  title: string
  mode: TestMode
  durationMin: number
  negative: boolean
  questions: TestQuestion[]
}

export interface Attempt {
  exam?: string
  mode: TestMode
  title: string
  score: number
  maxScore: number
  correct: number
  wrong: number
  skipped: number
  accuracy: number
  date: number
  topicId?: string
}

export interface BestScore {
  score: number
  maxScore: number
  date: number
}

export interface TopicStat {
  attempts: number
  bestPct: number
  lastDate: number | null
}

export interface SectionAnalysis {
  subject: string
  total: number
  correct: number
  wrong: number
  skipped: number
  score: number
  maxScore: number
}

export interface Analysis {
  score: number
  maxScore: number
  correct: number
  wrong: number
  skipped: number
  attempted: number
  accuracy: number
  sections: SectionAnalysis[]
}

export interface TestResult {
  test: Test
  answers: (number | null)[]
  analysis: Analysis
  date: number
  config: TestConfig | null
}

export type RNG = () => number

export type Generator = (rng: RNG) => GeneratedQuestion | null | undefined

export type McqRow = [q: string, correct: string, w1: string, w2: string, w3: string, sol: string]
export type VocabRow = [word: string, answer: string, wrongs: string[], gloss: string]
export type IdiomRow = [idiom: string, meaning: string, wrongs: string[], note: string]
export type OneWordRow = [phrase: string, word: string, wrongs: string[], gloss: string]
export type SpellingRow = [word: string, wrongs: string[], note: string]
export type FillBlankRow = [q: string, answer: string, wrongs: string[], sol: string]
export type ErrorSpottingRow = [a: string, b: string, c: string, label: string, sol: string]
export type SentenceImprovementRow = [sentence: string, answer: string, wrongs: string[], sol: string]
export type ParajumbleRow = [p: string, q: string, r: string, s: string, order: string, wrongs: string[], sol: string]

export interface PassageEntry {
  id: string
  title: string
  text: string
  qs: FillBlankRow[]
}

export type CuratedBank = Record<string, McqRow[]>

export interface PageSeo {
  title: string
  description: string
  path: string
  robots: string
  jsonld: Record<string, unknown>[]
  ogType?: 'website' | 'article'
}

export interface SeoRequest {
  kind: 'hub' | 'home' | 'syllabus' | 'admissions' | 'subjects' | 'subject' | 'topic' | 'notes' | 'notes-index' | 'pyq' | 'setup' | 'other'
  exam?: ExamBundle
  year?: number
  subject?: Subject
  topic?: TopicWithContext
}
