import { gsap, ScrollTrigger } from './scroll'

/* Education: a plotter head draws the line year by year. A dot is set where each school starts,
   and longer schools take longer to draw. Side by side it plays once; stacked on a phone it follows the scroll. */
export function drawTimeline(ol) {
  const items = [...ol.children], n = items.length
  const span = items.map((li) => li.querySelector('.year').textContent.match(/\d{4}/g).map(Number))
  const pen = document.createElement('span')
  pen.className = 'plotter'; pen.setAttribute('aria-hidden', 'true'); pen.innerHTML = '<i></i>'
  items[0].append(pen)
  const tag = pen.firstChild
  const stacked = () => items[1].offsetLeft === items[0].offsetLeft

  // where the head is, read from the layout so that it stays right after a resize
  const at = { v: 0 }
  let geo
  const measure = () => {
    const o = items[0], col = stacked()
    geo = items.map((li) => { const s = getComputedStyle(li, '::after'); return { col, x: li.offsetLeft - o.offsetLeft, y: li.offsetTop - o.offsetTop, len: parseFloat(col ? s.height : s.width) || 0 } })
  }
  const put = () => {
    const i = Math.min(Math.floor(at.v), n - 1), p = at.v - i, { col, x, y, len } = geo[i]
    const run = i < n - 1 ? 12 + 12 * Math.min(1, p * 6) + len * p + 12 * Math.max(0, p * 6 - 5) : 12
    pen.style.transform = `translate(${x + (col ? 12 : run)}px, ${y + (col ? run : 12)}px)`
    tag.textContent = Math.round(span[i][0] + ((i < n - 1 ? span[i + 1][0] : span[i][0]) - span[i][0]) * p)
  }

  gsap.set(items, { '--dot': 0, '--draw': 0 })
  const text = items.map((li) => li.querySelectorAll('.year, h3, p'))
  gsap.set(text.flatMap((t) => [...t]), { opacity: 0, y: 10 })
  const tl = gsap.timeline({ paused: true, onUpdate: put })
  tl.fromTo(pen, { opacity: 0 }, { opacity: 1, duration: .2 }, 0)
  let t = .1
  items.forEach((li, i) => {
    tl.to(li, { '--dot': 1, duration: .4, ease: 'back.out(2.4)' }, t)
      .to(text[i], { opacity: 1, y: 0, duration: .45, stagger: .07, ease: 'power3.out' }, t + .05)
    if (i === n - 1) return
    const d = .28 + .07 * (span[i + 1][0] - span[i][0])
    tl.to(li, { '--draw': 1, duration: d, ease: 'none' }, t + .08).to(at, { v: i + 1, duration: d, ease: 'none' }, t + .08)
    t += d + .08
  })
  tl.to(pen, { opacity: 0, duration: .3 }, t + .5)
  measure(); put()
  const ro = new ResizeObserver(() => { if (!ol.isConnected) return ro.disconnect(); measure(); put() })
  ro.observe(ol)

  const finish = () => { tl.scrollTrigger?.kill(); tl.progress(1) }
  addEventListener('beforeprint', finish, { once: true })
  if (stacked()) ScrollTrigger.create({ trigger: ol, start: 'top 78%', end: 'bottom 72%', scrub: .4, animation: tl })
  else ScrollTrigger.create({ trigger: ol, start: 'top 76%', once: true, onEnter: () => tl.play() })
}
