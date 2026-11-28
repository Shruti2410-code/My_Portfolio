import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import contest from '../../data/contest';
import profile from '../../data/profile';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useTypewriter } from '../../hooks/useTypewriter';

const INTRO_SEEN_KEY = 'shruti-portfolio:intro-seen';
const LINE_DELAY = 450;
const HOLD_MS = 1000;
const HOLD_REDUCED_MS = 500;
const FADE_OUT_MS = 300;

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
  const [phase, setPhase] = useState('boot'); // boot | end | fadeout
  const [showIm, setShowIm] = useState(false);
  const timers = useRef([]);
  const finishedRef = useRef(false);

  const lines = useMemo(
    () =>
      boot.lines.map((line) =>
        line.usesRating ? { ...line, text: line.text.replace('{rating}', String(contest.rating)) } : line,
      ),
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
    onComplete?.();
  }, [clearTimers, onComplete]);

  const startFadeOut = useCallback(() => {
    setPhase('fadeout');
    timers.current.push(window.setTimeout(finish, FADE_OUT_MS));
  }, [finish]);

  const { displayed: helloText, done: helloDone } = useTypewriter({
    text: boot.hello,
    speed: 45,
    active: phase !== 'boot',
    reducedMotion,
  });

  // Reveal boot lines one by one, then move to the end state.
  useEffect(() => {
    if (phase !== 'boot') return undefined;
    clearTimers();
    setVisibleLines(0);

    if (reducedMotion) {
      setVisibleLines(lines.length);
      timers.current.push(window.setTimeout(() => setPhase('end'), 120));
      return clearTimers;
    }

    lines.forEach((_, index) => {
      timers.current.push(
        window.setTimeout(() => {
          setVisibleLines(index + 1);
          if (index === lines.length - 1) {
            timers.current.push(window.setTimeout(() => setPhase('end'), LINE_DELAY));
          }
        }, LINE_DELAY * (index + 1)),
      );
    });

    return clearTimers;
  }, [clearTimers, lines, phase, reducedMotion]);

  // After hello finishes, reveal "I'm Shruti :)", hold, then fade out.
  useEffect(() => {
    if (phase !== 'end' || !helloDone || showIm) return undefined;
    const revealDelay = reducedMotion ? 0 : 120;
    const holdDelay = reducedMotion ? HOLD_REDUCED_MS : HOLD_MS;

    timers.current.push(
      window.setTimeout(() => {
        setShowIm(true);
        timers.current.push(window.setTimeout(startFadeOut, holdDelay));
      }, revealDelay),
    );

    return undefined;
  }, [helloDone, phase, reducedMotion, showIm, startFadeOut]);

  // Esc skips the intro. Skip is also a real keyboard-reachable button.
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

  useEffect(() => () => clearTimers(), [clearTimers]);

  const progress = lines.length === 0 ? 0 : (visibleLines / lines.length) * 100;

  return (
    <div className={`boot${phase === 'fadeout' ? ' boot--fadeout' : ''}`} role="dialog" aria-label="Intro">
      <button type="button" className="boot__skip" onClick={finish}>
        {boot.skip}
      </button>

      <div className="boot__center">
        {phase === 'boot' ? (
          <div className="boot__build" aria-live="polite">
            <p className="boot__header">{boot.header}</p>
            <ul className="boot__lines">
              {lines.map((line, index) => (
                <li
                  key={line.text}
                  className={`boot__line${index < visibleLines ? ' boot__line--visible' : ''}`}
                >
                  <span className="boot__line-text">{line.text}</span>
                  <span className="boot__tag">[{line.tag}]</span>
                </li>
              ))}
            </ul>
            <div className="boot__progress" aria-hidden="true">
              <div className="boot__progress-bar" style={{ width: `${progress}%` }} />
            </div>
            <p className="boot__caption">{boot.caption}</p>
          </div>
        ) : (
          <div className="boot__end">
            <p className="boot__success">{boot.buildSuccess}</p>
            <p className="boot__hello" aria-label={boot.hello}>
              <span>{helloText}</span>
              <span className="boot__cursor" aria-hidden="true">
                |
              </span>
            </p>
            <p className={`boot__im${showIm ? ' boot__im--visible' : ''}`}>{boot.imShruti}</p>
          </div>
        )}
      </div>
    </div>
  );
}