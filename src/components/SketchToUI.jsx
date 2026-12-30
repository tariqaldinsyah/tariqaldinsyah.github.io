import { useLayoutEffect, useRef, useState } from 'react'
import { Img } from './ui'
import { useSettings } from '../lib/settings'
import { gsap, reduced } from '../motion/scroll'

/* BayarAja home, traced in the coordinates of the 422 x 871 screenshot. */
let seed = 7
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647 - .5
const j = (v, k = 5) => (v + rnd() * k).toFixed(1)
const rough = ([x, y, w, h]) => [0, 1].map(() => `M${j(x)} ${j(y)}Q${j(x + w / 2)} ${j(y, 7)} ${j(x + w)} ${j(y)}Q${j(x + w, 7)} ${j(y + h / 2)} ${j(x + w)} ${j(y + h)}Q${j(x + w / 2)} ${j(y + h, 7)} ${j(x)} ${j(y + h)}Q${j(x, 7)} ${j(y + h / 2)} ${j(x, 9)} ${j(y, 9)}`).join('')
const wave = ([x, y, w]) => { let d = `M${x} ${y}`; for (let i = x + 9; i <= x + w; i += 9) d += `Q${i - 4.5} ${j(y - 7, 5)} ${i} ${j(y, 3)}`; return d }
const X = [74, 165, 256, 347]
const boxes = [[20, 20, 382, 232, 40], [37, 271, 347, 57, 14], [190, 361, 194, 30, 15], ...[433, 530].flatMap((y) => X.map((x) => [x - 29, y - 29, 58, 58, 18])), [37, 647, 347, 104, 14], [37, 761, 347, 78, 18]]
const texts = [[52, 97, 80], [75, 291, 82], [220, 291, 72], [37, 376, 54], ...[479, 575].flatMap((y) => X.map((x) => [x - 22, y, 44])), [37, 623, 150], ...X.map((x) => [x - 16, 813, 32])]
const strokes = [...boxes.map(rough), ...texts.map(wave)]
const sizes = [[210, 262, '347 × 57'], [74, 393, '58'], [120, 425, '33'], [60, 349, '33'], [210, 752, '347 × 78']]

const phases = [['Sketch', 'Rough boxes to settle what comes first.'], ['Wireframe', 'Structure and spacing, no color yet.'], ['UI', 'The BayarAja home that outlets see.'], ['Handoff', 'Sizes and spacing for the developers.']]

/* The heading and the strip of steps come in as children, so they stay in view together with the drawing. On narrow screens only the card stays. */
export default function SketchToUI({ children }) {
  const { t } = useSettings()
  const ref = useRef(null)
  const [plain] = useState(reduced)
  useLayoutEffect(() => {
    if (plain) return
    const el = ref.current
    const li = [...el.querySelectorAll('.st-phases li')], pin = el.firstElementChild, before = pin.lastElementChild.previousElementSibling
    const from = () => (getComputedStyle(pin).display === 'contents' ? `top+=${before.getBoundingClientRect().bottom - el.getBoundingClientRect().top} 45%` : 'top 25%')
    const ctx = gsap.context(() => {
      const n = strokes.length
      gsap.set('.st-line', { strokeDasharray: 1, strokeDashoffset: 1 })
      gsap.set('.st-box, .st-size, .st-scan', { opacity: 0 })
      gsap.set('.st-phone img', { clipPath: 'inset(0% 0% 100% 0%)' })
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: from, end: 'bottom bottom', scrub: .5, invalidateOnRefresh: true }, onUpdate() {
        const at = this.time(), now = at < 2.6 ? 0 : at < 4.4 ? 1 : at < 6.6 ? 2 : 3
        li.forEach((l, i) => l.classList.toggle('now', i === now))
      } })
        .to('.st-line', { strokeDashoffset: 0, duration: .5, stagger: 2 / n, ease: 'power1.inOut' }, 0)
        .to('.st-box', { opacity: 1, duration: .35, stagger: 1.1 / n }, 2.7)
        .to('.st-line', { opacity: 0, duration: .35, stagger: 1.1 / n }, 2.8)
        .set('.st-scan', { opacity: 1 }, 4.4)
        .to('.st-phone img', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.7 }, 4.4)
        .to('.st-scan', { y: 871, duration: 1.7 }, 4.4)
        .set('.st-scan, .st-box, .st-frame', { opacity: 0 }, 6.1)
        .to('.st-size', { opacity: 1, duration: .4 }, 6.7)
        .to({}, { duration: 1 }, 7.1)
    }, el)
    li[0].classList.add('now')
    return () => ctx.revert()
  }, [plain])
  return (
    <div className={`st${plain ? ' st-plain' : ''}`} ref={ref}><div className="st-pin">
      {children}
      <div className="card st-card">
        <div className="st-phone">
          {!plain && <svg viewBox="0 0 422 871" aria-hidden="true">
            <rect className="st-frame" x="8" y="8" width="406" height="855" rx="54" />
            {boxes.map(([x, y, w, h, r]) => <rect key={`${x}-${y}`} className="st-box" x={x} y={y} width={w} height={h} rx={r} />)}
            {texts.map(([x, y, w]) => <rect key={`${x}-${y}`} className="st-box" x={x} y={y - 5} width={w} height={10} rx={5} />)}
            {strokes.map((d) => <path key={d} className="st-line" pathLength="1" d={d} />)}
          </svg>}
          <Img name="bayaraja-step-1" alt="BayarAja" />
          <svg viewBox="0 0 422 871" aria-hidden="true">
            <path className="st-scan" d="M-14 0H436" style={plain ? { opacity: 0 } : undefined} />
            <g className="st-size">
              <path d="M37 271h347v57H37zM45 404h58v58H45zM136 404h58v58h-58zM103 433h33M37 328v33M37 761h347v78H37z" />
              {sizes.map(([x, y, s]) => <g key={s + x}><rect x={x - s.length * 4.6 - 6} y={y - 15} width={s.length * 9.2 + 12} height={21} rx={4} /><text x={x} y={y + 1}>{s}</text></g>)}
            </g>
          </svg>
        </div>
        <div className="st-side">
          <h3>{t('From sketch to handoff')}</h3>
          <ol className="st-phases">{phases.map(([a, b]) => <li key={a}><b>{t(a)}</b><p>{t(b)}</p></li>)}</ol>
          <p className="st-note">{t('Sketch and wireframe are redrawn from the final screen.')}</p>
        </div>
      </div>
    </div></div>
  )
}
