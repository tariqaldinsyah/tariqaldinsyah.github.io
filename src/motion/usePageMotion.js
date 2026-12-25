import { useLayoutEffect } from 'react'
import { animate, stagger, svg } from 'animejs'
import { gsap, reduced, ScrollTrigger } from './scroll'
import { arrive } from './trip'
import { drawTimeline } from './timeline'
import { DRAFT, clear, draft, prepare } from './draft'

// Everything that rises into place when it enters the screen. Items that arrive together are staggered.
const RISE = [
  '.about p', '.timeline', '.intro p', '.built li', '.approach-head p', '.workflow', '.bar-link',
  '.work-head', '.charts-head p', '.chart', '.presence li', '.cta',
  '.sheet-lead p', '.sheet-foot .tags', '.panel > header p', '.kop', '.pair article', '.did li', '.steps li', '.lists ol', '.block header', '.table', '.rows', '.figs li', '.bars', '.journey', '.matrix', '.swatches', '.rk-grid > *', '.rk-join', '.rk-hub', '.rk-lane', '.rk-wide', '.rk-tones li', '.role', '.roles-cube', '.eco-stack',
].join()
const UNVEIL = '.portrait, .shot, .case-cover, .compare, .gallery img, .block-pic' // pictures: wiped open
const HEADS = 'main .words'

// The blocks of a chapter are filled in the way a sheet is drawn: rows one by one, lines traced, parts put in place.
function chapter(el) {
  const list = (q) => [...el.querySelectorAll(q)]
  const rows = el.matches('.table') ? list('tbody tr') : el.matches('.rows') ? list('li') : []
  if (rows.length) animate(rows, { opacity: [0, 1], translateX: [-16, 0], delay: stagger(Math.min(70, 600 / rows.length)), duration: 480, ease: 'out(3)' })
  if (el.matches('.swatches')) animate(list('i'), { clipPath: ['inset(0% 100% 0% 0% round 8px)', 'inset(0% 0% 0% 0% round 8px)'], delay: stagger(120), duration: 700, ease: 'inOut(3)' })
  if (el.matches('.matrix')) animate(list('b'), { scale: [0, 1], opacity: [0, 1], delay: stagger(110, { start: 200 }), duration: 520, ease: 'outBack(1.8)' })
  if (el.matches('.figs li')) animate(list('img'), { clipPath: ['inset(0% 0% 100% 0% round 8px)', 'inset(0% 0% 0% 0% round 8px)'], duration: 800, ease: 'inOut(3)' })
  if (el.matches('.rk-lane')) animate(list('li'), { opacity: [0, 1], translateX: [-18, 0], delay: stagger(130, { start: 120 }), duration: 520, ease: 'out(4)' })
  const lines = list('.rk-line :is(path, rect, circle):not(.on, .f, .f-on, .dash, .dim, .txt, .ink, .ghost, .rk-part *, .body)')
  if (el.matches('.rk-grid > *') && lines.length) {
    const fills = list('.rk-line :is(.on, .f, .f-on, .txt, .ink)')
    const run = animate(svg.createDrawable(lines), { draw: ['0 0', '0 1'], delay: stagger(Math.min(40, 700 / lines.length)), duration: 700, ease: 'inOut(3)' })
    run.then(() => run.revert())
    if (fills.length) animate(fills, { opacity: [0, 1], delay: stagger(20, { start: 500 }), duration: 350, ease: 'out(2)' })
  }
  // the mark of Rakit is assembled from its five shapes
  const mark = el.matches('.rk-grid > *, .rk-wide, .rk-tones li') && !el.closest('.rk-wrong') ? list('svg > g:not([class])').find((g) => g.childElementCount === 5) : null
  if (mark) animate([...mark.children], { translateX: (_, i) => [[-70, -30, -20, 40, 70][i], 0], translateY: (_, i) => [[30, -60, 60, 50, -50][i], 0], opacity: [0, 1], delay: stagger(90, { start: 150 }), duration: 750, ease: 'out(4)' })
  const guides = el.matches('.rk-wide') ? list('.guide path') : []
  if (guides.length) animate(guides, { opacity: [0, 1], delay: stagger(60, { start: 700 }), duration: 300, ease: 'linear' })
  const tiles = list('.rk-pattern i, .rk-icons li')
  if (tiles.length) animate(tiles, { scale: [0, 1], delay: stagger(18, { start: 150 }), duration: 420, ease: 'outBack(1.4)' })
}

