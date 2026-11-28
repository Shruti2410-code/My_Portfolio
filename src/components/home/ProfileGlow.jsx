import { useEffect, useState } from 'react';
import contest from '../../data/contest';
import profile from '../../data/profile';
import projects from '../../data/projects';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const TYPE_MS = 70;
const ERASE_MS = 40;
const HOLD_MS = 1400;

const ROLES = profile.roles?.length ? profile.roles : [profile.role];

// Generic UI chrome lives here; all personal text and numbers come from src/data/.
const GREETING = '// available for SDE roles';
const RESUME_LABEL = 'Resume.pdf';
const VIEW_PROJECTS_LABEL = 'View Projects';
const CONTACT_LABEL = 'Contact Me';

export default function ProfileGlow({ onNavigate }) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(reducedMotion ? ROLES[0] : '');
  const [phase, setPhase] = useState(reducedMotion ? 'static' : 'typing');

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

  const stats = [
    {
      id: 'rating',
      tone: 'gold',
      value: contest.rating,
      label: `LeetCode Rating · Top ${contest.topPercent}%`,
      accessible: `LeetCode rating ${contest.rating}, top ${contest.topPercent} percent`,
      tab: 'contests',
    },
    {
      id: 'solved',
      tone: 'run',
      value: contest.problemsSolved,
      label: `Problems Solved · ${contest.longestStreakDays}d Streak`,
      accessible: `${contest.problemsSolved} problems solved, ${contest.longestStreakDays} day streak`,
      tab: 'contests',
    },
    {
      id: 'builds',
      tone: 'info',
      value: projects.length,
      label: 'Java & Spring Boot Builds',
      accessible: `${projects.length} Java and Spring Boot builds`,
      tab: 'projects',
    },
  ];

  return (
    <section className="hero" aria-label="About me">
      <div className="hero__main">
        <div className="hero__avatar-wrap">
          <img
            className="hero__avatar"
            src="/profile.jpg"
            alt={`${profile.name} profile photo`}
            width="104"
            height="104"
          />
          <span className="hero__status" aria-hidden="true" />
        </div>

        <div className="hero__content">
          <p className="hero__greeting">{GREETING}</p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__role">
            <span className="sr-only">{ROLES.join(', ')}</span>
            <span aria-hidden="true" className="hero__role-animated">
              {text}
              {!reducedMotion && <span className="hero__cursor">|</span>}
            </span>
          </p>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <button
              type="button"
              className="hero__cta hero__cta--primary"
              onClick={() => onNavigate?.('projects')}
            >
              {VIEW_PROJECTS_LABEL} <span aria-hidden="true">→</span>
            </button>
            <a
              className="hero__cta hero__cta--secondary"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              {RESUME_LABEL}
            </a>
            <button
              type="button"
              className="hero__cta hero__cta--ghost"
              onClick={() => onNavigate?.('contact')}
            >
              {CONTACT_LABEL}
            </button>
          </div>
        </div>
      </div>

      <div className="hero__stats" aria-label="Highlights">
        {stats.map((stat) => (
          <button
            key={stat.id}
            type="button"
            className={`hero__stat hero__stat--${stat.tone}`}
            onClick={() => onNavigate?.(stat.tab)}
            aria-label={`${stat.accessible} — open ${stat.tab}`}
          >
            <span className="hero__stat__value">{stat.value}</span>
            <span className="hero__stat__label">{stat.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
