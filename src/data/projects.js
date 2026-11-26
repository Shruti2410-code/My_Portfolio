// Project content for the Projects window. Anything marked TODO is a visible
// placeholder; do not present guessed details as fact (PROJECT_SPEC.md section 7.3).
export const projects = [
  {
    id: 'gatekeeper',
    name: 'Gatekeeper',
    file: 'Gatekeeper.md',
    status: 'in progress',
    summary:
      'A control room for APIs. It lets you define which routes exist, which methods and headers are allowed, keeps versions of every configuration, and records who changed what.',
    services: [
      { name: 'api-management', role: 'routes, roles, audit log' },
      { name: 'smart-gateway', role: 'TODO: confirm role' },
      { name: 'analytics', role: 'TODO: confirm role' },
    ],
    stack: ['Java', 'Spring Boot', 'MySQL', 'Flyway'],
    links: { code: 'TODO: provide GitHub link' },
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
    status: 'TODO: provide status',
    summary: 'TODO: provide summary',
    services: [{ name: 'TODO: provide services', role: 'TODO' }],
    stack: [],
    links: { code: 'TODO: provide GitHub link' },
    learned: 'TODO: provide 2-3 points',
    envelopes: {
      what: { label: 'What it is', greeting: 'Dear visitor,', line: "here's what this is." },
      how: { label: "How it's built", greeting: 'Psst...', line: "here's how it works." },
      tech: { label: 'Tech stack', greeting: 'Ingredients:', line: 'what I cooked it with.' },
    },
  },
];

export default projects;
