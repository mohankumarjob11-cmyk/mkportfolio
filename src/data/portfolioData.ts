export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillCategory {
  id: 'programming' | 'frontend' | 'backend' | 'tools';
  title: string;
  subtitle: string;
  items: {
    name: string;
    role: string;
  }[];
}

export interface InternshipItem {
  index: string;
  role: string;
  company: string;
  location: string;
  focus: string;
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  fullTitle?: string;
  category: string;
  filterGroup: 'web' | 'ai';
  featured?: boolean;
  statusLabel?: string;
  description: string;
  highlights: string[];
  adminHighlights?: string[];
  technologies: string[];
  stackEditable?: boolean;
  publication?: string;
  visualType: 'star-fibernet' | 'wellwar' | 'foodnet' | 'voice-assistant' | 'forest-fire';
  liveUrl?: string;
  githubUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  domain: string;
}

export interface PublicationItem {
  index: string;
  title: string;
  venue: string;
  venueType: string;
  date?: string;
  journalNumber?: string;
}

export interface AchievementItem {
  title: string;
  context: string;
  category: 'Award' | 'Leadership' | 'Workshop' | 'Competition' | 'Creative';
}

export const PROFILE = {
  name: 'Mohankumar T',
  initials: 'MK',
  roleHeadline: 'Creative Developer',
  roleSubline: 'Software Engineer · AI Enthusiast · Web Developer',
  heroHeadline: 'Turning Ideas Into Intelligent Digital Experiences.',
  heroSupporting:
    "I'm a Computer Science graduate passionate about building innovative digital products, intelligent applications, and engaging web experiences.",
  careerObjective:
    'Looking for an entry-level position in a progressive organization where I can apply my technical and analytical skills, contribute to impactful projects, and achieve professional and career growth.',
  aboutParagraphs: [
    "I'm Mohankumar T, a Computer Science and Engineering graduate interested in software development, web technologies, artificial intelligence, and research and development.",
    'I enjoy transforming ideas into practical digital solutions and continuously exploring emerging technologies.',
    'My goal is to contribute to meaningful projects while growing as a software professional.',
  ],
  areasOfInterest: ['Research and Development', 'Software Development & Testing'],
  languages: [
    { name: 'Tamil', fluency: 'Read / Write / Speak' },
    { name: 'English', fluency: 'Read / Write / Speak' },
  ],
  location: 'Tiruchengode, Tamil Nadu, India',
  profileImage: '/assets/aistudio/Mohankumar_e71ed9d3.jpg',
  portfolioUrl: 'https://mohankumar-t-portfolio.ai.studio',
  resumePath: '/Mohankumar_T_Resume.pdf',
  resumeDownloadName: 'Mohankumar_T_Resume.pdf',
  contact: {
    email: 'mohankumarjob11@gmail.com',
    phone: '9566344127',
    linkedin: 'https://linkedin.com/in/mohankumar-t-434aa9287',
    github: 'https://github.com/mohankumarjob11-cmyk',
  },
};

