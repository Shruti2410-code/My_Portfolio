import { useState } from 'react';
import BootIntro, { hasSeenIntro } from './components/boot/BootIntro';
import ProfileGlow from './components/home/ProfileGlow';
import RunCodeBlock from './components/home/RunCodeBlock';
import Explorer from './components/shell/Explorer';
import Taskbar from './components/shell/Taskbar';
import WindowFrame from './components/shell/WindowFrame';
import ContactWindow from './components/windows/ContactWindow';
import ContestsWindow from './components/windows/ContestsWindow';
import NotFound from './components/windows/NotFound';
import ProjectsWindow from './components/windows/ProjectsWindow';
import SkillsWindow from './components/windows/SkillsWindow';
import { useMediaQuery } from './hooks/useMediaQuery';
import { useWindowManager } from './hooks/useWindowManager';

const WINDOW_DEFS = [
  { id: 'about', title: 'About me', icon: 'user', width: 1000, height: 580 },
  { id: 'skills', title: 'Skills.java', icon: 'bolt', width: 640, height: 420 },
  { id: 'projects', title: 'Projects', icon: 'folder', width: 760, height: 540 },
  { id: 'contests', title: 'Contests.exe', icon: 'trophy', width: 760, height: 540 },
  { id: 'contact', title: 'Contact.java', icon: 'mail', width: 640, height: 420 },
];

const EXPLORER_ITEMS = [
  { id: 'about', label: 'About me' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contests', label: 'Contests' },
  { id: 'contact', label: 'Contact' },
  { id: 'resume', label: 'Resume.pdf', disabled: true, tooltip: 'Resume coming soon' },
];

// Reuse Phase 1 auto-open mechanism. The shell mounts after intro, so About me opens once.
const INITIALLY_OPEN = ['about'];

function windowContent(id) {
  if (id === 'about') {
    return (
      <>
        <ProfileGlow />
        <RunCodeBlock />
      </>
    );
  }
  if (id === 'skills') return <SkillsWindow />;
  if (id === 'projects') return <ProjectsWindow />;
  if (id === 'contests') return <ContestsWindow />;
  if (id === 'contact') return <ContactWindow />;
  return null;
}

export default function App() {
  const [introDone, setIntroDone] = useState(() => hasSeenIntro());
  const isNotFound = !['/', '/index.html'].includes(window.location.pathname);
  const {
    windows,
    activeId,
    openWindow,
    focusWindow,
    minimizeWindow,
    maximizeWindow,
    closeWindow,
    moveWindow,
  } = useWindowManager(WINDOW_DEFS, isNotFound ? [] : INITIALLY_OPEN);
  const isMobile = useMediaQuery('(max-width: 700px)');
  const openDefs = WINDOW_DEFS.filter((def) => windows[def.id]?.open);

  if (!isNotFound && !introDone) {
    return <BootIntro onComplete={() => setIntroDone(true)} />;
  }

  return (
    <div className="shell">
      <div className="activity-strip" aria-hidden="true">
        <span className="activity-strip__mark">S</span>
      </div>
      <Explorer items={EXPLORER_ITEMS} activeId={activeId} onOpen={openWindow} />
      <main className="desktop">
        {!isNotFound && openDefs.length === 0 && <p className="desktop__hint">Open a file from the explorer</p>}
        {openDefs.map((def) => (
          <WindowFrame
            key={def.id}
            def={def}
            win={windows[def.id]}
            isActive={activeId === def.id}
            isMobile={isMobile}
            onFocus={focusWindow}
            onMinimize={minimizeWindow}
            onMaximize={maximizeWindow}
            onClose={closeWindow}
            onMove={moveWindow}
          >
            {windowContent(def.id)}
          </WindowFrame>
        ))}
        {isNotFound && <NotFound />}
      </main>
      <Taskbar defs={WINDOW_DEFS} windows={windows} activeId={activeId} onSelect={openWindow} />
    </div>
  );
}