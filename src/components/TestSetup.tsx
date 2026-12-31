import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useExam } from '../examContext.ts'
import { buildTest, topicCapacity } from '../gen/index.ts'
import { marksFor, questionMarks, testDuration } from '../testRules.ts'
import { session, toast } from '../session.ts'
import { navigate } from '../router.ts'
import { TEXT } from '../constants/text.ts'
import type { PyqQuestion, Subject, TestMode } from '../types.ts'

interface SetupInfo {
  title: string
  sub: string
  hue: string
  max?: number
  presets?: number[]
  def?: number
  fixed?: number
  year?: number
  pool?: PyqQuestion[]
  subjects: Subject[]
}

export default function TestSetup({ mode, id }: { mode: TestMode; id?: string }) {
  const { id: examId, exam, href } = useExam()
  const { EXAM, SUBJECTS } = exam
  const [negative, setNegative] = useState(true)
  const [pyqSubject, setPyqSubject] = useState('all')
  const [starting, setStarting] = useState(false)

  const info = useMemo((): SetupInfo | null => {
    const cap = (q: number) => Math.min(q, EXAM.totalQuestions)
    if (mode === 'topic') {
      const t = exam.getTopic(id!)
      if (!t) return null
      const c = topicCapacity(examId, id!)
      return { title: t.name, sub: TEXT.setup.topicSubtitle(t), hue: t.subject.color, max: cap(c), presets: [10, 20, 30, 50].filter(n => n <= c), def: Math.min(20, c), subjects: [t.subject] }
    }
    if (mode === 'chapter') {
      const c = exam.getChapter(id!)
      if (!c) return null
      const q = c.topics.reduce((n, t) => n + topicCapacity(examId, t.id), 0)
      return { title: c.name, sub: TEXT.setup.chapterSubtitle(c, c.topics.length), hue: c.subject.color, max: cap(q), presets: [25, 50, 100].filter(n => n <= q), def: Math.min(25, q), subjects: [c.subject] }
    }
    if (mode === 'subject') {
      const s = exam.getSubject(id!)
      if (!s) return null
      const q = exam.topicsOfSubject(id!).reduce((n, t) => n + topicCapacity(examId, t.id), 0)
      return { title: TEXT.setup.subjectTitle(s.name), sub: TEXT.setup.subjectSubtitle(s.chapters.length), hue: s.color, max: cap(q), presets: [25, 50, 100].filter(n => n <= q), def: Math.min(50, q), subjects: [s] }
    }
    if (mode === 'full') {
      return { title: TEXT.setup.fullTitle(exam.shortName), sub: TEXT.setup.fullSubtitle(EXAM.totalQuestions, EXAM.durationMin, EXAM.totalMarks), hue: 'amber', fixed: EXAM.totalQuestions, subjects: SUBJECTS }
    }
    if (mode === 'pyq') {
      const year = Number(id)
      const pool = exam.pyqsOfYear(year)
      if (!pool.length) return null
      return { title: TEXT.setup.pyqTitle(exam.shortName, year), sub: TEXT.setup.pyqSubtitle(pool.length), hue: 'violet', year, pool, subjects: SUBJECTS }
    }
    return null
  }, [exam, examId, mode, id])

  const [count, setCount] = useState(() => info?.def ?? 20)

  // For PYQ papers, reflect the year's actual per-subject scheme (e.g. NIMCET 2022 English +3/−0.75).
  const pyqMarks = useMemo(() => {
    if (mode !== 'pyq' || !info?.pool) return {}
    const m: Record<string, { marks: number; neg: number; q: number }> = {}
    for (const p of info.pool) {
      if (!m[p.subject]) m[p.subject] = { ...questionMarks(examId, p), q: 0 }
      m[p.subject].q++
    }
    return m
  }, [mode, info, examId])

  if (!info) return (
    <main className="page container">
      <div className="empty"><div className="big">{TEXT.icons.empty}</div>{TEXT.setup.unknownTarget} <a href={href('/subjects')} style={{ color: 'var(--amber)' }}>{TEXT.setup.pickSubject}</a> {TEXT.setup.or} <a href={href('/setup/full')} style={{ color: 'var(--amber)' }}>{TEXT.setup.takeFullMock}</a></div>
    </main>
  )

  const pyqCount = mode === 'pyq' ? exam.pyqsOfYear(Number(id), pyqSubject).length : 0
  const finalCount = mode === 'full' ? EXAM.totalQuestions : mode === 'pyq' ? pyqCount : count
  const durationMin = testDuration(examId, { mode, year: Number(id), pyqSubject }, finalCount)

  const clamp = (n: number) => Math.max(5, Math.min(info.max ?? EXAM.totalQuestions, n))

  const start = () => {
    if (finalCount < 1) { toast(TEXT.setup.noQuestions); return }
    setStarting(true)
    setTimeout(() => {
      const config = { exam: examId, mode, id, count: finalCount, negative, seed: Math.floor(Math.random() * 1e9), year: mode === 'pyq' ? Number(id) : undefined, pyqSubject: mode === 'pyq' ? pyqSubject : undefined }
      const test = buildTest(config)
      if (!test.questions.length) { setStarting(false); toast(TEXT.setup.buildFailed); return }
      session.test = test
      session.config = config
      navigate('/test')
    }, 80)
  }

  return (
    <main className={`page container hue-${info.hue}`}>
      <div className="crumbs rise"><a href={href('/')}>{TEXT.common.home}</a> <span>/</span> <span>{TEXT.setup.title}</span></div>
      <h1 className="page-title rise d1">{info.title}</h1>
      <p className="page-sub rise d2">{info.sub}</p>

      <div className="setup-grid rise d3" style={{ marginTop: 28 }}>
        <div className="panel">
          <div className="panel-title">{TEXT.setup.configure}</div>

          {mode !== 'full' && mode !== 'pyq' && (
            <>
              <div className="setup-row">
                <div>
                  <div className="setup-label">{TEXT.setup.questions}</div>
                  <div className="setup-hint">{TEXT.setup.available(info.max!)}</div>
                </div>
                <div className="stepper">
                  <button onClick={() => setCount(c => clamp(c - 5))} aria-label={TEXT.setup.fewer}>{TEXT.icons.minus}</button>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={count}
                      className="val"
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    >{count}</motion.span>
                  </AnimatePresence>
                  <button onClick={() => setCount(c => clamp(c + 5))} aria-label={TEXT.setup.more}>{TEXT.icons.plus}</button>
                </div>
              </div>
              <div className="setup-row">
                <div className="setup-label">{TEXT.setup.quickPresets}</div>
                <div className="preset-row">
                  {info.presets!.map(n => (
                    <button key={n} className={`preset ${count === n ? 'active' : ''}`} onClick={() => setCount(n)}>{TEXT.common.questionShort(n)}</button>
                  ))}
                  <button className={`preset ${count === info.max! ? 'active' : ''}`} onClick={() => setCount(info.max!)}>{TEXT.setup.maximum(info.max!)}</button>
                </div>
              </div>
            </>
          )}

          {mode === 'pyq' && (
            <div className="setup-row">
              <div>
                <div className="setup-label">{TEXT.setup.subjectFilter}</div>
                <div className="setup-hint">{TEXT.setup.subjectSelection(pyqCount)}</div>
              </div>
              <select className="select" value={pyqSubject} onChange={e => setPyqSubject(e.target.value)}>
                <option value="all">{TEXT.setup.fullPaperOption(info.pool!.length)}</option>
                {SUBJECTS.map(s => {
                  const n = info.pool!.filter(p => p.subject === s.id).length
                  return n > 0 ? <option key={s.id} value={s.id}>{TEXT.setup.subjectOption(s.name, n)}</option> : null
                })}
              </select>
            </div>
          )}

          {mode === 'full' && (
            <div className="setup-row">
              <div>
                <div className="setup-label">{TEXT.setup.fixedFormat}</div>
                <div className="setup-hint">{TEXT.setup.sectionSummary(EXAM.sections.map(section => ({ short: exam.getSubject(section.subject)!.short, q: section.q })))}</div>
              </div>
              <span className="chip accent">{TEXT.setup.formatSummary(EXAM.totalQuestions, EXAM.totalMarks)}</span>
            </div>
          )}

          <div className="setup-row">
            <div>
              <div className="setup-label">{TEXT.setup.negativeMarking}</div>
              <div className="setup-hint">{EXAM.negativeRule}</div>
            </div>
            <button className={`toggle ${negative ? 'on' : ''}`} role="switch" aria-checked={negative} aria-label={TEXT.setup.negativeMarking} onClick={() => setNegative(n => !n)} />
          </div>

          <div className="setup-row">
            <div>
              <div className="setup-label">{TEXT.setup.timeLimit}</div>
              <div className="setup-hint">{TEXT.setup.autoSubmit}</div>
            </div>
            <span className="chip accent" style={{ fontFamily: 'var(--font-mono)' }}>{TEXT.common.minutes(durationMin)}</span>
          </div>
        </div>

        <div className="panel">
          <div className="panel-title">{TEXT.setup.whatYouFace}</div>
          <div style={{ display: 'grid', gap: 10 }}>
            {info.subjects.map(s => {
              const mk = mode === 'pyq' ? (pyqMarks[s.id] ?? { ...marksFor(examId, s.id), q: 0 }) : { ...marksFor(examId, s.id), q: s.questions }
              return (
                <div key={s.id} className={`hist-row hue-${s.color}`} style={{ marginBottom: 0 }}>
                  <span style={{ color: `var(--${s.color})`, fontSize: 18 }}>{s.icon}</span>
                  <div>
                    <div className="hist-title">{s.name}</div>
                    <div className="hist-date">{TEXT.setup.marksPerQuestion(mk.marks, negative ? mk.neg : 0)}</div>
                  </div>
                  {(mode === 'full' || mode === 'pyq') && <span className="hist-score">{TEXT.common.questionShort(mk.q)}</span>}
                </div>
              )
            })}
          </div>
          <div className="notice" style={{ marginBottom: 0 }}>
            <span className="ico">{TEXT.icons.timer}</span>
            <span>{TEXT.setup.paperNotice(finalCount, durationMin)}</span>
          </div>
          <motion.button
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginTop: 16 }}
            onClick={start}
            disabled={starting || finalCount < 1}
            whileTap={{ scale: 0.98 }}
          >
            {starting ? TEXT.setup.building : TEXT.setup.start(finalCount)}
          </motion.button>
        </div>
      </div>
    </main>
  )
}
