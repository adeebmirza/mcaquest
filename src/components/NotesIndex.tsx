import { useExam } from '../examContext.ts'
import { hasNotes } from '../notes/index.ts'
import { TEXT } from '../constants/text.ts'
import { examShortLabel } from '../seo.ts'

export default function NotesIndex() {
  const { exam, href } = useExam()
  const total = exam.allTopics().filter(t => hasNotes(t.id)).length

  return (
    <main className="page container">
      <div className="crumbs rise"><a href={href('/')}>{TEXT.common.home}</a> <span>/</span> <span>{TEXT.common.notes}</span></div>
      <div className="rise d1 page-head">
        <div style={{ flex: 1, minWidth: 240 }}>
          <h1 className="page-title">{TEXT.notes.indexTitle(examShortLabel(exam))}</h1>
          <p className="page-sub">{TEXT.notes.indexSub(exam.shortName)}</p>
          <div className="subject-meta" style={{ marginTop: 12 }}>
            <span className="chip accent">{TEXT.notes.topicCount(total)}</span>
            <span className="chip">{TEXT.notes.formatChip}</span>
          </div>
        </div>
      </div>

      <div className="section">
        {exam.SUBJECTS.map(subject => {
          const withNotes = subject.chapters
            .map(ch => ({ ch, topics: ch.topics.filter(t => hasNotes(t.id)) }))
            .filter(g => g.topics.length > 0)
          return (
            <div key={subject.id} className={`chapter open hue-${subject.color}`} style={{ marginBottom: 14 }}>
              <div className="chapter-head" style={{ cursor: 'default' }}>
                <span>{subject.icon} {subject.name}</span>
                <span className="chapter-count">
                  {withNotes.length > 0 ? TEXT.notes.topicCount(withNotes.reduce((n, g) => n + g.topics.length, 0)) : TEXT.notes.comingSoon}
                </span>
              </div>
              {withNotes.length > 0 && (
                <div className="chapter-body">
                  {withNotes.map(({ ch, topics }) => (
                    <div key={ch.id}>
                      <div className="notes-group-label">{ch.name}</div>
                      {topics.map(t => (
                        <a key={t.id} href={href(`/notes/${t.id}`)} className="topic-row">
                          <span className="topic-name">{t.name}</span>
                          <span className="topic-meta">
                            <span className="pyq-badge">{TEXT.notes.readBadge}</span>
                            <span className="caret" style={{ color: 'var(--faint)', fontSize: 12 }}>{TEXT.icons.forward}</span>
                          </span>
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </main>
  )
}