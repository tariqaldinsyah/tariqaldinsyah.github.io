import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { domAnimation, LazyMotion } from 'motion/react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Icon, Img } from './ui'
import Inspector from './Inspector'
import Opening from './Opening'
import { FullNav, Rail } from './SideNav'
import { useSettings } from '../lib/settings'
import { CV, footerText } from '../content/site'
import { cases } from '../content/cases'
import { lockScroll, reduced, startLenis } from '../motion/scroll'
import { countEvent } from '../lib/stats'
import { cameFrom } from '../motion/trip'
import { usePageMotion } from '../motion/usePageMotion'
import { begins } from '../motion/opening'

function Brand({ className = '' }) {
  return (
    <Link to="/" className={`brand ${className}`} aria-label="Tariq Aldinsyah">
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

/* Stops everything that keeps moving by itself. */
function StillButton({ label }) {
  const { t, still, setStill } = useSettings()
  const name = t(still ? 'Play animations' : 'Pause animations')
  return <button type="button" className="inspect-button still-button" aria-label={name} title={name} onClick={() => setStill(!still)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d={still ? 'M4 2l10 6-10 6z' : 'M3 2h4v12H3zM9 2h4v12H9z'} /></svg>{label && name}</button>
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
          <button key={k} type="button" aria-pressed={lang === k} aria-label={k === 'en' ? 'EN, English' : 'ID, Bahasa Indonesia'} onClick={() => setLang(k)}>{k.toUpperCase()}</button>
        ))}
      </div>
    </div>
  )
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
              <li><Link to="/projects">{t('All 66 Projects')}</Link></li>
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
  usePageMotion(main, loc.pathname)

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
          <div className="topbar-tools"><StillButton /><InspectButton on={inspect} set={setInspect} /><Switches /><CvLink className="cv-button" /></div>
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
          <Switches />
          <InspectButton label on={inspect} set={(v) => { setInspect(v); drawer.current.close() }} />
          <StillButton label />
          <FullNav />
          <CvLink className="cv-button" />
        </div>
      </dialog>
    </div></LazyMotion>
  )
}
