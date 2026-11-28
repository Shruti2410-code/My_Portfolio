import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import contest from '../../data/contest';
import profile from '../../data/profile';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const INTRO_SEEN_KEY = 'shruti-portfolio:intro-seen';

// Fast IDE boot: ~650ms build + ~750ms hello + ~280ms fade ~= 1.7s total.
const LINE_INTERVAL_MS = 180;
const BOOT_MS = 650;
const END_MS = 750;
const FADE_OUT_MS = 280;
const REDUCED_END_MS = 350;

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
  } catch {
    // Storage may be blocked; the intro can replay, but the site still works.
  }
}

export function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

export default function BootIntro({ onComplete }) {
  const boot = profile.boot;
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [visibleLines, setVisibleLines] = useState(0);
  const [phase, setPhase] = useState(() => (reducedMotion ? 'end' : 'boot')); // boot | end | fadeout
  const timers = useRef([]);
  const finishedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const lines = useMemo(
    () =>
      boot.lines.map((line) => {
        if (!line.usesRating) return line;
        return {
          ...line,
          text: line.text
            .replace('{rating}', String(contest.rating))
            .replace('{topPercent}', String(contest.topPercent)),
        };
      }),
    [boot.lines],
  );

  const clearTimers = useCallback(() => {
    for (const timer of timers.current) window.clearTimeout(timer);
    timers.current = [];
  }, []);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearTimers();
    markIntroSeen();
    onCompleteRef.current?.();
  }, [clearTimers]);

  // One orchestrated sequence keeps every timeout in a single ref, so Skip,
  // Escape and unmount can all cancel it cleanly.
  useEffect(() => {
    clearTimers();
    setVisibleLines(0);

    if (reducedMotion) {
      setVisibleLines(lines.length);
      setPhase('end');
      timers.current.push(window.setTimeout(finish, REDUCED_END_MS));
      return clearTimers;
    }

    setPhase('boot');
    lines.forEach((_, index) => {
      timers.current.push(
        window.setTimeout(() => setVisibleLines(index + 1), LINE_INTERVAL_MS * (index + 1)),
      );
    });
    timers.current.push(window.setTimeout(() => setPhase('end'), BOOT_MS));
    timers.current.push(window.setTimeout(() => setPhase('fadeout'), BOOT_MS + END_MS));
    timers.current.push(window.setTimeout(finish, BOOT_MS + END_MS + FADE_OUT_MS));

    return clearTimers;
  }, [clearTimers, finish, lines, reducedMotion]);

  // Skip and Escape dismiss immediately (no fade wait).
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        finish();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finish]);

  const progress = lines.length === 0 ? 0 : (visibleLines / lines.length) * 100;
  const isFadingOut = phase === 'fadeout';

  return (
    <div className="boot-intro" role="dialog" aria-label="Loading portfolio">
      <div className={`boot-intro__card${isFadingOut ? ' boot-intro__card--fadeout' : ''}`}>
        <div className="boot-intro__top">
          <span className="boot-intro__badge" aria-hidden="true">
            S
          </span>
          <span className="boot-intro__header">{boot.header}</span>
          <button type="button" className="boot-intro__skip" onClick={finish}>
            {boot.skip}
          </button>
        </div>

        <div className="boot-intro__content">
          {phase === 'boot' ? (
            <div aria-live="polite">
              <ul className="boot-intro__lines">
                {lines.map((line, index) => (
                  <li
                    key={line.text}
                    className={`boot-intro__line${index < visibleLines ? ' boot-intro__line--visible' : ''}`}
                  >
                    <span className="boot-intro__line-text">{line.text}</span>
                    <span className="boot-intro__tag">[{line.tag}]</span>
                  </li>
                ))}
              </ul>
              <div className="boot-intro__progress" aria-hidden="true">
                <div className="boot-intro__progress-bar" style={{ width: `${progress}%` }} />
              </div>
              <p className="boot-intro__caption">{boot.caption}</p>
            </div>
          ) : (
            <div>
              <p className="boot-intro__success">{boot.buildSuccess}</p>
              <p className="boot-intro__hello">{boot.hello}</p>
              <p className="boot-intro__subline">{boot.subline}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
