import { useEffect, useLayoutEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { SettingsProvider } from './lib/settings'
import { scrollToTarget, scrollToY } from './motion/scroll'
import { countPage } from './lib/stats'
import { list, returnTo } from './motion/trip'
import Layout from './components/Layout'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import AllProjects from './pages/AllProjects'
import NotFound from './pages/NotFound'

function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const last = useRef(pathname)
  const pop = useNavigationType() === 'POP'
  useEffect(() => countPage(pathname), [pathname])
  useLayoutEffect(() => {
    const el = hash && document.getElementById(hash.slice(1))
    const toList = pathname === '/projects' && last.current.startsWith('/projects/')
    const y = last.current === pathname ? null : toList ? list.y : returnTo(pathname, pop)
    if (y !== null) scrollToY(y)
    else scrollToTarget(el, last.current !== pathname)
    // a new page starts at its content, also for the keyboard and screen readers
    if (last.current !== pathname && !pop && !el) document.getElementById('main')?.focus({ preventScroll: true })
    last.current = pathname
  }, [pathname, hash, key, pop])
  return null
}

export default function App() {
  return (
    <SettingsProvider>
      <BrowserRouter>
        <ScrollManager />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<AllProjects />} />
            <Route path="/projects/:id" element={<CaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  )
}
