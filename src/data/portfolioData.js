const BASE = import.meta.env.BASE_URL || './';

export const PERSONAL_INFO = {
  id: 'DEVELOPER_007',
  firstName: 'LEANG',
  lastName: 'PISETH',
  fullName: 'Leang Piseth',
  brandMark: 'PISETH.',
  role: 'WEB DEVELOPER',
  levelLabel: 'JUNIOR WEB DEVELOPER',
  status: 'OPEN TO WORK & INTERNSHIPS',
  location: 'PHNOM PENH, CAMBODIA',
  coordinates: '11.5564° N / 104.9282° E',
  timezone: 'ICT (UTC+07:00)',
  email: 'pisethleang6@gmail.com',
  phone: '+855 882737702',
  cvUrl: `${BASE}cv/Leang_Piseth_CV.pdf`,
  github: 'https://github.com/Piseth-007',
  githubHandle: 'github.com/Piseth-007',
  linkedin: 'https://www.linkedin.com/in/piseth-leang',
  linkedinHandle: 'linkedin.com/in/piseth-leang',
  shortIntro:
    'Junior Web Developer & Year 3 Information Technology Engineering student at RUPP focused on building clean, responsive web applications.',
  aboutHeadline: 'CRAFTING CLEAN, RESPONSIVE WEB APPLICATIONS & PRACTICAL DIGITAL EXPERIENCES.',
  aboutBio: [
    'I am Leang Piseth, a Junior Web Developer and third-year Information Technology Engineering student at the Royal University of Phnom Penh (RUPP). I love turning ideas into clean, user-friendly websites and web applications, and I learn fastest by building and shipping real projects.',
    'My work focuses on responsive frontend interfaces with React, Vue.js, and Tailwind CSS alongside structured PHP/Laravel REST APIs and MySQL databases—writing readable, maintainable code that solves real everyday needs.',
  ],
  stats: [
    { label: 'PROJECTS', value: 10, suffix: '+', code: 'PRJ_INDEX' },
    { label: 'TECHNOLOGIES', value: 14, suffix: '+', code: 'SYS_STACK' },
    { label: 'CERTIFICATES', value: 4, suffix: '0', isZeroPadded: true, code: 'VER_CRED' },
  ],
};

