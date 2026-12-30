import { Img, Tags } from './ui'
import { useSettings } from '../lib/settings'
import { Words } from '../motion/text'

/* Title block, as on a technical drawing. */
export function TitleBlock({ rows, className = '' }) {
  const { t } = useSettings()
  return (
    <dl className={`kop ${className}`}>
      {rows.map(([k, v, wide]) => <div key={k} className={wide ? 'kop-wide' : undefined}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}
    </dl>
  )
}

/* The top of a project page: a framed sheet with zones, the project, and its title block. */
export default function Sheet({ name, title, lead, tags, facts = [], hero }) {
  const { t } = useSettings()
  return (
    <header className="case-head sheet">
      <div className="sheet-top" aria-hidden="true">{[1, 2, 3, 4, 5, 6].map((k) => <span key={k}>{k}</span>)}</div>
      <div className="sheet-left" aria-hidden="true">{['A', 'B', 'C'].map((k) => <span key={k}>{k}</span>)}</div>
      <div className="sheet-in">
        <div className={`sheet-lead${hero ? '' : ' sheet-plain'}`}>
          <div>{name && <span className="part">{name}</span>}<h1><Words>{title}</Words></h1></div>
          <p>{t(lead)}</p>
          {tags && <Tags big list={tags} />}
          {hero && <div className="case-cover"><Img name={hero[0]} alt={t(hero[1])} loading="eager" /></div>}
        </div>
        <TitleBlock rows={facts} />
      </div>
    </header>
  )
}
