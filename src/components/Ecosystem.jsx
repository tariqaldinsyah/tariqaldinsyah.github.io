import { Icon, Img } from './ui'
import { useSettings } from '../lib/settings'
import { useWidth } from '../lib/useWidth'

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
const MIN = 890 // below this the map and the flow are stacked

function Module({ m, style }) {
  const { t } = useSettings()
  return <div className="eco-module" style={style}><Icon name={m[0]} /><div><b>{t(m[1])}</b><span>{t(m[2])}</span></div></div>
}
function User({ u, style }) {
  const { t } = useSettings()
  return <div className="eco-user" style={style}><h4><Icon name={u[0]} size={20} />{t(u[1])}</h4><p>{t(u[2])}</p><small>{t(u[3])}</small></div>
}

export function EcosystemMap() {
  const { t } = useSettings()
  const [ref, w] = useWidth()
  const W = w + 2
  if (w && W < MIN) {
    return (
      <div className="eco-stack" ref={ref}>
        <div className="eco-hub"><Img name="coopin-logo" alt="CoopIn" /></div>
        <div className="eco-stack-modules">{modules.map((m) => <Module key={m[1]} m={m} />)}</div>
        <h3>{t('Inside the cooperative')}</h3>
        <div className="eco-stack-users">{users.slice(0, 2).map((u) => <User key={u[1]} u={u} />)}</div>
        <h3>{t('In the market')}</h3>
        <div className="eco-stack-users">{users.slice(2).map((u) => <User key={u[1]} u={u} />)}</div>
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
          <path d={`M${cx} ${cy}V${top}` + pos.slice(1).map(([x, y]) => `M${cx} ${cy}L${x} ${y}`).join('') + `M${L} ${up}H${cx - DX}M${Rt} ${up}H${cx + DX}M${L} ${low}H${cx - DL}M${Rt} ${low}H${cx + DL}`} />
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

const Arrow = () => <svg className="flow-arrow" width="38" height="12" viewBox="0 0 38 12" aria-hidden="true"><path d="M0 6h37M31 0l6 6-6 6" /></svg>

export function ValueFlow() {
  const { t } = useSettings()
  const step = (a, b, cls = '') => <li className={`flow-step ${cls}`}><b>{t(a)}</b><span>{t(b)}</span></li>
  return (
    <div className="flow">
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
