import profile from '../../data/profile';
import { MOBILE_EXPLORER } from '../../data/workspace';
import { FileIcon, FolderIcon, MenuIcon, SearchIcon } from './Explorer';
import ThemeToggle from './ThemeToggle';

const RESUME_LABEL = 'Resume.pdf';
const AVAILABILITY_LABEL = 'Open to SDE Roles';
const MOBILE_AVAILABILITY_LABEL = 'Open to SDE roles';
const SEARCH_LABEL = 'Search files or jump...';
const SHORTCUT_LABEL = 'Ctrl+K';
const workspaceTitle = `${profile.name.split(' ')[0].toLowerCase()}-portfolio`;

export default function TopBar({
  onMenuToggle,
  mobileOpen,
  onOpenPalette,
  onOpenTab,
  onOpenFiles,
  activeTab,
  theme,
  onThemeChange,
  condensed = false,
  folderPulse = false,
}) {
  const folderClassName = `topbar__folder${folderPulse ? ' is-pulsing' : ''}`;

  return (
    <header className="topbar">
      <div className="topbar__left">
        <button
          type="button"
          className="topbar__menu"
          onClick={onMenuToggle}
          aria-label="Toggle Explorer"
          aria-expanded={mobileOpen}
        >
          <MenuIcon />
        </button>
        <span className="topbar__monogram" aria-hidden="true">{profile.name.charAt(0)}</span>
        <span className="topbar__workspace">{workspaceTitle}</span>
        {activeTab && (
          <span className="topbar__breadcrumb">
            <span className="topbar__crumb-folder">{activeTab.folder}</span>
            <span className="topbar__crumb-sep" aria-hidden="true">/</span>
            <span className="topbar__crumb-file">{activeTab.title}</span>
          </span>
        )}
      </div>

      <button
        type="button"
        className="topbar__command"
        onClick={onOpenPalette}
        aria-label={SEARCH_LABEL}
      >
        <SearchIcon />
        <span className="topbar__command-text">{SEARCH_LABEL}</span>
        <kbd className="topbar__kbd">{SHORTCUT_LABEL}</kbd>
      </button>

      <div className="topbar__right">
        <button
          type="button"
          className="topbar__availability"
          onClick={() => onOpenTab?.('contact')}
          aria-label={AVAILABILITY_LABEL}
        >
          <span className="topbar__status-dot" aria-hidden="true" />
          <span className="topbar__availability-text">{AVAILABILITY_LABEL}</span>
        </button>
        <a className="topbar__resume" href={profile.resume} target="_blank" rel="noreferrer">
          <FileIcon icon="pdf" ext="pdf" />
          <span>{RESUME_LABEL}</span>
        </a>
        <ThemeToggle theme={theme} onChange={onThemeChange} />
      </div>

      {/* Mobile-only states: CSS swaps these at <=768px. */}
      <div className="topbar__mobile topbar__mobile--initial" aria-hidden={condensed}>
        <button
          type="button"
          className={folderClassName}
          onClick={onOpenFiles}
          aria-label={MOBILE_EXPLORER.openLabel}
          aria-expanded={mobileOpen}
          tabIndex={condensed ? -1 : 0}
        >
          <FolderIcon />
        </button>
        <span className="topbar__monogram" aria-hidden="true">{profile.name.charAt(0)}</span>
        <span className="topbar__workspace">{workspaceTitle}</span>
        <button
          type="button"
          className="topbar__availability topbar__availability--mobile"
          onClick={() => onOpenTab?.('contact')}
          tabIndex={condensed ? -1 : 0}
        >
          <span className="topbar__status-dot" aria-hidden="true" />
          <span>{MOBILE_AVAILABILITY_LABEL}</span>
        </button>
        <ThemeToggle
          theme={theme}
          onChange={onThemeChange}
          mobile
          tabIndex={condensed ? -1 : 0}
        />
      </div>

      <div
        className={`topbar__mobile topbar__mobile--condensed${condensed ? ' is-visible' : ''}`}
        aria-hidden={!condensed}
      >
        <button
          type="button"
          className={folderClassName}
          onClick={onOpenFiles}
          aria-label={MOBILE_EXPLORER.openLabel}
          aria-expanded={mobileOpen}
          tabIndex={condensed ? 0 : -1}
        >
          <FolderIcon />
        </button>
        <span className="topbar__avatar-wrap">
          <img
            className="topbar__avatar"
            src="/images/profile.webp"
            alt={profile.name}
            width="32"
            height="32"
          />
          <span className="topbar__avatar-dot" aria-hidden="true" />
        </span>
        <span className="topbar__identity">
          <span className="topbar__fullname">{profile.name}</span>
          <span className="topbar__role">{profile.role}</span>
        </span>
        <a
          className="topbar__resume-mobile"
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          tabIndex={condensed ? 0 : -1}
        >
          Resume
        </a>
        <ThemeToggle
          theme={theme}
          onChange={onThemeChange}
          mobile
          tabIndex={condensed ? 0 : -1}
        />
      </div>
    </header>
  );
}
