import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useExam } from '../examContext.ts'
import QuestionCard from './QuestionCard.tsx'
import { TEXT } from '../constants/text.ts'
import { examShortLabel } from '../seo.ts'
import { scrollToId } from '../scroll.ts'

export default function PYQPage({ initialYear }: { initialYear?: string | null }) {
  const { exam, href } = useExam()
  const y = Number(initialYear)
  const year = exam.PYQ_YEARS.includes(y) ? y : exam.PYQ_YEARS[0]
  const [subject, setSubject] = useState('all')
  const [search, setSearch] = useState('')
  // Deep link from study notes: /{exam}/pyq/{year}/#q-{n}
  const hashN = Number(location.hash.match(/^#q-(\d+)$/)?.[1] || 0)

  useEffect(() => {
    if (!hashN) return
    // Immediate: an animated scroll across a whole paper gets derailed by lazy images
    // loading mid-flight, and a 1s flyby past 100 questions is not what a deep link wants.
    const t = setTimeout(() => scrollToId(`q-${hashN}`, true), 150)
    return () => clearTimeout(t)
  }, [hashN, year])

  const list = useMemo(() => {
    let l = exam.pyqsOfYear(year, subject)
    const s = search.trim().toLowerCase()
    if (s) l = l.filter(p => p.q.toLowerCase().includes(s) || p.options.some(o => String(o).toLowerCase().includes(s)))
    return l
  }, [exam, year, subject, search])

  // Render in batches so a 100-question paper doesn't block first paint in one mount.
  // The first rAF callback can run in the same frame as the mount (before first paint),
  // so growth is nested two frames deep — batches never delay first contentful paint.
  const [visible, setVisible] = useState(() => (hashN ? Math.max(5, hashN + 1) : 5))
  useEffect(() => { setVisible(hashN ? Math.max(5, hashN + 1) : 5) }, [list, hashN])
  useEffect(() => {
    if (visible >= list.length) return
    let inner = 0
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setVisible(v => Math.min(v + 15, list.length)))
    })
    return () => { cancelAnimationFrame(outer); cancelAnimationFrame(inner) }
  }, [visible, list.length])

  const yearItems = exam.pyqsOfYear(year)
  const verifiedCount = yearItems.filter(p => p.src === 'verified').length
  const paperCount = yearItems.filter(p => p.src === 'paper').length
  const droppedCount = yearItems.filter(p => p.dropped).length

  return (
    <main className="page container">
      <div className="crumbs rise"><a href={href('/')}>{TEXT.common.home}</a> <span>/</span> <a href={href('/pyq')}>{TEXT.common.pyqs}</a> <span>/</span> <span>{year}</span></div>
      <h1 className="page-title rise d1">{TEXT.pyq.title(examShortLabel(exam), year)}</h1>
      <p className="page-sub rise d2">
        {TEXT.pyq.subtitle({ questions: exam.PYQS.length, years: exam.PYQ_YEARS.length, examName: exam.shortName, yearRange: exam.yearsLabel })}
      </p>

      <div className="year-grid rise d3" style={{ marginTop: 26 }}>
        {exam.PYQ_YEARS.map(y => (
          <motion.a
            key={y}
            href={href(`/pyq/${y}`)}
            className={`year-card ${y === year ? 'active' : ''}`}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
          >
            <div className="year-num">{y}</div>
            <div className="year-count">{TEXT.common.questions(exam.pyqsOfYear(y).length)}</div>
          </motion.a>
        ))}
      </div>

      <div className="notice rise d4">
        <span className="ico">{TEXT.icons.info}</span>
        {paperCount > 0 ? (
          <span>
            <strong style={{ color: 'var(--violet)' }}>{TEXT.pyq.fullPaper(year)}</strong>{TEXT.pyq.fullPaperBody(yearItems.length, exam.EXAM.pyqPaperNotice || TEXT.pyq.defaultPaperNotice)}{droppedCount > 0 && TEXT.pyq.dropped(droppedCount)}
          </span>
        ) : verifiedCount === yearItems.length && verifiedCount > 0 ? (
          <span>
            <strong style={{ color: 'var(--green)' }}>{TEXT.pyq.officialPaper(year)}</strong>{TEXT.pyq.officialPaperBody(verifiedCount)}{droppedCount > 0 && TEXT.pyq.dropped(droppedCount, true)}
          </span>
        ) : verifiedCount > 0 ? (
          <span>
            {TEXT.pyq.mixedStart}<strong style={{ color: 'var(--green)' }}>{TEXT.pyq.verified}</strong>{TEXT.pyq.mixedMiddle(verifiedCount, year)}<strong style={{ color: 'var(--amber)' }}>{TEXT.pyq.memoryBased}</strong>{TEXT.pyq.mixedEnd}
          </span>
        ) : (
          <span>{exam.EXAM.pyqNote}</span>
        )}
      </div>

      <div className="filter-bar rise d4">
        <select className="select" value={subject} onChange={e => setSubject(e.target.value)} aria-label={TEXT.pyq.filterBySubject}>
          <option value="all">{TEXT.pyq.allSubjects}</option>
          {exam.SUBJECTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <input
          className="input"
          placeholder={TEXT.pyq.searchPlaceholder}
          value={search}
          onChange={e => setSearch(e.target.value)}
          aria-label={TEXT.pyq.searchLabel}
        />
        <span className="chip">{TEXT.pyq.shown(list.length)}</span>
        <a href={href(`/setup/pyq/${year}`)} className="btn btn-primary btn-sm">
          {TEXT.pyq.attemptTimed(exam.shortName, year)}
        </a>
      </div>

      <div className="section">
        {list.length === 0 ? (
          <div className="empty"><div className="big">{TEXT.icons.search}</div>{TEXT.pyq.empty}</div>
        ) : (
          list.slice(0, visible).map((q, i) => (
            <div key={q.id} id={`q-${q.n}`} className={`q-anchor ${q.n === hashN ? 'q-deeplink' : ''}`}>
              <QuestionCard q={q} index={i} mode="browse" startRevealed={q.n === hashN} hueClass={`hue-${exam.getSubject(q.subject)?.color || 'amber'}`} />
            </div>
          ))
        )}
      </div>
    </main>
  )
}
