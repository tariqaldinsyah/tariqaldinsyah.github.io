import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { workflow } from '../content/site'
import { useSettings } from '../lib/settings'
import { EASE, play } from '../motion/play'
import { reduced } from '../motion/scroll'

/* Design thinking as one endless loop: what comes out of a test goes straight back to the people it is for.
   Two rings joined by crossing lanes. Test is the lane on top, Define turns into Ideate underneath it. */
const R = 120, T = 36, c = R * Math.SQRT2, q = R * Math.SQRT1_2
const at = (cx, deg) => [cx + R * Math.cos(deg * Math.PI / 180), -R * Math.sin(deg * Math.PI / 180)]
const f = (n) => n.toFixed(2)
const lanes = [
  { d: `M${f(-q)} ${f(-q)}A${R} ${R} 0 0 0 ${f(-c - R)} 0`, tip: [-c - R, 0, 90] },
  { d: `M${f(-c - R)} 0A${R} ${R} 0 0 0 ${f(-q)} ${f(q)}L0 0` },
  { d: `M0 0L${f(q)} ${f(-q)}A${R} ${R} 0 0 1 ${f(c + R)} 0`, tip: [c + R, 0, 90] },
  { d: `M${f(c + R)} 0A${R} ${R} 0 0 1 ${f(q)} ${f(q)}`, tip: [q, q, -135] },
  { d: `M${f(q)} ${f(q)}L${f(-q)} ${f(-q)}`, tip: [-q, -q, -135] },
]
const marks = [
  <path d="M24 40S7 30 7 18.5a9 9 0 0117-4 9 9 0 0117 4C41 30 24 40 24 40z" />,
  <><circle cx="21" cy="21" r="13" /><path d="M31 31l10 10" /></>,
  <path d="M18 34c0-4-6-7-6-15a12 12 0 0124 0c0 8-6 11-6 15zM19 41h10M24 34V23" />,
  <path d="M30 9l9 9-21 21-11 2 2-11zM25 14l9 9" />,
  <path d="M10 8h28v32H10zM16 18l3 3 5-6M29 19h4M16 30l3 3 5-6M29 31h4" />,
]
const Mark = ({ k }) => <svg viewBox="0 0 48 48" aria-hidden="true">{marks[k]}</svg>

// the ball rests on every stage and then runs on to the next one, as one endless round
const LAP = 13000, REST = .11
const { frames, glow } = (() => {
  const arc = 3 * Math.PI / 8 * R, half = 3 * Math.PI / 4 * R // half a stage and a whole stage on a ring
  const L = 4 * half + 4 * R, stops = [0, half, 2 * half + 2 * R, 3 * half + 2 * R, 3 * half + 2 * R + arc + R, L]
  const spot = (s) => {
    s = (s + arc) % L
    if (s < 2 * half) return at(-c, 45 + s / R * 180 / Math.PI)
    s -= 2 * half
    if (s < 2 * R) return [-q + s * Math.SQRT1_2, q - s * Math.SQRT1_2]
    s -= 2 * R
    if (s < 2 * half) return at(c, 135 - s / R * 180 / Math.PI)
    s -= 2 * half
    return [q - s * Math.SQRT1_2, q - s * Math.SQRT1_2]
  }
  const list = []
  for (let k = 0; k < 5; k++) for (let j = 0; j <= 24; j++) {
    const p = j / 24, e = p < .5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2, [x, y] = spot(stops[k] + (stops[k + 1] - stops[k]) * e)
    list.push({ transform: `translate(${f(x)}px, ${f(y)}px)`, offset: k / 5 + REST + (.2 - REST) * p })
  }
  const [x, y] = spot(0)
  // each mark is lit while the ball is on its stage
  const lit = (k) => {
    const on = (o) => ({ opacity: 1, offset: o }), off = (o) => ({ opacity: 0, offset: o }), a = k / 5
    return k ? [off(0), off(a - .03), on(a), on(a + REST), off(a + REST + .04), off(1)] : [on(0), on(REST), off(REST + .04), off(.97), on(1)]
  }
  return { frames: [{ transform: `translate(${f(x)}px, ${f(y)}px)`, offset: 0 }, ...list], glow: lit }
})()

