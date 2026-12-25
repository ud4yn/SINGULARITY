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

export type FrontierBranch = {
  id: string
  number: string
  title: string
  description: string
  topics: string[]
  position: { x: number; y: number }
}

export type PersonalWorld = {
  id: string
  number: string
  title: string
  description: string
  topics: string[]
  kind: 'stories' | 'curiosity' | 'creative' | 'learning' | 'offscreen' | 'exploring'
}

export type ContactChannelId =
  | 'github'
  | 'linkedin'
  | 'email'
  | 'resume'

export type ContactChannel = {
  id: ContactChannelId
  title: string
  description: string
  url: string
  unavailableLabel?: string
}

export const contactConfig: Record<
  ContactChannelId,
  ContactChannel
> = {
  github: {
    id: 'github',
    title: 'GITHUB',
    description: 'Explore my projects, experiments and code.',
    url: 'https://github.com/ud4yn',
  },
  linkedin: {
    id: 'linkedin',
    title: 'LINKEDIN',
    description: 'Connect professionally and start a conversation.',
    url: 'https://www.linkedin.com/in/ud4y/',
  },
  email: {
    id: 'email',
    title: 'EMAIL',
    description: 'Have an idea or opportunity? Send me a message.',
    url: '',
    unavailableLabel: 'EMAIL ADDRESS NOT CONFIGURED',
  },
  resume: {
    id: 'resume',
    title: 'RESUME',
    description: 'Explore my academic and technical background.',
    url: '',
    unavailableLabel: 'RESUME URL NOT CONFIGURED',
  },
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

export const frontierBranches: FrontierBranch[] = [
  {
    id: 'programs',
    number: '01',
    title: 'PROGRAMS & OPPORTUNITIES',
    description:
      'Exploring structured ways to learn from maintainers and participate in community-driven development.',
    topics: [
      'Google Summer of Code',
      'Linux Foundation Mentorship',
      'Open-source mentorship opportunities',
      'Community-driven development programs',
      'Learning from experienced maintainers',
    ],
    position: { x: 18, y: 20 },
  },
  {
    id: 'communities',
    number: '02',
    title: 'COMMUNITIES',
    description:
      'Looking toward technical communities where curiosity, security research and collaboration can grow.',
    topics: [
      'The Honeynet Project',
      'Open-source ecosystems',
      'Developer communities',
      'Security research communities',
      'Collaborative technical spaces',
    ],
    position: { x: 82, y: 20 },
  },
  {
    id: 'growth',
    number: '03',
    title: 'TECHNICAL GROWTH',
    description:
      'Building deeper engineering instincts by understanding unfamiliar systems and improving the way ideas become software.',
    topics: [
      'Python development',
      'Software engineering fundamentals',
      'Understanding large codebases',
      'Testing and debugging',
      'API design and integration',
      'Developer tooling',
      'Reading unfamiliar architectures',
    ],
    position: { x: 82, y: 50 },
  },
  {
    id: 'contribution',
    number: '04',
    title: 'CONTRIBUTION',
    description:
      'A future path for practical, respectful contributions that improve software and help other developers succeed.',
    topics: [
      'Meaningful pull requests',
      'Bug fixes',
      'Documentation improvements',
      'Test coverage',
      'Issue investigation',
      'Code reviews',
      'Improving developer experience',
    ],
    position: { x: 82, y: 80 },
  },
  {
    id: 'collaboration',
    number: '05',
    title: 'COLLABORATION',
    description:
      'Learning to communicate, receive feedback and work alongside maintainers and other developers.',
    topics: [
      'Working with maintainers',
      'Learning from mentors',
      'Technical discussions',
      'Community participation',
      'Reviewing feedback',
      'Communicating ideas clearly',
      'Building alongside other developers',
    ],
    position: { x: 18, y: 80 },
  },
  {
    id: 'build',
    number: '06',
    title: 'BUILD & EXPERIMENT',
    description:
      'Turning curiosity into prototypes, utilities and real-world experiments worth sharing.',
    topics: [
      'Real-world software projects',
      'Developer tools',
      'Python experiments',
      'Open-source utilities',
      'Exploring unfamiliar technologies',
      'Sharing knowledge and progress',
      'Turning ideas into working prototypes',
    ],
    position: { x: 18, y: 50 },
  },
]

export const personalWorlds: PersonalWorld[] = [
  {
    id: 'stories',
    number: '01',
    title: 'THE STORIES I EXPLORE',
    description:
      'Anime, manga and manhwa offer imagination, ambition, strategy, world-building and unforgettable characters.',
    topics: [
      'Anime and manga',
      'Manhwa and webtoons',
      'Complex storylines',
      'Character development',
      'World-building',
      'Fictional universes and creative storytelling',
    ],
    kind: 'stories',
  },
  {
    id: 'curiosity',
    number: '02',
    title: 'THE CURIOSITY ENGINE',
    description:
      'Going down rabbit holes, discovering unfamiliar ideas and understanding how things work.',
    topics: [
      'Emerging technology',
      'Artificial intelligence',
      'Space and science',
      'Futuristic concepts',
      'Learning through experimentation',
      'Connections between unrelated ideas',
    ],
    kind: 'curiosity',
  },
  {
    id: 'creative',
    number: '03',
    title: 'THE CREATIVE SIDE',
    description:
      'Experiences where technology, design and imagination become one experimental surface.',
    topics: [
      'Immersive 3D experiences',
      'Liquid Glass interfaces',
      'Creative coding',
      'Interactive visual experiences',
      'Experimental web design',
      'Turning unusual ideas into prototypes',
    ],
    kind: 'creative',
  },
  {
    id: 'learning',
    number: '04',
    title: 'THE LEARNING LOOP',
    description:
      'Learning continues after a class or project ends — through mistakes, debugging and unfamiliar code.',
    topics: [
      'Building to understand concepts',
      'Learning through mistakes',
      'Debugging and problem-solving',
      'Exploring unfamiliar tools',
      'Reading documentation',
      'Understanding new codebases',
      'Sharing progress and learning in public',
    ],
    kind: 'learning',
  },
  {
    id: 'offscreen',
    number: '05',
    title: 'THE OFF-SCREEN UNIVERSE',
    description:
      'A reminder that life is bigger than code, commits and deadlines.',
    topics: [
      'Discovering new places and experiences',
      'Spending time with friends',
      'Taking breaks and resetting',
      'Finding inspiration in everyday things',
      'Making room for experiences beyond technology',
    ],
    kind: 'offscreen',
  },
  {
    id: 'exploring',
    number: '06',
    title: 'CURRENTLY EXPLORING',
    description:
      'A living collection of interests that keeps changing as curiosity finds new directions.',
    topics: [
      'New technologies',
      'Developer tools',
      'Open-source ecosystems',
      'Creative 3D experiments',
      'New skills',
      'Unexpected rabbit holes',
      'Ideas worth exploring',
    ],
    kind: 'exploring',
  },
]
