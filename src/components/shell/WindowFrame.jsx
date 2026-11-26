export default function WindowFrame({
  def,
  win,
  isActive,
  isMobile = false,
  onFocus,
  onMinimize,
  onMaximize,
  onClose,
}) {
  const style = { zIndex: win.z };

  // On mobile the CSS class makes the window full-screen, so inline geometry is skipped.
  if (!isMobile && !win.maximized && win.rect) {
    style.left = `${win.rect.x}px`;
    style.top = `${win.rect.y}px`;
    style.width = `${win.rect.width}px`;
    style.height = `${win.rect.height}px`;
  }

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
      <header className="window__titlebar">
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