const Lane = ({ k }) => <path className={`dt-lane dt-${k}`} d={lanes[k].d} pathLength="1" />
const Tip = ({ k }) => {
  const [x, y, r] = lanes[k].tip, h = T / 2
  return <g transform={`translate(${f(x)} ${f(y)}) rotate(${r})`}><g className={`dt-tip dt-${k}`}><path className="dt-gap" d={`M0 ${-h - 4}L${h * .8} 0 0 ${h + 4}`} /><path className="dt-head" d={`M-7 ${-h}H0L${h * .8} 0 0 ${h}H-7z`} /></g></g>
}

export default function Workflow() {
  const { t } = useSettings()
  const box = useRef(null), runs = useRef([])
  const near = useInView(box, { margin: '0px 0px -15% 0px' })
  const [plain] = useState(reduced)
  useEffect(() => {
    if (plain) return
    if (near && !runs.current.length) {
      const el = box.current, all = (s) => el.querySelectorAll(s)
      lanes.forEach((_, k) => {
        play(all(`.dt-lane.dt-${k}`), { strokeDasharray: '1 1', strokeDashoffset: 1 }, { duration: 420, delay: k * 300, ease: EASE.soft, to: { strokeDasharray: '1 1', strokeDashoffset: 0 } })
        play(all(`.dt-tip.dt-${k}`), { opacity: 0 }, { duration: 200, delay: k * 300 + 380 })
        play(all(`.dt-stage.dt-${k}`), { opacity: 0, transform: 'translateY(10px)' }, { duration: 450, delay: k * 300 + 100 })
      })
      const loop = { duration: LAP, iterations: Infinity, delay: 1900 }
      play(all('.dt-ball circle'), { opacity: 0 }, { duration: 300, delay: 1800 })
      runs.current = [
        ...[...all('.dt-ball')].map((b) => b.animate(frames, { ...loop, fill: 'backwards' })),
        // the copy above the Test lane only shows while the ball is on that lane
        el.querySelector('.dt-over').animate([{ opacity: 0, offset: 0 }, { opacity: 0, offset: .71 }, { opacity: 1, offset: .711 }, { opacity: 1, offset: .999 }, { opacity: 0, offset: 1 }], { ...loop, fill: 'backwards' }),
        ...[...all('.dt-hot')].map((h, k) => h.animate(glow(k), loop)),
      ]
    }
    runs.current.forEach((r) => (near ? r.play() : r.pause()))
  }, [plain, near])
  useEffect(() => () => { runs.current.forEach((r) => r.cancel()); runs.current = [] }, [])
  const ball = <g className="dt-ball"><circle r="9" /></g>
  return (
    <div className="card dt">
      <h3>{t('Workflow Highlights')}</h3>
      <div className="dt-box" ref={box}>
        <svg className="dt-loop" viewBox="-310 -140 620 280" aria-hidden="true">
          <Lane k={0} /><Lane k={2} /><Lane k={1} /><Lane k={3} />
          <Tip k={0} /><Tip k={2} />
          {!plain && ball}
          <path className="dt-gap dt-bridge" d="M44 44L-44 -44" />
          <Lane k={4} /><Tip k={4} /><Tip k={3} />
          {!plain && <g className="dt-over">{ball}</g>}
        </svg>
        <ol>
          {workflow.map((name, k) => <li key={name} className={`dt-stage dt-${k}`}><span className="dt-mark"><Mark k={k} />{!plain && <b className="dt-hot"><Mark k={k} /></b>}</span>{t(name)}</li>)}
        </ol>
      </div>
    </div>
  )
}
