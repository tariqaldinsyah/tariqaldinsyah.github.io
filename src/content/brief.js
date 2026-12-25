import { x } from './campus'

/* The 30-second summary of the six selected projects: what I did there, and the three choices that shaped the result.
   `pick` holds the choices in full: the option left behind, the option taken and the reason. Every line comes from the case study itself. */
export const brief = {
  'coopin-ecosystem': {
    role: x('System analyst and product designer, working with 12 developers. I wrote the requirements first, then designed the web dashboard and the mobile app.', 'System analyst sekaligus product designer, bekerja bersama 12 developer. Saya menulis requirement dulu, lalu mendesain dashboard web dan aplikasi mobile.'),
    pick: [
      { title: x('Shared modules instead of one app per client', 'Modul bersama, bukan satu aplikasi per klien'), art: 'modules', a: x('A custom app for each cooperative', 'Aplikasi khusus untuk tiap koperasi'), b: x('The same savings, loans and membership modules for everyone', 'Modul simpanan, pinjaman, dan keanggotaan yang sama untuk semua'), why: x('The app for the Telkomsel cooperative could not be sold to anyone else. With shared modules, one product now serves 3 cooperatives.', 'Aplikasi untuk koperasi Telkomsel tidak bisa dijual ke koperasi lain. Dengan modul bersama, satu produk sekarang melayani 3 koperasi.') },
      { title: x('The cooperative as the seller', 'Koperasi sebagai penjual'), art: 'middle', a: x('Each producer sells on their own', 'Tiap produsen berjualan sendiri'), b: x('The cooperative collects and sells for its members', 'Koperasi mengumpulkan dan menjualkan hasil anggotanya'), why: x('Small producers cannot carry production and sales at once. The price of this choice: the model is new, so the market has to be taught.', 'Produsen kecil berat kalau harus memproduksi sekaligus berjualan. Konsekuensinya, model ini masih baru sehingga pasar perlu diedukasi.') },
      { title: x('Requirements before screens', 'Requirement dulu, baru layar'), art: 'spec', a: x('Draw screens first and explain them later', 'Mendesain layar dulu, dijelaskan belakangan'), b: x('One written specification, then the design', 'Satu spesifikasi tertulis, lalu desainnya'), why: x('12 developers built from it at the same time, for web and mobile. One document kept their work in line.', '12 developer mengerjakannya bersamaan, untuk web dan mobile. Dengan satu dokumen, hasil kerjanya tetap sejalan.') },
    ],
  },
  bayaraja: {
    role: x('Product designer for two apps: the one outlets use to buy, and the Sales Force app for the people who serve them.', 'Product designer untuk dua aplikasi: aplikasi yang dipakai outlet untuk membeli, dan aplikasi Sales Force untuk petugas yang melayani mereka.'),
    pick: [
      { title: x('Two tabs on the home page', 'Dua tab di beranda'), art: 'tabs', a: x('One long page with 13 icons', 'Satu halaman panjang berisi 13 ikon'), b: x('Outlet stock and digital products in their own tab', 'Stok outlet dan produk digital di tab masing-masing'), why: x('Buying SIM cards for the shop and selling pulsa to a customer are two different jobs. On the old page they were mixed.', 'Membeli stok SIM card dan menjual pulsa ke pelanggan adalah dua pekerjaan berbeda. Di halaman lama, keduanya tercampur.') },
      { title: x('Two balances', 'Dua saldo'), art: 'balance', a: x('One coin balance for everything', 'Satu saldo koin untuk semuanya'), b: x('Saldo and Koin, each with its own history', 'Saldo dan Koin, dengan riwayat masing-masing'), why: x('With one balance, outlets could not tell stock money from the money for daily sales.', 'Dengan satu saldo, outlet tidak bisa membedakan uang untuk stok dan uang untuk jualan harian.') },
      { title: x('7 products up front', '7 produk di depan'), art: 'grid', a: x('All 14 products at once', 'Semua 14 produk langsung tampil'), b: x('7 products and one button for the rest', '7 produk dan satu tombol untuk sisanya'), why: x('The catalog grew from 9 to 14 products. The home page stays short, and the rest is grouped into 4 categories one tap away.', 'Katalognya bertambah dari 9 jadi 14 produk. Beranda tetap ringkas, dan produk lain dikelompokkan ke 4 kategori yang bisa dibuka sekali ketuk.') },
    ],
  },
  'mykisel-redesign': {
    role: x('Product designer. I interviewed 50 employees, then designed 290 screens and states in 2 months.', 'Product designer. Saya mewawancarai 50 karyawan, lalu mendesain 290 layar dan state dalam 2 bulan.'),
    pick: [
      { title: x('Removing a feature nobody used', 'Menghapus fitur yang tidak dipakai'), art: 'swap', a: x('Keep Nebengers, the carpooling service', 'Mempertahankan Nebengers, layanan nebeng'), b: x('Replace it with E-Cafeteria and member transfer', 'Menggantinya dengan E-Cafeteria dan transfer antar anggota'), why: x('Nebengers never found drivers. The interviews pointed to two services members did need.', 'Nebengers tidak pernah mendapat pengemudi. Dari wawancara, ada dua layanan lain yang memang dibutuhkan anggota.') },
      { title: x('A design stage before the code', 'Tahap desain sebelum coding'), art: 'stage', a: x('Straight from idea to code', 'Dari ide langsung ke kode'), b: x('Interviews, then design, then code', 'Wawancara, lalu desain, baru kode'), why: x('Without a design stage each release took long. This time every flow was drawn before development started.', 'Tanpa tahap desain, tiap rilis makan waktu lama. Kali ini semua alur selesai digambar sebelum development dimulai.') },
      { title: x('Savings, loans and SHU at the top', 'Simpanan, pinjaman, dan SHU di atas'), art: 'cards', a: x('A home page with only the balance', 'Beranda yang hanya menampilkan saldo'), b: x('Three cards right under the balance', 'Tiga kartu tepat di bawah saldo'), why: x('These three are the core of a cooperative, so members see them without opening another menu.', 'Ketiganya inti dari koperasi, jadi anggota bisa melihatnya tanpa membuka menu lain.') },
    ],
  },
  apihub: {
    role: x('Product designer. I designed the new landing page first, then carried the same system to login, registration, the dashboard and the services page, working in Figma with Claude.', 'Product designer. Saya mendesain landing page barunya dulu, lalu menerapkan sistem yang sama ke halaman masuk, pendaftaran, dashboard, dan layanan. Pengerjaannya di Figma, dibantu Claude.'),
    pick: [
      { title: x('Balance and transactions first', 'Saldo dan transaksi di atas'), art: 'order', a: x('A getting started guide at the top, charts at the bottom', 'Panduan memulai di atas, grafik di bawah'), b: x('Balance, credential and transactions at the top, the guide at the bottom', 'Saldo, credential, dan transaksi di atas, panduannya di bawah'), why: x('The guide is needed once. The balance and the transactions are checked again and again, so they take the first place.', 'Panduan cuma dibutuhkan sekali. Saldo dan transaksi dicek berulang kali, jadi tempatnya paling atas.') },
      { title: x('Services grouped by type', 'Layanan dikelompokkan per jenis'), art: 'groups', a: x('11 identical boxes in one grid', '11 kotak yang sama dalam satu grid'), b: x('3 groups and a search field', '3 kelompok dan kolom pencarian'), why: x('Every box looked the same, so finding PLN meant reading all of them. Now you look in one group, or type the name.', 'Semua kotaknya mirip, jadi mencari PLN harus membaca satu per satu. Sekarang tinggal lihat kelompoknya, atau ketik namanya.') },
      { title: x('Registration in 2 steps', 'Pendaftaran dalam 2 langkah'), art: 'steps', a: x('12 fields on one page', '12 isian dalam satu halaman'), b: x('5 fields for the account, then the documents', '5 isian untuk akun, lalu dokumennya'), why: x('An ID card and a tax number are required. The first step says so, so nobody has to stop halfway to look for a file.', 'Pendaftar wajib punya KTP atau paspor dan NPWP. Langkah pertama sudah memberi tahu, jadi tidak ada yang berhenti di tengah jalan untuk mencari file.') },
    ],
  },
  'rakit-ecosystem': {
    role: x('Product designer. I designed the components, tokens and flows that every module shares.', 'Product designer. Saya mendesain komponen, token, dan alur yang dipakai bersama oleh semua modul.'),
    short: [x('One HR module for 4 apps', 'Satu modul HR untuk 4 aplikasi'), x('Three module families: HR, payments and cooperatives', 'Tiga kelompok modul: HR, pembayaran, dan koperasi'), x('One set of tokens for color, type and spacing', 'Satu set token untuk warna, huruf, dan jarak')],
  },
  'mobile-lithium-backup-power': {
    role: x('Industrial designer, from interviews and 46 pages of sketches to a working vehicle.', 'Desainer industri, dari wawancara dan 46 halaman sketsa sampai jadi kendaraan yang bisa dipakai.'),
    short: [x('Lithium batteries instead of a generator', 'Baterai lithium, bukan genset'), x('Three wheels, to go where only motorcycles fit', 'Tiga roda, supaya muat di jalan yang hanya bisa dilewati motor'), x('One closed box, with doors on each side', 'Satu boks tertutup, dengan pintu di tiap sisi')],
  },
  'e-tricycle': {
    role: x('Industrial designer, from interviews with waste collectors to the final 3D model.', 'Desainer industri, dari wawancara petugas sampah sampai model 3D akhir.'),
    short: [x('Two wheels in front, easier to turn and park', 'Dua roda di depan, lebih lincah dan mudah diparkir'), x('A box that tips forward to unload', 'Bak yang bisa dimiringkan ke depan untuk menurunkan sampah'), x('A 350 W motor that helps when pedaling', 'Motor 350 W yang meringankan kayuhan')],
  },
}
