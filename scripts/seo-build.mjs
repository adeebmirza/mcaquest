import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { EXAMS } from '../src/data/exams.ts'
import { SITE, pageSeo, headTags, absoluteUrl } from '../src/seo.ts'

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const routes = [{ seo: pageSeo({ kind: 'hub' }), priority: '1.0' }]
for (const exam of Object.values(EXAMS)) {
  routes.push({ seo: pageSeo({ kind: 'home', exam }), priority: '0.9' })
  routes.push({ seo: pageSeo({ kind: 'syllabus', exam }), priority: '0.8' })
  routes.push({ seo: pageSeo({ kind: 'subjects', exam }), priority: '0.7' })
  for (const subject of exam.SUBJECTS) {
    routes.push({ seo: pageSeo({ kind: 'subject', exam, subject }), priority: '0.7' })
    for (const chapter of subject.chapters) {
      for (const topic of chapter.topics) {
        routes.push({ seo: pageSeo({ kind: 'topic', exam, topic: exam.getTopic(topic.id) }), priority: '0.6' })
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

function renderRoute(seo) {
  let html = template
  for (const re of MANAGED) html = html.replace(re, '')
  return html.replace('</head>', `    ${headTags(seo)}\n  </head>`)
}

const today = new Date().toISOString().slice(0, 10)
const urls = []
for (const { seo, priority } of routes) {
  const path = seo.path
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, renderRoute(seo))
  urls.push(`  <url>\n    <loc>${absoluteUrl(path)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`)
}

writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`)

console.log(`SEO build: ${routes.length} prerendered routes, sitemap.xml and robots.txt written`)