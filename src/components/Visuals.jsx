import { useSettings } from '../lib/settings'
import Cells from './Cells'
import { Img } from './ui'

/* How the small lists and tables of a case study are drawn. No decoration: a picture is a real screen, photo or
   render of the project, a line is a sequence, a bar is a weight, a filled surface is the choice that was made. */
const en = (v) => (typeof v === 'string' ? v : v.en)
const useSay = () => { const { lang } = useSettings(); return (v) => (typeof v === 'string' ? v : v[lang]) }
const pair = (a, b) => ({ en: a, id: b })
const chosen = /\s*\((chosen|dipilih)\)/
/* a number and its unit stay on one line */
const unit = (v) => v.replace(/(\d) (?=(?:V|Ah|A|W|N|km|mm|cm|m|kg|g|kWh)\b)/g, '$1\u00a0')
const Mark = ({ d }) => <svg className="v-mark" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
const yes = 'M6 12.5l4 4L18 8', no = 'M7 7l10 10M17 7L7 17', plus = 'M12 6v12M6 12h12', minus = 'M6 12h12'
const Chosen = ({ text = pair('Chosen', 'Dipilih') }) => <em className="v-tag"><Mark d={yes} />{useSay()(text)}</em>

/* a value and what is left of the line under it */
function Value({ children }) {
  const [, main, rest] = children.match(/^(.*?)(?:(?:, |: )(.*))?$/)
  return <span className="v-value"><b className={/\d/.test(main) ? 'is-num' : undefined}>{unit(main)}</b>{rest && <span>{unit(rest)}</span>}</span>
}

/* names on the left, what they mean on the right */
export function Lines({ rows, facts }) {
  const say = useSay()
  return <dl className={`v-lines${facts ? ' facts' : ''}`}>{rows.map(([a, b]) => <div key={en(a)}><dt>{say(a)}</dt><dd>{facts ? <Value>{say(b)}</Value> : say(b)}</dd></div>)}</dl>
}

/* the same lines beside a picture of the thing itself */
export function Story({ photo, flip, ...rest }) {
  const say = useSay()
  return <div className={`v-story${flip ? ' flip' : ''}${rest.rows.length > 7 ? ' long' : ''}`}><figure><Img name={photo[0]} alt={say(photo[1])} style={photo[2] === 'whole' ? { objectFit: 'contain' } : { objectPosition: photo[2] }} /></figure><Lines {...rest} /></div>
}

/* one panel, one column for each item */
export function Columns({ rows, facts, big, on }) {
  const say = useSay()
  return <Cells parts={2} className={`v-cols${big ? ' big' : ''}${facts ? ' facts' : ''}`} items={rows.map(([a, b]) => <><b className={en(a) === on ? 'on' : undefined}>{say(a)}</b>{facts ? <Value>{say(b)}</Value> : <span>{say(b)}</span>}</>)} />
}

/* what the product needs, pointed at the part that answers it */
export function Callouts({ rows, photo, points, head }) {
  const say = useSay()
  const half = rows.length / 2
  const item = ([a, b, c], i) => <li key={en(a)}><span className="num">{i + 1}</span><div><b>{say(a)}</b><p>{say(b)}</p><small>{say(head[2])}: {say(c)}</small></div></li>
  return <div className="v-call"><ol>{rows.slice(0, half).map(item)}</ol>
    <div className="v-stage"><div><Img name={photo[0]} alt={say(photo[1])} />
      {points.map(([px, py], i) => <i key={i} style={{ left: `${px}%`, top: `${py}%` }}>{i + 1}</i>)}</div></div>
    <ol start={half + 1}>{rows.slice(half).map((r, i) => item(r, i + half))}</ol></div>
}

/* two states of the same thing: the old one quiet, the new one lit */
export function Split({ head, rows, narrow, from = 1, neutral, step }) {
  const say = useSay()
  return <Cells narrow={narrow} parts={3} className="v-split" items={rows.map((r) => <><span className="v-name"><b>{say(r[0])}</b>{step && from > 1 && <small>{say(r[1])}</small>}</span>
    <span className="v-old"><small>{!neutral && !step && <Mark d={no} />}{say(head[from])}</small><span>{say(r[from])}</span></span>
    <span className="v-new"><small>{!neutral && !step && <Mark d={yes} />}{say(head[from + 1])}</small><span>{say(r[from + 1])}</span></span></>)} />
}

