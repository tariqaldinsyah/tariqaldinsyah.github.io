import { Slide } from './SwipeBar'
import { useEffect, useRef, useState } from 'react'
import { createTimeline, stagger, svg } from 'animejs'
import { Icon, Img } from './ui'
import { useSettings } from '../lib/settings'
import { useWidth } from '../lib/useWidth'
import { gsap, reduced } from '../motion/scroll'

// every line of the map is straight: read both ends once, no measuring while it moves
const along = (line, len) => { const a = line.getPointAtLength(0), b = line.getPointAtLength(len); return (dot, k) => { dot.setAttribute('cx', a.x + (b.x - a.x) * k); dot.setAttribute('cy', a.y + (b.y - a.y) * k) } }

const modules = [
  ['m-education', 'Education', 'Kopedia e-learning'],
  ['m-finance', 'Financial services', 'Savings, loans, profit sharing'],
  ['m-procurement', 'Procurement', 'EcraBid tenders'],
  ['m-membership', 'Membership', 'Sign up, ID check, approval'],
  ['m-commerce', 'E-commerce', 'Ecra and Kopmart'],
]
const users = [
  ['u-members', 'Members', 'Save, borrow, shop and learn in one app.', 'Use the member app'],
  ['u-admins', 'Admins', 'Approve members and run savings and loans.', 'Use the web dashboard'],
  ['u-producers', 'Producers', 'Focus on producing while the cooperative distributes.', 'Sell on Ecra, bid on EcraBid'],
  ['u-buyers', 'Business buyers', 'Buy in volume with stable supply and open prices.', 'Buy on Ecra or by tender'],
]
// Runs once, when at least a quarter of the drawing is on screen.
function onSight(el, play) {
  let tl
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); tl = play() } }, { threshold: .25 })
  io.observe(el)
  return () => { io.disconnect(); tl?.revert() }
}

// Who uses which modules. person and link are positions on the map, the first module is the one the person is linked to.
const roles = [
  { name: 'Members', person: 0, link: 0, path: [1, 3, 4, 0], text: 'Members save, borrow, shop and learn from one app.' },
  { name: 'Admins', person: 1, link: 2, path: [3, 1], text: 'Admins approve members, then run savings and loans from the web dashboard.' },
  { name: 'Producers', person: 2, link: 1, path: [2, 4], text: 'Producers bid on EcraBid and sell on Ecra.' },
  { name: 'Business buyers', person: 3, link: 3, path: [4, 2], text: 'Business buyers order on Ecra or open a tender.' },
]

/* Light up one person's route on the map below, with a dot that walks it. */
function trace(root, role) {
  const $ = (q) => [...root.querySelectorAll(q)]
  const mods = $('.eco-module'), people = $('.eco-user'), spokes = $('.eco-spoke'), links = $('.eco-link')
  const all = [...mods, ...people, ...spokes, ...links, ...$('.eco-cap, ellipse')]
  const reset = () => all.forEach((n) => n.classList.remove('lit', 'dim'))
  if (!role) return reset
  all.forEach((n) => n.classList.add('dim'))
  const on = (n) => { n?.classList.remove('dim'); n?.classList.add('lit') }
  const { person, link, path } = role
  on(people[person])
  if (reduced() || !links.length) { path.forEach((m) => { on(mods[m]); on(spokes[m]) }); on(links[link]); return reset }
  const layer = root.querySelector('.eco-map > svg'), dots = []
  const tl = gsap.timeline()
  const run = (line, back, at) => {
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'), go = along(line, line.getTotalLength()), s = { d: 0 }
    dot.setAttribute('r', 6); dot.setAttribute('class', 'eco-run'); layer.append(dot); dots.push(dot)
    tl.set(dot, { opacity: 1 }, at)
      .to(s, { d: 1, duration: .5, ease: 'power2.inOut', onStart: () => on(line), onUpdate: () => go(dot, back ? 1 - s.d : s.d) }, at)
      .set(dot, { opacity: 0 }, at + .5)
  }
  run(links[link], true, .1)
  tl.call(on, [mods[path[0]]], .55)
  run(spokes[path[0]], true, .65)
  path.slice(1).forEach((m, k) => { run(spokes[m], false, 1.2 + k * .12); tl.call(on, [mods[m]], 1.65 + k * .12) })
  return () => { tl.kill(); dots.forEach((d) => d.remove()); reset() }
}

