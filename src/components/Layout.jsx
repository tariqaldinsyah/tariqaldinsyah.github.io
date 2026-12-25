import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { AnimatePresence, domAnimation, LazyMotion, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Icon, Img } from './ui'
import Inspector from './Inspector'
import { useSettings } from '../lib/settings'
import { CV, contacts, footerText } from '../content/site'
import { cases } from '../content/cases'
import { lockScroll, reduced, startLenis } from '../motion/scroll'
import { countEvent } from '../lib/stats'
import { cameFrom } from '../motion/trip'
import { usePageMotion } from '../motion/usePageMotion'

const works = [['MyKisel', '/projects/mykisel-redesign'], ['CoopIn', '/projects/coopin-ecosystem'], ['BayarAja', '/projects/bayaraja'], ['Rakit', '/projects/rakit-ecosystem'], ['Lithium Backup Power', '/projects/mobile-lithium-backup-power'], ['E-Tricycle', '/projects/e-tricycle'], ['All Projects', '/projects']]

function Brand({ className = '' }) {
  return (
    <Link to="/" className={`brand ${className}`}>
      <span className="avatar"><Img name="portrait" alt="" loading="eager" /></span>
      <span>Tariq <b>Aldinsyah</b></span>
    </Link>
  )
}

function CvLink({ className }) {
  const { t } = useSettings()
  return <a className={className} href={CV} target="_blank" rel="noopener" onClick={() => countEvent('cv')}><Icon name="file-text" />{t('Download CV')}</a>
}

/* A cursor on a selected frame, drawn for this button only. */
function InspectButton({ on, set, label }) {
  const { t } = useSettings()
  return (
    <button type="button" className="inspect-button" aria-pressed={on} aria-label={t('Design mode')} title={t('Design mode')} onClick={() => set(!on)}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 18H5M5 15V7M8 5h8M18 8v2M4 4h2v2H4zM17 4h2v2h-2zM4 17h2v2H4zM11.5 11.5l8.5 3-3.7 1.8L14.500 20z" /></svg>{label && t('Design mode')}
    </button>
  )
}

function Switches() {
  const { theme, setTheme, lang, setLang, t } = useSettings()
  // The new theme opens as a circle from the button that was pressed.
  const pick = (k, e) => {
    if (k === theme) return
    if (!document.startViewTransition || reduced()) return setTheme(k)
    const r = e.currentTarget.getBoundingClientRect(), root = document.documentElement
    root.style.setProperty('--vx', `${r.left + r.width / 2}px`)
    root.style.setProperty('--vy', `${r.top + r.height / 2}px`)
    document.startViewTransition(() => { flushSync(() => setTheme(k)); root.dataset.theme = k })
  }
  return (
    <div className="switches">
      <div className="switch-themes" role="group" aria-label={t('Theme')}>
        {[['light', 'Light'], ['dark', 'Dark'], ['blue', 'Blue']].map(([k, label]) => (
          <button key={k} type="button" className={`swatch swatch-${k}`} aria-pressed={theme === k} aria-label={t(label)} title={t(label)} onClick={(e) => pick(k, e)} />
        ))}
      </div>
      <div className="switch-lang" role="group" aria-label={t('Language')}>
        {['en', 'id'].map((k) => (
          <button key={k} type="button" aria-pressed={lang === k} aria-label={k === 'en' ? 'English' : 'Bahasa Indonesia'} onClick={() => setLang(k)}>{k.toUpperCase()}</button>
        ))}
      </div>
    </div>
  )
}

