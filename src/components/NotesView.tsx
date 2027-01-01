import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { AnimatePresence } from 'framer-motion'
import { loadNote } from '../notes/index.ts'
import { renderNoteHtml, fillDiagrams, slug } from '../notes/render.ts'
import { downloadNotePdf } from '../notes/pdf.ts'
import PyqPreview, { type PyqRef } from './PyqPreview.tsx'
import NotesReader from './NotesReader.tsx'
import { useExam } from '../examContext.ts'
import { scrollToId } from '../scroll.ts'
import { currentTheme } from '../theme.ts'
import { TEXT } from '../constants/text.ts'

interface Section { title: string; id: string }

// Captured at module evaluation, before React mounts against the prerendered shell.
const prerendered = typeof document !== 'undefined' ? document.querySelector<HTMLElement>('article.notes[data-topic]') : null
const seedTopic = prerendered?.dataset.topic ?? null
const seedHtml = prerendered?.innerHTML ?? null
const seedToc: Section[] = [...(prerendered?.closest('.notes-wrap')?.querySelectorAll<HTMLAnchorElement>('.notes-toc a[href^="#"]') ?? [])]
  .map(a => ({ title: (a.textContent ?? '').trim(), id: a.getAttribute('href')!.slice(1) }))

// Build-time seed: seo-build sets this per route before renderToString so the
// prerendered article and TOC match what the client hydrates.
export const ssrSeed: { current: { topic: string, html: string, toc: Section[] } | null } = { current: null }

export default function NotesView({ topicId }: { topicId: string }) {
  const { exam } = useExam()
  const buildSeed = ssrSeed.current?.topic === topicId ? ssrSeed.current : null
  const [html, setHtml] = useState<string | null>(() => buildSeed?.html ?? (seedTopic === topicId ? seedHtml : null))
  const [toc, setToc] = useState<Section[]>(() => buildSeed?.toc ?? (seedTopic === topicId ? seedToc : []))
  const [failed, setFailed] = useState(false)
  const [cite, setCite] = useState<PyqRef | null>(null)
  const [readerOpen, setReaderOpen] = useState(false)
  const [pdfBusy, setPdfBusy] = useState(false)
  const [pdfPct, setPdfPct] = useState(0)
  const [pdfError, setPdfError] = useState(false)
  const seededRef = useRef(seedTopic === topicId)
  const articleRef = useRef<HTMLElement>(null)
  const closeCite = useCallback(() => setCite(null), [])
  const closeReader = useCallback(() => setReaderOpen(false), [])

  const topicName = exam.getTopic(topicId)?.name ?? topicId

  useEffect(() => {
    let live = true
    const seeded = seededRef.current
    seededRef.current = false
    setFailed(false)
    setCite(null)
    setReaderOpen(false)
    setPdfError(false)
    if (seeded) return
    setHtml(null)
    setToc([])
    ;(async () => {
      const md = await loadNote(topicId)
      if (!live) return
      if (!md) { setFailed(true); return }
      setToc([...md.matchAll(/^## (.+)$/gm)].map(m => ({ title: m[1].trim().replace(/^\d+[.)]\s+/, ''), id: slug(m[1]) })))
      const out = await renderNoteHtml(md)
      if (!live) return
      setHtml(out)
    })().catch(err => { console.error(`[notes] render failed for ${topicId}`, err); if (live) setFailed(true) })
    return () => { live = false }
  }, [topicId])

  useEffect(() => {
    if (html !== null && articleRef.current) void fillDiagrams(articleRef.current, currentTheme())
  }, [html])

  const exportPdf = useCallback(async () => {
    if (pdfBusy || html === null) return
    setPdfBusy(true)
    setPdfError(false)
    setPdfPct(0)
    try {
      // The PDF host fills diagram placeholders with the light mermaid theme.
      await downloadNotePdf(html, `${slug(topicName)}-${exam.id}-notes.pdf`, TEXT.notes.pageTitle(topicName, exam.shortName), setPdfPct)
    } catch (err) {
      console.error(`[notes] PDF export failed for ${topicId}`, err)
      setPdfError(true)
    } finally {
      setPdfBusy(false)
    }
  }, [pdfBusy, html, topicId, topicName, exam.id])

  const onArticleClick = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    const a = (e.target as HTMLElement).closest?.('a[href*="/pyq/"]') as HTMLAnchorElement | null
    const m = a?.getAttribute('href')?.match(/^\/(nimcet|cuet|jmi)\/pyq\/(\d{4})\/#q-(\d+)$/)
    if (!m) return
    e.preventDefault()
    setCite({ examId: m[1], year: Number(m[2]), n: Number(m[3]) })
  }

  if (failed) return <div className="empty"><div className="big">{TEXT.icons.empty}</div>{TEXT.notes.failed}</div>
  return (
    <div className="notes-wrap">
      <div className="notes-actions">
        {pdfError && <span className="pdf-error" role="alert">{TEXT.notes.pdfFailed}</span>}
        <button className="btn btn-ghost btn-sm" onClick={() => setReaderOpen(true)} disabled={html === null}>{TEXT.notes.readingMode}</button>
        <button className="btn btn-ghost btn-sm" onClick={exportPdf} disabled={pdfBusy || html === null}>
          {pdfBusy ? `${TEXT.notes.pdfPreparing} ${pdfPct}%` : TEXT.notes.downloadPdf}
        </button>
      </div>
      {toc.length > 2 && (
        <nav className="notes-toc" aria-label={TEXT.notes.toc}>
          <div className="notes-toc-title">{TEXT.notes.toc}</div>
          <ol>
            {toc.map(s => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={e => { e.preventDefault(); scrollToId(s.id); history.replaceState(null, '', `#${s.id}`) }}
                >{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      {html === null ? (
        <div className="notes-skeleton" aria-label={TEXT.notes.loading}>
          <div className="sk-line w60" /><div className="sk-line w90" /><div className="sk-line w80" />
          <div className="sk-block" /><div className="sk-line w90" /><div className="sk-line w70" />
        </div>
      ) : (
        <article ref={articleRef} className="notes" data-topic={topicId} onClick={onArticleClick} dangerouslySetInnerHTML={{ __html: html }} />
      )}
      <AnimatePresence>
        {cite && <PyqPreview cite={cite} onClose={closeCite} />}
      </AnimatePresence>
      {readerOpen && (
        <NotesReader
          html={html ?? ''}
          title={TEXT.notes.pageTitle(topicName, exam.shortName)}
          pdfBusy={pdfBusy}
          onClose={closeReader}
          onDownload={exportPdf}
          onArticleClick={onArticleClick}
        />
      )}
    </div>
  )
}