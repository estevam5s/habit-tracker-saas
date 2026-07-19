'use client';

import { useEffect, useRef } from 'react';
import { anime, easeOutExpo } from './anime';

/**
 * Scroll-driven effects using anime.js:
 * - Parallax on elements with [data-parallax] (speed via data-speed)
 * - Fade/translate reveal on [data-reveal]
 * - Section heading accent line draw on [data-line]
 */
export function ScrollEffects() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;

      // Parallax elements
      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.speed || '0.3');
        el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
      });

      // Section glow parallax
      document.querySelectorAll<HTMLElement>('[data-glow-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.speed || '0.15');
        el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Reveal on scroll using IntersectionObserver + anime
    const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = parseFloat(el.dataset.delay || '0');
            anime(el, {
              opacity: [0, 1],
              translateY: [parseInt(el.dataset.ty || '30', 10), 0],
              scale: [parseFloat(el.dataset.scale || '1'), 1],
              filter: ['blur(10px)', 'blur(0px)'],
              duration: 1000,
              delay,
              ease: easeOutExpo,
            });
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
    );
    revealEls.forEach((el) => {
      (el as HTMLElement).style.opacity = '0';
      obs.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      obs.disconnect();
    };
  }, []);

  return <div ref={ref} aria-hidden="true" style={{ display: 'none' }} />;
}
