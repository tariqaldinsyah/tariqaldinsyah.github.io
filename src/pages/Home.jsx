import { Link } from 'react-router-dom'
import { BarLink, Icon, Img, Metrics, Tags } from '../components/ui'
import SkillBoard from '../components/Radar'
import SelectedWork from '../components/SelectedWork'
import SketchToUI from '../components/SketchToUI'
import Workflow from '../components/Workflow'
import Quotes from '../components/Quotes'
import Paper from '../components/Paper'
import { TitleBlock } from '../components/Sheet'
import Pill from '../motion/Pill'
import { Count, Words } from '../motion/text'
import { useSettings } from '../lib/settings'
import { countEvent } from '../lib/stats'
import { useMeta } from '../lib/useMeta'
import * as c from '../content/site'

export default function Home() {
  const { t } = useSettings()
  useMeta()
  return (
    <>
      <section className="hero">
        <Paper />
        <div className="wrap">
          <div className="hero-copy">
            <h1><Words>{t('Building Scalable')}</Words> <em>{t('digital ecosystem').replace(' ', '\u00a0 ')}</em> <br /><Words>{t('and User Centered Products')}</Words></h1>
            <p>{t('Product Designer at PT Kinarya Utama Teknik, Kisel Group, since August 2024. South Jakarta, Indonesia.')}</p>
            <div className="hero-actions">
              <Pill solid href={c.CV} target="_blank" rel="noopener" onClick={() => countEvent('cv')}>{t('Download CV')}</Pill>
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

      <section id="impact" className="band"><div className="wrap">
        <header className="intro"><h2><Words>{t('The impact of my work')}</Words></h2><p>{t('7 results I can put a number on, from savings and HR to electric vehicles.')}</p></header>
        <ul className="impact">
          {c.impact.map(([n, a, b, name, id]) => (
            <li className="card" key={id}><Link to={`/projects/${id}`}>
              <span className="num"><Count>{t(n)}</Count></span>
              <span className="impact-text"><strong>{t(a)}</strong><span>{t(b)}</span></span>
              <span className="impact-name">{name}<Icon name="chev16" size={16} /></span>
            </Link></li>
          ))}
        </ul>
      </div></section>

      <section id="approach" className="band"><div className="wrap">
        <header className="approach-head">
          <div><h2><Words>{t('Design Approach')}</Words></h2><p>{t('Five steps I follow on every product, each with an example from a product I worked on.')}</p></div>
          <span className="art art-marks" aria-hidden="true" />
        </header>
        <Workflow />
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
        <BarLink to="/projects" title={t('See all 65 product designs')} note={t('37 websites, 24 mobile apps, 4 other projects')} />
      </div></section>

      <section id="work" className="band"><div className="wrap work">
        <h2><Words>{t('Selected Work')}</Words></h2>
        <SelectedWork />
      </div></section>

      <section id="skills" className="band"><div className="wrap">
        <header className="intro"><h2><Words>{t('Skills')}</Words></h2><p>{t('Pick a project to see how much of each skill it used.')}</p></header>
        <SkillBoard />
      </div></section>

      <Quotes />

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
          <h2><a href={`mailto:${c.EMAIL}`}><Words>{t('Interested in working together?')}</Words></a></h2>
          <TitleBlock rows={[['Drawn by', 'Tariq Aldinsyah'], ['Year', '2026'], ['Scale', ''], ['Status', 'Available for work']]} />
        </div>
      </div></section>
    </>
  )
}
