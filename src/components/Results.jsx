import React, { useEffect, useState } from 'react'
import { session, toast } from '../session.js'
import { buildTest, marksFor } from '../gen/index.js'
import { getSubject } from '../data/syllabus.js'
import { getHistory, clearHistory } from '../store.js'
import { navigate } from '../App.jsx'
import QuestionCard from './QuestionCard.jsx'

const R = 96
const CIRC = 2 * Math.PI * R

export default function Results() {
  const { test, answers, analysis, config } = session.result
  const [dialPct, setDialPct] = useState(0)
  const [filter, setFilter] = useState('all')
  const [history, setHistory] = useState(getHistory)
  const [confirmClear, setConfirmClear] = useState(false)

  const pct = analysis.maxScore ? Math.max(0, analysis.score) / analysis.maxScore : 0

  useEffect(() => {
    const t = setTimeout(() => setDialPct(pct), 120)
    return () => clearTimeout(t)
  }, [pct])

  const verdict = pct >= 0.75 ? ['Outstanding — rank territory.', 'var(--green)']
    : pct >= 0.55 ? ['Strong attempt. Sharpen the weak sections.', 'var(--amber)']
    : pct >= 0.35 ? ['A base to build on. Drill the red topics.', 'var(--cyan)']
    : ['Early days. Consistency beats intensity.', 'var(--rose)']

  const outcome = i => answers[i] == null ? 'skipped' : answers[i] === test.questions[i].answer ? 'correct' : 'wrong'
  const counts = { all: test.questions.length, correct: analysis.correct, wrong: analysis.wrong, skipped: analysis.skipped }
  const reviewIdx = test.questions.map((_, i) => i).filter(i => filter === 'all' || outcome(i) === filter)

  const retake = () => {
    const cfg = { ...(config || { mode: test.mode, count: test.questions.length }), seed: Math.floor(Math.random() * 1e9), negative: test.negative }
    const fresh = buildTest(cfg)
    session.test = fresh
    session.config = cfg
    navigate('/test')
  }

  const doClear = () => {
    if (!confirmClear) { setConfirmClear(true); return }
    clearHistory()
    setHistory([])
    setConfirmClear(false)
    toast('History cleared')
  }

  return (
    <main className="page container">
      <div className="crumbs rise"><a href="#/">Home</a> <span>/</span> <span>Results</span></div>
      <h1 className="page-title rise d1">{test.title}</h1>
      <p className="page-sub rise d2">
        Attempted {analysis.attempted} of {test.questions.length} · {test.negative ? 'real NIMCET negative marking applied' : 'practice mode — no negative marking'}
      </p>

      <div className="panel rise d3" style={{ marginTop: 26 }}>
        <div className="result-hero">
          <div className="score-dial">
            <svg width="220" height="220" viewBox="0 0 220 220">
              <defs>
                <linearGradient id="dialGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffb020" />
                  <stop offset="100%" stopColor="#fb7185" />
                </linearGradient>
              </defs>
              <circle className="track" cx="110" cy="110" r={R} fill="none" strokeWidth="13" />
              <circle
                className="fill" cx="110" cy="110" r={R} fill="none" strokeWidth="13"
                strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - dialPct)}
              />
            </svg>
            <div className="dial-center">
              <div className="dial-score">{analysis.score}</div>
              <div className="dial-max">of {analysis.maxScore} marks</div>
            </div>
          </div>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: verdict[1], marginBottom: 16 }}>{verdict[0]}</h2>
            <div className="result-stats">
              <div className="rs-cell rs-correct"><div className="rs-num">{analysis.correct}</div><div className="rs-label">Correct</div></div>
              <div className="rs-cell rs-wrong"><div className="rs-num">{analysis.wrong}</div><div className="rs-label">Wrong</div></div>
              <div className="rs-cell rs-skip"><div className="rs-num">{analysis.skipped}</div><div className="rs-label">Skipped</div></div>
              <div className="rs-cell rs-acc"><div className="rs-num">{analysis.accuracy}%</div><div className="rs-label">Accuracy</div></div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={retake}>↻ Retake with fresh questions</button>
              <a href="#/subjects" className="btn btn-ghost">Drill another topic</a>
              {test.mode !== 'full' && <a href="#/setup/full" className="btn btn-ghost">⚡ Full mock</a>}
            </div>
          </div>
        </div>

        {analysis.sections.length > 1 && (
          <div className="sec-analysis">
            <div className="panel-title">Section analysis</div>
            {analysis.sections.map(sec => {
              const s = getSubject(sec.subject)
              const max = sec.total * marksFor(sec.subject).marks
              return (
                <div key={sec.subject} className="sec-row" style={{ '--accent': `var(--${s.color})` }}>
                  <div className="sec-name"><i /> {s.icon} {s.short}</div>
                  <div className="sec-bar">
                    <span className="ok" style={{ width: `${(sec.correct / sec.total) * 100}%` }} />
                    <span className="bad" style={{ width: `${(sec.wrong / sec.total) * 100}%` }} />
                  </div>
                  <div className="sec-score">{sec.score} / {max}</div>
                </div>
              )
            })}
            <div className="pal-legend" style={{ gridTemplateColumns: 'repeat(3, auto)', justifyContent: 'start', gap: 18 }}>
              <span><i style={{ background: 'var(--green)' }} /> correct</span>
              <span><i style={{ background: 'var(--red)' }} /> wrong</span>
              <span><i style={{ background: 'rgba(148,158,205,0.2)' }} /> skipped</span>
            </div>
          </div>
        )}
      </div>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">Solution review</h2>
          <span className="section-sub">Every question, locked with the correct answer and worked solution</span>
        </div>
        <div className="tabs">
          {['all', 'correct', 'wrong', 'skipped'].map(f => (
            <button key={f} className={`tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f[0].toUpperCase() + f.slice(1)} ({counts[f]})
            </button>
          ))}
        </div>
        <div style={{ marginTop: 18 }}>
          {reviewIdx.length === 0 ? (
            <div className="empty"><div className="big">✓</div>Nothing in this bucket.</div>
          ) : (
            reviewIdx.map(i => (
              <QuestionCard
                key={i}
                q={test.questions[i]}
                index={i}
                mode="review"
                selected={answers[i]}
                hueClass={`hue-${getSubject(test.questions[i].subject)?.color || 'amber'}`}
              />
            ))
          )}
        </div>
      </section>

      {history.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2 className="section-title">Attempt history</h2>
            <button className="btn btn-ghost btn-sm" onClick={doClear} style={confirmClear ? { borderColor: 'var(--red)', color: 'var(--red)' } : undefined}>
              {confirmClear ? 'Click again to confirm clear' : 'Clear history'}
            </button>
          </div>
          {history.slice(0, 10).map((h, i) => (
            <div className="hist-row" key={`${h.date}-${i}`}>
              <div>
                <div className="hist-title">{h.title}</div>
                <div className="hist-date">{new Date(h.date).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · {h.accuracy}% accuracy</div>
              </div>
              <div className="hist-score">{h.score} / {h.maxScore}</div>
            </div>
          ))}
        </section>
      )}
    </main>
  )
}