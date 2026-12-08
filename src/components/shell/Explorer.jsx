import { useEffect } from 'react';
import profile from '../../data/profile';
import { EXPLORER_GROUPS } from '../../data/workspace';

// Shared inline SVG primitives for the IDE shell — no icon library, no image assets.
const svg = {
  width: 15,
  height: 15,
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
};

export function FileIcon({ icon, ext }) {
  const className = `file-icon${ext ? ` file-icon--${ext}` : ''}`;

  switch (icon) {
    case 'folder':
      return (
        <svg {...svg} className={className}>
          <path d="M2 4.6h4l1.2 1.5H14v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4.6Z" />
        </svg>
      );
    case 'bolt':
      return (
        <svg {...svg} className={className}>
          <path d="M9.2 1.5 4.2 8.8h3.4L6.8 14.5 12 7.1H8.6l.6-5.6Z" />
        </svg>
      );
    case 'trophy':
      return (
        <svg {...svg} className={className}>
          <path d="M5.2 2.6h5.6v2.8a2.8 2.8 0 0 1-5.6 0V2.6Z" />
          <path d="M5.2 3.6H3.4v1.4a2 2 0 0 0 2 2M10.8 3.6h1.8v1.4a2 2 0 0 1-2 2" />
          <path d="M8 8.2v2.8M5.8 13.4h4.4M6.6 11h2.8" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...svg} className={className}>
          <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
          <path d="m2.6 4.4 5.4 3.9 5.4-3.9" />
        </svg>
      );
    case 'pdf':
      return (
        <svg {...svg} className={className}>
          <path d="M4 1.8h5l3 3v9.4H4V1.8Z" />
          <path d="M9 1.8v3h3" />
          <path d="M6 9h4M6 11.2h4" />
        </svg>
      );
    case 'java':
    default:
      return (
        <svg {...svg} className={className}>
          <path d="M3.2 4.2h7v4.6a3.5 3.5 0 0 1-7 0V4.2Z" />
          <path d="M10.2 5.2h1.4a1.9 1.9 0 0 1 0 3.8h-1.4" />
          <path d="M5.4 2.3c.6.5.6 1.1 0 1.6M8 2.3c.6.5.6 1.1 0 1.6" />
          <path d="M2.4 13.6h9.2" />
        </svg>
      );
  }
}

export function MenuIcon() {
  return (
    <svg {...svg}>
      <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
    </svg>
  );
}

export function FolderIcon() {
  return (
    <svg {...svg} viewBox="0 0 20 20" width="20" height="20">
      <path d="M2.5 5.8h5.2l1.5 1.9h8.3v6.6a1.4 1.4 0 0 1-1.4 1.4H3.9a1.4 1.4 0 0 1-1.4-1.4V5.8Z" />
      <path d="M2.5 9.2h15" />
    </svg>
  );
}

export function ChevronDownIcon() {
  return (
    <svg {...svg}>
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg {...svg}>
      <circle cx="7" cy="7" r="4.4" />
      <path d="m10.4 10.4 3 3" />
    </svg>
  );
}

export function BranchIcon() {
  return (
    <svg {...svg}>
      <circle cx="4" cy="3.6" r="1.5" />
      <circle cx="4" cy="12.4" r="1.5" />
      <circle cx="12" cy="4.4" r="1.5" />
      <path d="M4 5.1v6.8M4 9h5a3 3 0 0 0 3-3V5.9" />
    </svg>
  );
}

export function ExternalIcon() {
  return (
    <svg {...svg}>
      <path d="M9 3h4v4M13 3 8 8" />
      <path d="M11 9.5v2.7a1 1 0 0 1-1 1H3.8a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2.7" />
    </svg>
  );
}

export function GitHubIcon() {
  return (
    <svg {...svg} fill="currentColor" stroke="none">
      <path d="M8 .6a7.4 7.4 0 0 0-2.34 14.42c.37.07.5-.16.5-.35v-1.3c-2.02.44-2.45-.97-2.45-.97-.33-.83-.8-1.05-.8-1.05-.66-.45.05-.44.05-.44.73.05 1.12.75 1.12.75.65 1.12 1.7.8 2.11.61.07-.47.25-.8.46-.98-1.61-.18-3.3-.81-3.3-3.58 0-.79.28-1.44.75-1.95-.08-.18-.33-.92.07-1.91 0 0 .62-.2 2.01.75a7 7 0 0 1 3.66 0c1.39-.95 2.01-.75 2.01-.75.4.99.15 1.73.07 1.91.47.51.75 1.16.75 1.95 0 2.78-1.69 3.4-3.31 3.57.26.23.49.68.49 1.36v2.01c0 .19.13.42.5.35A7.4 7.4 0 0 0 8 .6Z" />
    </svg>
  );
}

