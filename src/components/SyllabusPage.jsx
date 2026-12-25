import React from 'react'
import { SUBJECTS, EXAM } from '../data/syllabus.js'
import { Reveal } from '../motion.jsx'

export default function SyllabusPage() {
  const topicCount = SUBJECTS.reduce((n, s) => n + s.chapters.reduce((m, c) => m + c.topics.length, 0), 0)
  return (
    <main className="page container">
      <div className="crumbs rise"><a href="#/">Home</a> <span>/</span> <span>Syllabus</span></div>
      <h1 className="page-title rise d1">NIMCET 2027 Syllabus</h1>
      <p className="page-sub rise d2">
        The complete official syllabus — {SUBJECTS.length} subjects, {topicCount} topics — mapped one-to-one to practice
        banks and PYQs. Every topic below is clickable in the <a href="#/subjects" style={{ color: 'var(--amber)' }}>Subjects</a> area.
      </p>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">Exam pattern</h2>
          <span className="section-sub">{EXAM.mode} · {EXAM.durationMin} minutes · {EXAM.negativePct}% negative marking</span>
        </div>
        <div className="table-wrap">
          <table className="pattern-table">
            <thead>
              <tr><th>Section</th><th>Questions</th><th>Marks / Q</th><th>Negative / Q</th><th>Section total</th></tr>
            </thead>
            <tbody>
              {EXAM.sections.map(sec => {
                const s = SUBJECTS.find(x => x.id === sec.subject)
                return (
                  <tr key={sec.subject}>
                    <td><span style={{ color: `var(--${s.color})`, marginRight: 8 }}>{s.icon}</span>{s.name}</td>
                    <td className="num">{sec.q}</td>
                    <td className="num" style={{ color: 'var(--green)' }}>+{sec.marks}</td>
                    <td className="num" style={{ color: 'var(--red)' }}>−{sec.neg}</td>
                    <td className="num">{sec.total}</td>
                  </tr>
                )
              })}
              <tr>
                <td><strong>Total</strong></td>
                <td className="num"><strong>{EXAM.totalQuestions}</strong></td>
                <td></td><td></td>
                <td className="num" style={{ color: 'var(--amber)' }}><strong>{EXAM.totalMarks}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="notice">
          <span className="ico">ℹ</span>
          <span>
            Mathematics alone carries <strong style={{ color: 'var(--amber)' }}>600 of 960 marks</strong> — it decides your rank.
            Each wrong answer costs 25% of that question's marks. There is no sectional cutoff; the merit list is on total score.
          </span>
        </div>
      </section>

      {SUBJECTS.map((s, i) => (
        <Reveal key={s.id} className={`syl-subject hue-${s.color}`} delay={Math.min(i * 0.06, 0.24)} y={26}>
          <div className="section-head">
            <h2 className="section-title">
              <span style={{ color: `var(--${s.color})`, marginRight: 10 }}>{s.icon}</span>{s.name}
            </h2>
            <a href={`#/subject/${s.id}`} className="btn btn-ghost btn-sm">Practice {s.short} →</a>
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
        <h2 className="section-title" style={{ fontSize: 26 }}>Know the syllabus. Now own it.</h2>
        <p className="section-sub" style={{ margin: '10px auto 22px', maxWidth: 460 }}>
          Every topic above has a deep practice bank with worked solutions. Start anywhere.
        </p>
        <a href="#/subjects" className="btn btn-primary btn-lg">Browse subjects & chapters</a>
      </section>
    </main>
  )
}