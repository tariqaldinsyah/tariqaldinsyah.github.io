import { Link } from 'react-router-dom'
import Sheet from '../components/Sheet'
import { catalog } from '../content/catalog'
import { useSettings } from '../lib/settings'
import { useMeta } from '../lib/useMeta'
import { Words } from '../motion/text'

export default function AllProjects() {
  const { t } = useSettings()
  useMeta('All Projects')
  return (
    <div className="case"><div className="wrap">
      <Sheet title={t('62 product designs in 28 months')} lead="Designed 37 websites, 24 mobile apps and 1 modular system between 14 August 2024 and 22 December 2026. Three of them have a full case study: CoopIn, BayarAja and MyKisel. At the end are 3 industrial design projects from campus." facts={[['Websites', '37'], ['Mobile apps', '24'], ['From', 'August 2024'], ['To', 'December 2026']]} last={['Sheet', 'Index', true]} />
      {catalog.map((s) => (
        <section className="panel" key={s.title}>
          <header><h2><Words>{t(s.title)}</Words></h2></header>
          <div className="lists">{s.columns.map((col, i) => (
            <ol key={i} start={i * s.columns[0].length + 1}>{col.map(([name, text, id], j) => (
              <li key={name}><span>{i * s.columns[0].length + j + 1}</span>{id ? <Link to={`/projects/${id}`}>{name}</Link> : <b>{name}</b>}<p>{t(text)}</p></li>
            ))}</ol>
          ))}</div>
        </section>
      ))}
    </div></div>
  )
}
