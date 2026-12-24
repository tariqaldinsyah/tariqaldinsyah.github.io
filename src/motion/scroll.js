// Lenis (smooth wheel scrolling) driven by the GSAP ticker, plus one place to scroll from.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis = null
export function startLenis() {
  if (reduced()) return () => {}
  lenis = new Lenis({ lerp: .12, prevent: (n) => n.closest?.('.sidebar, dialog') })
  const tick = (t) => lenis.raf(t * 1000)
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)
  return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null }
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
