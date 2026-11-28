import { useEffect, useState } from 'react';

// Types text character by character. When reducedMotion is true, the full text
// is shown immediately so content stays accessible without animation.
export function useTypewriter({ text = '', speed = 45, active = false, reducedMotion = false }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!active) {
      setDisplayed('');
      setDone(false);
      return undefined;
    }

    if (reducedMotion) {
      setDisplayed(text);
      setDone(true);
      return undefined;
    }

    setDisplayed('');
    setDone(false);
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) {
        window.clearInterval(timer);
        setDone(true);
      }
    }, speed);

    return () => window.clearInterval(timer);
  }, [active, reducedMotion, speed, text]);

  return { displayed, done };
}

export default useTypewriter;