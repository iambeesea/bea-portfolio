'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Adds .is-in to every [data-reveal] element as it scrolls into view, once.
 * One observer for the whole page; the animations themselves are plain CSS
 * (see globals.css), so this is the only script the reveal system needs.
 * Elements added later (a filtered grid, for example) are picked up too.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const instant = !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = instant
      ? null
      : new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              entry.target.classList.add('is-in');
              observer?.unobserve(entry.target);
            }
          },
          { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
        );

    const watch = (root: ParentNode) => {
      const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'));
      if (root instanceof HTMLElement && root.matches('[data-reveal]:not(.is-in)')) items.push(root);
      for (const el of items) {
        if (observer) observer.observe(el);
        else el.classList.add('is-in');
      }
    };

    watch(document);
    const mutations = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => n instanceof HTMLElement && watch(n));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer?.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);

  return null;
}
