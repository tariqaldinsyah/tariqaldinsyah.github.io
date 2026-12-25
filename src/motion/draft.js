import { gsap } from './scroll'

/* Cards that are drafted before they are filled in: guide lines, radius, width, outline, then the content. */
export const DRAFT = ['.metrics-hero .metric', '.awards li', '.approach .card', '.impact li', '.highlights li', '.skills .card', '.case .metric'].join()

const NS = 'http://www.w3.org/2000/svg'
const parts = (card) => [...card.children].filter((n) => n.tagName !== 'svg')

export function prepare(cards) {
  cards.forEach((c) => { gsap.set(c, { backgroundColor: 'transparent', borderColor: 'transparent' }); gsap.set(parts(c), { opacity: 0 }) })
}
export function clear(card) { card.querySelector(':scope > .draft')?.remove(); gsap.set([card, ...parts(card)], { clearProps: 'backgroundColor,borderColor,opacity,transform' }) }

export function draft(card, delay, done) {
  const s = getComputedStyle(card), w = card.offsetWidth, h = card.offsetHeight
  const k = innerWidth < 700 ? 12 : 26 // how far the guides run past the corner
  const [a, b, c, d] = [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomRightRadius, s.borderBottomLeftRadius].map((v) => Math.min(parseFloat(v), h / 2))
  const R = Math.max(a, b, c, d), q = R * .29
  const x = b === R || c === R ? w - R : R, y = c === R || d === R ? h - R : R
  const [ex, ey] = [x > w / 2 ? w - q : q, y > h / 2 ? h - q : q]
  const svg = document.createElementNS(NS, 'svg')
  svg.setAttribute('class', 'draft'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('width', w); svg.setAttribute('height', h)
  svg.innerHTML = [`M${-k} .5H${w + k}`, `M${w + k} ${h - .5}H${-k}`, `M.5 ${-k}V${h + k}`, `M${w - .5} ${h + k}V${-k}`].map((p) => `<path class="dr-guide" pathLength="1" d="${p}"/>`).join('')
    + `<circle class="dr-guide" pathLength="1" cx="${x}" cy="${y}" r="${R}"/><path class="dr-size" pathLength="1" d="M${x} ${y}L${ex} ${ey}"/>`
    + `<g class="dr-note"><text x="${x}" y="${y + 15}">R${Math.round(R)}</text><rect x="${w / 2 - 20}" y="${h - 9}" width="40" height="18"/><text x="${w / 2}" y="${h + 4}">${w}</text></g>`
    + `<path class="dr-line" pathLength="1" d="M${a} .5H${w - b}A${b} ${b} 0 0 1 ${w - .5} ${b}V${h - c}A${c} ${c} 0 0 1 ${w - c} ${h - .5}H${d}A${d} ${d} 0 0 1 .5 ${h - d}V${a}A${a} ${a} 0 0 1 ${a} .5Z"/>`
  const keep = card.style.backgroundColor
  card.style.backgroundColor = ''
  const fill = getComputedStyle(card).backgroundColor
  card.style.backgroundColor = keep
  card.append(svg)
  const $ = (n) => svg.querySelectorAll(n)
  gsap.set($('[pathLength]'), { strokeDasharray: 1, strokeDashoffset: 1 }); gsap.set($('.dr-note'), { opacity: 0 })
  return gsap.timeline({ delay, onComplete: () => clear(card) })
    .to($('.dr-guide'), { strokeDashoffset: 0, duration: .45, stagger: .05, ease: 'power2.inOut' }, 0)
    .to($('.dr-size'), { strokeDashoffset: 0, duration: .25, ease: 'power2.out' }, .4)
    .to($('.dr-note'), { opacity: 1, duration: .2 }, .5)
    .to($('.dr-line'), { strokeDashoffset: 0, duration: .6, ease: 'power2.inOut' }, .45)
    .fromTo(card, { backgroundColor: fill.replace('rgb(', 'rgba(').replace(')', ', 0)') }, { backgroundColor: fill, immediateRender: false, duration: .3, ease: 'none' }, .95)
    .fromTo(parts(card), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .4, stagger: .05, ease: 'power3.out' }, 1)
    .call(done, null, 1)
    .to($('.dr-guide, .dr-size, .dr-note'), { opacity: 0, duration: .4 }, 1.55)
    .to($('.dr-line'), { opacity: 0, duration: .4 }, 1.6)
}
