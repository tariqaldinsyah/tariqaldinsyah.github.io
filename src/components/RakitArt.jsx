import { useRef } from 'react'
import { useInView } from 'motion/react'
import { useSettings } from '../lib/settings'
import { reduced } from '../motion/scroll'
import { croogla, letters, mark } from '../content/rakitLogo'

/* Drawings for the Rakit case study. Lines and fills use the theme colors, only the logo rules show the real brand colors. */
const useSay = () => { const { lang } = useSettings(); return (v) => (typeof v === 'string' ? v : v[lang]) }
function useWait() {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  return [ref, seen || reduced() ? undefined : '']
}

/* ---- logo ---- */
const Mark = (p) => <g {...p}>{mark.map((d, i) => <path key={i} d={d} />)}</g>
const Word = ({ each, ...p }) => <g fillRule="evenodd" {...p}>{letters.map((d, i) => <path key={i} d={d} style={each?.(i)} />)}</g>
function Logo({ kind = 'full', a = 'currentColor', b = 'currentColor', label = 'Rakit' }) {
  const box = { full: '0 -34 560 132', stack: '0 -64 200 161', mark: '0 -2 200 100' }[kind]
  return (
    <svg className={`rk-logo rk-logo-${kind}`} viewBox={box} role="img" aria-label={label}>
      <Mark fill={a} />
      {kind === 'full' && <Word fill={b} />}
      {kind === 'stack' && <Word fill={b} transform="translate(-29.3 -48.6) scale(.41)" />}
    </svg>
  )
}

/* ---- services: four line drawings ---- */
const dots = (x, y) => [0, 8, 16].map((d) => <circle key={d} cx={x + d} cy={y} r="2" className="f" />)
const drawings = [
  <><rect x="14" y="14" width="132" height="86" rx="8" /><path d="M14 32h132" />{dots(24, 23)}<rect x="26" y="44" width="50" height="44" rx="4" className="on" /><path d="M88 48h46M88 60h46M88 72h30M88 84h38" /></>,
  <><rect x="54" y="6" width="52" height="102" rx="11" /><path d="M72 14h16" /><rect x="62" y="24" width="36" height="24" rx="4" className="on" /><rect x="62" y="54" width="16" height="16" rx="4" /><rect x="82" y="54" width="16" height="16" rx="4" /><rect x="62" y="76" width="36" height="10" rx="4" /><path d="M72 100h16" /><path d="M42 40c-8 10-8 24 0 34M118 40c8 10 8 24 0 34" className="dash" /></>,
  <><rect x="34" y="22" width="84" height="66" /><path d="M20 22h8M124 22h8M20 88h8M124 88h8M34 8v8M118 8v8M34 94v8M118 94v8" />{[[34, 22], [118, 22], [34, 88], [118, 88]].map(([x, y]) => <rect key={x + '-' + y} x={x - 4} y={y - 4} width="8" height="8" className="f" />)}<circle cx="64" cy="55" r="16" className="on" /><path d="M92 40v30M84 55h22" /><path d="M126 66l18 7-8 3-3 8z" className="f" /></>,
  <><rect x="12" y="36" width="42" height="42" rx="8" /><rect x="106" y="36" width="42" height="42" rx="8" /><rect x="62" y="39" width="36" height="36" rx="8" className="on" /><path d="M54 50h8M54 64h8M98 50h8M98 64h8" /><path d="M76 50l-6 7 6 7M84 50l6 7-6 7" /><path d="M80 39V14h34M80 75v25H46" className="dash" /><circle cx="118" cy="14" r="4" /><circle cx="42" cy="100" r="4" /><path d="M26 57h14M120 57h14" /></>,
]
export function Services({ items }) {
  const say = useSay()
  return <ul className="rk-grid rk-4">{items.map(([title, text], i) => <li className="rk-tile" key={i}><svg className="rk-line" viewBox="0 0 160 114" aria-hidden="true">{drawings[i]}</svg><b>{say(title)}</b><p>{say(text)}</p></li>)}</ul>
}

