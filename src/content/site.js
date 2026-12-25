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
  ['dribbble', 'Dribbble', 'Tariq Aldinsyah', 'https://dribbble.com/tariqaldinsyah'],
  ['threads', 'Threads', '@tariqaldinsyah', url.Threads],
  ['mail', 'Email', EMAIL, url.Mail],
  ['in', 'LinkedIn', 'Tariq Aldinsyah', url.LinkedIn],
  ['behance', 'Behance', 'Tariq Aldinsyah', url.Behance],
  ['tiktok', 'TikTok', 'Tariq Aldinsyah', url.TikTok],
  ['phone-box-g', 'Phone', '+62 811 922 857', url.Phone],
]

export const heroMetrics = [
  ['65', 'products designed, from fintech to electric vehicles'],
  ['12,000+', 'members and employees served by the products I designed'],
  ['70+', 'people and businesses interviewed or observed before I designed'],
  ['1st place', 'at the Kisel Innovation Award 2024'],
]

export const about = [
  'I’m a Product Designer with 28 months at Kisel Group, the business group of the Telkomsel cooperative. I have delivered 65 product designs: 37 websites, 24 mobile apps and 4 other projects. 62 of them were made at Kisel, across fintech, cooperatives, HR and field operations.',
  'My work starts before the screens. I interviewed 50 Telkomsel employees before redesigning MyKisel, observed 20 to 30 cooperatives and MSMEs before designing BayarAja POS, and wrote the CoopIn requirements myself as its system analyst.',
  'I’m finishing a Master of Management at Telkom University, expected in early 2027. My thesis studies CoopIn and how a digital ecosystem can give fair value to every party in it.',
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

export const built = [
  ['3', 'Turned a one-client app into a platform for 3 cooperatives', 'By writing the requirements from scratch and designing shared savings, loans and membership modules with 11 engineers.', 'CoopIn', 'coopin-ecosystem'],
  ['20%', 'Grew active users by 20% in 3 months', 'By interviewing 50 employees, redesigning the whole app, and replacing a carpooling feature nobody used with cafeteria orders and member transfers.', 'MyKisel', 'mykisel-redesign'],
  ['4', 'Designed one HR module that 4 companies in the group use', 'By building it once as a reusable module, so each company gets its own app without starting from zero.', 'Rakit', 'rakit-ecosystem'],
  ['7,000+', 'Gave 7,000+ employees one place to ask for IT help', 'By replacing manual requests in 6 subsidiaries with a help desk. Resolution time can now be measured.', 'Dira', 'dira-helpdesk'],
  ['1 month', 'Took a cashier app from zero to release in 1 month', 'By scoping it from visits to 20 to 30 cooperatives and small businesses. Kisel’s own supermarket runs on it.', 'BayarAja POS', 'bayaraja-pos'],
  ['9 to 14', 'Redesigned the app that outlets across Indonesia sell with', 'By expanding the catalog from 9 to 14 digital products and keeping every purchase to 4 screens.', 'BayarAja', 'bayaraja'],
]

export const workflow = [
  ['goals', 'Goals & Objectives'], ['research', 'Research'], ['wireframe', 'Wireframe'],
  ['prototyping', 'Prototyping'], ['finalize', 'Finalize Design'],
]

export const approach = [
  { art: ['lamp', 91], title: 'Understand Business & User Problems', text: 'Interviewed 50 Telkomsel employees before the MyKisel redesign, and observed 20 to 30 cooperatives and MSMEs before scoping BayarAja POS.', tags: ['Stakeholder Alignment', 'Problem Discovery', 'Business Goals', 'User Needs'] },
  { art: ['ruler', 118], title: 'Research & Define Experience', text: 'Wrote the CoopIn requirements from scratch as system analyst, covering savings, loans and membership for 3 cooperatives.', tags: ['User Flow', 'Information Architecture', 'UX Mapping', 'System Thinking'] },
  { art: ['compass', 67], title: 'Design Scalable Solution', text: 'Designed Rakit as reusable modules. One HR module now runs in 4 apps: Marissa, iFMC, Harmony and Kamila.', tags: ['Wireframing', 'Design Systems', 'Modular UI', 'Scalability'] },
  { art: ['grid', 100], title: 'Collaborate & Iterate', text: 'Worked in a 12-person team on CoopIn: 11 people across back end, front end, database and infra, plus me on analysis and design.', tags: ['Cross Functional Collaboration', 'Iteration', 'Product Discussion', 'Design Handoff'] },
  { art: ['circle', 106], title: 'Validate & Improve', text: 'Tracked active users after the MyKisel release: up 20% in 3 months. Tested BayarAja SF in the field and surveyed outlets.', tags: ['Feedback Loop', 'Usability Improvement', 'User Experience Optimization'] },
]

export const highlights = [
  ['65', 'flag', 'Product Designs'], ['37', 'laptop', 'Websites'], ['24', 'mobile', 'Mobile Apps'], ['4', 'star', 'Other Projects'],
]

export const selected = [
  { id: 'coopin-ecosystem', name: 'CoopIn', text: 'Brought 3 cooperatives and 7,000+ members onto one platform by writing the requirements and designing web and mobile.',
    images: [[366, 'coopin-screens', 'CoopIn member app: meetings, e-learning, marketplace and home screens'], [284, 'coopin-phone', 'CoopIn member app home with balance and savings'], [467, 'coopin-monitor', 'CoopIn admin dashboard with members and savings']] },
  { id: 'bayaraja', name: 'BayarAja', text: 'Expanded the catalog from 9 to 14 digital products by redesigning the B2B app outlets across Indonesia use to resell pulsa, PLN and more.',
    images: [[366, 'bayaraja-sf', 'BayarAja Sales Force app held in a hand', { left: '9.02%', top: '8%', width: '81.97%' }], [284, 'bayaraja-app', 'BayarAja outlet app home', 'cover'], [467, 'bayaraja-screens', 'Several BayarAja app screens side by side', 'cover']] },
  { id: 'mykisel-redesign', name: 'MyKisel', text: 'Grew active users 20% in 3 months by interviewing 50 employees and redesigning the whole app in 2 months.',
    images: [[366, 'mykisel-app', 'MyKisel app home', { left: '24.59%', top: '6.85%', width: '50.98%' }], [467, 'mykisel-compare-s', 'Old MyKisel home next to the new one', 'cover'], [284, 'mykisel-icon', 'MyKisel app icon on a phone', 'cover']] },
  { id: 'rakit-ecosystem', name: 'Rakit Ecosystem', text: 'Built reusable modules for HR, payments and cooperatives, so one HR module now runs in 4 apps. 1st place, Kisel Innovation Award 2024.',
    images: [[284, 'rakit-cover', 'Rakit logo mark on yellow', 'cover'], [467, 'rakit-apps', 'Four Rakit apps drawn as wireframes', 'cover'], [366, 'rakit-raft', 'Six loose blocks joined into one structure', 'cover']] },
  { id: 'mobile-lithium-backup-power', name: 'Mobile Lithium Backup Power', text: 'Designed an electric cargo trike that brings backup power to cell towers in narrow alleys, from 5 technician interviews to a working vehicle in 17 stages.',
    images: [[366, 'mlbp-open', 'Trike from behind with the battery doors open', 'cover'], [284, 'mlbp-exploded', 'Trike taken apart into box, battery rack and frame', 'cover'], [467, 'mlbp-hero', 'Red and white electric cargo trike', 'cover']] },
  { id: 'e-tricycle', name: 'E-Tricycle', text: 'Designed a cargo tricycle that carries 200 kg of waste through streets 1.5 m wide. 3rd place, BDI Surabaya 2023.',
    images: [[467, 'trike-hero', 'Cargo tricycle with a black and orange box holding waste bags', 'cover'], [284, 'trike-tilt', 'Tricycle with the cargo box tipped forward', 'cover'], [366, 'trike-rider', 'Side view with a rider figure', 'cover']] },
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

export const footerText = 'Product Designer in South Jakarta. 65 product designs across fintech, cooperatives, HR, field operations and industrial design, from requirement writing to design handoff.'
