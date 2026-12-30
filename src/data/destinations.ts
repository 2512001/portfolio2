import type { ZoneId } from './portfolio';

export type DestinationId =
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'education'
  | 'certifications'
  | 'lab'
  | 'contact'
  | 'resume';

export interface DestinationEntry {
  id: DestinationId;
  key: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
  label: string;
  shortLabel: string;
  landmarkName: string;
  worldInteraction: string;
  shortFact: string;
  panelId: ZoneId | 'lab' | 'about' | 'resume';
  worldAnchor: [number, number, number];
  arrivalPos: [number, number, number];
  cameraTarget: [number, number, number];
  mapCoords: { x: number; y: number };
  recruiterRoute: string;
  discoverable: boolean;
}

export const SPAWN_POINT = {
  position: [0.35, 2.55, 19.6] as [number, number, number],
  lookAt: [3.2, 3.0, 5.2] as [number, number, number],
};

// Single destination registry driving the 1–9 hotbar, mobile drawer, map, guide,
// signs, interactive world objects, and 7-stop guided tour.
export const DESTINATIONS: DestinationEntry[] = [
  {
    id: 'about',
    key: '1',
    label: 'About',
    shortLabel: 'About',
    landmarkName: 'Bridge Guide (Deepak)',
    worldInteraction: 'Speak to Deepak',
    shortFact: 'Based in Kalyan, Mumbai, India — Node.js & Full-Stack Developer focused on APIs, real-time apps, and digital evidence.',
    panelId: 'about',
    worldAnchor: [-1.2, 2.1, 16.2],
    arrivalPos: [0.5, 2.55, 19.2],
    cameraTarget: [-1.2, 2.1, 16.2],
    mapCoords: { x: 50, y: 80 },
    recruiterRoute: '/recruiter#contact',
    discoverable: true,
  },
  {
    id: 'skills',
    key: '2',
    label: 'Skills',
    shortLabel: 'Skills',
    landmarkName: 'Blacksmith Workshop',
    worldInteraction: 'Use the workshop bench',
    shortFact: 'Full skill stack plus a 5-recipe interactive crafting book explaining how technologies combine into real work.',
    panelId: 'workshop',
    worldAnchor: [-16.6, 2.0, -3.5],
    arrivalPos: [-13.2, 1.86, 0.2],
    cameraTarget: [-18.4, 2.2, -4.5],
    mapCoords: { x: 24, y: 46 },
    recruiterRoute: '/recruiter#skills',
    discoverable: true,
  },
  {
    id: 'projects',
    key: '3',
    label: 'Projects',
    shortLabel: 'Projects',
    landmarkName: 'Castle Exhibition',
    worldInteraction: 'Open the castle exhibition',
    shortFact: 'Three individually labeled chests — Decentralized Evidence System, Social Media Platform, and AI Chatbot.',
    panelId: 'castle',
    worldAnchor: [0.5, 1.6, -15.2],
    arrivalPos: [0.5, 1.86, -10.8],
    cameraTarget: [0.5, 2.5, -16.2],
    mapCoords: { x: 50, y: 18 },
    recruiterRoute: '/recruiter#projects',
    discoverable: true,
  },
  {
    id: 'experience',
    key: '4',
    label: 'Experience',
    shortLabel: 'Work',
    landmarkName: 'Engineering Guild',
    worldInteraction: 'Use the guild workstation',
    shortFact: 'Node Developer Internship at Nimap Infotech (Jan 2025 – Mar 2025) across REST APIs, DB optimization, Socket.IO, JWT & Redis.',
    panelId: 'guild',
    worldAnchor: [8.4, 1.9, 4.9],
    arrivalPos: [5.4, 1.86, 7.6],
    cameraTarget: [10.4, 2.8, 2.6],
    mapCoords: { x: 70, y: 54 },
    recruiterRoute: '/recruiter#experience',
    discoverable: true,
  },
  {
    id: 'education',
    key: '5',
    label: 'Education',
    shortLabel: 'Study',
    landmarkName: 'Grand Library',
    worldInteraction: 'Open the library books',
    shortFact: 'MCA at University of Mumbai (2025–2027) and BCA at Sahyog College of IT & Management (2021–2024).',
    panelId: 'library',
    worldAnchor: [-13.5, 2.0, -15.0],
    arrivalPos: [-10.8, 1.86, -12.0],
    cameraTarget: [-15.2, 3.0, -18.0],
    mapCoords: { x: 28, y: 28 },
    recruiterRoute: '/recruiter#education',
    discoverable: true,
  },
  {
    id: 'certifications',
    key: '6',
    label: 'Certifications',
    shortLabel: 'Certs',
    landmarkName: 'Exhibition Gallery',
    worldInteraction: 'Select a gallery frame',
    shortFact: 'MERN Stack Developer (Apna College) and Node.js Certification (Nimap Infotech).',
    panelId: 'gallery',
    worldAnchor: [14.5, 2.0, -13.6],
    arrivalPos: [11.8, 1.86, -10.4],
    cameraTarget: [16.5, 2.6, -16.2],
    mapCoords: { x: 74, y: 28 },
    recruiterRoute: '/recruiter#certifications',
    discoverable: true,
  },
  {
    id: 'lab',
    key: '7',
    label: 'API Lab',
    shortLabel: 'Lab',
    landmarkName: 'Guild Server Console',
    worldInteraction: 'Use the guild server console',
    shortFact: 'Live Express API Lab running read-only synthetic records with real HTTP statuses, RTT, and stage trace data.',
    panelId: 'lab',
    worldAnchor: [11.2, 1.8, 2.2],
    arrivalPos: [7.6, 1.86, 5.2],
    cameraTarget: [11.2, 2.2, 2.2],
    mapCoords: { x: 79, y: 60 },
    recruiterRoute: '/lab',
    discoverable: true,
  },
  {
    id: 'contact',
    key: '8',
    label: 'Contact',
    shortLabel: 'Contact',
    landmarkName: 'Lakeside Mailbox',
    worldInteraction: 'Open the lakeside mailbox',
    shortFact: 'Reach out by email, phone, or LinkedIn — and check out the cricket bat on the porch and riverside kabaddi court.',
    panelId: 'lakeside',
    worldAnchor: [-13.0, 1.6, 13.8],
    arrivalPos: [-10.0, 1.86, 10.6],
    cameraTarget: [-15.8, 2.0, 12.6],
    mapCoords: { x: 26, y: 74 },
    recruiterRoute: '/recruiter#contact',
    discoverable: false,
  },
  {
    id: 'resume',
    key: '9',
    label: 'Résumé',
    shortLabel: 'Résumé',
    landmarkName: 'Plaza Lectern',
    worldInteraction: 'Read the plaza lectern',
    shortFact: 'Accessible print-friendly résumé generated directly from the single-source portfolio data module.',
    panelId: 'resume',
    worldAnchor: [2.8, 1.5, -0.4],
    arrivalPos: [0.4, 1.86, 2.8],
    cameraTarget: [2.8, 1.6, -0.4],
    mapCoords: { x: 58, y: 46 },
    recruiterRoute: '/resume',
    discoverable: false,
  },
];

