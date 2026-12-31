import { reduced } from './scroll'

const ROWS = 6, ACCENT = '#6fe3ff'
/* the same picture on every visit */
const seeded = (n) => () => { n = (n * 1103515245 + 12345) % 2147483648; return n / 2147483648 }
const clamp = (n) => Math.min(1, Math.max(0, n))
const tone = (el) => getComputedStyle(el).getPropertyValue('--b').trim()

/* Where two sections with a different color meet, squares in the color of the next section fill up while you scroll,
   the lowest row first. A few flash in the accent on the way. Nothing is drawn where the color stays the same. */
export function pixelEdges(main) {
  if (reduced() || document.documentElement.hasAttribute('data-still')) return () => {}
  const foot = main.parentElement.querySelector('.footer'), home = main.querySelector('#work')
  const list = home ? [main.querySelector('.hero'), ...main.querySelectorAll('.band')] : [...main.querySelectorAll('.case > .wrap > *')]
  if (foot) list.push(foot)
  const edges = []
  list.forEach((to, i) => {
    const from = list[i - 1]
    if (!from || tone(from) === tone(to)) return
    const over = home === to && from.matches('.hero')
    if (over && !to.closest('.track[data-on]')) return
    const host = over ? to : to === foot && !home ? main.querySelector('.case') : from
    if (!over && !host.matches('.band, .case, [data-end]')) return
    const c = document.createElement('canvas')
    c.className = over ? 'pixels pixels-over' : 'pixels'
    c.setAttribute('aria-hidden', 'true')
    host.append(c)
    edges.push({ c, over, host, color: `rgb(${tone(to).replace(/ /g, ', ')})`, i, last: -1 })
  })
  if (!edges.length) return () => {}
  const place = (e) => {
    const m = main.getBoundingClientRect(), h = e.host.getBoundingClientRect(), cell = e.c.offsetHeight / ROWS
    if (!cell || !m.width) return // the page is just leaving
    e.c.style.left = `${m.left - h.left}px`; e.c.style.width = `${m.width}px`
    const cols = Math.round(m.width / cell), rnd = seeded(7 + e.i * 31), dpr = Math.min(2, devicePixelRatio)
    e.c.width = Math.round(m.width * dpr); e.c.height = Math.round(e.c.offsetHeight * dpr); e.sx = e.c.width / cols; e.sy = e.c.height / ROWS; e.last = -1
    e.cells = Array.from({ length: cols * ROWS }, (_, n) => {
      const y = Math.floor(n / cols), a = rnd(), b = rnd()
      return { x: n % cols, y, at: ((ROWS - 1 - y) * .1 + a * .4), accent: b < .08 }
    })
  }
  const draw = (e) => {
    const r = e.c.getBoundingClientRect()
    if (!e.cells || r.bottom < -40 || r.top > innerHeight + 40) return
    // starts when the squares come into view, done when they reach the upper part of the screen
    const p = clamp((innerHeight - r.top - r.height * .4) / (innerHeight * (e.over ? .8 : .62)))
    if (Math.abs(p - e.last) < .002) return
    e.last = p
    const g = e.c.getContext('2d'), { sx, sy } = e
    g.clearRect(0, 0, e.c.width, e.c.height)
    for (const q of e.cells) {
      const a = clamp((p - q.at) / .06)
      if (!a) continue
      const x = Math.floor(q.x * sx), y = Math.floor(q.y * sy), w = Math.floor((q.x + 1) * sx) - x, h = Math.floor((q.y + 1) * sy) - y
      const f = q.accent ? clamp((p - q.at - .14) / .06) : 1
      if (f < 1) { g.globalAlpha = a; g.fillStyle = ACCENT; g.fillRect(x, y, w, h) }
      if (f) { g.globalAlpha = a * f; g.fillStyle = e.color; g.fillRect(x, y, w, h) }
    }
    g.globalAlpha = 1
  }
  let raf = 0
  const all = () => { raf = 0; edges.forEach(draw) }
  const queue = () => { raf ||= requestAnimationFrame(all) }
  const fit = () => { edges.forEach(place); queue() }
  fit()
  const ro = new ResizeObserver(fit); ro.observe(main)
  addEventListener('scroll', queue, { passive: true })
  return () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('scroll', queue); edges.forEach((e) => e.c.remove()) }
}

/* A new theme: squares in its color fill the screen, the page changes behind them, and they leave again in the same order. */
let busy = false
export function pixelTheme(color, change) {
  if (busy) return
  busy = true
  const c = document.createElement('canvas'), cell = Math.max(18, Math.round(innerWidth / 64)), cols = Math.ceil(innerWidth / cell), rows = Math.ceil(innerHeight / cell)
  c.className = 'pixels-page'; c.width = innerWidth; c.height = innerHeight; c.setAttribute('aria-hidden', 'true')
  document.body.append(c)
  const g = c.getContext('2d'), rnd = seeded(91), cells = Array.from({ length: cols * rows }, (_, n) => ({ x: (n % cols) * cell, y: Math.floor(n / cols) * cell, at: (Math.floor(n / cols) / rows) * .4 + rnd() * .45, accent: rnd() < .04 }))
  const IN = 420, OUT = 460
  let t0 = performance.now(), out = false
  const step = (now) => {
    const p = clamp((now - t0) / (out ? OUT : IN))
    g.clearRect(0, 0, c.width, c.height)
    for (const q of cells) {
      const a = clamp((p - q.at) / .15), v = out ? 1 - a : a
      if (!v) continue
      g.globalAlpha = v; g.fillStyle = q.accent && a < 1 ? ACCENT : color; g.fillRect(q.x, q.y, cell, cell)
    }
    if (p < 1) return requestAnimationFrame(step)
    if (out) { c.remove(); busy = false; return }
    change(); out = true
    requestAnimationFrame(() => requestAnimationFrame((n) => { t0 = n; step(n) }))
  }
  requestAnimationFrame(step)
}
