import { useLayoutEffect, useRef, useState } from 'react'
import { Img } from './ui'
import { useSettings } from '../lib/settings'
import { gsap, reduced } from '../motion/scroll'

// Where the outlet taps on each BayarAja screen, in percent of the picture.
const TAPS = [[17.3, 49.7], [49.8, 90.1], [79.1, 90.9], [49.8, 90.9]]

/* The phone stays, its screen changes with the scroll. With reduced motion the four screens simply stand side by side. */
export default function ScrollFlow({ steps }) {
  const { t } = useSettings()
  const ref = useRef(null)
  const [plain] = useState(reduced)
  useLayoutEffect(() => {
    if (plain) return
    const el = ref.current
    const li = [...el.querySelectorAll('.sf-steps li')]
    const ctx = gsap.context(() => {
      const shots = gsap.utils.toArray('.sf-phone img')
      gsap.set(shots.slice(1), { clipPath: 'inset(0% 0% 0% 100%)' })
      gsap.set('.sf-tap', { opacity: 1, left: `${TAPS[0][0]}%`, top: `${TAPS[0][1]}%` })
      const track = el.closest('.sf-track'), panel = track.firstElementChild
      // the whole panel stays in view while the track behind it scrolls by
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
        trigger: track, start: 'top 88px', end: () => `+=${track.offsetHeight - panel.offsetHeight}`, scrub: .4, invalidateOnRefresh: true,
        onUpdate: (s) => { const n = Math.min(3, Math.floor(s.progress * 3 + .45)); li.forEach((l, i) => l.classList.toggle('now', i === n)) },
      } })
      TAPS.forEach(([x, y], i) => {
        if (i) tl.set('.sf-tap', { left: `${x}%`, top: `${y}%` }, i - .12).fromTo('.sf-tap', { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: .1, immediateRender: false }, i - .1)
        if (i < 3) tl.to('.sf-tap', { scale: .75, duration: .08 }, i + .2).to('.sf-tap', { opacity: 0, duration: .08 }, i + .3).to(shots[i + 1], { clipPath: 'inset(0% 0% 0% 0%)', duration: .35, ease: 'power2.inOut' }, i + .33)
      })
      tl.duration(3)
    }, el)
    li[0].classList.add('now')
    return () => ctx.revert()
  }, [plain])
  if (plain) return <ol className="steps">{steps.map((s, i) => <li className="card" key={s}><div><span className="num">{i + 1}</span><p>{t(s)}</p></div><Img name={`bayaraja-step-${i + 1}`} alt="" width="208" height="429" /></li>)}</ol>
  return (
    <div className="sf" ref={ref}>
      <div className="sf-phone">{steps.map((s, i) => <Img key={s} name={`bayaraja-step-${i + 1}`} alt="" loading="eager" />)}<i className="sf-tap" /></div>
      <ol className="sf-steps">{steps.map((s, i) => <li key={s}><span className="num">{i + 1}</span><p>{t(s)}</p></li>)}</ol>
    </div>
  )
}
