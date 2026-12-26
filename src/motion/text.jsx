import { Fragment, useEffect, useRef } from 'react'
import { gsap, reduced } from './scroll'

/* Split text (the React Bits idea): each word rises from behind its own baseline. React owns the spans, so switching language is safe. */
export function Words({ children }) {
  return <span className="words">{children.split(' ').map((w, i) => <Fragment key={`${i}-${w}`}>{i > 0 && ' '}<span className="word"><span>{w}</span></span></Fragment>)}</span>
}

/* Count up (the React Bits idea). "9 to 14" counts from 9 to 14; numbers under 5 stay still. */
export function Count({ children: text }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const found = [...text.matchAll(/\d+(?:[,.]\d+)*/g)]
    const last = found.at(-1)
    const grouped = (s) => /^\d{1,3}([,.]\d{3})+$/.test(s) // 7,000 is a thousand, 4.2 is a decimal
    const num = (m) => Number(grouped(m[0]) ? m[0].replace(/[,.]/g, '') : m[0].replace(',', '.'))
    if (!last || num(last) < 5 || reduced()) return
    const sep = last[0].match(/[,.]/)?.[0] ?? ''
    const from = found.length > 1 ? num(found.at(-2)) : 0
    const decimals = grouped(last[0]) ? 0 : (last[0].split(/[,.]/)[1] ?? '').length
    const show = (n) => decimals ? n.toFixed(decimals).replace('.', sep) : String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, sep)
    const put = (n) => { el.textContent = text.slice(0, last.index) + show(n) + text.slice(last.index + last[0].length) }
    const state = { n: from }
    let tween
    put(from)
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      tween = gsap.to(state, { n: num(last), duration: 1.6, delay: .2, ease: 'power3.out', onUpdate: () => put(state.n) })
    }, { rootMargin: '0px 0px -7% 0px' })
    io.observe(el)
    return () => { io.disconnect(); tween?.kill(); el.textContent = text }
  }, [text])
  return <><span className="sr">{text}</span><span ref={ref} className="count" aria-hidden="true">{text}</span></>
}
