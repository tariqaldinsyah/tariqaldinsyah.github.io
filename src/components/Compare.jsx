import { useEffect, useRef } from 'react'
import { useSettings } from '../lib/settings'
import { gsap, reduced } from '../motion/scroll'

/* Old and new screen in the same spot. The picture file holds both halves side by side. */
export default function Compare({ image, alt }) {
  const { t } = useSettings()
  const box = useRef(null), range = useRef(null), run = useRef(null)
  const put = (v) => {
    const el = box.current
    el.style.setProperty('--p', `${v}%`)
    el.dataset.side = v < 18 ? 'new' : v > 82 ? 'old' : ''
  }
  useEffect(() => {
    if (reduced()) return
    const at = { v: 100 }
    const show = () => { range.current.value = at.v; put(at.v) }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      run.current = gsap.timeline({ onUpdate: show }).to(at, { v: 14, duration: 1.7, ease: 'power3.inOut' }).to(at, { v: 50, duration: 1, ease: 'power3.out' })
    }, { threshold: .4 })
    io.observe(box.current)
    return () => { io.disconnect(); run.current?.kill() }
  }, [])
  const src = { backgroundImage: `url(/assets/${image}.webp)` }
  return (
    <div className="versus">
      <div className="versus-in" ref={box}>
        <div className="half" style={src} role="img" aria-label={t(alt)} /><div className="half half-new" style={src} />
        <span className="versus-cap versus-old">{t('Before')}</span><span className="versus-cap versus-new">{t('After')}</span>
        <div className="versus-bar"><i /></div>
        <input ref={range} type="range" min="0" max="100" step="0.1" defaultValue="50" aria-label={t('Slide between the old and the new screen')} onPointerDown={() => run.current?.kill()} onInput={(e) => { run.current?.kill(); put(+e.currentTarget.value) }} />
      </div>
    </div>
  )
}
