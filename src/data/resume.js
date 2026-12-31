export const PERSONAL = {
  name: 'Shubham Rajendra Kshatriya',
  shortName: 'Shubham Kshatriya',
  firstName: 'Shubham',
  lastName: 'Kshatriya',
  initials: 'SK',
  toplineRight: 'BASED IN INDIA · MAHARASHTRA',
  kicker: 'A HUMAN PERSPECTIVE ON AI & AUTOMATION',
  heroLead:
    'I build automated hardware, on-device AI apps, industrial analytics, and modern web products.',
  location: 'Nashik / Ahmednagar, Maharashtra, India',
  phone: '+91-9421438070',
  email: 'shubhamkshatriya56@gmail.com',
  linkedin: 'https://linkedin.com/in/shubham-r-kshatriya',
  linkedinLabel: 'linkedin.com/in/shubham-r-kshatriya',
  github: 'https://github.com/shubham-r-kshatriya',
  githubLabel: 'github.com/shubham-r-kshatriya',
};

export const MARQUEE_ITEMS = [
  'SCHNEIDER ELECTRIC · 3× INTERNSHIPS',
  'CANEIQ · FINAL YEAR AI PROJECT',
  'PYTHON',
  'JAVA',
  'C / C++',
  'DART',
  'PANDAS & NUMPY',
  'SCIKIT-LEARN & PYTORCH',
  'MACHINE LEARNING',
  'DATA ANALYSIS & SQL',
  'REACT.JS & VITE',
  'JAVASCRIPT · HTML5 · CSS',
  'FLUTTER & FASTAPI',
  'ARDUINO & EMBEDDED SYSTEMS',
  'WEB SERIAL API',
  'INDUSTRIAL AUTOMATION',
  'GOOGLE EARTH ENGINE · NDVI',
  'MONGODB & FIREBASE',
  'AWS (EC2, S3)',
  'DOCKER · GIT · GITHUB',
  'NIRMITI ELECTROMECH',
];

export const PROOF_STRIP = [
  {
    end: 3,
    decimals: 0,
    prefix: '',
    suffix: '',
    label: 'Industrial internships (2× Schneider Electric & Nirmiti Electromech)',
  },
  {
    end: 9.14,
    decimals: 2,
    prefix: '',
    suffix: '',
    label: 'B.E. AI & Data Science CGPA at Matoshri College, Nashik',
  },
  {
    end: 85,
    decimals: 0,
    prefix: '~',
    suffix: '%',
    label: 'MCB calibration accuracy via Arduino & Web Serial API',
  },
  {
    end: 5,
    decimals: 0,
    prefix: '',
    suffix: '+',
    label: 'Applied projects across AI, IoT, Web & Industrial Automation',
  },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Work' },
  { id: 'ai', label: 'AI / Final Year' },
  { id: 'automation', label: 'Automation' },
  { id: 'web', label: 'Web' },
  { id: 'iot', label: 'IoT & Safety' },
];

