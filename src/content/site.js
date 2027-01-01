import { x } from './campus'

export const CV = '/tariq-cv.pdf'
export const EMAIL = 'aldinsyah1610@gmail.com'

export const contacts = [
  ['Mail', `mailto:${EMAIL}`],
  ['Phone', 'tel:+62811922857'],
  ['WhatsApp', 'https://wa.me/62811922857'],
  ['TikTok', 'https://www.tiktok.com/@tariqaldinsyah'],
  ['Behance', 'https://www.behance.net/tariqaldinsyah'],
  ['LinkedIn', 'https://www.linkedin.com/in/tariqaldinsyah'],
  ['Threads', 'https://www.threads.net/@tariqaldinsyah'],
  ['Instagram', 'https://www.instagram.com/tariqaldinsyah'],
]
const url = Object.fromEntries(contacts)

export const presence = [
  ['ig', 'Instagram', '@tariqaldinsyah', url.Instagram],
  ['threads', 'Threads', '@tariqaldinsyah', url.Threads],
  ['mail', 'Email', EMAIL, url.Mail],
  ['in', 'LinkedIn', 'Tariq Aldinsyah', url.LinkedIn],
  ['behance', 'Behance', 'Tariq Aldinsyah', url.Behance],
  ['tiktok', 'TikTok', 'Tariq Aldinsyah', url.TikTok],
  ['phone-box-g', 'Phone', '+62 811 922 857', url.Phone],
  ['whatsapp', 'WhatsApp', '+62 811 922 857', url.WhatsApp],
]

export const heroMetrics = [
  ['66', 'projects since 2023'],
  ['14+', 'companies and organizations'],
  ['5', 'apps on Google Play'],
  ['1st place', 'Kisel Innovation Award'],
]

// a pair is [words, photo]: pointing at the words shows the photo below
export const about = [
  x(['I’m a product designer in South Jakarta. I like solving people’s problems with the simplest design that works.'],
    ['Saya product designer di Jakarta Selatan. Saya suka memecahkan masalah pengguna dengan desain yang sesederhana mungkin.']),
  x(['I once redesigned an app with a carpool feature that nobody used. I asked 50 employees why. Most had their own vehicle, and riding with someone they didn’t know felt awkward. We let people order from the office canteen instead. Three months later, active users were up by about 20%.'],
    ['Pernah ada fitur nebeng di aplikasi yang saya desain ulang, dan tidak ada yang pakai. Saya tanya ke 50 karyawan. Kebanyakan punya kendaraan sendiri, dan canggung nebeng orang yang tidak dikenal. Akhirnya kami ganti dengan pesan makan dari kantin kantor. Tiga bulan kemudian, pengguna aktif naik sekitar 20%.']),
  x(['I still work that way. I ask, I ', ['go and see', 'visit'], ', then I design. After that I stay with ', ['the team', 'team'], ' until it is built.'],
    ['Sampai sekarang cara kerja saya masih begitu. Tanya, ', ['lihat langsung', 'visit'], ', baru mendesain. Setelah itu saya tetap bareng ', ['tim', 'team'], ' sampai produknya jadi.']),
  x(['Lately I’m learning to hand repetitive work to AI. Outside work I ', ['ride motorbikes', 'ride'], ' and ', ['take photos', 'camera'], '.'],
    ['Belakangan saya belajar menyerahkan kerjaan berulang ke AI. Di luar kerja, saya suka ', ['motoran', 'ride'], ' dan ', ['foto-foto', 'camera'], '.']),
]
// months as in the CV, the first two by school year (July to June); the running one is filled up to today
export const schools = [
  { title: x('Secondary School', 'SMP'), place: 'Sekolah Victory Plus', years: '2013 - 2016', from: '2013-07-01', to: '2016-06-30' },
  { title: x('High School', 'SMA'), place: 'International Islamic High School', years: '2016 - 2018', from: '2016-07-01', to: '2018-06-30' },
  { title: x('Bachelor of Industrial Product Design', 'S1 Desain Produk Industri'), place: 'Institut Teknologi Sepuluh Nopember', years: '2018 - 2024', from: '2018-08-01', to: '2024-08-31' },
  { title: x('UI/UX Design Bootcamp', 'Bootcamp UI/UX Design'), place: 'Purwadhika', years: '2024 - 2025', from: '2024-10-01', to: '2025-06-30' },
  { title: x('Master of Management', 'S2 Manajemen'), place: 'Telkom University', years: '2025 - 2027', from: '2025-02-01', to: '2027-12-31' },
]
export const won = {
  team: { photo: 'me-team-1', focus: '56% 60%', alt: x('The office team together, most of them in white', 'Tim kantor berfoto bersama, kebanyakan berbaju putih') },
  visit: { photo: 'me-field-1', focus: '50% 70%', alt: x('With the team at a phone credit counter', 'Bersama tim di konter pulsa') },
  ride: { photo: 'me-ride-2', focus: '50% 92%', alt: x('Motorbikes on a road in the fog', 'Motor di jalan berkabut') },
  camera: { photo: 'me-photo-3', focus: '50% 62%', alt: x('A film camera in Tokyo', 'Kamera film di Tokyo') },
}

