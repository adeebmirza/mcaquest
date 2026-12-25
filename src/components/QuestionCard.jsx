import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getTopic } from '../data/syllabus.js'
import { EASE } from '../motion.jsx'

const KEYS = ['A', 'B', 'C', 'D']

// mode: 'browse' (click reveals answer + solution) | 'test' (select only) | 'review' (locked, shows outcome)
export default function QuestionCard({ q, index, mode = 'browse', selected, onSelect, hueClass = '' }) {
  const [revealed, setRevealed] = useState(false)
  const [pick, setPick] = useState(null)
  const topic = getTopic(q.topic)
  const showOutcome = mode === 'review' || (mode === 'browse' && revealed)
  const sel = mode === 'browse' ? pick : selected

  const click = i => {
    if (mode === 'review') return
    if (mode === 'browse') {
      if (revealed) return
      setPick(i)
      setRevealed(true)
      onSelect?.(i)
    } else {
      onSelect?.(i)
    }
  }

  return (
    <motion.div
      className={`q-card ${hueClass}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      <div className="q-head">
        <span className="q-num">Q{index != null ? index + 1 : ''}</span>
        {q.year && <span className="q-tag year">NIMCET {q.year}</span>}
        {q.src === 'verified' && <span className="q-tag verified">✓ verified</span>}
        {q.src === 'memory' && <span className="q-tag memory">memory-based</span>}
        {topic && <span className="q-tag">{topic.name}</span>}
        {q.difficulty && q.difficulty !== 'PYQ' && <span className={`q-tag diff-${q.difficulty}`}>{q.difficulty}</span>}
      </div>
      {q.passage && (
        <div className="passage-box">
          <h4>{q.passage.title}</h4>
          {q.passage.text}
        </div>
      )}
      <div className="q-text">{q.q}</div>
      <div className="q-options">
        {q.options.map((opt, i) => {
          let cls = 'q-opt'
          if (showOutcome) {
            if (i === q.answer) cls += ' correct'
            else if (i === sel) cls += ' wrong'
          } else if (i === sel) cls += ' selected'
          const locked = mode === 'review' || (mode === 'browse' && revealed)
          return (
            <motion.button
              key={i}
              className={cls}
              onClick={() => click(i)}
              disabled={locked}
              whileTap={locked ? undefined : { scale: 0.975 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
              <span className="key">{KEYS[i]}</span>
              <span>{opt}</span>
            </motion.button>
          )
        })}
      </div>
      {mode === 'browse' && !revealed && (
        <div className="q-actions">
          <button className="btn btn-ghost btn-sm" onClick={() => setRevealed(true)}>Show answer</button>
        </div>
      )}
      <AnimatePresence initial={false}>
        {showOutcome && q.sol && (
          <motion.div
            key="sol"
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: 'auto', opacity: 1, marginTop: 14 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            style={{ overflow: 'hidden' }}
          >
            <div className="q-sol" style={{ marginTop: 0 }}><strong>Solution · </strong>{q.sol}</div>
          </motion.div>
        )}
      </AnimatePresence>
      {mode === 'review' && sel == null && (
        <div className="q-sol" style={{ borderLeftColor: 'var(--faint)' }}><strong>Not attempted · </strong>Correct answer is {KEYS[q.answer]}.</div>
      )}
    </motion.div>
  )
}