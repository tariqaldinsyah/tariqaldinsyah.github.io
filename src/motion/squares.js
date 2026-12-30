import { reduced } from './scroll'

const GAP = 1, STEPS = 7
/* a fixed bit of chance for every square, so an edge is never a clean line */
export const grain = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n) }

/* A field of soft squares behind something. `shade` gives every square a strength from 0 to 1, in see-through steps of the text color.
   From 2 up it is a full square: 2 to 3 in the text color, 4 in the accent. Squares under the pointer get stronger. */
export function squares(el, c, { cell, most = .42, quiet, shade }) {
  const g = c.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1), still = quiet || reduced()
  let cols = 0, rows = 0, raf = 0, last = 0, seen = false, born = 0, at = null, glow = 0, ink = '', accent = ''
  const draw = (t) => {
    const s = cell * dpr, w = (cell - GAP) * dpr, sets = Array.from({ length: STEPS }, () => new Path2D()), full = [new Path2D(), new Path2D(), new Path2D()]
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const near = at && glow > .01 ? glow * Math.exp(-((x + .5 - at[0]) ** 2 + (y + .5 - at[1]) ** 2) / 9) : 0
      const v = shade({ x, y, t, cols, rows, near, age: still ? 99 : t - born })
      const p = v >= 4 ? full[2] : v >= 2 ? full[v > 2.5 ? 1 : 0] : sets[Math.round(Math.min(1, Math.max(0, v)) * (STEPS - 1))]
      if (p.roundRect) p.roundRect(x * s, y * s, w, w, dpr); else p.rect(x * s, y * s, w, w)
    }
    g.clearRect(0, 0, c.width, c.height)
    sets.forEach((p, i) => { g.fillStyle = `rgb(${ink} / ${(.03 + (most - .03) * (i / (STEPS - 1)) ** 1.35).toFixed(3)})`; g.fill(p) })
    full.forEach((p, i) => { g.fillStyle = i === 2 ? `rgb(${accent})` : `rgb(${ink} / ${i ? 1 : .86})`; g.fill(p) })
  }
  const size = () => {
    const w = Math.ceil(el.clientWidth / cell), h = Math.ceil(el.clientHeight / cell)
    if (!w || !h) return
    const look = getComputedStyle(el)
    ink = look.getPropertyValue('--t').trim(); accent = look.getPropertyValue('--chart').trim(); cols = w; rows = h
    c.width = w * cell * dpr; c.height = h * cell * dpr; c.style.width = `${w * cell}px`; c.style.height = `${h * cell}px`
    draw(last / 1000)
  }
  size()
  const ro = new ResizeObserver(size); ro.observe(el)
  if (still) return () => ro.disconnect()
  // fifteen pictures a second is enough for squares
  const step = (now) => {
    raf = seen ? requestAnimationFrame(step) : 0
    if (now - last < 66 || !cols) return
    last = now; born ||= now / 1000; glow = at?.[2] ? Math.min(1, glow + .2) : glow * .85
    draw(now / 1000)
  }
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) raf = requestAnimationFrame(step) }, { threshold: .15 }); io.observe(el)
  const move = (e) => { const r = el.getBoundingClientRect(); at = [(e.clientX - r.left) / cell, (e.clientY - r.top) / cell, true] }
  const leave = () => { if (at) at[2] = false }
  el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
  return () => { cancelAnimationFrame(raf); seen = false; ro.disconnect(); io.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
}
