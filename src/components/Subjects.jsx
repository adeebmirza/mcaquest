import React from 'react'
import { motion } from 'framer-motion'
import { useExam } from '../examContext.js'
import { topicCapacity } from '../gen/index.js'
import { Stagger, useSpotlight, EASE } from '../motion.jsx'

export default function Subjects() {
  const { id: examId, exam, href } = useExam()
  const spotlight = useSpotlight()
  const chapters = exam.SUBJECTS.reduce((n, s) => n + s.chapters.length, 0)
  const topics = exam.SUBJECTS.reduce((n, s) => n + s.chapters.reduce((m, c) => m + c.topics.length, 0), 0)
  return (
    <main className="page container">
      <div className="crumbs rise"><a href={href('/')}>Home</a> <span>/</span> <span>Subjects</span></div>
      <h1 className="page-title rise d1">Subjects & Chapters</h1>
      <p className="page-sub rise d2">
        The complete {exam.EXAM.name} syllabus — {exam.SUBJECTS.length} subjects, {chapters} chapters, {topics} topics. Open a subject to drill chapters
        and topics, or jump straight into a timed test.
      </p>
      <Stagger className="subject-grid" style={{ marginTop: 32 }}>
        {exam.SUBJECTS.map(s => {
          const ts = s.chapters.flatMap(c => c.topics)
          const bank = ts.reduce((n, t) => n + topicCapacity(examId, t.id), 0)
          const pyqs = exam.pyqsOfSubject(s.id).length
          return (
            <motion.a
              key={s.id}
              href={href(`/subject/${s.id}`)}
              className={`subject-card hue-${s.color}`}
              variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } } }}
              onMouseMove={spotlight}
            >
              <div className="subject-icon">{s.icon}</div>
              <h3>{s.name}</h3>
              <p className="blurb">{s.blurb}</p>
              <div className="subject-meta">
                <span className="chip accent">{s.chapters.length} chapters · {ts.length} topics</span>
                <span className="chip">{bank.toLocaleString('en-IN')} questions</span>
                <span className="chip">{pyqs} PYQs</span>
              </div>
            </motion.a>
          )
        })}
      </Stagger>
    </main>
  )
}