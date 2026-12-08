import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import profile from './data/profile';
import { WORKSPACE_FILES } from './data/workspace';
import { assembleEmail, copyText } from './utils/clipboard';
import BootIntro, { hasSeenIntro } from './components/boot/BootIntro';
import ProfileGlow from './components/home/ProfileGlow';
import RunCodeBlock from './components/home/RunCodeBlock';
import MobileExplorer from './components/mobile/MobileExplorer';
import MobileHint from './components/mobile/MobileHint';
import MobileStatusBar from './components/mobile/MobileStatusBar';
import MobileWorkspace from './components/mobile/MobileWorkspace';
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
import { useMediaQuery } from './hooks/useMediaQuery';
import { useRevealCards } from './hooks/useRevealCards';
import { useTheme } from './hooks/useTheme';
import { useWorkspaceTabs } from './hooks/useWorkspaceTabs';

const isNotFound = !['/', '/index.html'].includes(window.location.pathname);

// One-time mobile hints. Each flag is written the first time its hint is used.
const FOLDER_HINT_KEY = 'shruti-portfolio:mobile-folder-seen';
const MOBILE_HINT_KEY = 'shruti-portfolio:mobile-hint-seen';

function readStoredFlag(key) {
  try {
    return window.localStorage.getItem(key) === '1';
  } catch {
    // Storage may be blocked; keep the hint available rather than guessing.
    return false;
  }
}

function storeFlag(key) {
  try {
    window.localStorage.setItem(key, '1');
  } catch {
    // Storage blocked: the hint simply shows again next visit.
  }
}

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

function activeView(id, onNavigate, onCopied) {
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
      return <ContactWindow onNavigate={onNavigate} onCopied={onCopied} />;
    default:
      return null;
  }
}

