import React from 'react'
import { SUBJECTS } from '../data/syllabus.js'
import { topicCapacity } from '../gen/index.js'
import { PYQS } from '../data/pyq.js'

export default function Subjects() {
  return (
    <main className="page container">
      <div className="crumbs rise"><a href="#/">Home</a> <span>/</span> <span>Subjects</span></div>
      <h1 className="page-title rise d1">Subjects & Chapters</h1>
      <p className="page-sub rise d2">
        The complete NIMCET 2027 syllabus — 4 subjects, 16 chapters, 72 topics. Open a subject to drill chapters
        and topics, or jump straight into a timed test.
      </p>
      <div className="subject-grid" style={{ marginTop: 30 }}>
        {SUBJECTS.map((s, i) => {
          const topics = s.chapters.flatMap(c => c.topics)
          const bank = topics.reduce((n, t) => n + topicCapacity(t.id), 0)
          const pyqs = PYQS.filter(p => p.subject === s.id).length
          return (
            <a key={s.id} href={`#/subject/${s.id}`} className={`subject-card hue-${s.color} rise d${i + 1}`}>
              <div className="subject-icon">{s.icon}</div>
              <h3>{s.name}</h3>
              <p className="blurb">{s.blurb}</p>
              <div className="subject-meta">
                <span className="chip accent">{s.chapters.length} chapters · {topics.length} topics</span>
                <span className="chip">{bank.toLocaleString('en-IN')} questions</span>
                <span className="chip">{pyqs} PYQs</span>
              </div>
            </a>
          )
        })}
      </div>
    </main>
  )
}