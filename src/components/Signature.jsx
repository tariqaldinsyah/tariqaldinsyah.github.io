import { useRef } from 'react'
import { useSettings } from '../lib/settings'
import { x } from '../content/campus'
import { part, useScrub } from '../motion/scrub'
import { Img } from './ui'

/* One drawing per industrial design project, each driven by the scroll. */
const useSay = () => { const { lang } = useSettings(); return (v) => v[lang] }
function Steps({ items }) {
  const say = useSay()
  return <ol className="sig-steps">{items.map(([a, b], i) => <li key={i}><span className="num">{i + 1}</span><div><b>{say(a)}</b><p>{say(b)}</p></div></li>)}</ol>
}
const pct = (v, all) => `${v / all * 100}%`

/* ---- PEDATI: the render cut into layers, 1200 x 927 ---- */
const layers = [['tray', 548, 465, 314, 150], ['rack', 553, 277, 271, 221], ['wall', 548, 498, 314, 117], ['box', 504, 65, 394, 219], ['front', 497, 541, 241, 150]]
const pedatiSteps = [
  [x('Closed on the road', 'Tertutup saat di jalan'), x('Everything a technician needs fits in one box.', 'Semua kebutuhan teknisi muat di satu boks.')],
  [x('Box', 'Boks'), x('Protects the batteries, with doors on each side.', 'Melindungi baterai, dengan pintu di tiap sisi.')],
  [x('Battery rack', 'Rak baterai'), x('Holds the lithium batteries, 48 V 300 Ah in total.', 'Menyimpan baterai lithium, total 48 V 300 Ah.')],
  [x('Tray and chassis', 'Bak dan chassis'), x('The tray sits on the frame and carries the load.', 'Bak menempel di rangka dan menahan bebannya.')],
]
const pedatiAt = [0, .12, .42, .74]
function drawPedati(el, t) {
  const dy = { box: 290 * (1 - part(t, .1, .5)), rack: 105 * (1 - part(t, .4, .75)), tray: 30 * (1 - part(t, .72, .95)) }
  dy.wall = dy.tray
  el.querySelectorAll('[data-layer]').forEach((n) => { n.style.transform = `translateY(${(dy[n.dataset.layer] ?? 0) / n.dataset.h * 100}%)` })
}
export function PedatiParts() {
  const ref = useRef(null), say = useSay()
  useScrub(ref, drawPedati, pedatiAt)
  return (
    <div className="sig" ref={ref}>
      <div className="sig-stage sig-photo" role="img" aria-label={say(x('PEDATI opens up into box, battery rack, tray and chassis', 'PEDATI terbuka menjadi boks, rak baterai, bak, dan chassis'))}><div className="sig-pic">
        <Img name="x-mlbp-base" alt="" loading="eager" />
        {layers.map(([n, l, tp, w, h]) => <Img key={n} name={`x-mlbp-${n}`} alt="" loading="eager" data-layer={n} data-h={h} style={{ left: pct(l, 1200), top: pct(tp, 927), width: pct(w, 1200), height: pct(h, 927) }} />)}
      </div></div>
      <Steps items={pedatiSteps} />
    </div>
  )
}

