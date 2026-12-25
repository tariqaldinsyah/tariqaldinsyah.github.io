import { Fragment, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { useSettings } from '../lib/settings'
import { reduced } from '../motion/scroll'
import { Icon } from './ui'

/* Drawings for the CoopIn case study. */
const useSay = () => { const { lang } = useSettings(); return (v) => (typeof v === 'string' ? v : v[lang]) }
function useWait() {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  return [ref, seen || reduced() ? undefined : '']
}

export const Numbers = ({ items }) => { const say = useSay(); return <ul className={`rk-grid rk-${items.length} ci-numbers`}>{items.map(([n, text, note], i) => <li className="rk-tile" key={i}><span className="num">{say(n)}</span><b>{say(text)}</b>{note && <p>{say(note)}</p>}</li>)}</ul> }

export const Tiles = ({ n, items }) => { const say = useSay(); return <ul className={`rk-grid rk-${n} ci-tiles`}>{items.map(([icon, title, text], i) => <li className="rk-tile" key={i}>{icon && <span className="icon-box"><Icon name={icon} size={28} /></span>}<div><b>{say(title)}</b><p>{say(text)}</p></div></li>)}</ul> }

/* five people who should work together, with every link broken */
export function Silo({ items }) {
  const say = useSay()
  const [ref, wait] = useWait()
  return <ol className="ci-silo" ref={ref} data-wait={wait} style={{ '--n': items.length }}>{items.map(([icon, name, text], i) => <li key={i} style={{ '--i': i }}><span className="ci-node"><Icon name={icon} size={26} /></span><b>{say(name)}</b><p>{say(text)}</p></li>)}</ol>
}

/* the money grows at the middleman, not at the producer */
export function Chain({ from, middle, to, notes }) {
  const say = useSay()
  const [ref, wait] = useWait()
  const coins = (n) => <span className="ci-coins" aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} style={{ '--i': i }}>Rp</i>)}</span>
  return (
    <div className="ci-chain" ref={ref} data-wait={wait}>
      <div className="ci-stop"><ul>{from.map((f, i) => <li key={i}>{say(f)}</li>)}</ul><p>{say(notes[0])}</p></div>
      {coins(1)}
      <div className="ci-stop"><b className="ci-round">{say(middle)}</b><p>{say(notes[1])}</p></div>
      {coins(5)}
      <div className="ci-stop"><b className="ci-round">{say(to)}</b><p>{say(notes[2])}</p></div>
    </div>
  )
}

/* value goes down the middle and forward, the profit comes back up */
export function Loop({ steps, back, forward }) {
  const say = useSay()
  const [ref, wait] = useWait()
  const side = ([title, text], cls) => <div className={`ci-side ${cls}`}><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={cls === 'back' ? 'M100 92C30 92 30 70 30 50S30 8 100 8' : 'M0 8C70 8 70 30 70 50S70 92 0 92'} /></svg><div><b>{say(title)}</b><p>{say(text)}</p></div></div>
  return (
    <div className="ci-loop" ref={ref} data-wait={wait}>
      {side(back, 'back')}
      <ol>{steps.map(([icon, title, text], i) => <li key={i} style={{ '--i': i }}><span className="ci-node"><Icon name={icon} size={26} /></span><div><b>{say(title)}</b><p>{say(text)}</p></div></li>)}</ol>
      {side(forward, 'forward')}
    </div>
  )
}

/* one or two triangles, cut in levels. up: the wide side is at the bottom */
export function Triangles({ items }) {
  const say = useSay()
  const [ref, wait] = useWait()
  return (
    <div className={`rk-grid rk-${items.length} ci-tris`} ref={ref} data-wait={wait}>{items.map(({ title, up, on, levels, note }, k) => (
      <div className={`rk-tile${on ? ' on' : ''}`} key={k}>
        {title && <b className="ci-tri-title">{say(title)}</b>}
        <div className="ci-tri" style={{ '--n': levels.length }}>
          <svg viewBox="0 0 120 120" preserveAspectRatio="none" aria-hidden="true">{levels.map((_, i) => {
            const n = levels.length, w = (y) => (up ? y : 1 - y) * 60, a = i / n, b = (i + 1) / n, g = i < n - 1 ? 2 : 0
            return <path key={i} style={{ '--i': i }} d={`M${60 - w(a)} ${a * 120}L${60 + w(a)} ${a * 120}L${60 + w(b)} ${b * 120 - g}L${60 - w(b)} ${b * 120 - g}Z`} />
          })}</svg>
          <ol>{levels.map(([name, text], i) => <li key={i} style={{ '--i': i }}><b>{say(name)}</b><p>{say(text)}</p></li>)}</ol>
        </div>
        {note && <p className="ci-note">{say(note)}</p>}
      </div>
    ))}</div>
  )
}

