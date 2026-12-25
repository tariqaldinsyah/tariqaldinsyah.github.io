import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { cases } from '../content/cases'
import { quotes, slots } from '../content/quotes'
import { useSettings } from '../lib/settings'
import { reduced } from '../motion/scroll'
import { Words } from '../motion/text'
import { Icon } from './ui'

const draft = import.meta.env.VITE_DRAFT === '1'
const list = quotes.length ? quotes : draft ? slots : []
const n = list.length
const initials = (s) => s.split(' ').filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join('')

/* A stack of sheets, as on a drawing table: one quote in front, the others under it. */
export default function Quotes() {
  const { t, lang } = useSettings()
  const [on, setOn] = useState(0)
  const deck = useRef(null)
  const last = useRef(0)
  const drag = useRef(null)
  const say = (v) => (typeof v === 'string' ? v : v[lang])
  // the sheet that was in front is lifted off to the side and slides under the stack
  useEffect(() => {
    const was = last.current
    last.current = on
    if (was === on || reduced()) return
    const dir = (on - was + n) % n === 1 || n === 1 ? -1 : 1
    deck.current.children[was].animate([
      { transform: 'none', zIndex: 9, opacity: 1 },
      { transform: `translateX(${dir * 26}%) rotate(${dir * 5}deg)`, zIndex: 9, opacity: .9, offset: .45, easing: 'cubic-bezier(.4, 0, .6, 1)' },
      { transform: `translateX(${dir * 22}%) rotate(${dir * 3}deg)`, zIndex: 0, opacity: .9, offset: .46 },
    ], { duration: 620, easing: 'cubic-bezier(.3, 0, .3, 1)' })
  }, [on])
  if (!n) return null
  const go = (d) => setOn((v) => (v + d + n) % n)
  const end = (e) => { const d = e.clientX - (drag.current ?? e.clientX); drag.current = null; if (n > 1 && Math.abs(d) > 44) go(d < 0 ? 1 : -1) }
  return (
    <section id="quotes" className="band"><div className="wrap">
      <h2><Words>{t('What people I work with say')}</Words></h2>
      <div className={`qt${quotes.length ? '' : ' qt-draft'}`}>
        <div className="qt-who">
          <ol>{list.map((q, i) => (
            <li key={i}><button type="button" aria-pressed={i === on} onClick={() => setOn(i)}><i>{quotes.length ? initials(q.name) : i + 1}</i><span><b>{say(q.name)}</b>{say(q.role)}</span></button></li>
          ))}</ol>
          {n > 1 && <div className="qt-go"><button type="button" aria-label={t('Previous quote')} onClick={() => go(-1)}><Icon name="chev16" size={16} /></button><span className="num">{on + 1}/{n}</span><button type="button" aria-label={t('Next quote')} onClick={() => go(1)}><Icon name="chev16" size={16} /></button></div>}
        </div>
        <div className="qt-deck" ref={deck} onPointerDown={(e) => { drag.current = e.clientX }} onPointerUp={end} onPointerCancel={() => { drag.current = null }}>
          {list.map((q, i) => {
            const k = (i - on + n) % n
            return (
              <figure className="qt-sheet" key={i} style={{ '--k': k, zIndex: n - k }} inert={k > 0} aria-hidden={k > 0 || undefined}>
                <svg className="qt-mark" viewBox="0 0 120 84" aria-hidden="true"><path pathLength="1" d="M50 6C24 12 8 30 8 54c0 14 8 24 20 24 11 0 19-8 19-18 0-11-8-18-18-18-2 0-4 0-6 1 3-12 13-21 27-25zM112 6C86 12 70 30 70 54c0 14 8 24 20 24 11 0 19-8 19-18 0-11-8-18-18-18-2 0-4 0-6 1 3-12 13-21 27-25z" /></svg>
                <blockquote>{say(q.text)}</blockquote>
                <figcaption>
                  <div><small>{t('Name')}</small><b>{say(q.name)}</b></div>
                  <div><small>{t('Role')}</small><b>{say(q.role)}</b></div>
                  <div><small>{t('Project')}</small><b>{q.project ? <Link to={`/projects/${q.project}`}>{cases[q.project].crumb}</Link> : t('To follow')}</b></div>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </div></section>
  )
}
