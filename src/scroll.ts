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
