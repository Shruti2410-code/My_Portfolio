import { DARK_THEME_ID, LIGHT_THEME_ID, THEME_TOGGLE_LABEL } from '../../data/site';

// Inline SVG keeps the switch dependency-free; no picture emojis anywhere.
function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

// One-click light/dark switch. The icon and label describe the theme you'll
// get after clicking, so the button also makes sense to screen readers.
export default function ThemeToggle({ theme, onChange, tabIndex, mobile = false }) {
  const isDark = theme === DARK_THEME_ID;
  const nextTheme = isDark ? LIGHT_THEME_ID : DARK_THEME_ID;
  const label = isDark ? THEME_TOGGLE_LABEL.toLight : THEME_TOGGLE_LABEL.toDark;

  return (
    <button
      type="button"
      className={`theme-toggle${mobile ? ' theme-toggle--mobile' : ''}`}
      onClick={() => onChange(nextTheme)}
      aria-label={label}
      title={label}
      tabIndex={tabIndex}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
