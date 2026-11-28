import { useRef } from 'react';

const WINDOW_ICONS = {
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  folder: (
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
  ),
  trophy: (
    <>
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path d="M7 4h10v4a5 5 0 0 1-10 0V4Z" />
      <path d="M7 6H4v2a3 3 0 0 0 3 3" />
      <path d="M17 6h3v2a3 3 0 0 1-3 3" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
};

export default function WindowFrame({
  def,
  win,
  isActive,
  isMobile = false,
  onFocus,
  onMinimize,
  onMaximize,
  onClose,
  onMove,
  children,
}) {
  const dragRef = useRef(null);
  const style = { zIndex: win.z };

  // On mobile the CSS class makes the window full-screen, so inline geometry is skipped.
  if (!isMobile && !win.maximized && win.rect) {
    style.left = `${win.rect.x}px`;
    style.top = `${win.rect.y}px`;
    style.width = `${win.rect.width}px`;
    style.height = `${win.rect.height}px`;
  }

  const handleTitlePointerDown = (event) => {
    if (event.button !== 0 || isMobile || win.maximized) return;
    if (event.target.closest('button')) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: win.rect.x,
      originY: win.rect.y,
    };
  };

  const handleTitlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    onMove?.(
      def.id,
      drag.originX + (event.clientX - drag.startX),
      drag.originY + (event.clientY - drag.startY),
    );
  };

  const endDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const className = [
    'window',
    isActive ? 'window--active' : '',
    win.maximized ? 'window--maximized' : '',
    isMobile ? 'window--fullscreen' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      className={className}
      style={style}
      role="dialog"
      aria-label={def.title}
      onPointerDown={() => onFocus?.(def.id)}
    >
      <header
        className="window__titlebar"
        onPointerDown={handleTitlePointerDown}
        onPointerMove={handleTitlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <svg
          className="window__icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {WINDOW_ICONS[def.icon] ?? WINDOW_ICONS.folder}
        </svg>
        <span className="window__title">{def.title}</span>
        <div className="window__controls">
          <button
            type="button"
            className="window__control"
            aria-label={`Minimize ${def.title}`}
            onClick={() => onMinimize?.(def.id)}
          >
            &ndash;
          </button>
          <button
            type="button"
            className="window__control"
            aria-label={win.maximized ? `Restore ${def.title}` : `Maximize ${def.title}`}
            onClick={() => onMaximize?.(def.id)}
          >
            {win.maximized ? '\u2750' : '\u25a1'}
          </button>
          <button
            type="button"
            className="window__control window__control--close"
            aria-label={`Close ${def.title}`}
            onClick={() => onClose?.(def.id)}
          >
            &times;
          </button>
        </div>
      </header>
      <div className="window__body">
        {children ?? <p className="window__placeholder">{def.body}</p>}
      </div>
    </section>
  );
}
