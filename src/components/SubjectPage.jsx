import React, { useState } from 'react'
import { getSubject } from '../data/syllabus.js'
import { topicCapacity, hasGenerator } from '../gen/index.js'
import { pyqsOfTopic } from '../data/pyq.js'
import { getTopicStats } from '../store.js'

export default function SubjectPage({ id }) {
  const subject = getSubject(id)
  const [open, setOpen] = useState(() => new Set(subject ? [subject.chapters[0].id] : []))
  if (!subject) return <main className="page container"><div className="empty"><div className="big">∅</div>Subject not found. <a href="#/subjects" style={{ color: 'var(--amber)' }}>Back to subjects</a></div></main>

  const stats = getTopicStats()
  const toggle = cid => setOpen(prev => {
    const next = new Set(prev)
    next.has(cid) ? next.delete(cid) : next.add(cid)
    return next
  })

  return (
    <main className={`page container hue-${subject.color}`}>
      <div className="crumbs rise"><a href="#/">Home</a> <span>/</span> <a href="#/subjects">Subjects</a> <span>/</span> <span>{subject.short}</span></div>
      <div className="rise d1" style={{ display: 'flex', gap: 18, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div className="subject-icon" style={{ width: 56, height: 56, fontSize: 27 }}>{subject.icon}</div>
        <div style={{ flex: 1, minWidth: 240 }}>
          <h1 className="page-title">{subject.name}</h1>
          <p className="page-sub">{subject.blurb}</p>
          <div className="subject-meta" style={{ marginTop: 12 }}>
            <span className="chip accent">{subject.questions} Q in exam</span>
            <span className="chip">+{subject.marks} / −{subject.negative} per Q</span>
            <span className="chip">{subject.weight}</span>
          </div>
        </div>
        <a href={`#/setup/subject/${subject.id}`} className="btn btn-primary">⚡ Test this subject</a>
      </div>

      <div className="section">
        {subject.chapters.map(ch => (
          <div key={ch.id} className={`chapter ${open.has(ch.id) ? 'open' : ''}`}>
            <div className="chapter-head" role="button" tabIndex={0} onClick={() => toggle(ch.id)}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(ch.id) } }}>
              <span>{ch.name}</span>
              <span className="chapter-count">{ch.topics.length} topics</span>
              <a
                href={`#/setup/chapter/${ch.id}`}
                className="btn btn-ghost btn-sm"
                onClick={e => e.stopPropagation()}
                style={{ marginLeft: 8 }}
              >Test chapter</a>
              <span className="caret">▶</span>
            </div>
            {open.has(ch.id) && (
              <div className="chapter-body">
                {ch.topics.map(t => {
                  const cap = topicCapacity(t.id)
                  const pyqCount = pyqsOfTopic(t.id).length
                  const st = stats[t.id]
                  return (
                    <a key={t.id} href={`#/topic/${t.id}`} className="topic-row">
                      <span className="topic-name">{t.name}</span>
                      <span className="topic-meta">
                        {st && <span className="mastery" title={`Best: ${st.bestPct}%`}><span style={{ width: `${st.bestPct}%` }} /></span>}
                        {pyqCount > 0 && <span className="pyq-badge">{pyqCount} PYQ{pyqCount > 1 ? 's' : ''}</span>}
                        <span className="topic-cap">{hasGenerator(t.id) && cap >= 400 ? '400+' : cap} Qs</span>
                        <span className="caret" style={{ color: 'var(--faint)', fontSize: 12 }}>→</span>
                      </span>
                    </a>
                  )
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  )
}