import React from 'react'
import { motion } from 'framer-motion'
import { useExam } from '../examContext.js'
import { topicCapacity } from '../gen/index.js'
import { Stagger, useSpotlight, EASE } from '../motion.jsx'
import { TEXT } from '../constants/text.js'
import { seoName } from '../seo.js'

export default function Subjects() {
  const { id: examId, exam, href } = useExam()
  const spotlight = useSpotlight()
  const chapters = exam.chapterCount
  const topics = exam.topicCount
  return (
    <main className="page container">
      <div className="crumbs rise"><a href={href('/')}>{TEXT.common.home}</a> <span>/</span> <span>{TEXT.common.subjects}</span></div>
      <h1 className="page-title rise d1">{TEXT.subjects.title(seoName(exam))}</h1>
      <p className="page-sub rise d2">
        {TEXT.subjects.subtitle({ examName: exam.EXAM.name, subjects: exam.SUBJECTS.length, chapters, topics })}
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
                <span className="chip accent">{TEXT.common.chapterTopicCount(s.chapters.length, ts.length)}</span>
                <span className="chip">{TEXT.subjects.bankQuestions(bank.toLocaleString('en-IN'))}</span>
                <span className="chip">{TEXT.common.pyqCount(pyqs)}</span>
              </div>
            </motion.a>
          )
        })}
      </Stagger>
    </main>
  )
}
