import { useState } from 'react';
import profile from '../../data/profile';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const CATEGORIES = ['All', 'Core', 'Backend', 'Database'];

function lineNumber(index) {
  return String(index + 1).padStart(2, '0');
}

export default function SkillsWindow({ onNavigate }) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [category, setCategory] = useState('All');

  const skills = Array.isArray(profile.skills) ? profile.skills : [];
  const visible = skills
    .map((skill, index) => ({ skill, index }))
    .filter(({ skill }) => category === 'All' || skill.category === category);

  return (
    <div className="skills-view">
      <div className="skills-view__header">
        <div className="skills-view__file">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 3h7l5 5v13H7z" />
            <path d="M14 3v5h5" />
            <path d="m10 13 2 2-2 2M15 17h2" />
          </svg>
          <span>Skills.java</span>
        </div>
        <div className="skills-view__filters" role="group" aria-label="Filter skills by category">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              className={`skills-view__filter${category === item ? ' skills-view__filter--active' : ''}`}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`skills-view__editor${reducedMotion ? '' : ' skills-view__editor--animated'}`}
      >
        {visible.length === 0 && <p className="skills-view__empty">// no skills in this category</p>}

        {visible.map(({ skill, index }, rowIndex) => (
          <div
            key={`${skill.value}-${index}`}
            className="skills-view__entry"
            style={{ '--i': rowIndex }}
            tabIndex={0}
            aria-label={`${skill.sentence} ${skill.value}. ${skill.proof}`}
          >
            <div className="skills-view__row">
              <span className="skills-view__ln" aria-hidden="true">{lineNumber(index)}</span>
              <span className="skills-view__code">
                <span className="skills-view__sentence">{skill.sentence}</span>
                <span className="skills-view__arrow" aria-hidden="true">-&gt;</span>
                <span className="skills-view__value">[{skill.value}]</span>
              </span>
            </div>
            <div className="skills-view__proof">
              <span className="skills-view__ln" aria-hidden="true" />
              <span className="skills-view__code skills-view__proof-code">// {skill.proof}</span>
            </div>
          </div>
        ))}

        <div className="skills-view__row skills-view__row--cursor">
          <span className="skills-view__ln" aria-hidden="true">{lineNumber(skills.length)}</span>
          <span className="skills-view__code">
            <span className="skills-view__cursor" aria-hidden="true">|</span>
          </span>
        </div>
      </div>

      <p className="skills-view__footer">
        // {visible.length} of {skills.length} skills · proofs visible
      </p>
    </div>
  );
}