export default function App() {
  const [theme, setTheme] = useTheme();
  const [introDone, setIntroDone] = useState(() => hasSeenIntro());
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [folderHintSeen, setFolderHintSeen] = useState(() => readStoredFlag(FOLDER_HINT_KEY));
  const [mobileHintSeen, setMobileHintSeen] = useState(() => readStoredFlag(MOBILE_HINT_KEY));
  const [toast, setToast] = useState('');
  const [topbarCondensed, setTopbarCondensed] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const toastTimer = useRef(null);
  const mobileRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const { tabs, openIds, activeId, openTab, closeTab, selectTab } = useWorkspaceTabs(
    ['about', 'projects'],
    'about',
  );
  useRevealCards(mobileRef, isMobile && introDone && !isNotFound);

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

  // Mobile tabs scroll to a file window instead of swapping a single active view.
  const scrollToFile = useCallback(
    (id) => {
      const target = document.getElementById(`file-${id}`);
      if (!target) return;
      setActiveSection(id);
      const top = target.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [reducedMotion],
  );

  const handleNavigate = useCallback(
    (id) => {
      if (isMobile) {
        scrollToFile(id);
        setPaletteOpen(false);
        return;
      }
      selectTab(id);
      setMobileMenuOpen(false);
      setPaletteOpen(false);
    },
    [isMobile, scrollToFile, selectTab],
  );

  const showCopied = useCallback(() => {
    setToast('Copied');
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2000);
  }, []);

  const openExplorer = useCallback(() => {
    setMobileMenuOpen(true);
    if (!folderHintSeen) {
      storeFlag(FOLDER_HINT_KEY);
      setFolderHintSeen(true);
    }
  }, [folderHintSeen]);

  // The first pointer, wheel or key event dismisses the one-time hint.
  const dismissMobileHint = useCallback(() => {
    setMobileHintSeen(true);
    storeFlag(MOBILE_HINT_KEY);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await copyText(assembleEmail(profile.emailParts));
      showCopied();
    } catch {
      // Clipboard can be blocked; the mailto link remains available.
    }
  }, [showCopied]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  // Condensed header after ~90px. Tab activation is the scroll-spy below.
  useEffect(() => {
    if (!isMobile || isNotFound || !introDone) return undefined;
    const onScroll = () => setTopbarCondensed(window.scrollY > 90);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [introDone, isMobile, isNotFound]);

  // Scroll-spy: a file becomes active once its title bar has crossed the 40%
  // viewport line. The two root margins collapse the observer root to a
  // zero-height band on that line: whichever window contains the band has had
  // its title bar cross it, so the browser does the position math for us.
  useEffect(() => {
    if (!isMobile || isNotFound || !introDone) return undefined;
    const files = Array.from(document.querySelectorAll('.mobile-file[data-file]'));
    if (!files.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const crossed = entries.find((entry) => entry.isIntersecting);
        if (crossed) setActiveSection(crossed.target.dataset.file);
      },
      { rootMargin: '-40% 0px -60% 0px', threshold: 0 },
    );
    files.forEach((file) => observer.observe(file));
    return () => observer.disconnect();
  }, [introDone, isMobile, isNotFound]);

  // Number keys jump to files in explorer order, but never while typing or in a modal.
  useEffect(() => {
    const onNumberKey = (event) => {
      if (!introDone || !/^[1-9]$/.test(event.key)) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
      ) {
        return;
      }
      if (paletteOpen || mobileMenuOpen || document.querySelector('[aria-modal="true"]')) return;

      const file = WORKSPACE_FILES[Number(event.key) - 1];
      if (!file) return;
      event.preventDefault();
      handleNavigate(file.id);
    };

    window.addEventListener('keydown', onNumberKey);
    return () => window.removeEventListener('keydown', onNumberKey);
  }, [handleNavigate, introDone, mobileMenuOpen, paletteOpen]);

  const activeTab = useMemo(() => tabs.find((tab) => tab.id === activeId) ?? null, [tabs, activeId]);
  const visibleTabId = isMobile ? activeSection : activeId;
  const visibleOpenIds = isMobile ? WORKSPACE_FILES.map((file) => file.id) : openIds;
  const activeFile = useMemo(
    () => WORKSPACE_FILES.find((file) => file.id === activeSection) ?? WORKSPACE_FILES[0],
    [activeSection],
  );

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
        onOpenFiles={openExplorer}
        activeTab={activeTab}
        theme={theme}
        onThemeChange={setTheme}
        condensed={topbarCondensed}
        folderPulse={isMobile && !folderHintSeen}
      />
      <Explorer
        tabs={tabs}
        activeId={visibleTabId}
        openIds={visibleOpenIds}
        onSelect={handleNavigate}
      />
      <main className="workspace">
        <EditorTabs
          tabs={tabs}
          openIds={visibleOpenIds}
          activeId={visibleTabId}
          onSelect={isMobile ? scrollToFile : handleNavigate}
          onClose={isMobile ? undefined : closeTab}
          mobile={isMobile}
        />
        {isMobile ? (
          <div className="editor-canvas editor-canvas--mobile">
            {isNotFound ? (
              <NotFound />
            ) : (
              <MobileWorkspace
                containerRef={mobileRef}
                onNavigate={handleNavigate}
                onCopied={showCopied}
              />
            )}
          </div>
        ) : (
          <div className="editor-canvas">
            {isNotFound ? (
              <NotFound />
            ) : activeId ? (
              activeView(activeId, handleNavigate, showCopied)
            ) : (
              <EmptyWorkspace onOpen={openTab} onSearch={() => setPaletteOpen(true)} />
            )}
          </div>
        )}
      </main>
      <Taskbar
        activeTab={activeTab}
        onOpenTab={handleNavigate}
        theme={theme}
        onThemeChange={setTheme}
      />
      {isMobile && !isNotFound && (
        <MobileExplorer
          open={mobileMenuOpen}
          activeId={activeSection}
          onSelect={handleNavigate}
          onClose={() => setMobileMenuOpen(false)}
        />
      )}
      {isMobile && !isNotFound && !mobileHintSeen && (
        <MobileHint onDismiss={dismissMobileHint} />
      )}
      {isMobile && (
        <MobileStatusBar file={activeFile} theme={theme} onThemeChange={setTheme} />
      )}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        tabs={tabs}
        onSelect={handleNavigate}
        onCopyEmail={handleCopyEmail}
      />
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