export const approach = [
  { title: 'Understand Business & User Problems', text: 'The old home had 13 icons on one page. Outlets were often unsure which one to pick.' },
  { title: 'Research & Define Experience', text: 'I sketch what has to come first: the balance, then the two tabs, then the products.' },
  { title: 'Design Scalable Solution', text: 'I settle the structure before the color, icons and real content go in.' },
  { title: 'Collaborate & Iterate', text: 'Developers get the sizes and spacing, and we go through the screen together.' },
  { title: 'Validate & Improve', text: 'I go back to the people who use it, see what is still unclear, and fix that.' },
]

// name in the list, short result, sentence under the picture
export const selected = [
  { id: 'mykisel-redesign', name: 'MyKisel', short: 'About 20% more active users', image: 'mykisel-cover',
    text: 'Most members only opened the app for the yearly profit share. I asked 50 employees what they needed and redesigned it around that. Active users went up by about 20%.' },
  { id: 'coopin-ecosystem', name: 'CoopIn', short: '3 cooperatives on one platform', image: 'coopin-cover',
    text: 'Cooperative staff kept everything in spreadsheets, often twice. Now three cooperatives share one system, and members check their savings on their phone.' },
  { id: 'bayaraja', name: 'BayarAja', short: 'More products that outlets can find and sell', image: 'bayaraja-cover',
    text: 'Outlets kept buying the same product, because the rest was hard to find. I gave digital products their own tab, so they can see what else they can sell.' },
  { id: 'rakit-ecosystem', name: 'Rakit Ecosystem', short: 'Build it once, use it again', image: 'rakit-cover',
    text: 'Every new app meant building the same features again. I designed modules that can be reused, and the HR one already runs in four apps. 1st place, Kisel Innovation Award 2024.' },
  { id: 'bayaraja-household', name: 'BayarAja Household', short: 'Field teams that don’t wait for each other', image: 'household-hero',
    text: 'IndiHome field teams had to wait for data from another team before they could start. Now each of them sees their own tasks in the same system.' },
  { id: 'mobile-lithium-backup-power', name: 'Mobile Lithium Backup Power', short: 'Backup power where a car can’t go', image: 'mlbp-wide',
    text: 'The generator car often can’t enter the alley where a cell tower stands. I talked to five technicians, then designed an electric trike that can.' },
  { id: 'e-tricycle', name: 'E-Tricycle', short: 'Pedaling instead of pushing a cart', image: 'trike-wide',
    text: 'Waste collectors in Surabaya push a handcart from door to door. I designed a tricycle they can pedal, with a small motor to help. 3rd place, BDI Surabaya 2023.' },
]

export const axes = ['Product', 'UX Research', 'UI and systems', 'Delivery', 'Domains']
export const axisTotals = [6, 6, 6, 4, 7]
export const radar = [
  { name: 'CoopIn', used: [5, 4, 5, 4, 6] },
  { name: 'BayarAja', used: [2, 5, 3, 4, 2] },
  { name: 'MyKisel', used: [3, 4, 5, 3, 4] },
]

export const skills = [
  ['Product', ['Product Design', 'Requirement Writing', 'PRD', 'System Analysis', 'Roadmap Prioritization', 'Product Metrics']],
  ['UX Research', ['User Research', 'User Interviews', 'Field Observation', 'Usability Testing', 'User Flow', 'Information Architecture']],
  ['UI and Design Systems', ['UI Design', 'Wireframing', 'Prototyping', 'Design Systems', 'Design Tokens', 'Component Library']],
  ['Delivery', ['Design Handoff', 'Stakeholder Management', 'Cross Functional Collaboration', 'Client Presentation']],
  ['Tools', 'tools'],
  ['Domains', ['Fintech', 'Digital Payments', 'POS', 'Cooperatives', 'HRIS', 'E-Commerce', 'Procurement']],
]

// logo, name, what I use it for
export const tools = [
  ['figma', 'Figma', x('UI and prototypes', 'UI dan prototipe')],
  ['miro', 'Miro', x('Flows and ideas', 'Alur dan ide')],
  ['notion', 'Notion', x('Notes and docs', 'Dokumentasi')],
  ['illustrator', 'Illustrator', x('Icons and vectors', 'Ikon dan vektor')],
  ['photoshop', 'Photoshop', x('Photo editing', 'Edit foto')],
  ['fusion', 'Fusion 360', x('3D models', 'Model 3D')],
  ['analytics', 'Google Analytics', x('Product usage', 'Pemakaian produk')],
  ['sheets', 'Google Sheets', x('Working with data', 'Olah data')],
  ['sql', 'MySQL', x('Basic queries', 'Query dasar')],
  ['claude', 'Claude Code', x('Automation', 'Otomatisasi')],
]

export const footerText = 'Product Designer in South Jakarta. Products for fintech, cooperatives, HR, field operations and industrial design, from the first interview until they are built.'
