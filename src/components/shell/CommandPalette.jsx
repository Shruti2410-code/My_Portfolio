import { useEffect, useMemo, useRef, useState } from 'react';
import profile from '../../data/profile';
import { TAB_DEFS } from '../../hooks/useWorkspaceTabs';
import { FileIcon, GitHubIcon, LeetCodeIcon, LinkedInIcon, SearchIcon } from './Explorer';

const SEARCH_LABEL = 'Search files or jump...';
const QUICK_ACTION_HINT = 'Quick action';

const ACTIONS = [
  { key: 'action-copy-email', label: 'Copy email', hint: QUICK_ACTION_HINT, icon: 'mail', ext: 'java', action: 'copy-email' },
  { key: 'action-resume', label: 'Open Resume.pdf', hint: QUICK_ACTION_HINT, icon: 'pdf', ext: 'pdf', href: profile.resume },
  { key: 'action-github', label: 'Open GitHub', hint: QUICK_ACTION_HINT, icon: 'github', ext: 'link', href: profile.links.github },
  { key: 'action-linkedin', label: 'Open LinkedIn', hint: QUICK_ACTION_HINT, icon: 'linkedin', ext: 'link', href: profile.links.linkedin },
  { key: 'action-leetcode', label: 'Open LeetCode', hint: QUICK_ACTION_HINT, icon: 'leetcode', ext: 'link', href: profile.links.leetcode },
];

function ResultIcon({ entry }) {
  if (entry.icon === 'github') return <GitHubIcon />;
  if (entry.icon === 'linkedin') return <LinkedInIcon />;
  if (entry.icon === 'leetcode') return <LeetCodeIcon />;
  return <FileIcon icon={entry.icon} ext={entry.ext} />;
}

export default function CommandPalette({ open, onClose, tabs, onSelect, onCopyEmail }) {
  const [query, setQuery] = useState('');
  const [highlighted, setHighlighted] = useState(0);
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  const entries = useMemo(() => {
    const source = Array.isArray(tabs) && tabs.length ? tabs : TAB_DEFS;
    const files = source.map((tab) => ({
      key: `file-${tab.id}`,
      id: tab.id,
      label: tab.title,
      hint: `${tab.folder} / ${tab.ext}`,
      keyHint: String(tab.number),
      icon: tab.icon,
      ext: tab.ext,
    }));

    return [...files, ...ACTIONS];
  }, [tabs]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return entries;
    return entries.filter((entry) => `${entry.label} ${entry.hint}`.toLowerCase().includes(needle));
  }, [entries, query]);

  // Remember the trigger so focus can be restored when the dialog closes.
  useEffect(() => {
    if (!open) return undefined;
    previousFocusRef.current = document.activeElement;
    setQuery('');
    setHighlighted(0);
    inputRef.current?.focus();

    return () => {
      const previous = previousFocusRef.current;
      if (previous && typeof previous.focus === 'function') {
        window.requestAnimationFrame(() => previous.focus());
      }
    };
  }, [open]);

  useEffect(() => {
    setHighlighted((index) => (index < results.length ? index : Math.max(results.length - 1, 0)));
  }, [results.length]);

  if (!open) return null;

  const activate = (entry) => {
    if (!entry) return;

    if (entry.action === 'copy-email') {
      onCopyEmail?.();
    } else if (entry.href) {
      window.open(entry.href, '_blank', 'noopener,noreferrer');
    } else {
      onSelect?.(entry.id);
    }

    onClose?.();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose?.();
      return;
    }

    if (event.key === 'Tab') {
      // Keep Tab inside the modal until it is dismissed.
      const focusables = Array.from(
        dialogRef.current?.querySelectorAll('button, input, [href], [tabindex]:not([tabindex="-1"])') ?? [],
      ).filter((element) => !element.disabled);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlighted((index) => (results.length ? (index + 1) % results.length : 0));
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlighted((index) => (results.length ? (index - 1 + results.length) % results.length : 0));
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      activate(results[highlighted]);
    }
  };

  return (
    <div
      className="palette-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Quick jump"
        ref={dialogRef}
        onKeyDown={handleKeyDown}
      >
        <div className="palette__search">
          <SearchIcon />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setHighlighted(0);
            }}
            placeholder={SEARCH_LABEL}
            aria-label={SEARCH_LABEL}
            autoComplete="off"
            spellCheck="false"
          />
          <kbd className="palette__kbd">Esc</kbd>
        </div>

        <div className="palette__results" role="listbox" aria-label="Files and actions">
          {results.length === 0 && (
            <p className="palette__empty">No matching files or actions</p>
          )}
          {results.map((entry, index) => (
            <button
              key={entry.key}
              type="button"
              role="option"
              aria-selected={index === highlighted}
              className={`palette__item${index === highlighted ? ' palette__item--active' : ''}`}
              onMouseEnter={() => setHighlighted(index)}
              onClick={() => activate(entry)}
            >
              <ResultIcon entry={entry} />
              <span className="palette__item-label">{entry.label}</span>
              {entry.keyHint && <kbd className="palette__key" aria-hidden="true">{entry.keyHint}</kbd>}
              <span className="palette__item-hint">{entry.hint}</span>
            </button>
          ))}
        </div>

        <div className="palette__footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>↵</kbd> open</span>
          <span><kbd>Esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}
