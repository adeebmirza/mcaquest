import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { session, toast } from '../session.js'
import { analyze } from '../gen/index.js'
import { saveAttempt } from '../store.js'
import { useExam } from '../examContext.js'
import { navigate } from '../App.jsx'
import { scrollToTop } from '../scroll.js'
import QuestionCard from './QuestionCard.jsx'

const fmtTime = s => {
  const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sec = s % 60
  const mm = String(m).padStart(2, '0'), ss = String(sec).padStart(2, '0')
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}

export default function TestRunner() {
  const { id: examId, exam } = useExam()
  const test = session.test
  const total = test.durationMin * 60
  const endRef = useRef(Date.now() + total * 1000)
  const submittedRef = useRef(false)
  const [remaining, setRemaining] = useState(total)
  const [answers, setAnswers] = useState(() => test.questions.map(() => null))
  const [marked, setMarked] = useState(() => new Set())
  const [visited, setVisited] = useState(() => new Set([0]))
  const [idx, setIdx] = useState(0)
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(Math.max(0, Math.round((endRef.current - Date.now()) / 1000)))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const finish = auto => {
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
    session.result = { test, answers, analysis, date, config: session.config }
    toast(auto ? 'Time up — paper auto-submitted' : 'Attempt saved')
    navigate('/results')
  }

  useEffect(() => {
    if (remaining === 0) finish(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining])

  const jump = i => {
    const n = Math.max(0, Math.min(test.questions.length - 1, i))
    setIdx(n)
    setVisited(prev => prev.has(n) ? prev : new Set(prev).add(n))
    scrollToTop()
  }

  useEffect(() => {
    const onKey = e => {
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
    const out = []
    test.questions.forEach((qq, i) => {
      if (!seen.has(qq.subject)) { seen.add(qq.subject); out.push({ subject: qq.subject, start: i }) }
    })
    return exam.EXAM.sections.map(s => out.find(o => o.subject === s.subject)).filter(Boolean)
  }, [test, exam])

  const timerCls = remaining < total * 0.1 ? 'crit' : remaining < total * 0.25 ? 'warn' : ''

  const select = i => setAnswers(prev => { const next = [...prev]; next[idx] = i; return next })
  const clear = () => setAnswers(prev => { const next = [...prev]; next[idx] = null; return next })
  const toggleMark = () => setMarked(prev => {
    const next = new Set(prev)
    next.has(idx) ? next.delete(idx) : next.add(idx)
    return next
  })

  const palCls = i => {
    let c = 'pal-btn'
    if (visited.has(i)) c += ' visited'
    if (answers[i] != null) c += ' answered'
    if (marked.has(i)) c += ' marked'
    if (i === idx) c += ' current'
    return c
  }

  return (
    <main className="page container">
      <div className="runner">
        <div className="runner-main">
          <div className="runner-top">
            <div>
              <div className="runner-title">{test.title}</div>
              <div style={{ fontSize: 12, color: 'var(--faint)', marginTop: 2 }}>
                Q{idx + 1} of {test.questions.length} · {answeredCount} answered · {test.negative ? 'negative marking on' : 'no negative marking'}
              </div>
            </div>
            <div className={`timer ${timerCls}`}>⏱ {fmtTime(remaining)}</div>
            <div className="timer-bar"><span style={{ width: `${(remaining / total) * 100}%` }} /></div>
          </div>

          {sectionStarts.length > 0 && (
            <div className="section-tabs">
              {sectionStarts.map(s => {
                const sub = exam.getSubject(s.subject)
                return (
                  <button
                    key={s.subject}
                    className={`sec-tab ${q.subject === s.subject ? 'active' : ''}`}
                    style={{ '--accent': `var(--${sub.color})` }}
                    onClick={() => jump(s.start)}
                  >{sub.icon} {sub.short}</button>
                )
              })}
            </div>
          )}

          <QuestionCard
            key={q.id}
            q={q}
            index={idx}
            mode="test"
            selected={answers[idx]}
            onSelect={select}
            hueClass={`hue-${exam.getSubject(q.subject)?.color || 'amber'}`}
          />

          <div className="runner-nav">
            <button className="btn btn-ghost" onClick={() => jump(idx - 1)} disabled={idx === 0}>← Prev</button>
            <button className="btn btn-ghost" onClick={toggleMark} style={marked.has(idx) ? { borderColor: 'var(--violet)', color: 'var(--violet)' } : undefined}>
              {marked.has(idx) ? '★ Marked' : '☆ Mark for review'}
            </button>
            <button className="btn btn-ghost" onClick={clear} disabled={answers[idx] == null}>Clear</button>
            {idx < test.questions.length - 1
              ? <button className="btn btn-primary" onClick={() => jump(idx + 1)} style={{ marginLeft: 'auto' }}>Save & Next →</button>
              : <button className="btn btn-primary" onClick={() => setConfirming(true)} style={{ marginLeft: 'auto' }}>Submit paper ✓</button>}
          </div>
        </div>

        <aside className="runner-side">
          <div className="panel">
            <div className="panel-title">Question palette</div>
            <div className="palette" style={{ maxHeight: 'min(52vh, 460px)', overflowY: 'auto', paddingRight: 4 }}>
              {test.questions.map((_, i) => (
                <motion.button
                  key={i}
                  className={palCls(i)}
                  onClick={() => jump(i)}
                  aria-label={`Question ${i + 1}`}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                >{i + 1}</motion.button>
              ))}
            </div>
            <div className="pal-legend">
              <span><i style={{ background: 'color-mix(in srgb, var(--green) 50%, transparent)' }} /> Answered</span>
              <span><i style={{ background: 'color-mix(in srgb, var(--violet) 50%, transparent)' }} /> Marked</span>
              <span><i style={{ background: 'var(--surface)', border: '1px solid var(--line-strong)' }} /> Visited</span>
              <span><i style={{ background: 'var(--surface)', border: '1px solid var(--line)' }} /> Not visited</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: 16 }} onClick={() => setConfirming(true)}>
              Submit paper
            </button>
          </div>
        </aside>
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
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            >
              <h3>Submit this paper?</h3>
              <p>Once submitted you'll see your score, section analysis and every worked solution. The timer keeps running until you confirm.</p>
              <div className="modal-stats">
                <div className="modal-stat"><div className="n" style={{ color: 'var(--green)' }}>{answeredCount}</div><div className="l">Answered</div></div>
                <div className="modal-stat"><div className="n" style={{ color: 'var(--violet)' }}>{marked.size}</div><div className="l">Marked</div></div>
                <div className="modal-stat"><div className="n" style={{ color: 'var(--muted)' }}>{unattempted}</div><div className="l">Unattempted</div></div>
              </div>
              <div className="modal-actions">
                <button className="btn btn-ghost" onClick={() => setConfirming(false)}>Keep solving</button>
                <button className="btn btn-primary" onClick={() => finish(false)}>Submit ✓</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}