export function LinkedInIcon() {
  return (
    <svg {...svg}>
      <rect x="1.6" y="1.6" width="12.8" height="12.8" rx="2.4" />
      <path d="M4.7 6.6v4.6" />
      <circle cx="4.7" cy="4.6" r="0.65" fill="currentColor" stroke="none" />
      <path d="M7.3 11.2V6.6M7.3 8.5c0-1.2.62-2 1.75-2 1.1 0 1.7.75 1.7 2.05v2.65" />
    </svg>
  );
}

export function LeetCodeIcon() {
  return (
    <svg {...svg}>
      <path d="M6.3 3c-1.9 0-2.5.9-2.5 2.6 0 1.2-.4 2-1.6 2.4 1.2.4 1.6 1.2 1.6 2.4 0 1.7.6 2.6 2.5 2.6" />
      <path d="M9.7 3c1.9 0 2.5.9 2.5 2.6 0 1.2.4 2 1.6 2.4-1.2.4-1.6 1.2-1.6 2.4 0 1.7-.6 2.6-2.5 2.6" />
      <path d="M6.6 8h2.8" />
    </svg>
  );
}

const GROUPS = EXPLORER_GROUPS;

const SOCIALS = [
  { key: 'github', label: 'GitHub', Icon: GitHubIcon },
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedInIcon },
  { key: 'leetcode', label: 'LeetCode', Icon: LeetCodeIcon },
];

const RESUME_LABEL = 'Resume.pdf';
const workspaceFolder = `${profile.name.split(' ')[0].toUpperCase()}-PORTFOLIO`;

export default function Explorer({ tabs = [], activeId, openIds = [], onSelect, mobileOpen = false, onCloseMobile }) {
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCloseMobile?.();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const byId = new Map(tabs.map((tab) => [tab.id, tab]));

  const selectFile = (id) => {
    onSelect?.(id);
    if (mobileOpen) onCloseMobile?.();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="explorer__backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside className={`explorer${mobileOpen ? ' explorer--open' : ''}`} aria-label="Explorer">
        <div className="explorer__header">
          <h2 className="explorer__title">Explorer</h2>
          <div className="explorer__folder">
            <ChevronDownIcon />
            <span>{workspaceFolder}</span>
          </div>
        </div>

        <div className="explorer__tree">
          {GROUPS.map((group) => (
            <div className="explorer__group" key={group.label}>
              <div className="explorer__group-label">
                <ChevronDownIcon />
                <span>{group.label}</span>
              </div>
              <ul className="explorer__list">
                {group.ids
                  .map((id) => byId.get(id))
                  .filter(Boolean)
                  .map((tab) => {
                    const isActive = tab.id === activeId;
                    const isOpen = openIds.includes(tab.id);

                    return (
                      <li key={tab.id}>
                        <button
                          type="button"
                          className={`explorer__item${isActive ? ' explorer__item--active' : ''}`}
                          onClick={() => selectFile(tab.id)}
                          aria-current={isActive ? 'page' : undefined}
                          title={`${tab.folder}/${tab.title}`}
                        >
                          <FileIcon icon={tab.icon} ext={tab.ext} />
                          <span className="explorer__item-name">{tab.title}</span>
                          <kbd className="explorer__key" aria-hidden="true">{tab.number}</kbd>
                          {isOpen && <span className="explorer__item-dot" aria-hidden="true" />}
                        </button>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}

          <ul className="explorer__list explorer__list--links">
            <li>
              <a
                className="explorer__item explorer__item--link"
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                onClick={() => mobileOpen && onCloseMobile?.()}
              >
                <FileIcon icon="pdf" ext="pdf" />
                <span className="explorer__item-name">{RESUME_LABEL}</span>
                <ExternalIcon />
              </a>
            </li>
          </ul>
        </div>

        <div className="explorer__footer">
          {SOCIALS.map(({ key, label, Icon }) => {
            const href = profile.links[key];
            if (!href) return null;

            return (
              <a
                key={key}
                className="explorer__social"
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                data-tooltip={label}
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </aside>
    </>
  );
}
