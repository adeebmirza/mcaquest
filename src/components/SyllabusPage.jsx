import React from 'react'
import { useExam } from '../examContext.js'
import { Reveal } from '../motion.jsx'
import ExamPatternTable from './ExamPatternTable.jsx'
import { TEXT } from '../constants/text.js'
import { seoName } from '../seo.js'

export default function SyllabusPage() {
  const { exam, href } = useExam()
  const { EXAM, SUBJECTS } = exam
  const topicCount = exam.topicCount
  return (
    <main className="page container">
      <div className="crumbs rise"><a href={href('/')}>{TEXT.common.home}</a> <span>/</span> <span>{TEXT.common.syllabus}</span></div>
      <h1 className="page-title rise d1">{TEXT.syllabus.title(seoName(exam))}</h1>
      <p className="page-sub rise d2">
        {TEXT.syllabus.subtitle({ subjects: SUBJECTS.length, topics: topicCount })}<a href={href('/subjects')} style={{ color: 'var(--amber)' }}>{TEXT.syllabus.subjectsArea}</a>{TEXT.syllabus.subtitleEnd}
      </p>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">{TEXT.syllabus.patternTitle}</h2>
          <span className="section-sub">{TEXT.syllabus.patternSummary(EXAM.mode, EXAM.durationMin, EXAM.negativePct)}</span>
        </div>
        <div className="table-wrap">
          <ExamPatternTable exam={exam} />
        </div>
        <div className="notice">
          <span className="ico">{TEXT.icons.info}</span>
          <span>{EXAM.patternNote}</span>
        </div>
      </section>

      {SUBJECTS.map((s, i) => (
        <Reveal key={s.id} className={`syl-subject hue-${s.color}`} delay={Math.min(i * 0.06, 0.24)} y={26}>
          <div className="section-head">
            <h2 className="section-title">
              <span style={{ color: `var(--${s.color})`, marginRight: 10 }}>{s.icon}</span>{s.name}
            </h2>
            <a href={href(`/subject/${s.id}`)} className="btn btn-ghost btn-sm">{TEXT.syllabus.practiceSubject(s.short)}</a>
          </div>
          <div className="syl-grid">
            {s.chapters.map(ch => (
              <div key={ch.id} className="syl-chapter">
                <h4>{ch.name}</h4>
                <ul>
                  {ch.topics.map(t => <li key={t.id}>{t.name}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      ))}

      <section className="section" style={{ textAlign: 'center', padding: '20px 0 10px' }}>
        <h2 className="section-title" style={{ fontSize: 26 }}>{TEXT.syllabus.closingTitle}</h2>
        <p className="section-sub" style={{ margin: '10px auto 22px', maxWidth: 460 }}>
          {TEXT.syllabus.closingSubtitle}
        </p>
        <a href={href('/subjects')} className="btn btn-primary btn-lg">{TEXT.syllabus.closingAction}</a>
      </section>
    </main>
  )
}
