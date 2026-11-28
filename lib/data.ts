export const PROFILE = {
  name: 'Akash Patel',
  realName: 'Akash Patel',
  first: 'AKASH',
  last: 'PATEL',
  title: 'AKASH',
  subtitle: 'PATEL',
  role: 'Software Developer & Creative Visual Storyteller',
  summary:
    'Information Technology undergraduate at KIET Group of Institutions. Building practical web products, exploring IoT and AI solutions, and directing cinematic visual stories with Adobe Premiere Pro and CapCut.',
  email: 'akash.25006019@kiet.edu',
  altEmail: 'akashpatelve1012@gmail.com',
  github: 'https://github.com/ScriptedAkash',
  linkedin: 'https://www.linkedin.com/in/akash-patel-it',
  tapasyaPalace: 'https://tapasyapalace.com/',
  videoDrive: 'https://drive.google.com/drive/folders/1cUdxB3DaefWBTQpqWGcCmtrBdcHlyxf0',
  instagram: 'https://instagram.com/akxshhhpatel',
  instagramHandle: '@akxshhhpatel',
  resume: '/resume.pdf',
  location: 'Uttar Pradesh, India',
  college: 'KIET Group of Institutions, Ghaziabad',
  degree: 'B.Tech in Information Technology',
};

export type ProfileId = 'recruiter' | 'developer' | 'hackathon' | 'creative';
export const VIEWERS: { id: ProfileId; name: string; color: string; icon: 'eye' | 'kunai' | 'leaf' | 'shuriken'; line: string }[] = [
  { id: 'recruiter', name: 'Recruiter', color: '#e50914', icon: 'eye', line: 'Looking for a developer with engineering rigor and creative vision? Explore my projects and practical experience.' },
  { id: 'developer', name: 'Developer', color: '#2f6fed', icon: 'kunai', line: 'Fellow developer — check out the responsive code, C++ algorithms, and IoT telemetry prototypes.' },
  { id: 'hackathon', name: 'Hackathon Squad', color: '#f5b301', icon: 'shuriken', line: 'Participant in Shunya Flow N Flux (NSUT Delhi) & VybeeScape ‘26. Ready to build and ship.' },
  { id: 'creative', name: 'Creative Eye', color: '#1db954', icon: 'leaf', line: 'Cinematography, travel photography, and video editing portfolio on Google Drive & Instagram.' },
];

// Subtitles shown while the hero "plays" (keyed by hero scroll progress)
export const SUBTITLES: { from: number; to: number; text: string; sfx?: boolean }[] = [
  { from: 0.05, to: 0.22, text: 'Code is logic. Creativity is vision.' },
  { from: 0.22, to: 0.38, text: 'Bridging engineering with cinematic storytelling.' },
  { from: 0.38, to: 0.55, text: 'From C++ & Web to IoT & Machine Learning.' },
  { from: 0.55, to: 0.72, text: 'These days… I build digital products & direct visual stories.' },
  { from: 0.72, to: 0.905, text: 'Akash Patel. Shall we begin?' },
];

export const STATS = [
  { value: 6, suffix: '+', label: 'Projects Built' },
  { value: 1, suffix: '', label: 'Live Client Launch' },
  { value: 2, suffix: '+', label: 'Hackathons Explored' },
  { value: 50, suffix: '+', label: 'Creative Visual Edits' },
];

export const TOP10 = [
  { name: 'C++', genre: 'Language', hue: 215 },
  { name: 'JavaScript', genre: 'Language', hue: 48 },
  { name: 'Next.js', genre: 'Web', hue: 0 },
  { name: 'HTML5 & CSS3', genre: 'Frontend', hue: 195 },
  { name: 'Oracle SQL', genre: 'Database', hue: 205 },
  { name: 'DSA in C++', genre: 'Core', hue: 120 },
  { name: 'AWS Cloud', genre: 'Cloud', hue: 30 },
  { name: 'IoT & ESP8266', genre: 'Hardware', hue: 140 },
  { name: 'Premiere Pro', genre: 'Creative', hue: 270 },
  { name: 'Cinematography', genre: 'Visual', hue: 160 },
];

export const SKILL_GENRES = [
  { name: 'Languages', items: ['C', 'C++', 'JavaScript', 'SQL'] },
  { name: 'Web Development', items: ['HTML5', 'CSS3', 'JavaScript', 'Next.js', 'Responsive Web Design'] },
  { name: 'Database Systems', items: ['SQL', 'Oracle Database 21c XE', 'Relational Database Design', 'DBMS Schemas'] },
  { name: 'DSA & Algorithms', items: ['Binary Trees', 'Recursion', 'Binary Search', 'Level-order Traversal', 'Quick Sort', 'Merge Sort'] },
  { name: 'Cloud & IoT', items: ['AWS Fundamentals (IAM, VPC, EC2)', 'ESP8266 NodeMCU', 'LDR Sensors', 'LED Circuits', 'Blynk'] },
  { name: 'Creative & Tools', items: ['Adobe Premiere Pro', 'CapCut', 'Cinematography', 'VS Code', 'Git & GitHub', 'Google Apps Script'] },
];