// Exact 7-stop guided tour order from the master prompt
export const GUIDED_TOUR_IDS: DestinationId[] = [
  'experience',
  'lab',
  'skills',
  'projects',
  'education',
  'certifications',
  'contact',
];

export const DESTINATION_BY_ID = Object.fromEntries(
  DESTINATIONS.map((d) => [d.id, d]),
) as Record<DestinationId, DestinationEntry>;

export const GUILD_STATIONS = [
  {
    id: 'rest-rack',
    label: 'Server Rack · REST APIs',
    tech: 'Node.js & Express.js',
    detail: 'Developed REST APIs with Node.js and Express.js during the Nimap Infotech internship.',
    link: { label: 'Open API Lab', action: 'lab' as const },
  },
  {
    id: 'db-terminal',
    label: 'Database Terminal · Query Optimization',
    tech: 'SQL / MongoDB / Query tuning',
    detail: 'Optimized database queries and operations to improve API response times.',
    link: null,
  },
  {
    id: 'comms-console',
    label: 'Communication Console · Socket.IO',
    tech: 'Socket.IO',
    detail: 'Implemented real-time, bidirectional communication with Socket.IO.',
    link: { label: 'See Social Media Project', href: '/projects/social-media' },
  },
  {
    id: 'security-terminal',
    label: 'Security Terminal · JWT Auth',
    tech: 'JWT',
    detail: 'Integrated JWT authentication to protect routes and validate requests.',
    link: null,
  },
  {
    id: 'cache-equipment',
    label: 'Cache Equipment · Redis',
    tech: 'Redis',
    detail: 'Integrated Redis caching to serve frequently requested data efficiently.',
    link: null,
  },
] as const;

export type GuildStationId = (typeof GUILD_STATIONS)[number]['id'];
