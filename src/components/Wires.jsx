import { useLayoutEffect, useRef, useState } from 'react'

/* Lines between the nodes of a drawing. Every line is worked out from where
   the nodes really are, so it always touches both ends, on any screen. */

// a line with square turns and round corners
const road = (p, r = 18) => p.reduce((d, [x, y], i) => {
  if (!i) return `M${x} ${y}`
  const q = p[i + 1], [a, b] = p[i - 1]
  if (!q) return `${d}L${x} ${y}`
  const l1 = Math.hypot(x - a, y - b), l2 = Math.hypot(q[0] - x, q[1] - y), k = Math.min(r, l1 / 2, l2 / 2)
  if (!l1 || !l2) return d
  return `${d}L${x + (a - x) / l1 * k} ${y + (b - y) / l1 * k}Q${x} ${y} ${x + (q[0] - x) / l2 * k} ${y + (q[1] - y) / l2 * k}`
}, '')
// a soft S between two points
const bend = ([a, b], [c, d], down) => (down ? `M${a} ${b}C${a} ${(b + d) / 2} ${c} ${(b + d) / 2} ${c} ${d}` : `M${a} ${b}C${(a + c) / 2} ${b} ${(a + c) / 2} ${d} ${c} ${d}`)

export function Wires({ plan, dep }) {
  const [lines, setLines] = useState([])
  const draw = useRef(plan)
  const self = useRef(null)
  useLayoutEffect(() => { draw.current = plan })
  useLayoutEffect(() => {
    const root = self.current.parentElement
    const at = (name) => {
      const el = root.querySelector(`[data-node="${name}"]`)
      let x = 0, y = 0
      for (let e = el; e && e !== root; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop }
      const w = el.offsetWidth, h = el.offsetHeight
      return { l: x, t: y, r: x + w, b: y + h, x: x + w / 2, y: y + h / 2 }
    }
    const run = () => root.offsetWidth && setLines(draw.current(at, { road, bend, w: root.offsetWidth }))
    run()
    const eye = new ResizeObserver(run)
    eye.observe(root)
    root.querySelectorAll('[data-node]').forEach((n) => eye.observe(n))
    // nothing moves while the drawing is off screen
    const near = new IntersectionObserver(([e]) => self.current?.toggleAttribute('data-idle', !e.isIntersecting))
    near.observe(root)
    return () => { eye.disconnect(); near.disconnect() }
  }, [dep])
  return (
    <div className="wires" ref={self} aria-hidden="true">
      <svg>{lines.map(({ d, tip }, i) => <g key={i}><path d={d} pathLength="1" style={{ '--i': i }} />{tip && <path className="wire-head" d="M-7 -5L0 0L-7 5" transform={`translate(${tip[0]} ${tip[1]}) rotate(${tip[2]})`} />}</g>)}</svg>
      {lines.flatMap(({ d, run }, i) => (run ? Array.from({ length: run.n || 1 }, (_, j) => <i key={`${i}-${j}`} className={run.text ? 'coin' : 'dot'} style={{ offsetPath: `path('${d}')`, '--time': `${run.time}s`, '--late': `${-(run.late || 0) - j * (run.gap || 0)}s`, '--rest': `${(run.rest ?? 50) - j * (run.step || 0)}%` }}>{run.text}</i>) : []))}
    </div>
  )
}
