import { useLayoutEffect, useRef } from 'react'
import { useSettings } from '../lib/settings'
import { gsap, reduced } from '../motion/scroll'

/* BayarAja home as an exploded drawing. Pieces are cut from the real screenshot, 422 x 871.
   name, note, x, y, w, h, radius, lift, side of the label */
const pieces = [
  ['Banner', 'Outlets recognize the app right away', 18, 18, 386, 234, [44, 44, 0, 0], 95, 'l'],
  ['Saldo and Koin', 'Two balances, each with its own history', 37, 271, 347, 57, [14, 14, 14, 14], 150, 'r'],
  ['Outlet and Top Up tabs', 'Stock kept apart from digital products', 188, 360, 198, 32, [16, 16, 16, 16], 165, 'r'],
  ['Services', 'Seven products up front, the rest under Others', 37, 400, 347, 190, [14, 14, 14, 14], 95, 'l'],
  ['Promotions', 'News and offers for the outlet', 37, 612, 347, 146, [14, 14, 14, 14], 95, 'l'],
  ['Navigation', 'Home, history, profile and help', 37, 761, 347, 78, [18, 18, 18, 18], 160, 'r'],
]
const pct = (v, all) => `${v / all * 100}%`
const shot = 'url(/assets/bayaraja-step-1.webp)'

export default function Explode() {
  const { t } = useSettings()
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current, iso = el.querySelector('.ex-iso'), whole = el.querySelector('.ex-whole')
    const pcs = [...el.querySelectorAll('.ex-piece')], notes = [...el.querySelectorAll('.ex-notes li')], lines = [...el.querySelectorAll('.ex-lines g')]
    const clamp = gsap.utils.clamp(0, 1), ease = gsap.parseEase('power2.inOut')
    const st = { t: reduced() ? 1 : 0 }
    const draw = () => {
      const W = el.clientWidth, H = el.clientHeight, small = W < 760, k = iso.clientWidth / 422, tight = small ? 1 : clamp((W - 760) / 380), a = ease(clamp(st.t / .4))
      iso.style.transform = `translateY(${a * (small ? 34 : 50)}px) scale(${1 + a * (small ? 0 : -.26 + .32 * tight)}) rotateX(${a * 56}deg) rotateZ(${a * -38}deg)`
      el.classList.toggle('ex-small', small)
      whole.style.opacity = 1 - clamp((st.t - .3) / .12)
      pcs.forEach((p, i) => {
        p.style.transform = `translateZ(${1 + ease(clamp((st.t - .38 - i * .035) / .38)) * pieces[i][7] * k * 1.9}px)`
        p.style.opacity = st.t > .3 ? 1 : 0
      })
      const on = clamp((st.t - .8) / .17), used = { l: 0, r: 0 }, box = el.getBoundingClientRect()
      const spots = pieces.map((z, i) => { const b = pcs[i].getBoundingClientRect(), left = z[8] === 'l'; return { i, left, x: (left ? b.left + b.width * .12 : b.right - b.width * .12) - box.left, y: b.top + b.height / 2 - box.top } }).sort((p, q) => p.y - q.y)
      spots.forEach(({ i, left, x, y }) => {
        const n = notes[i], g = lines[i], lw = small ? 92 : 150 + 50 * tight, pad = small ? 12 : 32, slots = small ? (left ? [.08, .5, .72] : [.03, .19, .74]) : [.1, .4, .7]
        const top = slots[used[left ? 'l' : 'r']++] * H, arm = lw + (small ? 4 : 10)
        n.style.left = `${left ? pad : W - pad - lw}px`; n.style.top = `${top}px`; n.style.width = `${lw}px`; n.style.textAlign = left ? 'left' : 'right'; n.style.opacity = on
        const base = top + n.offsetHeight + 8, sx = left ? pad + arm : W - pad - arm
        g.style.opacity = on
        g.firstChild.setAttribute('d', `M${left ? pad : W - pad} ${base}H${sx}L${sx + (x - sx) * on} ${base + (y - base) * on}`)
        g.lastChild.setAttribute('cx', sx + (x - sx) * on); g.lastChild.setAttribute('cy', base + (y - base) * on)
      })
    }
    draw()
    const ro = new ResizeObserver(draw); ro.observe(el)
    const track = el.closest('.ex-track'), panel = track.firstElementChild
    const tw = reduced() ? null : gsap.to(st, { t: 1.12, ease: 'none', onUpdate: draw, scrollTrigger: { trigger: track, start: () => `top ${getComputedStyle(panel).top}`, end: () => `+=${track.offsetHeight - panel.offsetHeight}`, scrub: .4, invalidateOnRefresh: true } })
    return () => { ro.disconnect(); tw?.scrollTrigger?.kill(); tw?.kill() }
  }, [])
  return (
    <div className="ex" ref={ref}>
      <div className="ex-scene" role="img" aria-label={t('BayarAja home split into its six parts')}><div className="ex-iso">
        <div className="ex-base" /><div className="ex-whole" style={{ backgroundImage: shot }} />
        {pieces.map(([n, , x, y, w, h, r]) => <div key={n} className="ex-piece" style={{ left: pct(x, 422), top: pct(y, 871), width: pct(w, 422), height: pct(h, 871), backgroundImage: shot, backgroundSize: `${422 / w * 100}% ${871 / h * 100}%`, backgroundPosition: `${x / (422 - w) * 100}% ${y / (871 - h) * 100}%`, borderRadius: r.map((v) => pct(v, w)).join(' ') + ' / ' + r.map((v) => pct(v, h)).join(' ') }} />)}
      </div></div>
      <svg className="ex-lines" aria-hidden="true">{pieces.map(([n]) => <g key={n}><path /><circle r="3.5" /></g>)}</svg>
      <ul className="ex-notes">{pieces.map(([n, s]) => <li key={n}><b>{t(n)}</b><span>{t(s)}</span></li>)}</ul>
    </div>
  )
}
