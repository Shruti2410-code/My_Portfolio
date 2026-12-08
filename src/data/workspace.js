// Explorer order is the single source of truth for tabs, the palette and the
// number-key shortcuts (1 = AboutMe.java, 2 = Skills.java, 3 = Contact.java ...).
export const WORKSPACE_FILES = [
  {
    id: 'about',
    title: 'AboutMe.java',
    shortTitle: 'About',
    folder: 'src',
    ext: 'java',
    icon: 'java',
    number: 1,
    hint: 'Who I am and what I am looking for',
  },
  {
    id: 'skills',
    title: 'Skills.java',
    shortTitle: 'Skills',
    folder: 'src',
    ext: 'java',
    icon: 'bolt',
    number: 2,
    hint: 'Languages, backend stack and tools',
  },
  {
    id: 'contact',
    title: 'Contact.java',
    shortTitle: 'Contact',
    folder: 'src',
    ext: 'java',
    icon: 'mail',
    number: 3,
    hint: 'Email, LinkedIn, GitHub and resume',
  },
  {
    id: 'projects',
    title: 'Projects.md',
    shortTitle: 'Projects',
    folder: 'workspace',
    ext: 'md',
    icon: 'folder',
    number: 4,
    hint: 'Gatekeeper, Eventify and Sorting Visualizer',
  },
  {
    id: 'contests',
    title: 'Contests.json',
    shortTitle: 'Contests',
    folder: 'stats',
    ext: 'json',
    icon: 'trophy',
    number: 5,
    hint: 'LeetCode rating, rank, solved and streak',
  },
];

// Resume.pdf is the sixth Explorer entry. It opens the PDF, not a window, so
// it is kept apart from WORKSPACE_FILES but still counts as a file.
export const RESUME_FILE = {
  id: 'resume',
  title: 'Resume.pdf',
  folder: 'public',
  ext: 'pdf',
  icon: 'pdf',
  hint: 'Download the PDF resume',
};

export const EXPLORER_FILES = [...WORKSPACE_FILES, RESUME_FILE];

// Mobile section divider, e.g. "// Skills.java" above the Skills window.
export const DIVIDER_PREFIX = '//';

// Mobile button at the end of every window that jumps to the next file.
export const NEXT_FILE_LABEL = 'Next:';

// Mobile Explorer drawer.
export const MOBILE_EXPLORER = {
  title: 'Explorer',
  openLabel: 'Open Explorer: all files',
  closeLabel: 'Close Explorer',
};

// First-visit hint on the stacked mobile layout.
export const MOBILE_HINT = {
  text: 'Swipe tabs · tap the folder for all files',
};

// Mobile status bar: the cursor line follows the active Explorer file, and the
// column is the start of that file because the stacked layout has one cursor.
export const STATUS_BAR = {
  lineLabel: 'Ln',
  columnLabel: 'Col',
  column: 1,
};

export const EXPLORER_GROUPS = [
  { label: 'src', ids: ['about', 'skills', 'contact'] },
  { label: 'workspace', ids: ['projects'] },
  { label: 'stats', ids: ['contests'] },
];
