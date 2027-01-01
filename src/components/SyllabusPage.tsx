import { useExam } from '../examContext.ts'
import { Reveal } from '../motion.tsx'
import ExamPatternTable from './ExamPatternTable.tsx'
import { TEXT } from '../constants/text.ts'
import { seoName } from '../seo.ts'

const fmtPct = (p: number) => (p === 0 ? '0%' : p < 9.95 ? `${p.toFixed(1)}%` : `${Math.round(p)}%`)

export default function SyllabusPage() {
  const { exam, href } = useExam()
  const { EXAM, SUBJECTS } = exam
  const topicCount = exam.topicCount
  const years = exam.yearsLabel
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
        <div className="notice notice-weight">
          <span className="ico">◔</span>
          <span><strong>{TEXT.syllabus.weightTitle}.</strong> {TEXT.syllabus.weightNote({ years, count: exam.PYQS.length })}</span>
        </div>
      </section>

      {SUBJECTS.map((s, i) => {
        const sw = exam.subjectWeight(s.id)
        const section = EXAM.sections.find(sec => sec.subject === s.id)
        const officialShare = section ? Math.round((section.total / EXAM.totalMarks) * 100) : 0
        const weights = s.chapters.map(ch => exam.chapterWeight(ch.id))
        const topPct = Math.max(...weights.map(w => w.pct))
        const drawn = s.chapters.filter((_, j) => weights[j].count > 0)
        return (
          <Reveal key={s.id} className={`syl-subject hue-${s.color}`} delay={Math.min(i * 0.06, 0.24)} y={26}>
            <div className="section-head">
              <h2 className="section-title">
                <span style={{ color: `var(--${s.color})`, marginRight: 10 }}>{s.icon}</span>{s.name}
                <span className="syl-share">{TEXT.syllabus.shareOfExam(`${officialShare}%`)}</span>
              </h2>
              <a href={href(`/subject/${s.id}`)} className="btn btn-ghost btn-sm">{TEXT.syllabus.practiceSubject(s.short)}</a>
            </div>
            <div className="syl-dist" role="img" aria-label={TEXT.syllabus.distCaption(s.short, years)}>
              {drawn.map(ch => {
                const w = exam.chapterWeight(ch.id)
                const idx = drawn.indexOf(ch)
                const shade = 95 - (idx * 55) / Math.max(1, drawn.length - 1)
                return (
                  <i
                    key={ch.id}
                    style={{ width: `${(w.pct / sw.pct) * 100}%`, background: `color-mix(in srgb, var(--accent) ${shade}%, transparent)` }}
                    title={TEXT.syllabus.weightTooltip(ch.name, fmtPct(w.pct), years)}
                  />
                )
              })}
            </div>
            <div className="syl-dist-legend">
              {s.chapters.map((ch, j) => {
                const w = weights[j]
                const drawIdx = drawn.indexOf(ch)
                const shade = drawIdx >= 0 ? 95 - (drawIdx * 55) / Math.max(1, drawn.length - 1) : 0
                return (
                  <span key={ch.id} className={`syl-legend-item${w.count ? '' : ' is-zero'}`} title={TEXT.syllabus.weightTooltip(ch.name, fmtPct(w.pct), years)}>
                    <i style={drawIdx >= 0 ? { background: `color-mix(in srgb, var(--accent) ${shade}%, transparent)` } : undefined} />
                    {ch.name}
                    <b>{sw.pct ? fmtPct((w.pct / sw.pct) * 100) : '0%'}</b>
                  </span>
                )
              })}
            </div>
            <div className="syl-grid">
              {s.chapters.map((ch, j) => {
                const w = weights[j]
                const barWidth = w.count ? Math.max(2, (w.pct / exam.maxChapterPct) * 100) : 0
                return (
                  <div key={ch.id} className="syl-chapter">
                    <div className="syl-chapter-head">
                      <h3>{ch.name}</h3>
                      <span className={`syl-pct${w.pct === topPct && w.count ? ' is-top' : ''}${w.count ? '' : ' is-zero'}`} title={TEXT.syllabus.weightTooltip(ch.name, fmtPct(w.pct), years)}>
                        {fmtPct(w.pct)}
                      </span>
                    </div>
                    <div className="syl-bar" aria-hidden="true"><i style={{ width: `${barWidth}%` }} /></div>
                    <div className="syl-meta">
                      {w.count
                        ? <>{TEXT.syllabus.qPerPaper(w.perPaper.toFixed(1))} <em>·</em> {TEXT.syllabus.pyqCount(w.count)}</>
                        : TEXT.syllabus.notAsked(years)}
                    </div>
                    <ul>
                      {ch.topics.map(t => {
                        const tw = exam.topicWeight(t.id)
                        return (
                          <li key={t.id}>
                            <span className="syl-tname">{t.name}</span>
                            <span className={`syl-tpct${tw.count ? '' : ' is-zero'}`} title={TEXT.syllabus.weightTooltip(t.name, fmtPct(tw.pct), years)}>
                              {tw.count ? fmtPct(tw.pct) : '—'}
                            </span>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )
              })}
            </div>
          </Reveal>
        )
      })}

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