// The whole BayarAja Household system: every step, who does it and with which tool. The lines between the boxes are in Blueprint.jsx.
const x = (en, id = en) => ({ en, id })
export const roles = {
  agent: x('Sales agent'), canvasser: x('Canvasser'), installer: x('Installer'),
  adminSales: x('Sales Agent admin', 'Admin Sales Agent'), adminDismantle: x('Dismantle admin', 'Admin Dismantle'), adminWarehouse: x('Warehouse admin', 'Admin Warehouse'), adminBilling: x('Billing admin', 'Admin Billing'),
}
export const tools = { web: x('web'), app: x('app') }
// Everything but Billing Collection is one flow, so those groups share one sheet.
export const zones = [
  { id: 'sales', rows: 1, title: x('Sales Agent') },
  { id: 'dismantle', rows: 1, loop: true, title: x('Dismantle') },
  { id: 'in', rows: 3, title: x('Warehouse in', 'Warehouse masuk') },
  { id: 'out', rows: 1, title: x('Warehouse out', 'Warehouse keluar') },
  { id: 'replace', rows: 1, title: x('Replacement') },
  { id: 'watch', rows: 1, title: x('Monitoring') },
  { id: 'billing', rows: 1, alone: true, title: x('Billing Collection') },
]
const n = (id, zone, col, row, name, who, tool, rest) => ({ id, zone, col, row, name, who, tool, ...rest })
export const nodes = [
  n('io', 'sales', 1, 1, x('Create Input Order (IO)', 'Buat Input Order (IO)'), 'agent', 'app'),
  n('source', 'sales', 2, 1, x('Device from our warehouse?', 'Barang dari gudang kita?'), null, null, { text: x('No: only recorded', 'Tidak: hanya dicatat'), alt: [x('Yes: continues to Warehouse out', 'Ya: lanjut ke Warehouse keluar')] }),
  n('re', 'sales', 3, 1, x('Upload RE from DigiPos', 'Upload RE dari DigiPos'), 'adminSales', 'web'),
  n('ps', 'sales', 4, 1, x('Upload PS from DigiPos', 'Upload PS dari DigiPos'), 'adminSales', 'web'),
  n('dash', 'sales', 5, 1, x('Dashboard IO, RE, PS'), 'adminSales', 'web'),
  n('board', 'sales', 6, 1, x('Leaderboard and territory', 'Leaderboard dan territory'), 'adminSales', 'web'),

  n('upload', 'dismantle', 1, 1, x('Upload work orders per cluster', 'Upload WO per cluster'), 'adminDismantle', 'web'),
  n('call', 'dismantle', 2, 1, x('Verify by call', 'Verifikasi telepon'), 'adminDismantle', 'web', { alt: [x('No answer: call again', 'Tidak diangkat: telepon lagi'), x('Refuses: closed', 'Menolak: ditutup')] }),
  n('assign', 'dismantle', 3, 1, x('Assign a canvasser', 'Tugaskan canvasser'), 'adminDismantle', 'web'),
  n('visit', 'dismantle', 4, 1, x('Check items, get a signature', 'Cek barang, tanda tangan'), 'canvasser', 'app', { alt: [x('Rescheduled: assigned again', 'Jadwal diundur: ditugaskan lagi'), x('Cancelled: closed', 'Dibatalkan: ditutup')] }),
  n('back', 'dismantle', 5, 1, x('Take it to the warehouse', 'Antar ke gudang'), 'canvasser'),
  n('done', 'dismantle', 6, 1, x('Check and close the WO', 'Cek dan selesaikan WO'), 'adminDismantle', 'web'),

  n('scan', 'in', 1, 1, x('Scan inbound, pick the process', 'Scan inbound, pilih proses'), 'adminWarehouse', 'app', { alt: [x('Dismantle or Replacement', 'Dismantle atau Replacement')] }),
  n('refurb', 'in', 2, 1, x('Refurbish, scan SN', 'Proses refurbish, scan SN'), 'adminWarehouse', 'app'),
  n('clean', 'in', 3, 1, x('Is it clean?', 'Cek kebersihan'), 'adminWarehouse', 'app', { alt: [x('Not clean: cleaned first', 'Tidak bersih: dibersihkan dulu')] }),
  n('physical', 'in', 4, 1, x('Is the body good?', 'Cek fisik'), 'adminWarehouse', 'app', { alt: [x('Not good: Reject stock', 'Tidak baik: Stok Reject')] }),
  n('works', 'in', 5, 1, x('Does it work?', 'Cek fungsi'), 'adminWarehouse', 'app', { alt: [x('Fails: Reject stock', 'Tidak lolos: Stok Reject')] }),
  n('finish', 'in', 6, 1, x('Finish Refurbish stock', 'Stok Finish Refurbish'), null, null, { kind: 'stock', text: x('Ready for pickup', 'Siap diambil') }),
  n('cleaning', 'in', 3, 2, x('Cleaning', 'Dibersihkan'), 'adminWarehouse', null, { drawn: true }),
  n('reject', 'in', 4, 2, x('Reject stock', 'Stok Reject'), null, null, { kind: 'end', text: x('Kept on record', 'Tetap tercatat') }),
  n('stockup', 'in', 3, 3, x('Upload new stock', 'Upload stok barang baru'), 'adminWarehouse', 'web', { start: true }),
  n('sn', 'in', 4, 3, x('Does the data have an SN?', 'Datanya sudah ada SN?'), null, null, { text: x('No: scan it first', 'Belum: scan dulu'), alt: [x('Yes: straight to Inbound stock', 'Sudah: langsung ke Stok Inbound')] }),
  n('scannew', 'in', 5, 3, x('Scan inbound'), 'adminWarehouse', 'app', { text: x('pick New Stock', 'pilih Stok Barang Baru') }),
  n('inbound', 'in', 6, 3, x('Inbound stock', 'Stok Inbound'), null, null, { kind: 'stock', text: x('Ready for pickup', 'Siap diambil') }),

  n('ticket', 'out', 1, 1, x('Create the IO ticket', 'Buat tiket IO'), 'installer'),
  n('approve', 'out', 2, 1, x('Approve, pick the stock', 'Setujui, pilih sumber stok'), 'adminWarehouse', 'web', { alt: [x('Rejected: closed', 'Ditolak: ditutup')] }),
  n('wo', 'out', 3, 1, x('WO Outbound appears', 'WO Outbound muncul'), 'adminWarehouse', 'app'),
  n('out', 'out', 4, 1, x('Scan SN out', 'Scan SN keluar'), 'adminWarehouse', 'app', { alt: [x('Replacement: a canvasser collects it', 'Replacement: diambil canvasser')] }),
  n('collect', 'out', 5, 1, x('Collect, with proof', 'Ambil device, isi bukti'), 'installer'),
  n('install', 'out', 6, 1, x('Install, photo, report', 'Pasang, foto, laporan'), 'installer'),

  n('rtake', 'replace', 4, 1, x('Collect the new device', 'Ambil barang baru di gudang'), 'canvasser'),
  n('rbring', 'replace', 3, 1, x('Bring it to the customer', 'Antar ke pelanggan'), 'canvasser', null, { text: x('per WO', 'sesuai WO') }),
  n('rold', 'replace', 2, 1, x('Take the old device', 'Ambil barang lama'), 'canvasser'),
  n('rback', 'replace', 1, 1, x('Send it back to the warehouse', 'Kirim balik ke gudang'), 'canvasser', null, { alt: [x('Next: scan inbound, process Replacement', 'Lanjut: scan inbound, proses Replacement')] }),

  n('bupload', 'billing', 1, 1, x('Upload work orders per cluster', 'Upload WO per cluster'), 'adminBilling', 'web'),
  n('chat', 'billing', 2, 1, x('Verify by chat', 'Verifikasi lewat chat'), 'adminBilling', 'web'),
  n('bassign', 'billing', 3, 1, x('Assign a canvasser', 'Tugaskan canvasser'), 'adminBilling', 'web'),
  n('bvisit', 'billing', 4, 1, x('Visit, fill in the form', 'Kunjungi, isi form'), 'canvasser', 'app'),
  n('pay', 'billing', 5, 1, x('Customer pays on the spot', 'Pelanggan bayar di tempat'), 'canvasser', 'app'),
  n('bdone', 'billing', 6, 1, x('Check and close the WO', 'Cek dan selesaikan WO'), 'adminBilling', 'web'),

  n('w1', 'watch', 1, 1, x('Condition of every unit', 'Kondisi tiap unit'), null, null, { span: 2, owner: 'adminWarehouse', text: x('New, refurbish, reject, sent', 'Baru, proses refurbish, reject, terkirim') }),
  n('w2', 'watch', 3, 1, x('Stock per warehouse', 'Stok per gudang'), null, null, { span: 2, owner: 'adminWarehouse', text: x('Goods in, goods out, stock per product', 'Barang masuk, keluar, dan stok produk') }),
  n('w3', 'watch', 5, 1, x('Trace SN'), null, null, { span: 2, owner: 'adminWarehouse', text: x('Follow one device by its serial number', 'Lacak satu perangkat lewat nomor serinya') }),
]
// The routes that can be played: the same boxes, in the order one device or one order really takes.
export const flows = {
  customer: { name: x('New customer', 'Pelanggan baru'), ids: ['io', 'source', 'ticket', 'approve', 'wo', 'out', 'collect', 'install'] },
  record: { name: x('Only recorded', 'Hanya dicatat'), ids: ['io', 'source', 're', 'ps', 'dash', 'board'] },
  dismantle: { name: x('Dismantle'), ids: ['upload', 'call', 'assign', 'visit', 'back', 'scan', 'refurb', 'clean', 'physical', 'works', 'finish'] },
  replacement: { name: x('Replacement'), ids: ['out', 'rtake', 'rbring', 'rold', 'rback', 'scan', 'refurb', 'clean', 'physical', 'works', 'finish'] },
  stock: { name: x('New stock', 'Stok baru'), ids: ['stockup', 'sn', 'scannew', 'inbound'] },
  billing: { name: x('Billing'), ids: ['bupload', 'chat', 'bassign', 'bvisit', 'pay', 'bdone'] },
}
