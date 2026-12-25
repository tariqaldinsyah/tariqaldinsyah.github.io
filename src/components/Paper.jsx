import { useEffect, useRef } from 'react'
import { gsap, reduced } from '../motion/scroll'

/* Drafting paper behind the cover: rulers in page pixels, and a crosshair that shows up with the mouse and leaves with it. */
export default function Paper() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current, host = el.parentElement, M = 28
    const $ = (q) => el.querySelector(q)
    const [top, left, cx, cy, tag] = ['.pp-top', '.pp-left', '.pp-x', '.pp-y', '.pp-tag'].map($)
    const tick = (i) => (i % 100 ? 6 : 14)
    const rule = () => {
      const w = host.clientWidth - M, h = host.clientHeight - M
      let a = '', b = '', at = '', bt = ''
      for (let i = 0; i < w; i += 50) a += `M${i + .5} ${M}v-${tick(i)}`
      for (let i = 0; i < h; i += 50) b += `M${M} ${i + .5}h-${tick(i)}`
      for (let i = 100; i < w; i += 100) at += `<text x="${i + 4}" y="12">${i}</text>`
      for (let i = 100; i < h; i += 100) bt += `<text x="3" y="${i - 4}">${i}</text>`
      top.innerHTML = `<path d="${a}"/>${at}`; left.innerHTML = `<path d="${b}"/>${bt}`
    }
    const p = { x: M, y: M }
    const put = () => {
      gsap.set(cx, { x: p.x }); gsap.set(cy, { y: p.y })
      const flip = p.x > host.clientWidth - 140, up = p.y > host.clientHeight - 48
      gsap.set(tag, { x: p.x + (flip ? -tag.offsetWidth - 10 : 10), y: p.y + (up ? -34 : 10) })
      tag.textContent = `X ${Math.round(p.x - M)}\u2002Y ${Math.round(p.y - M)}`
    }
    const go = (x, y, d) => gsap.to(p, { x, y, duration: reduced() ? 0 : d, ease: 'power3.out', overwrite: true, onUpdate: put })
    const move = (e) => { if (e.pointerType !== 'mouse') return; el.dataset.on = ''; const r = host.getBoundingClientRect(); go(Math.max(M, e.clientX - r.left), Math.max(M, e.clientY - r.top), .18) }
    rule(); put()
    const ro = new ResizeObserver(rule); ro.observe(host)
    host.addEventListener('pointermove', move)
    const leave = () => { delete el.dataset.on }
    host.addEventListener('pointerleave', leave)
    return () => { ro.disconnect(); host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave); gsap.killTweensOf(p) }
  }, [])
  return (
    <div className="pp" ref={ref} aria-hidden="true">
      <svg className="pp-top" /><svg className="pp-left" /><i className="pp-x" /><i className="pp-y" /><b className="pp-tag num" />
    </div>
  )
}