export const PROJECTS = [
  {
    id: 'caneiq',
    index: '01',
    filterGroup: 'ai',
    featured: true,
    title: 'CaneIQ — AI Sugarcane Farming Assistant',
    category: 'Final Year Project · AI & AgriTech',
    year: '2026 – 2027',
    metric: 'Offline AI · NDVI',
    stack: ['Flutter', 'PyTorch', 'FastAPI', 'EfficientNet-B1', 'Google Earth Engine', 'Qwen3-0.6B'],
    accent: '#ff8c59',
    summary:
      'Team Final Year Project helping sugarcane growers map fields, run offline leaf disease detection (EfficientNet-B1), monitor satellite NDVI crop health, check irrigation estimates, and chat with a multilingual offline AI assistant (English, Marathi & Hindi).',
    highlights: [
      'On-device Android leaf disease screening using a six-class EfficientNet-B1 model that works fully offline.',
      'Satellite-based crop health monitoring (NDVI) powered by Google Earth Engine over saved field polygons.',
      'Real-time weather, 4-day forecast risk alerts, and modeled soil moisture (7–28 cm) irrigation guidance via Open-Meteo.',
      'Integrated offline multilingual AI chatbot powered by local Qwen3-0.6B (English, Marathi & Hindi UI) plus downloadable Android APK release.',
    ],
    hasLinks: true,
    liveLabel: 'Download APK / Release',
    liveUrl: 'https://github.com/RiteshGite/CaneIQ/releases/latest',
    githubLabel: 'View CaneIQ Repo',
    githubUrl: 'https://github.com/RiteshGite/CaneIQ',
    visualType: 'caneiq',
  },
  {
    id: 'mcb-calibration',
    index: '02',
    filterGroup: 'automation',
    featured: false,
    title: 'MCB Auto Calibration System',
    category: 'Industrial Automation',
    year: '2026',
    metric: '~85% Accuracy',
    stack: ['Arduino', 'Web Serial API', 'Embedded Systems', 'Stepper Control'],
    accent: '#ff8c59',
    summary:
      'Automated industrial MCB calibration rig pairing precision Arduino stepper-motor control with a browser-based Web Serial API control interface.',
    highlights: [
      'Developed an automated MCB calibration system using Arduino and Web Serial API for industrial applications.',
      'Improved calibration accuracy to approximately 85% through optimized stepper motor control.',
      'Automated the calibration process, reducing manual effort and increasing system reliability.',
    ],
    hasLinks: true,
    liveLabel: 'Live Demo',
    liveUrl: 'https://mcb-auto-calibration-model-8v3o.vercel.app/',
    githubLabel: 'GitHub',
    githubUrl: 'https://github.com/shubham-r-kshatriya',
    visualType: 'calibration',
  },
  {
    id: 'printing-erp',
    index: '03',
    filterGroup: 'web',
    featured: false,
    title: 'Printing Press ERP Management System',
    category: 'Full-Stack Web',
    year: '2025 – 2026',
    metric: 'End-to-End ERP',
    stack: ['React.js', 'JavaScript', 'Vite'],
    accent: '#f1eee8',
    summary:
      'Responsive ERP system engineered to manage customers, products, orders, and billing workflows with reusable, scalable React architecture.',
    highlights: [
      'Developed a responsive ERP system for managing customers, products, orders, and billing operations.',
      'Built reusable React components to improve application scalability and maintainability.',
      'Designed a user-friendly interface to streamline printing press business workflows.',
    ],
    hasLinks: true,
    liveLabel: 'Live Demo',
    liveUrl: 'https://shree-offset-erp.vercel.app/',
    githubLabel: 'GitHub Repo',
    githubUrl: 'https://github.com/shubham-r-kshatriya/printing-press-erp',
    visualType: 'erp',
  },
  {
    id: 'lpg-detector',
    index: '04',
    filterGroup: 'iot',
    featured: false,
    title: 'IoT-Based LPG Leak Detection System',
    category: 'IoT & Safety',
    year: '2025',
    metric: 'Auto Cutoff',
    stack: ['Arduino', 'MQ2 Gas Sensor', 'Servo Motor', 'IoT'],
    accent: '#ff8c59',
    summary:
      'Real-time household safety device integrating an MQ2 gas sensor, buzzer alert loop, and servo-actuated regulator cutoff to prevent hazards.',
    highlights: [
      'Developed an IoT-based LPG leak detection system with automatic gas regulator cutoff.',
      'Integrated MQ2 gas sensor for real-time gas leakage monitoring and detection.',
      'Triggered buzzer alerts and servo-controlled gas cutoff to improve household safety.',
    ],
    hasLinks: false,
    githubLabel: 'GitHub Profile',
    githubUrl: 'https://github.com/shubham-r-kshatriya',
    visualType: 'gas',
  },
  {
    id: 'driver-drowsiness',
    index: '05',
    filterGroup: 'iot',
    featured: false,
    title: 'Driver Drowsiness Detection System',
    category: 'Embedded Safety',
    year: '2024 – 2025',
    metric: 'Real-Time Alert',
    stack: ['Arduino', 'IR Sensor', 'Embedded Systems'],
    accent: '#d6c7b2',
    summary:
      'Low-cost embedded road-safety solution monitoring eye closure continuously via an IR sensor and triggering immediate driver warnings.',
    highlights: [
      'Developed an IR sensor-based system to detect driver drowsiness by monitoring eye closure.',
      'Implemented real-time buzzer alerts to warn drivers and help prevent road accidents.',
      'Designed a low-cost embedded solution for improving driver safety.',
    ],
    hasLinks: false,
    githubLabel: 'GitHub Profile',
    githubUrl: 'https://github.com/shubham-r-kshatriya',
    visualType: 'drowsiness',
  },
];

