// The campus projects, told in the order of the original presentations.
// Every text is a pair: x(English, Indonesian). A plain string is the same in both languages.
export const x = (en, id) => ({ en, id })

export const table = (head, rows) => ({ kind: 'table', head, rows })
export const list = (rows) => ({ kind: 'list', rows })
export const figs = (n, items) => ({ kind: 'figs', n, items })
export const picture = (name, alt) => ({ kind: 'picture', name, alt })

const step = x('Step', 'Langkah'), point = x('Touchpoint', 'Alat yang dipakai'), trouble = x('What gets in the way', 'Kendala'), idea = x('Design idea', 'Ide desain')
const aspect = x('Aspect', 'Aspek'), pros = x('Strength', 'Kelebihan'), cons = x('Weakness', 'Kekurangan'), type = x('Type', 'Jenis')
const benchHead = [x('Product', 'Produk'), x('Top speed', 'Kecepatan'), x('Battery', 'Baterai'), x('Range', 'Jarak tempuh'), x('Load', 'Muatan'), x('Price', 'Harga')]
const mil = (en, id = en.replace('.', ',')) => x(`Rp${en} million`, `Rp${id} juta`)
const bench = {
  gyro: ['Honda Gyro e:', x('32 km/h', '32 km/jam'), x('50.4 V, 20.8 Ah', '50,4 V, 20,8 Ah'), '77 km', '30 kg', mil('60')],
  selis: ['Selis Cargo Bike', x('25 km/h', '25 km/jam'), '48 V, 20 Ah', '30 km', '300 kg', mil('25')],
  uwinfly: ['Uwinfly W2', x('45 km/h', '45 km/jam'), '60 V, 32 Ah', '100 km', '350 kg', mil('22.9')],
  bee: ['CargoBee TR50e', x('45 km/h', '45 km/jam'), '2 kWh', '100 km', '150 kg', mil('114.4')],
  carver: ['Carver Cargo', x('45 km/h', '45 km/jam'), x('5.4 kWh', '5,4 kWh'), '100 km', '500 kg', mil('163.4')],
  tripl: ['TRIPL Urban Cargo', x('45 km/h', '45 km/jam'), '8 kWh', '100 km', '200 kg', mil('220.7')],
}
const posture = [
  [x('Upright', 'Tegak'), x('Good view of traffic, fits short trips', 'Pandangan ke jalan bagus, cocok untuk jarak pendek'), x('Straight arms strain the shoulders', 'Lengan lurus membuat bahu cepat pegal'), '2'],
  [x('Racing, 15 to 30 degrees', 'Balap, 15 sampai 30 derajat'), x('Aerodynamic, load spread over 3 points', 'Aerodinamis, beban terbagi di 3 tumpuan'), x('Tiring for daily traffic', 'Melelahkan untuk lalu lintas harian'), '1'],
  [x('Dynamic, 30 to 60 degrees', 'Dinamis, 30 sampai 60 derajat'), x('Relieves the back, fits longer trips', 'Tekanan di punggung berkurang, cocok untuk perjalanan lama'), x('The arms need time to adapt', 'Lengan perlu waktu untuk terbiasa'), '3'],
]
const postureHead = [x('Riding position', 'Posisi berkendara'), pros, cons, x('Score', 'Skor')]

