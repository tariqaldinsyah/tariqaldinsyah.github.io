import { useRef } from 'react'
import { useInView } from 'motion/react'
import { useSettings } from '../lib/settings'
import { reduced, scrollToTarget } from '../motion/scroll'
import { Words } from '../motion/text'
import { Approval, Chain, Loop, Numbers, Silo, Stages, Tiles, Triangles, Versus } from './CoopinArt'
import { rakitKinds } from './RakitArt'
import { Checks, Field, Menus, Relay } from './HouseholdArt'
import Blueprint from './Blueprint'
import * as V from './Visuals'
import { Img } from './ui'

/* A longer case study: chapters in the order of the original presentation, built from tables, charts and pictures. */
const useSay = () => { const { lang } = useSettings(); return (v) => (typeof v === 'string' ? v : v[lang]) }

const en = (v) => (typeof v === 'string' ? v : v.en)
const facts = ['Data', 'Specification', 'Value', 'Size']

/* The columns of a table say what it holds, and that picks the drawing. */
function Table({ head, rows, narrow, ...look }) {
  const say = useSay()
  const a = en(head[0]), b = en(head[1]), p = { head, rows, narrow, ...look }
  if (head.length > 4) return (
    <table className="table" data-cols={head.length}>
      <thead><tr>{head.map((h, i) => <th key={i} scope="col">{say(h)}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j ? <td key={j} data-label={say(head[j])}>{say(c)}</td> : <th key={j} scope="row">{say(c)}</th>))}</tr>)}</tbody>
    </table>
  )
  const fact = facts.includes(b)
  if (b === 'Size' && narrow) return <V.Parts {...p} />
  if (look.points) return <V.Callouts {...p} />
  if (look.photo) return <V.Story {...p} facts={fact} />
  if (narrow && head.length === 2) return <V.Lines {...p} facts={fact} />
  if (b === 'Weight') return <V.Weights {...p} />
  if (a === 'Technician') return <V.People {...p} />
  if (a === 'From') return <V.Legs {...p} />
  if (a === 'Step') return <V.Split {...p} step from={head.length - 2} />
  if (a === 'Role' && head.length === 3) return <V.Split {...p} />
  if (a === 'Aspect') return narrow ? <V.Split {...p} neutral /> : <V.Options {...p} on={['Lithium on a trike', 'Regular trike, 2 wheels in the back']} />
  if (a === 'Category') return <V.Options {...p} on={['Must have']} />
  if (head.length > 2) return <V.Signs {...p} score={a === 'Riding position'} on="CoopIn, C2B2B" />
  return <V.Columns {...p} facts={fact} />
}

const List = ({ rows, as, narrow, ...look }) => (as === 'track' ? <V.Steps rows={rows} /> : look.photo ? <V.Story rows={rows} {...look} /> : narrow ? <V.Lines rows={rows} /> : <V.Columns rows={rows} />)

function Figs({ n, items }) {
  const say = useSay()
  return <ul className="figs" style={{ '--n': n }}>{items.map(([name, text]) => <li key={name}><Img name={name} alt="" /><p>{say(text)}</p></li>)}</ul>
}

const photos = ['ring-base', 's-ring-floor', 'mlbp-rider', 'trike-rider']
const Picture = ({ name, alt }) => <Img name={name} alt={useSay()(alt)} className={`block-pic${photos.includes(name) ? ' block-photo' : ''}`} />

/* charts wait until they are on screen, then draw once */
function useWait() {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  return [ref, seen || reduced() ? undefined : '']
}

function Bars({ max, groups }) {
  const say = useSay()
  const [ref, wait] = useWait()
  return (
    <div className="bars" ref={ref} data-wait={wait}>{groups.map(([title, bars], g) => (
      <div key={g}><h4>{say(title)}</h4>{bars.map(([name, v, label, on], i) => (
        <div className={`bar${on || i === bars.length - 1 ? ' on' : ''}`} key={i}><span>{say(name)}</span><div><i style={{ width: `${v / max * 100}%` }} /></div><span>{say(label)}</span></div>
      ))}</div>
    ))}</div>
  )
}