export const EXPERTISE = [
  {
    id: 'automation',
    index: '01 / INDUSTRIAL AUTOMATION & IOT',
    title: 'Build with precision.',
    description:
      'Connecting physical sensors, microcontrollers, and browser interfaces into dependable automation workflows built for real factory floors and everyday safety.',
    bullets: [
      'Arduino firmware, stepper-motor calibration control, and sensor interfacing (MQ2, IR).',
      'Direct hardware-to-browser telemetry using Web Serial API for live calibration dashboards.',
      'Hardware integration, testing, troubleshooting, and operational reliability optimization.',
    ],
    tags: ['Arduino', 'Web Serial API', 'Embedded Systems', 'Sensor Interfacing', 'Automation'],
  },
  {
    id: 'analytics',
    index: '02 / DATA ANALYTICS & APPLIED AI',
    title: 'Turn noise into signal.',
    description:
      'From raw manufacturing spreadsheets and SQL databases to satellite NDVI pipelines, on-device disease detection, and decision-ready executive dashboards.',
    bullets: [
      'Data cleaning, exploratory analysis, and visualization using Python, Pandas, NumPy, Matplotlib & Excel.',
      'Production KPI reporting and trend analysis supporting engineering and management teams.',
      'Applied ML & deep learning with Scikit-learn, PyTorch, EfficientNet-B1, and Google Earth Engine.',
    ],
    tags: ['Python', 'SQL', 'PyTorch', 'Pandas', 'Scikit-learn', 'Excel', 'Earth Engine'],
  },
  {
    id: 'fullstack',
    index: '03 / FULL-STACK WEB & MOBILE',
    title: 'Make complexity feel simple.',
    description:
      'Designing calm, fast, maintainable web and mobile applications that bring ERP operations, farmer workflows, and hardware controls under one intuitive roof.',
    bullets: [
      'Responsive component-driven interfaces built with React.js, JavaScript, HTML5, CSS & Vite.',
      'Cross-platform Android delivery with Flutter and backend APIs with FastAPI.',
      'Data & deployment tooling across MongoDB, SQL, Firebase, AWS (EC2, S3), Docker & GitHub.',
    ],
    tags: ['React.js', 'Flutter', 'FastAPI', 'MongoDB', 'AWS (EC2, S3)', 'Docker'],
  },
];

export const IMPACT_METRICS = [
  {
    end: 3,
    decimals: 0,
    suffix: '',
    label: 'Industrial Internships',
    detail: '2× Lauritz Knudsen (Schneider Electric India) & Nirmiti Electromech Pvt. Ltd.',
  },
  {
    end: 9.14,
    decimals: 2,
    suffix: '',
    label: 'Cumulative GPA',
    detail: 'B.E. in Artificial Intelligence & Data Science · 2023 – 2027',
  },
  {
    end: 5,
    decimals: 0,
    suffix: '+',
    label: 'Applied Engineering Systems',
    detail: 'Including Final Year AI project CaneIQ, MCB Calibration & Printing Press ERP',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    skills: ['Python', 'Java', 'C', 'C++', 'Dart'],
  },
  {
    title: 'Data Science & AI',
    skills: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Scikit-learn',
      'PyTorch',
      'Machine Learning',
      'Data Analysis',
      'Jupyter Notebook',
      'SQL',
    ],
  },
  {
    title: 'Web & App Development',
    skills: ['HTML5', 'CSS', 'JavaScript', 'React.js', 'Vite', 'Flutter', 'FastAPI'],
  },
  {
    title: 'IoT & Embedded',
    skills: [
      'Arduino',
      'Embedded Systems',
      'Sensor Interfacing',
      'Web Serial API',
      'Industrial Automation',
    ],
  },
  {
    title: 'Databases & Cloud',
    skills: ['SQL', 'MongoDB', 'AWS (EC2, S3)', 'Firebase', 'Google Earth Engine'],
  },
  {
    title: 'Developer Tools',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code'],
  },
];

