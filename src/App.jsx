import { useCallback, useEffect, useMemo, useState } from 'react';
import BootIntro, { hasSeenIntro } from './components/boot/BootIntro';
import ProfileGlow from './components/home/ProfileGlow';
import RunCodeBlock from './components/home/RunCodeBlock';
import Explorer from './components/shell/Explorer';
import TopBar from './components/shell/TopBar';
import EditorTabs from './components/shell/EditorTabs';
import Taskbar from './components/shell/Taskbar';
import CommandPalette from './components/shell/CommandPalette';
import ContactWindow from './components/windows/ContactWindow';
import ContestsWindow from './components/windows/ContestsWindow';
import NotFound from './components/windows/NotFound';
import ProjectsWindow from './components/windows/ProjectsWindow';
import SkillsWindow from './components/windows/SkillsWindow';
import { useWorkspaceTabs } from './hooks/useWorkspaceTabs';

const isNotFound = !['/', '/index.html'].includes(window.location.pathname);

function EmptyWorkspace({ onOpen, onSearch }) {
  return (
    <div className="workspace-empty">
      <span className="workspace-empty__watermark" aria-hidden="true">S</span>
      <h2 className="workspace-empty__title">No file open</h2>
      <p className="workspace-empty__hint">Pick a file from the Explorer to start exploring.</p>
      <div className="workspace-empty__actions">
        <button type="button" className="workspace-empty__action" onClick={() => onOpen('about')}>
          Open AboutMe.java
        </button>
        <button type="button" className="workspace-empty__action" onClick={() => onOpen('projects')}>
          Browse Projects.md
        </button>
        <button type="button" className="workspace-empty__action" onClick={onSearch}>
          Press Ctrl+K to search
        </button>
      </div>
    </div>
  );
}

function activeView(id, onNavigate) {
  switch (id) {
    case 'about':
      return (
        <>
          <ProfileGlow onNavigate={onNavigate} />
          <RunCodeBlock onNavigate={onNavigate} />
        </>
      );
    case 'projects':
      return <ProjectsWindow onNavigate={onNavigate} />;
    case 'skills':
      return <SkillsWindow onNavigate={onNavigate} />;
    case 'contests':
      return <ContestsWindow onNavigate={onNavigate} />;
    case 'contact':
      return <ContactWindow onNavigate={onNavigate} />;
    default:
      return null;
  }
}

export default function App() {
  const [introDone, setIntroDone] = useState(() => hasSeenIntro());
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { tabs, openIds, activeId, openTab, closeTab, selectTab } = useWorkspaceTabs(
    ['about', 'projects'],
    'about',
  );

  // Ctrl+K / Cmd+K opens the quick-jump palette; Escape also closes the mobile drawer.
  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      } else if (event.key === 'Escape') {
        setPaletteOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = useCallback(
    (id) => {
      selectTab(id);
      setMobileMenuOpen(false);
      setPaletteOpen(false);
    },
    [selectTab],
  );

  const activeTab = useMemo(() => tabs.find((tab) => tab.id === activeId) ?? null, [tabs, activeId]);

  if (!isNotFound && !introDone) {
    return <BootIntro onComplete={() => setIntroDone(true)} />;
  }

  return (
    <div className="shell">
      <TopBar
        onMenuToggle={() => setMobileMenuOpen((open) => !open)}
        mobileOpen={mobileMenuOpen}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenTab={handleNavigate}
        activeTab={activeTab}
      />
      <Explorer
        tabs={tabs}
        activeId={activeId}
        openIds={openIds}
        onSelect={handleNavigate}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />
      <main className="workspace">
        <EditorTabs
          tabs={tabs}
          openIds={openIds}
          activeId={activeId}
          onSelect={handleNavigate}
          onClose={closeTab}
        />
        <div className="editor-canvas">
          {isNotFound ? (
            <NotFound />
          ) : activeId ? (
            activeView(activeId, handleNavigate)
          ) : (
            <EmptyWorkspace onOpen={openTab} onSearch={() => setPaletteOpen(true)} />
          )}
        </div>
      </main>
      <Taskbar activeTab={activeTab} onOpenTab={handleNavigate} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        tabs={tabs}
        onSelect={handleNavigate}
      />
    </div>
  );
}
