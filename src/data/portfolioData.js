const BASE = import.meta.env.BASE_URL || './';

export const PERSONAL_INFO = {
  fullName: 'Leang Piseth',
  role: 'Junior Web Developer',
  status: 'Available for Junior Web Developer & Internship roles',
  location: 'Phnom Penh, Cambodia',
  email: 'pisethleang6@gmail.com',
  phone: '+855 88 273 7702',
  cvUrl: `${BASE}cv/Leang_Piseth_CV.pdf`,
  github: 'https://github.com/Piseth-007',
  githubHandle: 'github.com/Piseth-007',
  linkedin: 'https://www.linkedin.com/in/piseth-leang',
  linkedinHandle: 'linkedin.com/in/piseth-leang',
  shortIntro:
    'I build clean, responsive web applications and practical user interfaces using React, Vue.js, Tailwind CSS, and Laravel.',
  aboutBio: [
    'I am a Junior Web Developer and third-year Information Technology Engineering student at the Royal University of Phnom Penh (RUPP). I focus on turning practical ideas into fast, intuitive websites and web applications.',
    'From responsive React and Vue.js frontends to structured PHP/Laravel APIs and MySQL databases, I care about readable code, clear layouts, and shipping reliable features.',
  ],
  education: {
    degree: 'B.Eng. in Information Technology Engineering (Year 3)',
    school: 'Royal University of Phnom Penh (RUPP)',
    period: '2024 — Present',
  },
};

export const SKILL_GROUPS = [
  {
    category: 'Frontend',
    items: ['React', 'Vue.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Backend & APIs',
    items: ['PHP', 'Laravel', 'Node.js', 'REST APIs', 'Laravel Sanctum', 'OAuth 2.0'],
  },
  {
    category: 'Database & Tools',
    items: ['MySQL', 'PostgreSQL', 'Firebase', 'Git', 'GitHub', 'Postman', 'Vercel', 'Render'],
  },
];

export const EXPERIENCE = [
  {
    period: '2026',
    role: 'Frontend Development Intern',
    organization: 'KRU IT Solution · Phnom Penh',
    summary:
      'Designed and built a responsive Point-of-Sale (POS) admin dashboard, integrating live REST APIs with clean data tables and loading states.',
    highlights: [
      'Built responsive POS admin screens with React and Tailwind CSS.',
      'Shipped Botaniq, a decoupled React + Laravel skincare e-commerce storefront.',
    ],
  },
  {
    period: '2026',
    role: 'Web Development Training & Top Achiever (#1)',
    organization: 'ETEC Center · Phnom Penh',
    summary:
      'Completed intensive full-stack coursework in Vue.js, PHP, Laravel, and MySQL, earning the #1 Top Achiever award for capstone project delivery.',
    highlights: [
      'Awarded Top Achiever (#1) for web application architecture and presentation.',
      'Built a decoupled University Registration portal with Vue.js and a PHP REST API.',
    ],
  },
  {
    period: '2024 — Present',
    role: 'B.Eng. in Information Technology Engineering',
    organization: 'Royal University of Phnom Penh (RUPP)',
    summary:
      'Third-year undergraduate focusing on software engineering, relational databases, web technologies, and data structures.',
    highlights: [
      'Developed and deployed RoomKhmer and KhmerStay for local student and travel use cases.',
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'botaniq',
    title: 'Botaniq',
    subtitle: 'Skincare E-Commerce Web App',
    image: `${BASE}projects/botaniq.png`,
    description:
      'Full-stack skincare storefront with English/Khmer localization, cart & wishlist drawers, Bakong KHQR checkout, Google sign-in, and Telegram order alerts.',
    stack: ['React', 'Laravel', 'MySQL', 'Tailwind CSS', 'Bakong KHQR'],
    demo: 'https://botaniq-frontend-ljm5.onrender.com',
    github: 'https://github.com/Piseth-007/FullStack-E-commerce',
  },
  {
    id: 'khmerstay',
    title: 'KhmerStay',
    subtitle: 'Cambodia Hotel Booking Website',
    image: `${BASE}projects/khmer-stay.jpg`,
    description:
      'Boutique hotel and destination discovery site featuring multi-field stay search, curated room browsing, and live Siem Reap weather updates.',
    stack: ['Vue.js', 'Tailwind CSS', 'JavaScript', 'Vercel'],
    demo: 'https://hotel-booking-vue-nine.vercel.app/',
    github: 'https://github.com/Piseth-007/Hotel-Booking-Vue',
  },
  {
    id: 'roomkhmer',
    title: 'RoomKhmer',
    subtitle: 'Phnom Penh Student Room Finder',
    image: `${BASE}projects/room-khmer.jpg`,
    description:
      'Khmer and English rental finder helping students and workers filter affordable rooms by neighborhood, budget, and amenities across Phnom Penh.',
    stack: ['React', 'Firebase', 'Tailwind CSS', 'Vercel'],
    demo: 'https://room-khmer.vercel.app/',
    github: 'https://github.com/Piseth-007/RoomKhmer',
  },
];

export const MORE_PROJECTS = [
  {
    id: 'university-registration',
    title: 'University Registration System',
    description:
      'Decoupled student enrollment portal managing department selection and registration status across a Vue.js client and PHP REST API.',
    stack: ['Vue.js', 'PHP', 'REST API', 'MySQL'],
    github: 'https://github.com/Piseth-007/University_Registration_Frontend',
    secondaryGithub: 'https://github.com/Piseth-007/University_RegistrationApi',
    secondaryGithubLabel: 'API Repo',
  },
  {
    id: 'inventory-stock',
    title: 'Inventory Stock & Solis Skin',
    description:
      'Session-authenticated stock tracking dashboard in PHP & MySQL paired with a normalized e-commerce database schema.',
    stack: ['PHP', 'MySQL', 'Tailwind CSS', 'jQuery'],
    github: 'https://github.com/Piseth-007/Inventory-stock-PHP',
    secondaryGithub: 'https://github.com/Piseth-007/Solis-Skin',
    secondaryGithubLabel: 'Schema Repo',
  },
];

export const CERTIFICATES = [
  {
    id: 'cert-internship',
    title: 'Frontend Development Internship',
    issuer: 'KRU IT Solution',
    date: 'Jul 2026',
    image: `${BASE}certificates/cert-kru-internship.jpg`,
  },
  {
    id: 'cert-top-achiever',
    title: 'Top Achiever Award (#1 Project)',
    issuer: 'ETEC Center',
    date: '2026',
    image: `${BASE}certificates/cert-top-achiever.jpg`,
  },
  {
    id: 'cert-laravel',
    title: 'PHP, Laravel, MySQL & REST API',
    issuer: 'ETEC Center',
    date: 'Sep 2026',
    image: `${BASE}certificates/cert-etec-laravel.jpg`,
  },
  {
    id: 'cert-vuejs',
    title: 'Frontend Web & Vue.js Course',
    issuer: 'ETEC Center',
    date: 'May 2026',
    image: `${BASE}certificates/cert-etec-vuejs.jpg`,
  },
];
