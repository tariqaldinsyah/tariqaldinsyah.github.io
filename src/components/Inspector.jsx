import { useEffect, useRef, useState } from 'react'
import { useSettings } from '../lib/settings'
import { reduced } from '../motion/scroll'

/* Design mode: read the real size, padding, type and color of anything on the page, the way Figma shows it. */
const KINDS = [
  ['.pill, .cv-button', 'Button'], ['.tags li, .year', 'Tag'], ['.nav-item, .rail-item, .side-works a', 'Menu item'], ['h1, h2, h3, h4', 'Heading'], ['.metric dt, .num', 'Number'],
  ['p, dd, .facts dt, figcaption', 'Text'], ['.shot, .case-cover, .portrait, .versus-in, .sf-phone, .st-phone', 'Image'], ['.kop > div, .flow-strip li, .eco-module, .eco-user, .flow-step', 'Block'],
  ['.card, .bf-box, .cells > li, .pair article, .work-head, .bar-link, .facts, .presence a', 'Card'], ['.work-card, .panel', 'Panel'],
]
const ALL = KINDS.map(([s]) => s).join()
const hex = (c) => { const m = c.match(/[\d.]+/g); return m && m[3] !== '0' ? `#${m.slice(0, 3).map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')}`.toUpperCase() : null }
const px = (v) => Math.round(parseFloat(v) || 0)

function read(el) {
  const s = getComputedStyle(el), kind = KINDS.find(([q]) => el.matches(q))[1]
  const pad = [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(px)
  const rad = [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomRightRadius, s.borderBottomLeftRadius].map(px)
  const short = (a) => (new Set(a).size === 1 ? `${a[0]}` : a[0] === a[2] && a[1] === a[3] ? `${a[0]} ${a[1]}` : a.join(' '))
  const rows = []
  if (kind !== 'Image') rows.push(['Font', `${s.fontFamily.split(',')[0].replace(/["']| Variable/g, '')} ${s.fontWeight}`], ['Size', `${px(s.fontSize)}/${px(s.lineHeight) || px(s.fontSize)}`])
  if (pad.some(Boolean)) rows.push(['Padding', short(pad)])
  if (rad.some(Boolean)) rows.push(['Radius', short(rad)])
  const text = hex(s.color), fill = hex(s.backgroundColor)
  if (kind !== 'Image' && text) rows.push(['Text color', text, text])
  if (fill) rows.push(['Fill', fill, fill])
  return { kind, pad, rows, radius: s.borderRadius }
}

export default function Inspector({ on, off }) {
  const { t, theme } = useSettings()
  const [info, setInfo] = useState(null)
  const frame = useRef(null), current = useRef(null)

  useEffect(() => {
    if (!on) return
    const root = document.documentElement
    root.dataset.inspect = ''
    let raf, from = null, live = null, since = 0
    const pick = (el) => {
      if (!el || el === current.current) return
      current.current = el
      from = live; since = performance.now()
      setInfo(read(el))
    }
    // the box follows its element every frame, so it stays put while scrolling
    const follow = (now) => {
      const el = current.current, box = frame.current
      if (el && box) {
        const r = el.isConnected ? el.getBoundingClientRect() : null
        if (!r || !r.width) { current.current = null; live = null; setInfo(null) } else {
          const k = from && !reduced() ? 1 - (1 - Math.min(1, (now - since) / 220)) ** 3 : 1
          const to = [r.left, r.top, r.width, r.height]
          live = to.map((v, i) => (from ? from[i] + (v - from[i]) * k : v))
          box.style.transform = `translate(${live[0]}px, ${live[1]}px)`
          box.style.width = `${live[2]}px`; box.style.height = `${live[3]}px`
          // content slides under the header, so its box does too
          const cut = el.closest('.topbar, .sidebar') ? 0 : document.querySelector('.topbar').getBoundingClientRect().bottom - live[1]
          box.style.clipPath = cut > 0 ? `inset(${cut}px -300px -60px -300px)` : ''
          box.dataset.low = live[1] + live[3] > innerHeight - 40 ? '' : 'no'
          box.lastChild.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`
        }
      }
      raf = requestAnimationFrame(follow)
    }
    const over = (e) => { if (!e.target.closest?.('.spec')) pick(e.target.closest?.(ALL)) }
    // On touch a tap selects. It only opens links once design mode is off.
    let touch = false
    const down = (e) => { touch = e.pointerType !== 'mouse'; over(e) }
    const click = (e) => { if (touch && e.target.closest?.('main, .footer')) { e.preventDefault(); e.stopPropagation() } }
    const key = (e) => { if (e.key === 'Escape') off() }
    addEventListener('pointerover', over); addEventListener('pointerdown', down); addEventListener('click', click, true); addEventListener('keydown', key)
    raf = requestAnimationFrame(follow)
    const first = [...document.querySelectorAll('main .metric, main .card, main h1, main .facts')].find((n) => { const r = n.getBoundingClientRect(); return r.top > 80 && r.bottom < innerHeight })
    pick(first ?? document.querySelector('main h1'))
    return () => {
      delete root.dataset.inspect
      cancelAnimationFrame(raf); current.current = null; setInfo(null)
      removeEventListener('pointerover', over); removeEventListener('pointerdown', down); removeEventListener('click', click, true); removeEventListener('keydown', key)
    }
  }, [on, off])
  useEffect(() => {
    const id = setTimeout(() => { if (current.current?.isConnected) setInfo(read(current.current)) }, 60)
    return () => clearTimeout(id)
  }, [theme])

  if (!on) return null
  const p = info?.pad ?? [0, 0, 0, 0]
  const zones = [{ inset: '0 0 auto', height: p[0] }, { top: p[0], bottom: p[2], right: 0, width: p[1] }, { inset: 'auto 0 0', height: p[2] }, { top: p[0], bottom: p[2], left: 0, width: p[3] }]
  return (
    <>
      <div className="inspect-box" ref={frame} aria-hidden="true" style={{ borderRadius: info?.radius, opacity: info ? 1 : 0 }}>
        <div>{zones.map((z, i) => <b key={i} style={z}>{p[i] >= 12 ? p[i] : ''}</b>)}</div>
        <span />
      </div>
      <aside className="spec" aria-label={t('Design mode')}>
        <dl>
          <div><dt>{t('Element')}</dt><dd>{t(info?.kind ?? 'Point at anything')}</dd></div>
          {info?.rows.map(([k, v, c]) => <div key={k}><dt>{t(k)}</dt><dd>{c && <i style={{ background: c }} />}{v}</dd></div>)}
        </dl>
        <button type="button" onClick={off}>{t('Exit')}</button>
      </aside>
    </>
  )
}
