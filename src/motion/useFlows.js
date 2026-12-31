import { useEffect, useRef, useState } from 'react'
import { flows } from '../content/householdMap'
import { reduced } from './scroll'

const NS = 'http://www.w3.org/2000/svg'
const FAST = 420, INSIDE = 170, REST = 900, STEP = 950 // pixels a second on a line and under a box, pause at the end, time per box in the phone list

/* One path through all boxes of a route, and the stretch of it that lies under each box. */
function trace(ids, p, draw) {
  const el = document.createElementNS(NS, 'path')
  const pts = [[p.at[ids[0]].cx, p.at[ids[0]].cy]], stops = [], size = () => { el.setAttribute('d', draw(pts)); return el.getTotalLength() }
  let from = 0
  ids.forEach((id, i) => {
    const next = ids[i + 1] && p.L.find((l) => l.a === id && l.b === ids[i + 1])
    pts.push(next ? next.pts[0] : [p.at[id].cx, p.at[id].cy])
    stops.push({ id, from, to: size() })
    if (next) { pts.push(...next.pts.slice(1)); from = size() }
  })
  return { el, stops, length: size() }
}

/* Moves the dots. All routes run at the same time and quietly; a chosen one runs alone, box by box, and the page follows it. */
export function useFlows({ sheet, plan, draw, flow, role, round, paused, onEnd }) {
  const end = useRef(onEnd)
  useEffect(() => { end.current = onEnd })
  const hold = useRef(paused)
  useEffect(() => { hold.current = paused }, [paused])
  useEffect(() => {
    const el = sheet.current
    if (reduced() || !el) return
    const boxes = Object.fromEntries([...el.querySelectorAll('[data-box]')].map((n) => [n.dataset.box, n]))
    const dots = Object.fromEntries([...el.querySelectorAll('[data-dot]')].map((n) => [n.dataset.dot, n]))
    const names = flow ? [flow] : plan ? Object.keys(flows) : []
    const runs = names.map((name, i) => ({ name, at: 0, wait: flow ? 0 : 1200 + i * 900, ...(plan ? trace(flows[name].ids, plan, draw) : { ids: flows[name].ids.filter((id) => boxes[id]) }) }))
    // the phone list: a line runs down every open module, over and over. It breaks where a step has nothing before it
    if (!plan && !flow) el.querySelectorAll('.bp-rail').forEach((ol) => {
      let ids = []
      const add = () => { if (ids.length > 1) runs.push({ ids, at: 0, wait: 400, loop: true }) }
      for (const li of ol.children) { if (li.classList.contains('start')) { add(); ids = [] } ids.push(li.dataset.box) }
      add()
    })
    // how far the line is: a step holds it for a moment, then lets it go to the next one
    const rail = (r) => r.ids.forEach((id, i) => {
      const go = Math.min(Math.max((r.at / STEP - i - .4) / .6, 0), 1), b = boxes[id]
      b.style.setProperty('--go', i === r.ids.length - 1 ? 0 : go.toFixed(3))
      b.toggleAttribute('data-done', r.at / STEP >= i && r.wait <= 0); b.toggleAttribute('data-go', go > 0 && go < 1 && i < r.ids.length - 1)
    })
    let raf = 0, last = 0, inView = false, follow = !!flow, over = false
    const free = () => { follow = false }
    addEventListener('wheel', free, { passive: true }); addEventListener('touchmove', free, { passive: true }); addEventListener('keydown', free)
    // keep the running step in the middle part of the screen; true while it is still outside
    const chase = (y) => {
      if (!follow) return false
      const h = innerHeight, d = y < h * .3 ? y - h * .3 : y > h * .62 ? y - h * .62 : 0
      if (d) scrollBy({ top: Math.sign(d) * Math.min(Math.abs(d) * .09 + 1, 42), behavior: 'instant' })
      return y < 80 || y > h - 40
    }
    const light = (on) => { for (const id in boxes) boxes[id].toggleAttribute('data-hot', on.has(id)) }
    const tick = (t) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(t - (last || t), 50); last = t
      if (hold.current || (!inView && !follow)) return
      const on = new Set()
      for (const r of runs) {
        if (r.stops) {
          const dot = dots[r.name], here = r.stops.find((s) => r.at >= s.from && r.at <= s.to), q = r.el.getPointAtLength(r.at)
          dot.setAttribute('transform', `translate(${q.x} ${q.y})`)
          dot.style.opacity = r.wait > 0 ? 0 : 1
          if (r.wait > 0) { r.wait -= dt; continue }
          if (here) on.add(here.id)
          if (flow && chase(el.getBoundingClientRect().top + q.y)) continue
          r.at += dt / 1000 * (here ? INSIDE : FAST)
          if (r.at >= r.length) { if (flow) { over = true; dot.style.opacity = 0; on.add(r.stops.at(-1).id) } else { r.at = 0; r.wait = REST } }
        } else {
          if (r.loop) {
            if (!boxes[r.ids[0]].getClientRects().length) { r.at = 0; continue }
            if (r.wait > 0) r.wait -= dt
            else if ((r.at += dt) >= STEP * r.ids.length + REST) { r.at = 0; r.wait = 500 }
            rail(r); continue
          }
          const id = r.ids[Math.min(Math.floor(r.at / STEP), r.ids.length - 1)], b = boxes[id].getBoundingClientRect()
          on.add(id)
          if (chase((b.top + b.bottom) / 2)) continue
          r.at += dt; rail(r)
          if (r.at >= STEP * r.ids.length) over = true
        }
      }
      light(on)
      if (over) { cancelAnimationFrame(raf); end.current?.() }
    }
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting })
    io.observe(el)
    if (runs.length) raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('wheel', free); removeEventListener('touchmove', free); removeEventListener('keydown', free); light(new Set()); for (const k in boxes) { boxes[k].style.removeProperty('--go'); boxes[k].removeAttribute('data-done'); boxes[k].removeAttribute('data-go') } for (const k in dots) dots[k].style.opacity = 0 }
  }, [sheet, plan, draw, flow, role, round])
}

/* Groups are drawn when they come on screen. Gives back which ones have been seen. */
export function useSeen(sheet, key) {
  const [seen, setSeen] = useState(() => (reduced() ? null : []))
  useEffect(() => {
    if (reduced()) return
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); setSeen((s) => [...s, e.target.dataset.group]) } }), { rootMargin: '0px 0px -12% 0px' })
    sheet.current.querySelectorAll('[data-group]').forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [sheet, key])
  return (id) => !seen || seen.includes(id)
}
