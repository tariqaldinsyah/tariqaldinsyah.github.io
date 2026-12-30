import { x } from './campus'

export const CV = '/tariq-cv.pdf'
export const EMAIL = 'aldinsyah1610@gmail.com'

export const contacts = [
  ['Mail', `mailto:${EMAIL}`],
  ['Phone', 'tel:+62811922857'],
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
]

export const heroMetrics = [
  ['66', 'products designed'],
  ['12,000+', 'members and employees'],
  ['70+', 'research participants'],
  ['1st place', 'Kisel Innovation Award'],
]

export const about = [
  x('I’m a product designer in South Jakarta. I design web and mobile products for fintech, cooperatives, HR and field operations, from research and requirements to developer handoff.',
    'Saya product designer di Jakarta Selatan. Saya mendesain produk web dan mobile untuk fintech, koperasi, HR, dan operasional lapangan, dari riset sampai handoff ke developer.'),
  x('My background is industrial product design, so I pay attention to how a product is made and used, not only how it looks. I usually start by talking to users and watching how they work.',
    'Latar belakang saya desain produk industri, jadi saya terbiasa memperhatikan cara produk dibuat dan dipakai. Saya biasanya mulai dari wawancara dan observasi pengguna.'),
  x('Products need to make an impact, so designers should know how a business is run. That is why I’m taking a Master of Management. I also take photos and ride motorbikes.',
    'Produk harus berdampak, jadi desainer perlu paham cara bisnis dikelola. Itu alasan saya mengambil S2 Manajemen. Di luar kerja, saya suka fotografi dan motoran.'),
]

export const education = [
  ['2007 - 2013', 'Primary School', 'SD Islam Al-Hanief'],
  ['2013 - 2016', 'Secondary School', 'Sekolah Victory Plus'],
  ['2016 - 2018', 'High School', 'International Islamic High School (IIHS)'],
  ['2018 - 2024', 'Bachelor of Industrial Product Design', 'Institut Teknologi Sepuluh Nopember'],
  ['2024 - 2025', 'Visual & UI/UX Design Bootcamp', 'Purwadhika Digital Technology School'],
  ['2025 - 2027', 'Master of Management', 'Telkom University'],
]

export const achievements = [
  ['Kisel Group', '2024', '1st Place', 'Kisel Innovation Award 2024', 'Rakit Ecosystem'],
  ['Huawei Indonesia', '2023', 'Certificate of Appreciation', 'New Product', 'PEDATI, Enhance Network Operation Management'],
  ['BDI Surabaya', '2023', '3rd Place', 'Kompetisi Desain Inovasi Produk Solutif', 'Tricycle Pengangkut Sampah'],
  ['BDI Surabaya', '2023', '5th Place', 'Kompetisi Desain Inovasi Produk Solutif', 'Mobile Lithium Backup Power'],
]

export const workflow = [
  ['goals', 'Goals & Objectives'], ['research', 'Research'], ['wireframe', 'Wireframe'],
  ['prototyping', 'Prototyping'], ['finalize', 'Finalize Design'],
]

export const approach = [
  { art: ['lamp', 91], title: 'Understand Business & User Problems', text: 'Interviewed 50 Telkomsel employees before the MyKisel redesign, and observed 20 to 30 cooperatives and MSMEs before scoping BayarAja POS.', tags: ['Stakeholder Alignment', 'Problem Discovery', 'Business Goals', 'User Needs'] },
  { art: ['ruler', 118], title: 'Research & Define Experience', text: 'Wrote the CoopIn requirements from scratch as system analyst, covering savings, loans and membership for 3 cooperatives.', tags: ['User Flow', 'Information Architecture', 'UX Mapping', 'System Thinking'] },
  { art: ['compass', 67], title: 'Design Scalable Solution', text: 'Designed Rakit as reusable modules. One HR module now runs in 4 apps: Marissa, iFMC, Harmony and Kamila.', tags: ['Wireframing', 'Design Systems', 'Modular UI', 'Scalability'] },
  { art: ['grid', 100], title: 'Collaborate & Iterate', text: 'Worked with 12 developers on CoopIn across back end, front end, database and infra, while I handled analysis and design.', tags: ['Cross Functional Collaboration', 'Iteration', 'Product Discussion', 'Design Handoff'] },
  { art: ['circle', 106], title: 'Validate & Improve', text: 'Tracked active users after the MyKisel release: up 20% in 3 months. Tested BayarAja SF in the field and surveyed outlets.', tags: ['Feedback Loop', 'Usability Improvement', 'User Experience Optimization'] },
]

// name in the list, short result, sentence under the picture
export const selected = [
  { id: 'coopin-ecosystem', name: 'CoopIn', short: '3 cooperatives on one platform', image: 'coopin-cover',
    text: 'Brought 3 cooperatives and 7,000+ members onto one platform by writing the requirements and designing web and mobile.' },
  { id: 'bayaraja', name: 'BayarAja', short: '9 to 14 digital products', image: 'bayaraja-cover',
    text: 'Expanded the catalog from 9 to 14 digital products by redesigning the B2B app outlets across Indonesia use to resell pulsa, PLN and more.' },
  { id: 'bayaraja-household', name: 'BayarAja Household', short: '4 admin websites, 1 app', image: 'household-hero',
    text: 'Designed one connected system for IndiHome field work: 4 admin websites and 1 mobile app for 4 roles, from the first order to the refurbished device.' },
  { id: 'mykisel-redesign', name: 'MyKisel', short: '20% more active users', image: 'mykisel-cover',
    text: 'Grew active users 20% in 3 months by interviewing 50 employees and redesigning the whole app in 2 months.' },
  { id: 'rakit-ecosystem', name: 'Rakit Ecosystem', short: '1 HR module, 4 apps', image: 'rakit-cover',
    text: 'Built reusable modules for HR, payments and cooperatives, so one HR module now runs in 4 apps. 1st place, Kisel Innovation Award 2024.' },
  { id: 'mobile-lithium-backup-power', name: 'Mobile Lithium Backup Power', short: 'A working vehicle in 17 stages', image: 'mlbp-wide',
    text: 'Designed an electric cargo trike that brings backup power to cell towers in narrow alleys, from 5 technician interviews to a working vehicle in 17 stages.' },
  { id: 'e-tricycle', name: 'E-Tricycle', short: '200 kg of waste per trip', image: 'trike-wide',
    text: 'Designed a cargo tricycle that carries 200 kg of waste through streets 1.5 m wide. 3rd place, BDI Surabaya 2023.' },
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
  ['UI and Design Systems', ['Figma', 'Wireframing', 'Prototyping', 'Design Systems', 'Design Tokens', 'Component Library']],
  ['Delivery', ['Design Handoff', 'Stakeholder Management', 'Cross Functional Collaboration', 'Client Presentation']],
  ['Data and Tools', ['Google Analytics', 'SQL (basic)', 'Google Sheets', 'Miro', 'Notion', 'Claude Code']],
  ['Domains', ['Fintech', 'Digital Payments', 'POS', 'Cooperatives', 'HRIS', 'E-Commerce', 'Procurement']],
]

export const footerText = 'Product Designer in South Jakarta. Product designs for fintech, cooperatives, HR, field operations and industrial design, from requirement writing to design handoff.'
