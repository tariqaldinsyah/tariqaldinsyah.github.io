import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { workflow } from '../content/site'
import { useSettings } from '../lib/settings'
import { useWidth } from '../lib/useWidth'
import { reduced } from '../motion/scroll'

/* Design is not a straight line. A prototype gives new findings, and those lead back to the goals.
   The track is a loop with one way out: after the last round the work goes on to the final design. */
const marks = [
  <><circle cx="24" cy="24" r="17" /><circle cx="24" cy="24" r="9" /><circle className="dot" cx="24" cy="24" r="2.5" /></>,
  <path d="M10 10h28a3 3 0 013 3v17a3 3 0 01-3 3H24l-8 7v-7h-6a3 3 0 01-3-3V13a3 3 0 013-3zM15 18h18M15 25h11" />,
  <path d="M9 9h30v30H9zM9 18h30M20 18v21" />,
  <path d="M8 10h14v18H8zM28 20h12v18H28zM22 19h5a5 5 0 015 5" />,
  <path d="M41 24a17 17 0 11-9-15M16 23l7 7 17-18" />,
]
const back = <path d="M40 34V22a8 8 0 00-8-8H10M18 6l-8 8 8 8" />
const Mark = ({ children }) => <svg className="wf-mark" viewBox="0 0 48 48" aria-hidden="true">{children}</svg>

// two rounds, then out. Each stop: which step, how far along the track, how long the way there takes
const walk = [[0, 0], [1, 0], [2, 0], [3, 0], ['back', 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1]]
const travel = { 0: 1000, 1: 650, 2: 650, 3: 650, back: 1100, 4: 800 }
const stay = { 0: 550, 1: 550, 2: 550, 3: 700, back: 900, 4: 3200 }

function track(w, tall) {
  if (tall) {
    // the main lane runs down, findings go back up on the left
    const x0 = 26, x1 = w / 2 + 28, y0 = 26, r = 36, s = [0, 1, 2, 3].map((i) => 92 + i * 76), y1 = s[3] + 66, H = y1 + 108
    const W = x1 - x0, h = y1 - y0, L = 2 * (W + h) - 8 * r + 2 * Math.PI * r
    const loop = `M${x1} ${s[0]}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${s[0]}`
    const down = y1 - s[0] - r + Math.PI * r / 2 + (W - 2 * r) + Math.PI * r / 2
    return { H, lane: 40, loop, exit: `M${x1} ${s[3]}V${H - 34}`, L, at: s.map((y) => [x1, y]), back: [x0, (y0 + y1) / 2], end: [w / 2, H - 34], mid: [(x0 + x1) / 2 - 34, (y0 + y1) / 2], far: { 0: 0, 1: s[1] - s[0], 2: s[2] - s[0], 3: s[3] - s[0], back: down + (y1 - r - (y0 + y1) / 2), 4: H - 34 - s[0] } }
  }
  const end = Math.min(220, w * .19), Lw = w - end - 44, x0 = 30, x1 = Lw - 30, y0 = 30, y1 = 186, r = 78, H = 216
  const a = x0 + r + 34, b = x1 - r - 10, s = [0, 1, 2, 3].map((i) => a + (b - a) * i / 3)
  const L = 2 * (x1 - x0 + y1 - y0) - 8 * r + 2 * Math.PI * r, m = (x0 + x1) / 2
  const loop = `M${s[0]} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}H${s[0]}`
  return { H, lane: 60, loop, exit: `M${s[3]} ${y0}H${w - end + 10}`, L, at: s.map((x) => [x, y0]), back: [m, y1], end: [w - end / 2, H / 2], endW: end, mid: [m, H / 2], far: { 0: 0, 1: s[1] - s[0], 2: s[2] - s[0], 3: s[3] - s[0], back: x1 - r - s[0] + Math.PI * r + (x1 - r - m), 4: w - end / 2 - s[0] } }
}

export default function Workflow() {
  const { t } = useSettings()
  const [box, full] = useWidth()
  const near = useInView(box, { margin: '0px 0px -15% 0px' })
  const [plain] = useState(reduced)
  const [n, setN] = useState(0)
  const last = useRef(-1)
  const i = n % walk.length
  const [step, lap] = walk[i]
  useEffect(() => {
    if (plain || !near) return
    const id = setTimeout(() => setN(n + 1), (last.current === n ? 0 : travel[step]) + stay[step])
    last.current = n
    return () => clearTimeout(id)
  }, [plain, near, n, step])
  const tall = full < 860, w = tall ? Math.min(full, 420) : full
  const g = w ? track(w, tall) : null
  const on = (k) => (plain ? '' : step === k ? ' on' : '')
  // a stop lights up when the ball gets there, not before
  const spot = ([x, y], k) => ({ left: x, top: y, transitionDelay: k === step && n > 0 ? `${travel[k] - 200}ms` : undefined })
  return (
    <div className={`card wf${tall ? ' wf-tall' : ''}`}>
      <h3>{t('Workflow Highlights')}</h3>
      <div ref={box}><div className="wf-box" style={{ width: w, height: g?.H }}>
        {g && <>
          <svg className="wf-track" width={w} height={g.H} aria-hidden="true">
            <path className="wf-lane" d={g.exit} strokeWidth={g.lane} /><path className="wf-lane" d={g.loop} strokeWidth={g.lane} />
            <path className="wf-line" d={g.exit} /><path className="wf-line" d={g.loop} />
          </svg>
          {!plain && <i className="wf-ball" key={Math.floor(n / walk.length)} style={{ offsetPath: `path('${g.loop}${g.loop.replace(/^M[\d.]+ [\d.]+/, '')}')`, offsetDistance: `${lap * g.L + (step === 4 ? g.far[3] : g.far[step])}px`, transitionDuration: `${i === 0 ? 0 : travel[step]}ms`, opacity: step === 4 ? 0 : 1 }} />}
          <ol>
            {workflow.slice(0, 4).map(([, title], k) => <li key={title} className={`wf-stop${on(k)}`} style={spot(g.at[k], k)}><Mark>{marks[k]}</Mark>{t(title)}</li>)}
            <li className={`wf-stop wf-back${on('back')}`} style={spot(g.back, 'back')}><Mark>{back}</Mark>{t('New findings')}</li>
            <li className={`wf-end${on(4)}`} style={{ ...spot(g.end, 4), width: tall ? '100%' : g.endW }}><Mark>{marks[4]}</Mark>{t(workflow[4][1])}</li>
          </ol>
          {!plain && !tall && <p className="wf-lap" style={spot(g.mid)} aria-hidden="true">{t('Round')} <span key={lap}>{lap + 1}</span></p>}
        </>}
      </div></div>
    </div>
  )
}
