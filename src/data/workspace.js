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
  },
  {
    id: 'skills',
    title: 'Skills.java',
    shortTitle: 'Skills',
    folder: 'src',
    ext: 'java',
    icon: 'bolt',
    number: 2,
  },
  {
    id: 'contact',
    title: 'Contact.java',
    shortTitle: 'Contact',
    folder: 'src',
    ext: 'java',
    icon: 'mail',
    number: 3,
  },
  {
    id: 'projects',
    title: 'Projects.md',
    shortTitle: 'Projects',
    folder: 'workspace',
    ext: 'md',
    icon: 'folder',
    number: 4,
  },
  {
    id: 'contests',
    title: 'Contests.json',
    shortTitle: 'Contests',
    folder: 'stats',
    ext: 'json',
    icon: 'trophy',
    number: 5,
  },
];

export const EXPLORER_GROUPS = [
  { label: 'src', ids: ['about', 'skills', 'contact'] },
  { label: 'workspace', ids: ['projects'] },
  { label: 'stats', ids: ['contests'] },
];
