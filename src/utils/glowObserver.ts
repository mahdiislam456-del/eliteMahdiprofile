/**
 * Native Intersection Observer utility that triggers a subtle 'glow-in'
 * luminance & bloom reveal on headings and paragraph blocks (`[data-glow]`)
 * as they enter the viewport. Also watches dynamic DOM insertions (e.g. tab/view switches).
 */

export interface GlowObserverHandle {
  disconnect: () => void;
  refresh: () => void;
}

export function startGlobalGlowObserver(): GlowObserverHandle {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { disconnect: () => {}, refresh: () => {} };
  }

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const revealElement = (el: Element) => {
    const delayAttr = el.getAttribute('data-glow-delay');
    if (delayAttr && !prefersReducedMotion) {
      (el as HTMLElement).style.setProperty('--glow-delay', delayAttr);
    }
    el.classList.add('is-glow-visible');
  };

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    document.querySelectorAll('[data-glow]').forEach(revealElement);
    return {
      disconnect: () => {},
      refresh: () => {
        document.querySelectorAll('[data-glow]').forEach(revealElement);
      },
    };
  }

  const observed = new WeakSet<Element>();

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          revealElement(entry.target);
          io.unobserve(entry.target);
        }
      }
    },
    {
      threshold: 0.14,
      rootMargin: '0px 0px -32px 0px',
    }
  );

  const scanAndObserve = () => {
    const targets = document.querySelectorAll('[data-glow]');
    targets.forEach((el) => {
      if (observed.has(el) || el.classList.contains('is-glow-visible')) return;
      observed.add(el);
      io.observe(el);
    });
  };

  scanAndObserve();

  // Watch for newly mounted sections or view-mode switches (e.g. Bento grid / tab switches)
  const mo = new MutationObserver(() => {
    scanAndObserve();
  });

  mo.observe(document.body, {
    childList: true,
    subtree: true,
  });

  return {
    disconnect: () => {
      io.disconnect();
      mo.disconnect();
    },
    refresh: scanAndObserve,
  };
}
