import contest from './contest';

// Production origin for absolute Open Graph / Twitter image URLs.
export const SITE_URL = 'https://shrutiprajapati.vercel.app';

// IDE colour-theme picker. The first entry is the default theme.
export const THEME_LABEL = 'Colour theme';
export const THEMES = [
  { id: 'parchment', label: 'Parchment' },
  { id: 'midnight', label: 'Midnight' },
];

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
