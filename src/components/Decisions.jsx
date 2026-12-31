import SwipeBar from './SwipeBar'
import { useSmall } from '../lib/useSmall'
import { x } from '../content/campus'
import { useSettings } from '../lib/settings'

/* Each choice as a small drawing: steps on a line, the same line as in the flows of BayarAja Household. On the chosen side a pixel runs along it.
   `lines` are read from top to bottom, side by side when there are more. `fan` ties a row of steps to one step, or one step to a row. */
const lines = (...v) => ({ lines: v }), fan = (top, foot) => ({ top, foot }), on = (v) => ({ v, on: true })
const clients = ['Telkomsel', 'JNE', 'Klik Digital'], uses = [x('Outlet stock', 'Stok outlet'), x('Daily sales', 'Jualan harian')]
const buyer = x('Buyers', 'Pembeli'), home = x('Home page', 'Beranda'), out = x('Device leaves', 'Barang keluar'), four = x('4 roles', '4 role'), alone = x('Its own flow', 'Alur sendiri'), pay = x('Pay', 'Bayar')
const art = {
  modules: [fan(clients, [x('App 1', 'Aplikasi 1'), x('App 2', 'Aplikasi 2'), x('App 3', 'Aplikasi 3')]), fan(clients, [on(x('Shared modules', 'Modul bersama'))])],
  middle: [lines([x('Producer 1', 'Produsen 1'), buyer], [x('Producer 2', 'Produsen 2'), buyer]), lines([x('Producers', 'Produsen'), on(x('Cooperative', 'Koperasi')), buyer])],
  spec: [lines([x('Screens', 'Layar'), x('Explanation', 'Penjelasan')]), lines([on(x('Specification', 'Spesifikasi')), x('Design', 'Desain')])],
  tabs: [lines([home, x('13 icons, mixed', '13 ikon tercampur')]), lines([on('Outlet'), uses[0]], [on('Top Up & Tagihan'), x('Digital products', 'Produk digital')])],
  balance: [fan(uses, [x('One coin balance', 'Satu saldo koin')]), lines([uses[0], on('Koin')], [uses[1], on('Saldo')])],
  grid: [lines([home, x('14 products', '14 produk')]), lines([home, x('7 products', '7 produk'), on(x('More, in 4 categories', 'Lainnya, 4 kategori'))])],
  roles: [lines([four, x('4 apps', '4 aplikasi')]), lines([four, on('BayarAja SF'), x('A menu per role', 'Menu per role')])],
  twin: [lines(['Billing', alone], ['Dismantle', alone]), lines([on(x('Verify', 'Verifikasi')), on(x('Assign', 'Penugasan')), on('Work order')])],
  gate: [lines([x('Request', 'Diminta'), out]), lines([x('Ticket', 'Tiket'), on(x('Approval', 'Persetujuan')), out])],
  swap: [lines(['Nebengers', x('Not used', 'Tidak dipakai')]), lines([on('E-Cafeteria')], [on(x('Member transfer', 'Transfer anggota'))])],
  first: [lines([x('Car rental', 'Sewa mobil')]), lines([on('E-Cafeteria'), x('Merchant in KiselBiz', 'Merchant di KiselBiz')])],
  login: [lines(['Login', home]), fan([on(x('Biometrics', 'Biometrik')), 'Password'], [home])],
  wallet: [lines([x('Licence, 1 year or more', 'Izin, 1 tahun lebih'), pay]), lines([on(x('Link an e-wallet', 'Hubungkan e-wallet')), pay], [x('Licence', 'Izin'), x('Own wallet', 'Wallet sendiri')])],
  order: [lines([x('Getting started guide', 'Panduan memulai'), x('Charts', 'Grafik')]), lines([on(x('Balance and credential', 'Saldo dan credential')), on(x('Transactions', 'Transaksi')), x('Getting started guide', 'Panduan memulai')])],
  groups: [lines([x('11 services in one grid', '11 layanan dalam satu grid')]), fan([on(x('Search field', 'Kolom pencarian'))], ['Pulsa', 'Tagihan', x('Digital', 'Digital')])],
  steps: [lines([x('12 fields on one page', '12 isian dalam satu halaman')]), lines([on(x('5 account fields', '5 isian akun')), x('Documents', 'Dokumen')])],
}

function Sketch({ name, i }) {
  const { lang } = useSettings(), { lines: cols, top, foot } = art[name][i]
  const say = (v) => (typeof v === 'string' ? v : v[lang]), dot = (c, k) => <li key={k} data-on={c.on ? '' : undefined}>{say(c.on ? c.v : c)}</li>
  if (cols) return <div className="plan" aria-hidden="true">{cols.map((c, k) => <ol className="plan-line" key={k} data-one={c.length < 2 ? '' : undefined}>{c.map(dot)}</ol>)}</div>
  const kind = top.length === foot.length ? 'pair' : top.length > foot.length ? 'join' : 'split'
  return <div className="plan" aria-hidden="true"><div className="plan-fan" data-kind={kind}><ol>{top.map(dot)}</ol><i>{kind === 'pair' && top.map((_, k) => <u key={k} />)}</i><ol>{foot.map(dot)}</ol></div></div>
}
const Sign = ({ yes }) => <svg className={`pick-sign${yes ? ' yes' : ''}`} viewBox="0 0 24 24" aria-hidden="true"><path d={yes ? 'M6.5 12.5l3.7 3.7L17.5 8.5' : 'M8 8l8 8M16 8l-8 8'} /></svg>

export default function Decisions({ items }) {
  const { t, lang } = useSettings()
  return (
    <><ol className="picks" tabIndex={useSmall() ? 0 : undefined}>{items.map((d, i) => (
      <li className="pick" key={i}>
        <div className="pick-why"><span className="num">{i + 1}</span><h3>{d.title[lang]}</h3><p>{d.why[lang]}</p></div>
        <div className="rk-grid rk-2">
          <div className="rk-tile pick-no"><small><Sign />{t('Not taken')}</small><b>{d.a[lang]}</b><Sketch name={d.art} i={0} /></div>
          <div className="rk-tile pick-yes"><small><Sign yes />{t('Chosen')}</small><b>{d.b[lang]}</b><Sketch name={d.art} i={1} /></div>
        </div>
      </li>
    ))}</ol><SwipeBar /></>
  )
}