/* what speaks for it, what speaks against it */
export function Signs({ rows, score, on, narrow, flows, photos }) {
  const say = useSay()
  const best = score && Math.max(...rows.map((r) => +r[3]))
  const cell = ([name, a, b, n], i) => {
    const lit = chosen.test(say(name)) || en(name) === on || (score && +n === best)
    return <>{score && <Rider lean={[48, 0, 24][+n - 1]} />}{flows && <Flow steps={flows[i]} lit={lit} />}
      <span className={`v-name${lit ? ' lit' : ''}`}><b>{say(name).replace(chosen, '')}</b>{score ? <Score n={+n} /> : lit && <Chosen text={en(name) === on ? pair('Used here', 'Dipakai') : undefined} />}</span>
      <span className="v-sign yes"><Mark d={plus} /><span>{say(a)}</span></span><span className="v-sign"><Mark d={minus} /><span>{say(b)}</span></span></>
  }
  if (photos) return <div className="v-groups">{photos.map(([part, name]) => <div key={en(part)}><figure><Img name={name} alt="" /><figcaption>{say(part)}</figcaption></figure><Cells parts={3} className="v-signs" items={rows.filter((r) => en(r[0]) === en(part)).map((r) => cell(r.slice(1)))} /></div>)}</div>
  return <Cells narrow={narrow} parts={score || flows ? 4 : 3} className="v-signs" items={rows.map(cell)} />
}
const Score = ({ n }) => <span className="v-score"><small>{useSay()(pair('Score', 'Skor'))} {n}/3</small>{[1, 2, 3].map((i) => <i key={i} className={i <= n ? 'f' : undefined} />)}</span>
const Flow = ({ steps }) => { const say = useSay(); return <span className="v-flow">{steps.map((s, i) => <span key={i}>{say(s)}</span>)}</span> }
/* a rider seen from the side, leaning forward by a number of degrees */
function Rider({ lean }) {
  const r = lean * Math.PI / 180, x = 34 + Math.sin(r) * 30, y = 66 - Math.cos(r) * 30
  return <svg className="v-rider" viewBox="0 8 96 84" aria-hidden="true"><path d="M34 66V20" className="dim dash" />{lean > 0 && <path d={`M34 34A32 32 0 01${34 + Math.sin(r) * 32} ${66 - Math.cos(r) * 32}`} className="dim" />}<circle cx={x + Math.sin(r) * 11 + 1} cy={y - Math.cos(r) * 11 - 1} r="8" /><path d={`M34 66L${x} ${y}M${x} ${y + 3}L${x + 12} ${y + 20}L72 48M34 66L58 68L54 88H64`} /><path d="M24 70H42M72 48L66 42M72 48L80 84" className="dim" /></svg>
}

/* options side by side, the chosen one lit from top to bottom */
export function Options({ head, rows, on }) {
  const say = useSay()
  const cols = head.slice(1)
  const lit = cols.findIndex((h) => chosen.test(say(h)) || on?.includes(en(h)))
  return <table className="v-options" style={{ '--c': cols.length }}>
    <thead><tr><td />{cols.map((h, i) => <th key={i} scope="col" className={i === lit ? 'on' : undefined}><Wheels name={en(h)} />{say(h).replace(chosen, '')}{i === lit && en(h) !== 'Must have' && <Chosen />}</th>)}</tr></thead>
    <tbody>{rows.map((r, k) => <tr key={k}><th scope="row">{say(r[0])}</th>{r.slice(1).map((c, i) => <td key={i} className={i === lit ? 'on' : undefined}>{say(c)}</td>)}</tr>)}</tbody>
  </table>
}
/* the vehicle from above: where the wheels sit */
function Wheels({ name }) {
  const w = (x, y) => <rect key={`${x}${y}`} x={x - 10} y={y - 4} width="20" height="8" rx="3" className="f" />
  const art = /front/.test(name) ? <><path d="M16 32H64M64 14H104V50H64ZM92 8V56" />{w(92, 8)}{w(92, 56)}{w(18, 32)}</>
    : /back/.test(name) ? <><path d="M56 32H104M16 14H56V50H16ZM28 8V56M88 24V40" />{w(28, 8)}{w(28, 56)}{w(102, 32)}</>
      : /Gyro/.test(name) ? <><path d="M48 32H104M20 16H48V48H20ZM30 10V54M88 24V40" /><circle cx="56" cy="32" r="5" />{w(30, 10)}{w(30, 54)}{w(102, 32)}</> : null
  return art && <svg className="v-wheels" viewBox="0 0 120 64" aria-hidden="true">{art}</svg>
}

