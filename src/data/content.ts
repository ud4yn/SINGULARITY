export type Destination = {
  id: string
  label: string
  index: string
}

export type Project = {
  id: string
  name: string
  eyebrow: string
  description: string
  details: string
  stack: string[]
  status: string
  github?: string
  demo?: string
  accent: 'cyan' | 'violet' | 'blue'
}

export const destinations: Destination[] = [
  { id: 'departure', label: 'SINGULARITY', index: '01' },
  { id: 'captain', label: 'ABOUT', index: '02' },
  { id: 'missions', label: 'MISSIONS', index: '03' },
  { id: 'arsenal', label: 'ARSENAL', index: '04' },
  { id: 'frontier', label: 'FRONTIER', index: '05' },
  { id: 'interests', label: 'PERSONAL', index: '06' },
  { id: 'transmission', label: 'CONTACT', index: '07' },
]

export const projects: Project[] = [
  {
    id: 'smart-ride',
    name: 'SMART RIDE',
    eyebrow: 'AI-POWERED CAMPUS CARPOOLING',
    description:
      'An academic prototype for intelligent ride matching around NIE Mysuru.',
    details:
      'SmartRide combines route overlap, detour analysis, departure-time compatibility and available seats with a Random Forest compatibility model and DBSCAN route clustering. The README explicitly identifies the training data and evaluation metrics as simulated.',
    stack: ['React', 'Vite', 'Python', 'FastAPI', 'SQLite', 'Scikit-learn'],
    status: 'Academic prototype',
    github: 'https://github.com/ud4yn/SmartRide',
    accent: 'cyan',
  },
  {
    id: 'volunteer-hq',
    name: 'VOLUNTEERHQ',
    eyebrow: 'VOLUNTEER + SHIFT OPERATIONS',
    description:
      'A browser-first volunteer and shift management platform with explainable replacement matching.',
    details:
      'VolunteerHQ manages shifts, volunteers, registrations and attendance. Its replacement engine checks eligibility, scheduling conflicts and availability, then ranks candidates using transparent deterministic scoring. Application state persists in browser localStorage.',
    stack: ['React', 'Vite', 'JavaScript', 'CSS', 'localStorage'],
    status: 'Browser-first prototype',
    github: 'https://github.com/ud4yn/VolunteerHQ',
    demo: 'https://volunteer-hq-kappa.vercel.app/',
    accent: 'violet',
  },
  {
    id: 'sokosats',
    name: 'SOKOSATS',
    eyebrow: 'EXPERIMENTAL BITCOIN MARKETPLACE',
    description:
      'A concept exploring Lightning payments, Nostr identities and merchant-oriented listings.',
    details:
      'Sokosats is an experimental marketplace concept. It explores Lightning Network payments and Nostr-based identities and listings, without claiming production-ready payment settlement or verified transactions.',
    stack: ['React', 'Vite', 'JavaScript', 'Lightning', 'Nostr'],
    status: 'Experimental concept',
    accent: 'blue',
  },
]

export const skillGroups = [
  {
    label: 'Programming',
    items: ['C', 'Python', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    label: 'Development',
    items: ['React', 'Vite', 'Git', 'GitHub', 'VS Code', 'Three.js'],
  },
  {
    label: 'Exploration',
    items: [
      'Artificial intelligence',
      'Blockchain',
      'Bitcoin',
      'Lightning Network',
      'Nostr',
      'Creative coding',
    ],
  },
]

export const frontierGoals = [
  'Google Summer of Code 2027 preparation',
  'Linux Foundation Mentorship exploration',
  'Interest in The Honeynet Project',
  'Python development',
  'Open-source collaboration',
]