export const JOURNEY_FILTERS = [
  { id: 'all', label: 'All Milestones' },
  { id: 'internship', label: 'Internships' },
  { id: 'education', label: 'Education' },
];

export const JOURNEY = [
  {
    index: '01',
    filterGroup: 'internship',
    featured: true,
    period: '4 JAN 2027 – JUL 2027',
    tag: 'INTERNSHIP 03',
    status: 'UPCOMING · 6 MO',
    statusType: 'upcoming',
    title: 'Industrial Intern (6 Months)',
    org: 'Lauritz Knudsen (Schneider Electric India Pvt. Ltd.)',
    tags: ['Industrial Automation', 'Embedded Systems', 'Calibration', 'Testing'],
    visualType: 'schneider6m',
    visualFooter: '6-MONTH TERM',
    points: [
      'Returning to Lauritz Knudsen (Schneider Electric India) for a full 6-month industrial internship starting 4 January 2027.',
      'Continuing hands-on work in industrial automation, embedded control systems, testing, and calibration engineering.',
    ],
  },
  {
    index: '02',
    filterGroup: 'internship',
    featured: false,
    period: 'AUG 2026 – 31 DEC 2026',
    tag: 'INTERNSHIP 02',
    status: 'COMPLETED',
    statusType: 'done',
    title: 'Data Analytics Intern',
    org: 'Nirmiti Electromech Private Limited',
    tags: ['Excel', 'SQL', 'Python', 'Dashboards', 'Analytics'],
    visualType: 'nirmiti',
    visualFooter: 'COMPLETED · 31 DEC',
    points: [
      'Collected, cleaned, and analyzed industrial data using Excel, SQL, and Python.',
      'Identified trends, patterns, and process improvement opportunities through data visualization.',
      'Developed dashboards and reports monitoring production performance and key business metrics.',
      'Delivered actionable insights supporting engineering and management decision-making.',
    ],
  },
  {
    index: '03',
    filterGroup: 'internship',
    featured: false,
    period: 'JAN 2026 – FEB 2026',
    tag: 'INTERNSHIP 01',
    status: 'COMPLETED',
    statusType: 'done',
    title: 'Industrial Intern',
    org: 'Lauritz Knudsen (Schneider Electric India Pvt. Ltd.)',
    tags: ['Arduino', 'Web Serial API', 'MCB Calibration', 'Hardware'],
    visualType: 'schneider1',
    visualFooter: '~85% ACCURACY',
    points: [
      'Worked on the MCB Auto Calibration System using Arduino and Web Serial API.',
      'Performed hardware integration, testing, calibration, and performance optimization.',
      'Supported electrical control system implementation and industrial automation workflows.',
      'Collaborated with engineers to improve calibration accuracy, reliability, and efficiency.',
    ],
  },
  {
    index: '04',
    filterGroup: 'education',
    featured: false,
    period: '2023 – 2027',
    tag: 'EDUCATION',
    status: 'PURSUING · 9.14 CGPA',
    statusType: 'edu',
    title: 'B.E. in Artificial Intelligence & Data Science',
    org: 'Matoshri College of Engineering and Research Center, Nashik',
    tags: ['AI & ML', 'Data Science', 'CGPA 9.14', 'Nashik'],
    visualType: 'be',
    visualFooter: 'CGPA 9.14 / 10',
    points: ['CGPA: 9.14 · Active in technical workshops, seminars, and industrial training programs.'],
  },
  {
    index: '05',
    filterGroup: 'education',
    featured: false,
    period: '2022 – 2023',
    tag: 'EDUCATION',
    status: '68.83%',
    statusType: 'edu',
    title: 'Higher Secondary Certificate (HSC)',
    org: 'New Arts, Commerce and Science College, Ahmednagar',
    tags: ['Science Stream', '68.83%', 'Ahmednagar'],
    visualType: 'hsc',
    visualFooter: 'SCORE 68.83%',
    points: ['Completed Higher Secondary Certificate with 68.83% aggregate.'],
  },
  {
    index: '06',
    filterGroup: 'education',
    featured: false,
    period: '2020 – 2021',
    tag: 'EDUCATION',
    status: '85.40%',
    statusType: 'edu',
    title: 'Secondary School Certificate (SSC)',
    org: 'Shri Samarth Vidya Mandir, Ahmednagar',
    tags: ['Foundation', '85.40%', 'Ahmednagar'],
    visualType: 'ssc',
    visualFooter: 'SCORE 85.40%',
    points: ['Completed Secondary School Certificate with 85.40% aggregate.'],
  },
];

