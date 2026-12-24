import React from 'react'
import Countdown from './Countdown.jsx'
import { SUBJECTS, EXAM } from '../data/syllabus.js'
import { BANK_STATS } from '../gen/index.js'
import { PYQS } from '../data/pyq.js'
import { getHistory, getBestMock } from '../store.js'

const fmtK = n => n >= 1000 ? `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k` : `${n}`

export default function Home() {
  const best = getBestMock()
  const history = getHistory().slice(0, 3)
  return (
    <main>
      <header className="hero container">
        <div className="hero-kicker rise"><span className="dot" /> NIMCET 2027 · NIT MCA Common Entrance Test</div>
        <h1 className="rise d1">Forge your rank.<br /><span className="grad">One question at a time.</span></h1>
        <p className="hero-sub rise d2">
          Five years of previous-year questions, a {fmtK(BANK_STATS.total)}+ question bank across every syllabus topic,
          and full-length mock tests with the real +12/−3 marking scheme. Everything you need to walk into June 2027 ready.
        </p>
        <div className="hero-actions rise d3">
          <a href="#/setup/full" className="btn btn-primary btn-lg">⚡ Start Full Mock — 120 Q / 120 min</a>
          <a href="#/pyq" className="btn btn-ghost btn-lg">Browse 5-Year PYQs</a>
        </div>
        <div className="rise d4"><Countdown /></div>
        <div className="stat-strip rise d5">
          <div className="stat-cell" style={{ '--accent': 'var(--amber)' }}>
            <div className="stat-num">{fmtK(BANK_STATS.total)}+</div>
            <div className="stat-label">practice questions</div>
          </div>
          <div className="stat-cell" style={{ '--accent': 'var(--violet)' }}>
            <div className="stat-num">{PYQS.length}</div>
            <div className="stat-label">PYQs · 2022–2026</div>
          </div>
          <div className="stat-cell" style={{ '--accent': 'var(--cyan)' }}>
            <div className="stat-num">72</div>
            <div className="stat-label">syllabus topics covered</div>
          </div>
          <div className="stat-cell" style={{ '--accent': 'var(--rose)' }}>
            <div className="stat-num">960</div>
            <div className="stat-label">marks · real exam pattern</div>
          </div>
        </div>
      </header>

      <section className="container section">
        <div className="section-head">
          <h2 className="section-title">Choose your battlefield</h2>
          <a href="#/subjects" className="btn btn-ghost btn-sm">All subjects →</a>
        </div>
        <div className="subject-grid">
          {SUBJECTS.map((s, i) => (
            <a key={s.id} href={`#/subject/${s.id}`} className={`subject-card hue-${s.color} rise d${i + 1}`}>
              <div className="subject-icon">{s.icon}</div>
              <h3>{s.name}</h3>
              <p className="blurb">{s.blurb}</p>
              <div className="subject-meta">
                <span className="chip accent">{s.questions} questions</span>
                <span className="chip">+{s.marks} / −{s.negative}</span>
                <span className="chip">{s.weight}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2 className="section-title">The real exam pattern</h2>
          <span className="section-sub">CBT · 120 minutes · 25% negative marking</span>
        </div>
        <div className="table-wrap">
          <table className="pattern-table">
            <thead>
              <tr><th>Section</th><th>Questions</th><th>Marks / Q</th><th>Negative</th><th>Total</th></tr>
            </thead>
            <tbody>
              {EXAM.sections.map(sec => {
                const s = SUBJECTS.find(x => x.id === sec.subject)
                return (
                  <tr key={sec.subject}>
                    <td><span style={{ color: `var(--${s.color})`, marginRight: 8 }}>{s.icon}</span>{s.name}</td>
                    <td className="num">{sec.q}</td>
                    <td className="num" style={{ color: 'var(--green)' }}>+{sec.marks}</td>
                    <td className="num" style={{ color: 'var(--red)' }}>−{sec.neg}</td>
                    <td className="num">{sec.total}</td>
                  </tr>
                )
              })}
              <tr>
                <td><strong>Total</strong></td>
                <td className="num"><strong>120</strong></td>
                <td></td><td></td>
                <td className="num" style={{ color: 'var(--amber)' }}><strong>960</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="container section">
        <div className="section-head"><h2 className="section-title">How Forge works</h2></div>
        <div className="subject-grid">
          <div className="panel rise d1">
            <div className="panel-title" style={{ color: 'var(--amber)' }}>① Drill any topic</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              Open a subject → chapter → topic. Every topic carries a deep practice bank — most generate 400+ unique
              questions with worked solutions — plus the PYQs actually asked from it.
            </p>
          </div>
          <div className="panel rise d2">
            <div className="panel-title" style={{ color: 'var(--violet)' }}>② Test yourself</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              Timed tests at topic, chapter, subject or full-exam scale. Question palette, mark-for-review,
              auto-submit and the exact NIMCET marking scheme.
            </p>
          </div>
          <div className="panel rise d3">
            <div className="panel-title" style={{ color: 'var(--cyan)' }}>③ Study the PYQs</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              2022–2026 papers, labelled by year, subject and topic. 2024–25 questions verified against published
              keys; the rest are clearly marked memory-based.
            </p>
          </div>
          <div className="panel rise d4">
            <div className="panel-title" style={{ color: 'var(--rose)' }}>④ Track the climb</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              Every attempt is scored, section-analysed and saved locally. Watch your best mock score climb
              as June approaches.
            </p>
          </div>
        </div>
      </section>

      {(best || history.length > 0) && (
        <section className="container section">
          <div className="section-head"><h2 className="section-title">Your recent form</h2></div>
          {best && (
            <div className="notice" style={{ borderColor: 'rgba(255,176,32,0.35)', background: 'rgba(255,176,32,0.06)' }}>
              <span className="ico" style={{ color: 'var(--amber)' }}>★</span>
              <span>Best full-mock score: <strong style={{ color: 'var(--amber)' }}>{best.score} / {best.maxScore}</strong> — {new Date(best.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}. Keep pushing.</span>
            </div>
          )}
          {history.map((h, i) => (
            <div className="hist-row" key={i}>
              <div>
                <div className="hist-title">{h.title}</div>
                <div className="hist-date">{new Date(h.date).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</div>
              </div>
              <div className="hist-score">{h.score} / {h.maxScore}</div>
            </div>
          ))}
        </section>
      )}

      <section className="container section" style={{ textAlign: 'center', padding: '30px 0 10px' }}>
        <h2 className="section-title" style={{ fontSize: 28 }}>The clock is already running.</h2>
        <p className="section-sub" style={{ margin: '10px auto 24px', maxWidth: 480 }}>
          120 questions. 960 marks. One seat at an NIT. Start a full mock now and find your baseline.
        </p>
        <a href="#/setup/full" className="btn btn-primary btn-lg">⚡ Take the Full Mock</a>
      </section>
    </main>
  )
}