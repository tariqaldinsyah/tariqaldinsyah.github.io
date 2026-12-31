import { Slide } from './SwipeBar'
import { useEffect, useRef, useState } from 'react'
import { groups, mix } from '../content/offscreen'
import { useSettings } from '../lib/settings'
import { develop } from '../motion/develop'

const file = (k, n) => `/assets/me-${k}-${n}.webp`
const all = Object.fromEntries(groups.map(([k, , list]) => [k, list]))

function Photo({ k, n, span, i, lang }) {
  const cover = useRef(null), [name, , focus] = all[k][n - 1]
  useEffect(() => develop(cover.current.previousSibling, cover.current, { focus, delay: 85 + i * 45 }), [focus, i])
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
      <Slide><ul className="off-lines">{groups.map(([k, line, l]) => (
        <li key={k}><button type="button" aria-pressed={on === k} onClick={() => set(k)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') set(k) }}><b>{line[lang]}</b><span className="num" aria-hidden="true">{l.length}</span></button></li>
      ))}</ul></Slide>
      <ul className="off-photos" data-set={on ?? 'mix'}>{near && list.map(([k, n, span], i) => <Photo key={`${on}${k}${n}`} {...{ k, n, span, i, lang }} />)}</ul>
    </div>
  )
}
