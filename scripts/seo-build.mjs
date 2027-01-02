import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { marked } from 'marked'
import { JSDOM } from 'jsdom'
import { createServer } from 'vite'
import { TEXT } from '../src/constants/text.ts'
import { EXAMS } from '../src/data/exams.ts'
import { withSlash } from '../src/router.ts'
import { SITE, pageSeo, headTags, absoluteUrl, examShortLabel } from '../src/seo.ts'
import { noteTextHtml, slug } from '../src/notes/render.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

// The app renders against browser globals; jsdom stands in for them at build time.
function ssrGlobals(url) {
  const dom = new JSDOM('', { url })
  const { window } = dom
  window.matchMedia = q => ({ matches: false, media: q, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false } })
  const g = (key, value) => Object.defineProperty(globalThis, key, { value, configurable: true, writable: true })
  g('window', window)
  g('document', window.document)
  g('localStorage', window.localStorage)
  g('location', window.location)
  g('history', window.history)
  g('navigator', window.navigator)
  g('CustomEvent', window.CustomEvent)
  g('DOMParser', window.DOMParser)
  g('NodeFilter', window.NodeFilter)
  g('matchMedia', window.matchMedia)
  window.document.documentElement.dataset.theme = 'dark'
  return dom
}
ssrGlobals('http://localhost/')

const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { default: App } = await vite.ssrLoadModule('/src/App.tsx')
const { ssrSeed } = await vite.ssrLoadModule('/src/components/NotesView.tsx')

const noteIds = new Set(
  readdirSync(join(root, 'src/notes/content')).filter(f => f.endsWith('.md')).map(f => f.replace(/\.md$/, ''))
)
const hasNotes = id => noteIds.has(id)