/* Open and close with a measured height, the list slides with it. */
function NavGroup({ icon, label, spy, children }) {
  const { t } = useSettings()
  const [open, setOpen] = useState(true)
  const still = useReducedMotion()
  const id = useId()
  return (
    <>
      <button type="button" className="nav-item" data-spy={spy} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <Icon name={icon} />{t(label)}<Icon name="chevron-down" size={16} className="nav-caret" />
      </button>
      <div id={id}>
        <AnimatePresence initial={false}>
          {open && (
            <m.div className="nav-fold" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={still ? { duration: 0 } : { type: 'spring', duration: .4, bounce: 0 }}>
              <ul className="nav-sub">{children}</ul>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

/* One highlight for the whole menu. It rests on the section being read and follows the pointer. */
function useGlide(nav, section, pathname) {
  const [box, setBox] = useState(null)
  const hovered = useRef(null)
  const place = useRef(() => {})
  useLayoutEffect(() => {
    const root = nav.current
    const put = () => {
      const held = hovered.current
      const el = held && held.isConnected ? held
        : root.querySelector('.nav-sub a[aria-current="page"]') ?? (section && root.querySelector(`[data-spy="${section}"]`))
      if (!el || !root.offsetHeight) return setBox(null)
      const a = root.getBoundingClientRect(), b = el.getBoundingClientRect()
      setBox({ x: b.left - a.left, y: b.top - a.top, width: b.width, height: b.height })
    }
    place.current = put
    put()
    const ro = new ResizeObserver(put)
    ro.observe(root)
    return () => ro.disconnect()
  }, [nav, section, pathname])
  const over = (e) => {
    const el = e.pointerType === 'mouse' ? e.target.closest('a, button') : null
    if (el === hovered.current) return
    hovered.current = el
    place.current()
  }
  return [box, over, () => { hovered.current = null; place.current() }]
}

function Nav({ section }) {
  const { t } = useSettings()
  const { pathname } = useLocation()
  const still = useReducedMotion()
  const ref = useRef(null)
  const [box, over, leave] = useGlide(ref, section, pathname)
  const item = (to, icon, label) => <Link className="nav-item" to={to} data-spy={to.slice(2)} aria-current={section === to.slice(2) ? 'location' : undefined}><Icon name={icon} />{t(label)}</Link>
  return (
    <nav className="nav" aria-label="Main" ref={ref} onPointerOver={over} onPointerLeave={leave}>
      <AnimatePresence>
        {box && <m.span className="nav-glide" aria-hidden="true" initial={{ ...box, opacity: 0 }} animate={{ ...box, opacity: 1 }} exit={{ opacity: 0 }} transition={still ? { duration: 0 } : { type: 'spring', duration: .35, bounce: .15 }} />}
      </AnimatePresence>
      <div>
        <p className="nav-label">{t('PROFILE')}</p>
        {item('/#about', 'user', 'About Me')}
        {item('/#education', 'book', 'Education Journey')}
        {item('/#achievement', 'certificate', 'Achievement & Certificate')}
      </div>
      <div>
        <p className="nav-label">{t('WORK')}</p>
        {item('/#approach', 'palette', 'Design Approach')}
        <NavGroup icon="briefcase" label="Selected Work" spy="work">
          {works.map(([s, to]) => <li key={s}><NavLink end to={to}>{t(s)}</NavLink></li>)}
        </NavGroup>
      </div>
      <div>
        <p className="nav-label">{t('OTHER')}</p>
        <NavGroup icon="phone" label="Online Presence" spy="contact">
          {contacts.map(([s, href]) => <li key={s}><a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{t(s)}</a></li>)}
        </NavGroup>
      </div>
    </nav>
  )
}

/* Which menu entry matches the section being read on the home page. */
const SPIED = ['about', 'education', 'achievement', 'approach', 'work', 'contact']
function useSection(pathname) {
  const [now, setNow] = useState(null)
  useEffect(() => {
    if (pathname !== '/') return
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setNow(e.target.id)
      else setNow((v) => (v === e.target.id ? null : v))
    }), { rootMargin: '-40% 0px -59% 0px' })
    SPIED.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => { io.disconnect(); setNow(null) }
  }, [pathname])
  return now
}

function Crumbs() {
  const { t } = useSettings()
  const navigate = useNavigate()
  const { pathname, state } = useLocation()
  if (pathname === '/') return <p className="crumbs"><b>{t('Home')}</b></p>
  const id = pathname.split('/').filter(Boolean)[1]
  const here = !id && pathname.startsWith('/projects') ? t('All Projects') : cases[id]?.crumb ?? t('Page not found')
  return <nav className="crumbs" aria-label="Breadcrumb"><Link to="/" onClick={(e) => { if (id && state?.card && cameFrom(id) && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); navigate(-1) } }}>{t('Home')}</Link><span aria-hidden="true">&gt;</span>{id && cases[id] && <><Link to="/projects">{t('All Projects')}</Link><span aria-hidden="true">&gt;</span></>}<b aria-current="page">{here}</b></nav>
}

function Footer() {
  const { t } = useSettings()
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-about"><Brand className="brand-lg" /><p>{t(footerText)}</p></div>
        <div className="footer-cols">
          <div>
            <h2>{t('Projects')}</h2>
            <ul>
              <li><Link to="/projects/mykisel-redesign">MyKisel</Link></li>
              <li><Link to="/projects/bayaraja">BayarAja</Link></li>
              <li><Link to="/projects/coopin-ecosystem">CoopIn</Link></li>
              <li><Link to="/projects">{t('All 65 Projects')}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{t('Profile')}</h2>
            <ul>
              <li><Link to="/#about">{t('About Me')}</Link></li>
              <li><Link to="/#education">{t('Education')}</Link></li>
              <li><Link to="/#achievement">{t('Achievement')}</Link></li>
              <li><Link to="/#approach">{t('Design Approach')}</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { t } = useSettings()
  const loc = useLocation()
  const drawer = useRef(null)
  const home = loc.pathname === '/'

  const main = useRef(null)
  const [inspect, setInspect] = useState(false)
  const stopInspect = useCallback(() => setInspect(false), [])
  const section = useSection(loc.pathname)

  useEffect(() => { drawer.current?.close() }, [loc])
  useEffect(startLenis, [])
  usePageMotion(main, loc.pathname)

  return (
    <LazyMotion features={domAnimation} strict><div className="shell">
      <a className="skip" href="#main">{t('Skip to content')}</a>
      <aside className="sidebar">
        <div className="sidebar-head"><Brand /></div>
        <Nav section={section} />
      </aside>
      <div className="page">
        <header className={`topbar${home ? ' topbar-home' : ''}`}>
          <Brand className="only-small" />
          <Crumbs />
          <div className="topbar-tools"><InspectButton on={inspect} set={setInspect} /><Switches /><CvLink className="cv-button" /></div>
          <button type="button" className="icon-button only-small" aria-label={t('Open menu')} onClick={() => { drawer.current.showModal(); lockScroll(true) }}><Icon name="menu" /></button>
        </header>
        {!home && <div className="crumbs-row"><Crumbs /></div>}
        <main id="main" tabIndex={-1} ref={main}><Outlet /></main>
        <Footer />
      </div>
      <Inspector on={inspect} off={stopInspect} />
      <dialog className="drawer" ref={drawer} aria-label="Menu" onClose={() => lockScroll(false)} onClick={(e) => { if (e.target === drawer.current) drawer.current.close() }}>
        <div className="drawer-in">
          <div className="drawer-head"><Brand /><button type="button" className="icon-button" aria-label={t('Close menu')} onClick={() => drawer.current.close()}><Icon name="close" /></button></div>
          <Switches />
          <InspectButton label on={inspect} set={(v) => { setInspect(v); drawer.current.close() }} />
          <Nav />
          <CvLink className="cv-button" />
        </div>
      </dialog>
    </div></LazyMotion>
  )
}
