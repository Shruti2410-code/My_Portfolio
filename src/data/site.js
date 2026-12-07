import contest from './contest';

// Production origin for absolute Open Graph / Twitter image URLs.
export const SITE_URL = 'https://shrutiprajapati.vercel.app';

// IDE colour-theme picker. The first entry is the default theme.
export const THEME_LABEL = 'Colour theme';
export const THEMES = [
  { id: 'parchment', label: 'Parchment' },
  { id: 'midnight', label: 'Midnight' },
];

// The quick top-bar switch reuses the same two IDs as the picker, so both
// controls always stay in sync and useTheme keeps one persisted value.
export const LIGHT_THEME_ID = 'parchment';
export const DARK_THEME_ID = 'midnight';
export const THEME_TOGGLE_LABEL = {
  toDark: 'Switch to dark theme',
  toLight: 'Switch to light theme',
};

// Gatekeeper "how it's built" request-path diagram. All diagram copy lives here.
export const GATEKEEPER_DIAGRAM = {
  title: 'Request path',
  hint: 'Hover or focus a node to read what it does.',
  labels: { routes: 'routes & policies', events: 'access events' },
  nodes: [
    { id: 'client', label: 'Client', description: 'sends a live request', kind: 'endpoint' },
    {
      id: 'gateway',
      label: 'Smart Gateway',
      description: 'handles and forwards live client requests',
      kind: 'service',
    },
    {
      id: 'management',
      label: 'API Management',
      description: 'manages users, routes and gateway policies',
      kind: 'service',
    },
    {
      id: 'analytics',
      label: 'Analytics',
      description: 'processes access events and provides request statistics',
      kind: 'service',
    },
    { id: 'target', label: 'Target service', description: 'receives the forwarded request', kind: 'endpoint' },
  ],
};

// ---------------------------------------------------------------------------
// Real profile content. Everything a visitor can read comes from this file.
// ---------------------------------------------------------------------------

export const ABOUT = {
  name: 'Shruti Prajapati',
  location: 'Ghaziabad, UP',
  role: 'Java Backend Developer',
  roles: ['Java Backend Developer', 'Spring Boot Developer', 'Competitive Programmer'],
  codeRole: 'Java & Spring Boot Developer',
  building: 'API Gateway',
  openToSDE: true,
  summary:
    'CS undergraduate with hands-on experience in Java, Spring Boot, REST APIs and MySQL. Built backend applications following layered architecture. Strong DSA foundation with 400+ LeetCode problems solved. Seeking a Software Engineer / Backend Developer role.',
  education: {
    degree: 'B.Tech',
    field: 'Computer Science and Engineering',
    institute: 'Raj Kumar Goel Institute of Technology (RKGIT)',
    cgpa: '8.9/10',
    expected: '2027',
  },
  educationLine:
    'B.Tech, Computer Science and Engineering · Raj Kumar Goel Institute of Technology (RKGIT) · CGPA 8.9/10 · Expected 2027',
  // Labels for the About view.
  greeting: '// Ghaziabad, UP',
  resumeLinkLabel: 'Resume.pdf',
  viewProjectsLabel: 'View Projects',
  contactLabel: 'Contact Me',
  availableLabel: 'Available for work',
  availableTooltip: 'Open to SDE roles',
};

export const SKILLS = {
  file: 'Skills.java',
  filterLabel: 'Filter skills by category',
  allLabel: 'All',
  empty: '// no skills in this category',
  footerTemplate: '// {visible} of {total} skill groups',
  groups: [
    { category: 'Languages', values: ['Java', 'SQL'] },
    {
      category: 'DSA',
      values: [
        'Arrays',
        'Strings',
        'Linked Lists',
        'Stacks',
        'Queues',
        'Trees',
        'Graphs',
        'Hashing',
        'Sorting',
        'Searching',
      ],
    },
    {
      category: 'Java core',
      values: [
        'OOP',
        'Collections Framework',
        'Generics',
        'Lambda Expressions',
        'Functional Interfaces',
        'Multithreading',
      ],
    },
    {
      category: 'Backend',
      values: ['Spring', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'JDBC'],
    },
    { category: 'Databases', values: ['MySQL', 'SQL', 'Indexing', 'Transactions'] },
    {
      category: 'Tools',
      values: ['Git', 'Maven', 'IntelliJ IDEA', 'Postman', 'Swagger UI (OpenAPI)', 'Debugging'],
    },
  ],
};

