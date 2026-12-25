import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { PYQ_YEARS, SUBJECTS } from '../data/syllabus.js'
import { PYQS, pyqsOfYear } from '../data/pyq.js'
import QuestionCard from './QuestionCard.jsx'

export default function PYQPage({ initialYear }) {
  const [year, setYear] = useState(() => {
    const y = Number(initialYear)
    return PYQ_YEARS.includes(y) ? y : PYQ_YEARS[0]
  })
  const [subject, setSubject] = useState('all')
  const [search, setSearch] = useState('')

  const list = useMemo(() => {
    let l = pyqsOfYear(year)
    if (subject !== 'all') l = l.filter(p => p.subject === subject)
    const s = search.trim().toLowerCase()
    if (s) l = l.filter(p => p.q.toLowerCase().includes(s) || p.options.some(o => String(o).toLowerCase().includes(s)))
    return l
  }, [year, subject, search])

  const verifiedCount = pyqsOfYear(year).filter(p => p.src === 'verified').length

  return (
    <main className="page container">
      <div className="crumbs rise"><a href="#/">Home</a> <span>/</span> <span>PYQs</span></div>
      <h1 className="page-title rise d1">Previous Year Questions</h1>
      <p className="page-sub rise d2">
        {PYQS.length} questions from five NIMCET papers (2022–2026), each labelled by year, subject and topic.
        Browse with instant answers, or attempt a year as a timed paper.
      </p>

      <div className="year-grid rise d3" style={{ marginTop: 26 }}>
        {PYQ_YEARS.map(y => (
          <motion.button
            key={y}
            className={`year-card ${y === year ? 'active' : ''}`}
            onClick={() => setYear(y)}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
          >
            <div className="year-num">{y}</div>
            <div className="year-count">{pyqsOfYear(y).length} questions</div>
          </motion.button>
        ))}
      </div>

      <div className="notice rise d4">
        <span className="ico">ℹ</span>
        <span>
          Questions tagged <strong style={{ color: 'var(--green)' }}>✓ verified</strong> were checked against published
          answer keys ({verifiedCount} in {year}). The rest are <strong style={{ color: 'var(--amber)' }}>memory-based</strong> reconstructions
          from candidate reports — faithful to what was asked, wording may vary slightly.
        </span>
      </div>

      <div className="filter-bar rise d4">
        <select className="select" value={subject} onChange={e => setSubject(e.target.value)} aria-label="Filter by subject">
          <option value="all">All subjects</option>
          {SUBJECTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <input
          className="input"
          placeholder="Search questions…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          aria-label="Search questions"
        />
        <span className="chip">{list.length} shown</span>
        <a href={`#/setup/pyq/${year}`} className="btn btn-primary btn-sm" style={{ marginLeft: 'auto' }}>
          ⚡ Attempt NIMCET {year} as timed test
        </a>
      </div>

      <div className="section">
        {list.length === 0 ? (
          <div className="empty"><div className="big">🔍</div>No questions match this filter. Try another subject or clear the search.</div>
        ) : (
          list.map((q, i) => (
            <QuestionCard key={q.id} q={q} index={i} mode="browse" hueClass={`hue-${SUBJECTS.find(s => s.id === q.subject)?.color || 'amber'}`} />
          ))
        )}
      </div>
    </main>
  )
}