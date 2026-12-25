import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { workflow } from '../content/site'
import { useSettings } from '../lib/settings'
import { reduced } from '../motion/scroll'

/* One screen growing up in five steps. Drawings are 200 x 120; .w marks the lines that are drawn again when their step is on. */
const L = (p) => <path className="w" pathLength="1" {...p} />
const B = (x, y, w, h = 5, c = 'f', r = 2.5) => <rect key={`${x} ${y}`} x={x} y={y} width={w} height={h} rx={r} className={c} />
const phone = (x, y = 10) => <rect className="w" pathLength="1" x={x} y={y} width="58" height="100" rx="9" />
const art = [
  // the target
  <><circle className="w" pathLength="1" cx="100" cy="60" r="44" /><circle className="w" pathLength="1" cx="100" cy="60" r="28" /><circle cx="100" cy="60" r="10" className="on" /><L d="M100 60L150 14" /><L d="M150 14v-10M150 14h12M100 6v12M100 102v12M46 60h12M142 60h12" /></>,
  // what people say
  <><circle className="w" pathLength="1" cx="42" cy="46" r="13" /><L d="M18 96c0-16 10-26 24-26s24 10 24 26" /><L d="M82 16h84a8 8 0 018 8v26a8 8 0 01-8 8H98l-12 11V58h-4a8 8 0 01-8-8V24a8 8 0 018-8z" />{B(88, 28, 70, 5, 'f-on')}{B(88, 41, 46)}<L d="M104 78h66a8 8 0 018 8v14a8 8 0 01-8 8h-66a8 8 0 01-8-8V86a8 8 0 018-8z" />{B(110, 90, 50)}</>,
  // structure without color
  <>{phone(71)}<L d="M80 24h40v18H80z" /><L d="M80 24l40 18M120 24L80 42" />{[80, 95, 110].map((x) => <rect key={x} className="w" pathLength="1" x={x} y="52" width="10" height="10" rx="2" />)}{B(80, 72, 40)}{B(80, 82, 28)}<rect className="w" pathLength="1" x="80" y="94" width="40" height="8" rx="4" /><L d="M52 24v18M48 24h8M48 42h8M140 52v50M136 52h8M136 102h8" /></>,
  // screens linked together
  <>{phone(30)}{phone(112)}{B(39, 24, 40, 18, 'f', 3)}{B(39, 52, 40, 12, 'f-on', 3)}{B(39, 74, 28)}{B(121, 24, 40, 40, 'f', 3)}{B(121, 74, 40)}{B(121, 92, 40, 9, 'f-on', 4)}<L d="M79 58C98 58 92 34 110 34M104 29l6 5-6 5" /><path className="hand" d="M66 60l5 15 3-6 6-3z" /></>,
  // finished
  <>{phone(71)}{B(75, 14, 50, 28, 'on', 5)}{B(80, 21, 24, 4, 'ink')}{B(80, 29, 36, 6, 'ink', 3)}{[80, 95, 110].map((x) => <rect key={x} x={x} y="50" width="11" height="11" rx="3" className="f-on" />)}{B(80, 69, 41, 14, 'f', 3)}{B(80, 92, 41, 10, 'on', 5)}<circle cx="146" cy="24" r="11" className="on" /><path className="ink-line" d="M141 24.5l3.5 3.5 6.5-7" /><L d="M34 50l-12 12 12 12M50 50l12 12-12 12M141 66h22M141 76h14" /></>,
]

export default function Workflow() {
  const { t } = useSettings()
  const ref = useRef(null)
  const near = useInView(ref, { margin: '0px 0px -20% 0px' })
  const [plain] = useState(reduced)
  const [on, setOn] = useState(0)
  const [held, setHeld] = useState(false)
  // walks through the steps while on screen, waits while someone is looking at one
  useEffect(() => {
    if (plain || !near || held) return
    const id = setTimeout(() => setOn((v) => (v + 1) % workflow.length), on === workflow.length - 1 ? 3600 : 2400)
    return () => clearTimeout(id)
  }, [plain, near, held, on])
  const hold = (i) => (e) => { if (e.pointerType !== 'touch') { setHeld(true); setOn(i) } }
  return (
    <div className="card wf" ref={ref} data-plain={plain || undefined} onPointerLeave={() => setHeld(false)}>
      <header><h3>{t('Workflow Highlights')}</h3><p>{t('From a goal to a screen that is ready to build.')}</p></header>
      <ol>{workflow.map(([, title, text], i) => (
        <li key={title} className={plain ? 'past' : i === on ? 'now' : i < on ? 'past' : undefined} onPointerEnter={hold(i)} onClick={() => setOn(i)}>
          <svg className="rk-line" viewBox="0 0 200 120" aria-hidden="true">{art[i]}</svg>
          <span className="wf-dot num" aria-hidden="true">{i + 1}</span>
          <div><h4>{t(title)}</h4><p>{t(text)}</p></div>
        </li>
      ))}</ol>
    </div>
  )
}
