import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Icon, Img } from './ui'
import { useSettings } from '../lib/settings'
import { CV, contacts, footerText } from '../content/site'
import { cases } from '../content/cases'

const works = [['MyKisel', '/projects/mykisel-redesign'], ['CoopIn', '/projects/coopin-ecosystem'], ['BayarAja', '/projects/bayaraja'], ['All Projects', '/projects']]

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
  return <a className={className} href={CV} target="_blank" rel="noopener"><Icon name="file-text" />{t('Download CV')}</a>
}

function Switches() {
  const { theme, setTheme, lang, setLang, t } = useSettings()
  return (
    <div className="switches">
      <div className="switch-themes" role="group" aria-label={t('Theme')}>
        {[['light', 'Light'], ['dark', 'Dark'], ['blue', 'Blue']].map(([k, label]) => (
          <button key={k} type="button" className={`swatch swatch-${k}`} aria-pressed={theme === k} aria-label={t(label)} title={t(label)} onClick={() => setTheme(k)} />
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

function NavGroup({ icon, label, children }) {
  const { t } = useSettings()
  const [open, setOpen] = useState(true)
  const id = useId()
  return (
    <>
      <button type="button" className="nav-item" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <Icon name={icon} />{t(label)}<Icon name="chevron-down" size={16} className="nav-caret" />
      </button>
      <ul className="nav-sub" id={id} hidden={!open}>{children}</ul>
    </>
  )
}

function Nav() {
  const { t } = useSettings()
  const item = (to, icon, label) => <Link className="nav-item" to={to}><Icon name={icon} />{t(label)}</Link>
  return (
    <nav className="nav" aria-label="Main">
      <div>
        <p className="nav-label">{t('PROFILE')}</p>
        {item('/#about', 'user', 'About Me')}
        {item('/#education', 'book', 'Education Journey')}
        {item('/#achievement', 'certificate', 'Achievement & Certificate')}
      </div>
      <div>
        <p className="nav-label">{t('WORK')}</p>
        {item('/#approach', 'palette', 'Design Approach')}
        <NavGroup icon="briefcase" label="Selected Work">
          {works.map(([s, to]) => <li key={s}><NavLink end to={to}>{t(s)}</NavLink></li>)}
        </NavGroup>
      </div>
      <div>
        <p className="nav-label">{t('OTHER')}</p>
        <NavGroup icon="phone" label="Contact Me">
          {contacts.map(([s, href]) => <li key={s}><a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{t(s)}</a></li>)}
        </NavGroup>
      </div>
    </nav>
  )
}

function Crumbs() {
  const { t } = useSettings()
  const { pathname } = useLocation()
  if (pathname === '/') return <p className="crumbs"><b>{t('Home')}</b></p>
  const id = pathname.split('/').filter(Boolean)[1]
  const here = !id && pathname.startsWith('/projects') ? t('All Projects') : cases[id]?.crumb ?? t('Page not found')
  return <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">{t('Home')}</Link><span aria-hidden="true">&gt;</span><b aria-current="page">{here}</b></nav>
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
              <li><Link to="/projects">{t('All 62 Projects')}</Link></li>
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

  useEffect(() => { drawer.current?.close() }, [loc])

  return (
    <div className="shell">
      <a className="skip" href="#main">{t('Skip to content')}</a>
      <aside className="sidebar">
        <div className="sidebar-head"><Brand /></div>
        <Nav />
      </aside>
      <div className="page">
        <header className={`topbar${home ? ' topbar-home' : ''}`}>
          <Brand className="only-small" />
          <Crumbs />
          <div className="topbar-tools"><Switches /><CvLink className="cv-button" /></div>
          <button type="button" className="icon-button only-small" aria-label={t('Open menu')} onClick={() => drawer.current.showModal()}><Icon name="menu" /></button>
        </header>
        <main id="main" tabIndex={-1}><Outlet /></main>
        <Footer />
      </div>
      <dialog className="drawer" ref={drawer} aria-label="Menu" onClick={(e) => { if (e.target === drawer.current) drawer.current.close() }}>
        <div className="drawer-in">
          <div className="drawer-head"><Brand /><button type="button" className="icon-button" aria-label={t('Close menu')} onClick={() => drawer.current.close()}><Icon name="close" /></button></div>
          <Switches />
          <Nav />
          <CvLink className="cv-button" />
        </div>
      </dialog>
    </div>
  )
}
