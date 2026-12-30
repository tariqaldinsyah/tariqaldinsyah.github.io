import { useEffect, useRef } from 'react'
import { useSettings } from '../lib/settings'
import { gsap, reduced } from '../motion/scroll'

/* A lens over the new MyKisel home that shows the working drawing underneath. Coordinates of the 1000 x 905 picture. */
const boxes = [[187, 102, 628, 900, 88], [215, 129, 573, 900, 62], [586.3, 239.9, 122.6, 49.8, 24.9], [617.5, 540.8, 122.6, 29.3, 14.7], [235.5, 499.3, 532, 237.4, 29.3], [254.6, 605.3, 493.9, 112.4, 11.7], [254.6, 605.3, 165.6, 41.5, 11.7], [214.5, 771.9, 574, 676.1, 29.3], [235.5, 789.9, 312.1, 38.6, 19.5], [235.5, 789.9, 113.8, 38.6, 19.5], [235.5, 852.5, 95.7, 95.7, 24.4], [381.1, 852.5, 95.7, 95.7, 24.4], [526.2, 852.5, 95.7, 95.7, 24.4], [671.3, 852.5, 95.7, 95.7, 24.4]]
const lines = [[232.6, 253.1, 238.9], [232.6, 281.4, 70.8], [235.5, 412.8, 202.7], [235.5, 430.4, 92.3], [254.6, 530.1, 135.8], [288.3, 555.9, 112.4], [445.6, 530.1, 65.5], [479.3, 555.9, 56.7], [617.5, 527.1, 54.2], [302.9, 626.3, 68.4], [473.9, 626.3, 58.1], [653.7, 626.3, 29.3], [272.6, 683.4, 115.8], [598.5, 683.4, 108], [257, 809.5, 70.3], [376.7, 809.5, 144.6]]
const sizes = [[501.3, 756.2, '363'], [429, 907.7, '34'], [647.3, 233.5, '84 × 34']]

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
          <circle cx="745.5" cy="264.8" r="24.9" /><circle cx="684.4" cy="264.8" r="18.6" /><circle cx="459.7" cy="555.9" r="12.7" />
          <rect x="237.5" y="356.1" width="86" height="35.2" rx="4" /><rect x="255.1" y="544.2" width="23" height="23" rx="4" />
          <path d="M235.5 587.2h532M425.5 519.8v48.8M597.5 519.8v48.8" />
          <rect x="652" y="321" width="101" height="178" rx="14" /><path d="M577 323Q590 317 601 322L630 338Q639 344 634 357L552 466Q545 474 533 468L504 450Q495 445 501 431z" />
          {lines.map(([x, y, w]) => <path key={`${x}-${y}`} className="lens-text" d={`M${x} ${y}h${w}`} />)}
          <path className="lens-size" d="M235.5 746.5h532M235.5 741.5v10M767.5 741.5v10M331.3 910.6h49.8M331.3 905.6v10M381.1 905.6v10" />
          {sizes.map(([x, y, s]) => <text key={`${x}-${y}`} x={x} y={y}>{s}</text>)}
        </svg></div>
        <i className="lens-ring" />
      </div>
    </div>
  )
}
