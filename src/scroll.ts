import Lenis from 'lenis'

let lenis: Lenis | null = null

export function initSmoothScroll() {
  if (lenis) return lenis
  lenis = new Lenis({ duration: 1.1, smoothWheel: true })
  const raf = (time: number) => { lenis!.raf(time); requestAnimationFrame(raf) }
  requestAnimationFrame(raf)
  return lenis
}

export function destroySmoothScroll() {
  lenis?.destroy()
  lenis = null
}

export function scrollToTop(immediate = false) {
  if (lenis) lenis.scrollTo(0, { immediate })
  else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
}

export function scrollToId(id: string, immediate = false) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -80, immediate })
  else el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' })
}

// Ref-counted: the reading mode and the question preview can both hold a lock.
let locks = 0
export function stopScroll() { locks++; lenis?.stop() }
export function startScroll() { locks = Math.max(0, locks - 1); if (!locks) lenis?.start() }
