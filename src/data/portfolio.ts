export type ZoneId =
  | 'guild'
  | 'castle'
  | 'workshop'
  | 'library'
  | 'gallery'
  | 'lakeside';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
  linkedSkills: Array<{
    label: string;
    targetLabel: string;
    href: string;
  }>;
}

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  route: string;
  summary: string;
  bullets: string[];
  technologies: string[];
  exhibitType: 'evidence' | 'messaging' | 'chatbot';
  statusNote?: string;
}

export interface SkillEvidence {
  name: string;
  evidence?: string;
  link?: { label: string; href: string };
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  skills: SkillEvidence[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  note?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
}

export interface ZoneMeta {
  id: ZoneId;
  label: string;
  shortLabel: string;
  landmarkTitle: string;
  description: string;
  position: [number, number, number];
  lookAt: [number, number, number];
  mapCoords: { x: number; y: number };
  recruiterAnchor: string;
}

export const PORTFOLIO = {
  brand: 'Crafted by Code',
  monogram: 'DG',
  name: 'Deepak Goswami',
  role: 'Node.js & Full-Stack Developer',
  heroIntro:
    'I build REST APIs and real-time web applications. At Nimap Infotech, I worked on authentication, caching and live communication. Now I’m building a platform for managing digital evidence.',
  location: 'Kalyan, Mumbai, India',
  seeking: 'Seeking full-stack and backend development opportunities.',
  interests: ['Cricket', 'Kabaddi', 'Exploring new technologies'],
  contact: {
    email: 'dipakgiree41@gmail.com',
    phoneDisplay: '+91 6265796086',
    phoneHref: 'tel:+916265796086',
    linkedinUrl: 'https://www.linkedin.com/in/deepak-kailash-goswami-72b93322b/',
    linkedinLabel: 'linkedin.com/in/deepak-kailash-goswami-72b93322b',
  },
  experience: [
    {
      id: 'nimap-infotech',
      role: 'Node Developer · Internship',
      company: 'Nimap Infotech',
      location: 'Mumbai, India',
      period: 'Jan 2025 – Mar 2025',
      summary:
        'Backend engineering internship focused on building Express REST APIs, database query optimization, JWT authentication, Redis caching, and real-time Socket.IO messaging.',
      bullets: [
        'Developed REST APIs with Node.js and Express.js.',
        'Optimized database queries and operations to improve API response times.',
        'Implemented real-time, bidirectional communication with Socket.IO.',
        'Integrated JWT authentication and Redis caching.',
      ],
      linkedSkills: [
        {
          label: 'Node.js',
          targetLabel: 'Open API Lab',
          href: '/lab',
        },
        {
          label: 'Socket.IO',
          targetLabel: 'See Social Media Platform',
          href: '/projects/social-media',
        },
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'decentralized-evidence',
      number: '01',
      slug: 'decentralized-evidence',
      title: 'Decentralized Evidence Management System',
      subtitle: 'In development',
      route: '/projects/decentralized-evidence',
      summary:
        'How can an investigator check whether a stored file has changed? I’m developing a platform that combines encrypted evidence storage with blockchain-based integrity checks.',
      bullets: [
        'Built with React.js, Node.js, Express.js, MongoDB, IPFS and blockchain technology.',
        'Implemented MetaMask sign-in using wallet signatures, nonce verification and JWT sessions.',
        'Implemented multi-level encryption using AES-256-GCM to protect uploaded evidence.',
        'Integrated IPFS storage and blockchain verification to help detect file tampering.',
        'AI-based content verification is still in development. Keep it separate from the implemented integrity checks.',
      ],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'IPFS', 'Blockchain', 'MetaMask', 'JWT', 'AES-256-GCM'],
      exhibitType: 'evidence',
      statusNote: 'AI-based content verification is still in development and separate from the implemented integrity checks.',
    },
    {
      id: 'social-media',
      number: '02',
      slug: 'social-media',
      title: 'Social Media Platform',
      subtitle: 'MERN stack',
      route: '/projects/social-media',
      summary:
        'I built a full-stack social platform with authenticated access, real-time messaging and a continuously loading feed.',
      bullets: [
        'MongoDB, Express.js, React.js and Node.js.',
        'User authentication, protected routes and REST APIs.',
        'Socket.IO for live user-to-user messaging.',
        'Pagination and infinite scrolling for incremental feed loading.',
      ],
      technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.IO', 'REST APIs'],
      exhibitType: 'messaging',
    },
    {
      id: 'ai-chatbot',
      number: '03',
      slug: 'ai-chatbot',
      title: 'AI Chatbot',
      subtitle: 'React.js and Google Gemini API',
      route: '/projects/ai-chatbot',
      summary:
        'I built a responsive chat interface that sends user questions to the Gemini API, displays responses dynamically and manages conversation state.',
      bullets: [
        'Responsive chat interface built with React.js.',
        'Sends user questions to the Google Gemini API and displays responses dynamically.',
        'Manages conversation state across turns; any live integration belongs server-side without exposing API keys in browser code.',
      ],
      technologies: ['React.js', 'Google Gemini API', 'JavaScript (ES6+)'],
      exhibitType: 'chatbot',
    },
  ] as ProjectItem[],

  skillGroups: [
    {
      id: 'backend',
      label: 'Backend',
      description: 'Core API engineering, authentication flows, and real-time bidirectional services.',
      skills: [
        {
          name: 'Node.js',
          evidence: 'Nimap Infotech internship, Decentralized Evidence Platform, Social Media Platform',
          link: { label: 'Try API Lab', href: '/lab' },
        },
        {
          name: 'Express.js',
          evidence: 'Nimap Infotech REST APIs, Decentralized Evidence Platform, Social Media Platform',
          link: { label: 'Try API Lab', href: '/lab' },
        },
        {
          name: 'REST APIs',
          evidence: 'Nimap Infotech internship & Social Media Platform',
          link: { label: 'Try API Lab', href: '/lab' },
        },
        {
          name: 'JWT',
          evidence: 'Nimap Infotech authentication & MetaMask wallet sessions in Evidence Platform',
        },
        {
          name: 'Socket.IO',
          evidence: 'Nimap Infotech internship & live user-to-user messaging in Social Media Platform',
          link: { label: 'See Social Media Project', href: '/projects/social-media' },
        },
      ],
    },
    {
      id: 'languages',
      label: 'Languages',
      description: 'Application logic, object-oriented fundamentals, and relational querying.',
      skills: [
        { name: 'JavaScript (ES6+)', evidence: 'Used across Node.js services, Express APIs, and React.js apps' },
        { name: 'Java', evidence: 'Listed in technical skills résumé profile' },
        { name: 'SQL', evidence: 'Used with relational database systems (MySQL, PostgreSQL)' },
      ],
    },
    {
      id: 'frontend',
      label: 'Frontend',
      description: 'Responsive web interfaces, state management, and accessible markup.',
      skills: [
        {
          name: 'React.js',
          evidence: 'Decentralized Evidence Platform, Social Media Platform, AI Chatbot',
        },
        { name: 'Redux', evidence: 'Listed in technical skills résumé profile' },
        { name: 'HTML5', evidence: 'Core markup across web applications' },
        { name: 'CSS3', evidence: 'Responsive styling and layout across web applications' },
      ],
    },
    {
      id: 'databases',
      label: 'Databases and caching',
      description: 'Document stores, relational databases, and caching layers for faster responses.',
      skills: [
        {
          name: 'MongoDB',
          evidence: 'Decentralized Evidence Platform & Social Media Platform',
        },
        { name: 'MySQL', evidence: 'Listed in technical skills résumé profile' },
        { name: 'PostgreSQL', evidence: 'Listed in technical skills résumé profile' },
        {
          name: 'Redis',
          evidence: 'Integrated for caching during Nimap Infotech internship',
        },
      ],
    },
    {
      id: 'tools',
      label: 'Development tools',
      description: 'Version control and collaborative source workflows.',
      skills: [
        { name: 'Git', evidence: 'Source control workflow' },
        { name: 'GitHub', evidence: 'Listed as a development tool (profile link not yet supplied)' },
      ],
    },
    {
      id: 'dapps',
      label: 'Decentralized applications',
      description: 'Integrity verification, content-addressed storage, and cryptographic wallet sign-in.',
      skills: [
        {
          name: 'IPFS',
          evidence: 'Encrypted evidence storage in Decentralized Evidence Management System',
          link: { label: 'See Evidence Project', href: '/projects/decentralized-evidence' },
        },
        {
          name: 'Blockchain',
          evidence: 'Integrity checks in Decentralized Evidence Management System',
          link: { label: 'See Evidence Project', href: '/projects/decentralized-evidence' },
        },
        {
          name: 'MetaMask',
          evidence: 'Wallet-signature sign-in with nonce verification & JWT sessions',
        },
      ],
    },
  ] as SkillGroup[],

  education: [
    {
      id: 'mca',
      degree: 'Master of Computer Applications (MCA)',
      institution: 'University of Mumbai',
      period: '2025–2027',
      note: 'Expected graduation 2027',
    },
    {
      id: 'bca',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Sahyog College of IT & Management',
      period: '2021–2024',
    },
  ] as EducationItem[],

  certifications: [
    {
      id: 'mern-apna-college',
      title: 'MERN Stack Developer',
      issuer: 'Apna College',
    },
    {
      id: 'node-nimap',
      title: 'Node.js Certification',
      issuer: 'Nimap Infotech',
    },
  ] as CertificationItem[],

  zones: [
    {
      id: 'guild',
      label: 'Engineering Guild',
      shortLabel: 'Guild',
      landmarkTitle: 'Experience & API Lab',
      description: 'Nimap Infotech internship experience, working doors, rotating waterwheel, and the live Node.js API Lab inside.',
      position: [13.5, 2.2, 6.8],
      lookAt: [13.5, 3.2, -1.5],
      mapCoords: { x: 70, y: 54 },
      recruiterAnchor: '/recruiter#experience',
    },
    {
      id: 'castle',
      label: 'Castle Exhibition',
      shortLabel: 'Castle',
      landmarkTitle: 'Projects Exhibition',
      description: 'Decentralized Evidence Management System, Social Media Platform, and AI Chatbot with interactive exhibits.',
      position: [0, 3.2, -16],
      lookAt: [0, 12, -32],
      mapCoords: { x: 50, y: 18 },
      recruiterAnchor: '/recruiter#projects',
    },
    {
      id: 'workshop',
      label: 'Blacksmith Workshop',
      shortLabel: 'Workshop',
      landmarkTitle: 'Technical Skills',
      description: 'Forged backend, frontend, database, caching, tooling, and decentralized application skills linked to evidence.',
      position: [-16, 2.2, -2],
      lookAt: [-21, 2.5, -5],
      mapCoords: { x: 24, y: 46 },
      recruiterAnchor: '/recruiter#skills',
    },
    {
      id: 'library',
      label: 'Grand Library',
      shortLabel: 'Library',
      landmarkTitle: 'Education',
      description: 'MCA at University of Mumbai (2025–2027) and BCA at Sahyog College of IT & Management (2021–2024).',
      position: [-14, 2.2, -15],
      lookAt: [-19, 3.5, -20],
      mapCoords: { x: 28, y: 28 },
      recruiterAnchor: '/recruiter#education',
    },
    {
      id: 'gallery',
      label: 'Exhibition Gallery',
      shortLabel: 'Gallery',
      landmarkTitle: 'Certifications',
      description: 'MERN Stack Developer (Apna College) and Node.js Certification (Nimap Infotech).',
      position: [14, 2.2, -13],
      lookAt: [19, 2.8, -17],
      mapCoords: { x: 74, y: 28 },
      recruiterAnchor: '/recruiter#certifications',
    },
    {
      id: 'lakeside',
      label: 'Lakeside House',
      shortLabel: 'Lakeside',
      landmarkTitle: 'About & Contact',
      description: 'Based in Kalyan, Mumbai. Includes a cricket bat on the porch, a riverside kabaddi court, and direct contact links.',
      position: [-11.5, 2.2, 13.5],
      lookAt: [-17.5, 2.2, 16.5],
      mapCoords: { x: 26, y: 74 },
      recruiterAnchor: '/recruiter#contact',
    },
  ] as ZoneMeta[],

  assetCredits: [
    {
      item: '3D Voxel Village Geometry & Architecture',
      source: 'Original procedural TypeScript/Three.js geometry crafted for Crafted by Code',
      license: 'Original work',
    },
    {
      item: 'Pixel-Art Surface Textures',
      source: 'Original procedural HTML5 Canvas 16×16 / 32×32 pixel textures generated at runtime',
      license: 'Original work',
    },
    {
      item: 'Water & Sky Shaders',
      source: 'Original custom GLSL vertex and fragment shaders',
      license: 'Original work',
    },
    {
      item: 'Ambient Soundscape',
      source: 'Original procedural Web Audio API synthesizer (river brook & breeze, off by default)',
      license: 'Original work',
    },
    {
      item: 'Typography',
      source: 'Plus Jakarta Sans, Cormorant Garamond, JetBrains Mono, Silkscreen (Google Fonts)',
      license: 'SIL Open Font License 1.1',
    },
    {
      item: 'UI Icons',
      source: 'lucide-react',
      license: 'ISC License',
    },
  ],
};
