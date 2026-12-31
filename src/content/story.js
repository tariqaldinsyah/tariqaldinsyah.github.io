import { x } from './campus'

/* The story of every project in headlines: what came out of it, the problem, my part, the answer and the result.
   Each one says what it is about for the people who use the product, and comes from the text it stands above. */
export const story = {
  'coopin-ecosystem': {
    head: x("Running a cooperative without spreadsheets", "Mengelola koperasi tanpa spreadsheet"),
    problem: x('Cooperative staff still worked in spreadsheets', 'Pengurus koperasi masih memakai spreadsheet'),
    part: x('From the requirements to the web and mobile design', 'Dari requirement sampai desain web dan mobile'),
    answer: x('Staff work in one dashboard, members use their phone', 'Dashboard untuk pengurus, aplikasi untuk anggota'),
    result: x('3 cooperatives use it today', 'Sekarang dipakai 3 koperasi'),
  },
  bayaraja: {
    head: x("Helping outlets find more products to sell", "Membantu outlet menemukan produk lain untuk dijual"),
    problem: x('Outlets kept buying the same product', 'Outlet membeli produk yang itu-itu saja'),
    part: x('Two apps, for outlets and for the sales team', 'Dua aplikasi, untuk outlet dan untuk tim sales'),
    answer: x('Digital products are separated from shop stock', 'Produk digital dipisah dari stok toko'),
    result: x('Outlets can browse everything they can sell', 'Outlet bisa melihat semua yang bisa dijual'),
  },
  'mykisel-redesign': {
    head: x("A reason to open MyKisel more than once a year", "Alasan membuka MyKisel lebih dari setahun sekali"),
    problem: x('Members rarely opened MyKisel except for the SHU payout', 'Anggota jarang membuka MyKisel selain saat pembagian SHU'),
    part: x('Interviewing 50 employees, then designing the whole app', 'Wawancara 50 karyawan dan desain seluruh aplikasi'),
    answer: x('The new features come from what members need every day', 'Fitur baru untuk kebutuhan harian anggota'),
    result: x('Active users went up by about 20% in 3 months', 'Pengguna aktif naik sekitar 20% dalam 3 bulan'),
  },
  'bayaraja-household': {
    head: x("Field teams can start without waiting for each other", "Tim lapangan bisa mulai tanpa saling menunggu"),
    problem: x('The field team had to wait for data from other teams', 'Tim lapangan menunggu data dari tim lain'),
    part: x('Mapping the flows, designing the admin pages, writing the specification', 'Alur, desain halaman admin, dan spesifikasi'),
    answer: x('Everyone only sees their own work', 'Tiap role melihat pekerjaannya sendiri'),
  },
  'rakit-ecosystem': {
    head: x("Building a new app without starting from zero", "Membuat aplikasi baru tanpa mulai dari nol"),
    problem: x('Product teams rebuilt similar features for every app', 'Fitur yang mirip dibuat ulang di setiap aplikasi'),
    part: x('The components, tokens and flows that every module shares', 'Komponen, token, dan alur yang dipakai bersama'),
    answer: x('A new app is assembled from modules that already exist', 'Aplikasi baru dirakit dari modul siap pakai'),
  },
  apihub: {
    head: x("API services that are easy to find and sign up for", "Layanan API yang mudah dicari dan didaftar"),
    problem: x('Business owners could not find the service they needed', 'Pemilik bisnis sulit menemukan layanan yang dicari'),
    part: x('5 pages on one design system', '5 halaman dengan satu design system'),
    answer: x('Services are grouped, and registration takes 2 steps', 'Layanan dikelompokkan, dan pendaftaran cukup 2 langkah'),
    result: x('The design is with the developers now', 'Sedang dikerjakan developer'),
  },
  'marissa-hris': {
    head: x("HR tasks employees can finish on their own", "Urusan HR yang bisa diselesaikan karyawan sendiri"),
    problem: x('Menus were hard to find in the old design', 'Menu sulit ditemukan di tampilan lama'),
    answer: x('Attendance, leave and payslips without asking HR', 'Absen, cuti, dan slip gaji tanpa menghubungi HR'),
  },
  ifmc: {
    head: x("Office and field teams working from the same data", "Tim kantor dan lapangan memakai data yang sama"),
    problem: x('HR data, schedules and buildings were in different tools', 'Data HR, jadwal, dan gedung ada di alat yang berbeda'),
    answer: x('Everyone goes straight to their own part', 'Tiap role melihat bagiannya sendiri'),
  },
  'dira-helpdesk': {
    head: x("IT help that employees can track", "Bantuan IT yang bisa dipantau karyawan"),
    problem: x('Employees waited without knowing where their request was', 'Karyawan tidak tahu status permintaannya'),
    answer: x('The status can be checked at any time', 'Statusnya bisa dicek kapan saja'),
  },
  'bayaraja-pos': {
    head: x("A cashier app for shops that still write receipts by hand", "Aplikasi kasir untuk toko yang masih menulis nota"),
    problem: x('Cashiers wrote receipts and added up totals by hand', 'Kasir menulis nota dan menghitung total dengan tangan'),
    answer: x('Choose the products, check the order, take the payment', 'Pilih produk, cek pesanan, terima pembayaran'),
  },
  'bayaraja-canvasser': {
    head: x("Field visits that no longer get lost on paper", "Catatan kunjungan yang tidak lagi hilang di kertas"),
    problem: x('Visits and orders were written on paper', 'Kunjungan dan pesanan masih dicatat di kertas'),
    answer: x('The work of the day is in one app', 'Tugas hari itu ada di satu aplikasi'),
  },
  'nexus-care': {
    head: x("Helping nurses write care plans that follow the standard", "Membantu perawat menulis rencana asuhan sesuai standar"),
    problem: x('Patient care was still written on paper', 'Asuhan pasien masih ditulis di kertas'),
    answer: x('The forms follow 3 nursing standards', 'Form-nya mengikuti 3 standar keperawatan'),
  },
  'selynar-oms': {
    head: x("Following a warehouse order without calling anyone", "Melacak pesanan gudang tanpa perlu telepon"),
    problem: x('People who asked for goods did not know where they were', 'Pemohon tidak tahu status pesanannya'),
    answer: x('Everyone sees which stage an order is in', 'Semua orang tahu pesanan sudah sampai tahap mana'),
  },
  'mobile-lithium-backup-power': {
    head: x("Bringing backup power to cell towers in narrow alleys", "Membawa daya cadangan ke BTS di gang sempit"),
    problem: x('Generator trucks often could not enter the alley', 'Mobil genset sering tidak bisa masuk gang'),
    part: x('From interviews and sketches to a finished vehicle', 'Wawancara, sketsa, sampai produksi'),
    answer: x('An electric trike that carries lithium batteries', 'Motor listrik roda tiga yang membawa baterai lithium'),
    result: x('The design became a working vehicle', 'Jadi kendaraan yang bisa dipakai'),
  },
  'e-tricycle': {
    head: x("Making waste collection easier on the body", "Meringankan kerja petugas sampah"),
    problem: x('Waste collectors push a handcart on foot', 'Petugas sampah masih mendorong gerobak'),
    part: x('From interviews with waste collectors to the 3D model', 'Wawancara sampai model 3D'),
    answer: x('Collectors pedal, helped by a 350 W motor', 'Petugas mengayuh, dibantu motor 350 W'),
    result: x('The concept won 3rd place at BDI Surabaya 2023', 'Konsepnya meraih juara 3 di BDI Surabaya 2023'),
  },
  'ring-light': {
    head: x("A ring light that can stay on the table", "Ring light yang bisa tetap di meja"),
    problem: x('Ring lights look like studio equipment', 'Ring light terlihat seperti alat studio'),
    answer: x('A slim oval frame on a wooden stand', 'Rangka oval yang ramping dengan dudukan kayu'),
    result: x('One prototype that lights up', 'Satu purwarupa yang bisa menyala'),
  },
}
