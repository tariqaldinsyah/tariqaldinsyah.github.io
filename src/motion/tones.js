const TURN = ['blue', 'white', 'dark']

/* Colors of a project page. A color stays until its part of the page fills the screen, and only then the next one starts,
   so short sections share a color with the ones around them. */
export function setTones(main) {
  const page = main.querySelector('.case'), wrap = page?.firstElementChild
  if (!wrap) return
  const items = [...wrap.children].filter((n) => !n.matches('header, .bar-link')), head = wrap.querySelector(':scope > header')
  items.forEach((n) => { delete n.dataset.end; n.style.removeProperty('--fill') }); page.style.removeProperty('--fill')
  if (!items.length) return
  const full = innerHeight - parseFloat(getComputedStyle(main).getPropertyValue('--bar')), ends = (n) => n.matches('.panel, .chapter, .ex-track')
  const tall = items.map((n) => { const s = getComputedStyle(n); return n.offsetHeight - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom) + 80 })
  let left = tall.reduce((a, b) => a + b, 0) + (wrap.querySelector(':scope > .bar-link') ? 160 : 40), seen = (head?.offsetHeight ?? 0) + 40, turn = 0
  items.forEach((n, i) => {
    seen += tall[i]; left -= tall[i]
    n.dataset.tone = TURN[turn % 3]
    // a part that is only a little too short gets the rest as room below it
    if (seen >= full * .82 && left >= full * .82 && ends(n)) { n.dataset.end = ''; n.style.setProperty('--fill', `${Math.max(0, full - seen)}px`); if (left < full) page.style.setProperty('--fill', `${full - left}px`); turn += 1; seen = 0 }
  })
  if (head) head.dataset.tone = 'blue'
  page.dataset.tone = TURN[turn % 3]
}
