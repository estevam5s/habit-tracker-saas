'use client';

import { useEffect, useRef } from 'react';
import { ScrollReveal } from './scroll-reveal';
import { TrendingUp, ArrowUpRight } from 'lucide-react';
import { anime, easeOutExpo, animeStagger } from './anime';

const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
const consistency = [42, 55, 61, 68, 74, 80, 85, 88, 91, 93, 95, 96];

export function Evolution() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          anime('.evo-bar', {
            scaleY: [0, 1],
            duration: 1000,
            delay: animeStagger(70, { start: 300 }),
            easing: easeOutExpo,
          });
          anime('.evo-line', {
            strokeDashoffset: [800, 0],
            duration: 1800,
            delay: 400,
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

  const max = 100;
  const points = consistency.map((v, i) => {
    const x = (i / (consistency.length - 1)) * 100;
    const y = 100 - (v / max) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <section id="evolution" className="relative py-28" style={{ background: 'var(--canvas)' }}>
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <p className="caption text-[#4ade80] tracking-wider uppercase mb-4">
              Evolução
            </p>
            <h2 className="display-lg text-white mb-5">
              Veja a consistência crescer mês a mês.
            </h2>
            <p className="body-lg text-[#999] mb-8">
              Cada check-in alimenta um gráfico vivo da sua trajetória. Em poucos
              meses você enxerga a curva de evolução — a prova visível de que o
              sistema funciona.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Consistência média', value: '85%' },
                { label: 'Melhor mês', value: 'Jul' },
                { label: 'Hábitos estáveis', value: '14' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl p-4 border border-white/5" style={{ background: 'var(--surface-1)' }}>
                  <p className="text-[11px] text-[#777] mb-1">{s.label}</p>
                  <p className="text-xl font-semibold text-white tracking-tight">{s.value}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div ref={ref} className="rounded-2xl p-6 border border-white/5" style={{ background: 'var(--surface-1)' }}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-[15px] font-semibold text-white">Consistência mensal</h3>
                  <p className="text-[12px] text-[#666]">Taxa de adesão aos hábitos</p>
                </div>
                <div className="flex items-center gap-1 text-[#4ade80] text-[13px] font-medium">
                  <ArrowUpRight className="h-4 w-4" />
                  +129%
                </div>
              </div>

              {/* Line chart */}
              <div className="relative h-44 mb-4">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="evo-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(74,222,128,0.3)" />
                      <stop offset="100%" stopColor="rgba(74,222,128,0)" />
                    </linearGradient>
                  </defs>
                  <polyline
                    className="evo-line"
                    points={points}
                    fill="none"
                    stroke="#4ade80"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    strokeDasharray="800"
                  />
                  <polygon
                    points={`0,100 ${points} 100,100`}
                    fill="url(#evo-grad)"
                  />
                </svg>
                {consistency.map((v, i) => {
                  const x = (i / (consistency.length - 1)) * 100;
                  const y = 100 - (v / max) * 100;
                  return (
                    <div
                      key={i}
                      className="absolute w-1.5 h-1.5 rounded-full bg-[#4ade80] -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${x}%`, top: `${y}%` }}
                    />
                  );
                })}
              </div>

              {/* Month labels */}
              <div className="flex justify-between text-[10px] text-[#666]">
                {months.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
