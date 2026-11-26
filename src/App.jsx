import Explorer from './components/shell/Explorer';
import Taskbar from './components/shell/Taskbar';
import WindowFrame from './components/shell/WindowFrame';

const WINDOW_DEFS = [
  { id: 'about', title: 'About me', body: 'About me window - coming in Phase 2' },
  { id: 'skills', title: 'Skills.java', body: 'Skills window - coming in Phase 3' },
  { id: 'projects', title: 'Projects', body: 'Projects window - coming in Phase 3' },
  { id: 'contests', title: 'Contests.exe', body: 'Contests window - coming in Phase 3' },
  { id: 'contact', title: 'Contact.java', body: 'Contact window - coming in Phase 3' },
];

const EXPLORER_ITEMS = [
  { id: 'about', label: 'About me' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contests', label: 'Contests' },
  { id: 'contact', label: 'Contact' },
  { id: 'resume', label: 'Resume.pdf', disabled: true, tooltip: 'Resume coming soon' },
];

// Static state for the shell markup step. The real window manager arrives in step 4.
const ABOUT_WINDOW = {
  id: 'about',
  open: true,
  minimized: false,
  maximized: false,
  rect: { x: 80, y: 60, width: 760, height: 520 },
  z: 1,
};

const WINDOWS = { about: ABOUT_WINDOW };

export default function App() {
  return (
    <div className="shell">
      <div className="activity-strip" aria-hidden="true">
        <span className="activity-strip__mark">S</span>
      </div>
      <Explorer items={EXPLORER_ITEMS} activeId="about" onOpen={() => {}} />
      <main className="desktop">
        <WindowFrame def={WINDOW_DEFS[0]} win={ABOUT_WINDOW} isActive />
      </main>
      <Taskbar defs={WINDOW_DEFS} windows={WINDOWS} activeId="about" onSelect={() => {}} />
    </div>
  );
}
