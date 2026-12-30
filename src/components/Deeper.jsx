import { useEffect, useId, useState } from 'react'
import { useSettings } from '../lib/settings'
import { Words } from '../motion/text'
import { resettle } from '../motion/scroll'

/* Short or full, with the time it takes to read what is on the page right now. */
export function Reading({ full, change, root }) {
  const { t, lang } = useSettings()
  const [time, setTime] = useState(0)
  useEffect(() => {
    const id = requestAnimationFrame(() => setTime(Math.max(1, Math.round(root.current.innerText.split(/\s+/).length / 220))))
    return () => cancelAnimationFrame(id)
  }, [full, lang, root])
  return (
    <div className="reading">
      <div className="switches" role="group" aria-label={t('Length')}>{[['Short', false], ['Full', true]].map(([name, v]) => <button key={name} type="button" aria-pressed={full === v} onClick={() => change(v)}>{t(name)}</button>)}</div>
      <p>{t('About')} {time} {t(time === 1 ? 'minute' : 'minutes')}. {t(full ? 'Every chapter is open.' : 'The details are under Go deeper.')}</p>
    </div>
  )
}

const Sign = () => <svg className="deep-sign" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>

function Fold({ title, text, children }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <li data-open={open || undefined}>
      <h3><button type="button" aria-expanded={open} aria-controls={id} onClick={() => { setOpen(!open); resettle() }}><span>{title}</span><small>{text}</small><Sign /></button></h3>
      <div id={id} className="deep-body" hidden={!open}>{open && children}</div>
    </li>
  )
}

/* Everything after the story. One line says what each part holds, so people open only what they need. */
export default function Deeper({ items, all }) {
  const { t } = useSettings()
  return (
    <section className="panel deep" id="deeper" data-part={t('Go deeper')}>
      <header><div><h2><Words>{t('Go deeper')}</Words></h2></div><p>{t('Open the part you want to know more about.')} <button type="button" className="deep-all" onClick={all}>{t('Open everything')}</button></p></header>
      <ul>{items.map((d) => <Fold key={d.title} title={d.title} text={d.text}>{d.body}</Fold>)}</ul>
    </section>
  )
}
