import { Slide } from './SwipeBar'
import { useId, useState } from 'react'
import { apihubIcons } from '../content/apihubIcons'
import { useSettings } from '../lib/settings'
import Compare from './Compare'
import { Img } from './ui'

const Mark = ({ name }) => <svg viewBox={apihubIcons[name][0]} fill="none" aria-hidden="true" dangerouslySetInnerHTML={{ __html: apihubIcons[name][1] }} />

/* Old and new, one tab per page. */
export function PageCompare({ pages, alt }) {
  const { t } = useSettings()
  const [on, setOn] = useState(0)
  return (
    <div className="ah-pages">
      <Slide><div className="bento-tabs" role="group" aria-label={t('Page')}>{pages.map(([name], i) => <button key={name} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{t(name)}</button>)}</div></Slide>
      <Compare key={on} image={pages[on][1]} alt={alt} />
      <p className="ah-note">{t(pages[on][2])}</p>
    </div>
  )
}

/* The services page as it works in the design: 11 services in 3 groups, and a search that narrows them down. Names stay as in the product. */
const groups = [
  ['Pulsa', [['pulsa-prabayar', 'Pulsa Prabayar Telkomsel'], ['pulsa-non-telkomsel', 'Pulsa Prabayar Non Telkomsel'], ['pulsa-pascabayar', 'Pulsa Pascabayar']]],
  ['Tagihan', [['pln', 'PLN'], ['bpjs', 'BPJS'], ['telkom', 'Telkom'], ['pbb', 'PBB'], ['pdam', 'PDAM']]],
  ['Produk Digital', [['e-wallet', 'Topup e-Wallet'], ['voucher', 'Voucher'], ['vidio', 'Vidio']]],
]
const all = groups.reduce((n, [, l]) => n + l.length, 0)
export function ServiceFinder() {
  const { t } = useSettings()
  const [text, setText] = useState('')
  const box = useId()
  const q = text.trim().toLowerCase()
  const hit = (g, name) => !q || `${g} ${name}`.toLowerCase().includes(q)
  const found = groups.reduce((n, [g, l]) => n + l.filter(([, name]) => hit(g, name)).length, 0)
  return (
    <div className="card ah-find">
      <div className="ah-bar">
        <label htmlFor={box}><Mark name="search" /><span className="sr">{t('Search a service')}</span></label>
        <input id={box} type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={t('Search a service, for example PLN')} autoComplete="off" />
      </div>
      <div className="ah-try"><span>{t('Try')}</span>{['PLN', 'pulsa', 'tagihan'].map((s) => <button key={s} type="button" aria-pressed={q === s.toLowerCase()} onClick={() => setText(q === s.toLowerCase() ? '' : s)}>{s}</button>)}<output aria-live="polite">{found} {t('of')} {all} {t('services')}</output></div>
      {groups.map(([g, l]) => (
        <section key={g} className={l.some(([, name]) => hit(g, name)) ? undefined : 'off'}>
          <h3>{g}<small>{l.length} API</small></h3>
          <ul>{l.map(([icon, name]) => <li key={name} aria-hidden={!hit(g, name)} className={hit(g, name) ? undefined : 'off'}><i><Mark name={icon} /></i>{name}</li>)}</ul>
        </section>
      ))}
    </div>
  )
}

export function States({ items }) {
  const { t } = useSettings()
  return <ul className="ah-shots">{items.map(([name, text]) => <li key={name}><span className="shot"><Img name={name} alt="" /></span><p>{t(text)}</p></li>)}</ul>
}

/* The design system on one sheet, in its own colors. */
const colors = [['#0F397A', 'Navy'], ['#235197', 'Blue'], ['#062A60', 'Dark navy'], ['#EE8C0B', 'Orange'], ['#D77F0A', 'Orange, hover'], ['#C62828', 'Error'], ['#FDE8E8', 'Error surface'], ['#DFE4EC', 'Line'], ['#F6F6F6', 'Gray surface'], ['#ECFAFF', 'Light text'], ['#FFFFFF', 'White']]
const type = [[40, 600], [36, 700], [32, 600], [24, 700], [20, 700], [16, 600], [16, 400], [14, 400]]
export function DesignKit() {
  const { t } = useSettings()
  return (
    <div className="ah-kit">
      <article className="card"><h3>{t('11 colors')}</h3><ul className="ah-colors">{colors.map(([hex, name]) => <li key={hex}><i style={{ background: hex }} /><b>{t(name)}</b><span>{hex}</span></li>)}</ul></article>
      <article className="card"><h3>{t('8 text styles')}</h3><p>{t('The product uses Plus Jakarta Sans.')}</p><ul className="ah-type">{type.map(([s, w]) => <li key={`${s}${w}`}><span style={{ fontSize: s, fontWeight: w }}>Aa</span><small>{s}</small></li>)}</ul></article>
      <article className="card"><h3>{t('5 button states')}</h3><ul className="ah-states ah-buttons">{[['Default', ''], ['Hover', 'hover'], ['Focus', 'focus'], ['Loading', 'load'], ['Disabled', 'none']].map(([s, k]) => <li key={s}><i className={k}>{k === 'load' ? 'Memproses...' : 'Masuk'}</i><small>{t(s)}</small></li>)}</ul></article>
      <article className="card"><h3>{t('5 field states')}</h3><ul className="ah-states ah-fields">{[['Empty', 'ph'], ['Filled', ''], ['Focus', 'focus'], ['Error', 'error'], ['Disabled', 'none']].map(([s, k]) => <li key={s}><i className={k}>{/ph|none/.test(k) ? 'nama@email.com' : 'adimas@email.com'}</i><small>{t(s)}</small></li>)}</ul></article>
    </div>
  )
}
