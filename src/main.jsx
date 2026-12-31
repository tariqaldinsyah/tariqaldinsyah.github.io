import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter-tight/index.css'
import '@fontsource/fragment-mono/400.css'
import './styles.css'
import App from './App'
import { fetchPage, pageOf } from './lib/pages'
import { firstLang } from './lib/settings'
import { words } from './lib/words'

// Some browsers enforce a minimum font size (an accessibility setting). Measure it once.
const probe = document.createElement('span')
probe.style.cssText = 'position:absolute;visibility:hidden;font:10px/1 monospace'
probe.textContent = '0'.repeat(20)
document.body.append(probe)
if (probe.getBoundingClientRect().width > 170) document.documentElement.dataset.bigtext = ''
probe.remove()

Promise.all([fetchPage(pageOf(location.pathname)), firstLang() === 'id' && words.load()]).then(() => {
  createRoot(document.getElementById('root')).render(<App />)
  // the rest follows when there is nothing else to do
  const idle = window.requestIdleCallback ?? ((f) => setTimeout(f, 1500))
  addEventListener('load', () => idle(() => ['home', 'list', 'project'].forEach(fetchPage)), { once: true })
  if (document.readyState === 'complete') idle(() => ['home', 'list', 'project'].forEach(fetchPage))
})
