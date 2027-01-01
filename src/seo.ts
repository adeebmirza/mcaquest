import { EXAMS } from './data/exams.ts'
import type { ExamBundle, PageSeo, SeoRequest } from './types.ts'

export const SITE = {
  // Single source of truth for the production origin — change here if the domain differs.
  url: 'https://mcaquest.in',
  name: 'MCAQuest',
  tagline: 'NIMCET, CUET PG & JMI MCA 2027 prep — PYQs, topic practice and free CBT mock tests',
  ogImage: '/og-image.jpg',
  maker: {
    name: 'IntelliHelper',
    url: 'https://intellihelper.in',
    ui: 'IntelliHelper UI',
    uiUrl: 'https://ui.intellihelper.in/'
  }
}

const SEO_NAME: Record<string, string> = {
  nimcet: 'NIMCET 2027',
  cuet: 'CUET PG MCA 2027',
  jmi: 'JMI MCA 2027'
}

export const seoName = (exam: ExamBundle) => SEO_NAME[exam.id] || exam.EXAM.name
export const examShortLabel = (exam: ExamBundle) => seoName(exam).replace(' 2027', '')

export const absoluteUrl = (path: string) => `${SITE.url}${path === '/' ? '/' : path.replace(/\/+$/, '') + '/'}`

export function examFaqs(exam: ExamBundle) {
  const { EXAM } = exam
  const sectionLine = EXAM.sections
    .map(s => `${exam.getSubject(s.subject)?.short || s.subject} ${s.q} Q (+${s.marks}/−${s.neg})`)
    .join(', ')
  return [
    {
      q: `When is ${seoName(exam)} expected?`,
      a: `${EXAM.name} is expected in ${EXAM.heroDate} (${EXAM.dateLabel}). ${EXAM.shortName === 'CUET PG' ? 'NTA conducts CUET PG; the MCA paper code is SCQP09.' : `It is conducted by ${EXAM.conducting}.`} Watch the official notification for the exact date and application window.`
    },
    {
      q: `What is the ${EXAM.name} exam pattern?`,
      a: `${EXAM.totalQuestions} questions for ${EXAM.totalMarks} marks in ${EXAM.durationMin} minutes (${EXAM.mode}). Sections: ${sectionLine}.`
    },
    {
      q: `What is the negative marking in ${EXAM.shortName}?`,
      a: `${EXAM.negativeRule}. ${EXAM.patternNote}`
    },
    {
      q: `Are the ${EXAM.shortName} mock tests and PYQs on MCAQuest free?`,
      a: `Yes — every previous-year question, topic practice bank and full-length mock test on MCAQuest is free and works without login or signup. Your attempts are saved privately on your own device.`
    },
    {
      q: `Where do the ${EXAM.shortName} previous-year questions come from?`,
      a: EXAM.pyqNote
    },
    {
      q: `How should I prepare for ${EXAM.name}?`,
      a: `Start with the syllabus-mapped topic banks (each topic has hundreds of practice questions with worked solutions), study the year-wise PYQs to spot repeating patterns, then take full-length mocks under the real ${EXAM.durationMin}-minute timer and review every solution.`
    }
  ]
}

function breadcrumb(items: { name: string | undefined; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path)
    }))
  }
}

function webPage({ name, description, path, type = 'WebPage' }: { name: string; description: string; path: string; type?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: { '@type': 'WebSite', name: SITE.name, url: SITE.url },
    inLanguage: 'en',
    isAccessibleForFree: true,
    publisher: { '@type': 'Organization', name: SITE.maker.name, url: SITE.maker.url }
  }
}

function faqPage(exam: ExamBundle) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: examFaqs(exam).map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  }
}

export function siteJsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.maker.name,
      url: SITE.maker.url,
      logo: `${SITE.url}/intellihelper-logo.png`,
      sameAs: [SITE.maker.url, SITE.maker.uiUrl],
      description: `${SITE.maker.name} builds ${SITE.name} and the ${SITE.maker.ui} design system it uses.`
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      name: SITE.name,
      url: SITE.url,
      description: SITE.tagline,
      inLanguage: 'en',
      publisher: { '@id': `${SITE.url}/#organization` },
      creator: { '@id': `${SITE.url}/#organization` }
    }
  ]
}

