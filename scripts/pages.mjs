// After the build: one HTML file per route, so deep links return 200 and show the right preview when shared.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { cases } from '../src/content/cases.js'

const base = 'https://tariqaldinsyah.github.io'
const html = readFileSync('dist/index.html', 'utf8')
// What a page needs first is named in its head, so the browser fetches it together with the script instead of after it.
const files = readdirSync('dist/assets'), file = (start, end) => files.find((f) => f.startsWith(start) && f.endsWith(end))
const font = file('inter-tight-latin-wght-normal', '.woff2')
const early = (chunk, img) => [
  `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`,
  `<link rel="modulepreload" href="/assets/${file(`${chunk}-`, '.js')}" />`,
  ...(img ? [`<link rel="preload" href="/assets/${img}.webp" as="image" fetchpriority="high" />`] : []),
].map((l) => `    ${l}\n`).join('') + '  </head>'
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const paths = ['']
const page = (path, title, text, img, chunk, first) => {
  paths.push(path)
  const t = esc(`${title} | Tariq Aldinsyah`), d = esc(text), u = `${base}${path}/`
  const out = html
    .replace(/<title>.*?<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${u}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${u}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta (?:property="og|name="twitter):image:alt" content=")[^"]*/g, `$1${esc(title)}: ${d}`)
    .replace(/<script type="application\/ld\+json">.*?<\/script>/, '')
    .replace('  </head>', early(chunk, first))
  const pic = `/og/${img}.jpg`
  const full = existsSync(`dist${pic}`) ? out.replaceAll('/og-2026.jpg?v=3', `${pic}?v=3`) : out
  mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(`dist${path}/index.html`, full)
}
page('/projects', 'All Projects', 'All 66 product designs: 38 websites, 24 mobile apps and 4 other projects, from 2023 to 2026.', 'projects', 'AllProjects')
for (const [id, c] of Object.entries(cases)) page(`/projects/${id}`, c.title, c.lead, id, 'CaseStudy', c.hero?.[0])
writeFileSync('dist/404.html', html)
writeFileSync('dist/index.html', html.replace('  </head>', early('Home', 'hero-1')))
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${base}${p}/</loc></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`)
console.log(`pages: ${Object.keys(cases).length + 1}`)
