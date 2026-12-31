import { Slide } from './SwipeBar'
import { useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { useSettings } from '../lib/settings'
import { reduced } from '../motion/scroll'
import { Icon } from './ui'
import { Wires } from './Wires'

/* Drawings for the CoopIn case study. */
const useSay = () => { const { lang } = useSettings(); return (v) => (typeof v === 'string' ? v : v[lang]) }
function useWait() {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  return [ref, seen || reduced() ? undefined : '']
}

export const Numbers = ({ items }) => { const say = useSay(); return <ul className={`rk-grid rk-${items.length} ci-numbers strip`}>{items.map(([n, text, note], i) => <li className="rk-tile" key={i}><span className="num">{say(n)}</span><b>{say(text)}</b>{note && <p>{say(note)}</p>}</li>)}</ul> }

export const Tiles = ({ n, items }) => { const say = useSay(); return <ul className={`rk-grid rk-${n} ci-tiles strip`}>{items.map(([icon, title, text], i) => <li className="rk-tile" key={i}>{icon && <span className="icon-box"><Icon name={icon} size={24} /></span>}<div><b>{say(title)}</b><p>{say(text)}</p></div></li>)}</ul> }

/* five people who should work together, with every link broken */
export function Silo({ items }) {
  const say = useSay()
  const [ref, wait] = useWait()
  return <ol className="ci-silo" ref={ref} data-wait={wait} style={{ '--n': items.length }}>{items.map(([icon, name, text], i) => <li key={i} style={{ '--i': i }}><span className="ci-node"><Icon name={icon} size={24} /></span><b>{say(name)}</b><p>{say(text)}</p></li>)}</ol>
}

/* the money grows at the middleman, not at the producer */
export function Chain({ from, middle, to, notes }) {
  const say = useSay()
  const { lang } = useSettings()
  const [ref, wait] = useWait()
  const plan = (at, { bend }) => {
    const m = at('mid'), k = at('end'), down = k.t > m.b
    const lines = from.map((_, i) => { const p = at(`p${i}`); return { d: bend([p.x, p.y], [m.x, m.y], down), run: { text: 'Rp', time: 4.8, late: i * 1.6, rest: i === 1 ? 50 : -50 } } })
    if (!down) from.forEach((_, i) => { const p = at(`p${i}`); lines[i].d = `M${p.x} ${p.y}L${p.r} ${p.y}` + bend([p.r, p.y], [m.l, m.y]).replace(/^M\S+ \S+?C/, 'C') + `L${m.x} ${m.y}` })
    lines[0].tip = down ? [m.x, m.t - 2, 90] : [m.l - 2, m.y, 0]
    return [...lines, { d: `M${m.x} ${m.y}L${k.x} ${k.y}`, tip: down ? [k.x, k.t - 2, 90] : [k.l - 2, k.y, 0], run: { text: 'Rp', n: 5, time: 4.8, gap: down ? .3 : .22, rest: down ? 64 : 60, step: down ? 7 : 5 } }]
  }
  return (
    <div className="ci-chain" ref={ref} data-wait={wait}>
      <Wires plan={plan} dep={lang} />
      <div className="ci-stop ci-from"><ul>{from.map((f, i) => <li data-node={`p${i}`} key={i}>{say(f)}</li>)}</ul><p>{say(notes[0])}</p></div>
      <div className="ci-stop"><b className="ci-round" data-node="mid">{say(middle)}</b><p>{say(notes[1])}</p></div>
      <div className="ci-stop"><b className="ci-round" data-node="end">{say(to)}</b><p>{say(notes[2])}</p></div>
    </div>
  )
}

/* one closed loop: goods go forward, the profit comes back to the start */
export function Loop({ steps, back, forward }) {
  const say = useSay()
  const { lang } = useSettings()
  const [ref, wait] = useWait()
  const plan = (at, { road }) => {
    const n = steps.map((_, i) => at(`s${i}`)), a = n[0], z = n[n.length - 1], q = at('back'), down = z.t > a.b
    const go = n.slice(1).map((c, i) => ({ d: `M${n[i].x} ${n[i].y}L${c.x} ${c.y}`, tip: down ? [c.x, c.t - 2, 90] : [c.l - 2, c.y, 0], run: { time: 3, late: -i, rest: 50 } }))
    const home = down ? [[z.x, z.y], [z.x, q.y], [12, q.y], [12, a.y], [a.x, a.y]] : [[z.x, z.y], [z.x, q.y], [a.x, q.y], [a.x, a.y]]
    return [...go, { d: road(home, 28), tip: down ? [a.l - 2, a.y, 0] : [a.x, a.b + 2, -90], run: { text: 'Rp', n: 3, time: 9, gap: 3, rest: 82, step: 32 } }]
  }
  return (
    <div className="ci-loop" ref={ref} data-wait={wait}>
      <Wires plan={plan} dep={lang} />
      <ol>{steps.map(([icon, title, text], i) => <li key={i}><div><b>{say(title)}</b><p>{say(text)}</p></div><span className="ci-node" data-node={`s${i}`}><Icon name={icon} size={24} /></span></li>)}</ol>
      <div className="ci-forward"><b>{say(forward[0])}</b><p>{say(forward[1])}</p></div>
      <div className="ci-back" data-node="back"><b>{say(back[0])}</b><p>{say(back[1])}</p></div>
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
      <Slide><div className="ci-tabs" role="tablist" aria-label={say(label)} ref={tabs} onKeyDown={key}>{items.map(([name, who], i) => (
        <button key={i} type="button" role="tab" id={`stage-tab-${i}`} aria-controls="stage-panel" aria-selected={on === i} tabIndex={on === i ? 0 : -1} className={i < on ? 'past' : undefined} onClick={() => setOn(i)}><span className="num">{i + 1}</span><b>{say(name)}</b><small>{say(who)}</small></button>
      ))}</div></Slide>
      <p className="ci-now" aria-hidden="true"><b>{say(items[on][0])}</b>{say(items[on][1])}</p>
      <div role="tabpanel" id="stage-panel" aria-labelledby={`stage-tab-${on}`}><ol className="ci-steps" key={on}>{items[on][2].map((s, i) => <li key={i} style={{ '--i': i }}>{say(s)}</li>)}</ol></div>
    </div>
  )
}

/* sign up: the straight road, then the check that can send a member back */
export function Approval({ steps, checks, admin, yes, no, end }) {
  const say = useSay()
  const { lang } = useSettings()
  const [ref, wait] = useWait()
  const plan = (at, { road, bend, w }) => {
    const r = steps.map((_, i) => at(`r${i}`)), up = at('c0'), id = at('c1'), ad = at('admin'), y = at('yes'), x = at('no'), app = at('app')
    const down = r[1].t > r[0].b, last = r[r.length - 1], first = [[last.x, last.y], [last.x, (last.b + up.t) / 2], [up.x, (last.b + up.t) / 2], [up.x, up.y]]
    const line = (a, b) => ({ d: `M${a.x} ${a.y}L${b.x} ${b.y}`, tip: down || b.t > a.b ? [b.x, b.t - 2, 90] : [b.l - 2, b.y, 0] })
    const side = (a, b) => ({ d: bend([a.r, a.y], [b.l, b.y]), tip: [b.l - 2, b.y, 0] })
    return [
      ...r.slice(1).map((b, i) => line(r[i], b)), { d: road(first), tip: [up.x, up.t - 2, 90] }, line(up, id),
      ...(down ? [line(id, ad), line(ad, y), { d: road([[y.x, y.y], [w - 10, y.y], [w - 10, app.y], [app.x, app.y]]), tip: [app.r + 2, app.y, 180], run: { time: 4, rest: 50 } }, { d: road([[x.x, x.y], [10, x.y], [10, up.y], [up.x, up.y]]), tip: [up.l - 2, up.y, 0], run: { time: 6, rest: 50 } }]
        : [side(id, ad), side(ad, y), side(ad, x), { ...line(y, { ...app, y: y.y }), run: { time: 3, rest: 60 } }, { d: road([[x.x, x.y], [x.x, x.b + 26], [10, x.b + 26], [10, up.y], [up.x, up.y]]), tip: [up.l - 2, up.y, 0], run: { time: 7, rest: 50 } }]),
    ]
  }
  return (
    <div className="ci-flow" ref={ref} data-wait={wait}>
      <Wires plan={plan} dep={lang} />
      <ol className="ci-road">{steps.map((s, i) => <li key={i} data-node={`r${i}`}>{say(s)}</li>)}</ol>
      <div className="ci-check">
        <ul>{checks.map((c, i) => <li key={i} data-node={`c${i}`}>{say(c)}</li>)}</ul>
        <b data-node="admin">{say(admin)}</b>
        <div className="ci-fork">{[[yes, 'yes', 2], [no, 'no', 3]].map(([v, c, m]) => <div className={c} data-node={c} key={c}><MarkIcon v={m} /><div><b>{say(v[0])}</b><p>{say(v[1])}</p></div></div>)}</div>
        <b className="on" data-node="app">{say(end)}</b>
      </div>
    </div>
  )
}