// Pure: returns head data for a route. Used by the client head manager and the build-time prerender.
export function pageSeo({ kind, exam, year, subject, topic }: SeoRequest): PageSeo {
  const name = exam ? seoName(exam) : null
  const short = exam?.EXAM.shortName
  const homePath = exam ? `/${exam!.id}` : '/'
  const crumbs = exam ? [{ name: 'Home', path: '/' }, { name: short, path: homePath }] : [{ name: 'Home', path: '/' }]

  switch (kind) {
    case 'hub':
      return {
        title: 'MCAQuest — NIMCET, CUET PG & JMI MCA 2027 Prep, PYQs & Mocks',
        description: 'Free 2027 prep for NIMCET, CUET PG MCA (SCQP09) and JMI MCA: year-wise previous-year questions with solutions, syllabus-mapped topic banks and full-length CBT mock tests. No login.',
        path: '/',
        robots: 'index,follow,max-image-preview:large',
        jsonld: [
          webPage({ name: SITE.name, description: SITE.tagline, path: '/' }),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'MCA entrance exams covered by MCAQuest',
            itemListElement: Object.values(EXAMS).map((e, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: seoName(e),
              url: absoluteUrl(`/${e.id}`)
            }))
          }
        ]
      }
    case 'home':
      return {
        title: `${name} Preparation — Free Mock Tests, PYQs & Syllabus`,
        description: `Prepare for ${name} with ${exam!.PYQ_YEARS.length} years of solved previous-year papers (${exam!.yearsLabel}), a syllabus-mapped question bank and free full-length mock tests with the real marking scheme. No signup.`,
        path: homePath,
        robots: 'index,follow,max-image-preview:large',
        jsonld: [webPage({ name: `${name} Preparation`, description: SITE.tagline, path: homePath }), breadcrumb(crumbs), faqPage(exam!)]
      }
    case 'syllabus':
      return {
        title: `${short} Syllabus 2027 — Subject-wise Topics & Exam Pattern`,
        description: `Complete ${name} syllabus: ${exam!.SUBJECTS.length} subjects, ${exam!.chapterCount} chapters and ${exam!.topicCount} topics with the official exam pattern, marking scheme and topic-wise practice links.`,
        path: `${homePath}/syllabus`,
        robots: 'index,follow,max-image-preview:large',
        jsonld: [
          webPage({ name: `${short} Syllabus 2027`, description: `Official ${name} syllabus and exam pattern.`, path: `${homePath}/syllabus` }),
          breadcrumb([...crumbs, { name: 'Syllabus', path: `${homePath}/syllabus` }])
        ]
      }
    case 'subjects':
      return {
        title: `${short} 2027 Subjects & Chapters — Topic-wise Practice`,
        description: `All ${name} subjects and chapters with topic-wise practice banks, worked solutions and previous-year question counts. Drill any topic for free.`,
        path: `${homePath}/subjects`,
        robots: 'index,follow,max-image-preview:large',
        jsonld: [
          webPage({ name: `${short} Subjects & Chapters`, description: `Subject and chapter list for ${name}.`, path: `${homePath}/subjects`, type: 'CollectionPage' }),
          breadcrumb([...crumbs, { name: 'Subjects', path: `${homePath}/subjects` }])
        ]
      }
    case 'subject':
      return {
        title: `${short} ${subject!.name} Questions — Practice & PYQs`,
        description: `${subject!.name} practice for ${name}: chapter-wise topic banks with worked solutions plus every previous-year question from this subject. Free, no login.`,
        path: `${homePath}/subject/${subject!.id}`,
        robots: 'index,follow,max-image-preview:large',
        jsonld: [
          webPage({ name: `${short} ${subject!.name}`, description: subject!.blurb, path: `${homePath}/subject/${subject!.id}`, type: 'CollectionPage' }),
          breadcrumb([...crumbs, { name: 'Subjects', path: `${homePath}/subjects` }, { name: subject!.name, path: `${homePath}/subject/${subject!.id}` }])
        ]
      }
    case 'topic':
      return {
        title: `${topic!.name} — ${short} Questions with Solutions`,
        description: `Practice ${topic!.name} for ${name} (${topic!.chapter.name}, ${topic!.subject.name}): generated practice questions with worked solutions plus actual previous-year questions from this topic.`,
        path: `${homePath}/topic/${topic!.id}`,
        robots: 'index,follow,max-image-preview:large',
        jsonld: [
          webPage({ name: `${topic!.name} — ${short}`, description: `${topic!.name} practice and PYQs for ${name}.`, path: `${homePath}/topic/${topic!.id}`, type: 'CollectionPage' }),
          breadcrumb([...crumbs, { name: 'Subjects', path: `${homePath}/subjects` }, { name: topic!.subject.name, path: `${homePath}/subject/${topic!.subject.id}` }, { name: topic!.name, path: `${homePath}/topic/${topic!.id}` }])
        ]
      }
    case 'notes':
      return {
        title: `${topic!.name} Notes — ${short} 2027 Theory, Tricks & Solved Examples`,
        description: `Complete ${topic!.name} notes for ${name}: full theory, formulas, shortcut tricks, worked examples and FAQs covering every previous-year question pattern. Free, no login.`,
        path: `${homePath}/notes/${topic!.id}`,
        robots: 'index,follow,max-image-preview:large',
        jsonld: [
          webPage({ name: `${topic!.name} Notes — ${short}`, description: `${topic!.name} study notes with theory, tricks, solved examples and PYQ-pattern FAQs for ${name}.`, path: `${homePath}/notes/${topic!.id}`, type: 'LearningResource' }),
          breadcrumb([...crumbs, { name: 'Notes', path: `${homePath}/notes` }, { name: topic!.subject.name, path: `${homePath}/subject/${topic!.subject.id}` }, { name: topic!.name, path: `${homePath}/notes/${topic!.id}` }])
        ]
      }
    case 'notes-index':
      return {
        title: `${short} 2027 Study Notes — Topic-wise Theory, Tricks & Examples`,
        description: `Free topic-wise study notes for ${name}: complete theory, shortcut tricks, solved examples and PYQ-pattern FAQs for every computer science topic. Read, then practice.`,
        path: `${homePath}/notes`,
        robots: 'index,follow,max-image-preview:large',
        jsonld: [
          webPage({ name: `${short} Study Notes`, description: `Topic-wise notes for ${name} with theory, tricks, solved examples and FAQs.`, path: `${homePath}/notes`, type: 'CollectionPage' }),
          breadcrumb([...crumbs, { name: 'Notes', path: `${homePath}/notes` }])
        ]
      }
    case 'pyq': {
      const count = exam!.pyqsOfYear(year!).length
      const suffix = exam!.id === 'cuet' ? ' (SCQP09)' : ''
      return {
        title: `${short} ${year} Question Paper with Solutions${suffix}`,
        description: `All ${count} questions from the ${short} ${year} MCA entrance paper with answers and worked solutions, labelled by subject and topic. Attempt it as a free timed test.`,
        path: `${homePath}/pyq/${year}`,
        robots: 'index,follow,max-image-preview:large',
        jsonld: [
          webPage({ name: `${short} ${year} Question Paper with Solutions`, description: `${short} ${year} previous-year paper with worked solutions.`, path: `${homePath}/pyq/${year}`, type: 'CollectionPage' }),
          breadcrumb([...crumbs, { name: 'PYQs', path: `${homePath}/pyq` }, { name: String(year), path: `${homePath}/pyq/${year}` }])
        ]
      }
    }
    case 'setup':
      return {
        title: `Free ${short} Mock Test 2027 — Real Pattern | MCAQuest`,
        description: `Configure and start a free ${name} mock test with the real exam pattern, timer and marking scheme.`,
        path: `${homePath}/setup/full`,
        robots: 'noindex,follow',
        jsonld: []
      }
    default:
      return {
        title: `${SITE.name} — MCA Entrance Prep`,
        description: SITE.tagline,
        path: homePath,
        robots: 'noindex,follow',
        jsonld: []
      }
  }
}

