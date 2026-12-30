import { useLayoutEffect } from 'react'
import { animate, stagger } from 'animejs'
import { EASE, play } from './play'
import { gsap, reduced, ScrollTrigger } from './scroll'
import { arrive } from './trip'
import { drawTimeline } from './timeline'
import { opening } from './opening'
import { DRAFT, clear, draft, prepare } from './draft'

// Everything that rises into place when it enters the screen. Items that arrive together are staggered.
const RISE = [
  '.about p', '.timeline', '.intro p', '.approach-head p', '.flow-strip', '.kinds > *', '.bar-link',
  '.works-list li', '.chart', '.bento-box', '.end-list li', '.end-main',
  '.bf-box', '.pick-why', '.try', '.qt-who', '.qt-deck', '.sheet-lead p', '.sheet-lead .tags', '.panel > header p', '.kop', '.pair article', '.did li', '.steps li', '.lists ol', '.block header', '.table', '.cells', '.v-track', '.v-options', '.v-notes', '.v-whole', '.v-pins', '.v-story', '.v-lines', '.v-legs', '.v-call', '.figs li', '.bars', '.journey', '.matrix', '.swatches', '.rk-grid > *', '.rk-join', '.rk-hub', '.rk-lane', '.rk-wide', '.rk-tones li', '.ci-silo', '.ci-chain', '.ci-loop', '.ci-versus', '.ci-stages', '.ci-flow', '.role', '.roles-cube', '.eco-stack', '.hh-field > li', '.hh-relay', '.bp-tools', '.hh-checks li',
].join()
const UNVEIL = '.portrait, .shot, .case-cover, .compare, .gallery img, .block-pic' // pictures: wiped open
const HEADS = 'main .words'

// The blocks of a chapter are filled in the way a sheet is drawn: rows one by one, lines traced, parts put in place.
function chapter(el) {
  const list = (q) => [...el.querySelectorAll(q)]
  const rows = el.matches('.table, .ci-versus') ? list('tbody tr') : el.matches('.cells, .v-track, .v-notes, .v-lines, .v-legs') ? list(':scope > li') : []
  const plan = list('.plan-row')
  if (plan.length) play(plan, { opacity: 0, translate: '0 8px' }, { delay: 150, gap: 140, duration: 420 })
  if (rows.length) play(rows, { opacity: 0, translate: '-16px 0' }, { gap: Math.min(70, 600 / rows.length), duration: 480 })
  if (el.matches('.swatches')) play(list('i'), { clipPath: 'inset(0% 100% 0% 0% round 8px)' }, { to: { clipPath: 'inset(0% 0% 0% 0% round 8px)' }, gap: 120, duration: 700, ease: EASE.soft })
  if (el.matches('.matrix')) play(list('b'), { scale: 0, opacity: 0 }, { delay: 200, gap: 110, duration: 520, ease: EASE.back })
  if (el.matches('.figs li')) play(list('img'), { clipPath: 'inset(0% 0% 100% 0% round 8px)' }, { to: { clipPath: 'inset(0% 0% 0% 0% round 8px)' }, duration: 800, ease: EASE.soft })
  if (el.matches('.rk-lane')) play(list('li'), { opacity: 0, translate: '-18px 0' }, { delay: 120, gap: 130, duration: 520 })
  const lines = list('.rk-line :is(path, rect, circle):not(.on, .f, .f-on, .dash, .dim, .txt, .ink, .ghost, .rk-part *, .body)')
  if (el.matches('.rk-grid > *') && lines.length) {
    const fills = list('.rk-line :is(.on, .f, .f-on, .txt, .ink)')
    // the browser runs this and hands the line back, so no line can stay hidden
    lines.forEach((n) => n.setAttribute('pathLength', 1))
    play(lines, { strokeDasharray: '1 1', strokeDashoffset: 1 }, { to: { strokeDasharray: '1 1', strokeDashoffset: 0 }, gap: Math.min(40, 700 / lines.length), duration: 700, ease: EASE.soft })
    if (fills.length) animate(fills, { opacity: [0, 1], delay: stagger(20, { start: 500 }), duration: 350, ease: 'out(2)' })
  }
  // the mark of Rakit is assembled from its five shapes
  const mark = el.matches('.rk-grid > *, .rk-wide, .rk-tones li') && !el.closest('.rk-wrong') ? list('svg > g:not([class])').find((g) => g.childElementCount === 5) : null
  if (mark) animate([...mark.children], { translateX: (_, i) => [[-70, -30, -20, 40, 70][i], 0], translateY: (_, i) => [[30, -60, 60, 50, -50][i], 0], opacity: [0, 1], delay: stagger(90, { start: 150 }), duration: 750, ease: 'out(4)' })
  const guides = el.matches('.rk-wide') ? list('.guide path') : []
  if (guides.length) animate(guides, { opacity: [0, 1], delay: stagger(60, { start: 700 }), duration: 300, ease: 'linear' })
  const tiles = list('.rk-pattern i, .rk-icons li')
  if (tiles.length) play(tiles, { scale: 0 }, { delay: 150, gap: 18, duration: 420, ease: EASE.back })
}

