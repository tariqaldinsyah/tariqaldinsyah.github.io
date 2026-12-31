import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { domAnimation, LazyMotion } from 'motion/react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Icon, Img } from './ui'
import { CvButton, InspectButton, Switches } from './Controls'
import Inspector from './Inspector'
import Opening from './Opening'
import { FullNav, Rail } from './SideNav'
import { useSettings } from '../lib/settings'
import { footerText, selected } from '../content/site'
import { cases } from '../content/cases'
import { lockScroll, reduced, resettle, scrollToTarget, startLenis } from '../motion/scroll'
import { cameFrom } from '../motion/trip'
import { usePageMotion } from '../motion/usePageMotion'
import { begins } from '../motion/opening'
import { pixelEdges } from '../motion/pixels'
import { setTones } from '../motion/tones'

function Brand({ className = '' }) {
  return (
    <Link to="/" className={`brand ${className}`} aria-label="Tariq Aldinsyah">
      <span className="avatar"><Img name="portrait-s" alt="" loading="eager" /></span>
      <span>Tariq <b>Aldinsyah</b></span>
    </Link>
  )
}

/* Stops everything that keeps moving by itself. */
function StillButton() {
  const { t, still, setStill } = useSettings()
  const name = t(still ? 'Play animations' : 'Pause animations')
  return <button type="button" className="still-button" onClick={() => setStill(!still)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d={still ? 'M4 2l10 6-10 6z' : 'M3 2h4v12H3zM9 2h4v12H9z'} /></svg>{name}</button>
}

/* The menu beside the page is a slim rail that opens into the full menu. The choice is remembered. */
const saved = () => { try { return localStorage.getItem('side') === 'full' } catch { return false } }
function useSide(page, bar) {
  const [full, setFull] = useState(saved)
  const from = useRef(null)
  const toggle = () => {
    // remember what is being read, the page gets a new width
    const mark = document.elementFromPoint(page.current.getBoundingClientRect().left + 120, innerHeight * .35)
    from.current = { width: bar.current.offsetWidth, mark, top: mark?.getBoundingClientRect().top }
    setFull(!full)
    try { localStorage.setItem('side', full ? 'rail' : 'full') } catch { /* storage unavailable */ }
  }
  useLayoutEffect(() => {
    const f = from.current
    if (!f) return
    from.current = null
    if (f.mark?.isConnected && scrollY > 80) scrollBy({ top: f.mark.getBoundingClientRect().top - f.top, behavior: 'instant' })
    if (reduced()) return
    // the page is laid out once and then slides into place
    const d = bar.current.offsetWidth - f.width, o = { duration: 320, easing: 'cubic-bezier(.2, .8, .2, 1)' }
    page.current.animate([{ transform: `translateX(${-d}px)` }, { transform: 'none' }], o)
    bar.current.animate(d > 0 ? [{ clipPath: `inset(0 ${d}px 0 0)` }, { clipPath: 'inset(0)' }] : [{ clipPath: `inset(0 ${d}px 0 0)` }, { clipPath: 'inset(0)' }], o)
  }, [full, page, bar])
  return [full, toggle]
}

/* Which menu entry matches the section being read on the home page. */
const SPIED = ['about', 'off', 'approach', 'skills', 'quotes', 'work', 'contact']
function useSection(pathname) {
  const [now, setNow] = useState(null)
  useEffect(() => {
    if (pathname !== '/') return
    // the section on the line a little above the middle; the numbers after Selected Work still belong to it
    let frame = 0
    const find = () => {
      frame = 0
      const line = innerHeight * .41
      const at = [...document.querySelectorAll('main .band[id]')].find((n) => { const r = n.getBoundingClientRect(); return r.top <= line && r.bottom > line })?.id
      setNow(at === 'highlight' ? 'work' : SPIED.includes(at) ? at : null)
    }
    const later = () => { frame ||= requestAnimationFrame(find) }
    later(); addEventListener('scroll', later, { passive: true }); addEventListener('resize', later)
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', later); removeEventListener('resize', later); setNow(null) }
  }, [pathname])
  return now
}

/* The name of the project being read. Pressing it lists the selected projects, to go straight to another one. */
function Switcher({ id }) {
  const { t } = useSettings()
  const [open, setOpen] = useState(false)
  const box = useRef(null), list = useId()
  const thumb = selected.some((w) => w.id === id)
  useEffect(() => {
    if (!open) return
    const away = (e) => { if (!box.current.contains(e.target)) setOpen(false) }
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); box.current.querySelector('button').focus() } }
    addEventListener('pointerdown', away); addEventListener('keydown', key); addEventListener('focusin', away)
    return () => { removeEventListener('pointerdown', away); removeEventListener('keydown', key); removeEventListener('focusin', away) }
  }, [open])
  return (
    <div className="hop" ref={box}>
      <button type="button" className="hop-now" aria-expanded={open} aria-controls={list} aria-label={`${cases[id].crumb}, ${t('choose another project')}`} onClick={() => setOpen(!open)}>
        {thumb && <Img name={`t-${id}-w`} alt="" loading="eager" />}<b>{cases[id].crumb}</b><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 6l3-3 3 3M5 10l3 3 3-3" /></svg>
      </button>
      <ul className="hop-list" id={list} hidden={!open}>{selected.map((w) => <li key={w.id}><Link to={`/projects/${w.id}`} aria-current={w.id === id ? 'page' : undefined} onClick={() => setOpen(false)}><Img name={`t-${w.id}-w`} alt="" />{w.name}</Link></li>)}</ul>
    </div>
  )
}

