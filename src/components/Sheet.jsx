import { Img } from './ui'
import { useSettings } from '../lib/settings'
import { Words } from '../motion/text'

const PHOTO = /^(mlbp|trike|ring)-hero$/ // products on a plain light background

/* The top of a project page: a title, one line and the cover. The facts only come with the full version. */
export default function Sheet({ title, text, role, tags, facts, hero, stores }) {
  const { t } = useSettings()
  const rows = facts && [...facts.map(([k, v]) => [t(k), t(v)]), ...(tags ? [[t('Scope'), tags.map((x) => t(x)).join(', ')]] : [])]
  return (
    <header className={`case-head ph${hero ? '' : ' ph-plain'}`}>
      <div className="ph-text">
        <h1><Words>{title}</Words></h1>
        <p>{text}</p>
        {role && <ul className="ph-meta">
          <li>{t(role)}</li>
          {stores?.map(([shop, href]) => <li key={shop}><a href={href} target="_blank" rel="noopener">{shop}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8.500 7H17v8.500" /></svg></a></li>)}
        </ul>}
      </div>
      {hero && <div className={`case-cover${PHOTO.test(hero[0]) ? ' fit' : ''}`}><Img name={hero[0]} alt={t(hero[1])} loading="eager" /></div>}
      {rows && <dl className="ph-facts">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
    </header>
  )
}
