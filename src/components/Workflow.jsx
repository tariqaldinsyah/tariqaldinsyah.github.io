import { useRef } from 'react'
import { useInView } from 'motion/react'
import { workflow } from '../content/site'
import { useSettings } from '../lib/settings'
import { reduced } from '../motion/scroll'

/* Five steps up, each one higher and brighter than the last. All marks are 48 x 48. */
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
  const seen = useInView(ref, { once: true, margin: '0px 0px -20% 0px' })
  const near = useInView(ref)
  return (
    <div className="card wf" ref={ref} data-wait={seen || reduced() ? undefined : ''} data-idle={near ? undefined : ''}>
      <h3>{t('Workflow Highlights')}</h3>
      <ol>
        {workflow.map(([, title], i) => <li key={title} style={{ '--i': i }}><svg viewBox="0 0 48 48" aria-hidden="true">{marks[i]}</svg><span>{t(title)}</span></li>)}
        <span className="wf-ball" aria-hidden="true" />
      </ol>
    </div>
  )
}
