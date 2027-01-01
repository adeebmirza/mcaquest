import { useExam } from '../examContext.ts'
import { EXAMS } from '../data/exams.ts'
import { hasNotes } from '../notes/index.ts'
import NotesView from './NotesView.tsx'
import { TEXT } from '../constants/text.ts'
import { examShortLabel } from '../seo.ts'

export default function NotesPage({ id }: { id: string }) {
  const { exam, href } = useExam()
  const topic = exam.getTopic(id)

  if (!topic || !hasNotes(id)) {
    return (
      <main className="page container">
        <div className="empty">
          <div className="big">{TEXT.icons.empty}</div>{TEXT.notes.notFound}
          <a href={href('/notes')} style={{ color: 'var(--amber)' }}>{TEXT.notes.allNotes}</a>
        </div>
      </main>
    )
  }

  const hue = `hue-${topic.subject.color}`
  const coveredBy = Object.values(EXAMS).filter(e => e.getTopic(id))
  const siblings = exam.topicsOfSubject(topic.subject.id).filter(t => hasNotes(t.id))
  const idx = siblings.findIndex(t => t.id === id)
  const prev = idx > 0 ? siblings[idx - 1] : null
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null
  const pyqCount = exam.pyqsOfTopic(id).length

  return (
    <main className={`page container ${hue}`}>
      <div className="crumbs rise">
        <a href={href('/')}>{TEXT.common.home}</a> <span>/</span>
        <a href={href('/notes')}>{TEXT.common.notes}</a> <span>/</span>
        <a href={href(`/subject/${topic.subject.id}`)}>{topic.subject.short}</a> <span>/</span>
        <span>{topic.name}</span>
      </div>
      <div className="rise d1 page-head">
        <div style={{ flex: 1, minWidth: 240 }}>
          <h1 className="page-title">{TEXT.notes.pageTitle(topic.name, examShortLabel(exam))}</h1>
          <p className="page-sub">{TEXT.notes.subtitle(topic.chapter.name, topic.subject.name)}</p>
          <div className="subject-meta" style={{ marginTop: 12 }}>
            <span className="chip accent">{TEXT.notes.coverageChip(coveredBy.map(e => e.shortName).join(' · '))}</span>
            {pyqCount > 0 && <span className="chip">{TEXT.notes.pyqPatterns(pyqCount)}</span>}
            <span className="chip">{TEXT.notes.formatChip}</span>
          </div>
        </div>
        <a href={href(`/topic/${id}`)} className="btn btn-primary">{TEXT.notes.practiceCta}</a>
      </div>

      <div className="section rise d2" style={{ marginTop: 26 }}>
        <NotesView topicId={id} />
      </div>

      <div className="notes-footer rise d3">
        {prev ? <a href={href(`/notes/${prev.id}`)} className="btn btn-ghost">{TEXT.icons.back} {prev.name}</a> : <span />}
        <a href={href('/notes')} className="btn btn-ghost">{TEXT.notes.allNotes}</a>
        {next ? <a href={href(`/notes/${next.id}`)} className="btn btn-ghost">{next.name} {TEXT.icons.forward}</a> : <span />}
      </div>
    </main>
  )
}