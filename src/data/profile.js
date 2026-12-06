import contest from './contest';

// Personal content for the portfolio. Values marked TODO are visible placeholders
// until Shruti supplies the real content (PROJECT_SPEC.md section 12).
export const profile = {
  name: 'Shruti Prajapati',
  role: 'Java Backend Developer',
  roles: ['Java Backend Developer', 'Spring Boot Developer', 'Competitive Programmer'],
  codeRole: 'Java & Spring Boot Developer',
  tagline:
    'Building resilient Spring Boot microservices, clean REST APIs, and solving algorithmic problems daily.',
  location: 'India',
  building: 'API Gateway',
  openToSDE: true,
  // Assembled at runtime to reduce scraping; not stored as a single plain email string.
  emailParts: ['shrutiprajapati104', 'gmail.com'],
  resume: '/resume.pdf',
  links: {
    linkedin: 'https://www.linkedin.com/in/shrutipjp/',
    github: 'https://github.com/Shruti2410-code',
    leetcode: 'https://leetcode.com/u/Shruti_2410/',
  },
  skills: [
    {
      sentence: 'I write code in',
      value: 'Java',
      category: 'Core',
      proof: `${Math.floor(contest.problemsSolved / 100) * 100}+ LeetCode problems solved, ${contest.javaSolved} in Java`,
    },
    {
      sentence: 'I build servers with',
      value: 'Spring Boot',
      category: 'Backend',
      proof: 'used in: Gatekeeper, Eventify',
    },
    {
      sentence: 'I keep logins safe with',
      value: 'Spring Security (JWT)',
      category: 'Backend',
      proof: 'stateless auth & protected API routes',
    },
    {
      sentence: 'I connect apps using',
      value: 'REST APIs',
      category: 'Backend',
      proof: 'used in: Gatekeeper, Eventify',
    },
    {
      sentence: 'I store data in',
      value: 'MySQL',
      category: 'Database',
      proof: 'used in: Gatekeeper, Eventify',
    },
    {
      sentence: 'I organize databases with',
      value: 'Flyway',
      category: 'Database',
      proof: 'used in: Gatekeeper',
    },
  ],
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
  home: {
    runLabel: 'Run',
    runningLabel: 'Running…',
    runAgainLabel: 'Run again',
    buildSuccessLine: '[INFO] BUILD SUCCESS',
    outputTitle: 'RUN OUTPUT',
    outputHint: 'Press Run to execute AboutMe.main()',
  },
};

export default profile;