/* ---- E-Tricycle: one collection round, 125 homes on 4 streets ---- */
const rows = [[75, 1, 32], [165, -1, 31], [255, 1, 31], [345, -1, 31]] // y, direction, homes
const L = 130, R = 450
const homes = rows.flatMap(([y, dir, n]) => Array.from({ length: n }, (_, i) => { const k = i >> 1; return { x: dir > 0 ? L + 10 + k * 20 : R - 10 - k * 20, y: y + (i % 2 ? 26 : -26) } }))
const way = [[60, 440], [60, 75], [R + 30, 75], [R + 30, 165], [L - 25, 165], [L - 25, 255], [R + 30, 255], [R + 30, 345], [L - 25, 345], [L - 25, 400], [570, 400], [570, 250]]
const back = [[570, 250], [570, 440], [60, 440]]
const len = (p) => p.slice(1).map((q, i) => Math.abs(q[0] - p[i][0]) + Math.abs(q[1] - p[i][1]))
const sum = (a) => a.reduce((m, v) => m + v, 0)
const legs = [way, back].map((p) => ({ p, l: len(p), all: sum(len(p)) }))
function spot({ p, l, all }, k) {
  let d = k * all, i = 0
  while (i < l.length - 1 && d > l[i]) d -= l[i++]
  const [a, b] = [p[i], p[i + 1]], q = Math.min(1, d / l[i])
  return { x: a[0] + (b[0] - a[0]) * q, y: a[1] + (b[1] - a[1]) * q, dx: Math.sign(b[0] - a[0]) }
}
// how far along the way each home is passed
const passed = homes.map((h) => { let run = 0; for (let i = 0; i < way.length - 1; i++) { const [a, b] = [way[i], way[i + 1]]; if (a[1] === b[1] && Math.abs(h.y - a[1]) === 26) return (run + Math.abs(h.x - a[0])) / legs[0].all; run += legs[0].l[i] } return 1 })
const line = (p) => `M${p.map((q) => q.join(' ')).join('L')}`
const roundSteps = [
  [x('Neighborhood hall', 'Balai RT'), x('The round starts where the tricycle is parked.', 'Rute dimulai dari tempat sepeda diparkir.')],
  [x('4 streets, 125 homes', '4 jalan, 125 rumah'), x('Each home gives 1.5 kg a day.', 'Tiap rumah menghasilkan 1,5 kg per hari.')],
  [x('Waste station', 'TPS Keputih'), x('The box tips forward to unload 187.5 kg.', 'Bak dimiringkan untuk menurunkan 187,5 kg.')],
  [x('Back to the hall', 'Kembali ke balai RT'), x('4.2 km for the whole round.', 'Total 4,2 km untuk satu putaran.')],
]
const roundAt = [0, .06, .76, .86]
function drawRound(el, t) {
  const $ = (q) => el.querySelector(q), go = Math.min(1, t / .76), home = Math.min(1, Math.max(0, (t - .86) / .14)), tip = part(t, .76, .8) * (1 - part(t, .83, .86))
  const n = passed.filter((v) => v <= go).length, load = t < .81 ? n * 1.5 : 0
  const s = home > 0 ? spot(legs[1], home) : spot(legs[0], go)
  if (s.dx) el.dataset.dir = s.dx
  $('.rd-bike').setAttribute('transform', `translate(${s.x} ${s.y}) scale(${el.dataset.dir === '-1' ? -1 : 1} 1)`)
  $('.rd-tip').setAttribute('transform', `rotate(${tip * 48} 17 -5)`)
  $('.rd-go').style.strokeDashoffset = 1 - go
  $('.rd-back').style.strokeDashoffset = 1 - home
  el.querySelectorAll('.rd-home').forEach((h, i) => h.classList.toggle('on', passed[i] <= go))
  const id = document.documentElement.lang === 'id', num = (v) => v.toLocaleString(id ? 'id-ID' : 'en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  $('.rd-n').textContent = n; $('.rd-kg').textContent = num(load); $('.rd-km').textContent = num(go * 3 + home * 1.2)
  $('.rd-load i').style.transform = `scaleX(${load / 200})`
}
export function CollectionRound() {
  const ref = useRef(null), say = useSay()
  useScrub(ref, drawRound, roundAt)
  return (
    <div className="sig" ref={ref}>
      <div className="sig-stage sig-round">
        <svg viewBox="20 30 600 440" role="img" aria-label={say(x('Schematic map of the collection round, not to scale', 'Peta skematis rute pengangkutan, tidak sesuai skala'))}>
          <path className="rd-road" d={line(way)} /><path className="rd-road" d={line(back)} />
          <path className="rd-go" pathLength="1" d={line(way)} /><path className="rd-back" pathLength="1" d={line(back)} />
          {homes.map((h, i) => <path key={i} className="rd-home" d={`M${h.x - 6} ${h.y + 6}v-8l6-5 6 5v8z`} />)}
          <g className="rd-place"><rect x="44" y="424" width="32" height="32" rx="6" /><path d="M52 448v-9l8-6 8 6v9z" /><text x="84" y="462">{say(x('Hall', 'Balai RT'))}</text></g>
          <g className="rd-place"><rect x="554" y="218" width="32" height="32" rx="6" /><path d="M563 228h14l-2 14h-10zM561 228h18" /><text x="570" y="208" textAnchor="middle">{say(x('Station', 'TPS'))}</text></g>
          <g className="rd-bike"><circle r="24" className="rd-halo" /><circle cx="-13" cy="6" r="7" /><circle cx="12" cy="7" r="6" /><path d="M-13 6l5-14h-5M-8-8l6 14M-2 6h14M0 6V-10h-4" /><path className="rd-tip" d="M1-9h10l7 8v5H1z" /></g>
        </svg>
        <dl className="rd-stats">
          <div><dt>{say(x('Homes', 'Rumah'))}</dt><dd><span className="rd-n" /> <small>/ 125</small></dd></div>
          <div><dt>{say(x('Load', 'Muatan'))}</dt><dd><span className="rd-kg" /> <small>kg</small><span className="rd-load"><i /></span></dd></div>
          <div><dt>{say(x('Distance', 'Jarak'))}</dt><dd><span className="rd-km" /> <small>km</small></dd></div>
        </dl>
      </div>
      <Steps items={roundSteps} />
    </div>
  )
}

/* ---- Ring Light: the technical drawing puts itself together, 1 unit is 1 mm ---- */
const arcs = [
  ['1', 'M87.5 190A142.5 142.5 0 01372.5 190', 0, -46], ['2', 'M87.5 190V290', -54, 0], ['3', 'M372.5 190V290', 54, 0], ['4', 'M87.5 290A142.5 142.5 0 00372.5 290', 0, 0],
]
const lampSteps = [
  [x('Wooden stand', 'Dudukan kayu'), x('A round base of 150 mm and a holder block.', 'Alas bundar 150 mm dan balok penahan.')],
  [x('Oval frame', 'Rangka oval'), x('4 frame sections, 300 mm wide.', '4 bagian rangka, lebar 300 mm.')],
  [x('LED on', 'LED menyala'), x('Light runs through parts 1 to 3.', 'Cahayanya ada di komponen 1 sampai 3.')],
  [x('Phone holder', 'Dudukan ponsel'), x('Turns between horizontal and vertical.', 'Bisa diputar dari mendatar ke tegak.')],
]
const lampAt = [0, .16, .48, .68]
function drawLamp(el, t) {
  const $ = (q) => el.querySelector(q), move = (n, dx, dy, k, o = 1) => { n.setAttribute('transform', `translate(${dx * (1 - k)} ${dy * (1 - k)})`); n.style.opacity = o }
  const a = part(t, 0, .1), b = part(t, .06, .16)
  move($('.lp-base'), 0, 34, a); move($('.lp-block'), 0, -40, b, .15 + .85 * b)
  const order = { 4: [.16, .28], 2: [.25, .36], 3: [.25, .36], 1: [.33, .44] }
  arcs.forEach(([n, , dx, dy]) => { const k = part(t, ...order[n]); move($(`.lp-${n}`), dx, n === '4' ? -30 : dy, k, .25 + .75 * k) })
  $('.lp-tags').style.opacity = 1 - part(t, .44, .5)
  el.querySelectorAll('.lp-size').forEach((n) => { n.style.opacity = part(t, .42, .5) })
  const led = part(t, .5, .66)
  el.querySelectorAll('.lp-led').forEach((n) => { n.style.strokeDashoffset = 1 - led; n.style.visibility = led ? '' : 'hidden' })
  const p = part(t, .68, .78)
  move($('.lp-hold'), 0, -40, p, p)
  $('.lp-phone').setAttribute('transform', `rotate(${-90 * part(t, .82, .96)} 230 262)`)
}
const led = 'M94 290V190A136 136 0 01366 190V290'
export function LampBuild() {
  const ref = useRef(null), say = useSay()
  useScrub(ref, drawLamp, lampAt)
  return (
    <div className="sig" ref={ref}>
      <div className="sig-stage sig-lamp">
        <svg viewBox="0 -24 460 530" role="img" aria-label={say(x('The ring light is assembled, lights up and turns the phone', 'Ring light dirakit, menyala, lalu ponselnya berputar'))}>
          <path className="lp-axis" d="M230 -16V486M40 240H420" />
          <path className="lp-led lp-glow2" pathLength="1" d={led} /><path className="lp-led lp-glow" pathLength="1" d={led} />
          <g className="lp-hold"><path className="lp-arm" d="M230 396V330l14-22v-46" /><g className="lp-phone"><rect x="164" y="226" width="132" height="72" rx="9" /><rect x="176" y="232" width="108" height="60" rx="3" className="lp-screen" /><path d="M218 226v-7h24v7M218 298v7h24v-7" /></g></g>
          {arcs.map(([n, d]) => <g key={n} className={`lp-${n}`}><path className="lp-out" d={d} /><path className="lp-in" d={d} /></g>)}
          <path className="lp-led lp-core" pathLength="1" d={led} />
          <g className="lp-block"><rect x="200" y="395" width="60" height="51" rx="5" /><path d="M206 408c14 5 34 5 48 0M206 424c14 5 34 5 48 0" /></g>
          <g className="lp-base"><rect x="155" y="446" width="150" height="17" rx="6" /></g>
          <g className="lp-tags"><text x="230" y="-14">1</text><text x="14" y="244">2</text><text x="446" y="244">3</text><text x="112" y="424">4</text><text x="280" y="396">5</text><text x="318" y="460">6</text></g>
          <g className="lp-size"><path d="M80 490H380M80 482v16M380 482v16" /><rect x="196" y="480" width="68" height="20" /><text x="230" y="495">300 mm</text></g>
          <g className="lp-size"><path d="M424 40V463M416 40h16M416 463h16" /><rect x="414" y="216" width="20" height="72" /><text transform="translate(429 252) rotate(-90)">423 mm</text></g>
        </svg>
      </div>
      <Steps items={lampSteps} />
    </div>
  )
}