function Journey({ values }) {
  const { lang } = useSettings()
  const [ref, wait] = useWait()
  const pts = values.map((v, i) => [(i + .5) / values.length * 100, 90 - v / 3 * 80])
  const low = Math.min(...values)
  const labels = lang === 'id' ? ['Senang', 'Biasa', 'Kesal'] : ['Happy', 'Neutral', 'Upset']
  return (
    <div className="journey" ref={ref} data-wait={wait} role="img" aria-label={values.map((v, i) => `${i + 1}: ${labels[v > 2.5 ? 0 : v === low ? 2 : 1]}`).join(', ')}>
      {labels.map((l, i) => <span key={l} style={{ top: `${10 + i * 40}%` }}>{l}</span>)}
      {labels.map((l, i) => <u key={l} style={{ top: `${10 + i * 40}%` }} />)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={`M${pts.map((p) => p.join(' ')).join('L')}`} /></svg>
      {pts.map(([a, b], i) => <b key={i} className={values[i] === low ? 'low' : undefined} style={{ left: `${a}%`, top: `${b}%`, '--i': i }}>{i + 1}</b>)}
    </div>
  )
}

function Matrix({ points }) {
  const { lang } = useSettings()
  const axes = lang === 'id' ? ['Harga tinggi', 'Harga rendah', 'Kapasitas kecil', 'Kapasitas besar'] : ['High price', 'Low price', 'Low capacity', 'High capacity']
  return <div className="matrix">{axes.map((a) => <span key={a}>{a}</span>)}{points.map(([name, px, py, on]) => <b key={name} className={on ? 'on' : undefined} style={{ left: `${px}%`, top: `${py}%` }}>{name}</b>)}</div>
}

function Swatches({ items }) {
  const say = useSay()
  return <ul className="swatches" style={{ '--n': Math.max(3, items.length) }}>{items.map(([hex, name]) => <li key={hex}><i style={{ background: hex }} /><b>{say(name)}</b><span>{hex}</span></li>)}</ul>
}

const kinds = { table: Table, list: List, notes: V.Notes, pins: V.Pins, whole: V.Whole, figs: Figs, picture: Picture, bars: Bars, journey: Journey, matrix: Matrix, swatches: Swatches, ...rakitKinds, field: Field, relay: Relay, blueprint: Blueprint, checks: Checks, menus: Menus, numbers: Numbers, tiles: Tiles, silo: Silo, chain: Chain, loop: Loop, triangles: Triangles, versus: Versus, stages: Stages, approval: Approval }

export default function Chapters({ list }) {
  const { t } = useSettings()
  const say = useSay()
  const go = (e, i) => { e.preventDefault(); scrollToTarget(document.getElementById(`chapter-${i + 1}`)) }
  return <>
    <section className="panel">
      <header><h2><Words>{t('Contents')}</Words></h2></header>
      <nav className="toc" aria-label={t('Contents')}><V.Track items={list.map((c, i) => ({ title: say(c.title), text: say(c.text), wrap: (x) => <a href={`#chapter-${i + 1}`} onClick={(e) => go(e, i)}>{x}</a> }))} /></nav>
    </section>
    {list.map((c, i) => (
      <div className="chapter" id={`chapter-${i + 1}`} key={i}><section className="panel">
        <header><h2><Words>{`${i + 1}. ${say(c.title)}`}</Words></h2><p>{say(c.text)}</p></header>
        {c.blocks.map((b, j) => {
          const parts = (b.body ?? []).map((d, k) => { const Kind = kinds[d.kind]; return <Kind key={k} {...d} narrow={b.side || undefined} /> })
          const head = <header><h3>{say(b.title)}</h3>{b.text && <p>{say(b.text)}</p>}</header>
          // side: the last part, a picture, sits next to the rest
          return <section className={`block${b.side ? ' block-side' : ''}`} key={j}>{b.side ? <><div>{head}{parts.slice(0, -1)}</div>{parts.at(-1)}</> : <>{head}{parts}</>}</section>
        })}
      </section></div>
    ))}
  </>
}
