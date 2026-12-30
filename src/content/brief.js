import { x } from './campus'

/* The 30-second summary of the selected projects: what I did there, and the three choices that shaped the result.
   `pick` holds the choices in full: the option left behind, the option taken and the reason. Every line comes from the case study itself. */
export const brief = {
  'coopin-ecosystem': {
    role: x('System analyst and product designer, working with 12 developers. I wrote the requirements first, then designed the web dashboard and the mobile app.', 'System analyst dan product designer, bersama 12 developer.'),
    pick: [
      { title: x('Shared modules instead of one app per client', 'Modul bersama, bukan satu aplikasi per klien'), art: 'modules', a: x('A custom app for each cooperative', 'Aplikasi khusus untuk tiap koperasi'), b: x('The same savings, loans and membership modules for everyone', 'Modul simpanan, pinjaman, dan keanggotaan yang sama untuk semua'), why: x("Staff and members of other cooperatives could not use the Telkomsel app. With shared modules, 3 cooperatives and their 7,000+ members use one product.", "Aplikasi lama hanya untuk koperasi Telkomsel. Sekarang 3 koperasi dan 7.000+ anggota memakai satu produk.") },
      { title: x('The cooperative as the seller', 'Koperasi sebagai penjual'), art: 'middle', a: x('Each producer sells on their own', 'Tiap produsen berjualan sendiri'), b: x('The cooperative collects and sells for its members', 'Koperasi mengumpulkan dan menjualkan hasil anggotanya'), why: x("Small producers struggle to produce and sell at the same time, so the cooperative sells for them. The price of this choice: the model is new, so buyers and members have to be taught.", "Produsen kecil kesulitan memproduksi sekaligus menjual. Konsekuensinya, pembeli dan anggota perlu diedukasi.") },
      { title: x('Requirements before screens', 'Requirement dulu, baru layar'), art: 'spec', a: x('Draw screens first and explain them later', 'Mendesain layar dulu, dijelaskan belakangan'), b: x('One written specification, then the design', 'Satu spesifikasi tertulis, lalu desainnya'), why: x("12 developers worked on web and mobile at the same time. With one document they did not have to guess, and their work stayed in line.", "12 developer mengerjakan web dan mobile bersamaan dari satu dokumen.") },
    ],
  },
  bayaraja: {
    role: x('Product designer for two apps: the one outlets use to buy, and the Sales Force app for the people who serve them.', 'Product designer untuk aplikasi outlet dan aplikasi Sales Force.'),
    pick: [
      { title: x('Two tabs on the home page', 'Dua tab di beranda'), art: 'tabs', a: x('One long page with 13 icons', 'Satu halaman panjang berisi 13 ikon'), b: x('Outlet stock and digital products in their own tab', 'Stok outlet dan produk digital di tab masing-masing'), why: x("Outlets have two different jobs: buying SIM cards for the shop, and selling pulsa to a customer. On the old page they had to look for both among the same 13 icons.", "Beli stok kartu SIM dan jual pulsa adalah dua pekerjaan berbeda. Dulu bercampur di 13 ikon.") },
      { title: x('Two balances', 'Dua saldo'), art: 'balance', a: x('One coin balance for everything', 'Satu saldo koin untuk semuanya'), b: x('Saldo and Koin, each with its own history', 'Saldo dan Koin, dengan riwayat masing-masing'), why: x("Outlets could not tell stock money from the money for daily sales. Now they see both amounts, and where each one went.", "Uang stok dan uang jualan harian dipisah, dengan riwayat masing-masing.") },
      { title: x('7 products up front', '7 produk di depan'), art: 'grid', a: x('All 14 products at once', 'Semua 14 produk langsung tampil'), b: x('7 products and one button for the rest', '7 produk dan satu tombol untuk sisanya'), why: x("Outlets serve a customer who is waiting at the counter, so they need the main products right away. The other products are one tap away, in 4 categories.", "Pelanggan menunggu di konter, jadi produk utama harus langsung terlihat. Sisanya sekali ketuk.") },
    ],
  },
  'bayaraja-household': {
    role: x('Product designer. I mapped the flows, designed the admin pages and dashboards in Figma, and wrote the specification for the warehouse module.', 'Product designer. Memetakan alur, mendesain halaman admin, dan menulis spesifikasi modul warehouse.'),
    pick: [
      { title: x('One app, a menu for each role', 'Satu aplikasi, menu per role'), art: 'roles', a: x('A separate app for each role', 'Aplikasi terpisah untuk tiap role'), b: x('BayarAja SF for 4 roles, with the menu set by role', 'BayarAja SF untuk 4 role, menunya mengikuti role'), why: x("Sales agents, canvassers, warehouse admins and installers install one app and see only the menu for their own job.", "Sales Agent, Canvasser, Admin Warehouse, dan Installer memakai satu aplikasi dengan menu berbeda.") },
      { title: x('One pattern for two field jobs', 'Satu pola untuk dua pekerjaan lapangan'), art: 'twin', a: x('A different flow for Billing and for Dismantle', 'Alur berbeda untuk Billing dan Dismantle'), b: x('Verify, assign and work order in both', 'Verifikasi, penugasan, dan work order di keduanya'), why: x("Admins and canvassers learn one way of working, and use it for both jobs.", "Admin dan canvasser belajar satu cara kerja untuk dua pekerjaan.") },
      { title: x('A ticket before stock leaves', 'Tiket dulu, baru barang keluar'), art: 'gate', a: x('Release a device on request', 'Perangkat keluar begitu diminta'), b: x('The installer creates a ticket, the warehouse admin approves it', 'Installer membuat tiket, admin warehouse menyetujui'), why: x("Warehouse admins always know who took which device. The serial number is set when they scan it out, so it matches the one in hand.", "Admin warehouse tahu siapa mengambil perangkat mana. Nomor seri ditentukan saat scan keluar.") },
    ],
  },
  'mykisel-redesign': {
    role: x('Product designer. I interviewed 50 employees, then designed 290 screens and states in 2 months.', 'Product designer. Mendesain 290 layar dan state dalam 2 bulan.'),
    pick: [
      { title: x('Removing a feature nobody used', 'Menghapus fitur yang tidak dipakai'), art: 'swap', a: x('Keep Nebengers, the carpooling service', 'Mempertahankan Nebengers, layanan nebeng'), b: x('Replace it with E-Cafeteria and member transfer', 'Menggantinya dengan E-Cafeteria dan transfer antar anggota'), why: x("Most employees had their own vehicle and felt awkward riding with someone they did not know. The interviews showed that they needed two other services.", "Kebanyakan karyawan punya kendaraan sendiri. Dari wawancara, mereka lebih butuh dua layanan ini.") },
      { title: x('A design stage before the code', 'Tahap desain sebelum coding'), art: 'stage', a: x('Straight from idea to code', 'Dari ide langsung ke kode'), b: x('Interviews, then design, then code', 'Wawancara, lalu desain, baru kode'), why: x("Members waited long for each release, because the app went straight to code. This time every flow was drawn from their needs before development started.", "Dulu aplikasi langsung dibuat tanpa desain, jadi rilisnya lama. Sekarang semua alur didesain dulu.") },
      { title: x('Savings, loans and SHU at the top', 'Simpanan, pinjaman, dan SHU di atas'), art: 'cards', a: x('A home page with only the balance', 'Beranda yang hanya menampilkan saldo'), b: x('Three tabs in the balance card', 'Tiga tab di kartu saldo'), why: x("Members used to open the app mainly for SHU. Now it is a tab in the balance card on the home page, next to savings and loans.", "SHU paling sering dicari anggota, jadi ditaruh di kartu saldo beranda bersama simpanan dan pinjaman.") },
    ],
  },
  apihub: {
    role: x('Product designer. I designed the new landing page first, then carried the same system to login, registration, the dashboard and the services page, working in Figma with Claude.', 'Product designer untuk landing page, masuk, pendaftaran, dashboard, dan layanan. Dikerjakan di Figma, dibantu Claude.'),
    pick: [
      { title: x('Balance and transactions first', 'Saldo dan transaksi di atas'), art: 'order', a: x('A getting started guide at the top, charts at the bottom', 'Panduan memulai di atas, grafik di bawah'), b: x('Balance, credential and transactions at the top, the guide at the bottom', 'Saldo, credential, dan transaksi di atas, panduannya di bawah'), why: x("Business owners need the guide once, but check the balance and the transactions again and again. So those take the first place.", "Panduan dibutuhkan sekali, saldo dan transaksi dicek berulang kali.") },
      { title: x('Services grouped by type', 'Layanan dikelompokkan per jenis'), art: 'groups', a: x('11 identical boxes in one grid', '11 kotak yang sama dalam satu grid'), b: x('3 groups and a search field', '3 kelompok dan kolom pencarian'), why: x("To find PLN, people had to read every box, because they all looked the same. Now they look in one group, or type the name.", "Dulu mencari PLN harus membaca kotaknya satu per satu.") },
      { title: x('Registration in 2 steps', 'Pendaftaran dalam 2 langkah'), art: 'steps', a: x('12 fields on one page', '12 isian dalam satu halaman'), b: x('5 fields for the account, then the documents', '5 isian untuk akun, lalu dokumennya'), why: x("People who sign up need an ID card and a tax number. The first step says so, so nobody has to stop halfway to look for a file.", "KTP atau paspor dan NPWP wajib disiapkan. Itu diberi tahu di langkah pertama.") },
    ],
  },
  'rakit-ecosystem': {
    role: x('Product designer. I designed the components, tokens and flows that every module shares.', 'Product designer untuk komponen, token, dan alur semua modul.'),
    short: [x('One HR module for 4 apps', 'Satu modul HR untuk 4 aplikasi'), x('Three module families: HR, payments and cooperatives', 'Tiga kelompok modul: HR, pembayaran, dan koperasi'), x('One set of tokens for color, type and spacing', 'Satu set token untuk warna, huruf, dan jarak')],
  },
  'mobile-lithium-backup-power': {
    role: x('Industrial designer, from interviews and 46 pages of sketches to a working vehicle.', 'Desainer industri. Wawancara, 46 halaman sketsa, dan produksi.'),
    short: [x('Lithium batteries instead of a generator', 'Baterai lithium, bukan genset'), x('Three wheels, to go where only motorcycles fit', 'Tiga roda, supaya muat di jalan yang hanya bisa dilewati motor'), x('One closed box, with doors on each side', 'Satu boks tertutup, dengan pintu di tiap sisi')],
  },
  'e-tricycle': {
    role: x('Industrial designer, from interviews with waste collectors to the final 3D model.', 'Desainer industri. Wawancara, konsep, dan model 3D.'),
    short: [x('Two wheels in front, easier to turn and park', 'Dua roda di depan, lebih lincah dan mudah diparkir'), x('A box that tips forward to unload', 'Bak yang bisa dimiringkan ke depan untuk menurunkan sampah'), x('A 350 W motor that helps when pedaling', 'Motor 350 W yang meringankan kayuhan')],
  },
}
