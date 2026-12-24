import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { axes, axisTotals, radar } from '../content/site'
import { useSettings } from '../lib/settings'
import { gsap, reduced } from '../motion/scroll'

const R = 84, CX = 160, CY = 132
const pt = (i, v) => { const a = (-90 + 72 * i) * Math.PI / 180; return [CX + Math.cos(a) * R * v, CY + Math.sin(a) * R * v] }
const poly = (vals) => vals.map((v, i) => pt(i, v).map((n) => n.toFixed(2)).join()).join(' ')
const share = (used) => used.map((n, i) => n / axisTotals[i])
const average = axes.map((_, i) => radar.reduce((a, p) => a + share(p.used)[i], 0) / radar.length)
const total = axisTotals.reduce((a, b) => a + b, 0)
// label anchor, x, baseline of the first line
const labels = [['middle', 160, 17.6], ['start', 247.89, 101.6], ['middle', 243.37, 227.6], ['middle', 82.63, 227.6], ['end', 72.11, 101.6]]

export default function Radar({ name, used }) {
  const { t } = useSettings()
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const [k, setK] = useState(() => (reduced() ? 1 : 0)) // 0 = collapsed on the center, 1 = real values
  const [axis, setAxis] = useState(null)
  useEffect(() => {
    if (!seen || reduced()) return
    const at = { k: 0 }
    const run = gsap.to(at, { k: 1, duration: 1.2, delay: .25, ease: 'back.out(1.4)', onUpdate: () => setK(at.k) })
    return () => run.kill()
  }, [seen])
  const grow = (vals) => poly(vals.map((v) => v * k))
  const sum = used.reduce((a, b) => a + b, 0)
  const summary = axes.map((a, i) => `${t(a)} ${used[i]} ${t('of')} ${axisTotals[i]}`).join(', ')
  return (
    <figure className="card chart">
      <figcaption><strong>{name}</strong><span>{sum} {t('of')} {total} {t('skills')}</span></figcaption>
      <svg ref={ref} viewBox="0 0 333 262" role="img" data-axis={axis} onPointerLeave={() => setAxis(null)} aria-label={`${name}: ${summary}`}>
        <g fill="none" className="radar-grid">
          {[.25, .5, .75, 1].map((k) => <circle key={k} cx={CX} cy={CY} r={R * k} />)}
          {axes.map((a, i) => { const [x, y] = pt(i, 1); return <path key={a} d={`M${CX} ${CY}L${x} ${y}`} /> })}
        </g>
        <polygon className="radar-area" points={grow(share(used))} />
        <polygon className="radar-average" points={grow(average)} />
        {share(used).map((v, i) => { const [x, y] = pt(i, v * k); return <circle key={axes[i]} className={`radar-dot${axis === i ? ' on' : ''}`} cx={x} cy={y} r={4} /> })}
        {axes.map((a, i) => {
          const [anchor, x, y] = labels[i]
          return <g key={a} textAnchor={anchor} className={`radar-label${axis !== null && axis !== i ? ' off' : ''}`}><text x={x} y={y}>{t(a)}</text><text className="strong" x={x} y={y + 19}>{used[i]} {t('of')} {axisTotals[i]}</text></g>
        })}
        {axes.map((a, i) => { const [p, q] = [pt(i - .5, 1.6), pt(i + .5, 1.6)]; return <path key={a} className="radar-hit" d={`M${CX} ${CY}L${p}L${q}Z`} onPointerEnter={() => setAxis(i)} /> })}
      </svg>
    </figure>
  )
}
