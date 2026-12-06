import { FileIcon } from './Explorer';

export default function EditorTabs({ tabs = [], openIds = [], activeId, onSelect, onClose }) {
  const byId = new Map(tabs.map((tab) => [tab.id, tab]));

  const handleKeyDown = (event, id) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect?.(id);
    }
  };

  return (
    <div className="editor-tabs" role="tablist" aria-label="Open files">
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
            className={`editor-tab${isActive ? ' editor-tab--active' : ''}`}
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
