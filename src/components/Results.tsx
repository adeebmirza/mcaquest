import { useState } from 'react'
import { motion } from 'framer-motion'
import { session, toast } from '../session.ts'
import { buildTest } from '../gen/index.ts'
import { questionOutcome } from '../testRules.ts'
import { formatDate } from '../format.ts'
import { useExam } from '../examContext.ts'
import { getHistory, clearHistory } from '../store.ts'
import { navigate } from '../router.ts'
import QuestionCard from './QuestionCard.tsx'
import { Counter, Glider, Reveal, EASE } from '../motion.tsx'
import { TEXT } from '../constants/text.ts'
import type { CSSProperties } from 'react'

const R = 96
const CIRC = 2 * Math.PI * R

export default function Results() {
  const { id: examId, exam, href } = useExam()
  const { test, answers, analysis, config } = session.result!
  const [filter, setFilter] = useState('all')
  const [history, setHistory] = useState(() => getHistory(examId))
  const [confirmClear, setConfirmClear] = useState(false)

  const pct = analysis.maxScore ? Math.max(0, analysis.score) / analysis.maxScore : 0

  const verdict = pct >= 0.75 ? [TEXT.results.verdicts.outstanding, 'var(--green)']
    : pct >= 0.55 ? [TEXT.results.verdicts.strong, 'var(--amber)']
    : pct >= 0.35 ? [TEXT.results.verdicts.base, 'var(--cyan)']
    : [TEXT.results.verdicts.early, 'var(--rose)']

  const outcome = (i: number) => questionOutcome(test.questions[i], answers[i])
  const counts = { all: test.questions.length, correct: analysis.correct, wrong: analysis.wrong, skipped: analysis.skipped }
  const reviewIdx = test.questions.map((_, i) => i).filter(i => filter === 'all' || outcome(i) === filter)

  const retake = () => {
    const cfg = { ...config!, exam: examId, seed: Math.floor(Math.random() * 1e9), negative: test.negative }
    const fresh = buildTest(cfg)
    session.test = fresh
    session.config = cfg
    navigate('/test')
  }

  const doClear = () => {
    if (!confirmClear) { setConfirmClear(true); return }
    clearHistory(examId)
    setHistory([])
    setConfirmClear(false)
    toast(TEXT.results.historyCleared)
  }

  return (
    <main className="page container">
      <div className="crumbs rise"><a href={href('/')}>{TEXT.common.home}</a> <span>/</span> <span>{TEXT.results.breadcrumb}</span></div>
      <h1 className="page-title rise d1">{test.title}</h1>
      <p className="page-sub rise d2">
        {TEXT.results.subtitle(analysis.attempted, test.questions.length, test.negative ? TEXT.results.realMarking(exam.shortName) : TEXT.results.practiceMarking)}
      </p>

      <div className="panel rise d3" style={{ marginTop: 26 }}>
        <div className="result-hero">
          <div className="score-dial">
            <svg width="220" height="220" viewBox="0 0 220 220">
              <defs>
                <linearGradient id="dialGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--violet)" />
                  <stop offset="55%" stopColor="var(--violet-deep)" />
                  <stop offset="100%" stopColor="var(--rose)" />
                </linearGradient>
              </defs>
              <circle className="track" cx="110" cy="110" r={R} fill="none" strokeWidth="12" />
              <motion.circle
                className="fill" cx="110" cy="110" r={R} fill="none" strokeWidth="12"
                strokeDasharray={CIRC}
                initial={{ strokeDashoffset: CIRC }}
                animate={{ strokeDashoffset: CIRC * (1 - pct) }}
                transition={{ duration: 1.5, ease: EASE, delay: 0.25 }}
              />
            </svg>
            <div className="dial-center">
              <div className="dial-score"><Counter to={analysis.score} duration={1.5} /></div>
              <div className="dial-max">{TEXT.results.maximumMarks(analysis.maxScore)}</div>
            </div>
          </div>
          <div>
            <motion.h2
              style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: verdict[1], marginBottom: 16, letterSpacing: '-0.02em' }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.35 }}
            >{verdict[0]}</motion.h2>
            <div className="result-stats">
              <div className="rs-cell rs-correct"><div className="rs-num"><Counter to={analysis.correct} /></div><div className="rs-label">{TEXT.results.correct}</div></div>
              <div className="rs-cell rs-wrong"><div className="rs-num"><Counter to={analysis.wrong} /></div><div className="rs-label">{TEXT.results.wrong}</div></div>
              <div className="rs-cell rs-skip"><div className="rs-num"><Counter to={analysis.skipped} /></div><div className="rs-label">{TEXT.results.skipped}</div></div>
              <div className="rs-cell rs-acc"><div className="rs-num"><Counter to={analysis.accuracy} format={v => `${v}%`} /></div><div className="rs-label">{TEXT.results.accuracy}</div></div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={retake}>{TEXT.results.retake}</button>
              <a href={href('/subjects')} className="btn btn-ghost">{TEXT.results.drillAnother}</a>
              {test.mode !== 'full' && <a href={href('/setup/full')} className="btn btn-ghost">{TEXT.results.fullMock}</a>}
            </div>
          </div>
        </div>

        {analysis.sections.length > 1 && (
          <div className="sec-analysis">
            <div className="panel-title">{TEXT.results.sectionAnalysis}</div>
            {analysis.sections.map((sec, si) => {
              const s = exam.getSubject(sec.subject)!
              const max = sec.maxScore
              return (
                <div key={sec.subject} className="sec-row" style={{ '--accent': `var(--${s.color})` } as CSSProperties}>
                  <div className="sec-name"><i /> {s.icon} {s.short}</div>
                  <div className="sec-bar">
                    <motion.span className="ok" initial={{ width: 0 }} animate={{ width: `${(sec.correct / sec.total) * 100}%` }} transition={{ duration: 0.9, ease: EASE, delay: 0.5 + si * 0.12 }} />
                    <motion.span className="bad" initial={{ width: 0 }} animate={{ width: `${(sec.wrong / sec.total) * 100}%` }} transition={{ duration: 0.9, ease: EASE, delay: 0.6 + si * 0.12 }} />
                  </div>
                  <div className="sec-score">{sec.score} / {max}</div>
                </div>
              )
            })}
            <div className="pal-legend" style={{ gridTemplateColumns: 'repeat(3, auto)', justifyContent: 'start', gap: 18 }}>
              <span><i style={{ background: 'var(--green)' }} /> {TEXT.results.legend.correct}</span>
              <span><i style={{ background: 'var(--red)' }} /> {TEXT.results.legend.wrong}</span>
              <span><i style={{ background: 'var(--wash-4)' }} /> {TEXT.results.legend.skipped}</span>
            </div>
          </div>
        )}
      </div>

      <section className="section">
        <Reveal className="section-head">
          <h2 className="section-title">{TEXT.results.reviewTitle}</h2>
          <span className="section-sub">{TEXT.results.reviewSubtitle}</span>
        </Reveal>
        <div className="tabs">
          {Object.keys(TEXT.results.filters).map(f => (
            <button key={f} className={`tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {filter === f && <Glider id="result-filter" />}
              <span className="tab-label">{TEXT.results.filterCount(TEXT.results.filters[f as keyof typeof TEXT.results.filters], counts[f as keyof typeof counts])}</span>
            </button>
          ))}
        </div>
        <div style={{ marginTop: 18 }}>
          {reviewIdx.length === 0 ? (
            <div className="empty"><div className="big">{TEXT.icons.check}</div>{TEXT.results.empty}</div>
          ) : (
            reviewIdx.map(i => (
              <QuestionCard
                key={`${filter}-${i}`}
                q={test.questions[i]}
                index={i}
                mode="review"
                selected={answers[i]}
                hueClass={`hue-${exam.getSubject(test.questions[i].subject)?.color || 'amber'}`}
              />
            ))
          )}
        </div>
      </section>

      {history.length > 0 && (
        <section className="section">
          <Reveal className="section-head">
            <h2 className="section-title">{TEXT.results.historyTitle}</h2>
            <button className="btn btn-ghost btn-sm" onClick={doClear} style={confirmClear ? { borderColor: 'var(--red)', color: 'var(--red)' } : undefined}>
              {confirmClear ? TEXT.results.confirmClear : TEXT.results.clearHistory}
            </button>
          </Reveal>
          {history.slice(0, 10).map((h, i) => (
            <Reveal className="hist-row" key={`${h.date}-${i}`} delay={i * 0.04}>
              <div>
                <div className="hist-title">{h.title}</div>
                <div className="hist-date">{TEXT.results.historyMeta(formatDate(h.date, true), h.accuracy)}</div>
              </div>
              <div className="hist-score">{h.score} / {h.maxScore}</div>
            </Reveal>
          ))}
        </section>
      )}
    </main>
  )
}
