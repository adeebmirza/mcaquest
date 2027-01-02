import { motion } from 'framer-motion'
import { EXAMS } from '../data/exams.ts'
import { bankStats } from '../gen/index.ts'
import { Reveal, Stagger, Item, Counter, useSpotlight, EASE, heroStagger, heroItem } from '../motion.tsx'
import { formatCompact } from '../format.ts'
import { makeHref } from '../router.ts'
import { TEXT } from '../constants/text.ts'

const CARDS = TEXT.hub.cards

export default function Hub() {
  const spotlight = useSpotlight()
  return (
    <main>
      <header className="hero container">
        <motion.div className="hub-hero" variants={heroStagger} initial={false} animate="show">
          <motion.div variants={heroItem}>
            <span className="hero-kicker"><span className="dot" /> {TEXT.hub.kicker}</span>
          </motion.div>
          <motion.h1 variants={heroItem}>
            {TEXT.hub.title}<br /><span className="serif">{TEXT.hub.titleAccent}</span>
          </motion.h1>
          <motion.p className="hero-sub" variants={heroItem}>
            {TEXT.hub.subtitle}
          </motion.p>
          <motion.ul className="hero-badges" variants={heroItem} aria-label={TEXT.hub.highlightsLabel}>
            {TEXT.hub.highlights.map(h => <li key={h} className="hero-badge"><span aria-hidden="true">✓</span> {h}</li>)}
          </motion.ul>
          <motion.div className="hero-actions hub-actions" variants={heroItem}>
            <a href="#exam-cards" className="btn btn-primary btn-lg" onClick={e => { e.preventDefault(); document.getElementById('exam-cards')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{TEXT.hub.pickExam}</a>
            <a href={makeHref('nimcet')('/setup/full')} className="btn btn-ghost btn-lg">{TEXT.hub.quickMock}</a>
          </motion.div>
        </motion.div>

        <Stagger className="exam-cards" gap={0.12} id="exam-cards">
          {CARDS.map(c => {
            const bundle = EXAMS[c.id]
            const stats = bankStats(c.id)
            const topics = bundle.topicCount
            const schemes = [...new Set(bundle.EXAM.sections.map(s => TEXT.common.markingScheme(s.marks, s.neg)))]
            const pattern = [
              TEXT.common.questionShort(bundle.EXAM.totalQuestions),
              TEXT.common.marks(bundle.EXAM.totalMarks),
              TEXT.common.minutes(bundle.EXAM.durationMin),
              schemes.length === 1 ? schemes[0] : TEXT.hub.sectionalScheme(schemes[0])
            ]
            return (
              <motion.a
                key={c.id}
                href={makeHref(c.id)('/')}
                className={`exam-card hue-${c.hue}`}
                variants={{ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
                onMouseMove={spotlight}
              >
                <div className="exam-card-top">
                  <span className="exam-mark">{c.mark}</span>
                  <span className="chip accent">{c.tag}</span>
                </div>
                <h2>{bundle.EXAM.name}</h2>
                <div className="exam-fullname">{bundle.EXAM.fullName}</div>
                <p className="blurb">{c.blurb}</p>
                <div className="exam-pattern">
                  {pattern.map(p => <span key={p} className="chip">{p}</span>)}
                </div>
                <div className="exam-stats">
                  <div><div className="n"><Counter to={stats.total} format={n => `${formatCompact(n)}+`} /></div><div className="l">{TEXT.hub.stats.practiceQuestions}</div></div>
                  <div><div className="n"><Counter to={bundle.PYQS.length} /></div><div className="l">{TEXT.hub.stats.pyqs(bundle.yearsLabel)}</div></div>
                  <div><div className="n"><Counter to={topics} /></div><div className="l">{TEXT.hub.stats.syllabusTopics}</div></div>
                </div>
                <div className="exam-card-foot">
                  <span className="exam-date">{c.date}</span>
                  <span className="exam-cta">{TEXT.hub.enter}</span>
                </div>
              </motion.a>
            )
          })}
        </Stagger>
      </header>

      <section className="container section" aria-labelledby="hub-admissions-title">
        <div className="section-head"><h2 className="section-title" id="hub-admissions-title">{TEXT.admissions.hubHeading}</h2></div>
        <nav className="hub-admissions-links" aria-labelledby="hub-admissions-title">
          {CARDS.map(({ id }) => (
            <a key={id} href={makeHref(id)('/admissions')} className="btn btn-ghost">{TEXT.admissions.exams[id].title}</a>
          ))}
        </nav>
      </section>

      <section className="container section">
        <Reveal className="section-head"><h2 className="section-title">{TEXT.hub.systemTitle}</h2></Reveal>
        <Stagger className="subject-grid">
          {TEXT.hub.features.map(feature => (
            <Item className="panel" key={feature.title}>
              <div className="panel-title" style={{ color: `var(--${feature.tone})` }}>{feature.title}</div>
              <p style={{ color: 'var(--muted)', fontSize: 14 }}>{feature.body}</p>
            </Item>
          ))}
        </Stagger>
      </section>

      <Reveal className="container section" style={{ textAlign: 'center', paddingTop: 20, paddingBottom: 10 }}>
        <h2 className="section-title" style={{ fontSize: 28 }}>{TEXT.hub.closingTitle}</h2>
        <p className="section-sub" style={{ margin: '10px auto 24px', maxWidth: 520 }}>
          {TEXT.hub.closingSubtitle}
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          {CARDS.map((c, i) => (
            <a key={c.id} href={makeHref(c.id)('/setup/full')} className={`btn ${i === 0 ? 'btn-primary' : 'btn-ghost'} btn-lg`}>
              {TEXT.hub.fullMock(EXAMS[c.id].shortName, i === 0)}
            </a>
          ))}
        </div>
      </Reveal>
    </main>
  )
}
