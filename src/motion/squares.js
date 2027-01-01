import { reduced } from './scroll'

/* a fixed bit of chance for every square, so an edge is never a clean line */
export const grain = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n) }

/* A field of soft squares behind something. `shade` gives every square a strength from 0 to 1, in see-through tones of the text color.
   From 2 up it is a full square: 2 to 3 in the text color, 3 to 4 on its way to the accent. Squares under the pointer get stronger.
   Every square is one pixel of a tiny picture that the browser enlarges, so a board of thousands costs next to nothing.
   The lines between the squares are a still layer on top of it (.squares-grid). */
export function squares(el, c, { cell, most = .42, quiet, shade }) {
  const g = c.getContext('2d'), still = quiet || reduced()
  let cols = 0, rows = 0, raf = 0, last = 0, seen = false, born = 0, at = null, glow = 0, ink = [], accent = [], pic = null
  const draw = (t) => {
    const d = pic.data, age = still ? 99 : t - born, lit = at && glow > .01
    for (let y = 0, i = 0; y < rows; y++) for (let x = 0; x < cols; x++, i += 4) {
      const near = lit ? glow * Math.exp(-((x + .5 - at[0]) ** 2 + (y + .5 - at[1]) ** 2) / 9) : 0
      const v = shade({ x, y, t, cols, rows, near, age }), k = Math.min(1, Math.max(0, v - 3))
      for (let n = 0; n < 3; n++) d[i + n] = ink[n] + (accent[n] - ink[n]) * k
      d[i + 3] = 255 * (v >= 2 ? .86 + .14 * Math.min(1, v - 2) : .03 + (most - .03) * Math.min(1, Math.max(0, v)) ** 1.35)
    }
    g.putImageData(pic, 0, 0)
  }
  const size = () => {
    const w = Math.ceil(el.clientWidth / cell), h = Math.ceil(el.clientHeight / cell)
    if (!w || !h) return
    const look = getComputedStyle(el), rgb = (name) => look.getPropertyValue(name).trim().split(/[\s,]+/).map(Number)
    ink = rgb('--t'); accent = rgb('--chart'); cols = w; rows = h
    c.width = w; c.height = h; c.style.width = `${w * cell}px`; c.style.height = `${h * cell}px`; pic = g.createImageData(w, h)
    draw(last / 1000)
  }
  size()
  const ro = new ResizeObserver(size); ro.observe(el)
  if (still) return () => ro.disconnect()
  const step = (now) => {
    raf = seen ? requestAnimationFrame(step) : 0
    if (now - last < 12 || !cols) return // no more than about 60 a second, also on a faster screen
    const beat = Math.min(4, (now - last) / 16.7)
    last = now; born ||= now / 1000; glow = at?.[2] ? Math.min(1, glow + .06 * beat) : glow * .96 ** beat
    draw(now / 1000)
  }
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) raf = requestAnimationFrame(step) }, { threshold: .15 }); io.observe(el)
  const move = (e) => { const r = el.getBoundingClientRect(); at = [(e.clientX - r.left) / cell, (e.clientY - r.top) / cell, true] }
  const leave = () => { if (at) at[2] = false }
  el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
  return () => { cancelAnimationFrame(raf); seen = false; ro.disconnect(); io.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
}
