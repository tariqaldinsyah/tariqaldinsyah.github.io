import { useLayoutEffect } from 'react'
import { gsap, reduced } from './scroll'

/* Ties a drawing to the scroll: draw(t) runs from 0 to 1 while its panel stays in view.
   steps[i] is the moment the i-th line of the list becomes the current one. With reduced motion the end state is shown. */
export function useScrub(ref, draw, steps) {
  useLayoutEffect(() => {
    const el = ref.current, li = [...el.querySelectorAll('.sig-steps li')], still = reduced()
    const st = { t: still ? 1 : 0 }
    const put = () => {
      const t = Math.min(1, st.t)
      draw(el, t)
      const n = steps.reduce((a, s, i) => (t >= s ? i : a), 0)
      li.forEach((l, i) => { l.classList.toggle('now', i === n); l.classList.toggle('past', i < n) })
    }
    put()
    if (still) return
    const track = el.closest('.ex-track'), panel = track.firstElementChild
    const tw = gsap.to(st, { t: 1.1, ease: 'none', onUpdate: put, scrollTrigger: { trigger: track, start: () => `top ${getComputedStyle(panel).top}`, end: () => `+=${track.offsetHeight - panel.offsetHeight}`, scrub: .4, invalidateOnRefresh: true } })
    return () => { tw.scrollTrigger?.kill(); tw.kill() }
  }, [ref, draw, steps])
}
export const part = (t, a, b) => { const v = Math.min(1, Math.max(0, (t - a) / (b - a))); return v * v * (3 - 2 * v) }
