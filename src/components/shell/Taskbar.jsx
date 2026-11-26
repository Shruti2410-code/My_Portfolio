import { useEffect, useState } from 'react';

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function Taskbar({ defs, windows, activeId, onSelect }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const openDefs = defs.filter((def) => windows[def.id]?.open);

  return (
    <footer className="taskbar">
      <div className="taskbar__logo" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="taskbar__windows">
        {openDefs.map((def) => (
          <button
            key={def.id}
            type="button"
            className={`taskbar__button${activeId === def.id ? ' taskbar__button--active' : ''}`}
            onClick={() => onSelect?.(def.id)}
            title={def.title}
          >
            {def.title}
          </button>
        ))}
      </div>
      <time className="taskbar__clock" dateTime={now.toISOString()}>
        {formatTime(now)}
      </time>
    </footer>
  );
}
