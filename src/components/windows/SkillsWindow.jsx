import profile from '../../data/profile';

export default function SkillsWindow() {
  return (
    <div className="skills-window">
      <p className="skills-window__comment">// what I work with</p>
      <ul className="skills-window__list">
        {profile.skills.map((skill) => (
          <li key={`${skill.sentence}-${skill.value}`} className="skills-window__item">
            <span className="skills-window__sentence">{skill.sentence}</span>
            <span className="skills-window__arrow" aria-hidden="true">
              {' -> '}
            </span>
            <span className="skills-window__value">{skill.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}