export const TOP_NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ALL_SECTION_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_HIGHLIGHTS = [
  { label: 'B.E. CSE CGPA', value: '8.32' },
  { label: 'Internships', value: '04' },
  { label: 'Key Projects', value: '05' },
  { label: 'Publications', value: '02' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for algorithms, scripting, and relational querying',
    items: [
      { name: 'Python', role: 'AI, Scripting & Data Science' },
      { name: 'Java', role: 'Object-Oriented Engineering' },
      { name: 'SQL', role: 'Relational Data Querying' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interactive interfaces, structured layouts, and modern web styling',
    items: [
      { name: 'HTML', role: 'Semantic Document Structure' },
      { name: 'CSS', role: 'Responsive Layout & Motion' },
      { name: 'React.js', role: 'Component UI Architecture' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side JavaScript runtimes and RESTful service routing',
    items: [
      { name: 'Node.js', role: 'Server Runtime Environment' },
      { name: 'Express.js', role: 'API & Web App Routing' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Platforms',
    subtitle: 'Mobile development, analytics, NoSQL storage, and AI workflows',
    items: [
      { name: 'Android Studio', role: 'Mobile App Development' },
      { name: 'Power BI', role: 'Visual Data Analytics' },
      { name: 'XML', role: 'Android UI & Structured Markup' },
      { name: 'MongoDB', role: 'Document Database' },
      { name: 'Generative AI', role: 'Applied AI Workflows' },
    ],
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    index: '01',
    role: 'Node.js Developer Internship',
    company: 'Aveon Infotech',
    location: 'Coimbatore',
    focus: 'Server-side JavaScript & backend engineering exposure',
    technologies: ['Node.js', 'Express.js'],
  },
  {
    index: '02',
    role: 'Android App Development Internship',
    company: 'Nithra Apps',
    location: 'Tiruchengode',
    focus: 'Native Android application tooling & mobile UI markup',
    technologies: ['Android Studio', 'Java', 'XML'],
  },
  {
    index: '03',
    role: 'Data Science with Python Internship',
    company: 'Ether Infotech',
    location: 'Coimbatore',
    focus: 'Python-based analytical modeling and data exploration',
    technologies: ['Python', 'SQL'],
  },
  {
    index: '04',
    role: 'AI Tools Internship',
    company: 'Appin Technology',
    location: 'Coimbatore',
    focus: 'Practical workflows with modern artificial intelligence tools',
    technologies: ['Generative AI'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'star-fibernet',
    index: '01',
    title: 'Star Fibernet',
    category: 'Internet Services & E-commerce',
    filterGroup: 'web',
    featured: true,
    statusLabel: 'Latest Project',
    description:
      'Star Fibernet is a web-based platform designed to simplify internet service prebooking and purchasing relevant gadgets through a single customer-friendly digital platform.',
    highlights: [
      'Internet service prebooking with clear plan presentation',
      'Browse and discover internet-related gadgets',
      'Purchase gadgets through a customer-friendly storefront',
    ],
    adminHighlights: [
      'Dedicated business management dashboard',
      'Manage internet service bookings and customer orders',
      'Manage gadget listings and monitor business activities',
    ],
    technologies: ['Stack Editable (Click Edit in Details)'],
    stackEditable: true,
    visualType: 'star-fibernet',
  },
  {
    id: 'wellwar-it',
    index: '02',
    title: 'Wellwar IT Solutions',
    category: 'Corporate Website / Web Development',
    filterGroup: 'web',
    description:
      "Wellwar IT Solutions is a professional company portfolio website designed to establish the company's digital presence and showcase its identity and services.",
    highlights: [
      'Company introduction and structured corporate identity',
      'Professional service presentation and website portfolio',
      'Contact and client inquiry experience',
    ],
    technologies: ['HTML', 'CSS', 'Responsive Web Design'],
    visualType: 'wellwar',
  },
  {
    id: 'foodnet',
    index: '03',
    title: 'Foodnet',
    fullTitle:
      'Foodnet: AI Driven Surplus Food Redistribution Using OPTICS Clustering For Sustainable Donations.',
    category: 'AI & Sustainability Research',
    filterGroup: 'ai',
    statusLabel: 'ICCET 2026',
    description:
      'An AI-driven project focused on surplus food redistribution using OPTICS clustering to support sustainable donations.',
    highlights: [
      'AI-driven surplus food redistribution concept',
      'Density-based OPTICS clustering to group nearby donors and recipients',
      'Supports sustainable food donation logistics',
    ],
    technologies: ['Python', 'OPTICS Clustering', 'AI'],
    publication: 'ICCET 2026',
    visualType: 'foodnet',
  },
  {
    id: 'voice-assistant-win11',
    index: '04',
    title: 'AI Voice Assistant for Windows 11',
    category: 'Desktop AI & Automation',
    filterGroup: 'ai',
    description:
      'Developed a Python-based voice assistant for Windows 11 to provide voice-driven desktop interaction and assistance.',
    highlights: [
      'Voice-driven desktop interaction tailored for Windows 11',
      'Speech input processing and automated command execution',
      'Python-powered conversational assistance flow',
    ],
    technologies: ['Python', 'Speech Recognition', 'Text-to-Speech'],
    visualType: 'voice-assistant',
  },
  {
    id: 'forest-fire-alert',
    index: '05',
    title: 'AI Forest Fire Prediction and Early Alert System',
    category: 'AI & Environmental Monitoring',
    filterGroup: 'ai',
    description:
      'Developed an AI-based forest fire prediction and early alert system using weather API data to support early warnings.',
    highlights: [
      'Ingests live weather API parameters for environmental monitoring',
      'AI-based fire risk prediction modeling',
      'Early alert workflow to support timely preventive response',
    ],
    technologies: ['Python', 'Weather API', 'AI Prediction'],
    visualType: 'forest-fire',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Vidyaa Vikas College of Engineering and Technology',
    location: 'Tiruchengode',
    scoreLabel: 'CGPA',
    scoreValue: '8.32',
  },
  {
    degree: 'HSC (Higher Secondary Certificate)',
    institution: 'Government Higher Secondary School',
    scoreLabel: 'Percentage',
    scoreValue: '73%',
  },
  {
    degree: 'SSLC (Secondary School Leaving Certificate)',
    institution: 'Government Higher Secondary School',
    scoreLabel: 'Percentage',
    scoreValue: '80%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Oracle Cloud Infrastructure 2023 AI Certified Foundation Associate',
    issuer: 'Oracle',
    domain: 'Cloud & AI Foundations',
  },
  {
    title: 'Android App Development',
    issuer: 'Great Learning',
    domain: 'Mobile Engineering',
  },
  {
    title: 'Spring REST',
    issuer: 'Infosys',
    domain: 'Backend & APIs',
  },
  {
    title: 'Fullstack Development Masterclass',
    issuer: 'Novitech',
    domain: 'Full-Stack Web',
  },
  {
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM',
    domain: 'Artificial Intelligence',
  },
  {
    title: 'Python Projects',
    issuer: 'Great Learning',
    domain: 'Python Programming',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    index: '01',
    title:
      'Foodnet: AI Driven Surplus Food Redistribution Using OPTICS Clustering For Sustainable Donations.',
    venue: 'ICCET 2026',
    venueType: 'Conference',
  },
  {
    index: '02',
    title: 'Microsoft Rolls Out Advanced GPT Customization Tools For Business Users.',
    venue: 'IJIRT',
    venueType: 'Journal',
    date: '30 June 2025',
    journalNumber: '47859',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'First Place — Logo Designing Competition',
    context: 'KSRCET Rang Utsav, Tiruchengode · February 2025',
    category: 'Award',
  },
  {
    title: 'Student Coordinator — Science Sparks 2K25',
    context: 'Extra Curricular Leadership',
    category: 'Leadership',
  },
  {
    title: 'Cyber Defence Workshop based on Neural Networks',
    context: 'Co-Curricular Technical Workshop',
    category: 'Workshop',
  },
  {
    title: 'Workshop on Recent Developments in Artificial Intelligence',
    context: 'Co-Curricular Technical Workshop',
    category: 'Workshop',
  },
  {
    title: 'Animation and VFX Workshop',
    context: 'Co-Curricular Creative Workshop',
    category: 'Workshop',
  },
  {
    title: 'Future Driven Trends in Mechanical Engineering Workshop',
    context: 'Co-Curricular Interdisciplinary Workshop',
    category: 'Workshop',
  },
  {
    title: 'Tamil Speech Competition',
    context: 'Extra-Curricular Participation',
    category: 'Competition',
  },
  {
    title: 'Logo and Poster Designing',
    context: 'Visual Identity & Brand Craft',
    category: 'Creative',
  },
];