export const campus = {
  'mobile-lithium-backup-power': [
    {
      title: x('Background', 'Latar belakang'), text: x('Why cell towers need backup power, and why generators struggle in Jakarta.', 'Kenapa BTS butuh daya cadangan, dan kenapa genset sulit dipakai di Jakarta.'),
      blocks: [
        { title: x('Backup power for cell towers in Jakarta', 'Daya cadangan BTS di Jakarta'), text: x('A cell tower must stay on during a blackout. The backup power team races against the small battery inside the tower, often in places a pickup truck cannot reach.', 'BTS harus tetap menyala saat listrik padam. Tim backup power berpacu dengan baterai kecil di dalam BTS, sering kali di lokasi yang tidak bisa dimasuki mobil bak.'),
          body: [table([x('Condition', 'Kondisi'), x('Data', 'Data')], [
            [x('Time before the tower battery runs out', 'Waktu sebelum baterai BTS habis'), x('about 1 hour', 'sekitar 1 jam')],
            [x('Mobile backup power units in Jakarta', 'Unit mobile backup power di Jakarta'), x('14 units', '14 unit')],
            [x('Blackouts handled in 7 months', 'Gangguan listrik yang ditangani dalam 7 bulan'), x('139 blackouts', '139 gangguan')],
            [x('Service areas in Jakarta', 'Wilayah kerja di Jakarta'), x('3: Central, Eastern and Western', '3: Central, Eastern, dan Western')],
            [x('Traffic rule that limits the pickup', 'Aturan yang membatasi mobil'), x('Odd and even plate numbers', 'Ganjil genap')],
          ])] },
        { title: x('Generator and lithium battery', 'Genset dan baterai lithium'), text: x('The lithium battery wins on noise, weight and access. Its limits shaped the scope: city use only, with an inverter for AC equipment.', 'Baterai lithium unggul di suara, bobot, dan akses. Keterbatasannya ikut menentukan ruang lingkup: hanya untuk perkotaan, dan perlu inverter untuk perangkat AC.'),
          body: [table([aspect, x('Generator on a pickup', 'Genset di mobil bak'), x('Lithium on a trike', 'Lithium di motor roda tiga')], [
            [x('Main equipment', 'Perangkat utama'), x('Generator of at least 10 kVA, 30 m power cable', 'Genset minimal 10 kVA, kabel daya 30 m'), x('Lithium battery bank, rectifier with 2 modules of 30 A', 'Satu bank baterai lithium, rectifier 2 modul 30 A')],
            [x('Upkeep', 'Perawatan'), x('Vehicle, generator and fuel', 'Kendaraan, genset, dan BBM'), x('Vehicle only', 'Kendaraan saja')],
            [pros, x('Runs AC and DC equipment, no charging', 'Bisa untuk perangkat AC dan DC, tanpa isi daya'), x('Quiet, light, works anywhere', 'Senyap, ringan, bisa di lokasi mana saja')],
            [cons, x('Noisy, needs a wide road and a parking space', 'Berisik, butuh jalan lebar dan tempat parkir'), x('Needs an inverter for AC, city use only', 'Perlu inverter untuk AC, hanya untuk perkotaan')],
          ])] },
        { title: x('Research questions', 'Rumusan masalah'), body: [list([
          [x('What should the trike be like?', 'Seperti apa trike yang ideal?'), x('Size, load capacity and battery type.', 'Ukuran, daya angkut, dan jenis baterainya.')],
          [x('What gets in the technician’s way?', 'Apa kendala teknisi di lapangan?'), x('Technical and non-technical problems while operating it.', 'Kendala teknis dan nonteknis saat mengoperasikannya.')],
          [x('How is the battery charged?', 'Bagaimana baterainya diisi?'), x('An efficient charging system for city use.', 'Sistem pengisian daya yang efisien untuk perkotaan.')],
          [x('How is the load kept safe?', 'Bagaimana muatannya tetap aman?'), x('A structure that can carry the equipment.', 'Struktur yang kuat membawa semua peralatan.')],
        ])] },
        { title: x('Scope and goal', 'Batasan dan tujuan'), text: x('An electric three-wheeler, for city roads and traffic, with a net load of at least 150 kg. The goal is a safe and efficient vehicle that carries lithium batteries and tools to a cell tower.', 'Kendaraan listrik roda tiga untuk jalan dan lalu lintas perkotaan, dengan muatan bersih minimal 150 kg. Tujuannya kendaraan yang aman dan efisien untuk membawa baterai lithium dan peralatan ke BTS.') },
      ],
    },
    {
      title: x('Research', 'Riset'), text: x('Interviews, field surveys, regulations and cost.', 'Wawancara, survei lapangan, regulasi, dan biaya.'),
      blocks: [
        { title: x('Research method', 'Metodologi penelitian'), body: [list([
          [x('Primary data', 'Data primer'), x('Interviews with technicians, persona, empathy map, journey map and affinity diagram.', 'Wawancara teknisi, persona, empathy map, journey map, dan affinity diagram.')],
          [x('Secondary data', 'Data sekunder'), x('Existing products, price, materials, regulations, terrain and ergonomics.', 'Produk yang sudah ada, harga, material, regulasi, medan, dan ergonomi.')],
          [x('Requirements', 'Kebutuhan desain'), x('Both sources merged into one list of requirements and objectives.', 'Kedua sumber dirangkum menjadi satu daftar kebutuhan dan tujuan desain.')],
          [x('Ideation', 'Ideasi'), x('Concept, sketches, design selection and 3D model.', 'Konsep, sketsa, pemilihan desain, dan model 3D.')],
          [x('Prototype', 'Prototipe'), x('Digital prototype, refinement, then the physical unit.', 'Prototipe digital, penyempurnaan, lalu unit fisik.')],
        ])] },
        { title: x('Regulations', 'Studi regulasi'), text: x('Two regulations set the equipment the trike must have and how it is registered.', 'Dua peraturan menentukan perlengkapan wajib dan cara mendaftarkan kendaraannya.'),
          body: [table([x('Regulation', 'Peraturan'), x('What it means for the design', 'Pengaruhnya ke desain')], [
            ['PP No. 55/2012', x('Three-wheeled motorcycles need a parking brake, front and rear position lights, a rear reflector and turn signals.', 'Motor roda tiga wajib punya rem parkir, lampu posisi depan dan belakang, reflektor belakang, dan lampu sein.')],
            ['Permenperin No. 59/2010', x('Every vehicle type must be registered, meet the SNI standard and carry an identification number.', 'Setiap tipe kendaraan harus didaftarkan, memenuhi SNI, dan punya nomor identifikasi.')],
          ])] },
        { title: x('Cost analysis', 'Analisa bisnis'), text: x('Estimated total cost in million rupiah. Lithium costs 28% less over 5 years and 22% less over 10 years. It breaks even in year 2, the generator in year 4.', 'Estimasi total biaya dalam juta rupiah. Biaya lithium 28% lebih rendah dalam 5 tahun dan 22% lebih rendah dalam 10 tahun. Balik modalnya di tahun ke-2, sedangkan genset di tahun ke-4.'),
          body: [{ kind: 'bars', max: 1068, groups: [
            [x('5 years', '5 tahun'), [[x('Generator', 'Genset'), 651.6, x('Rp651.6 million', 'Rp651,6 juta')], ['Lithium', 468.2, x('Rp468.2 million', 'Rp468,2 juta')]]],
            [x('10 years', '10 tahun'), [[x('Generator', 'Genset'), 1068, x('Rp1,068.0 million', 'Rp1.068,0 juta')], ['Lithium', 836.5, x('Rp836.5 million', 'Rp836,5 juta')]]],
          ] }] },
        { title: x('A technician’s journey', 'Perjalanan teknisi'), text: x('8 steps from the ticket to the way home. The lowest points are both on the road, so the vehicle became the focus.', '8 langkah dari tiket masuk sampai pulang. Dua titik terendahnya sama-sama di perjalanan, jadi kendaraannya yang saya jadikan fokus.'),
          body: [{ kind: 'journey', values: [3, 1, 0, 2, 2, 3, 2, 0] }, table([step, point, trouble, idea], [
            [x('1. Ticket comes in', '1. Tiket masuk'), 'Smartphone', x('None', 'Tidak ada'), x('Keep the app', 'Tetap lewat aplikasi')],
            [x('2. Prepare tools and generator', '2. Siapkan alat dan genset'), x('Generator, tools, vehicle', 'Genset, alat, kendaraan'), x('Many tools to check one by one', 'Banyak alat yang harus dicek satu per satu'), x('Tidy compartments with a clear place for each tool', 'Kompartemen rapi, setiap alat punya tempat')],
            [x('3. Drive to the tower', '3. Menuju BTS'), x('Pickup', 'Mobil bak'), x('The pickup is too big for tight roads, and traffic takes time', 'Mobil terlalu besar untuk jalan sempit, macetnya makan waktu'), x('A three-wheeled motorcycle', 'Motor roda tiga')],
            [x('4. Check the power', '4. Cek daya di lokasi'), 'BTS', x('None, the procedure is clear', 'Tidak ada, prosedurnya jelas'), x('Checking', 'Pengecekan')],
            [x('5. Run the backup', '5. Proses backup'), x('Generator, cable, tools', 'Genset, kabel, alat'), x('The generator must be watched all the time', 'Genset harus terus diawasi'), x('Monitoring', 'Pemantauan')],
            [x('6. Close the ticket', '6. Tutup tiket'), 'Smartphone', x('None', 'Tidak ada'), x('Keep the app', 'Tetap lewat aplikasi')],
            [x('7. Check the voltage', '7. Cek tegangan'), x('Clamp meter', 'Tang ampere'), x('None, the procedure is clear', 'Tidak ada, prosedurnya jelas'), x('Checking', 'Pengecekan')],
            [x('8. Drive home', '8. Kembali ke homebase'), x('Pickup', 'Mobil bak'), x('Same as step 3', 'Sama seperti langkah 3'), x('A three-wheeled motorcycle', 'Motor roda tiga')],
          ])] },
        { title: x('Route simulation', 'Simulasi rute'), text: x('Two routes, estimated without traffic. The motorcycle is always shorter. On the longest route it still takes 8 minutes more than the car.', 'Dua rute, estimasi tanpa macet. Rute motor selalu lebih pendek. Tapi di rute terjauh, motor tetap 8 menit lebih lama dari mobil.'),
          body: [table([x('Route', 'Rute'), x('Car', 'Mobil'), x('Motorcycle', 'Motor')], [
            [x('Hardest access, Pal Meriam', 'Akses tersulit, Pal Meriam'), x('14.8 km, 33 minutes', '14,8 km, 33 menit'), x('11.8 km, 26 minutes', '11,8 km, 26 menit')],
            [x('Longest, Mengkudu', 'Terjauh, Mengkudu'), x('43.1 km, 54 minutes', '43,1 km, 54 menit'), x('30.9 km, 62 minutes', '30,9 km, 62 menit')],
          ])] },
        { title: x('Terrain', 'Analisa medan'), text: x('Field survey around the tower in Pal Meriam, East Jakarta. The road is only 2.5 to 3 m wide and a car cannot get in.', 'Survei lapangan di sekitar BTS Pal Meriam, Jakarta Timur. Lebar jalannya hanya 2,5 sampai 3 m dan mobil tidak bisa masuk.'),
          body: [figs(4, [
            ['s-mlbp-tower', x('Tower among houses', 'BTS di tengah rumah warga')], ['s-mlbp-alley', x('Narrow road', 'Jalan sempit')],
            ['s-mlbp-bend', x('Tight bends', 'Jalan berkelok')], ['s-mlbp-roof', x('Covered alley with carts', 'Gang beratap, ada gerobak warga')],
          ])] },
        { title: x('What the technician carries', 'Barang bawaan'), text: x('Weight and storage needs decide the size of the box and its shelves.', 'Berat dan kebutuhan penyimpanan menentukan ukuran boks dan raknya.'),
          body: [table([x('Item', 'Barang'), x('Weight', 'Berat'), x('Storage', 'Penyimpanan')], [
            [x('Lithium battery, 48 V 100 Ah', 'Baterai lithium, 48 V 100 Ah'), x('41.8 kg each', '41,8 kg per unit'), x('Own compartment, special handling', 'Kompartemen sendiri, perlu penanganan khusus')],
            [x('Power cable, 20 m', 'Kabel daya, 20 m'), '26 kg', x('Own compartment, special handling', 'Kompartemen sendiri, perlu penanganan khusus')],
            [x('Toolbox', 'Toolbox'), '25 kg', x('Own compartment, special handling', 'Kompartemen sendiri, perlu penanganan khusus')],
            [x('Inverter, 5,000 W', 'Inverter, 5.000 W'), x('7.4 kg', '7,4 kg'), x('Own compartment, special handling', 'Kompartemen sendiri, perlu penanganan khusus')],
            [x('Helmet and raincoat', 'Helm dan jas hujan'), x('2.85 kg', '2,85 kg'), x('Own compartment', 'Kompartemen sendiri')],
            [x('Phone, charger, wallet', 'Ponsel, charger, dompet'), x('0.4 kg', '0,4 kg'), x('Carried by the technician', 'Dibawa sendiri')],
          ])] },
        { title: x('Interviews and persona', 'Wawancara dan persona'), text: x('In-depth interviews with 5 backup power technicians, aged 23 to 50. The persona is a 27-year-old technician with 5 years of experience: practical, good with electrical and mechanical work, and mostly in the field.', 'Wawancara mendalam dengan 5 teknisi backup power, usia 23 sampai 50 tahun. Personanya teknisi berusia 27 tahun dengan pengalaman 5 tahun: praktis, paham kelistrikan dan mesin, dan lebih banyak di lapangan.'),
          body: [table([x('Technician', 'Teknisi'), x('What they said', 'Yang disampaikan')], [
            [x('39, 12 years of experience', '39 tahun, pengalaman 12 tahun'), x('Parking is the main problem. When the truck cannot get close, the cable has to be extended. Residents often complain about the generator noise.', 'Kendala utamanya parkir. Kalau mobil tidak bisa mendekat, kabel harus disambung. Warga juga sering mengeluhkan suara genset.')],
            [x('23, 4 years of experience', '23 tahun, pengalaman 4 tahun'), x('Operating the equipment is easy because of the training. A backup takes 1 hour at least, and up to 4 hours for a substation failure.', 'Mengoperasikannya tidak sulit karena ada pelatihan. Backup paling sebentar 1 jam, dan bisa 4 jam kalau gangguannya di gardu.')],
          ])] },
        { title: x('Affinity diagram', 'Affinity diagram'), text: x('The findings fall into 5 groups.', 'Temuannya terbagi menjadi 5 kelompok.'),
          body: [table([x('Group', 'Kelompok'), x('Needs', 'Kebutuhan')], [
            [x('Comfort', 'Kenyamanan'), x('Easy to use, comfortable seat, quiet', 'Mudah dipakai, dudukan nyaman, minim suara')],
            [x('Safety', 'Keamanan'), x('Parking brake, frame for heavy loads, security features', 'Rem parkir, rangka untuk beban berat, fitur keamanan')],
            [x('Storage', 'Barang bawaan'), x('Fits all tools and personal items, each easy to find', 'Memuat semua alat dan barang pribadi, mudah ditemukan')],
            [x('Stability', 'Kestabilan'), x('Stable when parked, ridden and turning', 'Stabil saat diam, dikendarai, dan bermanuver')],
            [x('Identity', 'Identitas'), x('Color and shape match the brand', 'Warna dan bentuk sesuai identitas brand')],
          ])] },
        { title: x('Design requirements and objectives', 'Design requirements and objectives'), body: [table([x('Requirement', 'Kebutuhan'), x('Reason', 'Alasan'), x('Component', 'Komponen')], [
          [x('Ergonomic dimensions', 'Dimensi ergonomis'), x('Comfort for the technician', 'Nyaman untuk teknisi'), x('Seat', 'Jok')],
          [x('Modern, minimalist look', 'Kesan modern dan minimalis'), x('Reflects the brand', 'Mencerminkan citra brand'), x('Body color and shape', 'Warna dan bentuk bodi')],
          [x('1 rider', '1 pengendara'), x('One technician is enough to run a backup', 'Satu teknisi cukup untuk backup'), x('Seat', 'Jok')],
          [x('Passes narrow roads', 'Muat di jalan sempit'), x('Road conditions in Jakarta', 'Kondisi jalan di Jakarta'), x('Dimensions, ground clearance', 'Dimensi, ground clearance')],
          [x('Range of 70 to 100 km', 'Jarak tempuh 70 sampai 100 km'), x('The longest route is 30.9 km', 'Rute terjauh 30,9 km'), x('Battery', 'Baterai')],
          [x('Carries 200 kg', 'Mengangkut 200 kg'), x('Total weight of batteries and tools', 'Total berat baterai dan peralatan'), x('Chassis, tires, cargo box', 'Chassis, ban, boks kargo')],
          [x('Parking brake', 'Rem parkir'), x('Needed while the backup runs', 'Dibutuhkan saat backup berjalan'), x('Brake', 'Rem')],
          [x('Reverse gear', 'Gigi mundur'), x('Easier to maneuver', 'Lebih mudah bermanuver'), x('Gearbox', 'Gearbox')],
        ])] },
      ],
    },
    {
      title: x('Analysis', 'Analisis'), text: x('Each part was compared before it was chosen.', 'Setiap komponen dibandingkan dulu sebelum dipilih.'),
      blocks: [
        { title: x('Benchmark', 'Benchmark'), body: [table(benchHead, Object.values(bench))] },
        { title: x('Product positioning', 'Positioning produk'), text: x('The target is the empty spot: high capacity at a low price.', 'Targetnya posisi yang masih kosong: kapasitas besar dengan harga rendah.'),
          body: [{ kind: 'matrix', points: [['TRIPL', 50, 10], ['Carver', 88, 24], ['CargoBee', 30, 30], ['Gyro e:', 13, 68], ['Selis', 64, 78], ['Uwinfly', 74, 92], ['PEDATI', 88, 70, true]] }] },
        { title: x('Chassis', 'Chassis'), text: x('The regular trike was chosen: cheap, easy to build and with the largest cargo space.', 'Yang dipilih regular trike: murah, mudah diproduksi, dan ruang kargonya paling lega.'),
          body: [table([aspect, x('Reverse trike, 2 wheels in front', 'Reverse trike, 2 roda di depan'), x('Regular trike, 2 wheels in the back', 'Regular trike, 2 roda di belakang'), x('Honda Gyro chassis', 'Chassis Honda Gyro')], [
            [x('Stability', 'Kestabilan'), x('More stable', 'Lebih stabil'), x('Less stable', 'Kurang stabil'), x('More stable, swing arm', 'Lebih stabil, ada swing arm')],
            [x('Performance', 'Performa'), x('Faster, longer range', 'Lebih cepat dan jauh'), x('Slower, shorter range', 'Lebih lambat dan pendek'), x('Faster, longer range', 'Lebih cepat dan jauh')],
            [x('Price', 'Harga'), x('Higher', 'Lebih mahal'), x('Lower', 'Lebih murah'), x('High, parts are imported', 'Mahal, suku cadang impor')],
            [x('Production', 'Produksi'), x('Harder', 'Lebih sulit'), x('Easier', 'Lebih mudah'), x('Harder', 'Lebih sulit')],
            [x('Cargo space', 'Ruang kargo'), x('Large', 'Besar'), x('Large', 'Besar'), x('Limited', 'Terbatas')],
          ])] },
        { side: true, title: x('Static stress simulation', 'Simulasi tegangan statis'), text: x('Loads of 3,300 N, 1,000 N and 300 N on the frame. The result: strong enough for the equipment.', 'Beban 3.300 N, 1.000 N, dan 300 N pada rangka. Hasilnya rangka cukup kuat untuk membawa peralatan.'), body: [picture('g-mlbp-3', x('Stress simulation of the trike frame', 'Simulasi tegangan pada rangka'))] },
        { title: x('Electric motor', 'Motor listrik'), text: x('BLDC was chosen for its efficiency, precise speed control and quiet, low-maintenance work.', 'BLDC dipilih karena efisien, kontrol kecepatannya presisi, tidak berisik, dan minim perawatan.'),
          body: [table([type, pros, cons], [
            [x('BLDC (chosen)', 'BLDC (dipilih)'), x('85 to 90% efficient, small, performs well at high and low speed', 'Efisiensi 85 sampai 90%, kecil, bagus di kecepatan tinggi maupun rendah'), x('High price', 'Harga tinggi')],
            ['Brushed DC', x('Simple and cheap, no controller', 'Sederhana dan murah, tanpa controller'), x('Needs regular maintenance', 'Perlu perawatan berkala')],
            ['PMDC', x('High torque at low speed', 'Torsi tinggi di kecepatan rendah'), x('Vibrates at low speed', 'Bergetar di kecepatan rendah')],
            ['PMSM', x('More efficient than BLDC, reliable', 'Lebih efisien dari BLDC, andal'), x('Expensive, complex control system', 'Mahal, sistem kontrolnya rumit')],
          ])] },
        { title: x('Drive battery', 'Baterai penggerak'), text: x('Calculated for 80 km on one charge with a load of 300 kg. This battery moves the trike. The backup battery for the tower is separate.', 'Dihitung untuk 80 km sekali isi dengan beban 300 kg. Baterai ini untuk menggerakkan kendaraan, terpisah dari baterai backup untuk BTS.'),
          body: [table([x('Input', 'Data hitung'), x('Value', 'Nilai')], [
            [x('Motor', 'Motor'), x('48 V, 800 W, peak 1,500 W', '48 V, 800 W, puncak 1.500 W')], [x('Speed under load', 'Kecepatan dengan beban'), x('35 km/h', '35 km/jam')],
            [x('Capacity needed', 'Kapasitas yang dibutuhkan'), x('60.3 Ah', '60,3 Ah')], [x('Battery used', 'Baterai yang dipakai'), 'LiFePO4, 48 V 60 Ah'],
          ])] },
        { title: x('Material', 'Material'), text: x('Options for the frame and the body.', 'Pilihan untuk rangka dan bodi.'),
          body: [table([x('Part', 'Bagian'), 'Material', pros, cons], [
            [x('Frame', 'Rangka'), x('Steel', 'Baja'), x('Strong, cheap, easy to work with', 'Kuat, murah, mudah diproses'), x('Heavy, can rust', 'Berat, bisa berkarat')],
            [x('Frame', 'Rangka'), x('Aluminum', 'Aluminium'), x('Light, does not rust', 'Ringan, tahan karat'), x('More expensive, scratches easily', 'Lebih mahal, mudah tergores')],
            [x('Frame', 'Rangka'), 'Titanium', x('Strong and light', 'Kuat dan ringan'), x('Very expensive, hard to repair', 'Sangat mahal, sulit diperbaiki')],
            [x('Body', 'Bodi'), x('Steel', 'Baja'), x('Protects the inside, cheap', 'Melindungi bagian dalam, murah'), x('Heavy', 'Berat')],
            [x('Body', 'Bodi'), x('Aluminum', 'Aluminium'), x('Light, precise production', 'Ringan, produksinya presisi'), x('More expensive than steel', 'Lebih mahal dari baja')],
            [x('Body', 'Bodi'), x('Plastic', 'Plastik'), x('Light, any shape, cheap', 'Ringan, bebas bentuk, murah'), x('Breaks under heavy impact', 'Mudah pecah kalau terbentur keras')],
          ])] },
        { side: true, title: x('Ergonomics', 'Analisa ergonomi'), text: x('The dynamic position scored highest. The seat, handlebar and frame follow the 50th percentile of body measurements.', 'Posisi dinamis mendapat skor tertinggi. Jok, setang, dan rangka mengikuti ukuran tubuh persentil ke-50.'), body: [table(postureHead, posture), picture('mlbp-rider', x('Rider figure in the dynamic position', 'Boneka pengendara dengan posisi dinamis'))] },
      ],
    },
    {
      title: x('Concept and sketches', 'Konsep dan sketsa'), text: x('Robust, minimalist, modern.', 'Kokoh, minimalis, modern.'),
      blocks: [
        { side: true, title: x('Name, logo and color', 'Nama, logo, dan warna'), text: x('A pedati is a traditional cart pulled by a horse or an ox. The name carries the old idea of moving goods into an electric vehicle.', 'Pedati adalah gerobak tradisional yang ditarik kuda atau sapi. Namanya membawa ide lama tentang mengangkut barang ke kendaraan listrik.'),
          body: [{ kind: 'swatches', items: [['#D01C1F', 'Fiery Red'], ['#A6A9AA', 'Silver'], ['#2D2926', x('Black', 'Hitam')]] }, picture('s-mlbp-logo', x('PEDATI logo in three color versions', 'Logo PEDATI dalam tiga versi warna'))] },
        { title: x('Idea sketches', 'Sketsa ide'), text: x('46 pages of thumbnails and details, from the overall shape down to the headlight.', '46 halaman thumbnail dan detail, dari bentuk keseluruhan sampai lampu depan.'),
          body: [picture('g-mlbp-2', x('Sheet of trike idea sketches', 'Lembar sketsa ide kendaraan')), figs(3, [
            ['s-mlbp-k1', x('Shelf for tools', 'Rak peralatan')], ['s-mlbp-k2', x('Closed cabin option', 'Opsi kabin tertutup')], ['s-mlbp-k3', x('Headlight', 'Lampu depan')],
            ['s-mlbp-k4', x('Seat with armrest', 'Jok dengan sandaran tangan')], ['s-mlbp-k5', x('Battery rack', 'Rak baterai')], ['s-mlbp-k6', x('Exploded view', 'Gambar urai')],
          ])] },
        { title: x('Design alternatives', 'Alternatif desain'), text: x('3 alternatives before the final design, which then followed the Gelis 300 chassis.', '3 alternatif sebelum desain akhir, yang kemudian mengikuti chassis Gelis 300.'), body: [picture('s-mlbp-alt', x('Three design alternatives in pencil', 'Tiga alternatif desain dengan pensil'))] },
      ],
    },
    {
      title: x('Final design and production', 'Desain akhir dan produksi'), text: x('From the drawing to a vehicle that runs.', 'Dari gambar sampai kendaraan yang bisa jalan.'),
      blocks: [
        { title: x('From sketch to a working vehicle', 'Dari sketsa sampai jadi kendaraan'), body: [figs(4, [
          ['mlbp-stage-1', x('Sketch', 'Sketsa')], ['mlbp-stage-2', x('Technical drawing', 'Gambar teknik')], ['mlbp-stage-3', x('3D render', 'Render 3D')], ['mlbp-stage-4', x('Finished unit, January 2024', 'Unit jadi, Januari 2024')],
        ])] },
        { title: x('Technical drawing', 'Gambar teknik'), text: x('Sizes in millimeters.', 'Ukuran dalam milimeter.'), body: [picture('g-mlbp-1', x('Top, front and side view with dimensions', 'Tampak atas, depan, dan samping dengan ukuran')), table([x('Part', 'Bagian'), x('Size', 'Ukuran')], [
          [x('Overall width', 'Lebar keseluruhan'), x('1,022.9 mm', '1.022,9 mm')], [x('Overall height', 'Tinggi keseluruhan'), x('1,399.6 mm', '1.399,6 mm')],
          [x('Distance between front and rear axle', 'Jarak sumbu roda depan dan belakang'), x('2,006.3 mm', '2.006,3 mm')], [x('Cargo box', 'Boks kargo'), x('1,150 × 900 × 750 mm', '1.150 × 900 × 750 mm')],
        ])] },
        { title: x('Specification', 'Spesifikasi'), body: [table([x('Part', 'Bagian'), x('Specification', 'Spesifikasi')], [
          [x('Motor', 'Motor'), x('800 W, up to 30 km/h', '800 W, maksimal 30 km/jam')], [x('Drive battery', 'Baterai penggerak'), 'LiFePO4, 48 V 60 Ah'], [x('Charging time', 'Waktu pengisian'), x('5 to 6 hours', '5 sampai 6 jam')],
          [x('Average range', 'Jarak tempuh rata-rata'), '70 km'], [x('Climbing ability', 'Kemampuan tanjakan'), '30%'], [x('Load capacity', 'Daya angkut'), '350 kg'],
          ['Platform', 'Gelis 300'], [x('Suspension', 'Suspensi'), x('Telescopic, front and rear', 'Teleskopik, depan dan belakang')], [x('Tires', 'Ban'), x('3.75 R12', '3,75 R12')],
          [x('Backup battery', 'Baterai backup'), x('48 V, 300 Ah, for 3 to 4 hours', '48 V, 300 Ah, untuk 3 sampai 4 jam')],
        ])] },
        { title: x('Exploded view', 'Gambar urai'), body: [figs(2, [['mlbp-exploded', x('Box, battery rack, body and chassis', 'Boks, rak baterai, bodi, dan chassis')], ['mlbp-open', x('Doors for the battery and the tools', 'Pintu untuk baterai dan peralatan')]])] },
        { title: x('Production timeline', 'Timeline produksi'), text: x('17 stages, from 17 April to 22 September 2023.', '17 tahap, dari 17 April sampai 22 September 2023.'), body: [list([
          [x('Design and product research', 'Desain dan riset produk'), x('17 Apr to 3 Jul', '17 Apr sampai 3 Jul')], [x('Frame simulation', 'Simulasi rangka'), x('3 to 5 Jul', '3 sampai 5 Jul')], [x('Material selection and purchase', 'Pemilihan dan pengadaan material'), x('5 to 10 Jul', '5 sampai 10 Jul')],
          [x('Cutting and welding', 'Pemotongan dan pengelasan'), x('10 to 24 Jul', '10 sampai 24 Jul')], [x('Leaf spring adjustment', 'Penyetelan per daun'), x('24 to 26 Jul', '24 sampai 26 Jul')], [x('Rear wheel and axle', 'Roda belakang dan gardan'), x('26 to 28 Jul', '26 sampai 28 Jul')],
          [x('Front wheel', 'Roda depan'), x('28 Jul to 2 Aug', '28 Jul sampai 2 Agu')], [x('Wiring', 'Kelistrikan'), x('2 to 4 Aug', '2 sampai 4 Agu')], [x('Product review', 'Review produk'), x('4 Aug', '4 Agu')],
          [x('Cutting and welding the cargo box', 'Pemotongan dan pengelasan kargo'), x('7 to 16 Aug', '7 sampai 16 Agu')], [x('Mounting the cargo box', 'Perakitan kargo ke rangka'), x('18 Aug', '18 Agu')], [x('Cutting and welding the body', 'Pemotongan dan pengelasan bodi'), x('21 to 30 Aug', '21 sampai 30 Agu')],
          [x('Mounting the body', 'Perakitan bodi ke rangka'), x('30 Aug to 1 Sep', '30 Agu sampai 1 Sep')], [x('Second wiring', 'Kelistrikan tahap 2'), x('4 to 8 Sep', '4 sampai 8 Sep')], [x('Second review', 'Review tahap 2'), x('8 Sep', '8 Sep')],
          [x('Painting', 'Pengecatan'), x('11 to 19 Sep', '11 sampai 19 Sep')], [x('Finishing', 'Finishing'), x('19 to 22 Sep', '19 sampai 22 Sep')],
        ])] },
        { title: x('Finished unit', 'Unit jadi'), body: [figs(2, [['g-mlbp-4', x('Storage for cables and helmets', 'Penyimpanan kabel dan helm')], ['g-mlbp-5', x('Drive battery and controller under the seat', 'Baterai penggerak dan controller di bawah jok')]])] },
        { title: x('Conclusion', 'Kesimpulan'), text: x('The trike carries a 48 V, 300 Ah lithium battery that powers a cell tower for 3 to 4 hours, as an alternative to the generator. For the next version I suggested route optimization, a battery swap system and battery health monitoring.', 'Kendaraan ini membawa baterai lithium 48 V, 300 Ah yang memasok listrik BTS selama 3 sampai 4 jam, sebagai pengganti genset. Untuk versi berikutnya, saya menyarankan optimasi rute, sistem tukar baterai, dan pemantauan kesehatan baterai.') },
      ],
    },
  ],

  'e-tricycle': [
    {
      title: x('Background', 'Latar belakang'), text: x('Waste collection in Surabaya still depends on handcarts.', 'Pengangkutan sampah di Surabaya masih bergantung pada gerobak dorong.'),
      blocks: [
        { title: x('Waste in Surabaya', 'Sampah di Surabaya'), text: x('Collectors carry a big responsibility with poor equipment. In the interviews they said their bodies often ache after work.', 'Tanggung jawab petugas besar, tapi sarananya kurang layak. Saat diwawancarai, mereka bilang sering pegal setelah bertugas.'),
          body: [table([x('Condition', 'Kondisi'), x('Data', 'Data')], [
            [x('Population, 2020', 'Penduduk, 2020'), x('2.87 million', '2,87 juta')], [x('Waste per year', 'Sampah per tahun'), x('811,255 tons', '811.255 ton')],
            [x('Not managed well', 'Belum terkelola dengan baik'), x('28,579 tons', '28.579 ton')], [x('Handcarts in use, October 2023', 'Gerobak yang dipakai, Oktober 2023'), x('about 2,500, or 1 to 3 per neighborhood', 'sekitar 2.500, atau 1 sampai 3 per RW')],
          ]), figs(3, [['s-trike-cart', x('A full handcart', 'Gerobak yang sudah penuh')], ['s-trike-carts', x('Carts parked by the road', 'Gerobak diparkir di tepi jalan')], ['s-trike-station', x('Waste station in Keputih', 'TPS Keputih')]])] },
        { title: x('How the waste moves', 'Alur pengangkutan sampah'), text: x('This project works on the first leg, from homes to the waste station.', 'Proyek ini fokus ke tahap pertama, dari rumah warga ke TPS.'),
          body: [table([x('From', 'Dari'), x('To', 'Ke'), x('Carried by', 'Diangkut dengan')], [
            [x('Homes and street sweeping', 'Permukiman dan penyapuan jalan'), x('Waste station (TPS)', 'TPS'), x('Handcart', 'Gerobak sampah')], [x('Markets', 'Pasar'), x('Market waste station', 'Pengelola pasar'), x('Handcart', 'Gerobak sampah')],
            [x('Waste station (TPS)', 'TPS'), x('Landfill (TPA)', 'TPA'), x('Truck', 'Truk sampah')],
          ])] },
        { title: x('Research questions', 'Rumusan masalah'), body: [list([
          [x('How much should it carry?', 'Berapa muatannya?'), x('An e-bike that can take the daily waste.', 'E-bike yang sanggup membawa sampah harian.')], [x('How does it pass narrow streets?', 'Bagaimana melewati jalan sempit?'), x('An effective shape for small neighborhood roads.', 'Bentuk yang efektif untuk jalan lingkungan.')],
          [x('What must be considered?', 'Apa saja yang harus dipertimbangkan?'), x('Terrain, load, regulations and cost.', 'Medan, beban, regulasi, dan biaya.')], [x('What is decent for the collector?', 'Seperti apa yang layak untuk petugas?'), x('Comfortable and safe to ride every day.', 'Nyaman dan aman dipakai setiap hari.')],
        ])] },
        { title: x('Scope and goal', 'Batasan dan tujuan'), text: x('A load of 100 to 200 kg, streets at least 1.5 m wide, an economical budget and a rider of average height. The goal is to make the work lighter with pedal assist, and the collection more efficient and humane.', 'Muatan 100 sampai 200 kg, jalan dengan lebar minimal 1,5 m, biaya ekonomis, dan pengendara dengan tinggi rata-rata. Tujuannya meringankan kerja petugas dengan pedal assist, serta membuat pengangkutan lebih efisien dan manusiawi.') },
      ],
    },
    {
      title: x('Research', 'Riset'), text: x('Interviews, one real route and the daily weight of the waste.', 'Wawancara, satu rute nyata, dan berat sampah harian.'),
      blocks: [
        { title: x('Research method', 'Metodologi penelitian'), body: [list([
          [x('Primary data', 'Data primer'), x('Interviews and field observation, sorted into an affinity diagram.', 'Wawancara dan observasi lapangan, dikelompokkan dalam affinity diagram.')], [x('Secondary data', 'Data sekunder'), x('Existing products and literature.', 'Produk yang sudah ada dan literatur.')],
          [x('Requirements', 'Kebutuhan desain'), x('Design requirements and objectives.', 'Design requirements and objectives.')], [x('Ideation and digital prototype', 'Ideasi dan prototipe digital'), x('Form study and 3D model.', 'Eksplorasi bentuk dan model 3D.')],
        ])] },
        { title: x('Regulations', 'Studi regulasi'), text: x('Four national regulations on waste management shape the technical and operational requirements.', 'Empat peraturan nasional tentang pengelolaan sampah menentukan syarat teknis dan operasionalnya.'),
          body: [table([x('Requirement', 'Syarat'), x('What it means for the design', 'Pengaruhnya ke desain')], [
            [x('Technical', 'Teknis'), x('Strong and durable material, a watertight box that is easy to clean, wheels that make hauling easier.', 'Bahan kuat dan tahan lama, bak kedap air dan mudah dibersihkan, roda yang memudahkan pengangkutan.')],
            [x('Operational', 'Operasional'), x('Used by a trained collector and cleaned regularly.', 'Dioperasikan petugas terlatih dan dibersihkan rutin.')],
          ])] },
        { title: x('Collection route', 'Rute pengangkutan'), text: x('One neighborhood in Keputih, Surabaya, with 125 homes.', 'Satu RT di Keputih, Surabaya, dengan 125 rumah.'),
          body: [list([
            [x('Neighborhood hall', 'Balai RT'), x('Start, where the cart is parked.', 'Titik awal, tempat parkir gerobak.')], [x('4 streets', '4 jalan'), x('Marina Emas Barat III to VI, door to door.', 'Marina Emas Barat III sampai VI, dari pintu ke pintu.')],
            [x('Waste station', 'TPS Keputih'), x('1.2 km from the neighborhood hall.', '1,2 km dari balai RT.')], [x('Back to the hall', 'Kembali ke balai RT'), x('4.2 km in total.', 'Total 4,2 km.')],
          ])] },
        { title: x('A collector’s journey', 'Perjalanan petugas'), text: x('5 steps. The hardest one is loading, because the cart is high and the waste has to be lifted.', '5 langkah. Yang paling berat saat memuat sampah, karena gerobaknya tinggi dan sampah harus digendong.'),
          body: [{ kind: 'journey', levels: 3, values: [2, 0, 2, 3, 2].map((v) => (v === 2 ? 1.5 : v)) }, table([step, trouble, idea], [
            [x('1. Walk to the cart', '1. Menuju parkir gerobak'), x('Has to walk to the parking spot', 'Harus jalan kaki ke tempat parkir'), x('Park the vehicle near home', 'Kendaraan diparkir dekat rumah')],
            [x('2. Collect the waste', '2. Mengumpulkan sampah'), x('The cart is high, so waste is lifted by hand', 'Gerobak tinggi, sampah harus digendong'), x('A box with a sloped, low front', 'Bak miring dengan bagian depan rendah')],
            [x('3. Bring it to the station', '3. Mengantar ke TPS'), x('Pushed on foot, slow', 'Didorong sambil berjalan, tidak efektif'), x('Pedal assist', 'Sepeda dengan pedal assist')],
            [x('4. Return the cart', '4. Mengembalikan gerobak'), x('Another walk back', 'Harus berjalan lagi'), x('Park the vehicle near home', 'Kendaraan diparkir dekat rumah')],
            [x('5. Go home', '5. Pulang'), x('Body aches from lifting and walking', 'Badan pegal setelah mengangkat dan berjalan'), x('Ride home with the assist', 'Pulang naik sepeda dengan bantuan motor')],
          ])] },
        { title: x('Terrain', 'Analisa medan'), text: x('Narrow streets, many speed bumps and uneven surfaces.', 'Jalan sempit, banyak polisi tidur, dan permukaan tidak rata.'), body: [figs(3, [['s-trike-road', x('Uneven paving', 'Paving tidak rata')], ['s-trike-street', x('Cart on a neighborhood street', 'Gerobak di jalan lingkungan')], ['s-trike-bin', x('Bin in front of a house', 'Tempat sampah di depan rumah')]])] },
        { title: x('Weight of the waste', 'Analisa berat sampah'), text: x('1.5 kg per home per day, times 125 homes, is 187.5 kg a day. This sets the target load of 200 kg.', '1,5 kg per rumah per hari, dikali 125 rumah, jadi 187,5 kg per hari. Dari sini target muatannya 200 kg.'),
          body: [{ kind: 'bars', max: 100, groups: [[x('Composition', 'Komposisi'), [[x('Organic', 'Organik'), 60, '60%', 1], [x('Inorganic', 'Anorganik'), 30, '30%', 1], [x('Hazardous (B3)', 'B3'), 10, '10%', 1]]]] }] },
        { title: x('What the collector carries', 'Barang bawaan petugas'), body: [table([x('Item', 'Barang'), x('Weight', 'Berat'), x('Storage', 'Penyimpanan')], [
          [x('Water, 600 ml', 'Air minum, 600 ml'), '1 kg', x('Own compartment', 'Kompartemen sendiri')], [x('Broom', 'Sapu'), '300 g', x('Own compartment', 'Kompartemen sendiri')], [x('Vest', 'Rompi'), '220 g', x('Own compartment', 'Kompartemen sendiri')],
          [x('Gloves, cap and mask', 'Sarung tangan, topi, dan masker'), '280 g', x('Own compartment', 'Kompartemen sendiri')], [x('Phone, charger, wallet', 'Ponsel, charger, dompet'), '400 g', x('Carried by the collector', 'Dibawa sendiri')],
        ])] },
        { title: x('Persona and affinity diagram', 'Persona dan affinity diagram'), text: x('The persona is a 50-year-old collector with 20 years of experience: sociable, not used to technology. The vehicle must be easy to understand.', 'Personanya petugas berusia 50 tahun dengan pengalaman 20 tahun: mudah bergaul, tidak terbiasa dengan teknologi. Jadi kendaraannya harus mudah dipahami.'),
          body: [table([x('Group', 'Kelompok'), x('Needs', 'Kebutuhan')], [
            [x('Comfort', 'Kenyamanan'), x('Easy to use, comfortable seat, quiet', 'Mudah dipakai, dudukan nyaman, minim suara')], [x('Safety', 'Keamanan'), x('Brakes, a frame for heavy loads', 'Rem, rangka untuk beban berat')],
            [x('Storage', 'Barang bawaan'), x('Room for tools and personal items', 'Tempat untuk alat dan barang pribadi')], [x('Stability', 'Kestabilan'), x('Stable when parked, ridden and turning', 'Stabil saat diam, dikendarai, dan bermanuver')],
            [x('Identity', 'Identitas'), x('Colors of the institution, simple shape', 'Warna sesuai institusi, bentuk minimalis')],
          ])] },
      ],
    },
    {
      title: x('Analysis', 'Analisis'), text: x('Each part was compared before it was chosen.', 'Setiap komponen dibandingkan dulu sebelum dipilih.'),
      blocks: [
        { title: 'Benchmark', body: [table(benchHead, [bench.selis, bench.uwinfly, bench.bee, bench.tripl])] },
        { title: x('Product positioning', 'Positioning produk'), text: x('The target is a high capacity at a low price.', 'Targetnya kapasitas besar dengan harga rendah.'), body: [{ kind: 'matrix', points: [['TRIPL', 50, 12], ['CargoBee', 25, 32], ['Selis', 66, 70], ['Uwinfly', 86, 78], ['E-Tricycle', 70, 90, true]] }] },
        { title: x('Tricycle layout', 'Susunan roda'), text: x('Two wheels in front (tadpole) was chosen: more agile, and easier to park and to get on.', 'Yang dipilih dua roda di depan (tadpole): lebih lincah, lebih mudah diparkir dan dinaiki.'),
          body: [table([aspect, x('Delta, 2 wheels in the back', 'Delta, 2 roda di belakang'), x('Tadpole, 2 wheels in front (chosen)', 'Tadpole, 2 roda di depan (dipilih)')], [
            [x('Stability', 'Kestabilan'), x('More stable', 'Lebih stabil'), x('Less stable', 'Kurang stabil')], [x('Agility', 'Kelincahan'), x('Less agile', 'Kurang lincah'), x('More agile', 'Lebih lincah')], [x('Load capacity', 'Kapasitas beban'), x('Larger', 'Lebih besar'), x('Smaller', 'Lebih kecil')],
            [x('Getting on and off', 'Naik dan turun'), x('Harder', 'Lebih sulit'), x('Easier', 'Lebih mudah')], [x('Parking', 'Parkir'), x('Harder', 'Lebih sulit'), x('Easier', 'Lebih mudah')],
          ])] },
        { title: x('Motor and battery', 'Motor dan baterai'), text: x('A hub motor is light and easy to install, which keeps the frame simple.', 'Motor hub ringan dan mudah dipasang, jadi rangkanya tetap sederhana.'),
          body: [table([type, pros, cons], [[x('Hub motor (chosen)', 'Motor hub (dipilih)'), x('Light, easy to install', 'Ringan, mudah dipasang'), x('Limited power, low torque', 'Tenaga terbatas, torsi rendah')], [x('Mid-drive motor', 'Motor mid-drive'), x('Strong, high torque', 'Tenaga besar, torsi tinggi'), x('Heavy, complex to install', 'Berat, pemasangan rumit')]]),
            table([x('Component', 'Komponen'), x('Specification', 'Spesifikasi')], [[x('Motor', 'Motor'), x('Brushless hub, 36 V 350 W, 20 to 30 km/h, 4.5 kg', 'Hub brushless, 36 V 350 W, 20 sampai 30 km/jam, 4,5 kg')], [x('Battery', 'Baterai'), x('Lithium ion, 36 V 10 Ah, 2.8 kg', 'Lithium ion, 36 V 10 Ah, 2,8 kg')]])] },
        { title: x('Frame material', 'Material rangka'), body: [table(['Material', pros, cons], [[x('Steel', 'Besi'), x('Strong, durable, affordable', 'Kuat, tahan lama, terjangkau'), x('Heavy, rusts easily', 'Berat, mudah berkarat')], [x('Aluminum', 'Aluminium'), x('Light, does not rust', 'Ringan, tahan karat'), x('More expensive', 'Lebih mahal')]])] },
        { title: x('Dimensions', 'Analisa dimensi'), text: x('2 m long and 85 cm wide, so it fits streets of 1.5 m.', 'Panjang 2 m dan lebar 85 cm, jadi muat di jalan 1,5 m.'), body: [picture('g-trike-1', x('Side and front view with dimensions', 'Tampak samping dan depan dengan ukuran'))] },
        { side: true, title: x('Ergonomics', 'Analisa ergonomi'), text: x('The dynamic position scored highest. Saddle, handlebar and frame follow the 50th percentile of body measurements.', 'Posisi dinamis mendapat skor tertinggi. Sadel, setang, dan rangka mengikuti ukuran tubuh persentil ke-50.'), body: [table(postureHead, posture), picture('trike-rider', x('Rider figure in the dynamic position', 'Boneka pengendara dengan posisi dinamis'))] },
        { title: x('Design requirements and objectives', 'Design requirements and objectives'), text: x('Split into what the product must have and what is nice to have.', 'Dibagi menjadi yang wajib ada dan yang sebaiknya ada.'),
          body: [table([x('Category', 'Kategori'), x('Must have', 'Wajib'), x('Nice to have', 'Sebaiknya ada')], [
            [x('Function', 'Fungsi'), x('Operational compartments, a cover for the box, easy to operate, durable', 'Kompartemen operasional, penutup bak, mudah dioperasikan, awet'), x('Over 100 kg of load, long battery range, easy access to compartments', 'Muatan di atas 100 kg, baterai tahan jauh, kompartemen mudah dijangkau')],
            [x('Comfort', 'Kenyamanan'), x('Easy to pedal, use and charge, comfortable', 'Mudah dikayuh, dipakai, dan diisi daya, nyaman dikendarai'), x('Fits the rider’s body, high torque, small turning circle', 'Sesuai postur, torsi besar, radius putar kecil')],
            [x('Features', 'Fitur'), x('Sloped box for loading, place for water and a broom', 'Bak miring untuk memuat, tempat air minum dan sapu'), x('Lights, turn signals, mirrors, vest hook', 'Lampu, sein, spion, gantungan rompi')],
            [x('Design', 'Desain'), x('Easy to understand', 'Mudah dipahami'), x('Attractive, simple, different from other products', 'Menarik, sederhana, berbeda dari produk lain')],
          ])] },
      ],
    },
    {
      title: x('Concept', 'Konsep'), text: x('Robust, minimalist, modern.', 'Kokoh, minimalis, modern.'),
      blocks: [
        { title: x('Form and color', 'Bentuk dan warna'), text: x('A box with straight, folded planes and few parts, on an open tubular frame.', 'Bak dengan bidang lipatan tegas dan sedikit komponen, di atas rangka pipa yang terbuka.'),
          body: [{ kind: 'swatches', items: [['#333333', x('Charcoal', 'Abu tua')], ['#DB622A', x('Orange', 'Oranye')], ['#DBD2C8', x('Sand', 'Pasir')]] }, figs(2, [['trike-frame', x('Frame of the cargo box', 'Rangka bak')], ['g-trike-3', x('Perforated floor', 'Lantai bak berlubang')]])] },
      ],
    },
    {
      title: x('Final design', 'Desain akhir'), text: x('The concept that won 3rd place at BDI Surabaya 2023.', 'Konsep yang meraih juara 3 di BDI Surabaya 2023.'),
      blocks: [
        { title: x('Three views', 'Tiga tampilan'), body: [figs(3, [['g-trike-4', x('Side', 'Samping')], ['g-trike-2', x('Front', 'Depan')], ['trike-tilt', x('Box tipped forward to unload', 'Bak dimiringkan untuk menurunkan sampah')]])] },
        { title: x('Specification', 'Spesifikasi'), body: [table([x('Part', 'Bagian'), x('Specification', 'Spesifikasi')], [
          [x('Length and width', 'Panjang dan lebar'), x('2,000 × 850 mm', '2.000 × 850 mm')], [x('Cargo box', 'Bak'), x('730 mm long on top, 580 mm wide, 450 mm high', 'Panjang atas 730 mm, lebar 580 mm, tinggi 450 mm')], [x('Target load', 'Target muatan'), '200 kg'],
          [x('Motor', 'Motor'), x('Hub, 36 V 350 W', 'Hub, 36 V 350 W')], [x('Battery', 'Baterai'), 'Lithium ion, 36 V 10 Ah'], [x('Range needed', 'Jarak tempuh yang dibutuhkan'), x('5 to 20 km', '5 sampai 20 km')],
        ])] },
        { title: x('Conclusion', 'Kesimpulan'), text: x('One route in Keputih produces 187.5 kg of waste a day over 4.2 km. The concept covers that load in one trip, with less lifting and no pushing. This project covers the concept and the 3D model.', 'Satu rute di Keputih menghasilkan 187,5 kg sampah per hari dengan jarak 4,2 km. Konsep ini dirancang untuk membawanya sekali jalan, tanpa mendorong dan dengan lebih sedikit mengangkat. Proyek ini sampai tahap konsep dan model 3D.') },
      ],
    },
  ],
  'ring-light': [
    {
      title: x('Background', 'Latar belakang'), text: x('Ring lights moved from the studio into the home.', 'Ring light yang dulunya alat studio sekarang dipakai di rumah.'),
      blocks: [
        { title: x('What a ring light is', 'Apa itu ring light'), text: x('A circular light placed right in front of the camera lens. Photographers and videographers use it to get soft, even light on a person or an object.', 'Lampu berbentuk lingkaran yang ditaruh tepat di depan lensa kamera. Fotografer dan videografer memakainya supaya cahaya di objek lembut dan merata.') },
        { title: x('Trend', 'Tren'), text: x('Three things push the demand for ring lights in Indonesia.', 'Tiga hal yang mendorong permintaan ring light di Indonesia.'), body: [list([
          [x('Social media and video', 'Media sosial dan video'), x('More people use these platforms and record their own content.', 'Makin banyak orang memakainya dan merekam konten sendiri.')],
          [x('Content quality', 'Kualitas konten'), x('People see that good lighting makes content better.', 'Orang makin sadar pentingnya konten yang berkualitas.')],
          [x('Technology', 'Teknologi'), x('Ring lights keep getting more advanced.', 'Teknologi ring light makin canggih.')],
        ])] },
        { title: x('Problem', 'Masalah'), text: x('The design of a ring light does not follow the atmosphere of the room. A tripod, cables and a black plastic ring stand out in a bedroom or a kitchen, so the room feels disturbed.', 'Desain ring light tidak mengikuti suasana ruangan. Tripod, kabel, dan ring plastik hitam terlihat mencolok di kamar atau dapur, jadi suasananya terganggu.') },
      ],
    },
    {
      title: x('Concept', 'Konsep'), text: x('Minimalist and natural.', 'Minimalis dan alami.'),
      blocks: [
        { title: x('Idea', 'Ide'), text: x('A ring light that changes the mood of a room to feel more minimalist and natural. The circle becomes an oval, and the tripod becomes a wooden stand for the table.', 'Ring light yang membuat suasana ruangan terasa lebih minimalis dan alami. Lingkarannya dibuat oval, dan tripodnya diganti dudukan kayu untuk di meja.') },
        { side: true, title: 'Material', text: x('The materials chosen for the design.', 'Material yang dipilih untuk desainnya.'), body: [
          table([x('Part', 'Bagian'), 'Material'], [[x('Stand', 'Dudukan'), x('Mahogany', 'Kayu mahoni')], [x('Frame for the LED', 'Rangka LED'), x('Iron', 'Besi')]]),
          picture('ring-base', x('Close view of the wooden stand', 'Dudukan kayu dari dekat'))] },
        { title: x('Color', 'Warna'), text: x('Three calm colors taken from the frame, the light and the wood.', 'Tiga warna tenang dari rangka, cahaya, dan kayunya.'), body: [{ kind: 'swatches', items: [['#2C2B29', x('Black', 'Hitam')], ['#EEEFEF', x('White', 'Putih')], ['#4F3E2A', x('Brown', 'Cokelat')]] }] },
      ],
    },
    {
      title: x('Design', 'Desain'), text: x('One oval frame, 6 parts, 2 phone positions.', 'Satu rangka oval, 6 komponen, 2 posisi ponsel.'),
      blocks: [
        { title: x('Phone position', 'Posisi ponsel'), text: x('The phone sits in the middle of the light and can be turned for vertical or horizontal video. The phone holder in the render is a ready-made 3D model.', 'Ponsel ada di tengah cahaya dan bisa diputar untuk video tegak atau mendatar. Dudukan ponsel di render memakai model 3D siap pakai.'),
          body: [figs(3, [['s-ring-front', x('Front', 'Depan')], ['s-ring-land', x('Horizontal', 'Mendatar')], ['s-ring-port', x('Vertical', 'Tegak')]])] },
        { title: x('Technical drawing', 'Gambar teknik'), text: x('300 mm wide and about 423 mm high, including the stand.', 'Lebar 300 mm dan tinggi sekitar 423 mm, termasuk dudukannya.'),
          body: [figs(2, [['s-ring-d1', x('Front view', 'Tampak depan')], ['s-ring-d2', x('Isometric view', 'Tampak isometrik')]])] },
        { side: true, title: x('The 6 parts', '6 komponen'), text: x('Sizes in millimeters. The LED groove is 12 mm wide and 7.5 mm deep, and runs through parts 1 to 3.', 'Ukuran dalam milimeter. Alur LED lebarnya 12 mm dan dalamnya 7,5 mm, ada di komponen 1 sampai 3.'), body: [
          table([x('Part', 'Komponen'), x('Size', 'Ukuran')], [
            [x('1. Upper frame', '1. Rangka atas'), x('Half circle, 300 wide, 15 thick, 24 deep', 'Setengah lingkaran, lebar 300, tebal 15, kedalaman 24')],
            [x('2. Left frame', '2. Rangka kiri'), x('Straight, 100 long', 'Lurus, panjang 100')],
            [x('3. Right frame', '3. Rangka kanan'), x('Straight, 100 long, with a 10 mm hole', 'Lurus, panjang 100, dengan lubang 10 mm')],
            [x('4. Lower frame', '4. Rangka bawah'), x('Half circle, 300 wide, no groove', 'Setengah lingkaran, lebar 300, tanpa alur')],
            [x('5. Holder block', '5. Balok penahan'), '60 × 36 × 51'],
            [x('6. Round base', '6. Alas bundar'), x('150 in diameter, 15 thick', 'Diameter 150, tebal 15')],
          ]), picture('s-ring-parts', x('Ring light with its 6 parts numbered', 'Ring light dengan 6 komponen yang diberi nomor'))] },
      ],
    },
    {
      title: x('Prototype', 'Purwarupa'), text: x('Made by hand in a workshop, December 2023.', 'Dibuat dengan tangan di bengkel, Desember 2023.'),
      blocks: [
        { title: x('How it was made', 'Proses pembuatan'), body: [figs(3, [
          ['s-ring-w1', x('1. Cut the board', '1. Memotong papan')], ['s-ring-w2', x('2. Shape the curve with a trimmer', '2. Membentuk lengkungan dengan trimmer')], ['s-ring-w3', x('3. Bend the strip with a heat gun', '3. Membengkokkan strip dengan heat gun')],
          ['s-ring-w4', x('4. Join the frame and its LED groove', '4. Menyambung rangka dan alur LED')], ['s-ring-w5', x('5. Check the frame against a ruler', '5. Mengecek rangka dengan penggaris siku')], ['s-ring-w6', x('6. Measure the LED strip', '6. Mengukur strip LED')],
        ])] },
        { side: true, title: x('Result', 'Hasil'), text: x('The LED lights up along the inner side of the frame, and the lamp stands on its own.', 'LED-nya menyala di sisi dalam rangka, dan lampunya bisa berdiri sendiri.'), body: [
          table([x('Aspect', 'Aspek'), x('Design', 'Desain'), x('Prototype', 'Purwarupa')], [
            [x('Frame', 'Rangka'), x('Iron, black', 'Besi, hitam'), x('Wood board, painted black', 'Papan kayu olahan, dicat hitam')],
            [x('Stand', 'Dudukan'), x('Mahogany', 'Kayu mahoni'), x('Reddish brown finish', 'Finishing cokelat kemerahan')],
            [x('Light', 'Cahaya'), x('LED in the frame', 'LED di dalam rangka'), x('LED strip, working', 'Strip LED, menyala')],
            [x('Phone holder', 'Dudukan ponsel'), x('Turns to 2 positions', 'Bisa diputar ke 2 posisi'), x('Not built yet', 'Belum dibuat')],
          ]), picture('s-ring-floor', x('The finished prototype with its LED on', 'Purwarupa yang sudah jadi dengan LED menyala'))] },
      ],
    },
  ],
}
