import { useEffect, useMemo, useRef, useState } from 'react'
import { useSettings } from '../lib/settings'
import { useSmall } from '../lib/useSmall'
import { reduced } from '../motion/scroll'
import { grain } from '../motion/squares'
import { schools } from '../content/site'

const WEEK = 6048e5, FROM = Date.UTC(2012, 11, 31), TO = Date.UTC(2028, 0, 1), YEARS = Array.from({ length: 15 }, (_, i) => 2013 + i)
const now = Date.now()
const terms = schools.map((s) => [Date.parse(s.from), Date.parse(s.to)])

/* Fifteen years as a push graph: a square is a week (three on a phone), colored by the school of that week. The running one gets a square every week.
   Where two schools overlap they take turns. The shades inside a color only give the field some grain. */
export default function Education() {
  const { t, lang, still } = useSettings()
  const per = useSmall() ? 3 : 1, [over, setOver] = useState(null), [kept, keep] = useState(null), [at, setAt] = useState(null)
  const field = useRef(null), on = over ?? kept
  const cells = useMemo(() => {
    const step = WEEK * per
    return Array.from({ length: Math.ceil((TO - FROM) / step) }, (_, i) => {
      const a = FROM + i * step, in_ = a > now ? [] : terms.flatMap(([f, e], k) => (a + step > f && a <= e ? [k] : []))
      return { a, k: in_.length ? in_[i % in_.length] : null, now: a <= now && now < a + step, g: Math.floor(grain(i % 7, Math.floor(i / 7)) * 3) }
    })
  }, [per])
  const cols = Math.ceil(cells.length / 7)
  // fills from the first year to this week the first time it is seen
  useEffect(() => {
    const el = field.current
    if (still || reduced()) return
    el.dataset.wait = ''
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); delete el.dataset.wait; el.dataset.go = '' } }, { threshold: .4 })
    io.observe(el.parentElement) // the field itself is covered until then, so it would never count as seen
    return () => { io.disconnect(); delete el.dataset.wait }
  }, [still])
  const day = (ms) => new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(ms)
  const c = at === null ? null : cells[at]
  const note = c ? `${c.k === null ? '' : `${schools[c.k].place}, `}${day(c.a)}` : t(per === 1 ? 'One square is one week' : 'One square is three weeks')
  return (
    <div className="edu" id="education">
      <div className="edu-head"><h3>{t('Education')}</h3><p aria-hidden="true">{note}</p></div>
      <div className="edu-years" aria-hidden="true">{YEARS.map((y) => <span key={y} style={{ left: `${(Math.floor((Date.UTC(y, 0, 1) - FROM) / (WEEK * per) / 7) / cols) * 100}%` }}>{y}</span>)}</div>
      <div className="edu-field" ref={field} aria-hidden="true" data-focus={on ?? undefined} style={{ '--cols': cols }}
        onPointerMove={(e) => { const i = e.target.dataset.i; setAt(i === undefined ? null : Number(i)); setOver(i === undefined ? null : cells[i].k) }} onPointerLeave={() => { setAt(null); setOver(null) }}>
        {cells.map((s, i) => <i key={i} data-i={i} data-k={s.k ?? undefined} data-g={s.g} data-now={s.now ? '' : undefined} style={s.k === null ? undefined : { '--c': Math.floor(i / 7) / cols }} />)}
      </div>
      <ul className="edu-list">{schools.map((s, k) => (
        <li key={s.place}><button type="button" aria-pressed={kept === k} data-on={on === k ? '' : undefined} onClick={() => keep(kept === k ? null : k)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOver(k) }} onPointerLeave={() => setOver(null)}>
          <i data-k={k} aria-hidden="true" /><b>{s.title[lang]}</b><span className="place">{s.place}</span><span className="when">{s.years}</span>
        </button></li>
      ))}</ul>
    </div>
  )
}
