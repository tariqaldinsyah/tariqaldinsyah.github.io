import { gsap, reduced, ScrollTrigger } from './scroll'

/* Card to page. The Selected Work card grows into the case study: its surface becomes the page, its name becomes the
   title and its pictures settle into the cover. Going back plays the same move the other way.
   Everything happens on a copy above the page, so the real layout is never touched. */
let live = null // the move in progress
let origin = null // { id, y }: the card the visitor came from
let left = null // what the case study looked like when it was closed
let popped = false

const rect = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height } }
const place = (el, r) => gsap.set(el, { left: r.x, top: r.y, width: r.w, height: r.h })
const make = (cls, parent) => { const n = document.createElement('div'); n.className = cls; parent.append(n); return n }
const surface = () => { const p = rect(document.querySelector('.page')); return { x: p.x, y: 72, w: p.w, h: innerHeight - 72 } }
const cut = (s, r, round) => `inset(${r.y - s.y}px ${s.x + s.w - r.x - r.w}px ${s.y + s.h - r.y - r.h}px ${r.x - s.x}px round ${round})`

// The row of pictures, or only the first one where they are stacked.
function pictures(card) { const r = rect(card.querySelector('.image-row')); return r.h > r.w ? rect(card.querySelector('.shot')) : r }

// A line of text at its final size, moved and scaled from wherever it starts.
function title(parent, text, head) {
  const s = getComputedStyle(head), n = make('trip-title', parent)
  n.textContent = text
  Object.assign(n.style, { font: `${s.fontWeight} ${s.fontSize}/${s.lineHeight} ${s.fontFamily}`, letterSpacing: s.letterSpacing })
  return n
}
const headBox = (h1) => { const r = rect(h1), s = getComputedStyle(h1); return { x: r.x, y: r.y, size: parseFloat(s.fontSize), line: parseFloat(s.lineHeight) } }
const fit = (from, to) => { const k = from.size / to.size; return { x: from.x, y: from.y + from.line / 2 - to.line * k / 2, scale: k } }

const isOpen = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey

export function preload(src) { const i = new Image(); i.src = src }

export function openCard(e, { id, src, go, card = e.currentTarget }) {
  if (reduced() || live || !isOpen(e) || e.defaultPrevented) return
  e.preventDefault()
  const s = surface(), r = rect(card), strong = card.querySelector('.work-head strong'), row = pictures(card)
  const layer = make('trip', document.body)
  const back = make('trip-back', layer), sheet = make('trip-sheet', layer)
  place(back, s); place(sheet, s)
  const radius = getComputedStyle(card).borderRadius
  const copy = make('trip-copy', layer)
  // the copy keeps the container the card is styled by
  Object.assign(copy.style, { left: `${s.x}px`, top: `${s.y}px`, width: `${s.w}px`, height: `${s.h}px` })
  copy.style.setProperty('--R', getComputedStyle(card).getPropertyValue('--R'))
  const clone = card.cloneNode(true)
  clone.removeAttribute('href'); clone.setAttribute('aria-hidden', 'true')
  Object.assign(clone.style, { position: 'absolute', margin: 0, left: `${r.x - s.x}px`, top: `${r.y - s.y}px`, width: `${card.offsetWidth}px`, height: `${card.offsetHeight}px`, transformOrigin: '0 0', transform: `scale(${r.w / card.offsetWidth})` })
  copy.append(clone)
  const pic = document.createElement('img'); pic.className = 'trip-pic'; pic.src = src; pic.alt = ''; layer.append(pic)
  const ss = getComputedStyle(strong), sr = rect(strong)
  live = { id, layer, back, sheet, copy, clone, pic, s, r, row, radius, name: { x: sr.x, y: sr.y, size: parseFloat(ss.fontSize) * r.w / card.offsetWidth, line: parseFloat(ss.lineHeight) * r.w / card.offsetWidth }, text: strong.textContent }
  origin = { id, y: scrollY }
  gsap.set(sheet, { clipPath: cut(s, r, radius) }); place(pic, row); gsap.set(pic, { opacity: 0, borderRadius: 8 })
  // the rest of the page steps back, the pictures of the card become one
  gsap.timeline({ onComplete: go })
    .to(back, { opacity: 1, duration: .28, ease: 'power2.out' }, 0)
    .to(pic, { opacity: 1, duration: .28, ease: 'power2.out' }, 0)
    .to(clone.querySelectorAll('.shot'), { opacity: 0, duration: .28, ease: 'power2.out' }, .05)
  live.guard = setTimeout(() => { if (live) finish() }, 3000)
}

function finish() { clearTimeout(live?.guard); live?.layer.remove(); live?.done?.(); live = null }

