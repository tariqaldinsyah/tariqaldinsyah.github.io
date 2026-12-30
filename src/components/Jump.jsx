import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Icon } from './ui'
import { useSettings } from '../lib/settings'
import { scrollToTarget } from '../motion/scroll'

/* Where am I on this long page: the current part in the top bar, with the parts before and after, the full list, and a line under the bar for the progress. */
export default function Jump({ root, id, mode }) {
  const { t, lang } = useSettings()
  const [parts, setParts] = useState([])
  const [now, setNow] = useState(-1)
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const nodes = useRef([])
  useEffect(() => {
    nodes.current = [...root.current.querySelectorAll('.panel, .story-body')].filter((n) => n.dataset.part || n.querySelector(':scope > header h2'))
    setParts(nodes.current.map((n) => n.dataset.part || n.querySelector(':scope > header h2').textContent))
  }, [root, id, lang, mode])
  useEffect(() => {
    const list = nodes.current
    const find = () => {
      // the last part whose top has passed the upper third of the screen
      const line = innerHeight * .41 + 2
      let i = -1
      list.forEach((n, j) => { if (n.getBoundingClientRect().top < line) i = j })
      setNow(i)
    }
    let frame = 0
    const later = () => { frame ||= requestAnimationFrame(() => { frame = 0; find() }) }
    addEventListener('scroll', later, { passive: true }); addEventListener('resize', later)
    find()
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', later); removeEventListener('resize', later) }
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
  const at = (Math.max(now, 0) + 1) / parts.length
  return createPortal(
    <div className="jump" data-on={on || undefined} inert={!on}>
      <nav className="jump-box" ref={box} aria-label={t('Parts of this page')}>
        <div className="jump-bar">
          <button type="button" className="jump-step" aria-label={t('Previous part')} disabled={now < 1} onClick={() => go(now - 1)}><Icon name="chev16" /></button>
          <button type="button" className="jump-now" aria-expanded={open} aria-controls="jump-list" onClick={() => setOpen(!open)}><span className="num">{Math.max(now, 0) + 1}/{parts.length}</span><b>{parts[Math.max(now, 0)]}</b><Icon name="chevron-down" /></button>
          <button type="button" className="jump-step" aria-label={t('Next part')} disabled={now >= parts.length - 1} onClick={() => go(now + 1)}><Icon name="chev16" /></button>
        </div>
        {open && <ol className="jump-list" id="jump-list">{parts.map((p, i) => <li key={i}><button type="button" aria-current={i === now ? 'location' : undefined} onClick={() => go(i)}>{p}</button></li>)}</ol>}
      </nav>
      <i style={{ scale: `${at} 1` }} />
    </div>,
    document.getElementById('topbar-part'),
  )
}
