const KEY = 'forge-theme'

export function currentTheme(): 'dark' | 'light' {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function setTheme(t: string) {
  document.documentElement.dataset.theme = t
  try { localStorage.setItem(KEY, t) } catch {}
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#fbfafc' : '#211c2c')
}

export function toggleTheme() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark'
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (document.startViewTransition && !reduce) document.startViewTransition(() => setTheme(next))
  else setTheme(next)
  return next
}
