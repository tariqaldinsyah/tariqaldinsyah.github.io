import { useRef } from 'react'
import { useInView } from 'motion/react'
import { useSettings } from '../lib/settings'
import { reduced } from '../motion/scroll'
import { Img } from './ui'

const useSay = () => { const { lang } = useSettings(); return (v) => (typeof v === 'string' ? v : v[lang]) }

/* The same app for every role: two real screens and the menus that role gets. */
export function Field({ items }) {
  const say = useSay()
  return <ul className="hh-field">{items.map(({ name, text, screens, menus }, i) => (
    <li key={i}>
      <div className="hh-phones">{screens.map(([img, alt]) => <Img key={img} name={img} alt={say(alt)} />)}</div>
      <div className="hh-text"><b>{say(name)}</b><p>{say(text)}</p></div>
      <ul className="tags">{menus.map((m, k) => <li key={k}>{say(m)}</li>)}</ul>
    </li>
  ))}</ul>
}

/* Who holds the work at each step: one lane per role, one line that moves between them. */
const ROW = 144, DOT = 36
export function Relay({ lanes, steps }) {
  const say = useSay()
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -20% 0px' })
  const at = steps.map((s, i) => [(i + .5) * 100, s[0] * ROW + DOT])
  const line = at.map(([x, y], i) => (i ? `H${x - 50}V${y}H${x}` : `M${x} ${y}`)).join('')
  return (
    <div className="hh-relay" ref={ref} data-wait={seen || reduced() ? undefined : ''} style={{ '--n': steps.length, '--lanes': lanes.length }}>
      <div className="hh-lanes" aria-hidden="true">{lanes.map((l, i) => <b key={i}>{say(l)}</b>)}</div>
      <ol>
        <svg viewBox={`0 0 ${steps.length * 100} ${lanes.length * ROW}`} preserveAspectRatio="none" aria-hidden="true"><path d={line} /></svg>
        {steps.map(([lane, name, tool], i) => (
          <li key={i} style={{ '--col': i + 1, '--row': lane + 1 }}>
            <span className="v-node">{i + 1}</span>
            <span className="hh-who">{say(lanes[lane])}</span>
            <b>{say(name)}</b>
            {tool && <small>{say(tool)}</small>}
          </li>
        ))}
      </ol>
    </div>
  )
}

const Tick = ({ yes }) => <svg className="v-mark" viewBox="0 0 24 24" aria-hidden="true"><path d={yes ? 'M6 12.5l4 4L18 8' : 'M7 7l10 10M17 7L7 17'} /></svg>
export function Checks({ items, end }) {
  const { lang } = useSettings()
  const say = useSay()
  const [y, n] = lang === 'id' ? ['Ya', 'Tidak'] : ['Yes', 'No']
  return <ol className="hh-checks">
    {items.map(([name, good, bad], i) => <li key={i}><b>{say(name)}</b><div><p><Tick yes />{y}, {say(good)}</p><p><Tick />{n}, {say(bad)}</p></div></li>)}
    <li className="last"><b>{say(end[0])}</b><b>{say(end[1])}</b></li>
  </ol>
}

/* the menu of every admin website; the longest one takes two columns so all rows line up */
export function Menus({ groups }) {
  const say = useSay()
  return <ul className="hh-menus">{groups.map(([name, pages], i) => <li key={i} className={pages.length > 4 ? 'wide' : undefined}><b>{say(name)}</b><ul>{pages.map((p, k) => <li key={k}>{say(p)}</li>)}</ul></li>)}</ul>
}
