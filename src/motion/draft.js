/* Cards that are built from pixels: small squares cover the card and clear away from the top left. */
export const DRAFT = ['.impact li', '.case .metric'].join()

const S = 16, TIME = 650
const parts = (card) => [...card.children].filter((n) => n.tagName !== 'CANVAS')

const hide = (n, v) => { n.style.opacity = v }

export function prepare(cards) {
  cards.forEach((c) => { c.style.backgroundColor = c.style.borderColor = 'transparent'; parts(c).forEach((n) => hide(n, 0)) })
}
export function clear(card) { card.querySelector(':scope > .draft')?.remove(); card.style.backgroundColor = card.style.borderColor = ''; parts(card).forEach((n) => hide(n, '')) }

/* All cards are measured first and covered after that, so the page is laid out once and not once per card. */
export function draft(cards, wait, done) {
  const boxes = cards.map((c) => ({ w: c.offsetWidth, h: c.offsetHeight, paper: getComputedStyle(c).getPropertyValue('--b') }))
  cards.forEach((card, i) => build(card, boxes[i], wait(card, i) * 1000, () => done(card)))
}

function build(card, { w, h, paper }, delay, done) {
  setTimeout(() => {
    if (!card.isConnected) return
    const cv = document.createElement('canvas'), g = cv.getContext('2d')
    cv.className = 'draft'; cv.setAttribute('aria-hidden', 'true'); cv.width = w; cv.height = h
    g.fillStyle = `rgb(${paper})`; g.fillRect(0, 0, w, h)
    const cells = []
    for (let y = 0; y < h; y += S) for (let x = 0; x < w; x += S) cells.push([x, y, (x / w + y / h) * .3 + Math.random() * .4])
    cells.sort((a, b) => a[2] - b[2])
    clear(card); card.append(cv); done()
    let k = 0, t0
    const step = (t) => {
      const p = (t - (t0 ??= t)) / TIME
      for (; k < cells.length && cells[k][2] <= p; k++) g.clearRect(cells[k][0], cells[k][1], S, S)
      if (p < 1 && cv.isConnected) requestAnimationFrame(step); else cv.remove()
    }
    requestAnimationFrame(step)
  }, delay)
}
