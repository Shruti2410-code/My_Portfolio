// Project content for the Projects window. Values marked TODO are visible
// placeholders until Shruti provides the real content.
export const projects = [
  {
    id: 'gatekeeper',
    name: 'Gatekeeper',
    file: 'Gatekeeper.md',
    status: 'in progress',
    summary:
      'Gatekeeper is a microservices-based API gateway and management platform built with Java and Spring Boot. It is split into three services: a gateway that handles and forwards live client requests, a management service for users, routes and gateway policies, and an analytics service that processes access events and provides request statistics. Data is stored in an 8-table MySQL schema with foreign keys and unique constraints, with changes managed through version-controlled Flyway migrations.',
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
      'Eventify is a college event management platform. Organizers can create events and book venues, attendance is tracked with QR codes, and verifiable certificates can be issued to participants. The backend is a Spring Boot 3 service (Java 21, Maven) with a MySQL 8 database, and the frontend is built in Angular.',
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