export function headTags(seo: PageSeo) {
  const url = absoluteUrl(seo.path)
  const image = `${SITE.url}${SITE.ogImage}`
  const esc = (s: string) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${seo.robots}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1792" />`,
    `<meta property="og:image:height" content="1024" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`
  ]
  if (seo.jsonld.length) {
    tags.push(`<script type="application/ld+json" data-seo="page">${JSON.stringify(seo.jsonld)}</script>`)
  }
  return tags.join('\n    ')
}

function setMeta(attr: string, key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function applySeo(seo: PageSeo) {
  const url = absoluteUrl(seo.path)
  const image = `${SITE.url}${SITE.ogImage}`
  document.title = seo.title
  setMeta('name', 'description', seo.description)
  setMeta('name', 'robots', seo.robots)
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = url
  setMeta('property', 'og:type', 'website')
  setMeta('property', 'og:site_name', SITE.name)
  setMeta('property', 'og:title', seo.title)
  setMeta('property', 'og:description', seo.description)
  setMeta('property', 'og:url', url)
  setMeta('property', 'og:image', image)
  setMeta('name', 'twitter:card', 'summary_large_image')
  setMeta('name', 'twitter:title', seo.title)
  setMeta('name', 'twitter:description', seo.description)
  setMeta('name', 'twitter:image', image)
  let ld = document.head.querySelector<HTMLScriptElement>('script[data-seo="page"]')
  if (seo.jsonld.length) {
    if (!ld) {
      ld = document.createElement('script')
      ld.type = 'application/ld+json'
      ld.dataset.seo = 'page'
      document.head.appendChild(ld)
    }
    ld.textContent = JSON.stringify(seo.jsonld)
  } else if (ld) {
    ld.remove()
  }
}