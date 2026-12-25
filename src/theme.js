const KEY = 'forge-theme'

export function currentTheme() {
  return document.documentElement.dataset.theme || 'dark'
}

export function setTheme(t) {
  document.documentElement.dataset.theme = t
  try { localStorage.setItem(KEY, t) } catch {}
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#f6f3ed' : '#060708')
}

export function toggleTheme() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark'
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (document.startViewTransition && !reduce) document.startViewTransition(() => setTheme(next))
  else setTheme(next)
  return next
}