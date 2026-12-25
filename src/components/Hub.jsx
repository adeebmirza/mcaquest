import React from 'react'
import { motion } from 'framer-motion'
import { EXAMS } from '../data/exams.js'
import { bankStats } from '../gen/index.js'
import { Reveal, Stagger, Item, Counter, useSpotlight, EASE } from '../motion.jsx'

const fmtK = n => n >= 1000 ? `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k` : `${n}`

const heroStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } }
}
const heroItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } }
}

const CARDS = [
  {
    id: 'nimcet', hue: 'amber', mark: '∑',
    tag: 'The NIT gateway',
    blurb: 'Mathematics decides the rank here — 600 of 1000 marks. Four timed sections, five years of PYQs, and the real +12/−3 scheme.',
    pattern: ['120 Q', '1000 marks', '120 min', '+12/−3 sectional'],
    date: 'June 2027 · NITs'
  },
  {
    id: 'cuet', hue: 'cyan', mark: '⌘',
    tag: 'The university gateway',
    blurb: 'NTA\'s entrance for BHU, JNU, DU and more. Computer science carries the most weight — deep OS, data structures and digital logic.',
    pattern: ['75 Q', '300 marks', '90 min', '+4/−1'],
    date: 'March 2027 · NTA'
  },
  {
    id: 'jmi', hue: 'green', mark: '✦',
    tag: 'The Jamia gateway',
    blurb: 'Jamia Millia Islamia\'s own M54 / J-CAT test. Mathematics and Computer share the bulk — C programming, digital logic and calculus, with light negative marking.',
    pattern: ['100 Q', '100 marks', '90 min', '+1/−0.25'],
    date: 'May 2027 · JMI'
  }
]

export default function Hub() {
  const spotlight = useSpotlight()
  return (
    <main>
      <header className="hero container">
        <motion.div variants={heroStagger} initial="hidden" animate="show" style={{ maxWidth: 760 }}>
          <motion.div variants={heroItem}>
            <span className="hero-kicker"><span className="dot" /> NIMCET · CUET PG · JMI MCA — entrances 2027</span>
          </motion.div>
          <motion.h1 variants={heroItem}>
            Forge your MCA rank.<br /><span className="serif">Three entrances. One forge.</span>
          </motion.h1>
          <motion.p className="hero-sub" variants={heroItem}>
            Deep practice banks with worked solutions, timed mocks at every scale, and previous-year papers
            labelled by year, subject and topic — for NIMCET, CUET PG (MCA) and JMI MCA. Pick your battlefield.
          </motion.p>
        </motion.div>

        <Stagger className="exam-cards" gap={0.12}>
          {CARDS.map(c => {
            const bundle = EXAMS[c.id]
            const stats = bankStats(c.id)
            const topics = bundle.allTopics().length
            return (
              <motion.a
                key={c.id}
                href={`#/${c.id}`}
                className={`exam-card hue-${c.hue}`}
                variants={{ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
                onMouseMove={spotlight}
              >
                <div className="exam-card-top">
                  <span className="exam-mark">{c.mark}</span>
                  <span className="chip accent">{c.tag}</span>
                </div>
                <h2>{bundle.EXAM.name}</h2>
                <div className="exam-fullname">{bundle.EXAM.fullName}</div>
                <p className="blurb">{c.blurb}</p>
                <div className="exam-pattern">
                  {c.pattern.map(p => <span key={p} className="chip">{p}</span>)}
                </div>
                <div className="exam-stats">
                  <div><div className="n"><Counter to={stats.total} format={n => `${fmtK(n)}+`} /></div><div className="l">practice questions</div></div>
                  <div><div className="n"><Counter to={bundle.PYQS.length} /></div><div className="l">PYQs · {bundle.yearsLabel}</div></div>
                  <div><div className="n"><Counter to={topics} /></div><div className="l">syllabus topics</div></div>
                </div>
                <div className="exam-card-foot">
                  <span className="exam-date">{c.date}</span>
                  <span className="exam-cta">Enter the forge →</span>
                </div>
              </motion.a>
            )
          })}
        </Stagger>
      </header>

      <section className="container section">
        <Reveal className="section-head"><h2 className="section-title">One system, every exam</h2></Reveal>
        <Stagger className="subject-grid">
          <Item className="panel">
            <div className="panel-title" style={{ color: 'var(--amber)' }}>① Drill any topic</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              Subject → chapter → topic, mapped one-to-one to the official syllabus of each exam. Most topics generate
              400+ unique questions with worked solutions.
            </p>
          </Item>
          <Item className="panel">
            <div className="panel-title" style={{ color: 'var(--violet)' }}>② Test yourself</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              Timed tests at topic, chapter, subject or full-exam scale — question palette, mark-for-review,
              auto-submit and each exam's exact marking scheme.
            </p>
          </Item>
          <Item className="panel">
            <div className="panel-title" style={{ color: 'var(--cyan)' }}>③ Study the PYQs</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              Full NIMCET 2022–2026, CUET PG 2024–2026 and JMI MCA 2022–2025 papers, labelled by year, subject and topic.
              CUET PG answers are verified against NTA's official keys; NIMCET and JMI papers are transcribed with independently worked solutions.
            </p>
          </Item>
          <Item className="panel">
            <div className="panel-title" style={{ color: 'var(--rose)' }}>④ Track the climb</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              Every attempt is scored, section-analysed and saved locally — separately for each exam.
              Watch your best mock score climb as 2027 approaches.
            </p>
          </Item>
        </Stagger>
      </section>

      <Reveal className="container section" style={{ textAlign: 'center', padding: '20px 0 10px' }}>
        <h2 className="section-title" style={{ fontSize: 28 }}>Preparing for more than one? Even better.</h2>
        <p className="section-sub" style={{ margin: '10px auto 24px', maxWidth: 520 }}>
          The syllabi overlap heavily — drill once, score across exams. Your progress for each exam is kept separately on this device.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#/nimcet" className="btn btn-primary btn-lg">⚡ NIMCET Full Mock</a>
          <a href="#/cuet" className="btn btn-ghost btn-lg">CUET PG Full Mock →</a>
          <a href="#/jmi" className="btn btn-ghost btn-lg">JMI MCA Full Mock →</a>
        </div>
      </Reveal>
    </main>
  )
}