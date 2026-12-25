import { play } from './play'

/* Cards that are drafted before they are filled in: guide lines, radius, width, outline, then the content. */
export const DRAFT = ['.metrics-hero .metric', '.awards li', '.approach .card', '.impact li', '.highlights li', '.skills .card', '.case .metric'].join()

const NS = 'http://www.w3.org/2000/svg'
const parts = (card) => [...card.children].filter((n) => n.tagName !== 'svg')

const hide = (n, v) => { n.style.opacity = v }

export function prepare(cards) {
  cards.forEach((c) => { c.style.backgroundColor = c.style.borderColor = 'transparent'; parts(c).forEach((n) => hide(n, 0)) })
}
export function clear(card) { card.querySelector(':scope > .draft')?.remove(); card.style.backgroundColor = card.style.borderColor = ''; parts(card).forEach((n) => hide(n, '')) }

const size = (card) => { const s = getComputedStyle(card); return { w: card.offsetWidth, h: card.offsetHeight, r: [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomRightRadius, s.borderBottomLeftRadius].map(parseFloat) } }

/* All cards are measured first and drawn after that, so the page is laid out once and not once per card. */
export function draft(cards, wait, done) {
  const k = innerWidth < 700 ? 12 : 26 // how far the guides run past the corner
  const boxes = cards.map(size)
  cards.forEach((card, i) => sketch(card, boxes[i], k, wait(card, i) * 1000, () => done(card)))
}

function sketch(card, { w, h, r }, k, delay, done) {
  const [a, b, c, d] = r.map((v) => Math.min(v, h / 2))
  const R = Math.max(a, b, c, d), q = R * .29
  const x = b === R || c === R ? w - R : R, y = c === R || d === R ? h - R : R
  const [ex, ey] = [x > w / 2 ? w - q : q, y > h / 2 ? h - q : q]
  const svg = document.createElementNS(NS, 'svg')
  svg.setAttribute('class', 'draft'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('width', w); svg.setAttribute('height', h)
  svg.innerHTML = [`M${-k} .5H${w + k}`, `M${w + k} ${h - .5}H${-k}`, `M.5 ${-k}V${h + k}`, `M${w - .5} ${h + k}V${-k}`].map((p) => `<path class="dr-guide" pathLength="1" d="${p}"/>`).join('')
    + `<circle class="dr-guide" pathLength="1" cx="${x}" cy="${y}" r="${R}"/><path class="dr-size" pathLength="1" d="M${x} ${y}L${ex} ${ey}"/>`
    + `<g class="dr-note"><text x="${x}" y="${y + 15}">R${Math.round(R)}</text><rect x="${w / 2 - 20}" y="${h - 9}" width="40" height="18"/><text x="${w / 2}" y="${h + 4}">${w}</text></g>`
    + `<path class="dr-line" pathLength="1" d="M${a} .5H${w - b}A${b} ${b} 0 0 1 ${w - .5} ${b}V${h - c}A${c} ${c} 0 0 1 ${w - c} ${h - .5}H${d}A${d} ${d} 0 0 1 .5 ${h - d}V${a}A${a} ${a} 0 0 1 ${a} .5Z"/>`
  card.append(svg)
  const $ = (n) => svg.querySelectorAll(n)
  const ease = 'cubic-bezier(.45, 0, .55, 1)', off = { strokeDashoffset: 1 }, on = { strokeDashoffset: 0 }, gone = { opacity: 0 }
  svg.querySelectorAll('[pathLength]').forEach((n) => { n.style.strokeDasharray = 1 })
  play($('.dr-guide'), off, { to: on, delay, gap: 50, duration: 450, ease })
  play($('.dr-size'), off, { to: on, delay: delay + 400, duration: 250, ease })
  play($('.dr-note'), gone, { delay: delay + 500, duration: 200 })
  play($('.dr-line'), off, { to: on, delay: delay + 450, duration: 600, ease })
  svg.animate([{ opacity: 1 }, gone], { delay: delay + 1550, duration: 450, fill: 'forwards' })
  setTimeout(() => {
    if (!card.isConnected) return
    card.style.backgroundColor = ''
    parts(card).forEach((n) => hide(n, ''))
    play([card], { backgroundColor: 'transparent' }, { duration: 300, ease: 'linear' })
    play(parts(card), { opacity: 0, translate: '0 8px' }, { duration: 400, gap: 50 })
    done()
  }, delay + 950)
  setTimeout(() => { if (card.isConnected) clear(card) }, delay + 2010)
}
