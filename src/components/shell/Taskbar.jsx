import { useEffect, useState } from 'react';
import contest from '../../data/contest';
import { BranchIcon } from './Explorer';
import ThemePicker from './ThemePicker';

const BRANCH_LABEL = 'main';
const STACK_LABEL = 'Java 21 · Spring Boot 3';
const ENCODING_LABEL = 'UTF-8';

function formatTime(date) {
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export default function Taskbar({ activeTab, onOpenTab, theme, onThemeChange }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer
      className="taskbar"
      aria-label={activeTab ? `IDE status bar, current file ${activeTab.title}` : 'IDE status bar'}
    >
      <div className="taskbar__left">
        <span className="taskbar__branch">
          <BranchIcon />
          <span>{BRANCH_LABEL}</span>
        </span>
        <span className="taskbar__stack">{STACK_LABEL}</span>
        <ThemePicker theme={theme} onChange={onThemeChange} />
      </div>

      <div className="taskbar__right">
        <button
          type="button"
          className="taskbar__lc"
          onClick={() => onOpenTab?.('contests')}
          title="Contests.json"
        >
          <span className="taskbar__lc-dot" aria-hidden="true" />
          <span>
            LC {contest.rating} · Top {contest.topPercent}%
          </span>
        </button>
        <span className="taskbar__encoding">{ENCODING_LABEL}</span>
        <time className="taskbar__clock" dateTime={now.toISOString()}>
          {formatTime(now)}
        </time>
      </div>
    </footer>
  );
}
