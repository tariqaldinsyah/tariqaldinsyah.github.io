import { useLayoutEffect, useRef } from 'react'
import { ScrollTrigger, reduced } from '../motion/scroll'
import { useSettings } from '../lib/settings'

const clamp = (n) => Math.min(1, Math.max(0, n))
const ease = (n) => 1 - (1 - n) ** 3

/* From the cover to the next section. The opening drags a frame out into the cover; here the same cursor makes it an artboard again,
   and the next section comes up over it like a new sheet of paper. The scroll position drives all of it. */
export default function Handover({ children: [cover, next] }) {
  const { t, still } = useSettings()
  const ref = useRef(null)
  useLayoutEffect(() => {
    const track = ref.current, lift = track.firstElementChild, hero = lift.firstElementChild, sheet = track.lastElementChild
    const [frame, size] = [lift.querySelector('.lift-frame'), lift.querySelector('.lift-size')]
    let st
    const clear = () => { hero.style.transform = ''; delete lift.dataset.off; lift.style.removeProperty('--fold'); lift.style.removeProperty('--over') }
    const build = () => {
      st?.kill(); st = null; clear()
      const bar = parseFloat(getComputedStyle(track).getPropertyValue('--bar'))
      // a cover that is a bit taller than the screen scrolls to its end first; a much taller one stays an ordinary section
      const view = innerHeight - bar, extra = hero.offsetHeight - view, over = extra > 2 ? extra : 0
      if (reduced() || still || over > view * .5) { delete track.dataset.on; return }
      track.dataset.on = ''; lift.style.setProperty('--over', `${over}px`)
      const W = hero.offsetWidth, H = hero.offsetHeight, wait = parseFloat(getComputedStyle(sheet).marginTop)
      const put = ({ progress }) => {
        const y = progress * (H - over + wait), a = clamp(y / wait), s = 1 - .1 * ease(a) - .05 * progress
        hero.style.transform = y > .5 ? `scale(${s})` : ''
        lift.style.setProperty('--show', clamp(y / (wait * .25)))
        lift.style.setProperty('--fold', ease(clamp(y / (H * .5))))
        sheet.style.setProperty('--edge-on', clamp((1 - progress) * 12))
        frame.style.width = `${W * s}px`; frame.style.height = `${H * s}px`
        size.textContent = `${Math.round(W * s)} × ${Math.round(H * s)}`
        lift.toggleAttribute('data-off', progress === 1)
      }
      st = ScrollTrigger.create({ trigger: track, start: `top ${bar - over}px`, end: `+=${H - over + wait}`, onUpdate: put, onRefresh: put })
      put(st)
    }
    build()
    let w = innerWidth, h = innerHeight
    // the browser bars of a phone change the height while scrolling: that is no reason to build it again
    const again = () => { if (innerWidth !== w || Math.abs(innerHeight - h) > 160) { w = innerWidth; h = innerHeight; build(); ScrollTrigger.refresh() } }
    addEventListener('resize', again)
    document.fonts?.ready.then(() => { if (track.isConnected && !scrollY) build() })
    return () => { removeEventListener('resize', again); st?.kill(); clear() }
  }, [still])
  // the room for the movement is there from the first moment, so a link straight to a section lands in the right place
  return (
    <div className="track" ref={ref} data-on={reduced() || still ? undefined : ''}>
      <div className="lift">
        {cover}
        <div className="lift-frame" aria-hidden="true">
          <i /><i /><i /><i /><b className="lift-name">{t('Home')}</b><b className="lift-size num" />
          <svg width="28" height="28" viewBox="0 0 28 28"><path d="M3 3l8.2 21 3.3-9.500L24 11.200z" strokeWidth="1.75" strokeLinejoin="round" /></svg>
        </div>
      </div>
      {next}
    </div>
  )
}