export interface Episode {
  id: string;
  ep: number;
  name: string;
  tagline: string;
  still: string;
  tint: string;
  rank: string;
  match: number;
  url: string;
  desc: string;
  genres: string[];
  tech: string[];
}

export const EPISODES: Episode[] = [
  {
    id: 'tapasya-palace',
    ep: 1,
    name: 'Tapasya Palace Website',
    tagline: 'A real-world commercial website personally developed & deployed.',
    still: '/stills/masked.jpg',
    tint: '#e50914',
    rank: 'Live Web',
    match: 100,
    url: 'https://tapasyapalace.com/',
    desc: 'A deployed, real-world hotel website personally developed by Akash Patel for Tapasya Palace, focusing on practical frontend implementation, room booking flows, guest service info, and responsive touchpoints.',
    genres: ['Live Web', 'Frontend', 'Commercial Launch'],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Room Booking Flows'],
  },
  {
    id: 'video-portfolio',
    ep: 2,
    name: 'Creative Cinematography & Video Portfolio',
    tagline: 'Cinematic visual storytelling, travel films & Instagram reels.',
    still: '/stills/calm.jpg',
    tint: '#e50914',
    rank: 'Creative Reel',
    match: 99,
    url: 'https://drive.google.com/drive/folders/1cUdxB3DaefWBTQpqWGcCmtrBdcHlyxf0',
    desc: 'Original creative video portfolio showcasing cinematic photography, travel films, promotional content for KIET E-Cell, and Instagram reels crafted using Adobe Premiere Pro and CapCut with a minimalist visual style.',
    genres: ['Cinematography', 'Video Editing', 'Visual Storytelling'],
    tech: ['Adobe Premiere Pro', 'CapCut', 'Color Grading', 'Sound Design', 'Short-form Content', 'Cinematic Edits'],
  },
  {
    id: 'sign-language-assistant',
    ep: 3,
    name: 'Sign Language & Communication Assistant',
    tagline: 'Accessibility-focused two-way communication assistant.',
    still: '/stills/face.jpg',
    tint: '#2f6fed',
    rank: 'ML Prototype',
    match: 96,
    url: '#',
    desc: 'An accessibility-focused assistant designed for individuals with hearing or speech barriers. Explores hand sign recognition (trained on 7 signs), Sign-to-Speech, Voice-to-Text, typing assistance, confidence-aware confirmation, and Hindi interface support.',
    genres: ['Machine Learning', 'Accessibility', 'Innotech Project'],
    tech: ['Python', 'Machine Learning', 'Sign-to-Text', 'Sign-to-Speech', 'Speech Recognition', 'Hindi Support'],
  },
  {
    id: 'cherry-tree-cafe',
    ep: 4,
    name: 'The Cherry Tree Cafe',
    tagline: 'Restaurant digitalization with Google Apps Script automation.',
    still: '/stills/kunai.jpg',
    tint: '#f5b301',
    rank: 'Web & Auto',
    match: 94,
    url: '#',
    desc: 'A responsive cafe website covering digital food menu, table booking, online ordering, and contact workflows. Connected form handling directly to Google Sheets for automated data capture via Google Apps Script.',
    genres: ['Web Development', 'Automation', 'Hospitality'],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Google Sheets API', 'Google Apps Script', 'Workflow Automation'],
  },
  {
    id: 'tech-product-review',
    ep: 5,
    name: 'Tech Product Review Website',
    tagline: 'Frontend electronics & gadget review platform.',
    still: '/stills/pull.jpg',
    tint: '#1db954',
    rank: 'Frontend',
    match: 92,
    url: '#',
    desc: 'A technology product review website developed using HTML, CSS, and JavaScript. Focuses on intuitive gadget presentation, structured review layouts, responsive UI design, and tech product comparisons.',
    genres: ['Frontend', 'UI Design', 'Consumer Tech'],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design', 'Product Presentation'],
  },
  {
    id: 'smart-energy',
    ep: 6,
    name: 'Smart Energy Management System',
    tagline: 'Academic Design Thinking energy monitoring dashboard.',
    still: '/stills/vest.jpg',
    tint: '#831010',
    rank: 'Design Thinking',
    match: 90,
    url: '#',
    desc: 'An academic Design Thinking project featuring a web-based dashboard prototype designed for monitoring and visualizing energy metrics and consumption patterns to promote smart resource conservation.',
    genres: ['Design Thinking', 'Data Visualization', 'Smart Energy'],
    tech: ['Web Dashboard', 'Data Visualization', 'UI Prototype', 'Design Thinking'],
  },
  {
    id: 'iot-monitoring',
    ep: 7,
    name: 'IoT Temp & Light Monitoring System',
    tagline: 'Microcontroller sensor telemetry with ESP8266 & Blynk.',
    still: '/stills/hand.jpg',
    tint: '#b20710',
    rank: 'IoT Hardware',
    match: 91,
    url: '#',
    desc: 'An IoT hardware prototyping project interfacing ESP8266 NodeMCU microcontroller with LDR light sensors, temperature monitoring components, and LED circuits, exploring sensor telemetry and cloud-connected Blynk visualization.',
    genres: ['Internet of Things', 'Embedded Hardware', 'Microcontrollers'],
    tech: ['ESP8266 NodeMCU', 'LDR Sensors', 'LED Circuits', 'Microcontroller C++', 'Blynk Cloud'],
  },
];

