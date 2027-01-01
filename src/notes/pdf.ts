// Client-side PDF export. Blocks are rasterized in small chunks (bounded canvas
// memory, no mid-line page cuts) and packed onto A4 pages. Libraries load lazily
// so they stay out of the main bundle.

import { fillDiagrams } from './render.ts'

const PAGE_W = 210
const PAGE_H = 297
const MARGIN = 14
const CONTENT_W = PAGE_W - MARGIN * 2
const CONTENT_H = PAGE_H - MARGIN * 2
const HOST_PX = 794
// Keep every chunk under one page height: 1000px * (182mm / 794px) ≈ 229mm < 269mm.
const MAX_CHUNK_PX = 1000

export async function downloadNotePdf(html: string, filename: string, title: string, onProgress?: (pct: number) => void): Promise<void> {
  const [{ jsPDF }, { default: html2canvas }] = await Promise.all([import('jspdf'), import('html2canvas-pro')])

  const safeTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const host = document.createElement('div')
  host.className = 'pdf-host pdf-light'
  host.innerHTML = `<article class="notes pdf-notes"><h1 class="pdf-title">${safeTitle}</h1>${html}</article>`
  document.body.appendChild(host)
  try {
    await document.fonts.ready
    const article = host.firstElementChild as HTMLElement
    await fillDiagrams(article, 'light')
    const blocks = [...article.children] as HTMLElement[]
    const chunks: HTMLElement[][] = []
    let cur: HTMLElement[] = []
    let curH = 0
    for (const b of blocks) {
      const h = b.offsetHeight + 14
      if (cur.length && curH + h > MAX_CHUNK_PX) { chunks.push(cur); cur = []; curH = 0 }
      cur.push(b)
      curH += h
    }
    if (cur.length) chunks.push(cur)

    const pdf = new jsPDF({ unit: 'mm', format: 'a4' })
    const pxToMm = CONTENT_W / HOST_PX
    let y = MARGIN
    let first = true
    for (let ci = 0; ci < chunks.length; ci++) {
      const wrap = document.createElement('div')
      for (const b of chunks[ci]) wrap.appendChild(b.cloneNode(true))
      article.appendChild(wrap)
      const canvas = await html2canvas(wrap, { scale: 2, backgroundColor: '#ffffff', logging: false })
      wrap.remove()
      let wMm = (canvas.width / 2) * pxToMm
      let hMm = (canvas.height / 2) * pxToMm
      if (hMm > CONTENT_H) { wMm *= CONTENT_H / hMm; hMm = CONTENT_H }
      if (!first && y + hMm > PAGE_H - MARGIN) { pdf.addPage(); y = MARGIN }
      pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', MARGIN + (CONTENT_W - wMm) / 2, y, wMm, hMm)
      y += hMm + 3
      first = false
      onProgress?.(Math.round(((ci + 1) / chunks.length) * 100))
    }
    const pages = pdf.getNumberOfPages()
    for (let i = 1; i <= pages; i++) {
      pdf.setPage(i)
      pdf.setFontSize(9)
      pdf.setTextColor(130)
      pdf.text(`${i} / ${pages}`, PAGE_W / 2, PAGE_H - 7, { align: 'center' })
    }
    pdf.save(filename)
  } finally {
    host.remove()
  }
}