/* ---- the name: loose parts slide together into one structure ---- */
const S = 34 // half width of a cube
const cube = (x, y) => [`M${x} ${y}l${S} ${S / 2}l${-S} ${S / 2}l${-S} ${-S / 2}z`, `M${x - S} ${y + S / 2}v${S}l${S} ${S / 2}v${-S}z`, `M${x + S} ${y + S / 2}v${S}l${-S} ${S / 2}v${-S}z`]
// a raft of 3 x 2 blocks: target position, then how far away the part starts
const parts = [[0, 0, -490, -60], [1, 0, -524, 38], [0, 1, -350, -86], [2, 0, -470, 58], [1, 1, -368, -6], [2, 1, -326, 16]].map(([i, j, dx, dy]) => [590 + (i - j) * S, 92 + (i + j) * S / 2, dx, dy])
export function Join({ text }) {
  const say = useSay()
  const [ref, wait] = useWait()
  const order = [0, 1, 2, 3, 4, 5]
  return (
    <svg className="rk-line rk-join" viewBox="50 0 660 256" ref={ref} data-wait={wait} role="img" aria-label={say(text)}>
      {parts.map(([x, y, dx, dy], i) => <g key={i}>{cube(x + dx, y + dy).map((d, j) => <path key={j} d={d} className="ghost" />)}</g>)}
      <path d="M400 142h84M474 134l10 8-10 8" />
      {order.map((i) => { const [x, y, dx, dy] = parts[i]; return <g key={i} className="rk-part" style={{ '--x': `${dx}px`, '--y': `${dy}px`, '--i': i }}>{cube(x, y).map((d, j) => <path key={j} d={d} className={['top', 'left', 'right'][j]} />)}</g> })}
    </svg>
  )
}

/* ---- ecosystem map: six products around one hub ---- */
export function Hub({ items, hub }) {
  const say = useSay()
  const [ref, wait] = useWait()
  const spots = [[16.6, 16], [50, 16], [83.4, 16], [16.6, 84], [50, 84], [83.4, 84]]
  return (
    <div className="rk-hub" ref={ref} data-wait={wait}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{spots.map(([x, y], i) => <path key={i} pathLength="1" d={x === 50 ? `M50 50V${y}` : `M50 50H${x}V${y}`} />)}</svg>
      <ul>{items.map(([name, text], i) => <li key={name} style={{ '--i': i }}><b>{name}</b><p>{say(text)}</p></li>)}</ul>
      <div className="rk-hub-core"><Logo kind="mark" label="" /><b>{say(hub)}</b></div>
    </div>
  )
}

/* ---- flows: rows of steps with arrows, stacked on a phone ---- */
export function Lanes({ rows }) {
  const say = useSay()
  return (
    <div className="rk-lanes">{rows.map((r, i) => (
      <div className={`rk-lane${r.dim ? ' dim' : ''}`} key={i}>
        {r.title && <h4>{say(r.title)}</h4>}
        <ol>{r.steps.map((s, j) => Array.isArray(s)
          ? <li className="rk-group" key={j}>{s.map((g, k) => <span key={k}>{say(g)}</span>)}</li>
          : <li className={s.on ? 'on' : undefined} key={j}>{s.on ? say(s.on) : say(s)}</li>)}</ol>
      </div>
    ))}</div>
  )
}

/* ---- logo rules ---- */
const Y = '#F6B82F', K = '#2C2B29', W = '#FCFCFC'
export function LogoSet({ items }) {
  const say = useSay()
  return <ul className="rk-grid rk-3">{items.map(([kind, title, text]) => <li key={kind}><div className="rk-paper"><Logo kind={kind} a={Y} b={K} /></div><b>{say(title)}</b><p>{say(text)}</p></li>)}</ul>
}

const cell = 51.2 // one module of the mark
export function SafeZone({ text }) {
  const say = useSay()
  const vs = [0, 1, 2, 3, 4].map((i) => i * cell - 2.4), x1 = 560
  return (
    <div className="rk-paper rk-wide">
      <svg viewBox="-60 -92 690 242" role="img" aria-label={say(text)}>
        <g className="zone"><rect x={-cell / 2} y={-32 - cell / 2} width={x1 + cell} height={129 + cell} rx="4" /><rect x="0" y="-32" width={x1} height="129" /></g>
        <g className="guide">{[...vs, 242, x1].map((x) => <path key={x} d={`M${x} -84V142`} />)}{[-32, -1, 48, 97].map((y) => <path key={y} d={`M-54 ${y}H624`} />)}</g>
        <Mark fill={Y} /><Word fill={K} />
      </svg>
    </div>
  )
}

export function Lockups({ texts }) {
  const say = useSay()
  const partner = <text x="0" y="0">partner</text>
  return (
    <ul className="rk-grid rk-3">
      <li><div className="rk-paper"><svg viewBox="-10 -74 430 181" aria-hidden="true"><Mark fill={Y} /><Word fill={K} transform="translate(-29.3 -48.6) scale(.41)" /><path d="M240 -64V97" className="bar" /><circle cx="345" cy="17" r="62" className="other" /></svg></div><p>{say(texts[0])}</p></li>
      <li><div className="rk-paper"><svg viewBox="-10 -74 640 181" aria-hidden="true"><Mark fill={Y} /><Word fill={K} transform="translate(-29.3 -48.6) scale(.41)" /><path d="M240 -64V97" className="bar" /><g className="other" transform="translate(275 56)" style={{ fontSize: 92 }}>{partner}</g></svg></div><p>{say(texts[1])}</p></li>
      <li><div className="rk-paper"><svg viewBox="-10 -50 1030 170" aria-hidden="true"><Mark fill={Y} /><Word fill={K} /><path d="M610 -32V97" className="bar" /><g className="other" transform="translate(655 78)" style={{ fontSize: 96 }}>{partner}</g></svg></div><p>{say(texts[2])}</p></li>
    </ul>
  )
}

