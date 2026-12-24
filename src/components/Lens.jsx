import { useEffect, useRef } from 'react'
import { useSettings } from '../lib/settings'
import { gsap, reduced } from '../motion/scroll'

/* A lens over the new MyKisel home that shows the working drawing underneath. Coordinates of the 1000 x 905 picture. */
const boxes = [[187, 102, 628, 900, 88], [216, 130, 571, 900, 66], [566, 240, 130, 38, 19], [245, 330, 512, 175, 24], [245, 527, 163, 162, 22], [420, 527, 163, 162, 22], [594, 527, 163, 162, 22], [255, 741, 313, 38, 19], [255, 810, 96, 95, 22], [387, 810, 96, 95, 22], [519, 810, 96, 95, 22], [651, 810, 96, 95, 22]]
const lines = [[313, 246, 52], [313, 277, 72], [280, 370, 56], [280, 403, 136], [290, 459, 128], [560, 460, 144], [262, 626, 68], [262, 648, 98], [440, 626, 68], [440, 648, 98], [617, 626, 34], [617, 648, 98], [276, 760, 72], [396, 760, 146]]
const sizes = [[501, 520, '512 × 175'], [326, 712, '163'], [414, 596, '12'], [501, 800, '96'], [369, 862, '36'], [631, 224, '130 × 38']]

export default function Lens() {
  const { t } = useSettings()
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current, p = { x: 50, y: 45 }
    const put = () => { el.style.setProperty('--x', `${p.x / 100 * el.clientWidth}px`); el.style.setProperty('--y', `${p.y / 100 * el.clientHeight}px`) }
    put()
    let tour
    const move = (e) => { const r = el.getBoundingClientRect(); tour?.kill(); gsap.to(p, { x: (e.clientX - r.left) / r.width * 100, y: (e.clientY - r.top) / r.height * 100, duration: reduced() ? 0 : .2, ease: 'power3.out', overwrite: true, onUpdate: put }) }
    el.addEventListener('pointermove', move); el.addEventListener('pointerdown', move)
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      if (!reduced()) tour = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 1.1 }, onUpdate: put }).fromTo(p, { x: 34, y: 28 }, { x: 66, y: 44 }).to(p, { x: 34, y: 66 }).to(p, { x: 60, y: 86 }).to(p, { x: 50, y: 48 })
    }, { threshold: .5 })
    io.observe(el)
    const ro = new ResizeObserver(put); ro.observe(el)
    return () => { io.disconnect(); ro.disconnect(); tour?.kill(); gsap.killTweensOf(p); el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', move) }
  }, [])
  return (
    <div className="lens-wrap">
      <div className="lens" ref={ref}>
        <div className="lens-pic" role="img" aria-label={t('New MyKisel home')} style={{ backgroundImage: 'url(/assets/mykisel-versus.webp)' }} />
        <div className="lens-plan" aria-hidden="true"><svg viewBox="0 0 1000 905">
          {boxes.map(([x, y, w, h, r]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={r} />)}
          <circle cx="270" cy="259" r="28" /><circle cx="734" cy="259" r="17" />
          {[564, 633, 702].map((x) => <circle key={x} cx={x} cy={380} r={22} />)}
          {lines.map(([x, y, w]) => <path key={`${x}-${y}`} className="lens-text" d={`M${x} ${y}h${w}`} />)}
          <path className="lens-size" d="M245 512h512M245 506v12M757 506v12M245 704h163M245 698v12M408 698v12M408 588h12M255 792h0M351 854h36M351 848v12M387 848v12" />
          {sizes.map(([x, y, s]) => <text key={`${x}-${y}`} x={x} y={y}>{s}</text>)}
        </svg></div>
        <i className="lens-ring" />
      </div>
    </div>
  )
}
