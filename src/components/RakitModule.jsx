import { useEffect, useRef } from 'react'
import { useSettings } from '../lib/settings'
import { gsap, reduced } from '../motion/scroll'

const parts = Array.from({ length: 7 }, (_, i) => <i key={i} />)

/* One HR module, copied into the four apps that run on it. */
export default function RakitModule() {
  const { t } = useSettings()
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (reduced()) return
    const src = el.querySelector('.mod-src'), copies = [...el.querySelectorAll('.mod-slot .mod')]
    const ctx = gsap.context(() => { gsap.set(copies, { visibility: 'hidden' }); el.classList.add('mod-wait') })
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      ctx.add(() => {
        const tl = gsap.timeline({ delay: .2 })
        copies.forEach((m, i) => {
          const a = src.getBoundingClientRect(), b = m.getBoundingClientRect(), app = m.closest('.mod-app'), at = i * .42
          tl.set(m, { visibility: 'visible' }, at)
            .fromTo(m, { x: a.left - b.left, y: a.top - b.top, scale: a.width / b.width, transformOrigin: '0 0', zIndex: 3 }, { x: 0, y: 0, scale: 1, duration: .75, ease: 'power3.inOut', clearProps: 'transform,zIndex' }, at)
            .fromTo(src, { scale: 1 }, { scale: .95, duration: .1, yoyo: true, repeat: 1 }, at)
            .fromTo(app.firstChild, { scale: 1 }, { scale: 1.035, duration: .12, yoyo: true, repeat: 1, ease: 'power2.out' }, at + .7)
            .call(() => app.classList.add('on'), null, at + .7)
        })
      })
    }, { threshold: .5 })
    io.observe(el)
    return () => { io.disconnect(); ctx.revert(); el.classList.remove('mod-wait') }
  }, [])
  return (
    <div className="mods" ref={ref}>
      <div className="mod-from"><div className="mod mod-src" aria-hidden="true">{parts}</div><p>{t('HR module')}</p></div>
      <ul className="mod-apps">
        {['Marissa', 'iFMC', 'Harmony', 'Kamila'].map((n) => <li className="mod-app" key={n}><div className="mod-dev" aria-hidden="true"><div className="mod-slot"><div className="mod">{parts}</div></div></div><p>{n}</p></li>)}
      </ul>
    </div>
  )
}
