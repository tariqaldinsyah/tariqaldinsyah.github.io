import { useEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { SettingsProvider } from './lib/settings'
import { scrollToTarget } from './motion/scroll'
import Layout from './components/Layout'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import AllProjects from './pages/AllProjects'
import NotFound from './pages/NotFound'

function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const last = useRef(pathname)
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1))
    scrollToTarget(el, last.current !== pathname)
    last.current = pathname
  }, [pathname, hash, key])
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
