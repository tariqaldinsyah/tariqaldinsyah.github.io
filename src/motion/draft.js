import { play } from './play'

/* Cards that are drafted before they are filled in: the outline is drawn, then the content. */
export const DRAFT = ['.metrics-hero .metric', '.awards li', '.approach .card', '.impact li', '.case .metric'].join()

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
  const boxes = cards.map(size)
  cards.forEach((card, i) => sketch(card, boxes[i], wait(card, i) * 1000, () => done(card)))
}

function sketch(card, { w, h, r }, delay, done) {
  const [a, b, c, d] = r.map((v) => Math.min(v, h / 2))
  const svg = document.createElementNS(NS, 'svg')
  svg.setAttribute('class', 'draft'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('width', w); svg.setAttribute('height', h)
  svg.innerHTML = `<path class="dr-line" pathLength="1" d="M${a} .5H${w - b}A${b} ${b} 0 0 1 ${w - .5} ${b}V${h - c}A${c} ${c} 0 0 1 ${w - c} ${h - .5}H${d}A${d} ${d} 0 0 1 .5 ${h - d}V${a}A${a} ${a} 0 0 1 ${a} .5Z"/>`
  card.append(svg)
  const line = svg.firstChild
  line.style.strokeDasharray = 1
  play([line], { strokeDashoffset: 1 }, { to: { strokeDashoffset: 0 }, delay, duration: 700, ease: 'cubic-bezier(.45, 0, .55, 1)' })
  svg.animate([{ opacity: 1 }, { opacity: 0 }], { delay: delay + 850, duration: 400, fill: 'forwards' })
  setTimeout(() => {
    if (!card.isConnected) return
    card.style.backgroundColor = ''
    parts(card).forEach((n) => hide(n, ''))
    play([card], { backgroundColor: 'transparent' }, { duration: 300, ease: 'linear' })
    play(parts(card), { opacity: 0, translate: '0 8px' }, { duration: 400, gap: 50 })
    done()
  }, delay + 420)
  setTimeout(() => { if (card.isConnected) clear(card) }, delay + 1270)
}
