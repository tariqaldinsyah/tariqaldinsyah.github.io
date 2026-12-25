import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { workflow } from '../content/site'
import { useSettings } from '../lib/settings'
import { reduced } from '../motion/scroll'

/* Five steps on one line. The line fills up to the current step and its mark is drawn again. All marks are 48 x 48. */
const marks = [
  <><circle cx="24" cy="24" r="17" /><circle cx="24" cy="24" r="9" /><circle className="dot" cx="24" cy="24" r="2.5" /></>,
  <path d="M10 10h28a3 3 0 013 3v17a3 3 0 01-3 3H24l-8 7v-7h-6a3 3 0 01-3-3V13a3 3 0 013-3zM15 18h18M15 25h11" />,
  <path d="M9 9h30v30H9zM9 18h30M20 18v21" />,
  <path d="M8 10h14v18H8zM28 20h12v18H28zM22 19h5a5 5 0 015 5" />,
  <path d="M41 24a17 17 0 11-9-15M16 23l7 7 17-18" />,
]

export default function Workflow() {
  const { t } = useSettings()
  const ref = useRef(null)
  const near = useInView(ref, { margin: '0px 0px -15% 0px' })
  const [plain] = useState(reduced)
  const [on, setOn] = useState(0)
  const [held, setHeld] = useState(false)
  const last = workflow.length - 1
  // walks along while on screen, waits while someone points at a step
  useEffect(() => {
    if (plain || !near || held) return
    const id = setTimeout(() => setOn((v) => (v === last ? 0 : v + 1)), on === last ? 2800 : 1500)
    return () => clearTimeout(id)
  }, [plain, near, held, on, last])
  return (
    <div className="card wf" ref={ref} onPointerLeave={() => setHeld(false)} style={{ '--at': plain ? 1 : on / last }}>
      <h3>{t('Workflow Highlights')}</h3>
      <ol>{workflow.map(([, title], i) => (
        <li key={title} className={plain || i < on ? 'past' : i === on ? 'now' : undefined} onPointerEnter={(e) => { if (e.pointerType === 'mouse') { setHeld(true); setOn(i) } }} onClick={() => setOn(i)}>
          <svg viewBox="0 0 48 48" aria-hidden="true">{marks[i]}</svg><span>{t(title)}</span>
        </li>
      ))}</ol>
    </div>
  )
}
