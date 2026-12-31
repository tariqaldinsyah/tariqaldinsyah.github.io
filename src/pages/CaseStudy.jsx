import SwipeBar from '../components/SwipeBar'
import Focus from '../components/Focus'
import { focus, signs } from '../content/focus'
import { useSmall } from '../lib/useSmall'
import { Story } from '../components/Visuals'
import { useLayoutEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { BarLink, Gallery, Icon, ImageRow, Metrics } from '../components/ui'
import { EcosystemExplorer, ValueFlow } from '../components/Ecosystem'
import Explode from '../components/Explode'
import Lens from '../components/Lens'
import Sheet from '../components/Sheet'
import Compare from '../components/Compare'
import Chapters, { ChapterBody } from '../components/Chapters'
import Deeper, { Reading } from '../components/Deeper'
import { useReading } from '../lib/reading'
import Decisions from '../components/Decisions'
import { DesignKit, PageCompare, ServiceFinder, States } from '../components/Apihub'
import Jump from '../components/Jump'
import TryBayarAja from '../components/TryBayarAja'
import { cases, moreIds } from '../content/cases'
import { brief } from '../content/brief'
import { intro } from '../content/intro'
import { story } from '../content/story'
import { campus } from '../content/campus'
import { coopin } from '../content/coopin'
import { rakit } from '../content/rakit'
import { household } from '../content/household'
import { useSettings } from '../lib/settings'
import { useMeta } from '../lib/useMeta'
import { Words } from '../motion/text'
import { CollectionRound, LampBuild, PedatiParts } from '../components/Signature'
import RoleMap from '../components/RoleMap'
import RakitModule from '../components/RakitModule'
import { closing } from '../motion/trip'
import NotFound from './NotFound'

const chapters = { ...campus, 'rakit-ecosystem': rakit, 'coopin-ecosystem': coopin, 'bayaraja-household': household }

const Label = ({ children }) => <span className="part">{children}</span>

/* A section says what it is in a small label, and what it has to tell in the heading. */
function Panel({ part, title, text, children, ...rest }) {
  return <section className="panel" data-part={part} {...rest}><header><div>{part && <Label>{part}</Label>}<h2><Words>{title}</Words></h2></div>{text && <p>{text}</p>}</header>{children}</section>
}

// parts that open while you scroll
const tracks = {
  bayaraja: ['The new home, taken apart', 'Scroll to lift each part off the screen.', <Explode key="e" />],
  'mobile-lithium-backup-power': ['PEDATI, taken apart', 'Scroll to open the vehicle part by part.', <PedatiParts key="p" />],
  'e-tricycle': ['One collection round', 'Scroll to ride the route. The map is schematic.', <CollectionRound key="c" />],
  'ring-light': ['From parts to light', 'Scroll to put the 6 parts together.', <LampBuild key="l" />],
}

// the real screen shown beside the main features
const screens = { 'rakit-ecosystem': 'map', 'marissa-hris': 'marissa', ifmc: 'ifmc', 'dira-helpdesk': 'dira', 'bayaraja-pos': 'pos', 'bayaraja-canvasser': 'canvasser', 'nexus-care': 'nexus', 'selynar-oms': 'selynar' }

function Features({ id, items }) {
  const { t } = useSettings()
  return <div className="features"><Story photo={[`f-${screens[id]}`, t('Close view of the product'), id === 'rakit-ecosystem' ? 'whole' : '0 0']} rows={items.map(([a, c]) => [t(a), t(c)])} /></div>
}

export default function CaseStudy() {
  const small = useSmall()
  const { id } = useParams()
  const p = Object.hasOwn(cases, id) ? cases[id] : null
  const { t, lang } = useSettings()
  const root = useRef(null)
  const [full, change] = useReading()
  useMeta(p?.title)
  // the way out starts from what is on screen at that moment
  useLayoutEffect(() => { const node = root.current; return () => { if (node) closing(id, node) } }, [id])
  if (!p) return <NotFound />
  const nextId = moreIds[(moreIds.indexOf(id) + 1) % moreIds.length]
  const b = brief[id]
  const next = p.next ?? [nextId, cases[nextId].crumb, t(cases[nextId].facts[2][1])]
  const s = story[id], say = (v) => (typeof v === 'string' ? v : v[lang]), track = tracks[id], list = chapters[id]
  // everything after the story: a page of its own in the full version, a line that opens in the short one
  const more = [
    p.ecosystem && [t('How value moves'), t('Producers used to depend on middlemen who set the price. I put the cooperative in that position, so the margin goes back to its members.'), <ValueFlow key="v" />],
    id === 'bayaraja' && [t('User management'), t('One app, 6 roles. Each role only sees the menus it needs.'), <RoleMap key="r" />],
    p.flow && [t(p.flow.title), t(p.flow.text), <TryBayarAja key="t" steps={p.flow.steps} />],
    ...(id === 'apihub' ? [
      [t('Find a service'), t('Type a name, or pick one below the search field.'), <ServiceFinder key="f" />],
      [t('Design system'), t('One sheet the developers can build from.'), <DesignKit key="k" />],
      [t('Every state is drawn'), t('Not only the normal screen, also what people see when something goes wrong.'), <States key="s" items={p.states} />],
    ] : []),
    list && p.features && [t('Main features'), t('What the modules have in common.'), <Features key="m" id={id} items={p.features} />],
  ].filter(Boolean).map(([title, text, body]) => ({ title, text, body }))
  // the solution itself, right below the three boxes
  const shown = (p.ecosystem && <EcosystemExplorer />) || (id === 'rakit-ecosystem' && <RakitModule />) || (id === 'apihub' && <PageCompare pages={p.pages.list} alt={p.pages.alt} />)
    || (id === 'bayaraja-household' && <ChapterBody chapter={household[0]} only={0} />) || (p.compare && <Compare image={p.compare.image} alt={p.compare.alt} />)
  const long = more.length > 0 || !!list
  return (
    <div className="case" ref={root}><div className="wrap">
      <Sheet title={say(s.head)} text={long && full ? t(p.lead) : intro[id][lang]} role={p.facts[0][1]} tags={p.tags} facts={long && full ? p.facts.slice(1) : null} hero={p.hero} stores={p.stores} />

      {(long || p.metrics || p.images) && <section className="panel overview">
        {long && <Reading full={full} change={change} root={root} />}
        {p.metrics && <Metrics items={p.metrics} />}
        {p.images && <ImageRow images={p.images} className="image-row-case" />}
      </section>}

      <section className="panel" data-part={t('Problem')}>
        <div className="story">
          <article className="card"><Label>{t('Problem')}</Label><h2><Words>{say(s.problem)}</Words></h2><p>{t(p.challenge)}</p></article>
          {b && s.part && <article className="card"><Label>{t('My part')}</Label><h2><Words>{say(s.part)}</Words></h2><p>{say(b.role)}</p></article>}
          <article className="card story-answer"><Label>{t('Solution')}</Label><h2><Words>{say(s.answer)}</Words></h2><p>{t(p.solution)}</p></article>
        </div>
        {shown && <div className="story-body" data-part={t('Solution')}>{shown}</div>}
      </section>

      {track && <div className="ex-track"><Panel title={t(track[0])} text={t(track[1])}>{track[2]}</Panel></div>}

      {id === 'mykisel-redesign' && <Panel title={t('Behind the new home')} text={t('Move the lens over the screen to see the layout, spacing and sizes under it.')}><Lens /></Panel>}

      {b?.pick && <Panel id="decisions" part={t('Decisions')} title={t(b.pick.length === 4 ? 'Four choices that shaped the product' : 'Three choices that shaped the product')} text={t('Next to each one is the option I left behind.')}><Decisions items={b.pick} /></Panel>}

      <Panel part={t('Priorities')} title={t('What came first')}><Focus {...focus[id]} /></Panel>

      {p.did && <Panel part={t('Result')} title={say(s.result)}>
        <ul className="did" tabIndex={small ? 0 : undefined}>{p.did.map(([a, c], i) => <li key={a}><Icon name={`line-${signs[id][i]}`} size={40} /><h3>{t(a)}</h3><p>{t(c)}</p></li>)}</ul><SwipeBar />
      </Panel>}

      {!list && p.features && <Panel title={t('Main features')}><Features id={id} items={p.features} /></Panel>}
      {p.gallery && <Panel title={t('Screens')}><Gallery columns={p.gallery} /></Panel>}

      {long && !full && <Deeper all={() => change(true)} items={[...more, ...(list ?? []).map((c) => ({ title: say(c.title), text: say(c.text), body: <ChapterBody chapter={c} /> }))]} />}
      {full && more.map((d) => <Panel key={d.title} title={d.title} text={d.text}>{d.body}</Panel>)}
      {full && list && <Chapters list={list} />}

      <BarLink dark to={`/projects/${next[0]}`} title={`${t('Next:')} ${next[1]}`} note={t(next[2])} />
    </div><Jump root={root} id={id} mode={full} /></div>
  )
}
