import { x } from './campus'

/* The story of every project in headlines: what came out of it, the problem, my part, the answer and the result.
   Each one says what it is about for the people who use the product, and comes from the text it stands above. */
export const story = {
  'coopin-ecosystem': {
    head: x('One platform for 3 cooperatives and their 7,000+ members', 'Satu platform untuk 3 koperasi dan 7.000+ anggota'),
    problem: x('Cooperative staff still worked in spreadsheets', 'Pengurus koperasi masih memakai spreadsheet'),
    part: x('From the requirements to the web and mobile design', 'Dari requirement sampai desain web dan mobile'),
    answer: x('Staff work in one dashboard, members use their phone', 'Dashboard untuk pengurus, aplikasi untuk anggota'),
    result: x('3 cooperatives use it today', 'Sekarang dipakai 3 koperasi'),
  },
  bayaraja: {
    head: x('Outlets sell 14 digital products from one app', 'Outlet menjual 14 produk digital dari satu aplikasi'),
    problem: x('Outlets only used BayarAja to buy Telkomsel packages', 'Outlet hanya membeli paket Telkomsel di BayarAja'),
    part: x('Two apps, for outlets and for the sales team', 'Dua aplikasi, untuk outlet dan untuk tim sales'),
    answer: x('Digital products have their own tab', 'Produk digital punya tab sendiri'),
    result: x('A bigger catalog, and 4 screens for one transaction', '14 produk, satu transaksi 4 layar'),
  },
  'mykisel-redesign': {
    head: x('MyKisel gained 20% more active users in 3 months', 'Pengguna aktif MyKisel naik 20% dalam 3 bulan'),
    problem: x('Members rarely opened MyKisel except for the SHU payout', 'Anggota jarang membuka MyKisel selain saat pembagian SHU'),
    part: x('Interviewing 50 employees, then designing the whole app', 'Wawancara 50 karyawan dan desain seluruh aplikasi'),
    answer: x('The new features come from what members need every day', 'Fitur baru untuk kebutuhan harian anggota'),
    result: x('Active users went up, and so did membership requests', 'Pengguna aktif dan permintaan jadi anggota naik'),
  },
  'bayaraja-household': {
    head: x('One system for IndiHome field work', 'Satu sistem untuk kerja lapangan IndiHome'),
    problem: x('The field team had to wait for data from other teams', 'Tim lapangan menunggu data dari tim lain'),
    part: x('Mapping the flows, designing the admin pages, writing the specification', 'Alur, desain halaman admin, dan spesifikasi'),
    answer: x('Everyone only sees their own work', 'Tiap role melihat pekerjaannya sendiri'),
  },
  'rakit-ecosystem': {
    head: x('One HR module runs in 4 apps', 'Satu modul HR dipakai di 4 aplikasi'),
    problem: x('Product teams rebuilt similar features for every app', 'Fitur yang mirip dibuat ulang di setiap aplikasi'),
    part: x('The components, tokens and flows that every module shares', 'Komponen, token, dan alur yang dipakai bersama'),
    answer: x('A new app is assembled from modules that already exist', 'Aplikasi baru dirakit dari modul siap pakai'),
  },
  apihub: {
    head: x('API services that are easy to find, for businesses that sell digital products', 'Layanan API untuk penjual produk digital'),
    problem: x('11 services were shown in no order', '11 layanan ditampilkan tanpa urutan'),
    part: x('5 pages on one design system', '5 halaman dengan satu design system'),
    answer: x('Services are grouped, and registration takes 2 steps', 'Layanan dikelompokkan, dan pendaftaran cukup 2 langkah'),
    result: x('The design is with the developers now', 'Sedang dikerjakan developer'),
  },
  'marissa-hris': {
    head: x('Employees handle their own HR tasks', 'Karyawan mengurus keperluan HR sendiri'),
    problem: x('Menus were hard to find in the old design', 'Menu sulit ditemukan di tampilan lama'),
    answer: x('Attendance, leave and payslips without asking HR', 'Absen, cuti, dan slip gaji tanpa menghubungi HR'),
  },
  ifmc: {
    head: x('Office staff and field workers in one system', 'Staf kantor dan petugas lapangan di satu sistem'),
    problem: x('HR data, schedules and buildings were in different tools', 'Data HR, jadwal, dan gedung ada di alat yang berbeda'),
    answer: x('Everyone goes straight to their own part', 'Tiap role melihat bagiannya sendiri'),
  },
  'dira-helpdesk': {
    head: x('One place to ask for IT help, for 7,000+ employees', 'Help desk IT untuk 7.000+ karyawan'),
    problem: x('Employees waited without knowing where their request was', 'Karyawan tidak tahu status permintaannya'),
    answer: x('The status can be checked at any time', 'Statusnya bisa dicek kapan saja'),
  },
  'bayaraja-pos': {
    head: x('A cashier app for cooperatives and small shops', 'Aplikasi kasir untuk koperasi dan toko kecil'),
    problem: x('Cashiers wrote receipts and added up totals by hand', 'Kasir menulis nota dan menghitung total dengan tangan'),
    answer: x('Choose the products, check the order, take the payment', 'Pilih produk, cek pesanan, terima pembayaran'),
  },
  'bayaraja-canvasser': {
    head: x('Canvassers serve outlets from one app', 'Canvasser melayani outlet dari satu aplikasi'),
    problem: x('Visits and orders were written on paper', 'Kunjungan dan pesanan masih dicatat di kertas'),
    answer: x('The work of the day is in one app', 'Tugas hari itu ada di satu aplikasi'),
  },
  'nexus-care': {
    head: x('Nursing documentation that guides the nurse', 'Dokumentasi keperawatan digital'),
    problem: x('Patient care was still written on paper', 'Asuhan pasien masih ditulis di kertas'),
    answer: x('The forms follow 3 nursing standards', 'Form-nya mengikuti 3 standar keperawatan'),
  },
  'selynar-oms': {
    head: x('Warehouse orders can be followed until they arrive', 'Pesanan gudang yang bisa dilacak'),
    problem: x('People who asked for goods did not know where they were', 'Pemohon tidak tahu status pesanannya'),
    answer: x('Every order goes through 5 visible stages', 'Setiap pesanan punya 5 tahap yang terlihat'),
  },
  'mobile-lithium-backup-power': {
    head: x('Backup power for cell towers that fits in an alley', 'Daya cadangan BTS yang bisa masuk gang'),
    problem: x('Generator trucks often could not enter the alley', 'Mobil genset sering tidak bisa masuk gang'),
    part: x('From interviews and sketches to a finished vehicle', 'Wawancara, sketsa, sampai produksi'),
    answer: x('An electric trike that carries lithium batteries', 'Motor listrik roda tiga yang membawa baterai lithium'),
    result: x('The design became a working vehicle', 'Jadi kendaraan yang bisa dipakai'),
  },
  'e-tricycle': {
    head: x('A tricycle to replace the waste handcart', 'Sepeda roda tiga pengganti gerobak sampah'),
    problem: x('Waste collectors push a handcart on foot', 'Petugas sampah masih mendorong gerobak'),
    part: x('From interviews with waste collectors to the 3D model', 'Wawancara sampai model 3D'),
    answer: x('Collectors pedal, helped by a 350 W motor', 'Petugas mengayuh, dibantu motor 350 W'),
    result: x('The concept won 3rd place at BDI Surabaya 2023', 'Konsepnya meraih juara 3 di BDI Surabaya 2023'),
  },
  'ring-light': {
    head: x('A ring light that looks like part of the room', 'Ring light untuk di rumah'),
    problem: x('Ring lights look like studio equipment', 'Ring light terlihat seperti alat studio'),
    answer: x('A slim oval frame on a wooden stand', 'Rangka oval yang ramping dengan dudukan kayu'),
    result: x('One prototype that lights up', 'Satu purwarupa yang bisa menyala'),
  },
}
