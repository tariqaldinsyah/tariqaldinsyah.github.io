import { Slide } from './SwipeBar'
import { useMemo, useState } from 'react'
import { useSettings } from '../lib/settings'
import { useWidth } from '../lib/useWidth'
import { flows, nodes, roles, tools, zones } from '../content/householdMap'
import { reduced } from '../motion/scroll'
import { Icon } from './ui'
import { useFlows, useSeen } from '../motion/useFlows'

const useSay = () => { const { lang } = useSettings(); return (v) => (typeof v === 'string' ? v : v[lang]) }
const H = 88, VG = 56, HG = 36, PAD = 32, ZG = 24 // box height, gaps between boxes, side margin of a sheet, gap between sheets
const FOOT = 56, LANE = 36 // room below a group, and where the lines between groups run in it

/* A line through the given points with soft corners and an arrow at the end. */
function route(pts) {
  let d = `M${pts[0]}`
  for (let i = 1; i < pts.length - 1; i++) {
    const [p, q, r] = [pts[i - 1], pts[i], pts[i + 1]]
    const cut = (m) => { const l = Math.hypot(m[0] - q[0], m[1] - q[1]), k = Math.min(8, l / 2) / (l || 1); return [q[0] + (m[0] - q[0]) * k, q[1] + (m[1] - q[1]) * k] }
    d += `L${cut(p)}Q${q} ${cut(r)}`
  }
  return `${d}L${pts.at(-1)}`
}
function Arrow({ pts, stop, className, style }) {
  const [a, b] = pts.slice(-2), w = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI
  return <g className={className} style={style}><path className="bp-line" pathLength="1" d={route(pts)} /><path className="bp-tip" d={stop ? 'M0 -8V8' : 'M-7 -5L0 0L-7 5'} transform={`translate(${b}) rotate(${w})`} /></g>
}