/* The map with a choice of whose route to follow. */
export function EcosystemExplorer() {
  const { t, lang } = useSettings()
  const ref = useRef(null)
  const [who, setWho] = useState(-1)
  useEffect(() => trace(ref.current, roles[who]), [who, lang])
  const click = (e) => { const u = e.target.closest('.eco-user'); if (u) { const i = [...ref.current.querySelectorAll('.eco-user')].indexOf(u); setWho(i === who ? -1 : i) } }
  return (
    <>
      <div className="eco-pick">
        <Slide><div className="eco-seg" role="group" aria-label={t('Follow one role')}>
          {[{ name: 'Everyone' }, ...roles].map((r, i) => <button key={r.name} type="button" aria-pressed={who === i - 1} onClick={() => setWho(i - 1)}>{t(r.name)}</button>)}
        </div></Slide>
        <p aria-live="polite">{t(roles[who]?.text ?? 'Pick a role to see the parts they use.')}</p>
      </div>
      <div className="eco-wrap" ref={ref} onClick={click}><EcosystemMap /></div>
    </>
  )
}

const MIN = 890 // below this the map and the flow are stacked

function Module({ m, style }) {
  const { t } = useSettings()
  return <div className="eco-module" style={style}><Icon name={m[0]} /><div><b>{t(m[1])}</b><span>{t(m[2])}</span></div></div>
}
function User({ u, style, as: H = 'h3' }) {
  const { t } = useSettings()
  return <div className="eco-user" style={style}><H><Icon name={u[0]} />{t(u[1])}</H><p>{t(u[2])}</p><small>{t(u[3])}</small></div>
}

export function EcosystemMap() {
  const { t } = useSettings()
  const [ref, w] = useWidth()
  const W = w + 2
  const wide = w >= MIN
  // Anime.js: hub, spokes, modules, then the people around them. A dot runs each line twice to show data moving.
  useEffect(() => {
    const el = ref.current
    if (!wide || reduced()) return
    const $ = (s) => el.querySelectorAll(s)
    const parts = $('.eco-hub, .eco-module, .eco-user, .eco-cap, ellipse, .eco-line')
    parts.forEach((n) => { n.style.opacity = 0 })
    const stop = onSight(el, () => {
      const tl = createTimeline({ defaults: { ease: 'out(4)', duration: 600 } })
        .add($('.eco-hub'), { opacity: [0, 1], scale: [.9, 1], duration: 700 }, 0)
        .add($('ellipse'), { opacity: [0, 1], duration: 900 }, 200)
        .add($('.eco-line'), { opacity: { to: [0, 1], duration: 1 } }, 350)
        .add(svg.createDrawable($('.eco-spoke')), { draw: ['0 0', '0 1'], ease: 'inOut(3)', delay: stagger(70) }, 350)
        .add($('.eco-module'), { opacity: [0, 1], scale: [.94, 1], delay: stagger(80) }, 650)
        .add(svg.createDrawable($('.eco-link')), { draw: ['0 0', '0 1'], ease: 'inOut(3)', delay: stagger(70) }, 1100)
        .add($('.eco-user, .eco-cap'), { opacity: [0, 1], delay: stagger(70) }, 1350)
      $('.eco-line').forEach((line, i) => {
        const len = line.getTotalLength()
        const at = { d: 0 }, dot = $('.eco-dot')[i], go = along(line, len)
        tl.add(at, { d: len, duration: 1300, loop: 1, ease: 'inOut(2)', onUpdate: () => {
          go(dot, at.d / len)
          dot.style.opacity = at.d < 4 || at.d > len - 4 ? 0 : 1
        } }, 2100 + i * 90)
      })
      return tl
    })
    return () => { stop(); parts.forEach((n) => { n.style.opacity = '' }) }
  }, [wide, ref])
  if (w && W < MIN) {
    return (
      <div className="eco-stack" ref={ref}>
        <div className="eco-hub"><Img name="coopin-logo" alt="CoopIn" /></div>
        <div className="eco-stack-modules">{modules.map((m) => <Module key={m[1]} m={m} />)}</div>
        <h3>{t('Inside the cooperative')}</h3>
        <div className="eco-stack-users">{users.slice(0, 2).map((u) => <User key={u[1]} u={u} as="h4" />)}</div>
        <h3>{t('In the market')}</h3>
        <div className="eco-stack-users">{users.slice(2).map((u) => <User key={u[1]} u={u} as="h4" />)}</div>
      </div>
    )
  }
  // Same geometry as the Figma map at 1147px, tightened on narrower screens.
  const k = Math.min(1, Math.max(0, (W - MIN) / (1147 - MIN)))
  const mix = (a, b) => a + (b - a) * k
  const cx = W / 2, cy = 300, top = 78, up = 214, low = 438
  const DX = mix(166, 206), DL = mix(130, 160), PW = mix(158, 184), CW = mix(172, 216)
  const L = 24 + CW / 2, Rt = W - 24 - CW / 2
  const at = (x, y, width) => ({ left: x - 1, top: y - 1, width })
  const pos = [[cx, top], [cx - DX, up], [cx + DX, up], [cx - DL, low], [cx + DL, low]]
  const people = [[L, up], [L, low], [Rt, up], [Rt, low]]
  return (
    <div className="eco-map" ref={ref}>
      {w > 0 && <>
        <svg width={W} height={568} aria-hidden="true">
          <ellipse cx={cx} cy={cy} rx={232} ry={222} />
{pos.map(([x, y]) => <path key={`${x}-${y}`} className="eco-line eco-spoke" d={`M${cx} ${cy}L${x} ${y}`} />)}
          {[[L, up, cx - DX], [Rt, up, cx + DX], [L, low, cx - DL], [Rt, low, cx + DL]].map(([a, y, b]) => <path key={`${a}-${y}`} className="eco-line eco-link" d={`M${b} ${y}H${a}`} />)}
          {Array.from({ length: 9 }, (_, i) => <circle key={i} className="eco-dot" r="4" />)}
        </svg>
        <span className="eco-cap" style={{ left: 23 }}>{t('Inside the cooperative')}</span>
        <span className="eco-cap" style={{ left: W - 25 - CW }}>{t('In the market')}</span>
        <div className="eco-hub" style={at(cx, cy)}><Img name="coopin-logo" alt="CoopIn" /></div>
        {modules.map((m, i) => <Module key={m[1]} m={m} style={at(...pos[i], PW)} />)}
        {users.map((u, i) => <User key={u[1]} u={u} style={at(...people[i], CW)} />)}
      </>}
    </div>
  )
}

