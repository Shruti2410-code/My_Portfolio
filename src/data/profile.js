import contest from './contest';

// Personal content for the portfolio. Values marked TODO are visible placeholders
// until Shruti supplies the real content (PROJECT_SPEC.md section 12).
export const profile = {
  name: 'Shruti Prajapati',
  role: 'Java Backend Developer',
  roles: ['Java Backend Developer', 'Spring Boot Developer', 'Competitive Programmer'],
  codeRole: 'Java & Spring Boot Developer',
  building: 'API Gateway',
  openToSDE: true,
  // Assembled at runtime to reduce scraping; not stored as a single plain email string.
  emailParts: ['shrutiprajapati104', 'gmail.com'],
  resume: 'TODO: provide public/resume.pdf',
  links: {
    linkedin: 'https://www.linkedin.com/in/shrutipjp/',
    github: 'https://github.com/Shruti2410-code',
    leetcode: 'https://leetcode.com/u/Shruti_2410/',
  },
  skills: [
    {
      sentence: 'I write code in',
      value: 'Java',
      proof: `${Math.floor(contest.problemsSolved / 100) * 100}+ LeetCode problems solved, ${contest.javaSolved} in Java`,
    },
    { sentence: 'I build servers with', value: 'Spring Boot', proof: 'used in: Gatekeeper, Eventify' },
    { sentence: 'I keep logins safe with', value: 'Spring Security (JWT)', proof: '' },
    { sentence: 'I connect apps using', value: 'REST APIs', proof: 'used in: Gatekeeper, Eventify' },
    { sentence: 'I store data in', value: 'MySQL', proof: 'used in: Gatekeeper, Eventify' },
    { sentence: 'I organize databases with', value: 'Flyway', proof: 'used in: Gatekeeper' },
  ],
  boot: {
    header: "building Shruti's world...",
    caption: 'Learn. Backtrack. Optimize. Repeat.',
    lines: [
      { text: "> Backtracking from yesterday's bugs...", tag: 'fixed' },
      { text: '> Optimizing O(n²) into O(n log n)...', tag: 'faster' },
      { text: '> Waking up the API Gateway...', tag: 'online' },
      { text: '> Loading contest rating {rating}...', tag: 'still climbing', usesRating: true },
    ],
    buildSuccess: '[INFO] BUILD SUCCESS',
    hello: 'Hello, World.',
    imShruti: "I'm Shruti :)",
    skip: 'Skip intro',
  },
  home: {
    runLabel: 'Run',
    runningLabel: 'Running...',
    runAgainLabel: 'Run again',
    outputTitle: 'RUN OUTPUT',
    outputHint: 'Press Run to execute AboutMe.main()',
  },
};

export default profile;