export function Placement({ texts }) {
  const say = useSay()
  return <ul className="rk-grid rk-3">{texts.map((x, i) => <li key={i}><div className={`rk-sheet p${i}`}><Logo label="" /></div><p>{say(x)}</p></li>)}</ul>
}

const tones = [[W, Y, K], [Y, W, W], [K, Y, W], [K, Y, Y], [Y, K, K]]
export const Backgrounds = () => <ul className="rk-tones">{tones.map(([bg, a, b], i) => <li key={i} style={{ background: bg }}><Logo kind={i === 0 || i === 2 ? 'full' : i === 1 ? 'stack' : 'mark'} a={a} b={b} /></li>)}</ul>

const spread = (i) => ({ transform: `translateX(${(i - 2) * 34}px)` })
const arc = (i) => ({ transform: `translateY(${[34, 8, 0, 8, 30][i]}px) rotate(${[-20, -9, 0, 9, 19][i]}deg)`, transformBox: 'fill-box', transformOrigin: '50% 50%' })
const wrong = [
  <svg viewBox="-20 -20 240 210"><Mark fill={Y} /><Word fill={K} transform="translate(-102 132) scale(.5)" /></svg>,
  <svg viewBox="-20 -80 240 200"><Mark fill={Y} /><Word fill={K} transform="translate(-126 -40) scale(.55)" /></svg>,
  <svg viewBox="-20 -120 610 310"><g transform="rotate(-14 280 32)"><Mark fill={Y} /><Word fill={K} /></g></svg>,
  <svg viewBox="-20 -120 610 310"><Mark fill="#8E44AD" /><Word fill="#C2187A" /></svg>,
  <svg viewBox="-20 -120 610 310"><Mark fill={Y} transform="translate(365 0)" /><Word fill={K} transform="translate(-242 0)" /></svg>,
  <svg viewBox="130 -120 540 310"><Word fill={K} each={spread} /></svg>,
  <svg viewBox="130 -120 540 310"><Word fill={K} each={arc} /></svg>,
  <svg viewBox="-20 -120 610 310"><g opacity=".3" transform="translate(12 14)"><Mark fill={K} /><Word fill={K} /></g><Mark fill={Y} /><Word fill={K} /></svg>,
]
export function Misuse({ texts }) {
  const say = useSay()
  return <ul className="rk-grid rk-4 rk-wrong">{texts.map((x, i) => <li key={i}><div className="rk-paper" aria-hidden="true">{wrong[i]}</div><p>{say(x)}</p></li>)}</ul>
}

/* ---- type, icons, pattern ---- */
export function Faces({ items }) {
  const say = useSay()
  return (
    <ul className="rk-grid rk-2">{items.map(([name, role, weights, own]) => (
      <li className="rk-tile" key={name}><p>{say(role)}</p><b className="rk-face">{name}</b>
        {own ? <svg viewBox="0 0 600 98" className="rk-sample" role="img" aria-label="AaBbCc123"><path d={croogla} fillRule="evenodd" /></svg> : <span className="rk-sample">AaBbCc123</span>}
        <p>{say(weights)}</p></li>
    ))}</ul>
  )
}

const glyphs = [
  'M4 11l8-7 8 7v9h-5v-6H9v6H4z', 'M3 12h4l3-8 4 16 3-8h4', 'M4 5h16v11H10l-4 4v-4H4z', 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-5 4-7 8-7s7 2 8 7',
  'M4 7h16v13H4zM8 7V4h8v3M4 12h16', 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6', 'M4 5h2l2 11h10l2-8H7M9 20h.1M17 20h.1', 'M4 6h16v13H4zM4 10h16M8 3v4M16 3v4',
  'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5', 'M6 10a6 6 0 0112 0v5l2 3H4l2-3zM10 21h4', 'M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12zM12 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z', 'M4 6h16v12H4zM4 10h16M7 15h4',
]
export const Icons = () => <ul className="rk-icons" aria-hidden="true">{glyphs.map((d) => <li key={d}><svg viewBox="0 0 24 24"><path d={d} /></svg></li>)}</ul>
export const Pattern = () => <div className="rk-pattern" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <i key={i} className={`q${(i * 7 + (i >> 3) * 3) % 5}`} />)}</div>
export function GraphicStyle({ texts }) {
  const say = useSay()
  return <div className="rk-grid rk-2"><div className="rk-tile"><b>{say(texts[0])}</b><p>{say(texts[1])}</p><Icons /></div><div className="rk-tile"><b>{say(texts[2])}</b><p>{say(texts[3])}</p><Pattern /></div></div>
}

