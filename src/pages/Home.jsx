import PixelWord from '../components/PixelWord'
import { Icon, Metrics } from '../components/ui'
import SkillBoard from '../components/Radar'
import SelectedWork from '../components/SelectedWork'
import Handover from '../components/Handover'
import Approach from '../components/Approach'
import ProjectWall from '../components/ProjectWall'
import About from '../components/About'
import OffScreen from '../components/OffScreen'
import Quotes from '../components/Quotes'
import Pill from '../motion/Pill'
import { Words } from '../motion/text'
import { useSettings } from '../lib/settings'
import { countEvent } from '../lib/stats'
import { useSmall } from '../lib/useSmall'
import { useMeta } from '../lib/useMeta'
import * as c from '../content/site'

export default function Home() {
  const { t, lang } = useSettings(), small = useSmall()
  useMeta()
  return (
    <>
      <Handover>
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <h1><Words>{t('Building Scalable')}</Words> <em>{t('digital ecosystem')}</em> <br /><Words>{t('and User Centered Products')}</Words></h1>
            <p>{t('Product Designer in South Jakarta. I do the research, write the requirements, design the screens, and work with developers until handoff.')}</p>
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

      <section id="about" className="band" data-tone="white" data-end=""><About /></section>

      <section id="approach" className="band" data-tone="dark" data-end=""><div className="wrap">
        <Approach />
      </div></section>

      <section id="skills" className="band" data-tone="white"><div className="wrap">
        <header className="intro"><h2><Words>{t('Skills')}</Words></h2><p>{t(small ? 'Tap a group to see what is in it.' : 'Pick a project to see how much of each skill it used.')}</p></header>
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
