import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useExam } from '../examContext.js'
import { buildTest, topicCapacity } from '../gen/index.js'
import { session, toast } from '../session.js'
import { navigate } from '../App.jsx'

export default function TestSetup({ mode, id }) {
  const { id: examId, exam, href } = useExam()
  const { EXAM, SUBJECTS } = exam
  const [negative, setNegative] = useState(true)
  const [pyqSubject, setPyqSubject] = useState('all')
  const [starting, setStarting] = useState(false)

  const info = useMemo(() => {
    const cap = q => Math.min(q, EXAM.totalQuestions)
    if (mode === 'topic') {
      const t = exam.getTopic(id)
      if (!t) return null
      const c = topicCapacity(examId, id)
      return { title: t.name, sub: `${t.chapter.name} · ${t.subject.name}`, hue: t.subject.color, max: cap(c), presets: [10, 20, 30, 50].filter(n => n <= c), def: Math.min(20, c), subjects: [t.subject] }
    }
    if (mode === 'chapter') {
      const c = exam.getChapter(id)
      if (!c) return null
      const q = c.topics.reduce((n, t) => n + topicCapacity(examId, t.id), 0)
      return { title: c.name, sub: `${c.subject.name} · ${c.topics.length} topics`, hue: c.subject.color, max: cap(q), presets: [25, 50, 100].filter(n => n <= q), def: Math.min(25, q), subjects: [c.subject] }
    }
    if (mode === 'subject') {
      const s = exam.getSubject(id)
      if (!s) return null
      const q = exam.topicsOfSubject(id).reduce((n, t) => n + topicCapacity(examId, t.id), 0)
      return { title: `${s.name} Test`, sub: `${s.chapters.length} chapters · full subject drill`, hue: s.color, max: cap(q), presets: [25, 50, 100].filter(n => n <= q), def: Math.min(50, q), subjects: [s] }
    }
    if (mode === 'full') {
      return { title: `${exam.shortName} Full Mock Test`, sub: `The real paper — ${EXAM.totalQuestions} questions, ${EXAM.durationMin} minutes, ${EXAM.totalMarks} marks`, hue: 'amber', fixed: EXAM.totalQuestions, subjects: SUBJECTS }
    }
    if (mode === 'pyq') {
      const year = Number(id)
      const pool = exam.pyqsOfYear(year)
      if (!pool.length) return null
      return { title: `${exam.shortName} ${year} — Previous Year Paper`, sub: `Full paper · ${pool.length} questions · ${EXAM.pyqDuration?.[year] ?? EXAM.durationMin} min`, hue: 'violet', year, pool, subjects: SUBJECTS }
    }
    return null
  }, [exam, examId, mode, id])

  const [count, setCount] = useState(() => info?.def ?? 20)

  // For PYQ papers, reflect the year's actual per-subject scheme (e.g. NIMCET 2022 English +3/−0.75).
  const pyqMarks = useMemo(() => {
    if (mode !== 'pyq' || !info?.pool) return {}
    const m = {}
    for (const p of info.pool) {
      if (!m[p.subject]) {
        const s = exam.getSubject(p.subject)
        m[p.subject] = { marks: p.marks ?? s?.marks, neg: p.neg ?? s?.negative, q: 0 }
      }
      m[p.subject].q++
    }
    return m
  }, [mode, info, exam])

  if (!info) return (
    <main className="page container">
      <div className="empty"><div className="big">∅</div>Unknown test target. <a href={href('/subjects')} style={{ color: 'var(--amber)' }}>Pick a subject</a> or <a href={href('/setup/full')} style={{ color: 'var(--amber)' }}>take a full mock</a>.</div>
    </main>
  )

  const pyqCount = mode === 'pyq'
    ? (pyqSubject === 'all' ? info.pool.length : info.pool.filter(p => p.subject === pyqSubject).length)
    : 0
  const finalCount = mode === 'full' ? EXAM.totalQuestions : mode === 'pyq' ? pyqCount : count
  const durationMin = mode === 'full' ? EXAM.durationMin
    : mode === 'pyq' ? (pyqSubject === 'all' ? (EXAM.pyqDuration?.[Number(id)] ?? EXAM.durationMin) : Math.max(10, Math.round(pyqCount * 1.5)))
    : Math.max(mode === 'topic' ? 5 : mode === 'chapter' ? 8 : 10, Math.round(finalCount * 1.2))

  const clamp = n => Math.max(5, Math.min(info.max ?? EXAM.totalQuestions, n))

  const start = () => {
    if (finalCount < 1) { toast('No questions match this selection'); return }
    setStarting(true)
    setTimeout(() => {
      const config = { exam: examId, mode, id, count: finalCount, negative, seed: Math.floor(Math.random() * 1e9), year: mode === 'pyq' ? Number(id) : undefined, pyqSubject: mode === 'pyq' ? pyqSubject : undefined }
      const test = buildTest(config)
      if (!test.questions.length) { setStarting(false); toast('Could not build this test — try another target'); return }
      session.test = test
      session.config = config
      navigate('/test')
    }, 80)
  }

  return (
    <main className={`page container hue-${info.hue}`}>
      <div className="crumbs rise"><a href={href('/')}>Home</a> <span>/</span> <span>Test setup</span></div>
      <h1 className="page-title rise d1">{info.title}</h1>
      <p className="page-sub rise d2">{info.sub}</p>

      <div className="setup-grid rise d3" style={{ marginTop: 28 }}>
        <div className="panel">
          <div className="panel-title">Configure your attempt</div>

          {mode !== 'full' && mode !== 'pyq' && (
            <>
              <div className="setup-row">
                <div>
                  <div className="setup-label">Questions</div>
                  <div className="setup-hint">Up to {info.max} available for this target</div>
                </div>
                <div className="stepper">
                  <button onClick={() => setCount(c => clamp(c - 5))} aria-label="Fewer questions">−</button>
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
                  <button onClick={() => setCount(c => clamp(c + 5))} aria-label="More questions">＋</button>
                </div>
              </div>
              <div className="setup-row">
                <div className="setup-label">Quick presets</div>
                <div className="preset-row">
                  {info.presets.map(n => (
                    <button key={n} className={`preset ${count === n ? 'active' : ''}`} onClick={() => setCount(n)}>{n} Q</button>
                  ))}
                  <button className={`preset ${count === info.max ? 'active' : ''}`} onClick={() => setCount(info.max)}>Max ({info.max})</button>
                </div>
              </div>
            </>
          )}

          {mode === 'pyq' && (
            <div className="setup-row">
              <div>
                <div className="setup-label">Subject filter</div>
                <div className="setup-hint">{pyqCount} questions in this selection</div>
              </div>
              <select className="select" value={pyqSubject} onChange={e => setPyqSubject(e.target.value)}>
                <option value="all">Full paper ({info.pool.length} Q)</option>
                {SUBJECTS.map(s => {
                  const n = info.pool.filter(p => p.subject === s.id).length
                  return n > 0 ? <option key={s.id} value={s.id}>{s.name} ({n} Q)</option> : null
                })}
              </select>
            </div>
          )}

          {mode === 'full' && (
            <div className="setup-row">
              <div>
                <div className="setup-label">Fixed exam format</div>
                <div className="setup-hint">{EXAM.sections.map(sec => `${exam.getSubject(sec.subject).short} ${sec.q}`).join(' · ')}</div>
              </div>
              <span className="chip accent">{EXAM.totalQuestions} Q · {EXAM.totalMarks} marks</span>
            </div>
          )}

          <div className="setup-row">
            <div>
              <div className="setup-label">Negative marking</div>
              <div className="setup-hint">{EXAM.negativeRule}</div>
            </div>
            <button className={`toggle ${negative ? 'on' : ''}`} role="switch" aria-checked={negative} aria-label="Negative marking" onClick={() => setNegative(n => !n)} />
          </div>

          <div className="setup-row">
            <div>
              <div className="setup-label">Time limit</div>
              <div className="setup-hint">Auto-submits when the clock hits zero</div>
            </div>
            <span className="chip accent" style={{ fontFamily: 'var(--font-mono)' }}>{durationMin} min</span>
          </div>
        </div>

        <div className="panel">
          <div className="panel-title">What you'll face</div>
          <div style={{ display: 'grid', gap: 10 }}>
            {info.subjects.map(s => {
              const mk = mode === 'pyq' ? (pyqMarks[s.id] ?? { marks: s.marks, neg: s.negative, q: 0 }) : { marks: s.marks, neg: s.negative, q: s.questions }
              return (
                <div key={s.id} className={`hist-row hue-${s.color}`} style={{ marginBottom: 0 }}>
                  <span style={{ color: `var(--${s.color})`, fontSize: 18 }}>{s.icon}</span>
                  <div>
                    <div className="hist-title">{s.name}</div>
                    <div className="hist-date">+{mk.marks} / −{negative ? mk.neg : 0} per question</div>
                  </div>
                  {(mode === 'full' || mode === 'pyq') && <span className="hist-score">{mk.q} Q</span>}
                </div>
              )
            })}
          </div>
          <div className="notice" style={{ marginBottom: 0 }}>
            <span className="ico">⏱</span>
            <span>{finalCount} questions · {durationMin} minutes. Question palette, mark-for-review and full solution review after submit.</span>
          </div>
          <motion.button
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginTop: 16 }}
            onClick={start}
            disabled={starting || finalCount < 1}
            whileTap={{ scale: 0.98 }}
          >
            {starting ? 'Building your paper…' : `⚡ Start test — ${finalCount} Q`}
          </motion.button>
        </div>
      </div>
    </main>
  )
}