export const AWARDS = [
  { laurel: 'HACKATHON', title: 'Shunya Flow N Flux', sub: 'NSUT Delhi Hackathon Participant' },
  { laurel: 'AI & INNOVATION', title: 'VybeeScape ’26', sub: 'Maharaja Agrasen College, Delhi · AI Workflows' },
  { laurel: 'CREATIVE & MEDIA', title: 'KIET E-Cell', sub: 'Event Reels, Promos & IdeateX' },
];

export const CERTS = [
  { by: 'KIET Group of Institutions', title: 'B.Tech in Information Technology', hue: 205 },
  { by: 'AWS Academy', title: 'AWS Cloud Fundamentals (IAM · VPC · EC2)', hue: 35 },
  { by: 'Oracle Database', title: 'Oracle 21c XE & Relational SQL', hue: 0 },
  { by: 'DSA Practice', title: 'Data Structures & Algorithms in C++', hue: 215 },
  { by: 'Creative Media', title: 'Cinematography & Video Editing (Premiere Pro · CapCut)', hue: 270 },
  { by: 'Google Workspace', title: 'Google Apps Script Automation & Sheets', hue: 140 },
  { by: 'Microcontrollers', title: 'IoT Sensor Telemetry (ESP8266 & Blynk)', hue: 50 },
  { by: 'Web Development', title: 'Responsive Frontend & Next.js Development', hue: 195 },
];

export const SEASONS = [
  {
    label: 'Season 1',
    name: 'The Visual & Creative Arc',
    years: 'Creative Foundations',
    episodes: [
      {
        title: 'Cinematography & Visual Storytelling',
        where: 'Creative Production & Video Direction',
        note: 'Crafted visual storytelling skills using Adobe Premiere Pro and CapCut — producing cinematic travel edits, promotional content, and reels with a minimalist visual aesthetic.',
        still: '/stills/pull.jpg',
      },
    ],
  },
  {
    label: 'Season 2',
    name: 'The Web & Automation Arc',
    years: 'Digital Exploration',
    episodes: [
      {
        title: 'Responsive Web & Digital Products',
        where: 'Frontend Development & Automation',
        note: 'Built interactive user interfaces, booking systems, and automated data pipelines connecting custom web frontends to Google Sheets via Google Apps Script.',
        still: '/stills/vest.jpg',
      },
    ],
  },
  {
    label: 'Season 3',
    name: 'The Engineering Arc',
    years: 'Undergraduate Program',
    episodes: [
      {
        title: 'B.Tech in Information Technology',
        where: 'KIET Group of Institutions, Ghaziabad',
        note: 'Core IT engineering: C/C++, Data Structures & Algorithms, Relational DBMS (Oracle 21c XE), Web Technologies, and AWS Cloud Fundamentals.',
        still: '/stills/face.jpg',
      },
    ],
  },
  {
    label: 'Season 4',
    name: 'The Builder & Innovation Arc',
    years: 'Hackathons & Community',
    episodes: [
      {
        title: 'Hackathons, IoT & KIET E-Cell',
        where: 'Shunya Flow N Flux (NSUT) · VybeeScape · KIET E-Cell',
        note: 'Collaborated in hackathons, explored AI-assisted workflows (Gemini, Claude), engineered IoT hardware prototypes, and directed promotional video content for KIET E-Cell.',
        still: '/stills/hand.jpg',
      },
    ],
  },
];