/* Where every box sits and how the lines run, in pixels, so the drawing stays sharp at any width. */
function plan(width) {
  const cw = (width - 2 * PAD - 5 * HG) / 6
  let y = 0
  const at = {}, sheets = []
  const groups = zones.map((z) => {
    if (z.alone) y += ZG
    const head = z.loop ? 88 : 64, top = y, h = head + z.rows * H + (z.rows - 1) * VG + (z.id === 'watch' || z.id === 'replace' || z.alone ? 24 : FOOT)
    nodes.filter((n) => n.zone === z.id).forEach((n) => {
      const w = cw * (n.span ?? 1) + HG * ((n.span ?? 1) - 1), x = PAD + (n.col - 1) * (cw + HG), t = top + head + (n.row - 1) * (H + VG)
      at[n.id] = { x, y: t, w, r: x + w, b: t + H, cx: x + w / 2, cy: t + H / 2 }
    })
    y += h
    if (z.alone || !sheets.length) sheets.push({ top, h }); else sheets.at(-1).h += h
    return { ...z, top }
  })
  const L = [], T = []
  const line = (a, b, pts, o) => L.push({ a, b, pts, ...o })
  const row = (a, b) => (at[a].x < at[b].x ? [[at[a].r, at[a].cy], [at[b].x, at[b].cy]] : [[at[a].x, at[a].cy], [at[b].r, at[b].cy]])
  const down = (a, b) => [[at[a].cx, at[a].b], [at[b].cx, at[b].y]]
  const chain = (...ids) => ids.slice(1).forEach((b, i) => line(ids[i], b, row(ids[i], b)))
  const beside = (id, v, dy = VG / 2) => T.push({ on: id, x: at[id].cx + 8, y: at[id].b + dy, v })
  const stop = (id, v) => { line(id, id, [[at[id].cx, at[id].b], [at[id].cx, at[id].b + 20]], { stop: true }); beside(id, v, 14) }
  chain('io', 'source', 're', 'ps', 'dash', 'board')
  chain('upload', 'call', 'assign', 'visit', 'back', 'done')
  chain('scan', 'refurb', 'clean', 'physical', 'works', 'finish'); chain('stockup', 'sn', 'scannew', 'inbound')
  chain('ticket', 'approve', 'wo', 'out', 'collect', 'install')
  chain('rtake', 'rbring', 'rold', 'rback')
  chain('bupload', 'chat', 'bassign', 'bvisit', 'pay', 'bdone')
  stop('call', 'refuses'); stop('visit', 'cancelled'); stop('approve', 'rejected')
  // the checks: cleaned first and then on to the next one, or out of stock
  line('clean', 'cleaning', down('clean', 'cleaning')); beside('clean', 'dirty'); T.at(-1).to = 'cleaning'; line('physical', 'reject', down('physical', 'reject')); beside('physical', 'bad', 16); T.at(-1).to = 'reject'
  { const a = at.cleaning, b = at.physical, m = a.r + 14; line('cleaning', 'physical', [[a.r, a.cy], [m, a.cy], [m, b.cy], [b.x, b.cy]]) }
  { const a = at.works, b = at.reject, m = a.b + 32, x = b.r - 24; line('works', 'reject', [[a.cx, a.b], [a.cx, m], [x, m], [x, b.y]]); beside('works', 'fails', 16); T.at(-1).to = 'reject' }
  // new stock that already carries a serial number skips the scan
  { const a = at.sn, b = at.inbound, m = a.y - 24; line('sn', 'inbound', [[a.cx, a.y], [a.cx, m], [b.cx, m], [b.cx, b.y]]); T.push({ on: 'sn', to: 'inbound', x: at.scannew.cx, y: m, v: 'hasSn', mid: true }) }
  // back to an earlier step
  { const a = at.call, t = a.y - 20; line('call', 'call', [[a.cx + 28, a.y], [a.cx + 28, t], [a.cx - 28, t], [a.cx - 28, a.y]]); T.push({ on: 'call', to: 'call', x: a.cx, y: t - 12, v: 'again', mid: true }) }
  { const a = at.visit, b = at.assign, t = a.y - 20; line('visit', 'assign', [[a.cx, a.y], [a.cx, t], [b.cx, t], [b.cx, b.y]]); T.push({ on: 'visit', to: 'assign', x: (a.cx + b.cx) / 2, y: t - 12, v: 'later', mid: true }) }
  // from one group to the next, along the margins
  const far = 9, near = 21, edge = width - PAD / 2
  { const a = at.source, b = at.ticket, m = a.b + LANE; line('source', 'ticket', [[a.cx, a.b], [a.cx, m], [far, m], [far, b.cy], [b.x, b.cy]]); beside('source', 'ours', 18); T.at(-1).to = 'ticket' }
  { const a = at.back, b = at.scan, m = a.b + LANE; line('back', 'scan', [[a.cx, a.b], [a.cx, m], [near, m], [near, b.cy], [b.x, b.cy]]); T.push({ on: 'back', to: 'scan', x: at.assign.cx, y: m, v: 'dismantle', mid: true }) }
  { const a = at.rback, b = at.scan; line('rback', 'scan', [[a.x, a.cy], [near, a.cy], [near, b.cy], [b.x, b.cy]]) }
  for (const id of ['finish', 'inbound']) { const a = at[id], b = at.approve, m = at.inbound.b + LANE; line(id, 'approve', [[a.r, a.cy], [edge, a.cy], [edge, m], [b.cx, m], [b.cx, b.y]]) }
  T.push({ on: 'finish', to: 'approve', x: at.physical.cx, y: at.inbound.b + LANE, v: 'source', mid: true })
  line('out', 'rtake', down('out', 'rtake')); beside('out', 'swap', 24); T.at(-1).to = 'rtake'
  return { at, groups, sheets, L, T, height: y }
}

/* On a phone the same steps form one list. What only makes sense in the drawing is told in the notes of a box. */
function inOrder(zone) {
  const list = nodes.filter((n) => n.zone === zone && n.kind !== 'end' && !n.drawn && !n.before)
  nodes.filter((n) => n.zone === zone && n.before).forEach((n) => list.splice(list.findIndex((m) => m.id === n.before), 0, n))
  return list
}