function Crumbs() {
  const { t } = useSettings()
  const navigate = useNavigate()
  const { pathname, state } = useLocation()
  if (pathname === '/') return <p className="crumbs"><b>{t('Home')}</b></p>
  const id = pathname.split('/').filter(Boolean)[1]
  const back = (e) => { if (id && state?.card && cameFrom(id) && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); navigate(-1) } }
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link to="/" onClick={back}>{t('Home')}</Link><span aria-hidden="true">/</span>
      {cases[id] ? <><Link to="/projects">{t('All Projects')}</Link><span aria-hidden="true">/</span><Switcher key={id} id={id} /></>
        : <b aria-current="page">{t(!id && pathname.startsWith('/projects') ? 'All Projects' : 'Page not found')}</b>}
    </nav>
  )
}

function Footer() {
  const { t } = useSettings()
  return (
    <footer className="footer" data-tone="dark">
      <div className="wrap">
        <div className="footer-about"><Brand className="brand-lg" /><p>{t(footerText)}</p><StillButton /></div>
        <div className="footer-cols">
          <div>
            <h2>{t('Projects')}</h2>
            <ul>
              <li><Link to="/projects/mykisel-redesign">MyKisel</Link></li>
              <li><Link to="/projects/bayaraja">BayarAja</Link></li>
              <li><Link to="/projects/coopin-ecosystem">CoopIn</Link></li>
              <li><Link to="/projects">{t('All Projects')}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{t('Profile')}</h2>
            <ul>
              <li><Link to="/#about">{t('About Me')}</Link></li>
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

  const { theme, still } = useSettings()
  const [sheet, setSheet] = useState(() => begins(loc.pathname, loc.hash))
  const closeSheet = useCallback(() => setSheet(false), [])
  const main = useRef(null)
  const [inspect, setInspect] = useState(false)
  const stopInspect = useCallback(() => setInspect(false), [])
  const section = useSection(loc.pathname)
  const page = useRef(null), bar = useRef(null)
  const [full, toggle] = useSide(page, bar)

  useEffect(() => { drawer.current?.close() }, [loc])
  useEffect(startLenis, [])
  // a project page became longer or shorter
  const [length, setLength] = useState(0)
  useEffect(() => { const again = () => { setTones(main.current); setLength((n) => n + 1); resettle() }; addEventListener('page:length', again); return () => removeEventListener('page:length', again) }, [])
  // the colors change the height of a project page, so a link to one of its sections is followed again
  const goal = loc.hash
  useLayoutEffect(() => { setTones(main.current); if (goal && main.current.querySelector('.case')) { const el = document.getElementById(goal.slice(1)); if (el) scrollToTarget(el, true) } }, [loc.pathname, goal])
  usePageMotion(main, loc.pathname)
  // loops in a section that is off the screen are paused
  useEffect(() => {
    const io = new IntersectionObserver((list) => list.forEach((e) => e.target.toggleAttribute('data-away', !e.isIntersecting)), { rootMargin: '120px 0px' })
    main.current.querySelectorAll('.band, .case > .wrap > *, .pick').forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [loc.pathname, length])
  useEffect(() => { let off; const id = requestAnimationFrame(() => { off = pixelEdges(main.current) }); return () => { cancelAnimationFrame(id); off?.() } }, [loc.pathname, theme, still, length])

  return (
    <LazyMotion features={domAnimation} strict><div className="shell">
      <a className="skip" href="#main">{t('Skip to content')}</a>
      <aside className="sidebar" data-full={full || undefined} ref={bar} id="side">
        <div className="sidebar-head"><Brand /></div>
        {full ? <FullNav section={section} /> : <Rail section={section} />}
      </aside>
      <div className="page" ref={page}>
        <header className={`topbar${home ? ' topbar-home' : ''}`}>
          <Brand className="only-small" />
          <div className="topbar-start">
            <button type="button" className="side-toggle" aria-expanded={full} aria-controls="side" aria-label={t(full ? 'Collapse menu' : 'Expand menu')} title={t(full ? 'Collapse menu' : 'Expand menu')} onClick={toggle}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3" /><path d="M9.5 4.5v15" /><path className="side-arrow" d="M13.5 9.5L16 12l-2.5 2.5" /></svg>
            </button>
            <Crumbs />
          </div>
          <div className="topbar-part" id="topbar-part" />
          <div className="topbar-tools"><InspectButton on={inspect} set={setInspect} /><Switches /><CvButton /></div>
          <button type="button" className="icon-button only-small" aria-label={t('Open menu')} onClick={() => { drawer.current.showModal(); lockScroll(true) }}><Icon name="menu" /></button>
        </header>
        {!home && <div className="crumbs-row"><Crumbs /></div>}
        <main id="main" tabIndex={-1} ref={main}><Outlet /></main>
        <Footer />
      </div>
      {sheet && <Opening gone={closeSheet} />}
      <Inspector on={inspect} off={stopInspect} />
      <dialog className="drawer" ref={drawer} aria-label="Menu" onClose={() => lockScroll(false)} onClick={(e) => { if (e.target === drawer.current) drawer.current.close() }}>
        <div className="drawer-in">
          <div className="drawer-head"><Brand /><button type="button" className="icon-button" aria-label={t('Close menu')} onClick={() => drawer.current.close()}><Icon name="close" /></button></div>
          <div className="drawer-set"><Switches /></div>
          <InspectButton label on={inspect} set={(v) => { setInspect(v); drawer.current.close() }} />
          <FullNav />
          <CvButton />
        </div>
      </dialog>
    </div></LazyMotion>
  )
}