function detail(el) {
  // Anime.js: the small parts inside a card, in order
  const tags = el.querySelectorAll('.tags li')
  if (tags.length) play(tags, { opacity: 0, translate: '0 8px' }, { delay: 220, gap: 35, duration: 420 })
  const art = el.querySelector('.art')
  if (art) play([art], { clipPath: 'inset(0% 100% 0% 0%)' }, { to: { clipPath: 'inset(0% 0% 0% 0%)' }, delay: 150, duration: 900, ease: EASE.soft })
  if (el.matches('.kop')) play(el.querySelectorAll('dd'), { translate: '0 115%' }, { delay: 250, gap: 50, duration: 500 })
  if (el.matches('.timeline')) drawTimeline(el)
  chapter(el)
}

const spans = (el) => el.querySelectorAll('.word > span')
const words = (el) => { spans(el).forEach((n) => { n.style.translate = '' }); play(spans(el), { translate: '0 115%' }, { duration: 800, gap: 55, ease: EASE.strong }) }
const free = (n) => { n.style.opacity = n.style.clipPath = '' }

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
        const tl = gsap.timeline({ paused: !!opening, defaults: { ease: 'power4.out' } })
        tl.from(q('.word > span'), { yPercent: 115, duration: 1, stagger: .07 })
          .from(q('em'), { opacity: 0, filter: 'blur(12px)', duration: 1.1, ease: 'power2.out', clearProps: 'opacity,filter' }, .25)
          .from(q('.hero-copy > p, .hero-actions > *, .metrics-hero .metric'), { opacity: 0, y: 18, duration: .7, stagger: .08, clearProps: 'transform,opacity' }, .45)
          // the finished phone opens into its three stages
          .from(q('.hero-stack img:nth-child(1)'), { yPercent: -40, duration: 1.4, ease: 'power3.inOut', clearProps: 'transform' }, .2)
          .from(q('.hero-stack img:nth-child(3)'), { yPercent: 40, duration: 1.4, ease: 'power3.inOut', clearProps: 'transform' }, .2)
        opening?.then(() => { if (!gone) tl.play() })
      }

      const rise = [...el.querySelectorAll(RISE)].filter((n) => !seen(n))
      const veil = [...el.querySelectorAll(UNVEIL)].filter((n) => !seen(n))
      const cards = [...el.querySelectorAll(DRAFT)].filter((n) => !seen(n))
      const heads = [...el.querySelectorAll(HEADS)].filter((n) => !hero?.contains(n) && !seen(n))
      prepare(cards)
      rise.forEach((n) => { n.style.opacity = 0 })
      veil.forEach((n) => { n.style.opacity = 0 })
      heads.forEach((n) => spans(n).forEach((w) => { w.style.translate = '0 115%' }))
      ;[...rise, ...veil, ...cards, ...heads].forEach((n) => pending.add(n))

      io = new IntersectionObserver((entries) => {
        const now = entries.filter((e) => e.isIntersecting).map((e) => e.target)
        if (!now.length) return
        now.forEach((n) => { io.unobserve(n); pending.delete(n) })
        ctx.add(() => {
          now.filter((n) => n.matches('.words')).forEach(words)
          const up = now.filter((n) => n.matches(RISE))
          up.forEach(free)
          play(up, { opacity: 0, translate: '0 28px' }, { duration: 800, gap: Math.min(80, 500 / up.length) })
          up.forEach(detail)
          draft(now.filter((n) => n.matches(DRAFT)), (n, i) => (hero?.contains(n) ? .5 : 0) + i * .14, detail)
          const pics = now.filter((n) => n.matches(UNVEIL))
          pics.forEach(free)
          play(pics, { opacity: 0, clipPath: 'inset(12% 6% 12% 6% round 24px)' }, { to: { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)' }, duration: 1000, gap: 100, ease: EASE.both })
        })
      }, { rootMargin: '0px 0px -7% 0px' })
      const watch = () => { if (!gone) pending.forEach((n) => io.observe(n)) }
      const wait = trip?.wait ?? opening
      if (wait) wait.then(watch); else watch()
    }, el)

    let t
    const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 200) })
    ro.observe(el)
    // printing shows the whole page
    const show = () => { pending.forEach((n) => { if (n.matches(DRAFT)) clear(n); gsap.set([n, ...n.querySelectorAll('.word > span')], { clearProps: 'all' }) }); pending.clear() }
    addEventListener('beforeprint', show)
    return () => { gone = true; clearTimeout(t); ro.disconnect(); io?.disconnect(); removeEventListener('beforeprint', show); pending.forEach((n) => { free(n); if (n.matches(DRAFT)) clear(n); spans(n).forEach((w) => { w.style.translate = '' }) }); ctx.revert() }
  }, [root, pathname])
}
