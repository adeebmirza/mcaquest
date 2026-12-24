import React, { useState } from 'react'
import { getTopic } from '../data/syllabus.js'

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
    <div className={`q-card ${hueClass}`}>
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
          return (
            <button key={i} className={cls} onClick={() => click(i)} disabled={mode === 'review' || (mode === 'browse' && revealed)}>
              <span className="key">{KEYS[i]}</span>
              <span>{opt}</span>
            </button>
          )
        })}
      </div>
      {mode === 'browse' && !revealed && (
        <div className="q-actions">
          <button className="btn btn-ghost btn-sm" onClick={() => setRevealed(true)}>Show answer</button>
        </div>
      )}
      {showOutcome && q.sol && (
        <div className="q-sol"><strong>Solution · </strong>{q.sol}</div>
      )}
      {mode === 'review' && sel == null && (
        <div className="q-sol" style={{ borderLeftColor: 'var(--faint)' }}><strong>Not attempted · </strong>Correct answer is {KEYS[q.answer]}.</div>
      )}
    </div>
  )
}