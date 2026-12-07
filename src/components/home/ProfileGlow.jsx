import { useEffect, useRef, useState } from 'react';
import heroStats from '../../data/stats';
import { ABOUT, CONTACT, HERO_HEADLINE } from '../../data/site';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const TYPE_MS = 70;
const ERASE_MS = 40;
const HOLD_MS = 1400;
const COUNT_MS = 1200;

const ROLES = ABOUT.roles?.length ? ABOUT.roles : [ABOUT.role];

// easeOutCubic: quick at the start, gently settling on the exact final number.
function easeOutCubic(progress) {
  return 1 - (1 - progress) ** 3;
}

// Splits a headline line so only the accent word is italic and colour-tinted.
function HeadlineLine({ text, accentWord }) {
  const parts = text.split(accentWord);
  if (parts.length === 1) return text;
  return (
    <>
      {parts[0]}
      <em className="hero__headline-accent">{accentWord}</em>
      {parts[1]}
    </>
  );
}

export default function ProfileGlow({ onNavigate }) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(reducedMotion ? ROLES[0] : '');
  const [phase, setPhase] = useState(reducedMotion ? 'static' : 'typing');
  const [counts, setCounts] = useState(() =>
    heroStats.map((stat) => (reducedMotion ? stat.value : 0)),
  );
  const statsRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) {
      setText(ROLES[0]);
      setPhase('static');
      return undefined;
    }

    const currentRole = ROLES[roleIndex];
    let timer;

    if (phase === 'typing') {
      if (text.length < currentRole.length) {
        timer = window.setTimeout(() => {
          setText(currentRole.slice(0, text.length + 1));
        }, TYPE_MS);
      } else {
        timer = window.setTimeout(() => setPhase('erasing'), HOLD_MS);
      }
    } else if (phase === 'erasing') {
      if (text.length > 0) {
        timer = window.setTimeout(() => {
          setText(currentRole.slice(0, text.length - 1));
        }, ERASE_MS);
      } else {
        setRoleIndex((index) => (index + 1) % ROLES.length);
        setPhase('typing');
      }
    }

    return () => window.clearTimeout(timer);
  }, [phase, reducedMotion, roleIndex, text]);

  // Count each stat up once, the first time the hero becomes visible.
  useEffect(() => {
    const finalValues = heroStats.map((stat) => stat.value);
    if (reducedMotion) {
      setCounts(finalValues);
      return undefined;
    }

    const node = statsRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setCounts(finalValues);
      return undefined;
    }

    const duration = isMobile ? 800 : COUNT_MS;
    let frame = 0;
    let doneTimer = 0;
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((entry) => entry.isIntersecting)) return;
        started = true;
        observer.disconnect();

        const start = performance.now();
        const finish = () => {
          window.cancelAnimationFrame(frame);
          setCounts(finalValues);
        };
        const tick = (now) => {
          const progress = Math.min(Math.max((now - start) / duration, 0), 1);
          const eased = easeOutCubic(progress);
          setCounts(heroStats.map((stat) => Math.round(stat.value * eased)));
          if (progress < 1) frame = window.requestAnimationFrame(tick);
          else finish();
        };
        frame = window.requestAnimationFrame(tick);
        // Safety net for browsers that pause requestAnimationFrame in background tabs.
        doneTimer = window.setTimeout(finish, duration + 150);
      },
      { threshold: 0.2 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.clearTimeout(doneTimer);
    };
  }, [isMobile, reducedMotion]);

  return (
    <section className="hero" aria-label="About me">
      <div className="hero__main">
        <div className="hero__avatar-wrap">
          <img
            className="hero__avatar"
            src="/images/profile.webp"
            alt={ABOUT.name}
            width="160"
            height="160"
          />
          <span
            className="hero__status"
            role="img"
            aria-label={ABOUT.availableLabel}
            title={ABOUT.availableTooltip}
            data-tooltip={ABOUT.availableTooltip}
          />
        </div>

        <div className="hero__content">
          <p className="hero__greeting">{ABOUT.greeting}</p>
          <h1 className="hero__name">{ABOUT.name}</h1>
          <p className="hero__role">
            <span className="sr-only">{ROLES.join(', ')}</span>
            <span aria-hidden="true" className="hero__role-animated">
              {text}
              <span className="hero__cursor">|</span>
            </span>
          </p>
          <h2 className="hero__headline">
            {HERO_HEADLINE.lines.map((line, index) => (
              <span
                key={line}
                className="hero__headline-line"
                style={{ animationDelay: index === 0 ? '0ms' : '400ms' }}
              >
                <HeadlineLine text={line} accentWord={HERO_HEADLINE.accentWord} />
              </span>
            ))}
          </h2>
          <p className="hero__proof">{HERO_HEADLINE.proof}</p>
          <p className="hero__tagline">{ABOUT.summary}</p>
          <p className="hero__tagline">{ABOUT.educationLine}</p>

          <div className="hero__actions">
            <button
              type="button"
              className="hero__cta hero__cta--primary"
              onClick={() => onNavigate?.('projects')}
            >
              {ABOUT.viewProjectsLabel} <span aria-hidden="true">→</span>
            </button>
            <a
              className="hero__cta hero__cta--secondary"
              href={CONTACT.resumePath}
              target="_blank"
              rel="noreferrer"
            >
              {ABOUT.resumeLinkLabel}
            </a>
            <button
              type="button"
              className="hero__cta hero__cta--ghost"
              onClick={() => onNavigate?.('contact')}
            >
              {ABOUT.contactLabel}
            </button>
          </div>
        </div>
      </div>

      <div className="hero__stats" ref={statsRef} aria-label="Highlights">
        {heroStats.map((stat, index) => (
          <button
            key={stat.id}
            type="button"
            className={`hero__stat hero__stat--${stat.tone}`}
            onClick={() => onNavigate?.(stat.tab)}
            aria-label={`${stat.accessible} — open ${stat.tab}`}
          >
            <span className="hero__stat__value" aria-label={String(stat.value)}>
              {counts[index]}
            </span>
            <span className="hero__stat__label">{stat.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
