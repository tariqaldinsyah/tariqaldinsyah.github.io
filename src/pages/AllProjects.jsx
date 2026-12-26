import { Link } from 'react-router-dom'
import Sheet from '../components/Sheet'
import { catalog } from '../content/catalog'
import { useSettings } from '../lib/settings'
import { useMeta } from '../lib/useMeta'
import { list } from '../motion/trip'
import { Words } from '../motion/text'

const halves = (l) => [l.slice(0, Math.ceil(l.length / 2)), l.slice(Math.ceil(l.length / 2))]

export default function AllProjects() {
  const { t } = useSettings()
  useMeta('All Projects')
  return (
    <div className="case"><div className="wrap">
      <Sheet title={t('66 product designs')} lead="38 websites, 24 mobile apps and 4 other projects. 63 were made at Kisel Group between 14 August 2024 and 25 December 2026, and 3 are industrial design projects from campus. Five of them have a full case study: CoopIn, BayarAja, MyKisel, Rakit and APIHUB." facts={[['Websites', '38'], ['Mobile apps', '24'], ['Other projects', '4'], ['Period', '2023 to 2026']]} last={['Sheet', 'Index']} />
      {catalog.map((s, k) => (
        <section className="panel" id={['websites', 'mobile', 'other'][k]} key={s.title}>
          <header><h2><Words>{t(s.title)}</Words></h2></header>
          <div className="lists">{halves(s.columns.flat()).map((col, i, all) => (
            <ol key={i} start={i * all[0].length + 1}>{col.map(([name, text, id], j) => (
              <li key={name}><span>{i * all[0].length + j + 1}</span>{id ? <Link to={`/projects/${id}`} onClick={() => { list.y = scrollY }}>{name}</Link> : <b>{name}</b>}<p>{t(text)}</p></li>
            ))}</ol>
          ))}</div>
        </section>
      ))}
    </div></div>
  )
}
