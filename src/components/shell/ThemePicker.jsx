import { THEMES, THEME_LABEL } from '../../data/site';

// IDE-style segmented colour-theme chooser. Rendered in the status bar on
// desktop and above the stacked files on mobile.
export default function ThemePicker({ theme, onChange, variant = 'status' }) {
  return (
    <fieldset className={`theme-picker theme-picker--${variant}`}>
      <legend className="sr-only">{THEME_LABEL}</legend>
      <span className="theme-picker__caption" aria-hidden="true">
        {THEME_LABEL}
      </span>
      {THEMES.map((option) => (
        <label
          key={option.id}
          className={`theme-picker__option${theme === option.id ? ' is-selected' : ''}`}
          data-theme-option={option.id}
        >
          <input
            type="radio"
            name={`portfolio-theme-${variant}`}
            value={option.id}
            checked={theme === option.id}
            onChange={() => onChange(option.id)}
          />
          <span className="theme-picker__swatch" aria-hidden="true" />
          <span>{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
