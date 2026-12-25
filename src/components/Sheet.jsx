import { useSyncExternalStore } from 'react'
import { Img, Tags } from './ui'
import { catalog } from '../content/catalog'
import { useSettings } from '../lib/settings'
import { Words } from '../motion/text'

const sheets = catalog.flatMap((s) => s.columns.flat().slice(0, s.campus ? -s.campus : undefined)) // the 62 designs at Kisel
const subscribe = (f) => { addEventListener('resize', f); return () => removeEventListener('resize', f) }

/* Title block, as on a technical drawing. */
export function TitleBlock({ rows, className = '' }) {
  const { t } = useSettings()
  const width = useSyncExternalStore(subscribe, () => innerWidth)
  return (
    <dl className={`kop ${className}`}>
      {rows.map(([k, v, wide]) => <div key={k} className={wide ? 'kop-wide' : undefined}><dt>{t(k)}</dt><dd>{k === 'Scale' ? `1:1, ${width} px` : typeof v === 'function' ? v(t) : t(v)}</dd></div>)}
    </dl>
  )
}

/* The top of a project page: a framed sheet with zones, the project, and its title block. */
export default function Sheet({ id, title, lead, tags, facts = [], hero, last }) {
  const { t } = useSettings()
  const n = sheets.findIndex((s) => s[2] === id) + 1
  const rows = [['Project', title, true], ['Drawn by', 'Tariq Aldinsyah', true], ...facts, ['Scale', '', true], last ?? ['Sheet', n ? (tr) => `${n} ${tr('of')} ${sheets.length}` : 'Case study', true]]
  return (
    <header className="case-head sheet">
      <div className="sheet-top" aria-hidden="true">{[1, 2, 3, 4, 5, 6].map((k) => <span key={k}>{k}</span>)}</div>
      <div className="sheet-left" aria-hidden="true">{['A', 'B', 'C', 'D'].map((k) => <span key={k}>{k}</span>)}</div>
      <div className="sheet-in">
        <div className="sheet-lead">
          <div><h1><Words>{title}</Words></h1><p>{t(lead)}</p></div>
          {hero && <div className="case-cover" style={{ width: hero[2] }}><Img name={hero[0]} alt={t(hero[1])} loading="eager" style={{ aspectRatio: `${hero[2] - 26} / ${hero[3] - 26}` }} /></div>}
        </div>
        <div className="sheet-foot">{tags ? <Tags big list={tags} /> : <span />}<TitleBlock rows={rows} /></div>
      </div>
    </header>
  )
}