const marks = [['M5 12h14', { en: 'None', id: 'Tidak ada' }], ['M12 4a8 8 0 010 16z', { en: 'Some', id: 'Sebagian' }], ['M5 12.5l4.5 4.5L19 7.5', { en: 'Yes', id: 'Ada' }], ['M7 7l10 10M17 7L7 17', { en: 'No', id: 'Tidak' }]]
const MarkIcon = ({ v }) => { const say = useSay(); return <span className={`ci-mark m${v}`} role="img" aria-label={say(marks[v][1])}><svg viewBox="0 0 24 24" aria-hidden="true">{v === 1 && <circle cx="12" cy="12" r="8" />}<path d={marks[v][0]} /></svg></span> }
export function Versus({ head, rows }) {
  const say = useSay()
  return (
    <div>
      <table className="ci-versus"><thead><tr>{head.map((h, i) => <th scope="col" key={i}>{say(h)}</th>)}</tr></thead>
        <tbody>{rows.map(([name, ...v], i) => <tr key={i}><th scope="row">{say(name)}</th>{v.map((m, j) => <td key={j}><MarkIcon v={m} /></td>)}</tr>)}</tbody></table>
      <p className="ci-key">{[2, 1, 0].map((v) => <span key={v}><MarkIcon v={v} />{say(marks[v][1])}</span>)}</p>
    </div>
  )
}

/* seven stages, one at a time */
export function Stages({ label, items }) {
  const say = useSay()
  const [on, setOn] = useState(0)
  const tabs = useRef(null)
  const key = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const n = (on + d + items.length) % items.length
    setOn(n); tabs.current.children[n].focus()
  }
  return (
    <div className="ci-stages">
      <div className="ci-tabs" role="tablist" aria-label={say(label)} ref={tabs} onKeyDown={key}>{items.map(([name, who], i) => (
        <button key={i} type="button" role="tab" id={`stage-tab-${i}`} aria-controls="stage-panel" aria-selected={on === i} tabIndex={on === i ? 0 : -1} className={i < on ? 'past' : undefined} onClick={() => setOn(i)}><span className="num">{i + 1}</span><b>{say(name)}</b><small>{say(who)}</small></button>
      ))}</div>
      <ol className="ci-steps" role="tabpanel" id="stage-panel" aria-labelledby={`stage-tab-${on}`} key={on}>{items[on][2].map((s, i) => <li key={i} style={{ '--i': i }}>{say(s)}</li>)}</ol>
    </div>
  )
}

/* sign up: the straight road, then the check that can send a member back */
export function Approval({ steps, checks, admin, yes, no, end }) {
  const say = useSay()
  const [ref, wait] = useWait()
  return (
    <div className="ci-flow" ref={ref} data-wait={wait}>
      <ol className="ci-road">{steps.map((s, i) => <li key={i} style={{ '--i': i }}>{say(s)}</li>)}</ol>
      <div className="ci-check">
        <ul>{checks.map((c, i) => <li key={i}>{say(c)}</li>)}</ul>
        <b>{say(admin)}</b>
        <div className="ci-fork">{[[yes, 'yes', 2], [no, 'no', 3]].map(([v, c, m]) => <Fragment key={c}><div className={c}><MarkIcon v={m} /><div><b>{say(v[0])}</b><p>{say(v[1])}</p></div></div></Fragment>)}</div>
        <b className="on">{say(end)}</b>
      </div>
    </div>
  )
}
