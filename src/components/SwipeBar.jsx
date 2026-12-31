import { useLayoutEffect, useRef } from 'react'
import { useSmall } from '../lib/useSmall'
import { reduced } from '../motion/scroll'

/* The bar under a row that is swiped sideways. It belongs to the element before it, shows how far the row is, and can be dragged or tapped.
   Hidden when everything fits. The row itself takes the keyboard, so this is for the eye and the finger only. */
export default function SwipeBar({ always }) {
  const phone = useSmall(), small = always || phone, ref = useRef(null)
  useLayoutEffect(() => {
    if (!small) return
    const bar = ref.current, row = bar.previousElementSibling, thumb = bar.firstElementChild.firstElementChild
    const put = () => {
      const part = row.clientWidth / row.scrollWidth, room = row.scrollWidth - row.clientWidth
      bar.toggleAttribute('data-off', room < 8)
      thumb.style.width = `${part * 100}%`; thumb.style.left = `${room ? row.scrollLeft / room * (1 - part) * 100 : 0}%`
    }
    const go = (e) => {
      const r = bar.getBoundingClientRect(), part = row.clientWidth / row.scrollWidth, at = Math.min(1, Math.max(0, ((e.clientX - r.left) / r.width - part / 2) / (1 - part)))
      row.scrollTo({ left: at * (row.scrollWidth - row.clientWidth), behavior: 'instant' })
    }
    const down = (e) => { bar.setPointerCapture(e.pointerId); row.style.scrollSnapType = 'none'; go(e) }
    const move = (e) => { if (bar.hasPointerCapture(e.pointerId)) go(e) }
    const up = () => { row.style.scrollSnapType = '' }
    // a row of tabs brings the chosen one into view
    const show = () => {
      const on = row.querySelector('[aria-pressed="true"], [aria-selected="true"]')
      if (!on) return
      const a = on.getBoundingClientRect(), b = row.getBoundingClientRect()
      if (a.left < b.left + 24 || a.right > b.right - 24) row.scrollBy({ left: a.left + a.width / 2 - b.left - b.width / 2, behavior: reduced() ? 'instant' : 'smooth' })
    }
    const mo = new MutationObserver(() => { put(); show() })
    if (always) mo.observe(row, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed', 'aria-selected'] })
    put()
    const ro = new ResizeObserver(put); ro.observe(row); for (const c of row.children) ro.observe(c)
    row.addEventListener('scroll', put, { passive: true }); row.addEventListener('load', put, true)
    bar.addEventListener('pointerdown', down); bar.addEventListener('pointermove', move); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up)
    return () => { ro.disconnect(); mo.disconnect(); row.removeEventListener('scroll', put); row.removeEventListener('load', put, true); bar.removeEventListener('pointerdown', down); bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); bar.removeEventListener('pointercancel', up) }
  }, [small, always])
  return small ? <div className="swipe-bar" ref={ref} aria-hidden="true"><span><i /></span></div> : null
}

/* Tabs that stay on one line: when they do not fit, the row slides sideways. */
export const Slide = ({ children }) => <div className="slide">{children}<SwipeBar always /></div>
