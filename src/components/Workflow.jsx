import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { workflow } from '../content/site'
import { useSettings } from '../lib/settings'
import { reduced } from '../motion/scroll'
import { Icon } from './ui'

const last = workflow.length - 1

/* The design process as one strip. The step that is on moves along, and after the last one it starts again. */
export default function Workflow() {
  const { t, still } = useSettings()
  const box = useRef(null)
  const near = useInView(box, { amount: .5 })
  const [on, setOn] = useState(0)
  const run = near && !still && !reduced()
  useEffect(() => {
    if (!run) return
    const id = setInterval(() => setOn((k) => (k === last ? 0 : k + 1)), 2200)
    return () => clearInterval(id)
  }, [run])
  return (
    <ol className="card strip flow-strip" ref={box} aria-label={t('Workflow Highlights')}>
      {workflow.map(([icon, name], k) => (
        <li key={name} className={k === on ? 'on' : undefined}>
          <Icon name={icon} size={40} /><span>{t(name)}</span>
          {k < last ? <Icon name="chev16" size={16} className="flow-to" />
            : <svg className="flow-again" viewBox="0 0 24 24" role="img" aria-label={t('Then back to the first step')}><path d="M4 12a8 8 0 1 1 2.3 5.7M4 20v-4.500h4.500" /></svg>}
        </li>
      ))}
    </ol>
  )
}