function detail(el) {
  // Anime.js: the small parts inside a card, in order
  const tags = el.querySelectorAll('.tags li')
  if (tags.length) animate(tags, { opacity: [0, 1], translateY: [8, 0], delay: stagger(35, { start: 220 }), duration: 420, ease: 'out(3)' })
  const art = el.querySelector('.art')
  if (art) animate(art, { clipPath: ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)'], delay: 150, duration: 900, ease: 'inOut(3)' })
  const steps = el.querySelectorAll('.workflow-step, .workflow-caret')
  if (steps.length) animate(steps, { opacity: [0, 1], translateX: [-14, 0], delay: stagger(90, { start: 200 }), duration: 520, ease: 'out(4)' })
  if (el.matches('.kop')) gsap.from(el.querySelectorAll('dd'), { yPercent: 115, duration: .5, stagger: .05, delay: .25, ease: 'power3.out', clearProps: 'transform' })
  if (el.matches('.timeline')) drawTimeline(el)
  chapter(el)
}

const words = (el) => gsap.fromTo(el.querySelectorAll('.word > span'), { yPercent: 115 }, { yPercent: 0, duration: .8, stagger: .055, ease: 'power4.out', clearProps: 'transform' })

export function usePageMotion(root, pathname) {
  useLayoutEffect(() => {
    if (reduced()) return
    const el = root.current
    const hero = el.querySelector('.hero')
    const trip = arrive(el, pathname)
    // coming back: everything down to the bottom of the screen has been seen already
    const seen = trip?.skip === 'seen' ? (n) => n.getBoundingClientRect().top < innerHeight : (n) => trip?.skip.includes(n)
    let gone = false
    const pending = new Set()
    let io
    const ctx = gsap.context(() => {
      if (hero && !trip) {
        const q = gsap.utils.selector(hero)
        gsap.timeline({ defaults: { ease: 'power4.out' } })
          .from(q('.word > span'), { yPercent: 115, duration: 1, stagger: .07 })
          .from(q('em'), { opacity: 0, filter: 'blur(12px)', duration: 1.1, ease: 'power2.out', clearProps: 'opacity,filter' }, .25)
          .from(q('.hero-copy > p, .hero-actions > *'), { opacity: 0, y: 18, duration: .7, stagger: .08, clearProps: 'transform,opacity' }, .45)
      }

      const rise = [...el.querySelectorAll(RISE)].filter((n) => !seen(n))
      const veil = [...el.querySelectorAll(UNVEIL)].filter((n) => !seen(n))
      const cards = [...el.querySelectorAll(DRAFT)].filter((n) => !seen(n))
      const heads = [...el.querySelectorAll(HEADS)].filter((n) => !hero?.contains(n) && !seen(n))
      prepare(cards)
      gsap.set(rise, { opacity: 0, y: 28 })
      gsap.set(veil, { opacity: 0, clipPath: 'inset(12% 6% 12% 6% round 24px)' })
      heads.forEach((n) => gsap.set(n.querySelectorAll('.word > span'), { yPercent: 115 }))
      ;[...rise, ...veil, ...cards, ...heads].forEach((n) => pending.add(n))

      io = new IntersectionObserver((entries) => {
        const now = entries.filter((e) => e.isIntersecting).map((e) => e.target)
        if (!now.length) return
        now.forEach((n) => { io.unobserve(n); pending.delete(n) })
        ctx.add(() => {
          now.filter((n) => n.matches('.words')).forEach(words)
          const up = now.filter((n) => n.matches(RISE))
          if (up.length) gsap.to(up, { opacity: 1, y: 0, duration: .8, stagger: Math.min(.08, .5 / up.length), ease: 'power3.out', clearProps: 'transform,opacity' })
          up.forEach(detail)
          now.filter((n) => n.matches(DRAFT)).forEach((n, i) => draft(n, (hero?.contains(n) ? .5 : 0) + i * .14, () => detail(n)))
          const pics = now.filter((n) => n.matches(UNVEIL))
          if (pics.length) gsap.to(pics, { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1, stagger: .1, ease: 'power3.inOut', clearProps: 'clipPath,opacity' })
        })
      }, { rootMargin: '0px 0px -7% 0px' })
      const watch = () => { if (!gone) pending.forEach((n) => io.observe(n)) }
      if (trip?.wait) trip.wait.then(watch); else watch()

      // Selected Work: each card pins, and steps back as the next one slides over it.
      gsap.matchMedia().add('(min-width: 1000px) and (min-height: 700px)', () => {
        const cards = gsap.utils.toArray(el.querySelectorAll('.work-card'))
        cards.slice(0, -1).forEach((c, i) => gsap.to(c, { scale: .94, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 120px', scrub: true } }))
      })
    }, el)

    let t
    const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 200) })
    ro.observe(el)
    // printing shows the whole page
    const show = () => { pending.forEach((n) => { if (n.matches(DRAFT)) clear(n); gsap.set([n, ...n.querySelectorAll('.word > span')], { clearProps: 'all' }) }); pending.clear() }
    addEventListener('beforeprint', show)
    return () => { gone = true; clearTimeout(t); ro.disconnect(); io?.disconnect(); removeEventListener('beforeprint', show); ctx.revert() }
  }, [root, pathname])
}
