import { useLayoutEffect, useRef, useState } from 'react'
import { approach } from '../content/site'
import { useSettings } from '../lib/settings'
import { gsap, reduced, scrollToTarget } from '../motion/scroll'
import { Words } from '../motion/text'

/* BayarAja home, traced in the coordinates of the 422 x 871 screenshot. */
let seed = 7
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647 - .5
const j = (v, k = 5) => (v + rnd() * k).toFixed(1)
const rough = ([x, y, w, h]) => [0, 1].map(() => `M${j(x)} ${j(y)}Q${j(x + w / 2)} ${j(y, 7)} ${j(x + w)} ${j(y)}Q${j(x + w, 7)} ${j(y + h / 2)} ${j(x + w)} ${j(y + h)}Q${j(x + w / 2)} ${j(y + h, 7)} ${j(x)} ${j(y + h)}Q${j(x, 7)} ${j(y + h / 2)} ${j(x, 9)} ${j(y, 9)}`).join('')
const wave = ([x, y, w]) => { let d = `M${x} ${y}`; for (let i = x + 9; i <= x + w; i += 9) d += `Q${i - 4.5} ${j(y - 7, 5)} ${i} ${j(y, 3)}`; return d }
const X = [74, 165, 256, 347]
const boxes = [[20, 20, 382, 232, 40], [37, 271, 347, 57, 14], [190, 361, 194, 30, 15], ...[433, 530].flatMap((y) => X.map((x) => [x - 29, y - 29, 58, 58, 18])), [37, 647, 347, 104, 14]]
const texts = [[52, 97, 80], [75, 291, 82], [220, 291, 72], [37, 376, 54], ...[479, 575].flatMap((y) => X.map((x) => [x - 22, y, 44])), [37, 623, 150]]
const strokes = [...boxes.map(rough), ...texts.map(wave)]
const sizes = [[210, 262, '347 × 57'], [74, 393, '58'], [120, 425, '33'], [60, 349, '33']]
// where each step begins on the timeline, and the place on it that a tap goes to
const FROM = [0, 1, 2.3, 3.9, 4.7], AT = [0, 1.9, 3.7, 4.4, 5.4], END = 5.6

/* One real screen goes through the five steps: the old home, a sketch, the new design, its sizes, and the places people tap.
   The section stays in view while the page scrolls, and the scroll draws. Without motion nothing stays: a tap shows the step. */
export default function Approach() {
  const { t, still } = useSettings()
  const track = useRef(null), trigger = useRef(null), [on, setOn] = useState(0), plain = still || reduced()
  useLayoutEffect(() => {
    if (plain) return
    const el = track.current, pin = el.firstElementChild
    const ctx = gsap.context(() => {
      const n = strokes.length
      gsap.set('.ap-lines path', { strokeDashoffset: 1 }); gsap.set('.ap-frame, .ap-boxes rect, .ap-size, .ap-taps > g, .ap-scan', { opacity: 0 }); gsap.set('.ap-new', { clipPath: 'inset(0% 0% 100% 0%)' }); gsap.set('.ap-taps > g', { scale: .3, transformOrigin: '50% 50%' })
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: () => `top ${getComputedStyle(pin).top}`, end: () => `+=${el.offsetHeight - pin.offsetHeight}`, scrub: .5, invalidateOnRefresh: true },
        onUpdate() { const at = this.time(); setOn(FROM.findLastIndex((v) => at >= v)) } })
        .to('.ap-old', { opacity: 0, duration: .4 }, .8).to('.ap-frame', { opacity: 1, duration: .4 }, .8)
        .to('.ap-lines path', { strokeDashoffset: 0, duration: .4, stagger: .75 / n, ease: 'power1.inOut' }, 1)
        .to('.ap-boxes rect', { opacity: 1, duration: .25, stagger: .4 / n }, 2.3).to('.ap-lines path', { opacity: 0, duration: .25, stagger: .4 / n }, 2.35)
        .set('.ap-scan', { opacity: 1 }, 2.95).to('.ap-new', { clipPath: 'inset(0% 0% 0% 0%)', duration: .8 }, 2.95).to('.ap-scan', { y: 871, duration: .8 }, 2.95).set('.ap-scan', { opacity: 0 }, 3.75)
        .to('.ap-size', { opacity: 1, duration: .25 }, 3.9).to('.ap-size', { opacity: 0, duration: .2 }, 4.6)
        .to('.ap-taps > g', { opacity: 1, scale: 1, duration: .25, stagger: .25, ease: 'back.out(2)' }, 4.75)
        .to({}, { duration: .01 }, END)
      trigger.current = tl.scrollTrigger
    }, el)
    return () => { trigger.current = null; ctx.revert() }
  }, [plain])
  const go = (i) => { const st = trigger.current; if (st) scrollToTarget(st.start + (st.end - st.start) * AT[i] / END); else setOn(i) }
  return (
    <div className={`ap-track${plain ? ' ap-plain' : ''}`} ref={track}><div className="ap">
      <header><h2><Words>{t('Design Approach')}</Words></h2><p>{t('Five steps, shown on the home page of BayarAja.')}</p></header>
      <div className="ap-stage" data-step={on} aria-hidden="true"><div className="ap-phone">
        <img className="ap-old" src="/assets/bayaraja-old.webp" alt="" loading="lazy" />
        <svg viewBox="0 0 422 871">
          <rect className="ap-frame" x="8" y="8" width="406" height="855" rx="54" />
          <g className="ap-boxes">{boxes.map(([x, y, w, h, r]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={r} />)}{texts.map(([x, y, w]) => <rect key={`${x}-${y}`} x={x} y={y - 5} width={w} height={10} rx={5} />)}</g>
          <g className="ap-lines">{strokes.map((d) => <path key={d} pathLength="1" d={d} />)}</g>
        </svg>
        <img className="ap-new" src="/assets/bayaraja-step-1.webp" alt="" loading="lazy" />
        <svg viewBox="0 0 422 871">
          <path className="ap-scan" d="M-14 0H436" />
          <g className="ap-size">
            <path d="M37 271h347v57H37zM45 404h58v58H45zM136 404h58v58h-58zM103 433h33M37 328v33" />
            {sizes.map(([x, y, s]) => <g key={s + x}><rect x={x - s.length * 4.6 - 6} y={y - 15} width={s.length * 9.2 + 12} height={21} rx={4} /><text x={x} y={y + 1}>{s}</text></g>)}
          </g>
          <g className="ap-taps">{[[330, 376], [74, 433]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="24" /><circle cx={x} cy={y} r="7" /></g>)}</g>
        </svg>
      </div></div>
      <ol className="ap-steps">{approach.map((a, i) => (
        <li key={a.title} data-on={on === i ? '' : undefined}>
          <h3><button type="button" aria-expanded={on === i} aria-controls={`ap-${i}`} onClick={() => go(i)}><span className="num" aria-hidden="true">{i + 1}</span>{t(a.title)}</button></h3>
          <div id={`ap-${i}`} inert={on !== i}><p>{t(a.text)}</p></div>
        </li>
      ))}</ol>
      <p className="ap-note">{t('The sketch is redrawn from the final screen.')}</p>
    </div></div>
  )
}
