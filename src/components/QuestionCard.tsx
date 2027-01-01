import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useExam } from '../examContext.ts'
import { EASE } from '../motion.tsx'
import { isCorrect } from '../testRules.ts'
import { mathHtml } from '../math.ts'
import { TEXT } from '../constants/text.ts'
import type { Question } from '../types.ts'

const KEYS = TEXT.question.optionKeys

// Opens a prefilled GitHub issue so mistakes can be reported without an account on this site.
function reportUrl(examName: string, q: Question, index: number) {
  const plain = (s: string) => s.replace(/<[^>]+>/g, '').trim()
  const source = q.year ? `${examName} ${q.year}${q.n ? ` Q${q.n}` : ''}` : (q.topic || 'practice question')
  const title = `Question error: ${source}`
  const body = [
    `Page: ${typeof location !== 'undefined' ? location.href : ''}`,
    `Exam: ${examName}`,
    `Source: ${source}`,
    `Question ${index + 1}: ${plain(q.q)}`,
    '',
    'What is wrong?',
    ''
  ].join('\n')
  return `https://github.com/adeebmirza/mcaquest/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`
}

// mode: 'browse' (click reveals answer + solution) | 'test' (select only) | 'review' (locked, shows outcome)
interface QuestionCardProps {
  q: Question
  index: number
  mode?: 'browse' | 'test' | 'review'
  selected?: number | null
  onSelect?: (i: number) => void
  hueClass?: string
  startRevealed?: boolean
}

export default function QuestionCard({ q, index, mode = 'browse', selected, onSelect, hueClass = '', startRevealed = false }: QuestionCardProps) {
  const { exam } = useExam()
  const [revealed, setRevealed] = useState(startRevealed)
  const [pick, setPick] = useState<number | null>(null)
  // Same-paper hash changes retarget an already-mounted card; useState alone won't re-reveal it.
  useEffect(() => { if (startRevealed) setRevealed(true) }, [startRevealed])
  const topic = q.topic ? exam.getTopic(q.topic) : undefined
  const showOutcome = mode === 'review' || (mode === 'browse' && revealed)
  const sel = mode === 'browse' ? pick : selected

  const click = (i: number) => {
    if (mode === 'review') return
    if (mode === 'browse') {
      if (revealed) return
      setPick(i)
      setRevealed(true)
      onSelect?.(i)
    } else {
      onSelect?.(i)
    }
  }

  return (
    <motion.div
      className={`q-card ${hueClass}`}
      initial={mode === 'test' ? false : { opacity: 0, y: 16 }}
      whileInView={mode === 'test' ? undefined : { opacity: 1, y: 0 }}
      viewport={mode === 'test' ? undefined : { once: true, margin: '-30px' }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      <div className="q-head">
        <span className="q-num">{TEXT.question.number(index)}</span>
        {q.year && <span className="q-tag year">{exam.shortName} {q.year}</span>}
        {q.src === 'verified' && <span className="q-tag verified">{TEXT.question.verified}</span>}
        {q.src === 'paper' && <span className="q-tag paper">{TEXT.question.fullPaper}</span>}
        {q.src === 'memory' && <span className="q-tag memory">{TEXT.question.memoryBased}</span>}
        {q.dropped && <span className="q-tag dropped">{TEXT.question.dropped}</span>}
        {topic && <span className="q-tag">{topic.name}</span>}
        {q.difficulty && q.difficulty !== 'PYQ' && <span className={`q-tag diff-${q.difficulty}`}>{q.difficulty}</span>}
      </div>
      {q.img && (
        <div className="q-figure">
          <img src={q.img} alt={TEXT.question.figureAlt(q.n ?? index + 1)} loading="lazy" />
        </div>
      )}
      {q.passage && (
        <div className="passage-box">
          <h4>{q.passage.title}</h4>
          {q.passage.text}
        </div>
      )}
      <div className="q-text" dangerouslySetInnerHTML={{ __html: mathHtml(q.q) }} />
      <div className="q-options">
        {q.options.map((opt, i) => {
          let cls = 'q-opt'
          if (showOutcome) {
            if (isCorrect(q, i)) cls += ' correct'
            else if (i === sel) cls += ' wrong'
          } else if (i === sel) cls += ' selected'
          const locked = mode === 'review' || (mode === 'browse' && revealed)
          return (
            <motion.button
              key={i}
              className={cls}
              onClick={() => click(i)}
              disabled={locked}
              whileTap={locked ? undefined : { scale: 0.975 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
              <span className="key">{KEYS[i]}</span>
              <span dangerouslySetInnerHTML={{ __html: mathHtml(String(opt)) }} />
            </motion.button>
          )
        })}
      </div>
      {mode === 'browse' && !revealed && (
        <div className="q-actions">
          <button className="btn btn-ghost btn-sm" onClick={() => setRevealed(true)}>{TEXT.question.showAnswer}</button>
        </div>
      )}
      <AnimatePresence initial={false}>
        {showOutcome && q.sol && (
          <motion.div
            key="sol"
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: 'auto', opacity: 1, marginTop: 14 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            style={{ overflow: 'hidden' }}
          >
            <div className="q-sol" style={{ marginTop: 0 }}><strong>{TEXT.question.solution}</strong><span dangerouslySetInnerHTML={{ __html: mathHtml(q.sol) }} /></div>
          </motion.div>
        )}
      </AnimatePresence>
      {showOutcome && q.dropped && (
        <div className="q-sol" style={{ borderLeftColor: 'var(--faint)' }}><strong>{TEXT.question.droppedLabel}</strong>{TEXT.question.droppedExplanation}</div>
      )}
      {showOutcome && q.flag && (
        <div className="q-flag"><strong>{TEXT.question.sourceNote}</strong>{q.flag}</div>
      )}
      {(showOutcome || mode === 'test') && (
        <div className="q-report">
          <a href={reportUrl(exam.shortName, q, index)} target="_blank" rel="noopener noreferrer">{TEXT.question.reportError}</a>
        </div>
      )}
      {mode === 'review' && sel == null && !q.dropped && (
        <div className="q-sol" style={{ borderLeftColor: 'var(--faint)' }}><strong>{TEXT.question.notAttempted}</strong>{TEXT.question.correctAnswer(KEYS[q.answer])}</div>
      )}
    </motion.div>
  )
}
