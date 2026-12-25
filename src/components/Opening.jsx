import { useCallback, useEffect, useRef, useState } from 'react'
import { useSettings } from '../lib/settings'
import { letIn } from '../motion/opening'

const phrases = ['savings apps for cooperatives', 'cashier apps for small shops', 'a trike that powers cell towers']
const STEP = 1100

/* The first thing a visitor sees: one sentence with three endings, each measured the way a drawing is. */
export default function Opening({ gone }) {
  const { t } = useSettings()
  const root = useRef(null), size = useRef(null), left = useRef(false)
  const [now, setNow] = useState(-1)

  const leave = useCallback(() => {
    if (left.current) return
    left.current = true
    setTimeout(letIn, 260)
    root.current.dataset.up = ''
    root.current.animate([{ translate: '0 0' }, { translate: '0 -101%' }], { duration: 720, easing: 'cubic-bezier(.77, 0, .175, 1)', fill: 'forwards' }).finished.then(gone, gone)
  }, [gone])

  useEffect(() => {
    const el = root.current
    const timers = phrases.map((_, i) => setTimeout(() => setNow(i), 120 + STEP * i))
    timers.push(setTimeout(leave, 120 + STEP * phrases.length + 150))
    const skip = (e) => { if (e.type !== 'keydown') e.preventDefault(); leave() }
    const opt = { passive: false }
    el.addEventListener('wheel', skip, opt); el.addEventListener('touchmove', skip, opt); addEventListener('keydown', skip)
    return () => { timers.forEach(clearTimeout); el.removeEventListener('wheel', skip); el.removeEventListener('touchmove', skip); removeEventListener('keydown', skip); if (!left.current) letIn() }
  }, [leave])

  // the dimension line takes the width of the phrase above it
  useEffect(() => {
    if (now < 0) return
    const line = root.current.querySelectorAll('.op-phrase')[now], bar = size.current
    const words = [...line.querySelectorAll('i')].map((n) => n.getBoundingClientRect())
    const w = Math.round(Math.max(...words.map((r) => r.right)) - words[0].left)
    const from = bar.offsetWidth, text = bar.querySelector('b'), start = performance.now()
    let id
    const tick = (time) => {
      const p = Math.min(1, Math.max(0, (time - start) / 620)), v = Math.round(from + (w - from) * (1 - (1 - p) ** 4))
      bar.style.width = `${v}px`; text.textContent = v
      if (p < 1) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [now])

  return (
    <div className="op" ref={root} onClick={leave}>
      <div className="op-in" aria-hidden="true">
        <p className="op-stem">{t('I design')}</p>
        <div className="op-phrases">
          {phrases.map((p, i) => (
            <p className="op-phrase" key={p} data-at={i === now ? 'on' : i < now ? 'past' : undefined}>
              {t(p).split(' ').map((w, n) => <span key={`${n}-${w}`} style={{ '--n': n }}><i>{w}</i></span>)}
            </p>
          ))}
        </div>
        <span className="op-size num" ref={size}><b>0</b></span>
      </div>
      <div className="op-foot"><span>Tariq Aldinsyah</span><button type="button">{t('Skip')}</button></div>
    </div>
  )
}