export const SPECIALTIES = [
  {
    index: '01',
    code: 'WEB // FRONTEND UI',
    title: 'Responsive Frontend Development',
    description:
      'Clean, mobile-friendly user interfaces built with HTML5, CSS3, JavaScript, React, Vue.js, and Tailwind CSS—focused on layout clarity and smooth interactions.',
    stack: ['HTML5 & CSS3', 'JavaScript ES6+', 'React', 'Vue.js', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    index: '02',
    code: 'WEB // BACKEND & API',
    title: 'REST APIs & Server Logic',
    description:
      'Practical backend web development using PHP, Laravel, and Node.js—implementing authentication, CRUD workflows, and clean JSON REST APIs for frontend clients.',
    stack: ['PHP', 'Laravel', 'Node.js', 'REST APIs', 'Sanctum Auth', 'Google OAuth'],
  },
  {
    index: '03',
    code: 'WEB // DATABASE',
    title: 'Relational Databases & Storage',
    description:
      'Designing structured MySQL and PostgreSQL tables for users, products, bookings, and stock tracking, along with Firebase and Cloudinary media integration.',
    stack: ['MySQL', 'PostgreSQL', 'Firebase', 'Cloudinary', 'Bakong KHQR'],
  },
  {
    index: '04',
    code: 'WEB // WORKFLOW',
    title: 'Admin Dashboards & Collaboration',
    description:
      'Building data-driven admin dashboards, POS management screens, and collaborative web projects using Git, GitHub, Postman, and cloud hosting.',
    stack: ['Admin Dashboards', 'Git & GitHub', 'Postman', 'VS Code', 'Vercel & Render'],
  },
];

export const JOURNEY_MILESTONES = [
  {
    year: '2026',
    phase: 'PHASE_04 // INTERNSHIP EXPERIENCE',
    title: 'Frontend Development Intern — POS Admin Dashboard',
    organization: 'KRU IT Solution · Phnom Penh',
    summary:
      'Gained hands-on industry experience designing and building a responsive admin dashboard for a POS system while integrating live REST APIs.',
    highlights: [
      'Designed and built a clean, responsive admin dashboard interface for a Point-of-Sale (POS) system.',
      'Fetched and rendered live data from REST APIs with clear loading states and user-friendly layouts.',
      'Deployed Botaniq—a modern skincare e-commerce web project built with React, Vite, and a Laravel API.',
    ],
    tags: ['React', 'POS Dashboard', 'REST APIs', 'Tailwind CSS', 'Frontend UI'],
  },
  {
    year: '2026',
    phase: 'PHASE_03 // WEB TRAINING & HONORS',
    title: 'Web Development Courses & Top Achiever Award',
    organization: 'ETEC Center · Phnom Penh',
    summary:
      'Completed structured frontend (Vue.js) and backend (PHP, Laravel, MySQL) web development courses, earning the Top Achiever award for project coursework.',
    highlights: [
      'Received the Top Achiever award (2026) for dedication and quality in web project coursework.',
      'Built a University Registration web project connecting a Vue.js frontend with a PHP REST API.',
      'Practiced MVC patterns, database relationships, authentication, and API testing with Postman.',
    ],
    tags: ['Vue.js', 'PHP', 'Laravel', 'MySQL', 'REST API'],
  },
  {
    year: '2025',
    phase: 'PHASE_02 // PERSONAL WEB PROJECTS',
    title: 'Building & Deploying Practical Web Apps',
    organization: 'Royal University of Phnom Penh (RUPP) · Year 3 ITE',
    summary:
      'Progressed into third-year Information Technology Engineering studies while building practical web projects to sharpen frontend and database skills.',
    highlights: [
      'Built RoomKhmer (React + Firebase) to help students and workers search for rental rooms in Phnom Penh.',
      'Created KhmerStay (Vue.js + Tailwind CSS), a responsive Cambodia-inspired hotel booking website on Vercel.',
      'Developed Inventory Stock (PHP + MySQL) and Solis Skin database schemas to practice CRUD and auth flows.',
    ],
    tags: ['React', 'Vue.js', 'Firebase', 'PHP & MySQL', 'Vercel'],
  },
  {
    year: '2024',
    phase: 'PHASE_01 // UNIVERSITY FOUNDATION',
    title: 'B.Eng. in Information Technology Engineering',
    organization: 'Royal University of Phnom Penh (RUPP)',
    summary:
      'Started my degree in Information Technology Engineering, learning core programming, web fundamentals, algorithms, and database basics.',
    highlights: [
      'Learned core HTML, CSS, JavaScript, C/C++, and foundational web design principles.',
      'Started using Git and GitHub to manage source code and share web projects publicly.',
    ],
    tags: ['IT Engineering', 'HTML / CSS', 'JavaScript', 'Git & GitHub'],
  },
];

export const PROJECTS = [
  {
    id: 'PRJ-01',
    index: '01',
    title: 'Botaniq — Skincare E-Commerce Website',
    category: 'LIVE E-COMMERCE WEB APP',
    filterGroup: 'COMMERCE',
    year: '2026',
    isLiveFeatured: true,
    image: `${BASE}projects/botaniq.png`,
    subtitle:
      'Modern botanical skincare online store built with React, Vite, Tailwind CSS, and a Laravel REST API.',
    description:
      'A decoupled skincare e-commerce web application featuring a clean editorial storefront (bilingual English/Khmer support, product filtering, cart & wishlist drawers, printable order receipts) connected to a Laravel Sanctum API with Google sign-in, Bakong KHQR checkout, Cloudinary images, and Telegram order notifications.',
    metrics: [
      { label: 'CHECKOUT', value: 'Bakong KHQR & ABA' },
      { label: 'WEB STACK', value: 'React + Laravel API' },
      { label: 'FEATURES', value: 'EN/KH & Admin UI' },
    ],
    stack: [
      'React',
      'Vite',
      'Laravel',
      'MySQL',
      'Tailwind CSS',
      'Framer Motion',
      'Bakong KHQR',
    ],
    github: 'https://github.com/Piseth-007/FullStack-E-commerce',
    demo: 'https://botaniq-frontend-ljm5.onrender.com',
    blueprintType: 'botaniq',
    architectureNotes:
      'Connects a responsive React + Vite frontend with a Laravel REST API using Sanctum token authentication, Cloudinary image hosting, and Telegram Bot order alerts.',
  },
  {
    id: 'PRJ-02',
    index: '02',
    title: 'University Registration Web System',
    category: 'ACADEMIC WEB PROJECT',
    filterGroup: 'WEB SYSTEMS',
    year: '2026',
    subtitle:
      'Student registration web portal built with a Vue.js frontend and a PHP REST API.',
    description:
      'A web-based student registration project created to practice decoupled frontend and backend workflows. Students and administrators can manage enrollment records, department choices, and registration statuses across a Vue.js client app and a PHP backend API.',
    metrics: [
      { label: 'FRONTEND', value: 'Vue.js Web App' },
      { label: 'BACKEND', value: 'PHP REST API' },
      { label: 'WORKFLOW', value: 'Student Enrollment' },
    ],
    stack: ['Vue.js', 'PHP', 'REST API', 'MySQL', 'JavaScript', 'Tailwind CSS'],
    github: 'https://github.com/Piseth-007/University_Registration_Frontend',
    secondaryGithub: 'https://github.com/Piseth-007/University_RegistrationApi',
    secondaryGithubLabel: 'API REPO',
    demo: null,
    blueprintType: 'admission',
    architectureNotes:
      'Organized into two clean repositories—University_Registration_Frontend (Vue.js) and University_RegistrationApi (PHP)—communicating via JSON endpoints.',
  },
  {
    id: 'PRJ-03',
    index: '03',
    title: 'KhmerStay — Hotel Booking Website',
    category: 'HOSPITALITY WEBSITE',
    filterGroup: 'HOSPITALITY',
    year: '2026',
    isLiveFeatured: true,
    image: `${BASE}projects/khmer-stay.jpg`,
    subtitle:
      'Cambodia-inspired luxury stays & authentic Khmer travel booking website deployed on Vercel.',
    description:
      'Curated luxury stays and authentic Khmer travel experiences built with Vue.js and Tailwind CSS. Features an atmospheric Angkor Wat hero showcase, multi-field destination/date/guest search bar, Siem Reap live weather widget, and responsive stay browsing.',
    metrics: [
      { label: 'HOSTING', value: 'Live on Vercel' },
      { label: 'FRONTEND', value: 'Vue.js + Tailwind' },
      { label: 'EXPERIENCE', value: 'Destinations & Stays' },
    ],
    stack: ['Vue.js', 'Tailwind CSS', 'JavaScript', 'Responsive Design', 'Vercel'],
    github: 'https://github.com/Piseth-007/Hotel-Booking-Vue',
    demo: 'https://hotel-booking-vue-nine.vercel.app/',
    blueprintType: 'hotel',
    architectureNotes:
      'Built with reusable Vue.js components and Tailwind CSS utility classes for smooth destination discovery and stay booking across desktop, tablet, and mobile screens.',
  },
  {
    id: 'PRJ-04',
    index: '04',
    title: 'RoomKhmer — Phnom Penh Room Finder',
    category: 'RENTAL LISTING WEB APP',
    filterGroup: 'HOSPITALITY',
    year: '2026',
    isLiveFeatured: true,
    image: `${BASE}projects/room-khmer.jpg`,
    subtitle:
      'Khmer-first room rental platform helping university students and workers find rooms in Phnom Penh.',
    description:
      'A localized Khmer & English room-finding platform designed to help students and workers discover affordable rentals near universities and workplaces across Tuol Kork, Sen Sok, and 20+ Phnom Penh neighborhoods—with quick amenity filters (Under $150, Student Rooms, WiFi, A/C) backed by React and Firebase.',
    metrics: [
      { label: 'INTERFACE', value: 'Khmer & English UI' },
      { label: 'COVERAGE', value: '20+ PNH Locations' },
      { label: 'STATUS', value: 'Live on Vercel' },
    ],
    stack: ['React', 'Firebase', 'JavaScript', 'Tailwind CSS', 'Khmer UI', 'Vercel'],
    github: 'https://github.com/Piseth-007/RoomKhmer',
    demo: 'https://room-khmer.vercel.app/',
    blueprintType: 'roomkhmer',
    architectureNotes:
      'Combines Khmer typography, district search (Tuol Kork, Sen Sok), quick budget/amenity chips, and Firebase services to connect students with affordable rooms.',
  },
  {
    id: 'PRJ-05',
    index: '05',
    title: 'Inventory Stock & Solis Skin Projects',
    category: 'DASHBOARD & DATABASE',
    filterGroup: 'WEB SYSTEMS',
    year: '2026',
    subtitle:
      'PHP & MySQL inventory management dashboard and relational e-commerce database design.',
    description:
      'An inventory management dashboard featuring user login and stock tracking built with PHP, MySQL, jQuery, and Tailwind CSS, paired with Solis Skin—a relational database schema covering users, products, carts, orders, and reviews.',
    metrics: [
      { label: 'AUTH', value: 'Login & Session' },
      { label: 'DATABASE', value: 'MySQL Tables' },
      { label: 'UI', value: 'Stock Dashboard' },
    ],
    stack: ['PHP', 'MySQL', 'jQuery', 'Tailwind CSS', 'Database Design'],
    github: 'https://github.com/Piseth-007/Inventory-stock-PHP',
    secondaryGithub: 'https://github.com/Piseth-007/Solis-Skin',
    secondaryGithubLabel: 'SOLIS SKIN REPO',
    demo: null,
    blueprintType: 'inventory',
    architectureNotes:
      'Demonstrates structured CRUD operations, login authentication, and relational MySQL table design with foreign keys.',
  },
];

export const CERTIFICATES = [
  {
    id: 'CERT-01',
    title: 'Frontend Development Internship Certificate',
    issuer: 'KRU IT Solution & ETEC Center',
    date: 'JULY 15, 2026',
    credentialId: 'ID: 0002026139',
    image: `${BASE}certificates/cert-kru-internship.jpg`,
    focus:
      'Completed Frontend Development Internship demonstrating dedication, teamwork, POS admin UI engineering, and professional growth.',
    skills: ['Frontend Development', 'POS Admin UI', 'REST APIs', 'Teamwork'],
  },
  {
    id: 'CERT-02',
    title: 'Top Achiever Award (#1 Project Distinction)',
    issuer: 'ETEC Center · School Principal Honor',
    date: '2026',
    credentialId: 'TOP ACHIEVER · #1',
    image: `${BASE}certificates/cert-top-achiever.jpg`,
    focus:
      'Presented for excellent achievement in successfully completing and presenting web project-course work.',
    skills: ['Top Achiever #1', 'Project Presentation', 'Web Application', 'Teamwork'],
  },
  {
    id: 'CERT-03',
    title: 'Basic / Advance PHP, Laravel, MySQL, API & Projects',
    issuer: 'ETEC Center · I.T Training Courses',
    date: 'SEPTEMBER 15, 2026',
    credentialId: 'ID: 2610422 ETEC',
    image: `${BASE}certificates/cert-etec-laravel.jpg`,
    focus:
      'Successfully completed all requirements in PHP, Laravel framework, MySQL relational databases, REST API development, and practical projects.',
    skills: ['PHP', 'Laravel', 'MySQL', 'API Development'],
  },
  {
    id: 'CERT-04',
    title: 'HTML, CSS, Bootstrap, JavaScript, VueJs & Project Courses',
    issuer: 'ETEC Center · I.T Training Courses',
    date: 'MAY 15, 2026',
    credentialId: 'ID: 2605050 ETEC',
    image: `${BASE}certificates/cert-etec-vuejs.jpg`,
    focus:
      'Successfully completed frontend web training across semantic HTML, CSS, Bootstrap, JavaScript, Vue.js components, and capstone builds.',
    skills: ['HTML & CSS', 'Bootstrap', 'JavaScript', 'Vue.js'],
  },
];