const words = {
  again: { en: 'no answer, call again', id: 'tidak diangkat, ulangi' }, later: { en: 'rescheduled', id: 'jadwal diundur' }, refuses: { en: 'refuses, closed', id: 'menolak, ditutup' }, cancelled: { en: 'cancelled, closed', id: 'dibatalkan, ditutup' }, rejected: { en: 'rejected, closed', id: 'ditolak, ditutup' },
  hasSn: { en: 'yes, already has an SN', id: 'sudah ada SN' }, ours: { en: 'yes, collected from the warehouse', id: 'ya, diambil di gudang' }, dismantle: { en: 'device from Dismantle', id: 'barang dari Dismantle' }, dirty: { en: 'not clean', id: 'tidak bersih' }, bad: { en: 'not good', id: 'tidak baik' }, fails: { en: 'fails', id: 'tidak lolos' },
  source: { en: 'ready stock, new or refurbished', id: 'stok siap pakai, baru atau refurbish' }, swap: { en: 'for a Replacement', id: 'untuk Replacement' },
}

/* The phone list: all modules, folded, or only the steps of the chosen flow or role. */
function List({ flow, role, off, box, say }) {
  if (flow) return <section className="bp-zone"><h4>{say(flows[flow].name)}</h4><ol className="bp-rail">{flows[flow].ids.map((id) => box(by[id]))}</ol></section>
  const list = zones.map((z) => [z, inOrder(z.id).filter((n) => !off(n.id))]).filter(([, steps]) => steps.length)
  if (role) return list.map(([z, steps]) => <section key={z.id} className={`bp-zone ${z.id} loose`}><h4>{say(z.title)}</h4><ol>{steps.map((n) => box(n))}</ol></section>)
  return list.map(([z, steps], i) => (
    <details key={z.id} className={`bp-zone ${z.id}`} open={i === 0}>
      <summary><h4>{say(z.title)}</h4><small>{steps.length} {say({ en: 'steps', id: 'langkah' })}</small><Icon name="chev16" /></summary>
      <ol className={z.id === 'watch' ? undefined : 'bp-rail'}>{steps.map((n) => box(n))}</ol>
    </details>
  ))
}

const by = Object.fromEntries(nodes.map((n) => [n.id, n]))
const links = plan(1200).L
/* a stock or an end has no owner of its own: it belongs to every role that sends something there or takes it from there */
const mine = (id, role) => (by[id].who ?? by[id].owner ? (by[id].who ?? by[id].owner) === role : links.some(({ a, b }) => (a === id && by[b].who === role) || (b === id && by[a].who === role)))

