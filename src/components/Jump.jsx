import { useEffect, useRef, useState } from 'react'
import { Icon } from './ui'
import { useSettings } from '../lib/settings'
import { scrollToTarget } from '../motion/scroll'

/* Where am I on this long page: a small bar at the bottom with the current part, the parts before and after, and the full list. */
export default function Jump({ root, id }) {
  const { t, lang } = useSettings()
  const [parts, setParts] = useState([])
  const [now, setNow] = useState(-1)
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const nodes = useRef([])
  useEffect(() => {
    nodes.current = [...root.current.querySelectorAll('.panel')].filter((n) => n.querySelector(':scope > header h2') && !n.querySelector('.toc'))
    setParts(nodes.current.map((n) => n.querySelector(':scope > header h2').textContent))
  }, [root, id, lang])
  useEffect(() => {
    const list = nodes.current
    const find = () => {
      // the last part whose top has passed the upper third of the screen
      const line = innerHeight * .41 + 2
      let i = -1
      list.forEach((n, j) => { if (n.getBoundingClientRect().top < line) i = j })
      setNow(i)
    }
    const io = new IntersectionObserver(find, { rootMargin: '-40% 0px -59% 0px' })
    list.forEach((n) => io.observe(n))
    find()
    return () => io.disconnect()
  }, [parts])
  useEffect(() => {
    if (!open) return
    box.current.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' })
    const out = (e) => { if (!box.current.contains(e.target)) setOpen(false) }
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); box.current.querySelector('.jump-now').focus() } }
    addEventListener('pointerdown', out); addEventListener('keydown', key)
    return () => { removeEventListener('pointerdown', out); removeEventListener('keydown', key) }
  }, [open])
  if (parts.length < 4) return null
  const go = (i) => { setOpen(false); const n = nodes.current[i]; scrollToTarget(n.closest('.ex-track, .chapter') ?? n) }
  const on = now >= 0
  return (
    <div className="jump" data-on={on || undefined} inert={!on}>
      <nav className="jump-box" ref={box} aria-label={t('Parts of this page')}>
        {open && <ol className="jump-list" id="jump-list">{parts.map((p, i) => <li key={i}><button type="button" aria-current={i === now ? 'location' : undefined} onClick={() => go(i)}>{p}</button></li>)}</ol>}
        <div className="jump-bar">
          <button type="button" className="jump-step" aria-label={t('Previous part')} disabled={now < 1} onClick={() => go(now - 1)}><Icon name="chev16" size={16} /></button>
          <button type="button" className="jump-now" aria-expanded={open} aria-controls="jump-list" onClick={() => setOpen(!open)}><span className="num">{Math.max(now, 0) + 1}/{parts.length}</span><b>{parts[Math.max(now, 0)]}</b><Icon name="chevron-down" size={16} /></button>
          <button type="button" className="jump-step" aria-label={t('Next part')} disabled={now >= parts.length - 1} onClick={() => go(now + 1)}><Icon name="chev16" size={16} /></button>
          <i style={{ scale: `${(Math.max(now, 0) + 1) / parts.length} 1` }} />
        </div>
      </nav>
    </div>
  )
}
