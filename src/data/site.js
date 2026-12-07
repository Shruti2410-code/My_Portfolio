import contest from './contest';

// Production origin for absolute Open Graph / Twitter image URLs.
export const SITE_URL = 'https://shrutiprajapati.vercel.app';

// IDE colour-theme picker. The first entry is the default theme.
export const THEME_LABEL = 'Colour theme';
export const THEMES = [
  { id: 'parchment', label: 'Parchment' },
  { id: 'midnight', label: 'Midnight' },
];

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
