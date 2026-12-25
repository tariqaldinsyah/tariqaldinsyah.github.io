import { figs, list, picture, table, x } from './campus'

// The Rakit case study, told in the order of the original presentation.
export const rakit = [
  {
    title: x('Introduction', 'Pengenalan'), text: x('What Rakit is and what it stands for.', 'Apa itu Rakit dan apa yang dipegangnya.'),
    blocks: [
      { title: x('About Rakit', 'Tentang Rakit'), text: x('Rakit is the IT solution brand of PT Kinarya Utama Teknik. It offers 4 main services.', 'Rakit adalah merek solusi IT dari PT Kinarya Utama Teknik. Ada 4 layanan utamanya.'), body: [{ kind: 'services', items: [
        [x('Web development', 'Web development'), x('Websites and web apps', 'Website dan aplikasi web')], [x('Mobile development', 'Mobile development'), x('Apps for phones', 'Aplikasi untuk ponsel')],
        [x('UI/UX design', 'Desain UI/UX'), x('From flow to interface', 'Dari alur sampai tampilan')], [x('API integration', 'Integrasi API'), x('Connects one system to another', 'Menghubungkan satu sistem ke sistem lain')],
      ] }] },
      { title: x('Brand story', 'Cerita di balik nama'), text: x('“Rakit” is Indonesian for assemble, and also for raft: many parts joined into one structure that works. The products are built the same way, from technology parts that are put together.', '“Rakit” adalah struktur yang dirangkai dari banyak bagian menjadi satu kesatuan yang berfungsi. Produknya dibuat dengan cara yang sama, dari bagian teknologi yang disatukan.'), body: [{ kind: 'join', text: x('Six loose blocks join into one structure', 'Enam balok terpisah bergabung menjadi satu struktur') }] },
      { title: 'Innovation without limit', text: x('The brand philosophy. Rakit connects an idea with the real product, and every idea, however small, is worth building.', 'Filosofi mereknya. Rakit menjembatani ide dengan produk nyata, dan setiap ide, sekecil apa pun, layak diwujudkan.') },
      { title: x('Vision and mission', 'Visi dan misi'), text: x('Vision: a trusted partner for innovative, integrated technology that supports digital transformation and efficiency across industries.', 'Visi: menjadi mitra terpercaya untuk teknologi yang inovatif dan terintegrasi, yang mendukung transformasi digital dan efisiensi di berbagai industri.'), body: [list([
        [x('Complete IT solutions', 'Solusi IT yang lengkap'), x('Mobile, web, API integration, UI/UX design and cyber security.', 'Mobile, web, integrasi API, desain UI/UX, dan keamanan siber.')],
        [x('Build by assembling', 'Membangun dengan merakit'), x('Combine technology parts through collaboration.', 'Menyatukan bagian teknologi lewat kolaborasi.')],
        [x('Drive digitalization', 'Menggerakkan digitalisasi'), x('Practical solutions that make work easier for clients.', 'Solusi praktis yang mempermudah pekerjaan klien.')],
        [x('Secure and automated', 'Aman dan otomatis'), x('Security in every solution, automation for better performance.', 'Keamanan di setiap solusi, otomatisasi untuk kinerja yang lebih baik.')],
      ])] },
      { title: x('Values', 'Nilai'), text: x('6 values, shortened to BeFIRST.', '6 nilai yang disingkat BeFIRST.'), body: [table([x('Value', 'Nilai'), x('Meaning', 'Artinya')], [
        ['Beyond', x('Look far ahead, creative and digital', 'Berpandangan jauh ke depan, kreatif, dan digital')], ['Focus', x('Put full attention on the target', 'Memusatkan perhatian penuh ke target')], ['Integrity', x('Honest, responsible, follows the code of ethics', 'Jujur, bertanggung jawab, dan mengikuti kode etik')],
        ['Respect', x('Show empathy and value every party', 'Berempati dan menghargai semua pihak')], ['Synergy', x('Combine internal and external strengths', 'Menyatukan kekuatan internal dan eksternal')], ['Totality', x('Give the best with full commitment', 'Memberikan yang terbaik dengan komitmen penuh')],
      ])] },
    ],
  },
  {
    title: x('Ecosystem', 'Ekosistem'), text: x('Products, process and infrastructure.', 'Produk, proses, dan infrastrukturnya.'),
    blocks: [
      { title: x('Competitors', 'Kompetitor'), text: x('3 companies compared when the brand was positioned.', '3 perusahaan yang jadi pembanding saat menentukan posisi merek.'), body: [table([x('Brand', 'Merek'), x('Company', 'Perusahaan')], [
        ['Mekari', 'PT Mid Solusi Nusantara'], ['Salt', 'PT Ako Media Asia'], ['Suitmedia', 'PT Kreasi Online Indonesia'], ['Rakit', 'PT Kinarya Utama Teknik'],
      ])] },
      { title: x('Product map', 'Peta produk'), text: x('6 products on one ecosystem. Each one covers a different business need.', '6 produk dalam satu ekosistem. Masing-masing menjawab kebutuhan bisnis yang berbeda.'), body: [{ kind: 'hub', hub: 'Rakit Ecosystem', items: [
        ['KRU', x('HR system', 'Sistem HR online')], ['Rakit', x('Custom apps', 'Aplikasi custom')], ['ECRA', x('E-commerce', 'E-commerce')],
        ['CoopIn', x('Cooperative management', 'Manajemen koperasi')], ['Rakitix', x('Ticketing', 'Manajemen tiket')], ['Trast', x('Transport management', 'Manajemen transportasi')],
      ] }, table([x('Product', 'Produk'), x('What it does', 'Fungsinya')], [
        ['KRU', x('Manages employee data, attendance and other employee needs for Human Capital', 'Mengelola data karyawan, kehadiran, dan kebutuhan karyawan lain untuk Human Capital')],
        ['ECRA', x('A digital storefront that connects cooperative products with people and businesses', 'Etalase digital yang mempertemukan produk koperasi dengan pembeli perorangan dan bisnis')],
        ['CoopIn', x('Helps cooperatives manage their data and run their business', 'Membantu koperasi mengolah data dan menjalankan bisnisnya')],
        ['Trast', x('Vehicle tracking, maintenance schedule, driver performance and compliance', 'Pelacakan kendaraan, jadwal perawatan, kinerja pengemudi, dan kepatuhan')],
      ])] },
      { title: x('Development process', 'Proses pengembangan'), text: x('A new feature is built once and opened as an API. Every new app then takes it from there.', 'Fitur baru dibuat sekali, lalu dibuka lewat API. Setelah itu setiap aplikasi baru tinggal mengambilnya.'), body: [{ kind: 'lanes', rows: [
        { title: x('Build the feature once', 'Fitur dibuat sekali'), steps: ['Business development', 'Back end', x('New feature', 'Fitur baru'), { on: 'API' }] },
        { title: x('Use it in the first app', 'Dipakai di aplikasi pertama'), steps: [{ on: 'API' }, 'UI/UX', ['Front end', 'Website'], x('New app', 'Aplikasi baru')] },
        { title: x('Use it again in the next app', 'Dipakai lagi di aplikasi berikutnya'), steps: [{ on: 'API' }, 'UI/UX', ['Front end', 'Website'], x('New app', 'Aplikasi baru')] },
      ] }] },
      { title: x('Topology', 'Topologi'), text: x('Before, developers worked directly on one server. In the new design each change is tested and deployed automatically.', 'Sebelumnya developer bekerja langsung di satu server. Di rancangan baru, setiap perubahan diuji dan dirilis otomatis.'), body: [{ kind: 'lanes', rows: [
        { dim: true, title: x('Before: request from a user', 'Sebelum: permintaan dari pengguna'), steps: [x('User', 'Pengguna'), 'HAProxy', ['Service A', 'Service B', 'Service C'], 'MySQL'] },
        { dim: true, title: x('Before: change from a developer', 'Sebelum: perubahan dari developer'), steps: ['Developer', x('Code directly on the server', 'Coding langsung di server')] },
        { title: x('New: change from a developer', 'Baru: perubahan dari developer'), steps: ['Developer', 'GitHub', { on: 'GitLab CI/CD' }, ['Build', 'Test', 'Deploy'], 'Kubernetes'] },
        { title: x('New: request from a user', 'Baru: permintaan dari pengguna'), steps: [x('User', 'Pengguna'), 'HAProxy', 'Kubernetes'] },
      ] }] },
    ],
  },
  {
    title: 'Logo', text: x('Modular and playful, like the products.', 'Modular dan playful, seperti produknya.'),
    blocks: [
      { title: x('Logo element and variation', 'Elemen dan variasi logo'), text: x('The mark stands for microservices that are assembled into one. There are 3 versions.', 'Simbolnya melambangkan microservices yang dirakit menjadi satu. Ada 3 versi.'), body: [{ kind: 'logos', items: [
        ['full', x('Primary', 'Utama'), x('For all digital and print needs', 'Untuk semua kebutuhan digital dan cetak')], ['stack', x('Secondary', 'Sekunder'), x('For product design or print with limited space', 'Untuk desain produk atau cetak dengan ruang terbatas')], ['mark', x('Short', 'Pendek'), x('Only when the full logo does not fit', 'Hanya kalau logo lengkap tidak muat')],
      ] }] },
      { title: x('Safe zone', 'Area aman'), text: x('The empty space around the logo that other graphics may not enter. It is measured from one module of the mark.', 'Ruang kosong di sekitar logo yang tidak boleh dimasuki elemen lain. Ukurannya diambil dari satu modul di simbolnya.'), body: [{ kind: 'safe', text: x('Rakit logo with guide lines and its safe zone', 'Logo Rakit dengan garis bantu dan area amannya') }] },
      { title: x('Partnership lockup', 'Logo kemitraan'), text: x('Both logos stand side by side with the same visual weight.', 'Kedua logo ditaruh berdampingan dengan bobot visual yang sama.'), body: [{ kind: 'lockups', texts: [x('With a partner symbol', 'Dengan simbol mitra'), x('With a partner name', 'Dengan nama mitra'), x('In one line', 'Dalam satu baris')] }] },
      { title: x('Placement and size', 'Penempatan dan ukuran'), text: x('3 positions at the top of the page. The minimum width is 182 px for digital and 60 px for print.', '3 posisi di bagian atas halaman. Lebar minimumnya 182 px untuk digital dan 60 px untuk cetak.'), body: [{ kind: 'placement', texts: [x('Top left', 'Kiri atas'), x('Top center', 'Tengah atas'), x('Top right', 'Kanan atas')] }] },
      { title: x('Logo on background', 'Logo di atas latar'), body: [{ kind: 'backgrounds' }] },
      { title: x('Incorrect usage', 'Penggunaan yang salah'), text: x('8 things not to do with the logo.', '8 hal yang tidak boleh dilakukan pada logo.'), body: [{ kind: 'misuse', texts: [
        x('Put the symbol above the name', 'Menaruh simbol di atas nama'), x('Change the position of the name', 'Mengubah posisi nama'), x('Rotate the logo', 'Memutar logo'), x('Use other colors', 'Memakai warna lain'),
        x('Swap the symbol and the name', 'Menukar simbol dan nama'), x('Change the letter spacing', 'Mengubah jarak huruf'), x('Curve the text', 'Melengkungkan teks'), x('Add a shadow', 'Menambahkan bayangan'),
      ] }] },
    ],
  },
  {
    title: x('Visual style', 'Gaya visual'), text: x('Colors, type, icons and graphics.', 'Warna, huruf, ikon, dan grafis.'),
    blocks: [
      { title: x('Primary colors', 'Warna utama'), text: x('Cover about 70% of a design to keep the brand consistent.', 'Dipakai di sekitar 70% desain supaya mereknya konsisten.'), body: [{ kind: 'swatches', items: [['#F6B82F', x('Yellow', 'Kuning')], ['#BF8B17', x('Dark yellow', 'Kuning tua')], ['#2C2B29', x('Black', 'Hitam')]] }] },
      { title: x('Neutral colors', 'Warna netral'), text: x('Balance the primary colors.', 'Menyeimbangkan warna utama.'), body: [{ kind: 'swatches', items: [['#FCFCFC', x('White', 'Putih')], ['#EFF3F6', x('Blue gray', 'Abu kebiruan')], ['#EFEFEF', x('Light gray', 'Abu muda')]] }] },
      { title: x('Typography', 'Tipografi'), body: [{ kind: 'faces', items: [
        ['Croogla', x('Primary font', 'Huruf utama'), x('5 weights: Extra Light, Light, Regular, Medium, Bold', '5 ketebalan: Extra Light, Light, Regular, Medium, Bold'), true],
        ['Inter', x('Secondary font', 'Huruf sekunder'), x('6 weights: Extra Light, Light, Regular, Medium, Semi Bold, Bold', '6 ketebalan: Extra Light, Light, Regular, Medium, Semi Bold, Bold')],
      ] }] },
      { title: x('Icons and graphics', 'Ikon dan grafis'), body: [{ kind: 'graphic', texts: [x('Iconography', 'Ikonografi'), x('Simple line icons, one color for the active state.', 'Ikon garis sederhana, satu warna untuk yang aktif.'), x('Graphic style', 'Gaya grafis'), x('Flat shapes taken from the mark, with no more than 3 colors.', 'Bentuk datar dari simbol logo, maksimal 3 warna.')] }] },
    ],
  },
  {
    title: x('Application', 'Penerapan'), text: x('The brand in real products.', 'Mereknya di produk nyata.'),
    blocks: [
      { title: x('4 apps, one family', '4 aplikasi, satu keluarga'), text: x('Each app keeps “rakit” in its name and gets its own color. The drawings show the main screen of each app.', 'Setiap aplikasi memakai kata “rakit” di namanya dan punya warna sendiri. Gambarnya menunjukkan layar utama tiap aplikasi.'), body: [{ kind: 'apps', items: [
        ['Rakitim', x('HR', 'HR'), x('Attendance, leave and team', 'Kehadiran, cuti, dan tim')], ['Rakitix', x('Ticketing', 'Tiket'), x('Events, booking and tickets', 'Acara, pemesanan, dan tiket')], ['Rakitrans', x('Transport', 'Transportasi'), x('Trips, orders and drivers', 'Perjalanan, order, dan pengemudi')], ['Rakitoko', x('Shop', 'Toko'), x('Products, cart and delivery', 'Produk, keranjang, dan pengiriman')],
      ] }] },
      { title: 'ECRA', text: x('The marketplace for cooperative products, from the storefront to checkout.', 'Marketplace produk koperasi, dari etalase sampai pembelian.'), body: [{ ...figs(4, [['s-rakit-ecra1', x('Home', 'Beranda')], ['s-rakit-ecra2', x('Product detail', 'Detail produk')], ['s-rakit-ecra3', x('All cooperatives', 'Semua koperasi')], ['s-rakit-ecra4', x('Storefront', 'Etalase produk')]]), tall: true }] },
      { side: true, title: 'CoopIn', text: x('Cooperative services in one app: savings, bill payments and loan requests.', 'Layanan koperasi dalam satu aplikasi: simpanan, pembayaran tagihan, dan pengajuan pinjaman.'), body: [
        table([x('Screen', 'Layar'), x('What members do', 'Yang dilakukan anggota')], [[x('Home', 'Beranda'), x('Check the balance and savings', 'Mengecek saldo dan simpanan')], [x('Bill payments (PPOB)', 'Penjualan PPOB'), x('Buy credit and pay bills', 'Membeli pulsa dan membayar tagihan')], [x('Loan request', 'Ajukan pinjaman'), x('Fill in the amount and tenor, then see the cost', 'Mengisi nominal dan tenor, lalu melihat biayanya')]]),
        { ...figs(2, [['s-rakit-coop1', x('Home', 'Beranda')], ['s-rakit-coop2', x('Loan request', 'Ajukan pinjaman')]]), tall: true }] },
      { title: x('Brand graphics', 'Grafis merek'), text: x('Used on the website and merchandise.', 'Dipakai di website dan merchandise.'), body: [picture('g-rakit-3', x('Rakit brand graphic with service names in rounded labels', 'Grafis merek Rakit dengan nama layanan di dalam label'))] },
    ],
  },
]
