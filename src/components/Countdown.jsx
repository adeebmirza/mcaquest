import React, { useEffect, useState } from 'react'
import { EXAM } from '../data/syllabus.js'

function diff() {
  const ms = Math.max(0, new Date(EXAM.examDate).getTime() - Date.now())
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor(ms / 3600000) % 24,
    mins: Math.floor(ms / 60000) % 60,
    secs: Math.floor(ms / 1000) % 60
  }
}

export default function Countdown() {
  const [t, setT] = useState(diff)
  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000)
    return () => clearInterval(id)
  }, [])
  const cells = [[t.days, 'days'], [t.hours, 'hours'], [t.mins, 'mins'], [t.secs, 'secs']]
  return (
    <div className="countdown">
      <span className="cd-label">NIMCET 2027 · June 8</span>
      {cells.map(([v, u]) => (
        <div className="cd-cell" key={u}>
          <div className="cd-num">{String(v).padStart(2, '0')}</div>
          <div className="cd-unit">{u}</div>
        </div>
      ))}
    </div>
  )
}