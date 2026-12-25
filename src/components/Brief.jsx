import { Metrics } from './ui'
import { useSettings } from '../lib/settings'
import { scrollToTarget } from '../motion/scroll'

/* The whole project on one screen: problem, answer, my part, the three choices and the result. */
export default function Brief({ p, b }) {
  const { t, lang } = useSettings()
  const picks = b.pick ? b.pick.map((d) => d.title) : b.short
  return <>
    <div className="pair brief-top">
      <article><h3>{t('The Challenge')}</h3><p>{t(p.challenge)}</p></article>
      <article><h3>{t('The Solution')}</h3><p>{t(p.solution)}</p></article>
      <article><h3>{t('My part')}</h3><p>{b.role[lang]}</p></article>
    </div>
    <div className="brief-picks card">
      <h3>{t('3 main decisions')}</h3>
      <ol>{picks.map((s, i) => <li key={i}><span className="num">{i + 1}</span><b>{s[lang]}</b></li>)}</ol>
      {b.pick && <a href="#decisions" onClick={(e) => { e.preventDefault(); scrollToTarget(document.getElementById('decisions')) }}>{t('See the reasons')}</a>}
    </div>
    <Metrics items={p.metrics} />
  </>
}
