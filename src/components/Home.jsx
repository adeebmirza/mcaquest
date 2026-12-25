import React from 'react'
import { motion } from 'framer-motion'
import Countdown from './Countdown.jsx'
import { useExam } from '../examContext.js'
import { bankStats } from '../gen/index.js'
import { getHistory, getBestMock } from '../store.js'
import { Reveal, Stagger, Item, Counter, Magnetic, useSpotlight, EASE } from '../motion.jsx'
import heroArt from '../assets/hero.webp'

const fmtK = n => n >= 1000 ? `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k` : `${n}`

const heroStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } }
}
const heroItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } }
}

export default function Home() {
  const { id: examId, exam, href } = useExam()
  const { EXAM, SUBJECTS, PYQS, PYQ_YEARS } = exam
  const stats = bankStats(examId)
  const topicCount = exam.allTopics().length
  const best = getBestMock(examId)
  const history = getHistory(examId).slice(0, 3)
  const spotlight = useSpotlight()
  return (
    <main>
      <header className="hero container">
        <div className="hero-grid">
          <motion.div variants={heroStagger} initial="hidden" animate="show">
            <motion.div variants={heroItem}>
              <span className="hero-kicker"><span className="dot" /> {EXAM.name} · {EXAM.fullName}</span>
            </motion.div>
            <motion.h1 variants={heroItem}>
              Forge your rank.<br /><span className="serif">One question at a time.</span>
            </motion.h1>
            <motion.p className="hero-sub" variants={heroItem}>
              {PYQ_YEARS.length} years of previous-year questions, a {fmtK(stats.total)}+ question bank across every syllabus topic,
              and full-length mock tests with the {EXAM.markingLabel}. Everything you need to walk into {EXAM.heroDate} ready.
            </motion.p>
            <motion.div className="hero-actions" variants={heroItem}>
              <Magnetic><a href={href('/setup/full')} className="btn btn-primary btn-lg">⚡ Start Full Mock — {EXAM.totalQuestions} Q / {EXAM.durationMin} min</a></Magnetic>
              <a href={href('/pyq')} className="btn btn-ghost btn-lg">Browse {PYQ_YEARS.length}-Year PYQs</a>
            </motion.div>
            <motion.div variants={heroItem}><Countdown /></motion.div>
          </motion.div>
          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
          >
            <motion.img
              src={heroArt}
              alt="Ascending obsidian steps with glowing gold edges — the climb to your MCA seat"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>
        <Stagger className="stat-strip" gap={0.08}>
          <Item className="stat-cell" style={{ '--accent': 'var(--amber)' }}>
            <div className="stat-num"><Counter to={stats.total} format={n => `${fmtK(n)}+`} /></div>
            <div className="stat-label">practice questions</div>
          </Item>
          <Item className="stat-cell" style={{ '--accent': 'var(--violet)' }}>
            <div className="stat-num"><Counter to={PYQS.length} /></div>
            <div className="stat-label">PYQs · {exam.yearsLabel}</div>
          </Item>
          <Item className="stat-cell" style={{ '--accent': 'var(--cyan)' }}>
            <div className="stat-num"><Counter to={topicCount} /></div>
            <div className="stat-label">syllabus topics covered</div>
          </Item>
          <Item className="stat-cell" style={{ '--accent': 'var(--rose)' }}>
            <div className="stat-num"><Counter to={EXAM.totalMarks} /></div>
            <div className="stat-label">marks · real exam pattern</div>
          </Item>
        </Stagger>
      </header>

      <section className="container section">
        <Reveal className="section-head">
          <h2 className="section-title">Choose your battlefield</h2>
          <a href={href('/subjects')} className="btn btn-ghost btn-sm">All subjects →</a>
        </Reveal>
        <Stagger className="subject-grid">
          {SUBJECTS.map(s => (
            <motion.a
              key={s.id}
              href={href(`/subject/${s.id}`)}
              className={`subject-card hue-${s.color}`}
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
              onMouseMove={spotlight}
            >
              <div className="subject-icon">{s.icon}</div>
              <h3>{s.name}</h3>
              <p className="blurb">{s.blurb}</p>
              <div className="subject-meta">
                <span className="chip accent">{s.questions} {EXAM.qUnit}</span>
                <span className="chip">+{s.marks} / −{s.negative}</span>
                <span className="chip">{s.weight}</span>
              </div>
            </motion.a>
          ))}
        </Stagger>
      </section>

      <section className="container section">
        <Reveal className="section-head">
          <h2 className="section-title">The real exam pattern</h2>
          <span className="section-sub">CBT · {EXAM.durationMin} minutes · {EXAM.negativePct}% negative marking</span>
        </Reveal>
        <Reveal className="table-wrap" delay={0.08}>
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
                <td className="num"><strong>{EXAM.totalQuestions}</strong></td>
                <td></td><td></td>
                <td className="num" style={{ color: 'var(--amber)' }}><strong>{EXAM.totalMarks}</strong></td>
              </tr>
            </tbody>
          </table>
        </Reveal>
      </section>

      <section className="container section">
        <Reveal className="section-head"><h2 className="section-title">How Forge works</h2></Reveal>
        <Stagger className="subject-grid">
          <Item className="panel">
            <div className="panel-title" style={{ color: 'var(--amber)' }}>① Drill any topic</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              Open a subject → chapter → topic. Every topic carries a deep practice bank — most generate 400+ unique
              questions with worked solutions — plus the PYQs actually asked from it.
            </p>
          </Item>
          <Item className="panel">
            <div className="panel-title" style={{ color: 'var(--violet)' }}>② Test yourself</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              Timed tests at topic, chapter, subject or full-exam scale. Question palette, mark-for-review,
              auto-submit and the exact {exam.shortName} marking scheme.
            </p>
          </Item>
          <Item className="panel">
            <div className="panel-title" style={{ color: 'var(--cyan)' }}>③ Study the PYQs</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              {exam.yearsLabel} papers, labelled by year, subject and topic. {EXAM.pyqNote}
            </p>
          </Item>
          <Item className="panel">
            <div className="panel-title" style={{ color: 'var(--rose)' }}>④ Track the climb</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              Every attempt is scored, section-analysed and saved locally. Watch your best mock score climb
              as {EXAM.heroDate} approaches.
            </p>
          </Item>
        </Stagger>
      </section>

      {(best || history.length > 0) && (
        <section className="container section">
          <Reveal className="section-head"><h2 className="section-title">Your recent form</h2></Reveal>
          {best && (
            <Reveal className="notice" style={{ borderColor: 'color-mix(in srgb, var(--amber) 35%, transparent)', background: 'color-mix(in srgb, var(--amber) 5%, transparent)' }}>
              <span className="ico" style={{ color: 'var(--amber)' }}>★</span>
              <span>Best full-mock score: <strong style={{ color: 'var(--amber)' }}>{best.score} / {best.maxScore}</strong> — {new Date(best.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}. Keep pushing.</span>
            </Reveal>
          )}
          {history.map((h, i) => (
            <Reveal className="hist-row" key={i} delay={i * 0.06}>
              <div>
                <div className="hist-title">{h.title}</div>
                <div className="hist-date">{new Date(h.date).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</div>
              </div>
              <div className="hist-score">{h.score} / {h.maxScore}</div>
            </Reveal>
          ))}
        </section>
      )}

      <Reveal className="container section" style={{ textAlign: 'center', padding: '30px 0 10px' }}>
        <h2 className="section-title" style={{ fontSize: 30 }}>The clock is already running.</h2>
        <p className="section-sub" style={{ margin: '10px auto 26px', maxWidth: 480 }}>
          {EXAM.totalQuestions} questions. {EXAM.totalMarks} marks. {EXAM.seatLine} Start a full mock now and find your baseline.
        </p>
        <Magnetic><a href={href('/setup/full')} className="btn btn-primary btn-lg">⚡ Take the Full Mock</a></Magnetic>
      </Reveal>
    </main>
  )
}