/* a sequence on one line */
export function Track({ items }) {
  return <ol className="v-track" style={{ '--n': items.length }}>{items.map(({ title, text, wrap }, i) => {
    const body = <><span className="v-node">{i + 1}</span><b>{title}</b><span>{text}</span></>
    return <li key={i}>{wrap ? wrap(body) : body}</li>
  })}</ol>
}
export function Steps({ rows }) {
  const say = useSay()
  return <Track items={rows.map(([a, b]) => ({ title: say(a), text: say(b) }))} />
}

/* the needs of one group, one note each */
export function Notes({ groups }) {
  const say = useSay()
  return <ul className="v-notes" style={{ '--n': groups.length }}>{groups.map(([a, notes]) => <li key={en(a)}><b>{say(a)}</b><ul>{notes.map((n) => <li key={en(n)}>{say(n)}</li>)}</ul></li>)}</ul>
}

const grams = (v) => { const [, n, u] = en(v).match(/([\d.]+) (kg|g)/); return n * (u === 'kg' ? 1000 : 1) }
/* parts of one whole: a single full bar, cut by size, with the names in the same order below it */
export function Whole({ items }) {
  const say = useSay()
  const sum = items.reduce((a, i) => a + i.size, 0), sorted = [...items].sort((a, b) => b.size - a.size)
  const share = (i) => i.size / sum * 100
  const named = items.every((i) => !i.note) // few and wide enough to carry their own name
  return <div className={`v-whole${named ? ' named' : ''}`} style={{ '--n': items.length }}>
    <div className="v-cut" aria-hidden="true">{sorted.map((i, k) => <span key={k} style={{ flexGrow: i.size, '--tone': tones[k] }}><b>{share(i) >= 8 && `${Math.round(share(i))}%`}</b>{named && <em>{say(i.name)}</em>}<i /></span>)}</div>
    <ul>{sorted.map((i, k) => <li key={en(i.name)} style={{ '--tone': tones[k] }}><b>{unit(say(i.name))}</b><Amount>{say(i.label)}</Amount>{i.note && <small>{say(i.note)}</small>}</li>)}</ul>
  </div>
}
const Amount = ({ children }) => { const [, n, rest] = children.match(/^([\d.,]+ ?(?:kg|g|%))(.*)$/); return <span className="v-kg">{unit(n)}{rest && <span>{rest}</span>}</span> }
const tones = [1, .8, .62, .47, .35, .26]
export const Weights = ({ rows }) => <Whole items={rows.map(([name, label, note]) => ({ name, label, note, size: grams(label) }))} />

export function People({ rows }) {
  const say = useSay()
  return <Cells parts={2} className="v-people" items={rows.map(([a, b]) => { const [age, years] = say(a).split(', '); return <><span className="v-who"><span className="v-age">{age.match(/\d+/)[0]}</span><span><b>{say(pair('years old', 'tahun'))}</b><small>{years}</small></span></span><span>{say(b)}</span></> })} />
}

/* from one place to the next, and what carries it; the first leg is the one this project works on */
export function Legs({ rows }) {
  const say = useSay()
  return <ol className="v-legs">{rows.map(([a, b, c]) => <li key={en(a)}><b>{say(a)}</b><i>{say(c)}</i><b>{say(b)}</b></li>)}</ol>
}

/* labels that point at the photo itself */
export function Pins({ name, alt, items }) {
  const say = useSay()
  return <div className="v-pins"><Img name={name} alt={say(alt)} /><dl>{items.map(([a, b, y]) => <div key={en(a)} style={{ '--y': `${y}%` }}><i /><span><dt>{say(a)}</dt><dd>{say(b)}</dd></span></div>)}</dl></div>
}

const parts = [
  <path key="a" d="M18 66V56a30 30 0 0160 0v10h-9V56a21 21 0 00-42 0v10z" />, <path key="b" d="M43 18h10v60H43z" />, <><path d="M43 18h10v60H43z" /><circle cx="48" cy="62" r="2.5" className="f" /></>,
  <path key="d" d="M18 30v10a30 30 0 0060 0V30h-9v10a21 21 0 01-42 0V30z" />, <path key="e" d="M24 40l28-12 22 9v24L46 73 24 64zM24 40l22 9 28-12M46 49v24" />, <path key="f" d="M12 44c0-9 16-16 36-16s36 7 36 16-16 16-36 16-36-7-36-16zM12 44v8c0 9 16 16 36 16s36-7 36-16v-8" />,
]
export function Parts({ rows, narrow }) {
  const say = useSay()
  return <Cells narrow={narrow} parts={3} className="v-parts" items={rows.map(([a, b], i) => <><svg className="v-rider" viewBox="0 8 96 84" aria-hidden="true">{parts[i]}</svg><b>{say(a)}</b><span>{say(b)}</span></>)} />
}
