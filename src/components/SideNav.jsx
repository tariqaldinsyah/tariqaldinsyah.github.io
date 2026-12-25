import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Icon, Img } from './ui'
import { useSettings } from '../lib/settings'
import { contacts, selected } from '../content/site'

const about = [['/#about', 'user', 'About Me'], ['/#education', 'book', 'Education Journey'], ['/#achievement', 'certificate', 'Achievement & Certificate'], ['/#approach', 'palette', 'Design Approach']]
const reach = { Mail: ['mail', 38], Phone: ['phone', 20], TikTok: ['tiktok', 38], Behance: ['behance', 20], LinkedIn: ['in', 18], Threads: ['threads', 38], Instagram: ['ig', 18] }
const out = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})
const spy = (to) => to.slice(2)

/* One highlight for the whole menu. It rests on the part being read and follows the pointer. */
function useGlide(nav, dep) {
  const [box, setBox] = useState(null)
  const hovered = useRef(null)
  const place = useRef(() => {})
  useLayoutEffect(() => {
    const root = nav.current
    const put = () => {
      const held = hovered.current
      const el = held?.isConnected ? held : root.querySelector('[aria-current], [data-here]')
      if (!el || !root.offsetHeight) return setBox(null)
      const a = root.getBoundingClientRect(), b = el.getBoundingClientRect()
      setBox({ x: b.left - a.left, y: b.top - a.top, width: b.width, height: b.height })
    }
    place.current = put
    put()
    const ro = new ResizeObserver(put)
    ro.observe(root)
    return () => ro.disconnect()
  }, [nav, dep])
  const over = (e) => {
    const el = e.pointerType === 'mouse' ? e.target.closest('a, button') : null
    if (el === hovered.current) return
    hovered.current = el
    place.current()
  }
  return [box, over, () => { hovered.current = null; place.current() }]
}

function Glide({ box }) {
  const still = useReducedMotion()
  return <AnimatePresence>{box && <m.span className="nav-glide" aria-hidden="true" initial={{ ...box, opacity: 0 }} animate={{ ...box, opacity: 1 }} exit={{ opacity: 0 }} transition={still ? { duration: 0 } : { type: 'spring', duration: .35, bounce: .15 }} />}</AnimatePresence>
}

function Works() {
  const { t } = useSettings()
  return <ul className="side-works">{selected.map((w) => <li key={w.id}><NavLink to={`/projects/${w.id}`}><Img name={`t-${w.id}-w`} alt="" /><span><b>{w.name}</b>{t(w.short)}</span></NavLink></li>)}</ul>
}
const All = () => { const { t } = useSettings(); return <NavLink end to="/projects" className="side-all">{t('All 66 Projects')}<Icon name="chev16" size={16} /></NavLink> }
const Reach = ({ names, label }) => { const { t } = useSettings(); return <ul className={label ? 'side-list' : 'side-reach'}>{contacts.filter(([n]) => !names || names.includes(n)).map(([n, href]) => <li key={n}><a href={href} aria-label={label ? undefined : t(n)} title={label ? undefined : t(n)} {...out(href)}><span className="side-ic"><Icon name={reach[n][0]} size={reach[n][1]} /></span>{label && t(n)}</a></li>)}</ul> }

/* The full menu: names, project pictures and every way to get in touch. Also used in the drawer on phones. */
export function FullNav({ section }) {
  const { t } = useSettings()
  const { pathname } = useLocation()
  const ref = useRef(null)
  const [box, over, leave] = useGlide(ref, `${section}${pathname}`)
  const item = ([to, icon, label]) => <Link className="nav-item" key={to} to={to} aria-current={section === spy(to) ? 'location' : undefined}><Icon name={icon} />{t(label)}</Link>
  return (
    <nav className="side-full" aria-label="Main" ref={ref} onPointerOver={over} onPointerLeave={leave}>
      <Glide box={box} />
      <div><p className="nav-label">{t('Profile')}</p>{about.map(item)}</div>
      <div><p className="nav-label">{t('Selected Work')}</p><Works /><All /></div>
      <div className="side-end"><p className="nav-label">{t('Online Presence')}</p><Reach /></div>
    </nav>
  )
}

