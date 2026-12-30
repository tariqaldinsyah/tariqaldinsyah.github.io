// The page scrolls natively, so the browser keeps it smooth even while something else is busy.
// Lenis only runs the jumps to a section, it never holds back the wheel or the trackpad.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis = null
export function startLenis() {
  if (reduced()) return () => {}
  lenis = new Lenis({ smoothWheel: false, eventsTarget: document.createElement('div') })
  const tick = (t) => lenis.raf(t * 1000)
  // a hand on the wheel or the screen always wins from a running jump
  const stop = () => { if (lenis.isScrolling === 'smooth') lenis.scrollTo(scrollY, { immediate: true, force: true }) }
  addEventListener('wheel', stop, { passive: true }); addEventListener('touchstart', stop, { passive: true })
  gsap.ticker.add(tick)
  return () => { removeEventListener('wheel', stop); removeEventListener('touchstart', stop); gsap.ticker.remove(tick); lenis.destroy(); lenis = null }
}
export const lockScroll = (on) => { if (on) lenis?.stop(); else lenis?.start() }
export function scrollToTarget(el, immediate) {
  if (!lenis) { if (el) el.scrollIntoView(); else window.scrollTo(0, 0); return }
  lenis.resize()
  if (el) lenis.scrollTo(el, { immediate, force: true, duration: 1.1 })
  else lenis.scrollTo(0, { immediate: true, force: true })
}
export function scrollToY(y) {
  if (!lenis) { window.scrollTo(0, y); return }
  lenis.resize()
  lenis.scrollTo(y, { immediate: true, force: true })
}

/* The page changed its length: positions that depend on the scroll are measured again, once it has been drawn. */
export function resettle() { requestAnimationFrame(() => requestAnimationFrame(() => { lenis?.resize(); ScrollTrigger.refresh() })) }
