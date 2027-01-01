import { linkifyCitations } from './citeLinks.ts'
import { typesetNotesHtml } from '../math.ts'

export const slug = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

const MERMAID_BLOCK = /```mermaid[ \t]*\n([\s\S]*?)```/g

// Text-first pipeline shared by the client and the SEO prerender: mermaid blocks
// become placeholders so the article paints before the mermaid chunk loads.
export function noteTextHtml(md: string, parse: (md: string) => string): string {
  const withPlaceholders = linkifyCitations(md).replace(
    MERMAID_BLOCK,
    (_, code: string) => `<div class="mermaid-diagram mermaid-pending" data-mmd="${encodeURIComponent(code.trim())}"></div>`
  )
  const raw = parse(withPlaceholders)
  const withIds = raw.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, d, t) => `<h${d} id="${slug(t)}">${t}</h${d}>`)
  return typesetNotesHtml(withIds)
}

export async function renderNoteHtml(md: string): Promise<string> {
  const { marked } = await import('marked')
  return noteTextHtml(md, m => marked.parse(m, { async: false }) as string)
}

const DIAGRAM_LABELS: Record<string, string> = {
  flowchart: 'Flowchart',
  graph: 'Flowchart',
  sequenceDiagram: 'Sequence diagram',
  classDiagram: 'Class diagram',
  stateDiagram: 'State diagram',
  'stateDiagram-v2': 'State diagram',
  erDiagram: 'Entity-relationship diagram',
  gantt: 'Gantt chart',
  pie: 'Pie chart',
  mindmap: 'Mind map'
}

let mmdSeq = 0
// mermaid.initialize is global state; serialize fills so concurrent themes
// (reader dark + PDF light) never interleave configure/render.
let queue: Promise<void> = Promise.resolve()

async function doFill(container: ParentNode, theme: 'dark' | 'light'): Promise<void> {
  const nodes = [...container.querySelectorAll<HTMLElement>('.mermaid-pending[data-mmd]')]
  if (!nodes.length) return
  const { default: mermaid } = await import('mermaid')
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    theme: theme === 'light' ? 'default' : 'dark',
    fontFamily: 'Inter, sans-serif',
    flowchart: { curve: 'basis' },
    themeVariables: { fontSize: '14px' }
  })
  for (const el of nodes) {
    const code = decodeURIComponent(el.dataset.mmd ?? '')
    const id = `mmd-${++mmdSeq}-${Date.now()}`
    try {
      const { svg } = await mermaid.render(id, code)
      el.innerHTML = svg
      const svgEl = el.querySelector('svg')
      svgEl?.setAttribute('role', 'img')
      svgEl?.setAttribute('aria-label', DIAGRAM_LABELS[code.split(/[\s\n]/, 1)[0]] ?? 'Diagram')
    } catch (err) {
      console.warn('[notes] diagram failed', err)
      document.getElementById(`d${id}`)?.remove()
      const pre = document.createElement('pre')
      pre.textContent = code
      el.replaceChildren(pre)
    }
    el.classList.remove('mermaid-pending')
    el.removeAttribute('data-mmd')
  }
}

export function fillDiagrams(container: ParentNode, theme: 'dark' | 'light'): Promise<void> {
  const run = queue.then(() => doFill(container, theme))
  queue = run.catch(() => {})
  return run
}