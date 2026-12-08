import { FileIcon } from '../shell/Explorer';
import ThemePicker from '../shell/ThemePicker';
import { STATUS_BAR } from '../../data/workspace';

const pad = (value) => String(value).padStart(2, '0');

// Replaces the old mobile skills ticker: a quiet IDE status bar showing which
// file the scroll-spy is on, the cursor position, and the theme picker.
export default function MobileStatusBar({ file, theme, onThemeChange }) {
  return (
    <footer
      className="mobile-statusbar"
      aria-label={`Editor status bar, current file ${file.title}`}
    >
      <span className="mobile-statusbar__file">
        <FileIcon icon={file.icon} ext={file.ext} />
        <span className="mobile-statusbar__name">{file.title}</span>
      </span>
      <span
        className="mobile-statusbar__position"
        role="group"
        aria-label={`Line ${file.number}, column ${STATUS_BAR.column}`}
      >
        <span aria-hidden="true">{STATUS_BAR.lineLabel} {pad(file.number)}</span>
        <span aria-hidden="true">{STATUS_BAR.columnLabel} {pad(STATUS_BAR.column)}</span>
      </span>
      <ThemePicker theme={theme} onChange={onThemeChange} />
    </footer>
  );
}
