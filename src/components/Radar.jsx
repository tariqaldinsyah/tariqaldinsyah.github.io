import { axes, axisTotals, radar } from '../content/site'
import { useSettings } from '../lib/settings'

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
  const sum = used.reduce((a, b) => a + b, 0)
  const summary = axes.map((a, i) => `${t(a)} ${used[i]} ${t('of')} ${axisTotals[i]}`).join(', ')
  return (
    <figure className="card chart">
      <figcaption><strong>{name}</strong><span>{sum} {t('of')} {total} {t('skills')}</span></figcaption>
      <svg viewBox="0 0 333 262" role="img" aria-label={`${name}: ${summary}`}>
        <g fill="none" className="radar-grid">
          {[.25, .5, .75, 1].map((k) => <circle key={k} cx={CX} cy={CY} r={R * k} />)}
          {axes.map((a, i) => { const [x, y] = pt(i, 1); return <path key={a} d={`M${CX} ${CY}L${x} ${y}`} /> })}
        </g>
        <polygon className="radar-area" points={poly(share(used))} />
        <polygon className="radar-average" points={poly(average)} />
        {axes.map((a, i) => {
          const [anchor, x, y] = labels[i]
          return <g key={a} textAnchor={anchor}><text x={x} y={y}>{t(a)}</text><text className="strong" x={x} y={y + 19}>{used[i]} {t('of')} {axisTotals[i]}</text></g>
        })}
      </svg>
    </figure>
  )
}
