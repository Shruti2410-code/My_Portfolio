import { useEffect, useState } from 'react';
import profile from '../../data/profile';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const TYPE_MS = 70;
const ERASE_MS = 40;
const HOLD_MS = 1400;

export default function ProfileGlow() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const roles = profile.roles?.length ? profile.roles : [profile.role];
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(reducedMotion ? roles[0] : '');
  const [phase, setPhase] = useState(reducedMotion ? 'static' : 'typing');

  useEffect(() => {
    if (reducedMotion) {
      setText(roles[0]);
      setPhase('static');
      return undefined;
    }

    const currentRole = roles[roleIndex];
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
        setRoleIndex((index) => (index + 1) % roles.length);
        setPhase('typing');
      }
    }

    return () => window.clearTimeout(timer);
  }, [phase, reducedMotion, roleIndex, roles, text]);

  return (
    <div className="home-profile">
      <div className="home-profile__photo-wrap">
        <img
          className="home-profile__photo"
          src="/profile.jpg"
          alt={`${profile.name} profile photo`}
          width="130"
          height="130"
        />
      </div>
      <div className="home-profile__text">
        <h1 className="home-profile__name">{profile.name}</h1>
        <p className="home-profile__role">
          <span className="sr-only">{roles[0]}</span>
          <span aria-hidden="true" className="home-profile__role-animated">
            {text}
            {!reducedMotion && <span className="home-profile__cursor">|</span>}
          </span>
        </p>
      </div>
    </div>
  );
}