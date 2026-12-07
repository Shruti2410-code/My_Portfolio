import { useEffect } from 'react';
import { useMediaQuery } from './useMediaQuery';

// Cards that pop in on mobile. Desktop never receives these classes.
const CARD_SELECTOR = [
  '.hero',
  '.hero__stat',
  '.run-code__editor',
  '.run-code__output',
  '.skills-view__entry',
  '.pw-card',
  '.contests-view__card',
  '.contests-view__stat',
  '.contact-view__card',
].join(', ');

const FALLBACK_MS = 1500;

// Find a genuine scroll container. If the window/document scrolls, return null
// so the observer uses the viewport as its root.
function findScrollContainer(root) {
  let element = root?.parentElement;
  while (element && element !== document.body && element !== document.documentElement) {
    const overflowY = window.getComputedStyle(element).overflowY;
    if (/(auto|scroll|overlay)/.test(overflowY) && element.scrollHeight > element.clientHeight + 1) {
      return element;
    }
    element = element.parentElement;
  }
  return null;
}

export function useRevealCards(rootRef, enabled = true, refreshKey = '') {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    // Progressive enhancement: without this effect, no element is ever hidden.
    if (!enabled || reducedMotion) {
      document.documentElement.classList.remove('js-reveal');
      return undefined;
    }

    const root = rootRef.current;
    if (!root) return undefined;

    let observer = null;
    let mutationObserver = null;
    let refreshTimer = 0;
    let fallbackTimer = 0;
    let cancelled = false;

    const cardsInDom = () => Array.from(root.querySelectorAll(CARD_SELECTOR));

    const setup = () => {
      if (cancelled) return;
      const cards = cardsInDom();
      if (cards.length === 0) return;

      // Stagger only true siblings by 60ms.
      cards.forEach((card) => {
        const siblings = card.parentElement
          ? Array.from(card.parentElement.querySelectorAll(CARD_SELECTOR))
          : [];
        card.style.setProperty('--reveal-delay', `${Math.max(siblings.indexOf(card), 0) * 60}ms`);
        card.classList.add('reveal-card');
      });

      if (observer) observer.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('reveal-in');
            observer.unobserve(entry.target);
          }
        },
        {
          root: findScrollContainer(root),
          threshold: 0.01,
          rootMargin: '0px 0px -8% 0px',
        },
      );
      cards.forEach((card) => observer.observe(card));

      // Only after the observer exists do we allow CSS to hide still-pending cards.
      document.documentElement.classList.add('js-reveal');

      window.clearTimeout(fallbackTimer);
      fallbackTimer = window.setTimeout(() => {
        // Nothing may stay hidden if an observer entry never arrives.
        cardsInDom().forEach((card) => card.classList.add('reveal-in'));
      }, FALLBACK_MS);
    };

    setup();

    // Filters, tab switches and project view changes replace DOM nodes; re-scan.
    // Ignore text-node churn (the typewriter retypes every 70ms) so the
    // 1500ms safety timer is never endlessly reset.
    const containsCard = (nodes) =>
      Array.from(nodes).some(
        (node) =>
          node.nodeType === 1 &&
          (node.matches?.(CARD_SELECTOR) || node.querySelector?.(CARD_SELECTOR)),
      );

    mutationObserver = new MutationObserver((mutations) => {
      const relevant = mutations.some(
        (mutation) => containsCard(mutation.addedNodes) || containsCard(mutation.removedNodes),
      );
      if (!relevant) return;
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(setup, 50);
    });
    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      cancelled = true;
      observer?.disconnect();
      mutationObserver?.disconnect();
      window.clearTimeout(refreshTimer);
      window.clearTimeout(fallbackTimer);
      document.documentElement.classList.remove('js-reveal');
    };
  }, [enabled, reducedMotion, refreshKey, rootRef]);
}