// Default local feed (/certificates.json) or swap with a published Google Sheet CSV / GitHub Raw JSON URL
// so new certificates added there automatically appear & increase the count for all visitors!
export const CERT_FEED_URL = '/certificates.json';

export const CERTIFICATES = [
  {
    id: 'nptel-python-ds',
    title: 'Python for Data Science (Elite)',
    issuer: 'NPTEL · IIT Madras',
    date: 'Aug 2026',
    credentialId: 'NPTEL26CS107S150300083',
    category: 'Data Science & AI',
    badge: 'ELITE · 70%',
    skills: ['Python', 'Data Science', 'Assignments 25/25', 'Exam 45/75'],
    image: '',
    credentialUrl:
      'https://www.linkedin.com/in/shubham-r-kshatriya/overlay/Certifications/677086128/treasury/?profileId=ACoAAEee610BkpfcTdD4uMNoddxG-XGBbyNBAHI',
    description:
      '4-week IIT Madras course (July–August 2026) earning an Elite certification with a consolidated score of 70% (Online Assignments: 25/25, Proctored Exam: 45/75).',
  },
  {
    id: 'cwh-python-bootcamp',
    title: 'Complete 2026 Python Bootcamp: Learn Python from Scratch',
    issuer: 'CodeWithHarry',
    date: 'Feb 2026',
    credentialId: 'CWH-COMPLETE-PYTHON-BOOTCAMP-LEARN-PYTHON-FROM-SCRATCH-IU1NO6S8',
    category: 'Programming',
    badge: 'BOOTCAMP',
    skills: ['Python', 'OOP', 'Core Programming'],
    image: '',
    credentialUrl:
      'https://www.linkedin.com/in/shubham-r-kshatriya/overlay/Certifications/676165811/treasury/?profileId=ACoAAEee610BkpfcTdD4uMNoddxG-XGBbyNBAHI',
    description:
      'Completed the comprehensive Complete 2026 Python Bootcamp from scratch, covering core syntax, object-oriented programming, and practical Python development.',
  },
  {
    id: 'wscube-sql',
    title: 'Master SQL Fundamentals In 90 Minutes',
    issuer: 'WsCube Tech',
    date: 'Jun 2025',
    credentialId: 'WS/2025/M/1401',
    category: 'Databases',
    badge: 'MASTERCLASS',
    skills: ['SQL', 'Databases', 'Querying'],
    image: '',
    credentialUrl:
      'https://www.linkedin.com/in/shubham-r-kshatriya/overlay/Certifications/1251854666/treasury/?profileId=ACoAAEee610BkpfcTdD4uMNoddxG-XGBbyNBAHI',
    description:
      'Completed a hands-on masterclass covering essential SQL fundamentals, relational concepts, and database querying techniques.',
  },
  {
    id: 'jpmorgan-swe',
    title: 'Software Engineering Job Simulation',
    issuer: 'JPMorganChase',
    date: 'Jan 2024',
    credentialId: 'nFSuvSWQLeKoNjvba',
    category: 'Software Engineering',
    badge: 'JOB SIM',
    skills: ['Software Development', 'Open-Source', 'Data Feeds'],
    image: '',
    credentialUrl:
      'https://www.linkedin.com/in/shubham-r-kshatriya/overlay/Certifications/1252116245/treasury/?profileId=ACoAAEee610BkpfcTdD4uMNoddxG-XGBbyNBAHI',
    description:
      'Hands-on simulation involving stock price data feeds, JPMorgan Chase & Co. tools and frameworks, trader data visualization, and an open-source contribution task.',
  },
  {
    id: 'cognizant-ai',
    title: 'Artificial Intelligence Job Simulation',
    issuer: 'Cognizant',
    date: 'Nov 2023',
    credentialId: 'wEuNQNMbheTZRzPTH',
    category: 'AI & ML',
    badge: 'JOB SIM',
    skills: ['Artificial Intelligence', 'Machine Learning', 'EDA'],
    image: '',
    credentialUrl:
      'https://www.linkedin.com/in/shubham-r-kshatriya/overlay/Certifications/1251562617/treasury/?profileId=ACoAAEee610BkpfcTdD4uMNoddxG-XGBbyNBAHI',
    description:
      'Practical tasks covering Exploratory Data Analysis, Data Modeling, Model Building & Interpretation, Machine Learning Production, and Quality Assurance.',
  },
  {
    id: 'tata-forage',
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    issuer: 'Tata Group · Forage',
    date: 'Oct 2023',
    credentialId: '8hM8ctMC7naw5hzfP',
    category: 'Data Analytics',
    badge: 'JOB SIM',
    skills: ['Data Visualization', 'Data Analysis', 'Insights'],
    image: '',
    credentialUrl:
      'https://www.linkedin.com/in/shubham-r-kshatriya/overlay/Certifications/1252253417/treasury/?profileId=ACoAAEee610BkpfcTdD4uMNoddxG-XGBbyNBAHI',
    description:
      'Practical tasks framing business scenarios, choosing the right visuals, creating executive charts, and communicating data-driven insights and analysis.',
  },
  {
    id: 'jpmorgan-cyber',
    title: 'Cybersecurity Job Simulation',
    issuer: 'JPMorganChase',
    date: 'Oct 2023',
    credentialId: 'Th3KA4EDkPoXsgjWv',
    category: 'Cybersecurity',
    badge: 'JOB SIM',
    skills: ['Cybersecurity', 'Application Security', 'Fraud Analysis'],
    image: '',
    credentialUrl:
      'https://www.linkedin.com/in/shubham-r-kshatriya/overlay/Certifications/1252013553/treasury/?profileId=ACoAAEee610BkpfcTdD4uMNoddxG-XGBbyNBAHI',
    description:
      'Completed tasks including financial fraud dataset analysis, application security fundamentals, email spam classification, and designing access controls for sensitive data.',
  },
];

export const ACHIEVEMENTS = [
  {
    title: '3 Industrial Internships',
    detail:
      '2 stints at Lauritz Knudsen (Schneider Electric India) including a 6-month term from 4 Jan 2027, plus Nirmiti Electromech (Aug – 31 Dec 2026).',
  },
  {
    title: 'Final Year AI Project',
    detail:
      'Contributor on CaneIQ — offline sugarcane disease detection, satellite NDVI & multilingual AI assistant (Flutter, PyTorch, FastAPI).',
  },
  {
    title: 'Certifications',
    isCertTrigger: true,
    detail:
      '7+ verified credentials across NPTEL (IIT Madras), JPMorganChase, Tata Group, Cognizant, CodeWithHarry & WsCube Tech.',
  },
  {
    title: 'Cross-Domain Exposure',
    detail: 'Hands-on across Industrial Automation, Data Analytics, Embedded Systems & Full-Stack.',
  },
  {
    title: 'Workshops & Training',
    detail: 'Participated in technical workshops, seminars, and industrial training programs.',
  },
];