export default function Blueprint() {
  const say = useSay()
  const { still: calm } = useSettings() // the pause button of the whole site
  const [ref, width] = useWidth()
  const [role, setRole] = useState(null)
  const [flow, setFlow] = useState(null)
  const [round, setRound] = useState(0) // the same route can be played again
  const [paused, setPaused] = useState(false)
  const [done, setDone] = useState(false)
  const wide = width >= 1040
  const p = useMemo(() => (wide ? plan(width) : null), [wide, width])
  const seen = useSeen(ref, wide)
  const play = (name) => { setFlow(name); setRole(null); setPaused(false); setDone(false); setRound((n) => n + 1) }
  useFlows({ sheet: ref, plan: width ? p : null, draw: route, flow, role, round, paused: paused || (calm && !flow), onEnd: () => setDone(true) })
  const path = flow && flows[flow].ids
  const off = (id) => (path ? !path.includes(id) : role && !mine(id, role))
  const cut = ({ a, b, stop }) => (path ? stop || path.indexOf(b) !== path.indexOf(a) + 1 || !path.includes(a) : role && (off(a) || !by[a].who) && (off(b) || !by[b].who))
  const mute = (l) => (path ? cut(p.L.find((k) => k.a === l.on && (k.b === l.to || k.b === l.on || !l.to)) ?? {}) : role && off(l.on) && (!l.to || off(l.to)))
  const come = (id, more = '') => `${more}${!wide || seen(by[id].zone) ? ' in' : ' wait'}`
  const late = (id, plus = 0) => ({ '--d': `${(zones.find((z) => z.id === by[id].zone).id === 'replace' ? 5 - by[id].col : by[id].col) * 110 + (by[id].row - 1) * 200 + plus}ms` })
  const box = (n, style) => (
    <li key={n.id} data-box={n.id} className={come(n.id, `bp-box ${n.kind ?? ''}${n.start ? ' start' : ''}${off(n.id) ? ' dim' : ''}`)} style={{ ...style, ...late(n.id) }}>
      <b>{say(n.name)}</b>{n.who ? <small>{say(roles[n.who])}{n.tool && `, ${say(tools[n.tool])}`}{n.text && `, ${say(n.text)}`}</small> : n.text && <small>{say(n.text)}</small>}
      {!wide && <i className="bp-run" aria-hidden="true" />}{!wide && n.alt && <span className="bp-alt">{n.alt.map((a, i) => <small key={i}>{say(a)}</small>)}</span>}
    </li>
  )
  const still = reduced()
  return (
    <div className="bp">
      <div className="bp-tools">
        <span>{say(still ? { en: 'Flow', id: 'Alur' } : { en: 'Play a flow', id: 'Putar alur' })}</span>
        <Slide><div className="bp-roles" role="group" aria-label={say({ en: 'Play one flow', id: 'Putar satu alur' })}>
          <button type="button" aria-pressed={!flow} onClick={() => play(null)}>{say({ en: 'All flows', id: 'Semua alur' })}</button>
          {Object.entries(flows).map(([k, v]) => <button key={k} type="button" aria-pressed={flow === k} onClick={() => play(k)}>{say(v.name)}</button>)}
          {!still && (flow || (wide && !calm)) && <button type="button" className="bp-pause" onClick={() => (done && flow ? play(flow) : setPaused(!paused))}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={done && flow ? 'M18.5 9A7.5 7.5 0 1019.5 13M19 4v5h-5' : paused ? 'M8 5l11 7-11 7z' : 'M8 5v14M16 5v14'} /></svg>
            {say(done && flow ? { en: 'Replay', id: 'Ulangi' } : paused ? { en: 'Continue', id: 'Lanjutkan' } : { en: 'Pause', id: 'Jeda' })}
          </button>}
        </div></Slide>
        <span>{say({ en: 'Show a role', id: 'Lihat per role' })}</span>
        <Slide><div className="bp-roles" role="group" aria-label={say({ en: 'Show the work of one role', id: 'Tampilkan pekerjaan satu role' })}>
          {[null, ...Object.keys(roles)].map((r) => <button key={r ?? 'all'} type="button" aria-pressed={role === r} onClick={() => { setRole(r); setFlow(null) }}>{r ? say(roles[r]) : say({ en: 'All roles', id: 'Semua role' })}</button>)}
        </div></Slide>
      </div>
      <div ref={ref} className={wide ? 'bp-sheet' : 'bp-list'} style={wide ? { height: p.height } : undefined}>
        {wide ? <>
          {p.sheets.map((z) => <div key={z.top} className="bp-zone" style={{ top: z.top, height: z.h }} />)}
          {p.groups.map((z) => <h4 key={z.id} data-group={z.id} style={{ top: z.top }}>{say(z.title)}</h4>)}
          <svg width={width} height={p.height} aria-hidden="true">
            {p.L.map((l, i) => <Arrow key={i} pts={l.pts} stop={l.stop} className={come(l.a, cut(l) ? 'dim' : '')} style={late(l.a, 160)} />)}
            {!still && Object.keys(flows).map((k) => <circle key={k} data-dot={k} r="6" style={{ opacity: 0 }} />)}
          </svg>
          {p.T.map((l, i) => <span key={i} className={come(l.on, `bp-label${l.mid ? ' mid' : ''}${mute(l) ? ' dim' : ''}`)} style={{ left: l.x, top: l.y, ...late(l.on, 400) }}>{say(words[l.v])}</span>)}
          <ol>{nodes.map((n) => { const q = p.at[n.id]; return box(n, { left: q.x, top: q.y, width: q.w, height: H }) })}</ol>
        </> : <List {...{ flow, role, off, box, say }} />}
      </div>
      <ul className="bp-key"><li><i className="bp-box" />{say({ en: 'Step', id: 'Langkah' })}</li><li><i className="bp-box stock" />{say({ en: 'Ready stock', id: 'Stok siap pakai' })}</li>{wide && <li><svg width="24" height="16" aria-hidden="true"><path d="M0 8H20M20 1V15" /></svg>{say({ en: 'Stops here', id: 'Berhenti di sini' })}</li>}</ul>
    </div>
  )
}
