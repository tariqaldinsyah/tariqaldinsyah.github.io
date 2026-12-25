import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useInView } from 'motion/react'
import { Img } from './ui'
import { selected } from '../content/site'
import { useSettings } from '../lib/settings'
import { reduced } from '../motion/scroll'
import { cameFrom, openCard, preload } from '../motion/trip'

const src = (p) => `/assets/${p.image}.webp`

/* Six projects on one screen. The list moves on by itself every 5 seconds and waits while it is pointed at, focused or paused. */
export default function SelectedWork() {
  const { t } = useSettings()
  const navigate = useNavigate()
  const box = useRef(null), stage = useRef(null)
  const [[on, was], setOn] = useState(() => [Math.max(0, selected.findIndex((p) => cameFrom(p.id))), -1])
  const [auto, setAuto] = useState(() => !reduced())
  const [hold, setHold] = useState(false)
  const seen = useInView(box, { amount: .4 })
  const show = (i) => setOn(([n, w]) => (i === n ? [n, w] : [i, n]))
  // back from a project: the swiped row stands at the card it was opened from
  useLayoutEffect(() => { const s = stage.current; if (on && s.scrollWidth > s.clientWidth + 4) s.scrollLeft = s.children[on].offsetLeft - s.children[0].offsetLeft }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (seen) selected.forEach((p) => preload(src(p))) }, [seen])
  const open = (e, p, i) => openCard(e, { id: p.id, src: src(p), card: stage.current.children[i], go: () => navigate(`/projects/${p.id}`, { state: { card: true } }) })
  const wait = hold || !seen
  return (
    <div className={`works${auto ? ' works-auto' : ''}${wait ? ' works-hold' : ''}${was >= 0 ? ' works-moved' : ''}`} ref={box}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHold(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false) }}>
      <ol className="works-list">{selected.map((p, i) => (
        <li key={p.id} className={i === on ? 'on' : undefined}>
          <Link to={`/projects/${p.id}`} onPointerEnter={() => show(i)} onFocus={() => show(i)} onClick={(e) => { show(i); open(e, p, i) }}>
            <span className="num">{i + 1}</span><b>{p.name}</b><span>{t(p.short)}</span><i onAnimationEnd={() => show((i + 1) % selected.length)} />
          </Link>
        </li>
      ))}</ol>
      <div className="works-stage" ref={stage}>{selected.map((p, i) => (
        <Link className={`work-card${i === on ? ' on' : i === was ? ' was' : ''}`} to={`/projects/${p.id}`} key={p.id} data-card={p.id} onClick={(e) => open(e, p, i)}>
          <span className="work-head"><span><strong>{p.name}</strong><span>{t(p.text)}</span></span><span className="work-go">{t('View project')}</span></span>
          <span className="image-row"><span className="shot" style={{ display: 'block' }}><Img name={p.image} alt="" className="fill" /></span></span>
        </Link>
      ))}</div>
      {!reduced() && <button type="button" className="works-pause" aria-label={t(auto ? 'Pause the slideshow' : 'Play the slideshow')} onClick={() => setAuto(!auto)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d={auto ? 'M3 2h4v12H3zM9 2h4v12H9z' : 'M4 2l10 6-10 6z'} /></svg></button>}
    </div>
  )
}
