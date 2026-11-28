import { useEffect, useState } from 'react';
import profile from '../../data/profile';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export default function SkillsWindow() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [entered, setEntered] = useState(reducedMotion);
  const [toggled, setToggled] = useState({});
  const [active, setActive] = useState({});

  useEffect(() => {
    if (reducedMotion) {
      setEntered(true);
      return undefined;
    }
    const timer = window.setTimeout(() => setEntered(true), 30);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  const setRowActive = (index, value) => {
    setActive((current) => ({ ...current, [index]: value }));
  };

  const toggleProof = (index) => {
    setToggled((current) => ({ ...current, [index]: !current[index] }));
  };

  return (
    <div className={`skills-java${entered ? ' skills-java--entered' : ''}${reducedMotion ? ' skills-java--reduced' : ''}`}>
      <div className="skills-java__row skills-java__row--comment" style={{ '--i': 0 }}>
        <span className="skills-java__ln">1</span>
        <span className="skills-java__code skills-java__code--comment">// what I work with. Hover a line for proof.</span>
      </div>

      {profile.skills.map((skill, index) => {
        const lineNumber = index + 2;
        const hasProof = Boolean(skill.proof);
        const isOpen = Boolean(toggled[index] || active[index]);
        return (
          <div
            key={`${skill.sentence}-${skill.value}`}
            className={`skills-java__entry${isOpen ? ' skills-java__entry--open' : ''}`}
            style={{ '--i': index + 1 }}
            onMouseEnter={() => hasProof && setRowActive(index, true)}
            onMouseLeave={() => hasProof && setRowActive(index, false)}
          >
            <button
              type="button"
              className="skills-java__row skills-java__row--skill"
              onClick={() => hasProof && toggleProof(index)}
              onFocus={() => hasProof && setRowActive(index, true)}
              onBlur={() => hasProof && setRowActive(index, false)}
              aria-expanded={hasProof ? isOpen : undefined}
              aria-controls={hasProof ? `skill-proof-${index}` : undefined}
            >
              <span className="skills-java__ln">{lineNumber}</span>
              <span className="skills-java__code">
                <span className="skills-java__sentence">{skill.sentence}</span>
                <span className="skills-java__arrow" aria-hidden="true">
                  {' -> '}
                </span>
                <span className="skills-java__value">{skill.value}</span>
              </span>
            </button>
            {hasProof && (
              <div
                id={`skill-proof-${index}`}
                className="skills-java__proof"
                aria-hidden={!isOpen}
              >
                <span className="skills-java__ln" aria-hidden="true" />
                <span className="skills-java__code skills-java__code--comment">// {skill.proof}</span>
              </div>
            )}
          </div>
        );
      })}

      <div className="skills-java__row skills-java__row--cursor" style={{ '--i': profile.skills.length + 1 }}>
        <span className="skills-java__ln">{profile.skills.length + 2}</span>
        <span className="skills-java__code">
          <span className="skills-java__cursor" aria-hidden="true">
            |
          </span>
        </span>
      </div>
    </div>
  );
}