import { use } from 'react'

/* Each page is its own file. The first one is fetched before anything is drawn, the others while the visitor reads. */
const files = { home: () => import('../pages/Home'), project: () => import('../pages/CaseStudy'), list: () => import('../pages/AllProjects'), lost: () => import('../pages/NotFound') }
const ready = {}, coming = {}
// eslint-disable-next-line react-refresh/only-export-components
export const fetchPage = (name) => (coming[name] ??= files[name]().then((m) => { ready[name] = m.default }))
// eslint-disable-next-line react-refresh/only-export-components
export const pageOf = (path) => (path === '/' ? 'home' : /^\/projects\/?$/.test(path) ? 'list' : /^\/projects\//.test(path) ? 'project' : 'lost')

export function Page({ name }) {
  if (!ready[name]) use(fetchPage(name))
  const Body = ready[name]
  return <Body />
}
