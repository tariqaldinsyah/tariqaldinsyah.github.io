import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { axes, axisTotals, radar, skills, tools } from '../content/site'
import { toolIcons } from '../content/toolIcons'
import { useSettings } from '../lib/settings'
import { useSmall } from '../lib/useSmall'
import { gsap, reduced } from '../motion/scroll'

const R = 84, CX = 160, CY = 132
const pt = (i, v) => { const a = (-90 + 72 * i) * Math.PI / 180; return [CX + Math.cos(a) * R * v, CY + Math.sin(a) * R * v] }
const poly = (vals) => vals.map((v, i) => pt(i, v).map((n) => n.toFixed(2)).join()).join(' ')
const share = (used) => used.map((n, i) => n / axisTotals[i])
const average = axes.map((_, i) => radar.reduce((a, p) => a + share(p.used)[i], 0) / radar.length)
const total = axisTotals.reduce((a, b) => a + b, 0)
// label anchor, x, baseline of the first line
const labels = [['middle', 160, 17.6], ['start', 247.89, 101.6], ['middle', 243.37, 227.6], ['middle', 82.63, 227.6], ['end', 72.11, 101.6]]
// the side of the chart each row of skills belongs to, Tools has none and gets a card of its own
const sides = [0, 1, 2, 3, -1, 4]

/* One chart for the three projects. Its shape moves from one project to the next, the points are set straight on the drawing. */
function Chart({ name, used, axis, setAxis }) {
  const { t } = useSettings()
  const ref = useRef(null)
  const now = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  useEffect(() => {
    const svg = ref.current, dots = [...svg.querySelectorAll('.radar-dot')], to = share(used), first = !now.current
    now.current ??= reduced() ? to.slice() : axes.map(() => 0)
    const at = now.current
    const put = () => {
      svg.querySelector('.radar-area').setAttribute('points', poly(at))
      dots.forEach((d, i) => { const [x, y] = pt(i, at[i]); d.setAttribute('cx', x); d.setAttribute('cy', y) })
    }
    put()
    if (!seen) return
    if (reduced()) { to.forEach((v, i) => { at[i] = v }); put(); return }
    const run = gsap.to(at, { ...to, duration: first ? 1.1 : .6, ease: first ? 'back.out(1.4)' : 'power3.out', onUpdate: put })
    return () => run.kill()
  }, [used, seen])
  return (
    <svg ref={ref} viewBox="0 0 333 262" role="img" onPointerLeave={() => setAxis(null)} aria-label={`${name}: ${axes.map((a, i) => `${t(a)} ${used[i]} ${t('of')} ${axisTotals[i]}`).join(', ')}`}>
      <g fill="none" className="radar-grid">
        {[.25, .5, .75, 1].map((k) => <circle key={k} cx={CX} cy={CY} r={R * k} />)}
        {axes.map((a, i) => { const [x, y] = pt(i, 1); return <path key={a} d={`M${CX} ${CY}L${x} ${y}`} /> })}
      </g>
      <polygon className="radar-area" />
      <polygon className="radar-average" points={poly(average)} />
      {axes.map((a, i) => <circle key={a} className={`radar-dot${axis === i ? ' on' : ''}`} r={4} />)}
      {axes.map((a, i) => {
        const [anchor, x, y] = labels[i]
        return <g key={a} textAnchor={anchor} className={`radar-label${axis !== null && axis !== i ? ' off' : ''}`}><text x={x} y={y}>{t(a)}</text><text className="strong" x={x} y={y + 19}>{used[i]} {t('of')} {axisTotals[i]}</text></g>
      })}
      {axes.map((a, i) => { const [p, q] = [pt(i - .5, 1.6), pt(i + .5, 1.6)]; return <path key={a} className="radar-hit" d={`M${CX} ${CY}L${p}L${q}Z`} onPointerEnter={() => setAxis(i)} /> })}
    </svg>
  )
}

const Tools = () => {
  const { lang } = useSettings()
  return <ul className="tools">{tools.map(([k, name, use]) => <li key={k}><i aria-hidden="true"><svg viewBox={toolIcons[k][0]} dangerouslySetInnerHTML={{ __html: toolIcons[k][1] }} /></i><span><b>{name}</b>{use[lang]}</span></li>)}</ul>
}

/* The chart on the left, all skills in one list on the right. Pick a project and every row counts along;
   point at a row and its side of the chart lights up. On a phone it is only the list, one group open at a time. */
export default function SkillBoard() {
  const { t } = useSettings()
  const [on, setOn] = useState(0)
  const [axis, setAxis] = useState(null)
  const small = useSmall(), [open, setOpen] = useState(0)
  const p = radar[on]
  if (small) return (
    <ul className="card skills-fold">{skills.map(([title, list], i) => (
      <li key={title} data-open={open === i ? '' : undefined}>
        <h3><button type="button" aria-expanded={open === i} aria-controls={`skill-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{t(title)}<i aria-hidden="true" /></button></h3>
        <div id={`skill-${i}`} className="skills-in" inert={open !== i}>{list === 'tools' ? <div><Tools /></div> : <p>{list.join(', ')}</p>}</div>
      </li>
    ))}</ul>
  )
  return (
    <div className="bento">
      <figure className="card chart bento-chart">
        <figcaption>
          <div className="bento-tabs" role="group" aria-label={t('Project')}>{radar.map((r, i) => <button key={r.name} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{r.name}</button>)}</div>
          <span>{p.used.reduce((a, b) => a + b, 0)} {t('of')} {total} {t('skills')}</span>
        </figcaption>
        <Chart {...p} axis={axis} setAxis={setAxis} />
        <p className="bento-key">
          <span><svg width="20" height="14" aria-hidden="true"><rect x="1" y="1" width="18" height="12" rx="2" className="radar-area" /></svg>{t('This project')}</span>
          <span><svg width="24" height="14" aria-hidden="true"><path d="M0 7h2.3M5.7 7h4.6M13.7 7h4.6M21.7 7H24" className="radar-average" /></svg>{t('Average of the 3 projects')}</span>
        </p>
      </figure>
      <ul className="card skills">{skills.map(([title, list], i) => {
        const k = sides[i]
        if (k < 0) return null
        return (
          <li className={axis === k ? 'lit' : undefined} key={title} onPointerEnter={() => setAxis(k)} onPointerLeave={() => setAxis(null)}>
            <h3>{t(title)}</h3>
            <p>{list.join(', ')}</p>
            <span className="bento-count">{p.used[k]} {t('of')} {axisTotals[k]}</span>
          </li>
        )
      })}</ul>
      <section className="card tools-card"><h3>{t('Tools')}</h3><Tools /></section>
    </div>
  )
}