const dist = join(root, 'dist')
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const routes = [{ seo: pageSeo({ kind: 'hub' }), priority: '1.0', renderApp: true }]
for (const exam of Object.values(EXAMS)) {
  routes.push({ seo: pageSeo({ kind: 'home', exam }), priority: '0.9' })
  routes.push({ seo: pageSeo({ kind: 'syllabus', exam }), priority: '0.8' })
  routes.push({ seo: pageSeo({ kind: 'admissions', exam }), priority: '0.8', renderApp: true })
  routes.push({ seo: pageSeo({ kind: 'subjects', exam }), priority: '0.7' })
  routes.push({ seo: pageSeo({ kind: 'notes-index', exam }), priority: '0.8' })
  // Prerendered so the route returns 200 (not 404) for crawlers and direct loads;
  // noindex, so it stays out of the sitemap.
  routes.push({ seo: pageSeo({ kind: 'setup', exam }), priority: '0.5', noSitemap: true })
  for (const subject of exam.SUBJECTS) {
    routes.push({ seo: pageSeo({ kind: 'subject', exam, subject }), priority: '0.7' })
    for (const chapter of subject.chapters) {
      for (const topic of chapter.topics) {
        const t = exam.getTopic(topic.id)
        // Topics with notes default to the notes tab — SSR the same seeded article
        // so the tab paints at FCP instead of shifting in after a client-side load.
        routes.push({ seo: pageSeo({ kind: 'topic', exam, topic: t }), priority: '0.6', notes: hasNotes(topic.id) ? { exam, topic: t, section: 'topic' } : undefined })
        if (hasNotes(topic.id)) routes.push({ seo: pageSeo({ kind: 'notes', exam, topic: t }), priority: '0.7', notes: { exam, topic: t } })
      }
    }
  }
  // The PYQ hub URL client-redirects to the latest paper (history.replaceState);
  // prerender it with that paper's head so direct loads get 200 and crawlers see
  // a canonical consolidating into the year URL. Kept out of the sitemap for the same reason.
  routes.push({ seo: pageSeo({ kind: 'pyq', exam, year: exam.PYQ_YEARS[0] }), writePath: `/${exam.id}/pyq`, priority: '0.8', noSitemap: true })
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

// Full-app SSR so the prerendered shell hydrates without mismatches and the
// painted LCP node survives React's mount.
function notesBody(exam, topic, section = 'notes') {
  const id = topic.id
  const md = readFileSync(join(root, 'src/notes/content', `${id}.md`), 'utf8')
  const html = noteTextHtml(md, m => marked.parse(m, { async: false }))
  const toc = [...md.matchAll(/^## (.+)$/gm)].map(m => ({ title: m[1].trim().replace(/^\d+[.)]\s+/, ''), id: slug(m[1]) }))
  return appBody(`/${exam.id}/${section}/${id}/`, { topic: id, html, toc })
}

function appBody(path, note = null) {
  const dom = ssrGlobals(`http://localhost${path}`)
  ssrSeed.current = note
  try {
    return renderToString(React.createElement(App))
  } finally {
    ssrSeed.current = null
    dom.window.close()
  }
}

function renderRoute(seo, notes, renderApp) {
  let html = template
  for (const re of MANAGED) html = html.replace(re, '')
  html = html.replace('</head>', () => `    ${headTags(seo)}\n  </head>`)
  const body = notes ? notesBody(notes.exam, notes.topic, notes.section) : renderApp ? appBody(withSlash(seo.path)) : null
  if (body) html = html.replace('<div id="root"></div>', () => `<div id="root" data-prerendered-path="${withSlash(seo.path)}">${body}</div>`)
  return html
}

const today = new Date().toISOString().slice(0, 10)
const urls = []
for (const { seo, priority, notes, renderApp, noSitemap, writePath } of routes) {
  const path = writePath || seo.path
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, renderRoute(seo, notes, renderApp))
  if (!noSitemap) urls.push(`  <url>\n    <loc>${absoluteUrl(path)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`)
}

writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)

// llms.txt (https://llmstxt.org): a markdown map of the site for AI assistants,
// regenerated from the same exam data as the routes so it never drifts.
const examList = Object.values(EXAMS)
const totalNotes = examList.reduce((n, e) => n + e.allTopics().filter(t => hasNotes(t.id)).length, 0)
const totalPyqs = examList.reduce((n, e) => n + e.PYQS.length, 0)
const llms = [
  `# ${SITE.name}`,
  '',
  `> Free preparation for NIMCET, CUET PG MCA and JMI MCA 2027: topic-wise study notes covering every previous-year question, ${totalPyqs}+ solved PYQs, unlimited practice questions and full-length CBT mock tests. No login, no paywall.`,
  '',
  `${SITE.name} covers the complete syllabus of three Indian MCA entrance exams — NIMCET (NIT Trichy), CUET PG MCA (NTA) and JMI MCA (Jamia Millia Islamia). Content is organised per exam: syllabus and exam pattern, subject/chapter/topic practice banks, ${totalNotes} topic-wise study notes, and year-wise solved previous-year papers. Every PYQ is tagged with its source year and question number, and each study note links to the exact PYQs it explains. Questions are either curated from official papers or generated parametrically with worked solutions. Built by ${SITE.maker.name} (${SITE.maker.url}).`,
  '',
  '## Exams',
  ''
]
for (const exam of examList) {
  llms.push(`- [${examShortLabel(exam)} 2027 Preparation](${absoluteUrl(`/${exam.id}`)}): ${exam.EXAM.name} hub — syllabus, study notes, PYQs ${exam.yearsLabel}, topic practice and free timed mock tests`)
  llms.push(`- [${TEXT.admissions.exams[exam.id].title}](${absoluteUrl(`/${exam.id}/admissions`)}): ${TEXT.admissions.directoryDescription}`)
}
llms.push('', '## Study notes', '')
for (const exam of examList) {
  llms.push(`### ${examShortLabel(exam)}`, '')
  llms.push(`- [All ${examShortLabel(exam)} notes](${absoluteUrl(`/${exam.id}/notes`)}): index of every topic note with theory, formulas, tricks, solved examples and PYQ-pattern FAQs`)
  for (const topic of exam.allTopics()) {
    if (hasNotes(topic.id)) llms.push(`- [${topic.name} Notes](${absoluteUrl(`/${exam.id}/notes/${topic.id}`)}): ${topic.name} for ${examShortLabel(exam)} — concepts, formulas, solved examples and the PYQs they explain`)
  }
  llms.push('')
}
llms.push('## Previous year question papers', '')
for (const exam of examList) {
  llms.push(`### ${examShortLabel(exam)}`, '')
  for (const year of exam.PYQ_YEARS) {
    llms.push(`- [${examShortLabel(exam)} ${year} Paper](${absoluteUrl(`/${exam.id}/pyq/${year}`)}): ${exam.pyqsOfYear(year).length} questions with answers and worked solutions, tagged by subject and topic`)
  }
  llms.push('')
}
llms.push('## Syllabus & subjects', '')
for (const exam of examList) {
  llms.push(`- [${examShortLabel(exam)} Syllabus 2027](${absoluteUrl(`/${exam.id}/syllabus`)}): official syllabus, exam pattern, marking scheme and PYQ-based chapter-wise weightage`)
  llms.push(`- [${examShortLabel(exam)} Subjects & Chapters](${absoluteUrl(`/${exam.id}/subjects`)}): every subject, chapter and topic with practice-bank sizes`)
  for (const subject of exam.SUBJECTS) {
    llms.push(`- [${examShortLabel(exam)} ${subject.name}](${absoluteUrl(`/${exam.id}/subject/${subject.id}`)}): ${subject.blurb}`)
  }
}
llms.push('')
writeFileSync(join(dist, 'llms.txt'), llms.join('\n'))

// Explicit allow rules for AI search/assistant crawlers so intent is unambiguous
// even if defaults change; the wildcard group already covers everything else.
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Amazonbot', 'Bytespider', 'CCBot', 'cohere-ai', 'Meta-ExternalAgent', 'Diffbot', 'YouBot', 'Mistralai-User']
const robots = `User-agent: *\nAllow: /\n\n${AI_BOTS.map(b => `User-agent: ${b}\nAllow: /`).join('\n\n')}\n\nSitemap: ${SITE.url}/sitemap.xml\n`
writeFileSync(join(dist, 'robots.txt'), robots)

await vite.close()
console.log(`SEO build: ${routes.length} prerendered routes, sitemap.xml, robots.txt and llms.txt written`)
