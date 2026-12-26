import { Fragment } from 'react'
import { Count } from '../motion/text'
import { useSettings } from '../lib/settings'
import { scrollToTarget } from '../motion/scroll'

const Down = () => <svg className="bf-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>

/* The whole project on one screen: problem, answer, my part, the three choices and the result. */
export default function Brief({ p, b }) {
  const { t, lang } = useSettings()
  const picks = b.pick ? b.pick.map((d) => d.title) : b.short
  const texts = [['The Challenge', t(p.challenge)], ['The Solution', t(p.solution)], ['My part', b.role[lang]]]
  const jump = (e) => { e.preventDefault(); scrollToTarget(document.getElementById('decisions')) }
  const Cell = b.pick ? 'a' : 'div', to = b.pick ? { href: '#decisions', onClick: jump } : {}
  const nums = <dl className="bf-nums" data-count={p.metrics.length}>{p.metrics.map(([n, x]) => <div key={x}><dt><Count>{t(n)}</Count></dt><dd>{t(x)}</dd></div>)}</dl>
  return <div className="bf bf-b">
    <div className="bf-box bf-story">{texts.map(([h, x], i) => <Fragment key={h}>{i > 0 && <hr />}<article><h3>{t(h)}</h3><p>{x}</p></article></Fragment>)}</div>
    <div className="bf-side">
      <div className="bf-box">{nums}</div>
      <div className="bf-box bf-list"><h3>{t('3 main decisions')}</h3><ol>{picks.map((s, i) => <li key={i}><Cell {...to}><span className="num">{i + 1}</span><b>{s[lang]}</b>{b.pick && <Down />}</Cell></li>)}</ol></div>
    </div>
  </div>
}
