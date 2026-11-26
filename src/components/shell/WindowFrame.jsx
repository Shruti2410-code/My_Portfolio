import { useRef } from 'react';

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
        <span className="window__icon" aria-hidden="true" />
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
        <p className="window__placeholder">{def.body}</p>
      </div>
    </section>
  );
}