const Arrow = () => <svg className="flow-arrow" width="38" height="12" viewBox="0 0 38 12" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><path d="M0 6h37M31 0l6 6-6 6" /></svg>

export function ValueFlow() {
  const { t } = useSettings()
  const [ref] = useWidth()
  useEffect(() => {
    const el = ref.current
    if (reduced()) return
    const $ = (s) => el.querySelectorAll(s)
    const parts = $('.flow-row > *, .flow-return')
    parts.forEach((n) => { n.style.opacity = 0 })
    const stop = onSight(el, () => createTimeline({ defaults: { ease: 'out(4)', duration: 460 } })
      .add($('.flow-before > *'), { opacity: [0, 1], delay: stagger(90) }, 150)
      .add($('.flow-after > *'), { opacity: [0, 1], translateX: { from: -12, to: 0 }, delay: stagger(150) }, 750)
      // the profit line runs back, right to left
      .add($('.flow-return'), { opacity: { to: [0, 1], duration: 1 }, clipPath: ['inset(-20px 0% -20px 100%)', 'inset(-20px 0% -20px -10px)'], duration: 1100, ease: 'inOut(3)' }, 1900))
    return () => { stop(); parts.forEach((n) => { n.style.opacity = '' }) }
  }, [ref])
  const step = (a, b, cls = '') => <li className={`flow-step ${cls}`}><b>{t(a)}</b><span>{t(b)}</span></li>
  return (
    <div className="flow" ref={ref}>
      <h3>{t('Before')}</h3>
      <ol className="flow-row flow-before">
        {step('Producers', 'No direct access to buyers')}<Arrow />
        {step('Middleman', 'Sets the price on both sides and keeps the margin', 'wide')}<Arrow />
        {step('Buyers', 'Unclear price, unstable supply')}
      </ol>
      <hr />
      <h3>{t('With CoopIn')}</h3>
      <ol className="flow-row flow-after">
        {step('Producers', 'Join as members and focus on producing')}<Arrow />
        {step('Cooperative', 'Collects supply and distributes it')}<Arrow />
        {step('Ecra and EcraBid', 'Marketplace and tenders with open prices')}<Arrow />
        {step('Business buyers', 'Stable supply in volume')}
      </ol>
      <div className="flow-return">
        <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="M0 7l6-6 6 6" /></svg>
        <span>{t('Profit is shared back to members')}</span>
      </div>
    </div>
  )
}
