import { Fragment } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BarLink, Icon, ImageRow, Img, Metrics, Tags } from '../components/ui'
import Radar from '../components/Radar'
import SketchToUI from '../components/SketchToUI'
import Pill from '../motion/Pill'
import { Count, Words } from '../motion/text'
import { useSettings } from '../lib/settings'
import { cases } from '../content/cases'
import { openCard, preload } from '../motion/trip'
import { useMeta } from '../lib/useMeta'
import * as c from '../content/site'

const cover = (id) => `/assets/${cases[id].hero[0]}.webp`

export default function Home() {
  const { t } = useSettings()
  const navigate = useNavigate()
  useMeta()
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <h1><Words>{t('Building Scalable')}</Words> <em>{t('digital ecosystem').replace(' ', '\u00a0 ')}</em> <br /><Words>{t('and User Centered Products')}</Words></h1>
            <p>{t('Product Designer at PT Kinarya Utama Teknik, Kisel Group, since August 2024. South Jakarta, Indonesia.')}</p>
            <div className="hero-actions">
              <Pill solid href={c.CV} target="_blank" rel="noopener">{t('Download CV')}</Pill>
              <Pill to="/projects">{t('My Work')}</Pill>
            </div>
          </div>
          <Metrics items={c.heroMetrics} className="metrics-hero" />
        </div>
      </section>

      <section id="about" className="band"><div className="wrap about">
        <div className="portrait"><Img name="portrait" alt="Tariq Aldinsyah" /></div>
        <div><h2><Words>{t('About Me')}</Words></h2>{c.about.map((p) => <p key={p}>{t(p)}</p>)}</div>
      </div></section>

      <section id="education" className="band"><div className="wrap">
        <h2><Words>{t('Education Journey')}</Words></h2>
        <ol className="card timeline">
          {c.education.map(([y, a, b]) => (
            <li key={y}><span className="year">{y}</span><div><h3>{t(a)}</h3><p>{b}</p></div></li>
          ))}
        </ol>
      </div></section>

      <section id="achievement" className="band"><div className="wrap">
        <h2><Words>{t('Achievement & Certificate')}</Words></h2>
        <ul className="awards">
          {c.achievements.map(([org, y, a, b, d]) => (
            <li className="card" key={d}><p className="award-top"><span>{org}</span><span className="year">{y}</span></p><h3>{t(a)}</h3><p className="award-name"><b>{t(b)}</b>{d}</p></li>
          ))}
        </ul>
      </div></section>

      <section id="built" className="band"><div className="wrap">
        <header className="intro"><h2><Words>{t('What I have built at Kisel Group')}</Words></h2><p>{t('I joined in August 2024. Since then I have designed products for savings, payments, HR, IT support and retail. Some run inside Kisel, others are used by outside cooperatives and outlets.')}</p></header>
        <ul className="card built">
          {c.built.map(([n, a, b, name, id]) => (
            <li key={name}><span className="num"><Count>{t(n)}</Count></span><div><h3>{t(a)}</h3><p>{t(b)}</p></div><Link to={`/projects/${id}`}>{name}</Link></li>
          ))}
        </ul>
      </div></section>

      <section id="approach" className="band"><div className="wrap">
        <header className="approach-head">
          <div><h2><Words>{t('Design Approach')}</Words></h2><p>{t('Five steps I follow on every product, each with an example from a product I worked on.')}</p></div>
          <span className="art art-marks" aria-hidden="true" />
        </header>
        <div className="card workflow">
          <h3>{t('Workflow Highlights')}</h3>
          <ol>{c.workflow.map(([icon, s], i) => (
            <Fragment key={s}>{i > 0 && <li className="workflow-caret" aria-hidden="true"><Icon name="chev16" size={16} /></li>}<li className="workflow-step"><span className="icon-box"><Icon name={icon} size={40} /></span>{t(s)}</li></Fragment>
          ))}</ol>
        </div>
        <SketchToUI />
        <div className="approach">
          {c.approach.map((a) => (
            <article className="card" key={a.title}>
              <span className="art" aria-hidden="true" style={{ width: a.art[1], '--art': `url(/assets/art-${a.art[0]}.webp)` }} />
              <h3>{t(a.title)}</h3><p>{t(a.text)}</p><Tags list={a.tags} />
            </article>
          ))}
        </div>
      </div></section>

      <section className="band"><div className="wrap">
        <h2><Words>{t('Projects Highlight')}</Words></h2>
        <ul className="highlights">
          {c.highlights.map(([n, icon, s]) => <li className="card" key={s}><strong><Count>{n}</Count></strong><span><Icon name={icon} />{t(s)}</span></li>)}
        </ul>
        <BarLink to="/projects" title={t('See all 62 product designs')} note={t('38 websites, 24 mobile apps')} />
      </div></section>

      <section id="work" className="band"><div className="wrap work">
        <h2><Words>{t('Selected Work')}</Words></h2>
        {c.selected.map((p) => (
          <Link className="work-card" to={`/projects/${p.id}`} key={p.id} data-card={p.id} onPointerEnter={() => preload(cover(p.id))} onClick={(e) => openCard(e, { id: p.id, src: cover(p.id), go: () => navigate(`/projects/${p.id}`, { state: { card: true } }) })}>
            <span className="work-head"><span><strong>{p.name}</strong><span>{t(p.text)}</span></span><Icon name="chev24" /></span>
            <ImageRow images={p.images} />
          </Link>
        ))}
      </div></section>

      <section className="band"><div className="wrap">
        <header className="charts-head">
          <h2><Words>{t('Skills used in each project')}</Words></h2>
          <p><span><svg width="20" height="14" aria-hidden="true"><rect x="1" y="1" width="18" height="12" rx="2" className="radar-area" /></svg>{t('This project')}</span>
            <span><svg width="24" height="14" aria-hidden="true"><path d="M0 7h2.3M5.7 7h4.6M13.7 7h4.6M21.7 7H24" className="radar-average" /></svg>{t('Average of the 3 projects')}</span></p>
        </header>
        <div className="charts">{c.radar.map((r) => <Radar key={r.name} {...r} />)}</div>
      </div></section>

      <section id="skills" className="band"><div className="wrap">
        <h2><Words>{t('Skills')}</Words></h2>
        <div className="skills">{c.skills.map(([s, list]) => <article className="card" key={s}><h3>{t(s)}</h3><Tags big list={list} /></article>)}</div>
      </div></section>

      <section id="contact" className="band"><div className="wrap">
        <h2><Words>{t('Online Presence')}</Words></h2>
        <ul className="card presence">
          {c.presence.map(([icon, net, s, href]) => (
            <li key={net}><a href={href} aria-label={`${net}: ${s}`} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>
              <span className="icon-box"><Icon name={icon} size={/^(ig|in|dribbble|behance)$/.test(icon) ? 20 : 40} /></span>{s}<Icon name="chev16" size={16} />
            </a></li>
          ))}
        </ul>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="card cta">
          <ul><li><a href="https://www.linkedin.com/in/tariqaldinsyah" target="_blank" rel="noopener">linkedin.com/in/tariqaldinsyah</a></li><li><a href="https://www.behance.net/tariqaldinsyah" target="_blank" rel="noopener">behance.net/tariqaldinsyah</a></li><li><a href="tel:+62811922857">+62 811 922 857</a></li></ul>
          <h2><a href={`mailto:${c.EMAIL}`}><Words>{t('Interested in working together?')}</Words></a></h2>
          <p><span>©2026 Tariq Aldinsyah Portfolio</span><span>{t('Available for work')}</span></p>
        </div>
      </div></section>
    </>
  )
}
