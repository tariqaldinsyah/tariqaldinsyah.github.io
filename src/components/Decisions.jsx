import { useSettings } from '../lib/settings'

/* Small wireframes, one pair per decision: the option left behind and the option taken. All on a 240 x 132 sheet. */
const phone = (kids) => <><rect x="78" y="6" width="84" height="120" rx="10" />{kids}</>
const dots = (n, y, on = '', r = 5) => Array.from({ length: n }, (_, i) => <circle key={`${y}-${i}`} cx={93 + (i % 4) * 18} cy={y + Math.floor(i / 4) * 17} r={r} className={on || 'f'} />)
const bar = (x, y, w, c = 'f', h = 4) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={Math.min(h / 2, 6)} className={c} />
const art = {
  modules: [
    <>{[20, 90, 160].map((x) => <g key={x}><rect x={x} y="28" width="60" height="76" rx="6" />{bar(x + 10, 40, 40)}{bar(x + 10, 54, 26)}{bar(x + 10, 68, 34)}{bar(x + 10, 82, 20)}</g>)}</>,
    <>{[20, 90, 160].map((x) => <g key={x}><rect x={x} y="16" width="60" height="34" rx="6" />{bar(x + 10, 31, 40)}<path d={`M${x + 30} 50V78`} /></g>)}<rect x="20" y="78" width="200" height="38" rx="6" />{[30, 95, 160].map((x) => bar(x, 88, 50, 'on', 18))}</>,
  ],
  middle: [
    <>{[24, 66, 108].map((y) => <g key={y}><circle cx="44" cy={y} r="12" /><path d={`M56 ${y}L184 66`} /></g>)}<circle cx="198" cy="66" r="14" /></>,
    <>{[24, 66, 108].map((y) => <g key={y}><circle cx="36" cy={y} r="12" /><path d={`M48 ${y}C74 ${y} 74 66 100 66`} /></g>)}<path d="M140 66H190" /><circle cx="204" cy="66" r="14" /><rect x="100" y="46" width="40" height="40" rx="8" className="on" /></>,
  ],
  spec: [
    <>{[[24, 18], [96, 40], [168, 14]].map(([x, y]) => <g key={x}><rect x={x} y={y} width="48" height="76" rx="6" />{bar(x + 8, y + 12, 32)}{bar(x + 8, y + 24, 20)}</g>)}</>,
    <><rect x="24" y="16" width="72" height="100" rx="6" />{[30, 44, 58, 72, 86].map((y, i) => bar(36, y, [48, 38, 48, 28, 42][i], 'on'))}<path d="M96 66H124M124 34V98M124 34H148M124 66H148M124 98H148" />{[20, 52, 84].map((y) => <rect key={y} x="148" y={y} width="68" height="28" rx="6" />)}</>,
  ],
  tabs: [
    phone(<>{bar(88, 18, 64, 'f', 16)}{dots(4, 48)}{dots(9, 70)}</>),
    phone(<>{bar(88, 18, 64, 'f', 16)}<rect x="88" y="44" width="64" height="14" rx="7" />{bar(120, 44, 32, 'on', 14)}{dots(8, 74)}</>),
  ],
  balance: [
    <><rect x="60" y="40" width="120" height="52" rx="10" /><circle cx="84" cy="66" r="10" className="f" />{bar(104, 58, 52)}{bar(104, 70, 34)}</>,
    <>{[20, 126].map((x, i) => <g key={x}><rect x={x} y="24" width="94" height="42" rx="10" /><circle cx={x + 20} cy="45" r="8" className={i ? 'f-on' : 'on'} />{bar(x + 36, 38, 44)}{bar(x + 36, 49, 28)}<path d={`M${x + 47} 66V82`} />{bar(x + 14, 86, 66)}{bar(x + 14, 98, 50)}{bar(x + 14, 110, 58)}</g>)}</>,
  ],
  grid: [
    phone(<>{dots(14, 26, '', 6)}{bar(88, 100, 64, 'f', 14)}</>),
    phone(<>{dots(7, 26, '', 6)}<circle cx="147" cy="43" r="6" className="on" />{bar(88, 64, 64, 'f', 30)}{bar(88, 102, 40)}</>),
  ],
  swap: [
    <><rect x="70" y="26" width="100" height="80" rx="10" className="dash" /><path d="M92 76h56M98 76v-8l8-12h28l8 12v8" /><circle cx="106" cy="78" r="6" /><circle cx="134" cy="78" r="6" /></>,
    <>{[24, 128].map((x) => <rect key={x} x={x} y="26" width="88" height="80" rx="10" />)}<path d="M50 54h30v14a10 10 0 01-10 10H60a10 10 0 01-10-10zM80 58h5a5 5 0 010 11h-5M48 86h36" /><path d="M150 58h42l-8-8M194 74h-42l8 8" /></>,
  ],
  stage: [
    <><circle cx="50" cy="66" r="20" /><path d="M70 66H160M152 58l8 8-8 8" /><rect x="164" y="46" width="48" height="40" rx="6" />{bar(174, 58, 28)}{bar(174, 70, 18)}</>,
    <><circle cx="32" cy="66" r="16" /><path d="M48 66H66M140 66H164" /><rect x="66" y="26" width="74" height="80" rx="8" />{[0, 1, 2].map((i) => bar(76 + i * 20, 38, 14, 'on', 24))}{[0, 1, 2].map((i) => bar(76 + i * 20, 70, 14, 'on', 24))}<rect x="164" y="46" width="52" height="40" rx="6" />{bar(174, 58, 30)}{bar(174, 70, 20)}</>,
  ],
  order: [
    <><rect x="66" y="8" width="108" height="116" rx="8" /><rect x="76" y="18" width="88" height="34" rx="5" className="dash" />{bar(84, 28, 40)}{bar(84, 38, 26)}{[76, 122].map((x) => <rect key={x} x={x} y="58" width="42" height="22" rx="4" />)}{[78, 92, 106, 120, 134, 148].map((x, i) => <rect key={x} x={x} y={114 - [8, 14, 18, 12, 20, 10][i]} width="9" height={[8, 14, 18, 12, 20, 10][i]} className="f" />)}</>,
    <><rect x="66" y="8" width="108" height="116" rx="8" />{bar(76, 18, 42, 'on', 16)}{bar(122, 18, 42, 'on', 16)}{[78, 92, 106, 120, 134, 148].map((x, i) => <rect key={x} x={x} y={84 - [16, 26, 38, 22, 42, 18][i]} width="9" height={[16, 26, 38, 22, 42, 18][i]} className="on" />)}<rect x="76" y="94" width="88" height="22" rx="5" className="dash" /></>,
  ],
  groups: [
    <>{Array.from({ length: 11 }, (_, i) => <rect key={i} x={54 + (i % 4) * 34} y={18 + Math.floor(i / 4) * 34} width="28" height="28" rx="4" />)}</>,
    <><rect x="46" y="8" width="148" height="16" rx="8" className="on" />{[[34, 3], [68, 5], [102, 3]].map(([y, n]) => <g key={y}>{bar(46, y + 9, 24)}{Array.from({ length: n }, (_, i) => <rect key={i} x={82 + i * 23} y={y} width="19" height="22" rx="4" />)}</g>)}</>,
  ],
  steps: [
    <><rect x="72" y="6" width="96" height="120" rx="8" />{Array.from({ length: 12 }, (_, i) => bar(82 + (i % 2) * 40, 16 + Math.floor(i / 2) * 15, 36, 'f', 9))}{bar(100, 110, 40, 'f', 9)}</>,
    <>{[22, 128].map((x, k) => <g key={x}><rect x={x} y="12" width="90" height="108" rx="8" />{bar(x + 10, 21, 33, 'on')}{bar(x + 47, 21, 33, k ? 'on' : 'f')}{[34, 47, 60, 73].map((y) => bar(x + 10, y, 70, 'f', 8))}{bar(x + 10, 98, 70, 'on', 12)}</g>)}<path d="M113 66h13M121 61l5 5-5 5" /></>,
  ],
  cards: [
    phone(<>{bar(88, 20, 64, 'f', 28)}{dots(12, 64)}</>),
    phone(<>{bar(88, 20, 64, 'f', 24)}{[88, 110, 132].map((x) => bar(x, 50, 20, 'on', 24))}{dots(8, 90)}</>),
  ],
}
const Sketch = ({ name, i }) => <svg className="rk-line" viewBox="0 0 240 132" aria-hidden="true">{art[name][i]}</svg>
const Sign = ({ yes }) => <svg className={`pick-sign${yes ? ' yes' : ''}`} viewBox="0 0 24 24" aria-hidden="true"><path d={yes ? 'M6.5 12.5l3.7 3.7L17.5 8.5' : 'M8 8l8 8M16 8l-8 8'} /></svg>

export default function Decisions({ items }) {
  const { t, lang } = useSettings()
  return (
    <ol className="picks">{items.map((d, i) => (
      <li className="pick" key={i}>
        <div className="pick-why"><span className="num">{i + 1}</span><h3>{d.title[lang]}</h3><p>{d.why[lang]}</p></div>
        <div className="rk-grid rk-2">
          <div className="rk-tile pick-no"><Sketch name={d.art} i={0} /><small><Sign />{t('Not taken')}</small><b>{d.a[lang]}</b></div>
          <div className="rk-tile pick-yes"><Sketch name={d.art} i={1} /><small><Sign yes />{t('Chosen')}</small><b>{d.b[lang]}</b></div>
        </div>
      </li>
    ))}</ol>
  )
}
