import React, { useState } from 'react'
import { useExam } from '../examContext.js'
import { getTopicQuestions, topicCapacity, hasGenerator } from '../gen/index.js'
import QuestionCard from './QuestionCard.jsx'
import { Glider } from '../motion.jsx'

export default function TopicPage({ id }) {
  const { id: examId, exam, href } = useExam()
  const topic = exam.getTopic(id)
  const [tab, setTab] = useState('practice')
  const [batch, setBatch] = useState(0)
  const [questions, setQuestions] = useState(() => topic ? getTopicQuestions(examId, id, 10, (Date.now() % 100000) + 1) : [])
  const [loading, setLoading] = useState(false)

  if (!topic) return <main className="page container"><div className="empty"><div className="big">∅</div>Topic not found. <a href={href('/subjects')} style={{ color: 'var(--amber)' }}>Back to subjects</a></div></main>

  const pyqs = exam.pyqsOfTopic(id)
  const cap = topicCapacity(examId, id)
  const hue = `hue-${topic.subject.color}`

  const loadMore = () => {
    setLoading(true)
    setTimeout(() => {
      const seen = new Set(questions.map(q => q.q))
      const fresh = getTopicQuestions(examId, id, 10, (Date.now() % 100000) + batch * 7919 + 13).filter(q => !seen.has(q.q))
      setQuestions(prev => [...prev, ...fresh])
      setBatch(b => b + 1)
      setLoading(false)
    }, 60)
  }

  return (
    <main className={`page container ${hue}`}>
      <div className="crumbs rise">
        <a href={href('/')}>Home</a> <span>/</span> <a href={href('/subjects')}>Subjects</a> <span>/</span>
        <a href={href(`/subject/${topic.subject.id}`)}>{topic.subject.short}</a> <span>/</span>
        <span>{topic.name}</span>
      </div>
      <div className="rise d1" style={{ display: 'flex', gap: 18, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 240 }}>
          <h1 className="page-title">{topic.name}</h1>
          <p className="page-sub">{topic.chapter.name} · {topic.subject.name}</p>
          <div className="subject-meta" style={{ marginTop: 12 }}>
            <span className="chip accent">{hasGenerator(examId, id) && cap >= 400 ? '400+' : cap} practice questions</span>
            <span className="chip">{pyqs.length} PYQ{pyqs.length === 1 ? '' : 's'}</span>
            <span className="chip">worked solutions on every question</span>
          </div>
        </div>
        <a href={href(`/setup/topic/${id}`)} className="btn btn-primary">⚡ Practice test</a>
      </div>

      <div className="tabs rise d2" style={{ marginTop: 26 }}>
        <button className={`tab ${tab === 'practice' ? 'active' : ''}`} onClick={() => setTab('practice')}>
          {tab === 'practice' && <Glider id="topic-tabs" />}
          <span className="tab-label">Practice ({questions.length})</span>
        </button>
        <button className={`tab ${tab === 'pyq' ? 'active' : ''}`} onClick={() => setTab('pyq')}>
          {tab === 'pyq' && <Glider id="topic-tabs" />}
          <span className="tab-label">PYQs ({pyqs.length})</span>
        </button>
      </div>

      <div className="section" style={{ marginTop: 20 }}>
        {tab === 'practice' && (
          <>
            <p className="section-sub" style={{ marginBottom: 16 }}>
              Click an option to lock your answer and reveal the worked solution. Fresh questions every batch.
            </p>
            {questions.map((q, i) => (
              <QuestionCard key={`${batch}-${i}-${q.q.slice(0, 24)}`} q={q} index={i} mode="browse" hueClass={hue} />
            ))}
            <div style={{ textAlign: 'center', marginTop: 8 }}>
              <button className="btn btn-ghost btn-lg" onClick={loadMore} disabled={loading}>
                {loading ? 'Generating…' : '＋ Load 10 more questions'}
              </button>
            </div>
          </>
        )}
        {tab === 'pyq' && (
          pyqs.length === 0 ? (
            <div className="empty">
              <div className="big">📭</div>
              No PYQs recorded from this topic in {exam.yearsLabel}. Drill the practice bank instead — it covers everything the exam can ask.
            </div>
          ) : (
            <>
              <p className="section-sub" style={{ marginBottom: 16 }}>
                Actual {exam.shortName} questions from this topic, newest first.
              </p>
              {[...pyqs].sort((a, b) => b.year - a.year).map((q, i) => (
                <QuestionCard key={q.id} q={q} index={i} mode="browse" hueClass={hue} />
              ))}
            </>
          )
        )}
      </div>
    </main>
  )
}