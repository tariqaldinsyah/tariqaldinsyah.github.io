import { picture, table, x } from './campus'

// The CoopIn case study, told in the order of the ecosystem deck.
const s = (...a) => a.map((v) => (Array.isArray(v) ? x(...v) : v))
export const coopin = [
  {
    title: x('Why it matters', 'Kenapa ini penting'), text: x('A large sector that still works by hand.', 'Sektornya besar, tapi kerjanya masih manual.'),
    blocks: [
      { title: x('Cooperatives and MSMEs in Indonesia', 'Koperasi dan UMKM di Indonesia'), text: x('Many cooperatives still run on manual work and scattered data. Rounded government figures, 2022 to 2025.', 'Banyak koperasi masih mengandalkan kerja manual dan data yang tersebar. Angka pemerintah tahun 2022 sampai 2025, dibulatkan.'), body: [{ kind: 'numbers', items: [
        [x('130,000+', '130.000+'), x('active cooperatives', 'koperasi aktif')], [x('64 million+', '64 juta+'), x('MSMEs', 'UMKM')], ['97%', x('of the workforce is absorbed by MSMEs', 'tenaga kerja diserap UMKM')], ['61%', x('of GDP comes from MSMEs', 'PDB berasal dari UMKM')],
      ] }] },
      { title: x('Everyone works alone', 'Semua jalan sendiri-sendiri'), text: x('5 roles depend on each other, but their systems are not connected. The result is double work and missed opportunities.', '5 peran ini saling butuh, tapi sistemnya tidak terhubung. Akibatnya kerja jadi dobel dan banyak peluang lewat.'), body: [{ kind: 'silo', items: [
        ['user', x('Owner', 'Pengurus'), x('Cannot see data in real time', 'Tidak bisa melihat data secara langsung')], ['u-admins', x('Admin', 'Admin'), x('Manual process and approval', 'Proses dan persetujuan masih manual')], ['u-members', x('Member', 'Anggota'), x('Hard to join and use services', 'Sulit mendaftar dan memakai layanan')],
        ['u-producers', x('Supplier', 'Pemasok'), x('Cut off from demand', 'Terputus dari permintaan')], ['u-buyers', x('MSME', 'UMKM'), x('Hard to reach the market', 'Sulit menjangkau pasar')],
      ] }] },
    ],
  },
  {
    title: x('The problem', 'Masalah'), text: x('Value stops at the middleman.', 'Nilainya berhenti di tengkulak.'),
    blocks: [
      { title: x('4 problems in the distribution chain', '4 masalah di rantai distribusi'), body: [{ kind: 'tiles', n: 4, items: [
        ['u-producers', x('Dependent on middlemen', 'Bergantung pada tengkulak'), x('Producers have little direct access to buyers.', 'Produsen hampir tidak punya akses langsung ke pembeli.')], ['m-finance', x('Low margin', 'Margin tipis'), x('Most of the value is taken along the chain.', 'Sebagian besar nilai habis di sepanjang rantai.')],
        ['m-procurement', x('Closed pricing', 'Harga tidak transparan'), x('Middlemen decide the price.', 'Harga ditentukan tengkulak.')], ['u-buyers', x('Scattered supply', 'Pasokan terpencar'), x('Supply and demand never meet, so planning is hard.', 'Pasokan dan permintaan tidak bertemu, jadi sulit direncanakan.')],
      ] }] },
      { title: x('Where the money goes', 'Ke mana uangnya mengalir'), text: x('Producers sell cheap, the middleman resells at a much higher price.', 'Produsen menjual murah, lalu tengkulak menjualnya lagi jauh lebih mahal.'), body: [{ kind: 'chain', from: [x('Producer 1', 'Produsen 1'), x('Producer 2', 'Produsen 2'), x('Producer 3', 'Produsen 3')], middle: x('Middleman', 'Tengkulak'), to: x('Markets and consumers', 'Pasar dan konsumen'), notes: [x('No direct access', 'Tidak ada akses langsung'), x('Controls the price', 'Mengatur harga'), x('Unstable supply', 'Pasokan tidak stabil')] }] },
      { title: x('What had to change', 'Yang harus diubah'), text: x('Moving cooperative paperwork into an app was not enough. The way value moves between producers, cooperatives and buyers had to be redesigned.', 'Memindahkan administrasi koperasi ke aplikasi saja tidak cukup. Cara nilai berpindah dari produsen ke koperasi sampai pembeli harus dirancang ulang.') },
    ],
  },
  {
    title: x('The solution', 'Solusi'), text: x('The cooperative becomes the link in the middle.', 'Koperasi jadi penghubung di tengah.'),
    blocks: [
      { title: x('Value that comes back', 'Nilai yang kembali ke anggota'), text: x('Goods move forward to the buyer, the profit comes back to members.', 'Barang mengalir ke pembeli, keuntungannya kembali ke anggota.'), body: [{ kind: 'loop',
        back: s(['Value flows back', 'Nilai kembali'], ['Surplus and profit are shared with members.', 'Surplus dan keuntungan dibagi ke anggota.']), forward: s(['Value flows forward', 'Nilai mengalir'], ['Better products, open prices and stable supply.', 'Produk lebih baik, harga terbuka, dan pasokan stabil.']),
        steps: [['u-members', x('Cooperative members', 'Anggota koperasi'), x('Take part and share the benefit', 'Ikut serta dan ikut menikmati hasilnya')], ['u-producers', x('Producer cooperative', 'Koperasi produsen'), x('Collects supply and manages distribution', 'Mengumpulkan pasokan dan mengatur distribusi')], ['m-commerce', 'Ecra & EcraBid', x('Marketplace and tenders with open transactions', 'Marketplace dan tender dengan transaksi terbuka')], ['u-buyers', x('Business buyers', 'Pembeli bisnis'), x('Companies that buy in volume', 'Perusahaan yang membeli dalam jumlah besar')]] }] },
      { title: x('What each side gains', 'Yang didapat tiap pihak'), body: [table([x('Role', 'Peran'), x('Gain', 'Manfaat')], [
        s(['Producers', 'Produsen'], ['Focus on producing, the cooperative handles sales', 'Fokus produksi, penjualan diurus koperasi']), s(['Cooperatives', 'Koperasi'], ['Focus on collecting and distributing', 'Fokus mengumpulkan dan mendistribusikan']),
        s(['Buyers', 'Pembeli'], ['Fair price and stable supply', 'Harga wajar dan pasokan stabil']), s(['Members', 'Anggota'], ['A share of the surplus (SHU)', 'Bagian dari sisa hasil usaha (SHU)']),
      ])] },
      { title: x('From distributor to orchestrator', 'Dari distributor jadi penggerak'), text: x('Today a cooperative only passes on products. In the new model it starts from what its members produce.', 'Sekarang koperasi hanya menyalurkan produk. Di model baru, semuanya dimulai dari hasil produksi anggotanya.'), body: [{ kind: 'triangles', items: [
        { title: x('Now: based on distribution', 'Sekarang: berbasis distribusi'), levels: [s(['State company products', 'Produk BUMN'], ['The source of the goods', 'Sumber barangnya']), s(['Cooperative', 'Koperasi'], ['Distributor', 'Distributor']), s(['Consumers', 'Konsumen'], ['Members', 'Anggota'])], note: x('The cooperative only distributes.', 'Koperasi hanya menyalurkan.') },
        { up: true, on: true, title: x('Target: based on production', 'Target: berbasis produksi'), levels: [s(['Buyers', 'Pembeli'], ['Restaurants, companies', 'Restoran, perusahaan']), s(['Cooperative', 'Koperasi'], ['Aggregator and distributor', 'Pengumpul dan distributor']), s(['Producers', 'Produsen'], ['The base of the economy', 'Fondasi ekonominya'])], note: x('The cooperative runs the ecosystem.', 'Koperasi menggerakkan ekosistemnya.') },
      ] }] },
      { title: x('5 modules, one foundation', '5 modul, satu fondasi'), text: x('One set of data for every module, so nothing is entered twice.', 'Semua modul memakai data yang sama, jadi tidak ada yang diisi dua kali.'), body: [table([x('Module', 'Modul'), x('What it covers', 'Isinya')], [
        s(['Membership', 'Keanggotaan'], ['Digital sign up, identity check, administration and approval', 'Pendaftaran digital, verifikasi identitas, administrasi, dan persetujuan']), s(['Procurement', 'Pengadaan'], ['Connects cooperatives, suppliers and buyers in one process', 'Menghubungkan koperasi, pemasok, dan pembeli dalam satu proses']),
        s('E-commerce', ['Marketplace for open business transactions', 'Marketplace untuk transaksi bisnis yang terbuka']), s(['Education', 'Edukasi'], ['Training and learning material for members', 'Pelatihan dan materi belajar untuk anggota']), s(['Financial services', 'Layanan keuangan'], ['Savings, loans, transactions and reports', 'Simpanan, pinjaman, transaksi, dan laporan']),
      ], { photo: ['f-modules', x('Meetings, e-learning, marketplace and home in the CoopIn app', 'Rapat, e-learning, marketplace, dan beranda di aplikasi CoopIn'), '100% 0'] })] },
      { title: x('Design principles', 'Prinsip desain'), body: [{ kind: 'tiles', n: 3, items: [
        ['m-membership', x('One ecosystem', 'Satu ekosistem'), x('Every module shares data and operations.', 'Semua modul berbagi data dan operasional.')], ['u-members', x('Many roles', 'Banyak peran'), x('Owners, members, suppliers and buyers each have their own needs.', 'Pengurus, anggota, pemasok, dan pembeli punya kebutuhan masing-masing.')], ['laptop', x('Ready to grow', 'Siap berkembang'), x('New products can be added without starting over.', 'Produk baru bisa ditambah tanpa mulai dari nol.')],
      ] }] },
    ],
  },
  {
    title: x('Position in the market', 'Posisi di pasar'), text: x('Filling the gap between cooperative tools and marketplaces.', 'Mengisi celah antara aplikasi koperasi dan marketplace.'),
    blocks: [
      { title: x('Comparison of 10 features', 'Perbandingan 10 fitur'), text: x('CoopIn compared with 3 groups, 8 products in total: cooperative apps, consumer marketplaces (B2C) and producer marketplaces (P2C).', 'CoopIn dibandingkan dengan 3 kelompok, total 8 produk: aplikasi koperasi, marketplace konsumen (B2C), dan marketplace produsen (P2C).'), body: [{ kind: 'versus', head: [x('Feature', 'Fitur'), 'CoopIn', x('Co-op apps', 'Aplikasi koperasi'), 'B2C', 'P2C'], rows: [
        [x('Member management', 'Pengelolaan anggota'), 2, 2, 0, 0], [x('SHU and governance', 'SHU dan tata kelola'), 2, 2, 0, 0], [x('Supply aggregation', 'Pengumpulan pasokan'), 2, 0, 0, 2], [x('Demand aggregation', 'Pengumpulan permintaan'), 2, 0, 2, 2], [x('Distribution', 'Distribusi'), 2, 0, 2, 2],
        [x('B2B demand matching', 'Pencocokan permintaan B2B'), 2, 0, 1, 1], [x('Commerce', 'Jual beli'), 2, 0, 2, 1], [x('Payment and transaction', 'Pembayaran dan transaksi'), 2, 2, 2, 2], [x('Embedded finance', 'Layanan keuangan'), 2, 2, 2, 1], [x('Community layer', 'Komunitas'), 2, 0, 0, 0],
      ] }] },
      { title: x('3 business models', '3 model bisnis'), body: [table([x('Model', 'Model'), x('Strength', 'Kekuatan'), x('Limit', 'Keterbatasan')], [
        s(['B2C and C2C marketplace', 'Marketplace B2C dan C2C'], ['Connects sellers with consumers', 'Menghubungkan penjual dan konsumen'], ['No supply chain, not made for large B2B orders', 'Tidak mengelola rantai pasok, kurang cocok untuk B2B skala besar']),
        s(['P2C and B2B, direct from producers', 'P2C dan B2B, langsung dari produsen'], ['Connects producers with the market', 'Menghubungkan produsen ke pasar'], ['Producers carry production and sales, with no community behind them', 'Produsen menanggung produksi sekaligus penjualan, tanpa dukungan komunitas']),
        s(['CoopIn, C2B2B', 'CoopIn, C2B2B'], ['Joins supply, distribution and demand through cooperatives', 'Menyatukan pasokan, distribusi, dan permintaan lewat koperasi'], ['A new model: needs market education and cooperatives that are ready to go digital', 'Modelnya baru: perlu edukasi pasar dan koperasi yang siap digital']),
      ], { flows: [[x('Seller', 'Penjual'), 'Marketplace', x('Consumer', 'Konsumen')], [x('Producer', 'Produsen'), x('Market', 'Pasar')], [x('Producer', 'Produsen'), x('Cooperative', 'Koperasi'), x('Buyer', 'Pembeli')]] })] },
      { title: x('Market size', 'Ukuran pasar'), text: x('From the whole market down to the first group to serve.', 'Dari seluruh pasar sampai kelompok pertama yang dilayani.'), body: [{ kind: 'triangles', items: [{ levels: [
        s(['Total market (TAM)', 'Pasar total (TAM)'], ['64 million+ MSMEs, state companies and ministries', '64 juta+ UMKM, BUMN, dan kementerian']), s(['Reachable market (SAM)', 'Pasar yang bisa dilayani (SAM)'], ['Consumer MSMEs and consumer cooperatives', 'UMKM konsumen dan koperasi konsumen']), s(['First target (SOM)', 'Target awal (SOM)'], ['Producer cooperatives and producers', 'Koperasi produsen dan produsen']),
      ] }] }] },
    ],
  },
  {
    title: x('User journey', 'Perjalanan pengguna'), text: x('From setting up a cooperative to a transaction.', 'Dari mendaftarkan koperasi sampai transaksi.'),
    blocks: [
      { title: x('7 stages', '7 tahap'), text: x('Pick a stage to see its steps.', 'Pilih satu tahap untuk melihat langkahnya.'), body: [{ kind: 'stages', label: x('Stages of the user journey', 'Tahap perjalanan pengguna'), items: [
        [x('Cooperative setup', 'Pendaftaran koperasi'), x('Owner', 'Pengurus'), s(['Open the landing page', 'Membuka landing page'], ['Register the cooperative', 'Mendaftarkan koperasi'], ['Submit legal documents', 'Mengirim dokumen legal'], ['Verification', 'Proses verifikasi'], ['Receive account access', 'Menerima akses akun'], ['Fill in the profile', 'Mengisi profil koperasi'], ['Set up the organization', 'Mengatur organisasi'], ['Invite admins', 'Mengundang admin'])],
        [x('Activation', 'Aktivasi'), 'Admin', s(['Log in to the dashboard', 'Login ke dashboard'], ['Set membership rules', 'Mengatur aturan keanggotaan'], ['Create referral codes', 'Membuat kode referral'], ['Publish information', 'Menerbitkan informasi'], ['Set up the marketplace', 'Mengatur marketplace'], ['Set procurement categories', 'Mengatur kategori pengadaan'], ['Set up financial services', 'Mengatur layanan keuangan'], ['Launch', 'Meluncurkan ekosistem'])],
        [x('Member onboarding', 'Pendaftaran anggota'), x('Members', 'Anggota'), s(['Receive a referral code', 'Menerima kode referral'], ['Download the app', 'Mengunduh aplikasi'], ['Create an account', 'Membuat akun'], ['Submit the registration', 'Mengirim pendaftaran'], ['Upload documents', 'Mengunggah dokumen'], ['Wait for approval', 'Menunggu persetujuan'], ['Receive confirmation', 'Menerima konfirmasi'], ['Use the app', 'Memakai aplikasi'])],
        [x('Daily services', 'Layanan harian'), x('Members', 'Anggota'), s(['Check member benefits', 'Melihat manfaat anggota'], ['Manage the profile', 'Mengelola profil'], ['Save', 'Menabung'], ['Take a loan', 'Mengajukan pinjaman'], ['Pay installments', 'Membayar angsuran'], ['Browse courses', 'Melihat kelas'], ['Join a program', 'Mengikuti program'], ['Get certified', 'Mendapat sertifikat'])],
        [x('Suppliers join', 'Pemasok bergabung'), x('Producers, MSMEs', 'Produsen, UMKM'), s(['Join CoopIn', 'Bergabung ke CoopIn'], ['Create a business profile', 'Membuat profil usaha'], ['Verify the business', 'Verifikasi usaha'], ['List products', 'Memasang produk'], ['Manage the catalog', 'Mengelola katalog'], ['Join procurement', 'Ikut pengadaan'], ['Submit quotations', 'Mengirim penawaran'], ['Receive orders', 'Menerima pesanan'])],
        [x('Procurement', 'Pengadaan'), x('Co-ops, suppliers', 'Koperasi, pemasok'), s(['Create a request', 'Membuat permintaan'], ['Match suppliers', 'Mencocokkan pemasok'], ['Ask for quotations', 'Meminta penawaran'], ['Receive bids', 'Menerima bid'], ['Evaluate', 'Evaluasi'], ['Approve', 'Persetujuan'], ['Create the purchase order', 'Membuat purchase order'], ['Track fulfilment', 'Memantau pemenuhan'])],
        [x('Transaction', 'Transaksi'), x('Business buyers', 'Pembeli bisnis'), s(['Open the marketplace', 'Membuka marketplace'], ['Search products', 'Mencari produk'], ['Compare suppliers', 'Membandingkan pemasok'], ['View details', 'Melihat detail'], ['Add to cart', 'Memasukkan ke keranjang'], ['Check out', 'Checkout'], ['Pay', 'Membayar'], ['Track the order', 'Melacak pesanan'])],
      ] }] },
      { title: x('Sign up and approval', 'Pendaftaran dan persetujuan'), text: x('The admin invites members with a referral code, then checks each registration.', 'Admin mengundang anggota lewat kode referral, lalu memeriksa setiap pendaftaran.'), body: [{ kind: 'approval', steps: s('Landing page', ['Register cooperative', 'Daftar koperasi'], ['Sign in', 'Masuk'], ['Admin dashboard', 'Dashboard admin'], ['Referral code', 'Kode referral'], ['Share with members', 'Bagikan ke anggota'], ['Member registration', 'Pendaftaran anggota']), checks: s(['Upload documents', 'Unggah dokumen'], ['Verify identity', 'Verifikasi identitas']), admin: x('Admin approval', 'Persetujuan admin'), yes: s(['Approved', 'Disetujui'], ['The member enters the app', 'Anggota masuk ke aplikasi']), no: s(['Rejected', 'Ditolak'], ['Fix the data and submit again', 'Perbaiki data, lalu kirim ulang']), end: x('Member app', 'Aplikasi anggota') }] },
    ],
  },
  {
    title: x('Product', 'Produk'), text: x('One app for members, one dashboard for admins.', 'Satu aplikasi untuk anggota, satu dashboard untuk admin.'),
    blocks: [
      { side: true, title: x('Member app', 'Aplikasi anggota'), text: x('Replaces spreadsheets, chat groups and paper forms with one app.', 'Menggantikan spreadsheet, grup chat, dan formulir kertas dengan satu aplikasi.'), body: [table([x('Before', 'Sebelumnya'), x('What it caused', 'Akibatnya')], [
        s(['Separate systems', 'Sistem terpisah'], ['Data scattered over many tools', 'Data tersebar di banyak tempat']), s(['Manual process', 'Proses manual'], ['Takes time and costs more', 'Makan waktu dan biaya']), s(['Limited visibility', 'Informasi terbatas'], ['No real-time view', 'Tidak ada data langsung']), s(['Low engagement', 'Anggota kurang aktif'], ['Services are hard to reach', 'Layanannya sulit dijangkau']),
      ]), picture('coopin-screens', x('CoopIn member app: meetings, e-learning, marketplace and home', 'Aplikasi anggota CoopIn: rapat, e-learning, marketplace, dan beranda'))] },
      { side: true, title: x('Admin dashboard', 'Dashboard admin'), text: x('The control center for daily operations.', 'Pusat kendali operasional harian.'), body: [table([x('Capability', 'Kemampuan'), x('What admins do', 'Yang dikerjakan admin')], [
        s(['Membership', 'Keanggotaan'], ['Registration, approval and engagement', 'Pendaftaran, persetujuan, dan aktivitas anggota']), s(['Finance', 'Keuangan'], ['Savings, loans and transactions', 'Simpanan, pinjaman, dan transaksi']), s(['Procurement', 'Pengadaan'], ['Requests, bids and suppliers', 'Permintaan, bid, dan pemasok']), s('Marketplace', ['Products and orders', 'Produk dan pesanan']), s(['Reports', 'Laporan'], ['Operational data and metrics', 'Data operasional dan metrik']),
      ]), picture('coopin-monitor-d', x('CoopIn admin dashboard with members and savings', 'Dashboard admin CoopIn dengan data anggota dan simpanan'))] },
      { title: x('Colors and type', 'Warna dan huruf'), text: x('Deep red as the main color on a warm background. Inter for all text.', 'Merah tua sebagai warna utama di atas latar hangat. Semua teks memakai Inter.'), body: [{ kind: 'swatches', items: [['#7C0C15', x('Dark red', 'Merah gelap')], ['#A1101D', x('Main red', 'Merah utama')], ['#B52934', x('Red', 'Merah')], ['#DA4956', x('Light red', 'Merah muda')], ['#FCF0DA', x('Cream', 'Krem')]] }] },
    ],
  },
  {
    title: x('Impact', 'Dampak'), text: x('Design targets and what changes for each role.', 'Target desain dan perubahan untuk tiap peran.'),
    blocks: [
      { title: x('4 design targets', '4 target desain'), text: x('These are goals set during design. They have not been measured yet.', 'Ini sasaran yang ditetapkan saat merancang, belum hasil pengukuran.'), body: [{ kind: 'numbers', items: [
        ['70%', x('faster onboarding', 'pendaftaran lebih cepat'), x('Registration and activation go digital', 'Registrasi dan aktivasi jadi digital')], ['80%', x('less manual admin', 'administrasi manual berkurang'), x('No more spreadsheets and paper', 'Tidak lagi pakai spreadsheet dan kertas')], ['3x', x('more connected', 'lebih terhubung'), x('Members, suppliers, buyers and admins on one platform', 'Anggota, pemasok, pembeli, dan admin di satu platform')], ['100%', x('real-time visibility', 'data terlihat langsung'), x('Transactions, procurement and membership in one place', 'Transaksi, pengadaan, dan keanggotaan di satu tempat')],
      ] }] },
      { title: x('Before and after for each role', 'Sebelum dan sesudah untuk tiap peran'), body: [table([x('Role', 'Peran'), x('Before', 'Sebelum'), x('After', 'Sesudah')], [
        s(['Admins', 'Admin'], ['Manual work in several tools', 'Kerja manual di banyak alat'], ['One dashboard', 'Satu dashboard']), s(['Producers and MSMEs', 'Produsen dan UMKM'], ['Dependent on middlemen', 'Bergantung pada tengkulak'], ['Direct access to procurement', 'Akses langsung ke pengadaan']),
        s(['Members', 'Anggota'], ['Limited access to services', 'Akses layanan terbatas'], ['One app for finance, learning and services', 'Satu aplikasi untuk keuangan, belajar, dan layanan']), s(['Business buyers', 'Pembeli bisnis'], ['Suppliers are hard to find', 'Sulit menemukan pemasok'], ['Open sourcing and stable supply', 'Pengadaan terbuka dan pasokan stabil']),
      ])] },
      { title: x('What I take from this', 'Yang saya pelajari'), text: x('Cooperatives are not the final goal. They are one way to enter a community with fair value for everyone in it.', 'Koperasi bukan tujuan akhirnya. Koperasi adalah salah satu cara masuk ke sebuah komunitas dengan nilai yang adil untuk semua pihak.') },
    ],
  },
]
