import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { marked } from 'marked'
import { JSDOM } from 'jsdom'
import { EXAMS } from '../src/data/exams.ts'
import { SITE, pageSeo, headTags, absoluteUrl, examShortLabel } from '../src/seo.ts'
import { noteTextHtml, slug } from '../src/notes/render.ts'
import { TEXT } from '../src/constants/text.ts'

// typesetNotesHtml walks text nodes with browser APIs; give Node a DOM.
const { window } = new JSDOM('')
globalThis.DOMParser = window.DOMParser
globalThis.NodeFilter = window.NodeFilter

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const noteIds = new Set(
  readdirSync(join(root, 'src/notes/content')).filter(f => f.endsWith('.md')).map(f => f.replace(/\.md$/, ''))
)
const hasNotes = id => noteIds.has(id)

const dist = join(root, 'dist')
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const routes = [{ seo: pageSeo({ kind: 'hub' }), priority: '1.0' }]
for (const exam of Object.values(EXAMS)) {
  routes.push({ seo: pageSeo({ kind: 'home', exam }), priority: '0.9' })
  routes.push({ seo: pageSeo({ kind: 'syllabus', exam }), priority: '0.8' })
  routes.push({ seo: pageSeo({ kind: 'subjects', exam }), priority: '0.7' })
  routes.push({ seo: pageSeo({ kind: 'notes-index', exam }), priority: '0.8' })
  for (const subject of exam.SUBJECTS) {
    routes.push({ seo: pageSeo({ kind: 'subject', exam, subject }), priority: '0.7' })
    for (const chapter of subject.chapters) {
      for (const topic of chapter.topics) {
        routes.push({ seo: pageSeo({ kind: 'topic', exam, topic: exam.getTopic(topic.id) }), priority: '0.6' })
        if (hasNotes(topic.id)) routes.push({ seo: pageSeo({ kind: 'notes', exam, topic: exam.getTopic(topic.id) }), priority: '0.7', notes: { exam, topic: exam.getTopic(topic.id) } })
      }
    }
  }
  for (const year of exam.PYQ_YEARS) {
    routes.push({ seo: pageSeo({ kind: 'pyq', exam, year }), priority: '0.8' })
  }
}

const MANAGED = [
  /<title>[\s\S]*?<\/title>\s*/,
  /<meta name="description"[^>]*>\s*/,
  /<meta name="robots"[^>]*>\s*/,
  /<link rel="canonical"[^>]*>\s*/,
  /<meta property="og:[^"]*"[^>]*>\s*/g,
  /<meta name="twitter:[^"]*"[^>]*>\s*/g,
  /<script type="application\/ld\+json" data-seo="page">[\s\S]*?<\/script>\s*/
]

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Mirrors NotesPage + NotesView markup so the client's first render lands on an
// identical layout (no shift) and NotesView can seed its article from this DOM.
function notesBody(exam, topic) {
  const id = topic.id
  const md = readFileSync(join(root, 'src/notes/content', `${id}.md`), 'utf8')
  const article = noteTextHtml(md, m => marked.parse(m, { async: false }))
  const href = p => (p === '/' ? `/${exam.id}/` : `/${exam.id}${p.endsWith('/') ? p : `${p}/`}`)
  const coveredBy = Object.values(EXAMS).filter(e => e.getTopic(id))
  const siblings = exam.topicsOfSubject(topic.subject.id).filter(t => hasNotes(t.id))
  const idx = siblings.findIndex(t => t.id === id)
  const prev = idx > 0 ? siblings[idx - 1] : null
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null
  const pyqCount = exam.pyqsOfTopic(id).length
  const toc = [...md.matchAll(/^## (.+)$/gm)].map(m => ({ title: m[1].trim(), id: slug(m[1]) }))
  const tocHtml = toc.length > 2
    ? `<nav class="notes-toc" aria-label="${esc(TEXT.notes.toc)}"><div class="notes-toc-title">${esc(TEXT.notes.toc)}</div><ol>${toc.map(s => `<li><a href="#${s.id}">${esc(s.title)}</a></li>`).join('')}</ol></nav>`
    : ''
  return `<main class="page container hue-${topic.subject.color}">` +
    `<div class="crumbs rise"><a href="${href('/')}">${esc(TEXT.common.home)}</a> <span>/</span> <a href="${href('/notes')}">${esc(TEXT.common.notes)}</a> <span>/</span> <a href="${href(`/subject/${topic.subject.id}`)}">${esc(topic.subject.short)}</a> <span>/</span> <span>${esc(topic.name)}</span></div>` +
    `<div class="rise d1 page-head"><div style="flex:1;min-width:240px"><h1 class="page-title">${esc(TEXT.notes.pageTitle(topic.name, examShortLabel(exam)))}</h1><p class="page-sub">${esc(TEXT.notes.subtitle(topic.chapter.name, topic.subject.name))}</p><div class="subject-meta" style="margin-top:12px"><span class="chip accent">${esc(TEXT.notes.coverageChip(coveredBy.map(e => e.shortName).join(' · ')))}</span>${pyqCount > 0 ? `<span class="chip">${esc(TEXT.notes.pyqPatterns(pyqCount))}</span>` : ''}<span class="chip">${esc(TEXT.notes.formatChip)}</span></div></div><a href="${href(`/topic/${id}`)}" class="btn btn-primary">${esc(TEXT.notes.practiceCta)}</a></div>` +
    `<div class="section rise d2" style="margin-top:26px"><div class="notes-wrap"><div class="notes-actions"><button class="btn btn-ghost btn-sm">${esc(TEXT.notes.readingMode)}</button><button class="btn btn-ghost btn-sm">${esc(TEXT.notes.downloadPdf)}</button></div>${tocHtml}<article class="notes" data-topic="${id}">${article}</article></div></div>` +
    `<div class="notes-footer rise d3">${prev ? `<a href="${href(`/notes/${prev.id}`)}" class="btn btn-ghost">${TEXT.icons.back} ${esc(prev.name)}</a>` : '<span></span>'}<a href="${href('/notes')}" class="btn btn-ghost">${esc(TEXT.notes.allNotes)}</a>${next ? `<a href="${href(`/notes/${next.id}`)}" class="btn btn-ghost">${esc(next.name)} ${TEXT.icons.forward}</a>` : '<span></span>'}</div>` +
    `</main>`
}

function renderRoute(seo, notes) {
  let html = template
  for (const re of MANAGED) html = html.replace(re, '')
  html = html.replace('</head>', `    ${headTags(seo)}\n  </head>`)
  if (notes) html = html.replace('<div id="root"></div>', `<div id="root">${notesBody(notes.exam, notes.topic)}</div>`)
  return html
}

const today = new Date().toISOString().slice(0, 10)
const urls = []
for (const { seo, priority, notes } of routes) {
  const path = seo.path
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, renderRoute(seo, notes))
  urls.push(`  <url>\n    <loc>${absoluteUrl(path)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`)
}

writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`)

console.log(`SEO build: ${routes.length} prerendered routes, sitemap.xml and robots.txt written`)