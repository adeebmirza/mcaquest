import { useEffect, useRef, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { stopScroll, startScroll } from '../scroll.ts'
import { fillDiagrams } from '../notes/render.ts'
import { currentTheme } from '../theme.ts'
import { TEXT } from '../constants/text.ts'

interface NotesReaderProps {
  html: string
  title: string
  pdfBusy: boolean
  onClose: () => void
  onDownload: () => void
  onArticleClick: (e: MouseEvent) => void
}

export default function NotesReader({ html, title, pdfBusy, onClose, onDownload, onArticleClick }: NotesReaderProps) {
  const articleRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (articleRef.current) void fillDiagrams(articleRef.current, currentTheme())
  }, [html])

  useEffect(() => {
    stopScroll()
    const onKey = (e: KeyboardEvent) => {
      // Let the question preview (stacked above) consume Escape first.
      if (e.key === 'Escape' && !document.querySelector('.pyq-modal-backdrop')) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => { startScroll(); window.removeEventListener('keydown', onKey) }
  }, [onClose])

  return createPortal(
    <div className="reader" role="dialog" aria-modal="true" aria-label={TEXT.notes.readingMode}>
      <div className="reader-bar">
        <div className="reader-title">{title}</div>
        <div className="reader-actions">
          <button className="btn btn-ghost btn-sm" onClick={onDownload} disabled={pdfBusy}>
            {pdfBusy ? TEXT.notes.pdfPreparing : TEXT.notes.downloadPdf}
          </button>
          <button className="btn btn-primary btn-sm" onClick={onClose} autoFocus>{TEXT.notes.exitReading}</button>
        </div>
      </div>
      <div className="reader-scroll" data-lenis-prevent>
        <article ref={articleRef} className="notes reader-notes" onClick={onArticleClick} dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>,
    document.body
  )
}