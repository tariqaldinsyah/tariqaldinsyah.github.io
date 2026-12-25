import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../motion/scroll'
import { letIn } from '../motion/opening'

/* The first thing a visitor sees: a cursor drags a frame open on the drafting paper, and that frame is the cover.
   The real cover, menu and top bar are moved, so nothing has to be lifted away or swapped at the end. */
export default function Opening({ gone }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const root = document.documentElement, layer = ref.current
    const hero = document.querySelector('.hero')
    const q = gsap.utils.selector(layer)
    const [frame, hand, size] = [q('.op-frame')[0], q('.op-hand')[0], q('.op-size')[0]]
    const r = hero.getBoundingClientRect()
    const W = r.width, H = Math.min(r.height, innerHeight - r.top - 18)
    const p = { x: 0, y: 0, rest: 0 } // rest: the part of the cover below the screen edge
    const put = () => {
      const w = W * p.x, h = H * p.y + (r.height - H) * p.rest
      hero.style.clipPath = `inset(0 ${W - w}px ${r.height - h}px 0)`
      frame.style.width = `${w}px`; frame.style.height = `${h}px`
      hand.style.transform = `translate(${r.left + w}px, ${r.top + h}px)`
      size.textContent = `${Math.round(w)} × ${Math.round(h)}`
    }
    root.dataset.opening = ''
    let open = false
    const enter = () => { if (!open) { open = true; letIn() } }
    const ctx = gsap.context(() => {
      gsap.set(frame, { left: r.left, top: r.top })
      put()
    })
    const bars = ['.sidebar', '.topbar'].map((s) => document.querySelector(s))
    const tl = gsap.timeline({ onComplete: gone })
    ctx.add(() => {
      tl.from(q('.op-hand svg'), { x: 70, y: 90, opacity: 0, duration: .6, ease: 'power3.out' }, .05)
        .from(frame, { opacity: 0, duration: .15 }, .37)
        .to(p, { x: 1, duration: 1.25, ease: 'power3.inOut', onUpdate: put }, .40)
        .to(p, { y: 1, duration: 1.25, ease: 'power3.inOut' }, .46)
        .from(size, { opacity: 0, duration: .25 }, .75)
        .from(bars[0], { xPercent: -101, duration: .9, ease: 'power3.out' }, 1.10)
        .from(bars[1], { yPercent: -101, duration: .9, ease: 'power3.out' }, 1.10)
        .add(enter, 1.37)
        .to(p, { rest: 1, duration: .5, ease: 'power2.inOut', onUpdate: put }, 1.67)
        .to([size, hand], { opacity: 0, duration: .3 }, 1.67)
        .to(frame, { opacity: 0, duration: .45 }, 1.67)
    })
    // any input hurries it along, the movement itself stays whole
    const hurry = (e) => { if (e.cancelable && /wheel|touchmove/.test(e.type)) e.preventDefault(); tl.timeScale(5) }
    const on = ['wheel', 'touchmove', 'pointerdown', 'keydown']
    on.forEach((n) => addEventListener(n, hurry, { passive: false }))
    const end = () => { delete root.dataset.opening; hero.style.clipPath = '' }
    addEventListener('resize', gone)
    return () => { on.forEach((n) => removeEventListener(n, hurry)); removeEventListener('resize', gone); tl.kill(); ctx.revert(); end(); enter() }
  }, [gone])
  return (
    <div className="op" ref={ref} aria-hidden="true">
      <span className="op-frame"><i /><i /><i /><i /></span>
      <span className="op-hand"><b className="op-size num" /><svg width="28" height="28" viewBox="0 0 28 28"><path d="M3 3l8.2 21 3.3-9.500L24 11.200z" strokeWidth="1.75" strokeLinejoin="round" /></svg></span>
    </div>
  )
}
