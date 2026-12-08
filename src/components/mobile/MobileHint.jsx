import { useEffect } from 'react';
import { MOBILE_HINT } from '../../data/workspace';

// One-time hint above the status bar. Any first gesture dismisses it, and the
// chip never receives pointer events, so it cannot block the thing it suggests.
export default function MobileHint({ onDismiss }) {
  useEffect(() => {
    const dismiss = () => onDismiss?.();
    const events = ['pointerdown', 'wheel', 'keydown'];

    events.forEach((type) => {
      window.addEventListener(type, dismiss, { passive: true, once: true });
    });
    return () => {
      events.forEach((type) => window.removeEventListener(type, dismiss));
    };
  }, [onDismiss]);

  const [lead, rest] = MOBILE_HINT.text.split(' · ');

  return (
    <p className="mobile-hint">
      <span>{lead}{' '}</span>
      <span>·{' '}</span>
      <span>{rest}</span>
    </p>
  );
}