/* ---- four apps drawn as wireframes ---- */
const box = (x, y, w, h, r = 6, c) => <rect key={`${x}-${y}-${w}`} x={x} y={y} width={w} height={h} rx={r} className={c} />
const line = (x, y, w, c = 'txt') => <rect key={`${x}_${y}`} x={x} y={y} width={w} height="4" rx="2" className={c} />
const screens = [
  // team: today's attendance, menu, list of leave requests
  <>{box(14, 48, 132, 62, 10, 'on')}{line(26, 62, 44, 'ink')}<circle cx="122" cy="79" r="14" className="ink-line" /><path d="M122 71v8l6 4" className="ink-line" />{line(26, 78, 60, 'ink')}{box(26, 90, 38, 11, 5, 'ink')}{[14, 49, 84, 119].map((x) => box(x, 122, 27, 27, 8))}{[164, 198, 232].map((y) => <g key={y}>{box(14, y, 132, 28, 8)}<circle cx="30" cy={y + 14} r="7" className="f" />{line(44, y + 8, 50)}{line(44, y + 17, 32)}<circle cx="132" cy={y + 14} r="4" className={y === 198 ? 'f' : 'f-on'} /></g>)}</>,
  // tickets: event banner, date chips, ticket with a stub
  <>{box(14, 48, 132, 70, 10, 'on')}<path d="M58 100l22-30 14 18 8-10 18 22" className="ink-line" /><circle cx="112" cy="66" r="6" className="ink-line" />{[14, 48, 82, 116].map((x, i) => box(x, 130, 30, 14, 7, i ? undefined : 'f'))}<path d="M22 158h116a8 8 0 018 8v18a8 8 0 000 16v44a8 8 0 01-8 8H22a8 8 0 01-8-8v-44a8 8 0 000-16v-18a8 8 0 018-8z" /><path d="M22 192h116" className="dash" />{line(28, 168, 70)}{line(28, 178, 44)}{Array.from({ length: 16 }, (_, i) => <rect key={i} x={30 + i * 6.4} y="206" width={i % 3 ? 2 : 4} height="32" className="f" />)}</>,
  // transport: map with a route, driver card
  <>{box(14, 48, 132, 132, 10)}<path d="M14 92h132M62 48v132M14 142h48M108 92v88" className="dim" /><path d="M32 164v-40h52V74h42" className="route" /><circle cx="32" cy="164" r="6" className="f" /><circle cx="126" cy="74" r="6" className="f-on" />{box(14, 192, 132, 68, 10)}<circle cx="36" cy="214" r="11" className="f" />{line(56, 206, 56)}{line(56, 217, 34)}{box(26, 236, 108, 15, 7, 'on')}</>,
  // shop: search, categories, product grid
  <>{box(14, 48, 132, 18, 9)}<circle cx="26" cy="57" r="4" />{line(36, 55, 40)}{[14, 49, 84, 119].map((x, i) => box(x, 76, 27, 27, 13, i ? undefined : 'on'))}{[[14, 114], [84, 114], [14, 190], [84, 190]].map(([x, y], i) => <g key={i}>{box(x, y, 62, 68, 8)}<path d={`M${x + 20} ${y + 12}l6-3h10l6 3 6 8-6 4v14H${x + 20}V${y + 24}l-6-4z`} className={i ? 'f' : 'on'} />{line(x + 8, y + 48, 40)}{line(x + 8, y + 57, 24, 'f-on')}</g>)}</>,
]
export function Apps({ items }) {
  const say = useSay()
  return <ul className="rk-grid rk-4 rk-apps">{items.map(([name, title, text], i) => <li key={name}><svg className="rk-line" viewBox="0 0 160 300" aria-hidden="true"><rect x="2" y="2" width="156" height="296" rx="24" className="body" /><rect x="58" y="12" width="44" height="9" rx="4.5" className="f" />{line(14, 32, 48)}<circle cx="138" cy="33" r="6" className="f" />{screens[i]}<path d="M62 286h36" className="home" /></svg><b>{name}</b><p className="rk-role">{say(title)}</p><p>{say(text)}</p></li>)}</ul>
}

// eslint-disable-next-line react-refresh/only-export-components
export const rakitKinds = { services: Services, join: Join, hub: Hub, lanes: Lanes, logos: LogoSet, safe: SafeZone, lockups: Lockups, placement: Placement, backgrounds: Backgrounds, misuse: Misuse, faces: Faces, graphic: GraphicStyle, apps: Apps }
