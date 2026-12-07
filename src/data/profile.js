import { ABOUT, CONTACT } from './site';

// Canonical profile copy now lives in src/data/site.js. This file keeps the
// shape the shell, intro and home chrome already use, without duplicating text.
export const profile = {
  name: ABOUT.name,
  role: ABOUT.role,
  roles: ABOUT.roles,
  codeRole: ABOUT.codeRole,
  tagline: ABOUT.summary,
  location: ABOUT.location,
  building: ABOUT.building,
  openToSDE: ABOUT.openToSDE,
  // Assembled at runtime to reduce scraping; not stored as a single plain email string.
  emailParts: CONTACT.emailParts,
  resume: CONTACT.resumePath,
  links: CONTACT.links,
  boot: {
    header: 'shruti-ide · maven build',
    caption: 'Learn. Backtrack. Optimize. Repeat.',
    lines: [
      { text: 'Compiling AboutMe.java & Spring context...', tag: 'ok' },
      { text: 'Mounting microservices (Gatekeeper, Eventify)...', tag: 'ready' },
      {
        text: 'Syncing LeetCode rating {rating} (Top {topPercent}%)...',
        tag: 'climbing',
        usesRating: true,
      },
    ],
    buildSuccess: '[INFO] BUILD SUCCESS in 0.42s',
    hello: 'Hello, World.',
    imShruti: "I'm Shruti :)",
    skip: 'Skip',
  },
};

export default profile;
