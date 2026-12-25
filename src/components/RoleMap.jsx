import { useState } from 'react'
import { useSettings } from '../lib/settings'
import { x } from '../content/campus'

/* BayarAja user management: six roles around one app. Hover, focus or tap a role to light up its piece of the cube. */
const roles = [
  [x('Outlet', 'Outlet'), x('Buys and resells products', 'Membeli dan menjual lagi produk'), [
    [x('Register and log in', 'Registrasi dan login')], [x('Top up balance', 'Top up saldo'), x('top up and history', 'isi saldo dan riwayatnya')], [x('Buy products', 'Pembelian produk'), x('outlet services and PPOB', 'layanan outlet dan PPOB')],
    [x('Promos and articles', 'Promo dan artikel')], [x('Profile', 'Profil')], [x('Transaction history', 'Riwayat transaksi')]]],
  [x('Canvasser (Sales Force)', 'Canvasser (Sales Force)'), x('Serves outlets in the field', 'Melayani outlet di lapangan'), [
    [x('Log in and profile', 'Login dan profil')], [x('Stock monitoring', 'Monitoring stok'), x('program items and availability', 'barang program dan ketersediaannya')], [x('Top up approval', 'Approval top up saldo'), x('approve, reject and history', 'setujui, tolak, dan riwayatnya')],
    [x('Consign items', 'Titip barang'), x('leave stock at an outlet', 'menitipkan barang di outlet')], [x('Orders', 'Verifikasi pesanan'), x('list, status, delivery and history', 'daftar, status, pengiriman, dan riwayat')]]],
  [x('Cluster admin', 'Admin Cluster'), x('Shares stock with TAP', 'Membagi stok ke TAP'), [
    [x('Allocation', 'Alokasi'), x('allocate to TAP and check that stock matches', 'alokasi ke TAP dan cek kesesuaian stok')], [x('Stock opname', 'Stock opname'), x('generated monthly, LPH data', 'dibuat tiap bulan, data LPH')],
    [x('Reports', 'Reporting'), x('transactions, allocation, products, users', 'transaksi, alokasi, produk, pengguna')], [x('Create program items', 'Membuat barang program')]]],
  [x('Household', 'Household'), x('Runs the home internet service', 'Mengelola layanan internet rumah'), [
    [x('Sales agent', 'Sales agent'), x('order input and leaderboard', 'input order dan leaderboard')], [x('Billing collection', 'Billing collection'), x('verification and assignment', 'verifikasi dan penugasan')],
    [x('Dismantle', 'Dismantle'), x('verification and assignment', 'verifikasi dan penugasan')], [x('Warehouse', 'Warehouse'), x('incoming stock and outgoing work orders', 'stok masuk dan WO keluar')]]],
  [x('TAP admin', 'Admin TAP'), x('Shares stock with canvassers', 'Membagi stok ke canvasser'), [
    [x('Allocation', 'Alokasi'), x('allocate to canvassers and monitor stock', 'alokasi ke canvasser dan pantau stok')], [x('Stock opname', 'Stock opname'), x('generate, upload and manage LPH data', 'buat, unggah, dan kelola data LPH')], [x('Reports', 'Reporting')]]],
  [x('Central admin', 'Admin Pusat'), x('Sees everything and approves', 'Memantau semua dan memberi persetujuan'), [
    [x('Reports', 'Reporting'), x('transactions, allocation, products, summary, coin history, stock', 'transaksi, alokasi, produk, ringkasan, riwayat koin, stok')], [x('Verification and approval', 'Verifikasi dan approval'), x('budgets and program items', 'budget dan barang program')]]],
]

// Each visible face of the cube is a 100 x 100 square cut in two puzzle pieces.
const pieces = ['M0 0H50V38a12 12 0 010 24V100H0Z', 'M50 0H100V100H50V62a12 12 0 000-24Z']
const faces = ['matrix(.87 .5 -.87 .5 100 10)', 'matrix(.87 .5 0 1 13 60)', 'matrix(.87 -.5 0 1 100 110)']

export default function RoleMap() {
  const { lang } = useSettings()
  const say = (v) => v[lang]
  const [on, setOn] = useState(-1)
  return (
    <div className="roles">
      <div className="roles-cube" aria-hidden="true">
        <svg viewBox="0 0 200 224">{faces.map((m, f) => <g key={f} transform={m}>{pieces.map((d, p) => { const i = f * 2 + p; return <g key={p} className={`rp f${f}${on === i ? ' on' : ''}`} onPointerEnter={() => setOn(i)} onPointerLeave={() => setOn(-1)}><path d={d} /><text x={p ? 80 : 26} y="58">{i + 1}</text></g> })}</g>)}</svg>
        <b>{lang === 'id' ? '6 role' : '6 roles'}</b>
      </div>
      {roles.map(([name, text, items], i) => (
        <section className={`role${on === i ? ' on' : ''}`} key={i} onPointerEnter={() => setOn(i)} onPointerLeave={() => setOn(-1)}>
          <header><span className="num">{i + 1}</span><div><h3>{say(name)}</h3><p>{say(text)}</p></div></header>
          <ul>{items.map(([a, b]) => <li key={a.en}><b>{say(a)}</b>{b && <span>{say(b)}</span>}</li>)}</ul>
        </section>
      ))}
    </div>
  )
}
