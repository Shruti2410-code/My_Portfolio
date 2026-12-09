import { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { FileIcon } from './Explorer';

const PULSE_MS = 700;

export default function EditorTabs({ tabs = [], openIds = [], activeId, onSelect, onClose, mobile = false }) {
  const byId = new Map(tabs.map((tab) => [tab.id, tab]));
  const stripRef = useRef(null);
  const [pulseId, setPulseId] = useState(null);
  const [fadeRight, setFadeRight] = useState(false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  // Mobile only: keep the active tab centred in the scroller and pulse it once
  // so the scroll-spy change is visible without a scrollbar. Desktop is untouched.
  useEffect(() => {
    if (!mobile || !activeId) return undefined;

    const strip = stripRef.current;
    const tab = strip
      ? Array.from(strip.querySelectorAll('.editor-tab')).find(
          (item) => item.dataset.tabId === activeId,
        )
      : null;
    if (!strip || !tab) return undefined;

    const left = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
    strip.scrollTo({ left: Math.max(0, left), behavior: reducedMotion ? 'auto' : 'smooth' });
    setPulseId(activeId);

    const timer = window.setTimeout(() => setPulseId(null), PULSE_MS);
    return () => window.clearTimeout(timer);
  }, [activeId, mobile, reducedMotion]);

  // Mobile only: fade the right edge while more tabs are off-screen, and take
  // the mask away at the end so the last file stays fully readable.
  useEffect(() => {
    if (!mobile) {
      setFadeRight(false);
      return undefined;
    }

    const strip = stripRef.current;
    if (!strip) return undefined;

    let alive = true;
    const update = () => {
      if (!alive) return;
      const max = strip.scrollWidth - strip.clientWidth;
      setFadeRight(max > 1 && strip.scrollLeft < max - 1);
    };

    update();
    strip.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    document.fonts?.ready.then(update);

    return () => {
      alive = false;
      strip.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [mobile]);

  const handleKeyDown = (event, id) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect?.(id);
    }
  };

  return (
    <div
      className={`editor-tabs${mobile && fadeRight ? ' editor-tabs--fade-right' : ''}`}
      role="tablist"
      aria-label="Open files"
      ref={stripRef}
    >
      {openIds.map((id) => {
        const tab = byId.get(id);
        if (!tab) return null;

        const isActive = id === activeId;

        return (
          <div
            key={id}
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            data-tab-id={id}
            className={`editor-tab${isActive ? ' editor-tab--active' : ''}${
              mobile && pulseId === id ? ' editor-tab--pulse' : ''
            }`}
            onClick={() => onSelect?.(id)}
            onAuxClick={(event) => {
              if (event.button === 1) {
                event.preventDefault();
                onClose?.(id);
              }
            }}
            onKeyDown={(event) => handleKeyDown(event, id)}
          >
            <FileIcon icon={tab.icon} ext={tab.ext} />
            <span className="editor-tab__title">{tab.title}</span>
            <button
              type="button"
              className="editor-tab__close"
              aria-label={`Close ${tab.title}`}
              onClick={(event) => {
                event.stopPropagation();
                onClose?.(id);
              }}
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}
