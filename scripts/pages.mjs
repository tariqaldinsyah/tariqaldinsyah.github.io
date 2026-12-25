// After the build: one HTML file per route, so deep links return 200 and show the right preview when shared.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { cases } from '../src/content/cases.js'

const base = 'https://tariqaldinsyah.github.io'
const html = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const page = (path, title, text) => {
  const t = esc(`${title} | Tariq Aldinsyah`), d = esc(text), u = `${base}${path}/`
  const out = html
    .replace(/<title>.*?<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${u}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${u}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
  mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(`dist${path}/index.html`, out)
}
page('/projects', 'All Projects', 'All 62 product designs: 37 websites, 24 mobile apps and 1 modular system, from August 2024 to December 2026. Plus 3 industrial design projects from campus.')
for (const [id, c] of Object.entries(cases)) page(`/projects/${id}`, c.title, c.lead)
writeFileSync('dist/404.html', html)
console.log(`pages: ${Object.keys(cases).length + 1}`)
