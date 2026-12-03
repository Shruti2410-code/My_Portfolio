import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import contest from '../../data/contest';
import profile from '../../data/profile';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const INTRO_SEEN_KEY = 'shruti-portfolio:intro-seen';

// Every duration for the intro lives here. The sequence adds up to exactly
// 3 * 350 + 250 + 500 + 500 + 900 + 300 = 3500ms.
const TIMING = {
  LINE_DELAY_MS: 350,
  PAUSE_AFTER_LINES_MS: 250,
  HELLO_HOLD_MS: 500,
  FINAL_DELAY_MS: 500,
  FINAL_HOLD_MS: 900,
  FADE_OUT_MS: 300,
  REDUCED_END_MS: 350,
};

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
  const [phase, setPhase] = useState(() => (reducedMotion ? 'end' : 'boot')); // boot | hello | end | fadeout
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

  // The first line appears after one LINE_DELAY_MS, so the timeline below
  // starts from the last line's reveal time, not from zero.
  const helloAt = lines.length * TIMING.LINE_DELAY_MS + TIMING.PAUSE_AFTER_LINES_MS;
  const finalAt = helloAt + TIMING.HELLO_HOLD_MS + TIMING.FINAL_DELAY_MS;
  const fadeAt = finalAt + TIMING.FINAL_HOLD_MS;
  const finishAt = fadeAt + TIMING.FADE_OUT_MS;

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
      timers.current.push(window.setTimeout(finish, TIMING.REDUCED_END_MS));
      return clearTimers;
    }

    setPhase('boot');
    lines.forEach((_, index) => {
      timers.current.push(
        window.setTimeout(() => setVisibleLines(index + 1), TIMING.LINE_DELAY_MS * (index + 1)),
      );
    });
    timers.current.push(window.setTimeout(() => setPhase('hello'), helloAt));
    timers.current.push(window.setTimeout(() => setPhase('end'), finalAt));
    timers.current.push(window.setTimeout(() => setPhase('fadeout'), fadeAt));
    timers.current.push(window.setTimeout(finish, finishAt));

    return clearTimers;
  }, [clearTimers, fadeAt, finish, finalAt, helloAt, lines, reducedMotion]);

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

  // BUILD SUCCESS is the final progress step, so the bar only hits 100%
  // when that line appears.
  const progressSteps = lines.length + 1;
  const completedSteps = phase === 'boot' ? visibleLines : progressSteps;
  const progress = progressSteps === 0 ? 0 : (completedSteps / progressSteps) * 100;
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
          <div aria-live="polite">
            {phase === 'boot' ? (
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
            ) : phase === 'hello' ? (
              <p className="boot-intro__hello">{boot.hello}</p>
            ) : (
              <div>
                <p className="boot-intro__success">{boot.buildSuccess}</p>
                <p className="boot-intro__hello">{boot.hello}</p>
                <p className="boot-intro__im">{boot.imShruti}</p>
              </div>
            )}

            <div className="boot-intro__progress" aria-hidden="true">
              <div className="boot-intro__progress-bar" style={{ width: `${progress}%` }} />
            </div>
            {phase === 'boot' && <p className="boot-intro__caption">{boot.caption}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
