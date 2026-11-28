// Project content for the Projects window. Values marked TODO are visible
// placeholders until Shruti provides the real content.
export const projects = [
  {
    id: 'gatekeeper',
    name: 'Gatekeeper',
    file: 'Gatekeeper.md',
    status: 'in progress',
    summary:
      'A microservices-based API Gateway and Management Platform built using Java and Spring Boot.',
    services: [
      { name: 'smart-gateway', role: 'handles and forwards live client requests' },
      { name: 'api-management', role: 'manages users, routes and gateway policies' },
      { name: 'analytics', role: 'processes access events and provides request statistics' },
    ],
    stack: ['Java', 'Spring Boot', 'MySQL', 'Flyway'],
    links: { code: 'https://github.com/Shruti2410-code/Gatekeeper' },
    learned: 'TODO: provide 2-3 points',
    envelopes: {
      what: { label: 'What it is', greeting: 'Dear visitor,', line: "here's what this is." },
      how: { label: "How it's built", greeting: 'Psst...', line: "here's how it works." },
      tech: { label: 'Tech stack', greeting: 'Ingredients:', line: 'what I cooked it with.' },
    },
  },
  {
    id: 'eventify',
    name: 'Eventify',
    file: 'Eventify.md',
    status: 'in progress',
    summary:
      'College event management platform: create events, book venues, track QR-based attendance, and issue verifiable certificates.',
    services: [
      { name: 'backend', role: 'Spring Boot 3, Java 21, Maven' },
      { name: 'frontend', role: 'Angular' },
      { name: 'database', role: 'MySQL 8' },
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'MySQL'],
    links: { code: 'https://github.com/Shruti2410-code/eventify' },
    learned: 'TODO: provide 2-3 points',
    envelopes: {
      what: { label: 'What it is', greeting: 'Dear visitor,', line: "here's what this is." },
      how: { label: "How it's built", greeting: 'Psst...', line: "here's how it works." },
      tech: { label: 'Tech stack', greeting: 'Ingredients:', line: 'what I cooked it with.' },
    },
  },
];

export default projects;