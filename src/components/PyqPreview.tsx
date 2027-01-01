import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { getExam } from '../data/exams.ts'
import { EASE } from '../motion.tsx'
import { TEXT } from '../constants/text.ts'
import { mathHtml } from '../math.ts'
import { stopScroll, startScroll } from '../scroll.ts'

const KEYS = TEXT.question.optionKeys

export interface PyqRef { examId: string; year: number; n: number }

export default function PyqPreview({ cite, onClose }: { cite: PyqRef; onClose: () => void }) {
  const exam = getExam(cite.examId)
  const q = exam.PYQS.find(p => p.year === cite.year && p.n === cite.n)

  useEffect(() => {
    if (!q) { onClose(); return }
    stopScroll()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { startScroll(); window.removeEventListener('keydown', onKey) }
  }, [onClose, q])

  if (!q) return null
  const topic = exam.getTopic(q.topic)

  return createPortal(
    <motion.div
      className="pyq-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        className="pyq-modal"
        role="dialog"
        aria-modal="true"
        aria-label={TEXT.notes.pyqPreviewTitle(exam.shortName, q.year, q.n)}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.28, ease: EASE }}
        onClick={e => {
          // Let link clicks bubble to the document-level SPA interceptor (and the backdrop's onClose);
          // stopping them here would force a full page reload.
          if (!(e.target as HTMLElement).closest('a')) e.stopPropagation()
        }}
      >
        <div className="pyq-modal-head">
          <div className="pyq-modal-tags">
            <span className="q-tag year">{TEXT.notes.pyqPreviewTitle(exam.shortName, q.year, q.n)}</span>
            {q.src === 'verified' && <span className="q-tag verified">{TEXT.question.verified}</span>}
            {q.src === 'paper' && <span className="q-tag paper">{TEXT.question.fullPaper}</span>}
            {q.src === 'memory' && <span className="q-tag memory">{TEXT.question.memoryBased}</span>}
            {q.dropped && <span className="q-tag dropped">{TEXT.question.dropped}</span>}
            {topic && <span className="q-tag">{topic.name}</span>}
          </div>
          <button className="pyq-modal-close" onClick={onClose} aria-label={TEXT.notes.pyqClose} autoFocus>✕</button>
        </div>
        <div className="pyq-modal-body" data-lenis-prevent>
          {q.img && (
            <div className="q-figure">
              <img src={q.img} alt={TEXT.question.figureAlt(q.n)} loading="lazy" />
            </div>
          )}
          {q.passage && (
            <div className="passage-box">
              <h4>{q.passage.title}</h4>
              {q.passage.text}
            </div>
          )}
          <div className="q-text" dangerouslySetInnerHTML={{ __html: mathHtml(q.q) }} />
          <div className="pm-options">
            {q.options.map((opt, i) => (
              <div key={i} className={`pm-opt ${i === q.answer ? 'correct' : ''}`}>
                <span className="key">{KEYS[i]}</span>
                <span dangerouslySetInnerHTML={{ __html: mathHtml(String(opt)) }} />
                {i === q.answer && <span className="pm-tick" aria-hidden="true">✓</span>}
              </div>
            ))}
          </div>
          <div className="q-sol"><strong>{TEXT.notes.pyqPreviewAnswer}: {KEYS[q.answer]}.</strong> <span dangerouslySetInnerHTML={{ __html: mathHtml(q.sol) }} /></div>
          {q.dropped && (
            <div className="q-sol" style={{ borderLeftColor: 'var(--faint)' }}><strong>{TEXT.question.droppedLabel}</strong>{TEXT.question.droppedExplanation}</div>
          )}
          {q.flag && <div className="q-flag"><strong>{TEXT.question.sourceNote}</strong>{q.flag}</div>}
        </div>
        <div className="pyq-modal-foot">
          <a className="btn btn-ghost btn-sm" href={`/${cite.examId}/pyq/${cite.year}/#q-${cite.n}`}>{TEXT.notes.pyqViewPaper}</a>
          {topic && <a className="btn btn-primary btn-sm" href={`/${cite.examId}/topic/${q.topic}`}>{TEXT.notes.pyqPracticeTopic}</a>}
        </div>
      </motion.div>
    </motion.div>,
    document.body
  )
}