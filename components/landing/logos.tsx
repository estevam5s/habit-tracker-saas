'use client';

import { useEffect, useRef } from 'react';
import { anime, easeOutExpo, animeStagger } from './anime';

const companies = [
  'Northwind',
  'Lumen',
  'Vertex',
  'Cobalt',
  'Apex Labs',
  'Monolith',
  'Quanta',
];

export function Logos() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          anime('.logo-item', {
            opacity: [0, 1],
            translateY: [12, 0],
            duration: 700,
            delay: animeStagger(80),
            easing: easeOutExpo,
          });
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative py-16 border-y border-white/5" style={{ background: 'var(--canvas)' }}>
      <div ref={ref} className="mx-auto max-w-[1100px] px-6">
        <p className="text-center caption text-[#666] mb-8 tracking-wider uppercase">
          Usado por equipes e pessoasas em mais de 60 países
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-16">
          {companies.map((c) => (
            <span
              key={c}
              className="logo-item text-[#555] hover:text-[#999] transition-colors text-xl md:text-2xl font-semibold tracking-tight"
              style={{ opacity: 0, fontFamily: 'Inter, sans-serif' }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