/* Called while the new page is laid out. Returns the entrances to skip and a way to wait for the move. */
export function arrive(root, pathname) {
  const m = live
  if (m && !m.back2 && pathname === `/projects/${m.id}`) {
    const h1 = root.querySelector('.case-head h1'), cover = root.querySelector('.case-cover'), img = cover?.querySelector('img')
    const name = title(m.layer, m.text, h1), to = headBox(h1), from = fit(m.name, to)
    const goal = img ? rect(img) : null
    gsap.set(name, { transformOrigin: '0 0', ...from })
    m.clone.querySelector('.work-head strong').style.visibility = 'hidden'
    const start = new Promise((ok) => { m.done = ok })
    const o = { ease: 'power3.inOut', duration: .8 }
    gsap.timeline({ onComplete: finish })
      .to(m.clone, { opacity: 0, duration: .25, ease: 'power2.out' }, 0)
      .to(m.sheet, { clipPath: 'inset(0px 0px 0px 0px round 0px)', ...o }, 0)
      .to(name, { x: to.x, y: to.y, scale: 1, ...o }, 0)
      .to(m.pic, goal ? { left: goal.x, top: goal.y, width: goal.w, height: goal.h, borderRadius: getComputedStyle(img).borderRadius, ...o } : { opacity: 0, duration: .3 }, 0)
      .call(() => m.done(), null, .68)
      .to(m.layer, { opacity: 0, duration: .22, ease: 'none' }, .82)
    return { wait: start, skip: [h1.querySelector('.words'), cover] }
  }
  if (pathname === '/' && left && performance.now() - left.at < 500 && origin?.id === left.id && popped) return comeBack(root)
  left = null
  return null
}

/* Remember where title and cover were at the moment the case study closes. */
export function closing(id, node) {
  const h1 = node.querySelector('.case-head h1'), img = node.querySelector('.case-cover img')
  if (!h1) return
  left = { id, at: performance.now(), head: headBox(h1), img: img && rect(img), src: img?.src, radius: img && getComputedStyle(img).borderRadius }
}
export function returnTo(pathname, pop) { popped = pathname === '/' && pop && !!origin && origin.id === left?.id; return popped ? origin.y : null }
// where the list of all projects was left, so going back from a project lands on the same row
export const list = { y: null }
export const cameFrom = (id) => origin?.id === id

function comeBack(root) {
  const l = left; left = null
  const card = root.querySelector(`[data-card="${l.id}"]`)
  // what was on screen before is simply there again
  const skip = 'seen'
  if (reduced() || !card || live) return { skip }
  const s = surface(), layer = make('trip', document.body), sheet = make('trip-sheet', layer)
  place(sheet, s)
  live = { layer, back2: true }
  const wait = new Promise((ok) => { live.done = ok })
  live.guard = setTimeout(() => { if (live) finish() }, 3000)
  const visible = l.head.y > 60 && l.head.y < innerHeight
  let pic
  if (l.src) { pic = document.createElement('img'); pic.className = 'trip-pic'; pic.src = l.src; pic.alt = ''; layer.append(pic); place(pic, l.img); gsap.set(pic, { borderRadius: l.radius }) }
  requestAnimationFrame(() => {
    ScrollTrigger.refresh()
    const strong = card.querySelector('.work-head strong'), r = rect(card), row = pictures(card), k = r.w / card.offsetWidth
    const ss = getComputedStyle(strong), sr = rect(strong)
    const name = title(layer, strong.textContent, strong)
    const own = { size: parseFloat(ss.fontSize), line: parseFloat(ss.lineHeight) }
    const from = fit(l.head, own)
    gsap.set(name, { transformOrigin: '0 0', ...(visible ? from : { x: sr.x, y: sr.y, scale: k, opacity: 0 }) })
    if (pic && !visible) { place(pic, row); gsap.set(pic, { opacity: 0 }) }
    const o = { ease: 'power3.inOut', duration: .75 }
    gsap.timeline({ onComplete: finish })
      .to(sheet, { clipPath: cut(s, r, getComputedStyle(card).borderRadius), startAt: { clipPath: 'inset(0px 0px 0px 0px round 0px)' }, ...o }, 0)
      .to(name, { x: sr.x, y: sr.y, scale: k, opacity: 1, ...o }, 0)
      .to(pic ?? {}, pic ? { left: row.x, top: row.y, width: row.w, height: row.h, borderRadius: 8, opacity: visible ? 1 : 0, ...o } : {}, 0)
      .to(layer, { opacity: 0, duration: .28, ease: 'power1.out' }, .72)
  })
  return { wait, skip }
}
