import { Story } from '../components/Visuals'
import { useLayoutEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { BarLink, Gallery, ImageRow, Metrics } from '../components/ui'
import { EcosystemExplorer, ValueFlow } from '../components/Ecosystem'
import Explode from '../components/Explode'
import Lens from '../components/Lens'
import Sheet from '../components/Sheet'
import Compare from '../components/Compare'
import Chapters from '../components/Chapters'
import Brief from '../components/Brief'
import Decisions from '../components/Decisions'
import { DesignKit, PageCompare, ServiceFinder, States } from '../components/Apihub'
import Jump from '../components/Jump'
import TryBayarAja from '../components/TryBayarAja'
import { cases, moreIds } from '../content/cases'
import { brief } from '../content/brief'
import { campus } from '../content/campus'
import { coopin } from '../content/coopin'
import { rakit } from '../content/rakit'
import { household } from '../content/household'
import { useSettings } from '../lib/settings'
import { useMeta } from '../lib/useMeta'
import { Count, Words } from '../motion/text'
import { CollectionRound, LampBuild, PedatiParts } from '../components/Signature'
import RoleMap from '../components/RoleMap'
import RakitModule from '../components/RakitModule'
import { closing } from '../motion/trip'
import NotFound from './NotFound'

const chapters = { ...campus, 'rakit-ecosystem': rakit, 'coopin-ecosystem': coopin, 'bayaraja-household': household }

function Panel({ title, text, children, ...rest }) {
  return <section className="panel" {...rest}><header><h2><Words>{title}</Words></h2>{text && <p>{text}</p>}</header>{children}</section>
}

// the real screen shown beside the main features
const screens = { 'rakit-ecosystem': 'map', 'marissa-hris': 'marissa', ifmc: 'ifmc', 'dira-helpdesk': 'dira', 'bayaraja-pos': 'pos', 'bayaraja-canvasser': 'canvasser', 'nexus-care': 'nexus', 'selynar-oms': 'selynar' }

export default function CaseStudy() {
  const { id } = useParams()
  const p = Object.hasOwn(cases, id) ? cases[id] : null
  const { t } = useSettings()
  const root = useRef(null)
  useMeta(p?.title)
  // the way out starts from what is on screen at that moment
  useLayoutEffect(() => { const node = root.current; return () => { if (node) closing(id, node) } }, [id])
  if (!p) return <NotFound />
  const nextId = moreIds[(moreIds.indexOf(id) + 1) % moreIds.length]
  const b = brief[id]
  const next = p.next ?? [nextId, cases[nextId].crumb, t(cases[nextId].facts[2][1])]
  return (
    <div className="case" ref={root}><div className="wrap">
      <Sheet title={p.title} lead={p.lead} tags={p.tags} facts={p.facts} hero={p.hero} />

      <section className="panel panel-main">
        {b ? <><header><h2><Words>{t('The project in 30 seconds')}</Words></h2></header><Brief p={p} b={b} /></> : <>
          <div className="pair">
            <article><h2>{t('The Challenge')}</h2><p>{t(p.challenge)}</p></article>
            <article><h2>{t('The Solution')}</h2><p>{t(p.solution)}</p></article>
          </div>
          <Metrics items={p.metrics} />
        </>}
        {p.images && <ImageRow images={p.images} className="image-row-case" />}
      </section>

      {p.ecosystem && <>
        <Panel title={t('The CoopIn ecosystem')} text={t('Five modules share one set of data, so a member, an admin, a producer and a buyer all work in the same system. Each group only sees the part it needs.')}><EcosystemExplorer /></Panel>
        <Panel title={t('How value moves')} text={t('Producers used to depend on middlemen who set the price. I put the cooperative in that position, so the margin goes back to its members.')}><ValueFlow /></Panel>
      </>}

      {id === 'bayaraja' && <div className="ex-track"><Panel title={t('The new home, taken apart')} text={t('Scroll to lift each part off the screen.')}><Explode /></Panel></div>}

      {id === 'mykisel-redesign' && <Panel title={t('Behind the new home')} text={t('Move the lens over the screen to see the layout, spacing and sizes under it.')}><Lens /></Panel>}

      {id === 'rakit-ecosystem' && <Panel title={t('One module, four apps')} text={t('The HR module is designed once. Marissa, iFMC, Harmony and Kamila all run on it.')}><RakitModule /></Panel>}

      {b?.pick && <Panel id="decisions" title={t('Design decisions')} text={t('Three choices that shaped the product, with the option I left behind.')}><Decisions items={b.pick} /></Panel>}

      {p.did && <Panel title={t('What I did')}>
        <ul className="did">{p.did.map(([n, a, b]) => <li key={a}><span className="num"><Count>{t(n)}</Count></span><p><b>{t(a)}</b> {t(b)}</p></li>)}</ul>
      </Panel>}

      {id === 'bayaraja' && <Panel title={t('User management')} text={t('One app, 6 roles. Each role only sees the menus it needs.')}><RoleMap /></Panel>}

      {id === 'mobile-lithium-backup-power' && <div className="ex-track"><Panel title={t('PEDATI, taken apart')} text={t('Scroll to open the vehicle part by part.')}><PedatiParts /></Panel></div>}

      {id === 'e-tricycle' && <div className="ex-track"><Panel title={t('One collection round')} text={t('Scroll to ride the route. The map is schematic.')}><CollectionRound /></Panel></div>}

      {id === 'ring-light' && <div className="ex-track"><Panel title={t('From parts to light')} text={t('Scroll to put the 6 parts together.')}><LampBuild /></Panel></div>}

      {p.flow && <Panel title={t(p.flow.title)} text={t(p.flow.text)}><TryBayarAja steps={p.flow.steps} /></Panel>}

      {p.compare && <Panel title={t(p.compare.title)} text={t(p.compare.text)}><Compare image={p.compare.image} alt={p.compare.alt} /></Panel>}

      {id === 'apihub' && <>
        <Panel title={t(p.pages.title)} text={t(p.pages.text)}><PageCompare pages={p.pages.list} alt={p.pages.alt} /></Panel>
        <Panel title={t('Find a service')} text={t('Type a name, or pick one below the search field.')}><ServiceFinder /></Panel>
        <Panel title={t('Design system')} text={t('One sheet the developers can build from.')}><DesignKit /></Panel>
        <Panel title={t('Every state is drawn')} text={t('Not only the normal screen, also what people see when something goes wrong.')}><States items={p.states} /></Panel>
      </>}

      {p.features && <Panel title={t('Main features')}>
        <div className="features"><Story photo={[`f-${screens[id]}`, t('Close view of the product'), id === 'rakit-ecosystem' ? 'whole' : '0 0']} rows={p.features.map(([a, b]) => [t(a), t(b)])} /></div>
      </Panel>}

      {p.gallery && <Panel title={t('Screens')}>
        <Gallery columns={p.gallery} />
      </Panel>}

      {chapters[id] && <Chapters list={chapters[id]} />}

      <BarLink dark to={`/projects/${next[0]}`} title={`${t('Next:')} ${next[1]}`} note={t(next[2])} />
    </div><Jump root={root} id={id} /></div>
  )
}
