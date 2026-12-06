import { useEffect } from 'react';
import { useMediaQuery } from './useMediaQuery';

// Cards that pop in on mobile. Desktop never receives these classes.
const CARD_SELECTOR = [
  '.hero',
  '.hero__stat',
  '.run-code__editor',
  '.run-code__output',
  '.skills-view__editor',
  '.pw-card',
  '.contests-view__card',
  '.contests-view__stat',
  '.contact-view__card',
].join(', ');

export function useRevealCards(rootRef) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const cards = Array.from(root.querySelectorAll(CARD_SELECTOR));
    cards.forEach((card) => card.classList.add('reveal-card'));

    if (reducedMotion) {
      cards.forEach((card) => card.classList.add('reveal-in'));
      return undefined;
    }

    // Siblings enter 60ms apart; the observer then plays each card only once.
    cards.forEach((card) => {
      const siblings = card.parentElement
        ? Array.from(card.parentElement.querySelectorAll(CARD_SELECTOR))
        : [];
      const index = Math.max(siblings.indexOf(card), 0);
      card.style.setProperty('--reveal-delay', `${index * 60}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('reveal-in');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [reducedMotion, rootRef]);
}
