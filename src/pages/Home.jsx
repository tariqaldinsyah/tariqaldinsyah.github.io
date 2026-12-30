import PixelPortrait from '../components/PixelPortrait'
import PixelWord from '../components/PixelWord'
import { Icon, Metrics, Tags } from '../components/ui'
import SkillBoard from '../components/Radar'
import SelectedWork from '../components/SelectedWork'
import Handover from '../components/Handover'
import SketchToUI from '../components/SketchToUI'
import Workflow from '../components/Workflow'
import ProjectWall from '../components/ProjectWall'
import OffScreen from '../components/OffScreen'
import Quotes from '../components/Quotes'
import Paper from '../components/Paper'
import Pill from '../motion/Pill'
import { Words } from '../motion/text'
import { useSettings } from '../lib/settings'
import { countEvent } from '../lib/stats'
import { useMeta } from '../lib/useMeta'
import * as c from '../content/site'

export default function Home() {
  const { t, lang } = useSettings()
  useMeta()
  return (
    <>
      <Handover>
      <section className="hero">
        <Paper />
        <div className="wrap">
          <div className="hero-copy">
            <h1><Words>{t('Building Scalable')}</Words> <em>{t('digital ecosystem')}</em> <br /><Words>{t('and User Centered Products')}</Words></h1>
            <p>{t('Product Designer in South Jakarta, Indonesia. I design web and mobile products from research to handoff.')}</p>
            <div className="hero-actions">
              <Pill solid href={c.CV} target="_blank" rel="noopener" onClick={() => countEvent('cv')}>{t('Download CV')}</Pill>
              <Pill to="/projects">{t('My Work')}</Pill>
            </div>
          </div>
          {/* one real screen in three stages: drawing, wireframe, product. Scrolling away folds them into the finished phone */}
          <div className="hero-stack" aria-hidden="true"><div>
            {[1, 2, 3].map((n) => <img key={n} src={`/assets/hero-${n}.webp`} alt="" width="1300" height="900" fetchPriority="high" />)}
          </div></div>
          <Metrics items={c.heroMetrics} className="metrics-hero strip" />
        </div>
      </section>
      <section id="work" className="band" data-tone="dark" data-end=""><div className="wrap work">
        <h2><Words>{t('Selected Work')}</Words></h2>
        <SelectedWork />
      </div></section>
      </Handover>

      <section id="highlight" className="band" data-end=""><div className="wrap">
        <h2><Words>{t('Projects Highlight')}</Words></h2>
        <ProjectWall />
      </div></section>

      <section id="about" className="band" data-tone="white"><div className="wrap about">
        <PixelPortrait alt="Tariq Aldinsyah" />
        <div>
          <h2><Words>{t('About Me')}</Words></h2>
          {c.about.map((p) => <p key={p.en}>{p[lang]}</p>)}
        </div>
      </div></section>

      <section id="education" className="band" data-tone="white"><div className="wrap">
        <h2><Words>{t('Education Journey')}</Words></h2>
        <ol className="card timeline">
          {c.education.map(([y, a, b]) => (
            <li key={y}><span className="year">{y}</span><div><h3>{t(a)}</h3><p>{b}</p></div></li>
          ))}
        </ol>
      </div></section>

      <section id="achievement" className="band" data-tone="white" data-end=""><div className="wrap">
        <h2><Words>{t('Achievement & Certificate')}</Words></h2>
        <ul className="awards strip">
          {c.achievements.map(([org, y, a, b, d]) => (
            <li className="card" key={d}><p className="award-top"><span>{org}</span><span className="year">{y}</span></p><h3>{t(a)}</h3><p className="award-name"><b>{t(b)}</b>{d}</p></li>
          ))}
        </ul>
      </div></section>

      <section id="approach" className="band" data-tone="dark" data-end=""><div className="wrap">
        <SketchToUI>
        <header className="approach-head">
          <div><h2><Words>{t('Design Approach')}</Words></h2><p>{t('Five steps I follow on every product, each with an example from a product I worked on.')}</p></div>
          <span className="art art-marks" aria-hidden="true" />
        </header>
        <Workflow />
        </SketchToUI>
        <div className="approach">
          {c.approach.map((a) => (
            <article className="card" key={a.title}>
              <span className="art" aria-hidden="true" style={{ width: a.art[1], '--art': `url(/assets/art-${a.art[0]}.webp)` }} />
              <h3>{t(a.title)}</h3><p>{t(a.text)}</p><Tags list={a.tags} />
            </article>
          ))}
        </div>
      </div></section>

      <section id="skills" className="band" data-tone="white"><div className="wrap">
        <header className="intro"><h2><Words>{t('Skills')}</Words></h2><p>{t('Pick a project to see how much of each skill it used.')}</p></header>
        <SkillBoard />
      </div></section>

      <Quotes />

      <section id="off" className="band" data-tone="dark" data-end=""><div className="wrap">
        <h2><Words>{t('Off Screen')}</Words></h2>
        <OffScreen />
      </div></section>

      <section id="contact" className="band" data-end=""><div className="wrap end">
        <div className="card end-main">
          <PixelWord word={lang === 'id' ? 'HALO' : 'HELLO'} />
          <div className="end-say">
            <div><h2><Words>{t('Want to talk about a product or a project?')}</Words></h2></div>
            <Pill solid href={`mailto:${c.EMAIL}`}>{t('Email me today')}</Pill>
          </div>
        </div>
        <ul className="end-list" aria-label={t('Online Presence')}>
          {c.presence.map(([icon, net, s, href]) => (
            <li key={net}><a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>
              <Icon name={icon} /><span><small>{net}</small><b>{s}</b></span><svg className="end-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8.500 7H17v8.500" /></svg>
            </a></li>
          ))}
        </ul>
      </div></section>
    </>
  )
}
