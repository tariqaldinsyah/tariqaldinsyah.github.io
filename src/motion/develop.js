import { reduced } from './scroll'

/* A photo that develops: a few large squares first, then smaller ones, then the picture. The canvas lies on top of the picture. */
export function develop(img, c, { focus = '50% 50%', delay = 85 } = {}) {
  if (reduced()) return
  let timer, gone = false
  const run = async () => {
    const w = c.offsetWidth, h = c.offsetHeight, s = Math.max(w / img.naturalWidth, h / img.naturalHeight), [fx, fy] = focus.split(' ').map((v) => parseFloat(v) / 100)
    const from = [(img.naturalWidth - w / s) * fx, (img.naturalHeight - h / s) * fy, w / s, h / s], g = c.getContext('2d')
    // a small copy is made beside the main work, so reading a large photo never holds up the scroll
    const small = await fetch(img.currentSrc).then((r) => r.blob()).then((b) => createImageBitmap(b, ...from.map(Math.floor), { resizeWidth: Math.max(1, Math.round(w / 8)), resizeHeight: Math.max(1, Math.round(h / 8)), resizeQuality: 'low' })).catch(() => null)
    if (gone) return
    const steps = [64, 40, 24, 14, 8]
    const step = (at) => {
      if (gone) return
      if (at === steps.length) { c.style.visibility = 'hidden'; return }
      c.width = Math.max(1, Math.round(w / steps[at])); c.height = Math.max(1, Math.round(h / steps[at]))
      if (small) g.drawImage(small, 0, 0, c.width, c.height); else g.drawImage(img, ...from, 0, 0, c.width, c.height)
      timer = setTimeout(step, at ? 85 : delay, at + 1)
    }
    step(0)
  }
  c.style.visibility = 'visible'
  if (img.complete && img.naturalWidth) run(); else img.addEventListener('load', run, { once: true })
  return () => { gone = true; clearTimeout(timer); img.removeEventListener('load', run) }
}
