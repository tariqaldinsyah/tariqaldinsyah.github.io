import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { Link } from 'react-router-dom'
import { catalog } from '../content/catalog'
import { useSettings } from '../lib/settings'
import { play } from '../motion/play'
import { reduced } from '../motion/scroll'
import { Count } from '../motion/text'
import { Icon, Img } from './ui'

const kinds = [['web', 'Websites', 'laptop'], ['app', 'Mobile Apps', 'mobile'], ['other', 'Other Projects', 'star']]
const all = catalog.flatMap((s, k) => s.columns.flat().map(([name, text, id]) => ({ name, text, id, kind: kinds[k][0] })))
const open = all.flatMap((p, i) => (p.id ? [i] : [])) // these have their own page
const count = (k) => all.filter((p) => p.kind === k).length

/* Every project is one tile: wide for a website, tall for a mobile app. The ones with a page of their own show a picture. */
export default function ProjectWall() {
  const { t } = useSettings()
  const ref = useRef(null), wall = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const near = useInView(ref)
  const [only, setOnly] = useState(null)
  const [step, setStep] = useState(0)
  const [at, setAt] = useState(null)
  useEffect(() => { if (seen && !reduced()) play(wall.current.children, { opacity: 0, scale: .6 }, { duration: 420, gap: 9 }) }, [seen])
  // while nobody points at a tile, the light walks past the projects with a page
  const tour = open.filter((i) => !only || all[i].kind === only)
  useEffect(() => {
    if (!near || at !== null || reduced()) return
    const id = setInterval(() => setStep((v) => v + 1), 2200)
    return () => clearInterval(id)
  }, [near, at])
  const now = at ?? tour[step % tour.length]
  const p = all[now]
  return (
    <div className="card wall" ref={ref}>
      <div className="wall-side">
        <p className="wall-sum"><strong className="num"><Count>{String(all.length)}</Count></strong><span>{t('Product Designs')}</span></p>
        <ul>{kinds.map(([k, label, icon]) => (
          <li key={k}><button type="button" aria-pressed={only === k} onClick={() => { setOnly(only === k ? null : k); setStep(0); setAt(null) }}><Icon name={icon} size={20} /><span>{t(label)}</span><b className="num">{count(k)}</b></button></li>
        ))}</ul>
        <Link className="wall-all" to="/projects">{t('See all projects')}<Icon name="chev16" size={16} /></Link>
      </div>
      <div className="wall-main" onPointerLeave={() => setAt(null)}>
        <ul className="wall-tiles" ref={wall}>{all.map((x, i) => {
          const cls = `tile tile-${x.kind}${i === now ? ' on' : ''}${only && x.kind !== only ? ' off' : ''}`
          const hold = { onPointerEnter: () => setAt(i), onFocus: () => setAt(i), onBlur: () => setAt(null) }
          return <li key={`${x.kind}-${x.name}`} className={cls} {...(x.id ? {} : hold)}>{x.id
            ? <Link to={`/projects/${x.id}`} aria-label={x.name} {...hold}><Img name={`t-${x.id}-${x.kind === 'app' ? 'm' : x.name === 'CoopIn' ? 'd' : 'w'}`} alt="" /></Link>
            : <span className="sr">{x.name}</span>}</li>
        })}</ul>
        <p className="wall-now" key={now}><b>{p.name}</b><span>{t(p.text)}</span></p>
      </div>
    </div>
  )
}
