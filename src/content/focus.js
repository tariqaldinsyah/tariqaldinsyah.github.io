import { x } from './campus'

/* For every project: what had to work first, what could wait, and the numbers that tell whether it works.
   A number is only shown where there is one. Without it, 'up' or 'down' says which way it should go. */
export const focus = {
  'mykisel-redesign': {
    order: [
      [x('Ordering from the canteen', 'Pesan makan dari kantin'), x('It gives members a reason to open the app often.', 'Anggota jadi punya alasan untuk sering membuka aplikasi.')],
      [x('Biometrics, transfers and the member card', 'Biometrik, transfer, dan kartu anggota'), x('They make each visit easier and more useful.', 'Tiap kali dibuka jadi lebih mudah dan lebih berguna.')],
      [x('Car rental between members, and our own wallet', 'Sewa mobil antaranggota dan wallet sendiri'), x('They need more active members first, and a licence.', 'Perlu lebih banyak anggota aktif dulu, dan perlu izin.')],
    ],
    watch: [
      [x('Active users', 'Pengguna aktif'), x('Three months after the release', 'Tiga bulan setelah rilis'), x('up ~20%', 'naik ~20%')],
      [x('Requests to become a member', 'Permintaan jadi anggota'), x('Since the redesign', 'Sejak desain ulang'), '2x'],
      [x('Forgotten passwords', 'Lupa password'), x('Since the biometric login', 'Sejak ada login biometrik'), x('fewer', 'berkurang')],
    ],
  },
  'coopin-ecosystem': {
    order: [
      [x('Membership, savings and loans', 'Keanggotaan, simpanan, dan pinjaman'), x('A cooperative cannot run a day without them.', 'Tanpa ini koperasi tidak bisa jalan sehari pun.')],
      [x('Shopping and tenders', 'Belanja dan tender'), x('They only work once the members are in the app.', 'Baru ada gunanya kalau anggotanya sudah di aplikasi.')],
      [x('E-learning', 'E-learning'), x('Good to have, and nobody is stuck without it.', 'Berguna, tapi tidak ada yang terhambat kalau belum ada.')],
    ],
    watch: [
      [x('Cooperatives that use it', 'Koperasi yang memakai'), x('The first sign that it works for more than one client', 'Tanda pertama bahwa ini cocok untuk lebih dari satu klien'), '3'],
      [x('Time to handle one loan request', 'Waktu mengurus satu pinjaman'), x('Shows if staff really work faster than in a spreadsheet', 'Menunjukkan pengurus memang lebih cepat dari spreadsheet atau tidak'), 'down'],
      [x('Members who check savings themselves', 'Anggota yang cek simpanan sendiri'), x('Each one is a question the staff no longer has to answer', 'Artinya satu pertanyaan berkurang untuk pengurus'), 'up'],
    ],
  },
  bayaraja: {
    order: [
      [x('A tab for digital products', 'Tab untuk produk digital'), x('Outlets cannot sell what they do not see.', 'Outlet tidak bisa menjual yang tidak mereka lihat.')],
      [x('Two balances', 'Dua saldo'), x('With more products, it matters more which money is which.', 'Makin banyak produk, makin penting tahu uang yang mana.')],
      [x('The Sales Force app', 'Aplikasi Sales Force'), x('It serves outlets better once they buy more.', 'Makin terasa gunanya saat outlet makin sering beli.')],
    ],
    watch: [
      [x('Kinds of product per outlet', 'Jenis produk per outlet'), x('The survey said one', 'Di survei cuma satu'), 'up'],
      [x('Outlets that come back every week', 'Outlet yang kembali tiap minggu'), x('Shows if the app is part of their work', 'Menunjukkan aplikasinya jadi bagian dari kerja mereka'), 'up'],
      [x('Purchases that are not finished', 'Pembelian yang tidak selesai'), x('Shows where people get stuck', 'Menunjukkan di mana orang berhenti'), 'down'],
    ],
  },
  'rakit-ecosystem': {
    order: [
      [x('Shared components and colors', 'Komponen dan warna bersama'), x('Every module is built from them.', 'Semua modul dibangun dari sini.')],
      [x('The HR module', 'Modul HR'), x('Every company in the group needs one.', 'Semua perusahaan di grup membutuhkannya.')],
      [x('Payments and cooperatives', 'Pembayaran dan koperasi'), x('Fewer apps need them, so they came after.', 'Tidak semua aplikasi perlu, jadi menyusul.')],
    ],
    watch: [
      [x('Apps on the HR module', 'Aplikasi yang memakai modul HR'), x('A module is only worth it when it is used again', 'Modul baru ada gunanya kalau dipakai lagi'), '4'],
      [x('Time to build the next app', 'Waktu membuat aplikasi berikutnya'), x('This should get shorter each time', 'Seharusnya makin singkat'), 'down'],
      [x('Parts that teams still make themselves', 'Bagian yang masih dibuat sendiri'), x('Shows which module is missing', 'Menunjukkan modul apa yang belum ada'), 'down'],
    ],
  },
  'bayaraja-household': {
    order: [
      [x('Sales Agent and Dismantle', 'Sales Agent dan Dismantle'), x('One starts the work, the other brings the device back. Both are live.', 'Yang satu awal pekerjaan, yang satu mengembalikan perangkat. Keduanya sudah dipakai.')],
      [x('Warehouse and Replacement', 'Warehouse dan Replacement'), x('They connect the devices that go out and come in.', 'Keduanya menyambungkan perangkat yang keluar dan masuk.')],
      [x('Billing', 'Billing'), x('It stands on its own, so nobody has to wait for it.', 'Alurnya berdiri sendiri, jadi tidak ada yang menunggu.')],
    ],
    watch: [
      [x('Modules in every cluster', 'Modul di semua cluster'), x('Since September 2026', 'Sejak September 2026'), '2'],
      [x('Days from request to pickup', 'Hari dari permintaan sampai diambil'), x('Shows if teams still wait for each other', 'Menunjukkan tim masih saling menunggu atau tidak'), 'down'],
      [x('Devices that cannot be traced', 'Perangkat yang tidak terlacak'), x('This one should be zero', 'Yang ini harus nol'), 'down'],
    ],
  },
  apihub: {
    order: [
      [x('The landing page', 'Landing page'), x('This is where a business decides to go on or leave.', 'Di sini bisnis memutuskan lanjut atau pergi.')],
      [x('Registration and login', 'Pendaftaran dan login'), x('The long form came right after that decision.', 'Formulir panjangnya muncul tepat setelah itu.')],
      [x('Dashboard and services', 'Dashboard dan layanan'), x('They matter once a business is in.', 'Baru terpakai setelah bisnisnya masuk.')],
    ],
    watch: [
      [x('People who finish registering', 'Pendaftaran yang selesai'), x('Shows if two short steps beat one long form', 'Menunjukkan dua langkah pendek lebih baik atau tidak'), 'up'],
      [x('Days until the first transaction', 'Hari sampai transaksi pertama'), x('An account without one is not a customer yet', 'Akun tanpa transaksi belum jadi pelanggan'), 'down'],
      [x('Searches without a result', 'Pencarian tanpa hasil'), x('Shows which service is missing or badly named', 'Menunjukkan layanan yang belum ada atau namanya membingungkan'), 'down'],
    ],
  },
  'marissa-hris': {
    order: [
      [x('Attendance, leave and payslips', 'Absen, cuti, dan slip gaji'), x('Employees need these every month.', 'Ini dibutuhkan karyawan setiap bulan.')],
      [x('Points for checking in', 'Poin absen'), x('It helps a habit that is already there.', 'Membantu kebiasaan yang sudah ada.')],
      [x('The forum', 'Forum'), x('A forum needs people who already come back.', 'Forum perlu orang yang memang sudah sering datang.')],
    ],
    watch: [
      [x('Requests done without HR', 'Urusan yang selesai tanpa HR'), x('The reason this redesign exists', 'Alasan utama desain ulang ini'), 'up'],
      [x('Check-ins on time', 'Absen tepat waktu'), x('Shows if the points do anything', 'Menunjukkan poinnya berpengaruh atau tidak'), 'up'],
    ],
  },
  ifmc: {
    order: [
      [x('Check in and tasks on the phone', 'Absen dan tugas di HP'), x('All other data starts in the field.', 'Semua data lain berawal dari lapangan.')],
      [x('Buildings and maintenance', 'Gedung dan perawatan'), x('Tasks are tied to a place.', 'Tiap tugas terikat ke satu tempat.')],
      [x('The dashboard for supervisors', 'Dashboard untuk supervisor'), x('It is only as good as the data under it.', 'Hasilnya tergantung data di bawahnya.')],
    ],
    watch: [
      [x('Tasks finished on time', 'Tugas selesai tepat waktu'), x('What supervisors ask about first', 'Yang pertama ditanyakan supervisor'), 'up'],
      [x('Records that do not match', 'Data yang tidak cocok'), x('The problem this started with', 'Masalah awal proyek ini'), 'down'],
    ],
  },
  'dira-helpdesk': {
    order: [
      [x('Sending a request and seeing its status', 'Kirim permintaan dan lihat statusnya'), x('Not knowing was the biggest complaint.', 'Tidak tahu kabarnya adalah masalah terbesar.')],
      [x('The queue for the IT team', 'Antrean untuk tim IT'), x('The status is only right if they work from it.', 'Statusnya hanya benar kalau tim IT bekerja dari sini.')],
      [x('Reports', 'Laporan'), x('They need a few months of requests first.', 'Perlu data beberapa bulan dulu.')],
    ],
    watch: [
      [x('Time to finish a request', 'Waktu menyelesaikan permintaan'), x('This could not be measured before', 'Dulu ini tidak bisa diukur'), 'down'],
      [x('Requests that are opened again', 'Permintaan yang dibuka lagi'), x('Shows if they were really solved', 'Menunjukkan masalahnya benar selesai atau belum'), 'down'],
      [x('Calls and emails that remain', 'Telepon dan email yang tersisa'), x('Shows who does not use it yet', 'Menunjukkan siapa yang belum memakai'), 'down'],
    ],
  },
  'bayaraja-pos': {
    order: [
      [x('Taking a payment', 'Menerima pembayaran'), x('With one month to release, this had to be right.', 'Waktunya satu bulan, jadi ini yang harus benar dulu.')],
      [x('Products and stock', 'Produk dan stok'), x('The totals depend on the right prices.', 'Total belanja tergantung harga yang benar.')],
      [x('Reports and the link with CoopIn', 'Laporan dan sambungan ke CoopIn'), x('They follow from sales that are recorded.', 'Datanya datang dari penjualan yang sudah tercatat.')],
    ],
    watch: [
      [x('From start to release', 'Dari awal sampai rilis'), x('Kept short by leaving things out', 'Bisa singkat karena berani menunda yang lain'), x('1 month', '1 bulan')],
      [x('Seconds per customer', 'Detik per pelanggan'), x('It has to beat pen and paper', 'Harus lebih cepat dari nota tangan'), 'down'],
      [x('Shops that still write receipts', 'Toko yang masih menulis nota'), x('Shows if they trust the app', 'Menunjukkan mereka sudah percaya aplikasinya atau belum'), 'down'],
    ],
  },
  'bayaraja-canvasser': {
    order: [
      [x('Top ups, stock and orders', 'Top up, stok, dan pesanan'), x('An outlet cannot sell while it waits for these.', 'Outlet tidak bisa jualan selama menunggu ini.')],
      [x('The visit log', 'Catatan kunjungan'), x('It takes the place of the paper notes.', 'Menggantikan catatan di kertas.')],
      [x('Targets and performance', 'Target dan performa'), x('They are counted from the visits.', 'Dihitung dari data kunjungan.')],
    ],
    watch: [
      [x('Time to approve a top up', 'Waktu menyetujui top up'), x('The outlet is waiting', 'Outlet sedang menunggu'), 'down'],
      [x('Visits logged on the same day', 'Kunjungan yang dicatat hari itu juga'), x('Late reports were the problem', 'Laporan yang terlambat adalah masalah awalnya'), 'up'],
    ],
  },
  'nexus-care': {
    order: [
      [x('The standard forms', 'Form sesuai standar'), x('A care plan has to be right before it is fast.', 'Rencana asuhan harus benar dulu, baru cepat.')],
      [x('From symptoms to diagnosis', 'Dari gejala ke diagnosis'), x('This is the step where nurses differed most.', 'Di langkah ini hasilnya paling sering berbeda.')],
      [x('The ward dashboard', 'Dashboard ruang rawat'), x('It needs complete records to show anything.', 'Baru berguna kalau catatannya lengkap.')],
    ],
    watch: [
      [x('Records that are complete', 'Catatan yang lengkap'), x('The first thing paper could not promise', 'Yang tidak bisa dijamin kertas'), 'up'],
      [x('Minutes to write one care plan', 'Menit untuk satu rencana asuhan'), x('Time saved goes back to the patient', 'Sisa waktunya kembali ke pasien'), 'down'],
    ],
  },
  'selynar-oms': {
    order: [
      [x('Ordering and seeing the status', 'Memesan dan melihat status'), x('It ends most of the phone calls.', 'Ini mengurangi sebagian besar telepon.')],
      [x('The pick list for the warehouse', 'Daftar ambil barang di gudang'), x('Orders now arrive in one place.', 'Pesanan sekarang masuk di satu tempat.')],
      [x('Stock warnings', 'Peringatan stok'), x('They only help when the stock data is right.', 'Baru membantu kalau data stoknya benar.')],
    ],
    watch: [
      [x('Days from order to delivery', 'Hari dari pesan sampai diterima'), x('What the requester cares about', 'Yang paling dipedulikan pemesan'), 'down'],
      [x('Difference between stock and records', 'Selisih stok dan catatan'), x('The problem in the warehouse', 'Masalah di gudang'), 'down'],
    ],
  },
  'mobile-lithium-backup-power': {
    order: [
      [x('Fit in the alley', 'Muat di gang'), x('If it cannot get there, nothing else matters.', 'Kalau tidak bisa sampai, yang lain percuma.')],
      [x('Carry the batteries and tools safely', 'Membawa baterai dan perkakas dengan aman'), x('The weight decides the frame.', 'Bobotnya menentukan rangka.')],
      [x('Shape and color', 'Bentuk dan warna'), x('They came last, around the box and the frame.', 'Paling akhir, mengikuti boks dan rangka.')],
    ],
    watch: [
      [x('Backup time', 'Lama daya cadangan'), x('A tower battery lasts about 1 hour', 'Baterai BTS hanya sekitar 1 jam'), x('3 to 4 hours', '3 sampai 4 jam')],
      [x('Ride to the hardest tower', 'Perjalanan ke BTS tersulit'), x('A car takes 33 minutes, without traffic', 'Mobil perlu 33 menit, tanpa macet'), x('26 minutes', '26 menit')],
    ],
  },
  'e-tricycle': {
    order: [
      [x('No more pushing', 'Tidak perlu mendorong lagi'), x('The body aches were the reason to start.', 'Badan pegal adalah alasan proyek ini dimulai.')],
      [x('Fit the narrow streets', 'Muat di jalan sempit'), x('The route goes from door to door.', 'Rutenya dari rumah ke rumah.')],
      [x('Easy to unload', 'Mudah menurunkan sampah'), x('It happens once per trip.', 'Dilakukan sekali tiap perjalanan.')],
    ],
    watch: [
      [x('Load per trip', 'Muatan sekali jalan'), x('The target for 125 homes', 'Target untuk 125 rumah'), '200 kg'],
      [x('Street width', 'Lebar jalan'), x('The narrowest it has to pass', 'Yang paling sempit yang harus dilewati'), x('1.5 m', '1,5 m')],
      [x('Aches after work', 'Pegal setelah bertugas'), x('The one thing a concept cannot show yet', 'Yang belum bisa dibuktikan dari konsep'), 'down'],
    ],
  },
  'ring-light': {
    order: [
      [x('Soft, even light', 'Cahaya yang lembut dan rata'), x('Without it, it is only decoration.', 'Tanpa ini cuma jadi pajangan.')],
      [x('A slim frame and a wooden stand', 'Rangka ramping dan dudukan kayu'), x('This is why it can stay in the room.', 'Ini yang membuatnya cocok tetap di ruangan.')],
      [x('A phone holder that turns', 'Penahan ponsel yang bisa diputar'), x('A useful extra for video.', 'Tambahan yang berguna untuk video.')],
    ],
    watch: [
      [x('Thickness of the frame', 'Tebal rangka'), x('Slim, with the LED still inside', 'Ramping, LED tetap muat di dalam'), '15 mm'],
      [x('Days it stays on the table', 'Berapa hari tetap di meja'), x('Shows if it belongs in the room', 'Menunjukkan cocok di ruangan atau tidak'), 'up'],
    ],
  },
}

/* the icon above each result */
export const signs = {
  'coopin-ecosystem': ['puzzle', 'file-text', 'shopping-cart', 'components'], bayaraja: ['layout-navbar', 'clock', 'coins', 'device-mobile'], 'mykisel-redesign': ['message', 'id', 'app-window', 'trending-up'], apihub: ['components', 'category', 'forms', 'alert-triangle'],
  'mobile-lithium-backup-power': ['message', 'route', 'weight', 'tool'], 'e-tricycle': ['trash', 'route', 'bike', 'ruler-2'], 'ring-light': ['search', 'puzzle', 'bulb', 'tool'],
}
