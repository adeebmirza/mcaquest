import type { CSSProperties } from 'react'
import { motion } from 'framer-motion'
import Countdown from './Countdown.tsx'
import ExamPatternTable from './ExamPatternTable.tsx'
import { useExam } from '../examContext.ts'
import { bankStats } from '../gen/index.ts'
import { getHistory, getBestMock } from '../store.ts'
import { Reveal, Stagger, Item, Counter, Magnetic, useSpotlight, EASE, heroStagger, heroItem } from '../motion.tsx'
import { formatCompact, formatDate, formatTime } from '../format.ts'
import { TEXT } from '../constants/text.ts'
import { examFaqs, seoName } from '../seo.ts'

export default function Home() {
  const { id: examId, exam, href } = useExam()
  const { EXAM, SUBJECTS, PYQS, PYQ_YEARS } = exam
  const stats = bankStats(examId)
  const topicCount = exam.topicCount
  const best = getBestMock(examId)
  const history = getHistory(examId).slice(0, 3)
  const spotlight = useSpotlight()
  const preview = TEXT.home.preview
  const sample = preview.sample
  return (
    <main>
      <header className="hero container">
        <div className="hero-grid">
          <motion.div variants={heroStagger} initial={false} animate="show">
            <motion.div variants={heroItem}>
              <span className="hero-kicker"><span className="dot" /> {TEXT.home.kicker(EXAM.name, EXAM.fullName)}</span>
            </motion.div>
            <motion.h1 variants={heroItem}>
              {TEXT.home.title(seoName(exam))}<br /><span className="serif">{TEXT.home.titleAccent}</span>
            </motion.h1>
            <motion.p className="hero-sub" variants={heroItem}>
              {TEXT.home.subtitle({ years: PYQ_YEARS.length, bank: formatCompact(stats.total), marking: EXAM.markingLabel, date: EXAM.heroDate })}
            </motion.p>
            <motion.div className="hero-actions" variants={heroItem}>
              <Magnetic><a href={href('/setup/full')} className="btn btn-primary btn-lg">{TEXT.home.startFullMock(EXAM.totalQuestions, EXAM.durationMin)}</a></Magnetic>
              <a href={href('/pyq')} className="btn btn-ghost btn-lg">{TEXT.home.browsePyqs(PYQ_YEARS.length)}</a>
              <a href={href('/notes')} className="btn btn-ghost btn-lg">{TEXT.notes.subjectCta}</a>
              <a href={href('/admissions')} className="btn btn-ghost btn-lg">{TEXT.admissions.homeLink}</a>
            </motion.div>
            <motion.div variants={heroItem}><Countdown /></motion.div>
          </motion.div>
          <motion.div
            className="hero-art"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
          >
            <div className="preview-window" aria-hidden="true">
              <div className="preview-topbar">
                <div className="preview-dots"><i /><i /><i /></div>
                <span>{preview.windowTitle}</span>
                <span className="preview-status"><i /> {preview.autosave}</span>
              </div>
              <div className="preview-body">
                <aside className="preview-sidebar">
                  <div className="preview-brand"><img src={TEXT.brand.logo} alt="" /><span>{TEXT.brand.full}</span></div>
                  <div className="preview-nav-label">{preview.workspace}</div>
                  <div className="preview-nav-item"><i /> {preview.overview}</div>
                  <div className="preview-nav-item active"><i /> {preview.mockTests}</div>
                  <div className="preview-nav-item"><i /> {preview.previousPapers}</div>
                  <div className="preview-nav-item"><i /> {preview.topicPractice}</div>
                  <div className="preview-nav-label">{preview.progress}</div>
                  <div className="preview-nav-item"><i /> {preview.analytics}</div>
                  <div className="preview-nav-item"><i /> {preview.history}</div>
                </aside>
                <div className="preview-main">
                  <div className="preview-heading">
                    <div>
                      <span className="preview-eyebrow">{preview.eyebrow}</span>
                      <h2>{preview.title(EXAM.name)}</h2>
                      <p>{preview.subtitle}</p>
                    </div>
                    <span className="preview-timer">{formatTime(EXAM.durationMin * 60).padStart(8, '0')}</span>
                  </div>
                  <div className="preview-metrics">
                    <div className="preview-metric"><strong>{EXAM.totalQuestions}</strong><span>{preview.totalQuestions}</span></div>
                    <div className="preview-metric"><strong>{sample.answered}</strong><span>{preview.answered}</span></div>
                    <div className="preview-metric"><strong>{String(sample.marked).padStart(2, '0')}</strong><span>{preview.marked}</span></div>
                  </div>
                  <div className="preview-question">
                    <div className="preview-q-meta"><span>{preview.questionPosition(sample.current, EXAM.totalQuestions)}</span><span>{sample.subject}</span></div>
                    <div className="preview-q-text">{sample.question}</div>
                    <div className="preview-options">
                      {sample.options.map((option, index) => (
                        <div className={`preview-option ${index === sample.selected ? 'selected' : ''}`} key={option}>
                          <b>{sample.optionKeys[index]}</b> {option}
                        </div>
                      ))}
                    </div>
                    <div className="preview-question-foot"><span>{sample.saved}</span><span className="preview-next">{sample.next}</span></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        <Stagger className="stat-strip" gap={0.08}>
          <Item className="stat-cell" style={{ '--accent': 'var(--amber)' } as CSSProperties}>
            <div className="stat-num"><Counter to={stats.total} format={n => `${formatCompact(n)}+`} /></div>
            <div className="stat-label">{TEXT.home.stats.practiceQuestions}</div>
          </Item>
          <Item className="stat-cell" style={{ '--accent': 'var(--violet)' } as CSSProperties}>
            <div className="stat-num"><Counter to={PYQS.length} /></div>
            <div className="stat-label">{TEXT.home.stats.pyqs(exam.yearsLabel)}</div>
          </Item>
          <Item className="stat-cell" style={{ '--accent': 'var(--cyan)' } as CSSProperties}>
            <div className="stat-num"><Counter to={topicCount} /></div>
            <div className="stat-label">{TEXT.home.stats.syllabusTopics}</div>
          </Item>
          <Item className="stat-cell" style={{ '--accent': 'var(--rose)' } as CSSProperties}>
            <div className="stat-num"><Counter to={EXAM.totalMarks} /></div>
            <div className="stat-label">{TEXT.home.stats.marks}</div>
          </Item>
        </Stagger>
      </header>

      <section className="container section">
        <Reveal className="section-head">
          <h2 className="section-title">{TEXT.home.subjectsTitle}</h2>
          <a href={href('/subjects')} className="btn btn-ghost btn-sm">{TEXT.home.allSubjects}</a>
        </Reveal>
        <Stagger className="subject-grid">
          {SUBJECTS.map(s => (
            <motion.a
              key={s.id}
              href={href(`/subject/${s.id}`)}
              className={`subject-card hue-${s.color}`}
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
              onMouseMove={spotlight}
            >
              <div className="subject-icon">{s.icon}</div>
              <h3>{s.name}</h3>
              <p className="blurb">{s.blurb}</p>
              <div className="subject-meta">
                <span className="chip accent">{s.questions} {EXAM.qUnit}</span>
                <span className="chip">{TEXT.common.markingScheme(s.marks, s.negative)}</span>
                <span className="chip">{s.weight}</span>
              </div>
            </motion.a>
          ))}
        </Stagger>
      </section>

      <section className="container section">
        <Reveal className="section-head">
          <h2 className="section-title">{TEXT.home.patternTitle}</h2>
          <span className="section-sub">{TEXT.home.patternSummary(EXAM.mode, EXAM.durationMin, EXAM.negativePct)}</span>
        </Reveal>
        <Reveal className="table-wrap" delay={0.08}>
          <ExamPatternTable exam={exam} />
        </Reveal>
      </section>

      <section className="container section">
        <Reveal className="section-head"><h2 className="section-title">{TEXT.home.howItWorks}</h2></Reveal>
        <Stagger className="subject-grid">
          {TEXT.home.features.map(feature => (
            <Item className="panel" key={feature.title}>
              <div className="panel-title" style={{ color: `var(--${feature.tone})` }}>{feature.title}</div>
              <p style={{ color: 'var(--muted)', fontSize: 14 }}>{feature.body(exam)}</p>
            </Item>
          ))}
        </Stagger>
      </section>

      {(best || history.length > 0) && (
        <section className="container section">
          <Reveal className="section-head"><h2 className="section-title">{TEXT.home.recentForm}</h2></Reveal>
          {best && (
            <Reveal className="notice" style={{ borderColor: 'color-mix(in srgb, var(--amber) 35%, transparent)', background: 'color-mix(in srgb, var(--amber) 5%, transparent)' }}>
              <span className="ico" style={{ color: 'var(--amber)' }}>{TEXT.icons.star}</span>
              <span>{TEXT.home.bestMockPrefix}<strong style={{ color: 'var(--amber)' }}>{best.score} / {best.maxScore}</strong>{TEXT.home.bestMockSuffix(formatDate(best.date))}</span>
            </Reveal>
          )}
          {history.map((h, i) => (
            <Reveal className="hist-row" key={i} delay={i * 0.06}>
              <div>
                <div className="hist-title">{h.title}</div>
                <div className="hist-date">{formatDate(h.date, true)}</div>
              </div>
              <div className="hist-score">{h.score} / {h.maxScore}</div>
            </Reveal>
          ))}
        </section>
      )}

      <section className="container section">
        <Reveal className="section-head"><h2 className="section-title">{TEXT.home.faqTitle(EXAM.shortName)}</h2></Reveal>
        <div className="faq-list">
          {examFaqs(exam).map(f => (
            <details className="faq-item" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <Reveal className="container section" style={{ textAlign: 'center', paddingTop: 30, paddingBottom: 10 }}>
        <h2 className="section-title" style={{ fontSize: 30 }}>{TEXT.home.closingTitle}</h2>
        <p className="section-sub" style={{ margin: '10px auto 26px', maxWidth: 480 }}>
          {TEXT.home.closingSubtitle(EXAM.totalQuestions, EXAM.totalMarks, EXAM.seatLine)}
        </p>
        <Magnetic><a href={href('/setup/full')} className="btn btn-primary btn-lg">{TEXT.home.closingAction}</a></Magnetic>
      </Reveal>
    </main>
  )
}
