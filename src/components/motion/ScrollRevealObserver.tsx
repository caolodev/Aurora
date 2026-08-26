'use client';

import { useEffect } from 'react';

export function ScrollRevealObserver() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = reduceMotion ? null : new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer?.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -56px' },
    );

    const observeNodes = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)').forEach((node) => {
        if (reduceMotion) node.classList.add('is-revealed');
        else observer?.observe(node);
      });
    };

    observeNodes();
    const mutations = new MutationObserver(observeNodes);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer?.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
