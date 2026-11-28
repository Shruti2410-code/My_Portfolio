import profile from '../../data/profile';
import { FileIcon, MenuIcon, SearchIcon } from './Explorer';

const RESUME_LABEL = 'Resume.pdf';
const AVAILABILITY_LABEL = 'Open to SDE Roles';
const SEARCH_LABEL = 'Search files or jump...';
const SHORTCUT_LABEL = 'Ctrl+K';
const workspaceTitle = `${profile.name.split(' ')[0].toLowerCase()}-portfolio`;

export default function TopBar({ onMenuToggle, mobileOpen, onOpenPalette, onOpenTab, activeTab }) {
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
      </div>
    </header>
  );
}
