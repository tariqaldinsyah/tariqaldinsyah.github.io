import { useEffect, useRef, useState } from 'react'
import { groups, mix } from '../content/offscreen'
import { useSettings } from '../lib/settings'
import { reduced } from '../motion/scroll'

const file = (k, n) => `/assets/me-${k}-${n}.webp`
const all = Object.fromEntries(groups.map(([k, , list]) => [k, list]))

/* A photo that develops: a few large squares first, then smaller ones, then the picture. */
function Photo({ k, n, span, i, lang }) {
  const cover = useRef(null), [name, , focus] = all[k][n - 1]
  useEffect(() => {
    const c = cover.current, img = c.previousSibling
    if (reduced()) return
    let timer, gone = false
    const run = () => {
      const w = c.offsetWidth, h = c.offsetHeight, s = Math.max(w / img.naturalWidth, h / img.naturalHeight), [fx, fy] = (focus ?? '50% 50%').split(' ').map((v) => parseFloat(v) / 100)
      const from = [(img.naturalWidth - w / s) * fx, (img.naturalHeight - h / s) * fy, w / s, h / s], g = c.getContext('2d')
      const steps = [64, 40, 24, 14, 8]
      const step = (at) => {
        if (gone) return
        if (at === steps.length) { c.style.visibility = 'hidden'; return }
        c.width = Math.max(1, Math.round(w / steps[at])); c.height = Math.max(1, Math.round(h / steps[at]))
        g.drawImage(img, ...from, 0, 0, c.width, c.height)
        timer = setTimeout(step, at ? 85 : 85 + i * 45, at + 1)
      }
      step(0)
    }
    c.style.visibility = 'visible'
    if (img.complete && img.naturalWidth) run(); else img.addEventListener('load', run, { once: true })
    return () => { gone = true; clearTimeout(timer); img.removeEventListener('load', run) }
  }, [focus, i])
  return <li style={{ '--span': span }}><img src={file(k, n)} alt={name[lang]} style={{ objectPosition: focus }} /><canvas ref={cover} aria-hidden="true" /></li>
}

export default function OffScreen() {
  const { lang } = useSettings()
  const root = useRef(null), [on, set] = useState(null), [near, come] = useState(false)
  // the photos are fetched when the section comes close
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { come(true); io.disconnect() } }, { rootMargin: '600px' })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])
  useEffect(() => { if (near) Object.entries(all).forEach(([k, l]) => l.forEach((_, i) => { new Image().src = file(k, i + 1) })) }, [near])
  const list = on ? all[on].map(([, span = 2], i) => [on, i + 1, on === 'photo' ? 1 : span]) : mix
  return (
    <div className="off" ref={root}>
      <ul className="off-lines">{groups.map(([k, line, l]) => (
        <li key={k}><button type="button" aria-pressed={on === k} onClick={() => set(k)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') set(k) }}><b>{line[lang]}</b><span className="num" aria-hidden="true">{l.length}</span></button></li>
      ))}</ul>
      <ul className="off-photos" data-set={on ?? 'mix'}>{near && list.map(([k, n, span], i) => <Photo key={`${on}${k}${n}`} {...{ k, n, span, i, lang }} />)}</ul>
    </div>
  )
}
