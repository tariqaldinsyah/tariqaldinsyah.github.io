import { x } from './campus'

/* The 30-second summary of the selected projects: what I did there, and the three choices that shaped the result.
   `pick` holds the choices in full: the option left behind, the option taken and the reason. Every line comes from the case study itself. */
export const brief = {
  'coopin-ecosystem': {
    role: x('I was the system analyst and the product designer, working with 12 developers. I wrote down what was needed first, then designed the web dashboard and the mobile app.', 'Saya system analyst sekaligus product designer, bareng 12 developer. Kebutuhannya saya tulis dulu, baru mendesain dashboard web dan aplikasi mobile.'),
    pick: [
      { title: x('Shared modules instead of one app per client', 'Modul bersama, bukan satu aplikasi per klien'), art: 'modules', a: x('A custom app for each cooperative', 'Aplikasi khusus untuk tiap koperasi'), b: x('The same savings, loans and membership modules for everyone', 'Modul simpanan, pinjaman, dan keanggotaan yang sama untuk semua'), why: x('The first app was made for one client, so other cooperatives couldn’t join. Now three of them use the same product.', 'Aplikasi lama dibuat untuk satu klien, jadi koperasi lain tidak bisa ikut. Sekarang tiga koperasi memakai produk yang sama.') },
      { title: x('The cooperative as the seller', 'Koperasi sebagai penjual'), art: 'middle', a: x('Each producer sells on their own', 'Tiap produsen berjualan sendiri'), b: x('The cooperative collects and sells for its members', 'Koperasi mengumpulkan dan menjualkan hasil anggotanya'), why: x('Small producers struggle to make things and sell them at the same time, so the cooperative does the selling. The hard part: the idea is new, so buyers and members need time to get to know it.', 'Produsen kecil kewalahan kalau harus produksi sambil jualan, jadi koperasi yang menjualkan. Tantangannya, modelnya masih baru, jadi pembeli dan anggota perlu dikenalkan dulu.') },
      { title: x('Requirements before screens', 'Requirement dulu, baru layar'), art: 'spec', a: x('Draw screens first and explain them later', 'Mendesain layar dulu, dijelaskan belakangan'), b: x('One written specification, then the design', 'Satu spesifikasi tertulis, lalu desainnya'), why: x('Twelve developers worked on web and mobile at the same time. With one document, nobody had to guess.', 'Dua belas developer mengerjakan web dan mobile bersamaan. Dengan satu dokumen, tidak ada yang perlu menebak.') },
    ],
  },
  bayaraja: {
    role: x('I designed two apps: one for the outlets, and one for the sales team that serves them.', 'Saya mendesain dua aplikasi: satu untuk outlet, satu untuk tim sales yang melayani mereka.'),
    pick: [
      { title: x('Two tabs on the home page', 'Dua tab di beranda'), art: 'tabs', a: x('One long page with 13 icons', 'Satu halaman panjang berisi 13 ikon'), b: x('Outlet stock and digital products in their own tab', 'Stok outlet dan produk digital di tab masing-masing'), why: x('Buying SIM cards for the shop and selling pulsa to a customer are two different jobs. On the old page, both were somewhere in the same 13 icons.', 'Beli kartu SIM untuk toko dan jual pulsa ke pelanggan itu dua pekerjaan berbeda. Dulu dua-duanya bercampur di 13 ikon.') },
      { title: x('Two balances', 'Dua saldo'), art: 'balance', a: x('One coin balance for everything', 'Satu saldo koin untuk semuanya'), b: x('Saldo and Koin, each with its own history', 'Saldo dan Koin, dengan riwayat masing-masing'), why: x('Outlets couldn’t tell stock money from daily sales money. Now they see both, and where each one went.', 'Outlet dulu susah membedakan uang stok dan uang jualan harian. Sekarang dua-duanya terlihat, lengkap dengan riwayatnya.') },
      { title: x('The main products up front', 'Produk utama di depan'), art: 'grid', a: x('Everything at once', 'Semua langsung tampil'), b: x('The main ones, and a button for the rest', 'Yang utama saja, sisanya lewat satu tombol'), why: x('A customer is waiting at the counter, so the main products come first. The rest is one tap away.', 'Pelanggan menunggu di konter, jadi produk utama ditaruh di depan. Sisanya cukup sekali ketuk.') },
    ],
  },
  'bayaraja-household': {
    role: x('I mapped who does what, designed the admin pages in Figma, and wrote the specification for the warehouse part.', 'Saya petakan siapa mengerjakan apa, mendesain halaman admin di Figma, lalu menulis spesifikasi bagian gudang.'),
    pick: [
      { title: x('One app, a menu for each role', 'Satu aplikasi, menu per role'), art: 'roles', a: x('A separate app for each role', 'Aplikasi terpisah untuk tiap role'), b: x('One app, and the menu follows the role', 'Satu aplikasi, menunya mengikuti role'), why: x('The field team installs one app, and each of them only sees their own job in it.', 'Tim lapangan cukup pasang satu aplikasi, dan yang muncul hanya tugasnya sendiri.') },
      { title: x('One pattern for two field jobs', 'Satu pola untuk dua pekerjaan lapangan'), art: 'twin', a: x('A different flow for Billing and for Dismantle', 'Alur berbeda untuk Billing dan Dismantle'), b: x('Verify, assign and work order in both', 'Verifikasi, penugasan, dan work order di keduanya'), why: x('Admins and canvassers learn it once, then use it for both jobs.', 'Admin dan canvasser cukup belajar sekali, lalu dipakai untuk dua pekerjaan.') },
      { title: x('A ticket before stock leaves', 'Tiket dulu, baru barang keluar'), art: 'gate', a: x('Release a device on request', 'Perangkat keluar begitu diminta'), b: x('The installer creates a ticket, the warehouse admin approves it', 'Installer membuat tiket, admin warehouse menyetujui'), why: x('The warehouse always knows who took which device. The serial number is set when they scan it out, so it matches the one in hand.', 'Gudang selalu tahu siapa membawa perangkat yang mana. Nomor serinya ditentukan saat discan keluar, jadi pasti cocok.') },
    ],
  },
  'mykisel-redesign': {
    role: x('I talked to 50 employees, then designed the whole app in two months.', 'Saya ngobrol dengan 50 karyawan, lalu mendesain seluruh aplikasinya dalam dua bulan.'),
    pick: [
      { title: x('Removing a feature nobody used', 'Menghapus fitur yang tidak dipakai'), art: 'swap', a: x('Keep Nebengers, the carpooling service', 'Mempertahankan Nebengers, layanan nebeng'), b: x('Replace it with E-Cafeteria and member transfer', 'Menggantinya dengan E-Cafeteria dan transfer antar anggota'), why: x('Most employees had their own vehicle, and riding with someone they didn’t know felt awkward. The interviews showed what they needed more.', 'Kebanyakan karyawan punya kendaraan sendiri, dan canggung nebeng orang yang tidak dikenal. Dari wawancara kelihatan apa yang lebih mereka butuhkan.') },
      { title: x('A design stage before the code', 'Tahap desain sebelum coding'), art: 'stage', a: x('Straight from idea to code', 'Dari ide langsung ke kode'), b: x('Interviews, then design, then code', 'Wawancara, lalu desain, baru kode'), why: x('The app used to go straight to code, and members waited long for each release. This time everything was drawn first.', 'Dulu aplikasinya langsung dibuat tanpa desain, dan anggota menunggu lama tiap rilis. Kali ini semuanya didesain dulu.') },
      { title: x('Savings, loans and SHU at the top', 'Simpanan, pinjaman, dan SHU di atas'), art: 'cards', a: x('A home page with only the balance', 'Beranda yang hanya menampilkan saldo'), b: x('Three tabs in the balance card', 'Tiga tab di kartu saldo'), why: x('SHU was the main reason people opened the app, so I put it on the home page, next to savings and loans.', 'SHU alasan utama orang membuka aplikasi ini, jadi saya taruh di beranda, di sebelah simpanan dan pinjaman.') },
    ],
  },
  apihub: {
    role: x('I started with the landing page, then used the same style for login, registration, the dashboard and the services page. I worked in Figma, with help from Claude.', 'Saya mulai dari landing page, lalu gaya yang sama dipakai di halaman masuk, pendaftaran, dashboard, dan layanan. Dikerjakan di Figma, dibantu Claude.'),
    pick: [
      { title: x('Balance and transactions first', 'Saldo dan transaksi di atas'), art: 'order', a: x('A getting started guide at the top, charts at the bottom', 'Panduan memulai di atas, grafik di bawah'), b: x('Balance, credential and transactions at the top, the guide at the bottom', 'Saldo, credential, dan transaksi di atas, panduannya di bawah'), why: x('You need the guide once, but you keep coming back to check your balance and transactions.', 'Panduan cuma dibutuhkan sekali. Saldo dan transaksi dicek terus.') },
      { title: x('Services grouped by type', 'Layanan dikelompokkan per jenis'), art: 'groups', a: x('11 identical boxes in one grid', '11 kotak yang sama dalam satu grid'), b: x('3 groups and a search field', '3 kelompok dan kolom pencarian'), why: x('To find PLN, you had to read every box. Now you look in one group, or just type it.', 'Dulu mau cari PLN harus baca kotaknya satu per satu. Sekarang tinggal lihat satu kelompok, atau ketik namanya.') },
      { title: x('Registration in 2 steps', 'Pendaftaran dalam 2 langkah'), art: 'steps', a: x('12 fields on one page', '12 isian dalam satu halaman'), b: x('5 fields for the account, then the documents', '5 isian untuk akun, lalu dokumennya'), why: x('Signing up needs an ID card and a tax number. The first step says so, so nobody has to stop halfway to look for a file.', 'Daftarnya butuh KTP atau paspor dan NPWP. Itu sudah disebut dari awal, jadi tidak ada yang berhenti di tengah jalan untuk cari file.') },
    ],
  },
  'rakit-ecosystem': {
    role: x('I designed the components, colors and flows that every module shares.', 'Saya mendesain komponen, warna, dan alur yang dipakai bersama di semua modul.'),
    short: [x('One HR module for 4 apps', 'Satu modul HR untuk 4 aplikasi'), x('Three module families: HR, payments and cooperatives', 'Tiga kelompok modul: HR, pembayaran, dan koperasi'), x('One set of tokens for color, type and spacing', 'Satu set token untuk warna, huruf, dan jarak')],
  },
  'mobile-lithium-backup-power': {
    role: x('I worked on it from the first interviews and 46 pages of sketches until it was a vehicle that runs.', 'Saya kerjakan dari wawancara pertama dan 46 halaman sketsa sampai jadi kendaraan yang bisa jalan.'),
    short: [x('Lithium batteries instead of a generator', 'Baterai lithium, bukan genset'), x('Three wheels, to go where only motorcycles fit', 'Tiga roda, supaya muat di jalan yang hanya bisa dilewati motor'), x('One closed box, with doors on each side', 'Satu boks tertutup, dengan pintu di tiap sisi')],
  },
  'e-tricycle': {
    role: x('I talked to waste collectors, worked out the concept, and made the 3D model.', 'Saya ngobrol dengan petugas sampah, menyusun konsepnya, lalu membuat model 3D-nya.'),
    short: [x('Two wheels in front, easier to turn and park', 'Dua roda di depan, lebih lincah dan mudah diparkir'), x('A box that tips forward to unload', 'Bak yang bisa dimiringkan ke depan untuk menurunkan sampah'), x('A 350 W motor that helps when pedaling', 'Motor 350 W yang meringankan kayuhan')],
  },
}
