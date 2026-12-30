import { picture, table, x } from './campus'

// BayarAja Household: who does what comes first, the flows follow from it. Facts come from the case study document.
const web = x('Admin website', 'Website admin'), sf = 'BayarAja SF'
const sales = x('Sales agent', 'Sales agent'), canvasser = 'Canvasser', warehouse = x('Warehouse admin', 'Admin Warehouse'), installer = 'Installer'
const salesAdmin = x('Sales Agent admin', 'Admin Sales Agent'), billingAdmin = x('Billing admin', 'Admin Billing'), dismantleAdmin = x('Dismantle admin', 'Admin Dismantle')

export const household = [
  {
    title: x('Who does what', 'Pembagian role'), text: x('The admin works on the web, the field team works in the app.', 'Admin bekerja di web, tim lapangan bekerja di aplikasi.'),
    blocks: [
      { title: x('In the field: one app, 4 roles', 'Di lapangan: satu aplikasi, 4 role'), text: x('Everyone opens BayarAja SF. The menu depends on the role.', 'Semuanya membuka BayarAja SF. Menunya mengikuti role.'), body: [{ kind: 'field', items: [
        { name: sales, text: x('Sells IndiHome and records the order.', 'Menjual IndiHome dan mencatat pesanannya.'), menus: ['Input Order', x('Registration', 'Registrasi')], screens: [['hh-io', x('Input Order list', 'Daftar Input Order')], ['hh-form', x('Registration form', 'Form registrasi')]] },
        { name: canvasser, text: x('Takes back a device, swaps it for a new one, or collects a bill.', 'Mengambil perangkat, menggantinya dengan yang baru, atau menagih.'), menus: ['Dismantle', x('Billing', 'Penagihan')], screens: [['hh-wo', x('Dismantle work orders', 'Daftar work order dismantle')], ['hh-pay', x('Payment screen', 'Layar pembayaran')]] },
        { name: warehouse, text: x('Scans devices in and out, and checks their condition.', 'Scan perangkat masuk dan keluar, lalu cek kondisinya.'), menus: ['Inbound', 'Refurbish', 'Outbound'], screens: [['hh-in', x('Inbound form', 'Form inbound')], ['hh-check', x('Condition check', 'Pengecekan barang')]] },
        { name: installer, text: x('Creates the ticket, collects the device, then installs it.', 'Membuat tiket, mengambil perangkat, lalu memasangnya.'), menus: ['Input Order'], screens: [['hh-io', x('Order list with pickup and installation status', 'Daftar order dengan status pengambilan dan pemasangan')]] },
      ] }] },
      { title: x('In the office: one website per admin role', 'Di kantor: satu website per role admin'), text: x('18 menu pages in total, split by the job of each admin.', 'Totalnya 18 halaman menu, dibagi sesuai tugas tiap admin.'), body: [{ kind: 'numbers', items: [
        [x('4 pages', '4 halaman'), salesAdmin, x('Uploads sales status and watches the targets', 'Upload status penjualan dan memantau target')],
        [x('8 pages', '8 halaman'), warehouse, x('Manages stock and approves tickets', 'Mengelola stok dan menyetujui tiket')],
        [x('3 pages', '3 halaman'), billingAdmin, x('Verifies by chat, assigns a canvasser', 'Verifikasi lewat chat, menugaskan canvasser')],
        [x('3 pages', '3 halaman'), dismantleAdmin, x('Verifies by call, assigns a canvasser', 'Verifikasi lewat telepon, menugaskan canvasser')],
      ] }] },
      { title: x('The installer opens the ticket', 'Installer yang membuat tiket'), text: x('An installer who needs a device creates the Input Order ticket. Once the warehouse admin approves it, the installer collects the device.', 'Installer yang butuh perangkat membuat tiket Input Order. Setelah disetujui admin warehouse, installer mengambil perangkatnya.') },
    ],
  },
  {
    title: x('System blueprint', 'Blueprint sistem'), text: x('Sales, Dismantle, Warehouse and Replacement run as one flow.', 'Sales, Dismantle, Warehouse, dan Replacement jadi satu alur.'),
    blocks: [{ title: x('From the first order to the last device', 'Dari pesanan pertama sampai perangkat terakhir'), text: x('Play a flow step by step, or see the work of one role.', 'Putar alurnya langkah demi langkah, atau lihat pekerjaan satu role.'), body: [{ kind: 'blueprint' }] }],
  },
  {
    title: x('Inside each module', 'Isi tiap modul'), text: x('Follow the line to see who holds the work.', 'Ikuti garisnya untuk melihat siapa yang pegang.'),
    blocks: [
      { title: x('Sales Agent: a new customer', 'Sales Agent: pelanggan baru'), text: x('The status sits in DigiPos, which gives no direct access. The admin uploads the file and the system matches it by Input Order ID.', 'Statusnya ada di DigiPos dan tidak bisa ditarik langsung. Admin upload filenya, lalu sistem mencocokkan lewat Input Order ID.'), body: [{ kind: 'relay', lanes: [sales, salesAdmin], steps: [
        [0, x('Create the Input Order (IO)', 'Buat Input Order (IO)'), sf], [1, x('Upload registrations (RE)', 'Upload registrasi (RE)'), web], [1, x('Upload Put in Service (PS)', 'Upload Put in Service (PS)'), web], [1, x('Read the dashboard', 'Pantau dashboard'), web],
      ] }, table([x('Kind of order', 'Jenis pesanan'), x('What happens', 'Yang terjadi')], [
        [x('Device from our warehouse', 'Barang dari gudang kita'), x('Continues to Warehouse: the installer creates the ticket and collects the device.', 'Lanjut ke Warehouse: installer membuat tiket dan mengambil perangkatnya.')], [x('Only recorded', 'Hanya dicatat'), x('Stops at the PS upload and the dashboard.', 'Berhenti di upload PS dan dashboard.')],
      ])] },
      { title: x('Dismantle: taking a device back', 'Dismantle: perangkat diambil kembali'), text: x('The customer signs on the phone, and the admin checks the result before closing the work order.', 'Pelanggan tanda tangan di HP, lalu admin mengecek hasilnya sebelum work order ditutup.'), body: [{ kind: 'relay', lanes: [dismantleAdmin, canvasser], steps: [
        [0, x('Upload work orders', 'Upload work order'), web], [0, x('Verify by call', 'Verifikasi telepon'), web], [0, x('Assign a canvasser', 'Tugaskan canvasser'), web], [1, x('Check the items', 'Cek barang'), sf], [1, x('Customer signs', 'Pelanggan tanda tangan'), sf], [1, x('Take it to the warehouse', 'Antar ke gudang')], [0, x('Close the work order', 'Selesaikan WO'), web],
      ] }, table([x('Case', 'Kejadian'), x('What happens', 'Yang dilakukan')], [
        [x('No answer', 'Tidak diangkat'), x('The admin calls again.', 'Admin menelepon lagi.')], [x('Customer refuses', 'Pelanggan menolak'), x('The request is closed.', 'Permintaan ditutup.')],
        [x('Rescheduled', 'Jadwal diundur'), x('It goes back to be assigned.', 'Kembali ke tahap penugasan.')], [x('Cancelled', 'Dibatalkan'), x('The work order is closed.', 'Work order ditutup.')],
      ])] },
      { title: x('Replacement: old device out, new device in', 'Replacement: perangkat lama diganti baru'), text: x('One visit for both devices. The old one goes through refurbish like a dismantled device.', 'Dua perangkat selesai dalam satu kunjungan. Yang lama masuk refurbish, sama seperti hasil Dismantle.'), body: [{ kind: 'relay', lanes: [warehouse, canvasser], steps: [
        [0, x('Scan SN out', 'Scan SN keluar'), sf], [1, x('Collect the new device', 'Ambil barang baru')], [1, x('Bring it to the customer', 'Antar ke pelanggan')], [1, x('Take the old device', 'Ambil barang lama')], [1, x('Send it to the warehouse', 'Kirim ke gudang')], [0, x('Scan in as Replacement', 'Scan masuk, pilih Replacement'), sf],
      ] }] },
      { title: x('Warehouse: two ways in', 'Warehouse: dua cara barang masuk'), body: [table([x('Way in', 'Cara masuk'), x('What happens', 'Yang terjadi')], [
        [x('From the field', 'Dari lapangan'), x('Devices from Dismantle and Replacement are scanned in, then go to refurbish.', 'Perangkat dari Dismantle dan Replacement discan masuk, lalu ke proses refurbish.')], [x('New stock upload', 'Upload stok barang baru'), x('With an SN in the data, it goes straight to Inbound stock. Without one, it is scanned in first with New Stock selected.', 'Kalau datanya sudah ada SN, langsung masuk Stok Inbound. Kalau belum, discan dulu lewat Scan Inbound dengan pilihan Stok Barang Baru.')],
      ]), { kind: 'relay', lanes: [warehouse, x('Stock status', 'Status stok')], steps: [
        [0, x('Pick the process', 'Pilih proses'), sf], [0, x('Scan the SN', 'Scan SN'), sf], [1, x('In refurbish', 'Proses Refurbish')], [0, x('Check the condition', 'Cek kondisi'), sf], [1, x('Finish Refurbish', 'Finish Refurbish')], [1, x('Ready for pickup', 'Siap diambil')],
      ] }] },
      { side: true, title: x('Three checks after refurbish', 'Tiga pengecekan setelah refurbish'), text: x('The warehouse admin answers them in the app.', 'Dijawab admin warehouse langsung di aplikasi.'), body: [{ kind: 'checks', items: [
        [x('Clean?', 'Bersih?'), x('next check', 'lanjut cek fisik'), x('cleaned first', 'dibersihkan dulu')], [x('Body in good shape?', 'Fisik baik?'), x('next check', 'lanjut cek fungsi'), x('Reject stock', 'Stok Reject')], [x('Does it work?', 'Lolos fungsi?'), x('finished', 'selesai'), x('Reject stock', 'Stok Reject')],
      ], end: [x('All three pass', 'Ketiganya lolos'), x('Finish Refurbish stock', 'Stok Finish Refurbish')] }, picture('hh-check', x('Condition check screen with three questions', 'Layar pengecekan barang dengan tiga pertanyaan'))] },
      { title: x('What the stock status means', 'Arti tiap status stok'), text: x('Every status can be traced by serial number.', 'Semua status bisa dilacak lewat nomor seri.'), body: [table(['Status', x('Meaning', 'Artinya')], [
        [x('Inbound stock', 'Stok Inbound'), x('New device from the stock upload', 'Perangkat baru dari upload stok')], [x('In refurbish', 'Proses Refurbish'), x('Used device, not checked yet', 'Perangkat bekas, belum lolos cek')], ['Finish Refurbish', x('Passed the checks, ready for pickup', 'Lolos cek, siap diambil')], ['Reject', x('Broken, kept on record', 'Rusak, tetap tercatat')], [x('Sent', 'Terkirim'), x('Scanned out with a ticket', 'Sudah discan keluar dengan tiket')],
      ])] },
      { title: x('Warehouse: from ticket to installation', 'Warehouse: dari tiket sampai terpasang'), text: x('The admin chooses new or refurbished stock when approving. The serial number is set at the scan.', 'Saat menyetujui, admin memilih stok baru atau refurbish. Nomor serinya ditentukan saat scan.'), body: [{ kind: 'relay', lanes: [installer, warehouse], steps: [
        [0, x('Create the IO ticket', 'Buat tiket IO')], [1, x('Approve, pick the stock', 'Setujui, pilih stok'), web], [1, x('Open the WO Outbound', 'Buka WO Outbound'), sf], [1, x('Scan SN out', 'Scan SN keluar'), sf], [0, x('Collect, with proof', 'Ambil, isi bukti')], [0, x('Install and take photos', 'Pasang dan foto')], [0, x('Report', 'Laporan WO')],
      ] }] },
      { title: x('Billing Collection: an unpaid bill', 'Billing Collection: tagihan yang belum dibayar'), text: x('The same steps as Dismantle, so admins and canvassers learn one way of working.', 'Langkahnya sama dengan Dismantle, jadi admin dan canvasser cukup belajar satu cara kerja.'), body: [{ kind: 'relay', lanes: [billingAdmin, canvasser], steps: [
        [0, x('Upload work orders', 'Upload work order'), web], [0, x('Verify by chat', 'Verifikasi lewat chat'), web], [0, x('Assign a canvasser', 'Tugaskan canvasser'), web], [1, x('Visit the customer', 'Datangi pelanggan'), sf], [1, x('Take the payment', 'Terima pembayaran'), sf], [0, x('Close the work order', 'Selesaikan WO'), web],
      ] }] },
    ],
  },
  {
    title: x('The admin websites', 'Website admin'), text: x('The screens use sample data.', 'Layarnya memakai data contoh.'),
    blocks: [
      { title: x('18 menu pages', '18 halaman menu'), text: x('Each admin only opens the pages of their own job.', 'Tiap admin hanya membuka halaman untuk pekerjaannya.'), body: [{ kind: 'menus', groups: [
        ['Sales Agent', ['Dashboard', 'Data Input Order', 'Leaderboard', 'Territory Highlight']],
        ['Warehouse', ['Dashboard', x('Inbound stock', 'Stok Inbound'), x('Ticket approval', 'Approval Tiket'), 'WO Outbound', x('Condition monitoring', 'Monitoring Kondisi'), x('Master: warehouse', 'Master Gudang'), x('Master: brand', 'Master Merk'), x('Master: product', 'Master Produk')]],
        ['Dismantle', ['Dashboard', x('Verification', 'Verifikasi'), 'Assignment']], ['Billing Collection', ['Dashboard', x('Verification', 'Verifikasi'), 'Assignment']],
      ] }] },
      { title: salesAdmin, body: [table([x('Page', 'Halaman'), x('What it does', 'Fungsinya')], [
        ['Dashboard', x('How many orders reach RE and PS', 'Berapa pesanan yang sampai RE dan PS')], [x('Bulk upload', 'Upload massal'), x('Updates RE and PS from one file', 'Memperbarui RE dan PS dari satu file')], ['Leaderboard', x('Ranks the sales agents', 'Peringkat sales agent')], ['Territory', x('Results per area', 'Hasil per wilayah')],
      ], { photo: ['hh-sa', x('Sales Agent dashboard with orders, registrations and installations', 'Dashboard Sales Agent berisi pesanan, registrasi, dan pemasangan'), '0 0'] })] },
      { title: warehouse, body: [table([x('Page', 'Halaman'), x('What it does', 'Fungsinya')], [
        [x('Stock', 'Stok'), x('New and refurbished devices', 'Perangkat baru dan hasil refurbish')], [x('Ticket approval', 'Persetujuan tiket'), x('No device leaves without an approved ticket', 'Perangkat tidak keluar tanpa tiket yang disetujui')], ['WO Outbound', x('Devices that are ready to go out', 'Perangkat yang siap keluar')], [x('Master data', 'Master data'), x('The lists the other pages use', 'Daftar acuan untuk halaman lain')],
      ], { flip: true, photo: ['hh-wh', x('Warehouse dashboard with inbound, outbound and refurbish numbers', 'Dashboard Warehouse berisi angka inbound, outbound, dan refurbish'), '0 0'] })] },
      { title: x('Dismantle admin and Billing admin', 'Admin Dismantle dan Admin Billing'), body: [table([x('Page', 'Halaman'), x('What it does', 'Fungsinya')], [
        ['Approve', x('The customer agrees, a visit can be planned', 'Pelanggan setuju, kunjungan bisa dijadwalkan')], [x('Cannot be reached', 'Tidak bisa dihubungi'), x('The admin tries again later', 'Admin mencoba lagi nanti')], ['Reject', x('The customer refuses, the request is closed', 'Pelanggan menolak, permintaan ditutup')],
      ], { photo: ['hh-verify', x('Verification dialog with three answers', 'Dialog verifikasi dengan tiga pilihan jawaban'), '50% 50%'] })] },
    ],
  },
  {
    title: x('Checking the data', 'Pengecekan data'), text: x('One Dismantle batch, September 2026.', 'Satu batch Dismantle, September 2026.'),
    blocks: [
      { title: x('Checked before the field team used it', 'Dicek sebelum dipakai tim lapangan'), body: [{ kind: 'numbers', items: [
        [x('3,755', '3.755'), x('Customer records', 'Data pelanggan'), x('In 13 files, one per cluster', 'Dalam 13 file, satu per cluster')], ['100%', x('Coordinates swapped', 'Koordinat tertukar'), x('Corrected using the latitude and longitude range of Indonesia', 'Diperbaiki dengan acuan rentang koordinat Indonesia')], ['266', x('Doubtful contacts', 'Kontak meragukan'), x('Flagged for a manual check, not guessed', 'Ditandai untuk dicek manual, tidak ditebak')],
      ] }] },
    ],
  },
]
