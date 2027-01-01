import { DEFAULT_EXAM, EXAMS } from './data/exams.ts'

export interface Route {
  examId: string
  prefixed: boolean
  parts: string[]
  query: URLSearchParams
  path: string
}

export function parsePath(pathname = location.pathname, search = location.search): Route {
  let parts = pathname.split('/').filter(Boolean)
  let examId = DEFAULT_EXAM
  let prefixed = false
  if (EXAMS[parts[0]]) {
    examId = parts[0]
    parts = parts.slice(1)
    prefixed = true
  }
  return { examId, prefixed, parts, query: new URLSearchParams(search), path: pathname }
}

export const withSlash = (path: string) => {
  if (path === '/') return '/'
  const hi = path.indexOf('#')
  const hash = hi >= 0 ? path.slice(hi) : ''
  const base = hi >= 0 ? path.slice(0, hi) : path
  const qi = base.indexOf('?')
  const query = qi >= 0 ? base.slice(qi) : ''
  const p = qi >= 0 ? base.slice(0, qi) : base
  return p.replace(/\/+$/, '') + '/' + query + hash
}

function withExamPrefix(path: string) {
  if (path === '/') return '/'
  const first = path.split('/').filter(Boolean)[0]
  const prefixed = EXAMS[first] ? path : `/${parsePath().examId}${path}`
  return withSlash(prefixed)
}

export const navigate = (path: string) => {
  history.pushState(null, '', withExamPrefix(path))
  window.dispatchEvent(new Event('app:navigate'))
}

export const makeHref = (examId: string) => (path: string) => (path === '/' ? `/${examId}/` : `/${examId}${withSlash(path)}`)

// Old bookmarked/shared links used hash routes (#/cuet/pyq?year=2024).
export function migrateLegacyHash() {
  const h = location.hash
  if (!h.startsWith('#/')) return
  const [path, qs] = h.slice(1).split('?')
  const target = withExamPrefix(path)
  history.replaceState(null, '', target + (qs ? `?${qs}` : ''))
}

export function interceptLinkClicks() {
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = (e.target as HTMLElement).closest?.('a[href]') as HTMLAnchorElement | null
    if (!a) return
    const href = a.getAttribute('href')
    if (!href || !href.startsWith('/') || a.target === '_blank' || a.hasAttribute('download')) return
    e.preventDefault()
    navigate(href)
  })
}