/* A rail button with a panel beside it. The panel lives outside the menu, because Safari cuts off whatever sticks out of it. Opens on hover, click or Enter; stays open while the pointer is on the way to it. */
function Fly({ icon, label, here, children }) {
  const { t } = useSettings()
  const { pathname } = useLocation()
  const [at, setAt] = useState(null)
  const root = useRef(null), panel = useRef(null), wait = useRef(0)
  const id = useId()
  const open = () => {
    clearTimeout(wait.current)
    const r = root.current.getBoundingClientRect()
    setAt({ left: r.right + 24, y: r.top })
  }
  const close = (ms = 0) => { clearTimeout(wait.current); wait.current = setTimeout(() => setAt(null), ms) }
  useEffect(() => () => clearTimeout(wait.current), [])
  useEffect(() => { close() }, [pathname])
  // kept inside the screen
  useLayoutEffect(() => {
    if (!at) return
    const n = panel.current
    n.style.top = `${Math.max(12, Math.min(at.y - 12, innerHeight - n.offsetHeight - 12))}px`
  }, [at])
  useEffect(() => {
    if (!at) return
    const away = (e) => { if (!root.current.contains(e.target) && !panel.current?.contains(e.target)) close() }
    const key = (e) => { if (e.key === 'Escape') { close(); root.current.querySelector('button').focus() } }
    addEventListener('pointerdown', away); addEventListener('keydown', key); addEventListener('focusin', away)
    return () => { removeEventListener('pointerdown', away); removeEventListener('keydown', key); removeEventListener('focusin', away) }
  }, [at])
  return (
    <div className="fly-root" ref={root} onPointerEnter={(e) => { if (e.pointerType === 'mouse') open() }} onPointerLeave={(e) => { if (e.pointerType === 'mouse') close(180) }}>
      <button type="button" className="rail-item" aria-label={t(label)} aria-expanded={!!at} aria-controls={id} data-here={here || undefined} onClick={(e) => { if (!at) open(); else if (e.detail === 0 || e.nativeEvent.pointerType !== 'mouse') close() }}><Icon name={icon} /></button>
      {at && createPortal(<div className="fly" id={id} ref={panel} style={{ left: at.left }}><p>{t(label)}</p>{children}</div>, document.body)}
    </div>
  )
}

/* The slim menu: icons with a name beside them on hover. */
export function Rail({ section }) {
  const { t } = useSettings()
  const { pathname } = useLocation()
  const ref = useRef(null)
  const [box, over, leave] = useGlide(ref, `${section}${pathname}`)
  const item = ([to, icon, label]) => <Link className="rail-item" key={to} to={to} aria-label={t(label)} aria-current={section === spy(to) ? 'location' : undefined}><Icon name={icon} /><Tip>{t(label)}</Tip></Link>
  return (
    <nav className="rail" aria-label="Main" ref={ref} onPointerOver={(e) => { if (!e.target.closest('.fly')) over(e) }} onPointerLeave={leave}>
      <Glide box={box} />
      {about.map(item)}
      <hr />
      <Fly icon="briefcase" label="Selected Work" here={section === 'work' || pathname.startsWith('/projects')}><Works /><All /></Fly>
      <span className="rail-gap" />
      <Fly icon="phone" label="Online Presence" here={section === 'contact'}><Reach label /></Fly>
      <Reach names={['Mail', 'LinkedIn', 'Instagram']} />
    </nav>
  )
}
/* The name of a rail icon, shown beside the menu. Outside of it for the same reason as the panel. */
function Tip({ children }) {
  const ref = useRef(null)
  const [at, setAt] = useState(null)
  useEffect(() => {
    const a = ref.current.parentElement
    const show = () => { const r = a.getBoundingClientRect(); setAt({ left: r.right + 24, top: r.top + r.height / 2 }) }
    const focus = () => { if (a.matches(':focus-visible')) show() }
    const hide = () => setAt(null)
    const enter = (e) => { if (e.pointerType === 'mouse') show() }
    a.addEventListener('pointerenter', enter); a.addEventListener('focus', focus)
    for (const n of ['pointerleave', 'blur', 'click']) a.addEventListener(n, hide)
    return () => { a.removeEventListener('pointerenter', enter); a.removeEventListener('focus', focus); for (const n of ['pointerleave', 'blur', 'click']) a.removeEventListener(n, hide) }
  }, [])
  return <span ref={ref} hidden>{at && createPortal(<span className="side-tip" style={at} aria-hidden="true">{children}</span>, document.body)}</span>
}
