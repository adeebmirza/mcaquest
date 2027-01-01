import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { session, toast, saveProgress, loadProgress, saveResult } from '../session.ts'
import { analyze, questionMarks } from '../testRules.ts'
import { formatTime } from '../format.ts'
import { saveAttempt } from '../store.ts'
import { useExam } from '../examContext.ts'
import { navigate } from '../router.ts'
import { scrollToTop } from '../scroll.ts'
import QuestionCard from './QuestionCard.tsx'
import { TEXT } from '../constants/text.ts'
import type { CSSProperties } from 'react'

const PALETTE_STATUSES = Object.entries(TEXT.runner.paletteStatuses)
const STATUS_LABELS = TEXT.runner.paletteStatuses

export default function TestRunner() {
  const { id: examId, exam } = useExam()
  const test = session.test!
  const total = test.durationMin * 60
  // Restore answers, position and the running clock saved before a refresh.
  const [saved] = useState(() => loadProgress())
  const endRef = useRef(saved?.endAt ?? Date.now() + total * 1000)
  const submittedRef = useRef(false)
  const [remaining, setRemaining] = useState(() => Math.max(0, Math.round((endRef.current - Date.now()) / 1000)))
  const [answers, setAnswers] = useState<(number | null)[]>(() => saved?.answers ?? test.questions.map(() => null))
  const [marked, setMarked] = useState(() => new Set<number>(saved?.marked ?? []))
  const [visited, setVisited] = useState(() => new Set<number>(saved?.visited ?? [0]))
  const [idx, setIdx] = useState(() => Math.max(0, Math.min(test.questions.length - 1, saved?.idx ?? 0)))
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(Math.max(0, Math.round((endRef.current - Date.now()) / 1000)))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (submittedRef.current) return
    saveProgress({ answers, marked: [...marked], visited: [...visited], idx, endAt: endRef.current })
  }, [answers, marked, visited, idx])

  const finish = (auto: boolean) => {
    if (submittedRef.current) return
    submittedRef.current = true
    const analysis = analyze(test, answers)
    const date = Date.now()
    saveAttempt({
      exam: examId,
      mode: test.mode, title: test.title, score: analysis.score, maxScore: analysis.maxScore,
      correct: analysis.correct, wrong: analysis.wrong, skipped: analysis.skipped,
      accuracy: analysis.accuracy, date,
      topicId: test.mode === 'topic' ? session.config?.id : undefined
    })
    saveResult({ test, answers, analysis, date, config: session.config })
    toast(auto ? TEXT.runner.autoSubmitted : TEXT.runner.attemptSaved)
    navigate('/results')
  }

  useEffect(() => {
    if (remaining === 0) finish(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining])

  const jump = (i: number) => {
    const n = Math.max(0, Math.min(test.questions.length - 1, i))
    setIdx(n)
    setVisited(prev => prev.has(n) ? prev : new Set(prev).add(n))
    scrollToTop()
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (confirming) return
      if (e.key === 'ArrowRight') jump(idx + 1)
      else if (e.key === 'ArrowLeft') jump(idx - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, confirming])

  const q = test.questions[idx]
  const answeredCount = answers.filter(a => a != null).length
  const unattempted = test.questions.length - answeredCount

  const sectionStarts = useMemo(() => {
    if (test.mode !== 'full') return []
    const seen = new Set()
    const out: { subject: string; start: number }[] = []
    test.questions.forEach((qq, i) => {
      if (!seen.has(qq.subject)) { seen.add(qq.subject); out.push({ subject: qq.subject, start: i }) }
    })
    return exam.EXAM.sections.map(s => out.find(o => o.subject === s.subject)).filter((s): s is { subject: string; start: number } => Boolean(s))
  }, [test, exam])

  const timerCls = remaining < total * 0.1 ? 'crit' : remaining < total * 0.25 ? 'warn' : ''

  const select = (i: number) => setAnswers(prev => { const next = [...prev]; next[idx] = i; return next })
  const clear = () => setAnswers(prev => { const next = [...prev]; next[idx] = null; return next })
  const toggleMarkAndNext = () => {
    setMarked(prev => {
      const next = new Set(prev)
      next.has(idx) ? next.delete(idx) : next.add(idx)
      return next
    })
    if (idx < test.questions.length - 1) jump(idx + 1)
  }

  const paletteStatus = (i: number) => {
    if (marked.has(i)) return answers[i] != null ? 'answered-marked' : 'marked'
    if (answers[i] != null) return 'answered'
    return visited.has(i) ? 'not-answered' : 'not-visited'
  }

  const statusCounts = Object.fromEntries(PALETTE_STATUSES.map(([status]) => [status, 0]))
  test.questions.forEach((_, i) => { statusCounts[paletteStatus(i)] += 1 })
  const currentMarks = questionMarks(examId, q)

  const palCls = (i: number) => {
    let c = `pal-btn ${paletteStatus(i)}`
    if (i === idx) c += ' current'
    return c
  }

  return (
    <main className="exam-page">
      <div className="exam-console">
        <header className="exam-banner">
          <button className="exam-exit-btn" onClick={() => navigate(`/${examId}`)}>{TEXT.icons.back} <span>{TEXT.runner.back}</span></button>
          <div className="exam-identity">
            <img className="exam-logo" src={TEXT.brand.logo} alt={TEXT.brand.logoAlt} />
            <div>
              <div className="exam-name">{exam.EXAM.name}</div>
              <div className="exam-session">{test.title}<span>{TEXT.runner.practiceSimulation}</span></div>
            </div>
          </div>
          <div className="exam-banner-meta">
            <span>{TEXT.runner.questions(test.questions.length)}</span>
            <span>{TEXT.runner.minutes(test.durationMin)}</span>
          </div>
          <div className="exam-header-actions">
            <div className={`exam-timer timer ${timerCls}`} role="timer" aria-live="off">
              <span>{TEXT.runner.timeLeft}</span>
              <strong>{formatTime(remaining)}</strong>
              <div className="timer-bar"><span style={{ width: `${(remaining / total) * 100}%` }} /></div>
            </div>
            <button className="btn btn-primary exam-submit-btn" onClick={() => setConfirming(true)}>{TEXT.runner.submitPaper}</button>
          </div>
        </header>

        {sectionStarts.length > 0 && (
          <div className="section-tabs" aria-label={TEXT.runner.examSections}>
            {sectionStarts.map(s => {
              const sub = exam.getSubject(s.subject)!
              return (
                <button
                  key={s.subject}
                  className={`sec-tab ${q.subject === s.subject ? 'active' : ''}`}
                  style={{ '--accent': `var(--${sub.color})` } as CSSProperties}
                  onClick={() => jump(s.start)}
                  aria-pressed={q.subject === s.subject}
                >{sub.icon} {sub.short}</button>
              )
            })}
          </div>
        )}

        <div className="runner">
          <section className="runner-main" aria-label={TEXT.runner.questionArea}>
            <div className="exam-question-shell">
              <div className="question-toolbar">
                <div>
                  <div className="question-number">{TEXT.runner.questionNumber(idx + 1)}</div>
                  <div className="question-type">{TEXT.runner.questionType}</div>
                </div>
                <div className="question-marking">
                  <span className="mark-positive">{TEXT.common.positiveMarks(currentMarks.marks)}<small>{TEXT.runner.correctAnswer}</small></span>
                  <span className="mark-negative">{TEXT.common.negativeMarks(test.negative ? currentMarks.neg : 0)}<small>{TEXT.runner.incorrectAnswer}</small></span>
                </div>
              </div>
              <div className="exam-question">
                <QuestionCard
                  key={q.id}
                  q={q}
                  index={idx}
                  mode="test"
                  selected={answers[idx]}
                  onSelect={select}
                  hueClass={`hue-${exam.getSubject(q.subject)?.color || 'amber'}`}
                />
              </div>
            </div>

            <div className="runner-nav">
              <button className="btn exam-clear-btn" onClick={() => jump(idx - 1)} disabled={idx === 0}>{TEXT.runner.previous}</button>
              <button className="btn exam-clear-btn" onClick={clear} disabled={answers[idx] == null}>{TEXT.runner.clearResponse}</button>
              <button
                className={`btn exam-review-btn ${marked.has(idx) ? 'active' : ''}`}
                onClick={toggleMarkAndNext}
                aria-pressed={marked.has(idx)}
              >
                {TEXT.runner.markForReview(marked.has(idx), idx < test.questions.length - 1)}
              </button>
              {idx < test.questions.length - 1
                ? <button className="btn btn-primary exam-save-btn" onClick={() => jump(idx + 1)}>{TEXT.runner.saveNext}</button>
                : <button className="btn btn-primary exam-save-btn" onClick={() => setConfirming(true)}>{TEXT.runner.submitPaper}</button>}
            </div>
          </section>

          <aside className="runner-side" aria-label={TEXT.runner.questionNavigation}>
            <div className="panel">
              <div className="candidate-card">
                <span className="candidate-avatar">{TEXT.runner.candidateAvatar}</span>
                <div><strong>{TEXT.runner.candidateName}</strong><span>{TEXT.runner.candidateSession}</span></div>
              </div>
              <div className="palette-heading">
                <div className="panel-title">{TEXT.runner.paletteTitle}</div>
                <span>{TEXT.runner.answeredProgress(answeredCount, test.questions.length)}</span>
              </div>
              <div
                className="palette"
                data-lenis-prevent
                style={{ maxHeight: 'min(48vh, 430px)', overflowY: 'auto', overscrollBehavior: 'contain' }}
              >
                {test.questions.map((_, i) => (
                  <motion.button
                    key={i}
                    className={palCls(i)}
                    onClick={() => jump(i)}
                    aria-label={TEXT.runner.paletteQuestion(i + 1, STATUS_LABELS[paletteStatus(i)])}
                    aria-current={i === idx ? 'step' : undefined}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                  >{i + 1}</motion.button>
                ))}
              </div>
              <div className="pal-legend">
                {PALETTE_STATUSES.map(([status, label]) => (
                  <div className="pal-legend-row" key={status}>
                    <i className={`pal-status-icon ${status}`}>{statusCounts[status]}</i>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
              <div className="pal-note">{TEXT.runner.paletteNote}</div>
            </div>
          </aside>
        </div>
      </div>

      <AnimatePresence>
        {confirming && (
          <motion.div
            className="modal-scrim"
            onClick={() => setConfirming(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="modal"
              data-lenis-prevent
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            >
              <h3>{TEXT.runner.submitTitle}</h3>
              <p>{TEXT.runner.submitDescription}</p>
              <div className="modal-stats">
                <div className="modal-stat"><div className="n" style={{ color: 'var(--green)' }}>{answeredCount}</div><div className="l">{TEXT.runner.paletteStatuses.answered}</div></div>
                <div className="modal-stat"><div className="n" style={{ color: 'var(--violet)' }}>{marked.size}</div><div className="l">{TEXT.runner.marked}</div></div>
                <div className="modal-stat"><div className="n" style={{ color: 'var(--muted)' }}>{unattempted}</div><div className="l">{TEXT.runner.unattempted}</div></div>
              </div>
              <div className="modal-actions">
                <button className="btn btn-ghost" onClick={() => setConfirming(false)}>{TEXT.runner.keepSolving}</button>
                <button className="btn btn-primary" onClick={() => finish(false)}>{TEXT.runner.submit}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
