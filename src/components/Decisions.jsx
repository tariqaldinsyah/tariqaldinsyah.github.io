import SwipeBar from './SwipeBar'
import { useSmall } from '../lib/useSmall'
import { Fragment } from 'react'
import { x } from '../content/campus'
import { useSettings } from '../lib/settings'

/* Each choice as a small diagram in words: rows of boxes. A row can run from left to right (`go`), and `down` ties a row to the one under it.
   A box that starts with a star is the part that made the difference. */
const go = (...c) => ({ c, go: true }), row = (...c) => ({ c }), down = (...c) => ({ c, down: true })
const clients = ['Telkomsel', 'JNE', 'Klik Digital'], roles = ['Sales Agent', 'Canvasser', x('Warehouse admin', 'Admin Warehouse'), 'Installer']
const apps = [x('App 1', 'Aplikasi 1'), x('App 2', 'Aplikasi 2'), x('App 3', 'Aplikasi 3')]
const buyer = x('Buyers', 'Pembeli'), home = x('Home page', 'Beranda'), code = x('Code', 'Kode'), out = x('Device leaves', 'Barang keluar')
const uses = [x('Outlet stock', 'Stok outlet'), x('Daily sales', 'Jualan harian')]
const on = (v) => ({ v, on: true })
const art = {
  modules: [[down(...clients), row(...apps)], [down(...clients), row(on(x('Savings, loans, membership', 'Simpanan, pinjaman, keanggotaan')))]],
  middle: [[go(x('Producer 1', 'Produsen 1'), buyer), go(x('Producer 2', 'Produsen 2'), buyer), go(x('Producer 3', 'Produsen 3'), buyer)], [go(x('Producers', 'Produsen'), on(x('Cooperative', 'Koperasi')), buyer)]],
  spec: [[go(x('Screens', 'Layar'), x('Explanation', 'Penjelasan'))], [go(on(x('Specification', 'Spesifikasi')), x('Design', 'Desain'))]],
  tabs: [[down(home), row(x('13 icons, mixed', '13 ikon tercampur'))], [down(on('Outlet'), on('Top Up & Tagihan')), row(uses[0], x('Digital products', 'Produk digital'))]],
  balance: [[down(...uses), row(x('One coin balance', 'Satu saldo koin'))], [down(...uses), row(on('Koin'), on('Saldo'))]],
  grid: [[down(home), row(x('14 products', '14 produk'))], [down(home), row(x('7 products', '7 produk'), on(x('More, 4 categories', 'Lainnya, 4 kategori')))]],
  roles: [[down(...roles), row(...apps, x('App 4', 'Aplikasi 4'))], [down(...roles), row(on('BayarAja SF'))]],
  twin: [[go('Billing', x('Its own flow', 'Alur sendiri')), go('Dismantle', x('Its own flow', 'Alur sendiri'))], [down('Billing', 'Dismantle'), go(on(x('Verify', 'Verifikasi')), on(x('Assign', 'Penugasan')), on(x('Work order', 'Work order')))]],
  gate: [[go(x('Request', 'Diminta'), out)], [go(x('Ticket', 'Tiket'), on(x('Approval', 'Persetujuan')), out)]],
  swap: [[go('Nebengers', x('Not used', 'Tidak dipakai'))], [row(on('E-Cafeteria'), on(x('Member transfer', 'Transfer anggota')))]],
  stage: [[go(x('Idea', 'Ide'), code)], [go(x('Interviews', 'Wawancara'), on(x('Design', 'Desain')), code)]],
  cards: [[row(x('Balance', 'Saldo'))], [row(x('Balance', 'Saldo')), row(on(x('Savings', 'Simpanan')), on(x('Loans', 'Pinjaman')), on('SHU'))]],
  order: [[row(x('Getting started guide', 'Panduan memulai')), row(x('Charts', 'Grafik'))], [row(on(x('Balance', 'Saldo')), on('Credential'), on(x('Transactions', 'Transaksi'))), row(x('Getting started guide', 'Panduan memulai'))]],
  groups: [[row(x('11 services in one grid', '11 layanan dalam satu grid'))], [row(on(x('Search field', 'Kolom pencarian'))), row('Pulsa', 'Tagihan', 'Produk Digital')]],
  steps: [[row(x('12 fields on one page', '12 isian dalam satu halaman'))], [go(on(x('5 account fields', '5 isian akun')), x('Documents', 'Dokumen'))]],
}

const Arrow = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h12M10 4l4 4-4 4" /></svg>
function Sketch({ name, i }) {
  const { lang } = useSettings()
  const say = (v) => (typeof v === 'string' ? v : v[lang])
  return (
    <div className="plan" aria-hidden="true">{art[name][i].map((r, k) => (
      <div key={k} className={`plan-row${r.down ? ' plan-down' : ''}${r.go ? ' plan-go' : ''}`}>
        {r.c.map((c, j) => <Fragment key={j}>{r.go && j > 0 && <Arrow />}<span className={c.on ? 'on' : undefined}>{say(c.on ? c.v : c)}</span></Fragment>)}
      </div>
    ))}</div>
  )
}
const Sign = ({ yes }) => <svg className={`pick-sign${yes ? ' yes' : ''}`} viewBox="0 0 24 24" aria-hidden="true"><path d={yes ? 'M6.5 12.5l3.7 3.7L17.5 8.5' : 'M8 8l8 8M16 8l-8 8'} /></svg>

export default function Decisions({ items }) {
  const { t, lang } = useSettings()
  return (
    <><ol className="picks" tabIndex={useSmall() ? 0 : undefined}>{items.map((d, i) => (
      <li className="pick" key={i}>
        <div className="pick-why"><span className="num">{i + 1}</span><h3>{d.title[lang]}</h3><p>{d.why[lang]}</p></div>
        <div className="rk-grid rk-2">
          <div className="rk-tile pick-no"><Sketch name={d.art} i={0} /><small><Sign />{t('Not taken')}</small><b>{d.a[lang]}</b></div>
          <div className="rk-tile pick-yes"><Sketch name={d.art} i={1} /><small><Sign yes />{t('Chosen')}</small><b>{d.b[lang]}</b></div>
        </div>
      </li>
    ))}</ol><SwipeBar /></>
  )
}
