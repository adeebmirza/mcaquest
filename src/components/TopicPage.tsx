import { useState } from 'react'
import { useExam } from '../examContext.ts'
import { getTopicQuestions, topicCapacityLabel } from '../gen/index.ts'
import { hasNotes } from '../notes/index.ts'
import QuestionCard from './QuestionCard.tsx'
import NotesView, { ssrSeed } from './NotesView.tsx'
import { Glider } from '../motion.tsx'
import { TEXT } from '../constants/text.ts'
import { examShortLabel } from '../seo.ts'

// Prerendered topic shells must hydrate with the same question set the SSR used;
// client-only mounts keep the fresh per-visit seed.
const prerenderedTopic = typeof document !== 'undefined' ? document.querySelector<HTMLElement>('article.notes[data-topic]')?.dataset.topic : null

export default function TopicPage({ id }: { id: string }) {
  const { id: examId, exam, href } = useExam()
  const topic = exam.getTopic(id)
  const notesAvailable = hasNotes(id)
  const [tab, setTab] = useState<'notes' | 'practice' | 'pyq'>(notesAvailable ? 'notes' : 'practice')
  const [batch, setBatch] = useState(0)
  const [questions, setQuestions] = useState(() => {
    if (!topic) return []
    const seeded = ssrSeed.current?.topic === id || prerenderedTopic === id
    return getTopicQuestions(examId, id, 10, seeded ? 424242 : (Date.now() % 100000) + 1)
  })
  const [loading, setLoading] = useState(false)

  if (!topic) return <main className="page container"><div className="empty"><div className="big">{TEXT.icons.empty}</div>{TEXT.topic.notFound} <a href={href('/subjects')} style={{ color: 'var(--amber)' }}>{TEXT.common.backToSubjects}</a></div></main>

  const pyqs = exam.pyqsOfTopic(id)
  const capacity = topicCapacityLabel(examId, id)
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
        <a href={href('/')}>{TEXT.common.home}</a> <span>/</span> <a href={href('/subjects')}>{TEXT.common.subjects}</a> <span>/</span>
        <a href={href(`/subject/${topic.subject.id}`)}>{topic.subject.short}</a> <span>/</span>
        <span>{topic.name}</span>
      </div>
      <div className="rise d1 page-head">
        <div style={{ flex: 1, minWidth: 240 }}>
          <h1 className="page-title">{TEXT.topic.pageTitle(topic.name, examShortLabel(exam))}</h1>
          <p className="page-sub">{TEXT.setup.topicSubtitle(topic)}</p>
          <div className="subject-meta" style={{ marginTop: 12 }}>
            <span className="chip accent">{TEXT.topic.practiceQuestions(capacity)}</span>
            <span className="chip">{TEXT.common.pyqCount(pyqs.length)}</span>
            <span className="chip">{TEXT.topic.workedSolutions}</span>
          </div>
        </div>
        <a href={href(`/setup/topic/${id}`)} className="btn btn-primary">{TEXT.topic.practiceTest}</a>
      </div>

      <div className="tabs rise d2" style={{ marginTop: 26 }}>
        {notesAvailable && (
          <button className={`tab ${tab === 'notes' ? 'active' : ''}`} onClick={() => setTab('notes')}>
            {tab === 'notes' && <Glider id="topic-tabs" />}
            <span className="tab-label">{TEXT.notes.notesTab}</span>
          </button>
        )}
        <button className={`tab ${tab === 'practice' ? 'active' : ''}`} onClick={() => setTab('practice')}>
          {tab === 'practice' && <Glider id="topic-tabs" />}
          <span className="tab-label">{TEXT.topic.practiceTab(questions.length)}</span>
        </button>
        <button className={`tab ${tab === 'pyq' ? 'active' : ''}`} onClick={() => setTab('pyq')}>
          {tab === 'pyq' && <Glider id="topic-tabs" />}
          <span className="tab-label">{TEXT.topic.pyqTab(pyqs.length)}</span>
        </button>
      </div>

      <div className="section" style={{ marginTop: 20 }}>
        {tab === 'notes' && (
          <>
            <p className="section-sub" style={{ marginBottom: 16 }}>
              {TEXT.notes.notesHint} <a href={href(`/notes/${id}`)} style={{ color: 'var(--amber)' }}>{TEXT.notes.openFull}</a>
            </p>
            <NotesView topicId={id} />
          </>
        )}
        {tab === 'practice' && (
          <>
            <p className="section-sub" style={{ marginBottom: 16 }}>
              {TEXT.topic.instructions}
            </p>
            {questions.map((q, i) => (
              <QuestionCard key={`${batch}-${i}-${q.q.slice(0, 24)}`} q={q} index={i} mode="browse" hueClass={hue} />
            ))}
            <div style={{ textAlign: 'center', marginTop: 8 }}>
              <button className="btn btn-ghost btn-lg" onClick={loadMore} disabled={loading}>
                {loading ? TEXT.topic.generating : TEXT.topic.loadMore}
              </button>
            </div>
          </>
        )}
        {tab === 'pyq' && (
          pyqs.length === 0 ? (
            <div className="empty">
              <div className="big">{TEXT.icons.inbox}</div>
              {TEXT.topic.noPyqs(exam.yearsLabel)}
            </div>
          ) : (
            <>
              <p className="section-sub" style={{ marginBottom: 16 }}>
                {TEXT.topic.actualQuestions(exam.shortName)}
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
