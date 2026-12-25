import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter/index.css'
import '@fontsource-variable/manrope/index.css'
import '@fontsource-variable/hanken-grotesk/index.css'
import '@fontsource/gelasio/latin-400-italic.css'
import '@fontsource/plus-jakarta-sans/latin-400.css'
import '@fontsource/plus-jakarta-sans/latin-500.css'
import '@fontsource/plus-jakarta-sans/latin-600.css'
import '@fontsource/plus-jakarta-sans/latin-700.css'
import './styles.css'
import App from './App'

// Some browsers enforce a minimum font size (an accessibility setting). Measure it once.
const probe = document.createElement('span')
probe.style.cssText = 'position:absolute;visibility:hidden;font:10px/1 monospace'
probe.textContent = '0'.repeat(20)
document.body.append(probe)
if (probe.getBoundingClientRect().width > 170) document.documentElement.dataset.bigtext = ''
probe.remove()

createRoot(document.getElementById('root')).render(<App />)