// Home hero headline. The proof line is built from values already in this file,
// so no new number or claim is introduced.
const problemsProof = ABOUT.summary.match(/\d+\+ LeetCode problems/)?.[0] ?? '';
const proofStack = SKILLS.groups
  .flatMap((group) => group.values)
  .filter((value) => value === 'Java' || value === 'Spring Boot');

export const HERO_HEADLINE = {
  lines: ['Fresher on paper.', 'Not on problems.'],
  accentWord: 'problems',
  proof: [problemsProof, ...proofStack].join(' · '),
};

// No view exists for these two sections yet; the content is ready when one is built.
// GeeksforGeeks Institute Rank is intentionally omitted until Shruti confirms it.
export const ACHIEVEMENTS = {
  title: 'Achievements',
  items: [
    'LeetCode: 400+ solved, contest rating 1700+, 365/200/100/50-Day badges',
    'CodeChef: 240+ solved',
    'GeeksforGeeks: 400+ solved',
    'Rank 2, Srijan Inter-College Project Exhibition, 2025 (2nd among 30+ teams)',
    '1st Prize, Eco Tech-Talk, 2025 (college-level technical presentation)',
    'Smart India Hackathon: participated as a team',
  ],
};

export const ACTIVITIES = {
  title: 'Activities',
  items: [
    'Event Coordinator, IEEE WIE RKGIT, Aug 2025. Coordinated 10+ volunteers and logistics for "Her Stage, Her Story."',
  ],
};

export const CONTACT = {
  file: 'Contact.java',
  note: '// say hello',
  banner: {
    title: 'Seeking a Software Engineer / Backend Developer role',
    note: 'Ghaziabad, UP',
  },
  labels: {
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    leetcode: 'LeetCode',
    copy: 'Copy',
    copied: '✓ Copied',
    copyEmail: 'Copy email',
    resume: 'Download Resume',
    sendEmail: 'Send Email Directly',
  },
  // Split so the address is assembled at runtime, never stored as one plain string.
  emailParts: ['shrutiprajapati104', 'gmail.com'],
  links: {
    linkedin: 'https://linkedin.com/in/shrutipjp',
    github: 'https://github.com/Shruti2410-code',
    leetcode: 'https://leetcode.com/u/Shruti_2410',
  },
  resumePath: '/Shruti_Prajapati_Resume.pdf',
  resumeFileName: 'Shruti_Prajapati_Resume.pdf',
};

// About view: labels and fixed lines for the AboutMe.java run pane.
export const RUN_CODE = {
  fileName: 'AboutMe.java',
  badge: 'Java 21',
  consoleTitle: 'CONSOLE · JVM OUTPUT',
  quickLabel: 'Quick inspect:',
  booting: '> starting JVM...',
  quickCommands: [
    { label: '> open projects', tab: 'projects' },
    { label: '> show skills', tab: 'skills' },
    { label: '> view contests', tab: 'contests' },
  ],
  run: { start: 'Run', running: 'Running…', again: 'Run again' },
  hint: 'Press Run to execute AboutMe.main()',
  keys: { name: 'Name', role: 'Role', building: 'Building', leetcode: 'LeetCode', status: 'Status' },
  jvm: '[JVM] executing AboutMe.main()',
  statusOn: 'Open to SDE roles',
  statusOff: 'Not looking for SDE roles',
  done: 'Process finished with exit code 0',
  success: '[INFO] BUILD SUCCESS',
};

// Mobile bottom-bar ticker. Skill names mirror src/data/profile.js.
export const TICKER_ITEMS = [
  'JAVA 21',
  'SPRING BOOT',
  'SPRING SECURITY',
  'JWT',
  'REST APIS',
  'MYSQL',
  'FLYWAY',
  'DSA',
  `LC ${contest.rating}`,
];
