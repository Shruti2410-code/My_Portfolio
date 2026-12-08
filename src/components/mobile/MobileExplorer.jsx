import { useEffect, useRef } from 'react';
import profile from '../../data/profile';
import {
  MOBILE_EXPLORER,
  RESUME_FILE,
  WORKSPACE_FILES,
} from '../../data/workspace';
import { ExternalIcon, FileIcon } from '../shell/Explorer';

export default function MobileExplorer({ open, activeId, onSelect, onClose }) {
  const drawerRef = useRef(null);
  const closeRef = useRef(null);
  const returnFocus = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    returnFocus.current = document.activeElement;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 0);

    return () => {
      window.clearTimeout(timer);
      // Send focus back to the folder button that opened the drawer.
      if (returnFocus.current instanceof HTMLElement && returnFocus.current.isConnected) {
        returnFocus.current.focus();
      }
    };
  }, [open]);

  if (!open) return null;

  const folder = `${profile.name.split(' ')[0].toUpperCase()}-PORTFOLIO`;

  const pickFile = (id) => {
    onSelect?.(id);
    onClose?.();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      onClose?.();
      return;
    }
    if (event.key !== 'Tab') return;

    const focusable = drawerRef.current?.querySelectorAll('button, a[href]');
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <div className="explorer-drawer__backdrop" onClick={onClose} aria-hidden="true" />
      <aside
        className="explorer-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-explorer-title"
        ref={drawerRef}
        onKeyDown={handleKeyDown}
      >
        <div className="explorer-drawer__head">
          <div className="explorer-drawer__heading">
            <p className="explorer-drawer__eyebrow">{folder}</p>
            <h2 className="explorer-drawer__title" id="mobile-explorer-title">
              {MOBILE_EXPLORER.title}
            </h2>
          </div>
          <button
            type="button"
            className="explorer-drawer__close"
            aria-label={MOBILE_EXPLORER.closeLabel}
            onClick={onClose}
            ref={closeRef}
          >
            ×
          </button>
        </div>

        <ul className="explorer-drawer__list">
          {WORKSPACE_FILES.map((file) => {
            const isActive = file.id === activeId;

            return (
              <li key={file.id}>
                <button
                  type="button"
                  className={`explorer-drawer__item${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => pickFile(file.id)}
                >
                  <FileIcon icon={file.icon} ext={file.ext} />
                  <span className="explorer-drawer__text">
                    <span className="explorer-drawer__name">{file.title}</span>
                    <span className="explorer-drawer__hint">{file.hint}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <a
          className="explorer-drawer__item explorer-drawer__item--resume"
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          onClick={onClose}
        >
          <FileIcon icon={RESUME_FILE.icon} ext={RESUME_FILE.ext} />
          <span className="explorer-drawer__text">
            <span className="explorer-drawer__name">{RESUME_FILE.title}</span>
            <span className="explorer-drawer__hint">{RESUME_FILE.hint}</span>
          </span>
          <ExternalIcon />
        </a>
      </aside>
    </>
  );
}
