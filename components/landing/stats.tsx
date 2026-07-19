'use client';

import { Counter } from './counter';
import { ScrollReveal } from './scroll-reveal';

const stats = [
  { to: 250000, suffix: '+', label: 'Hábitos concluídos', decimals: 0 },
  { to: 40000, suffix: '+', label: 'Usuários ativos', decimals: 0 },
  { to: 98, suffix: '%', label: 'Satisfação', decimals: 0 },
  { to: 5000000, suffix: '+', label: 'Check-ins diários', decimals: 0 },
];

export function Stats() {
  return (
    <section className="relative py-24" style={{ background: 'var(--canvas)' }}>
      <div className="mx-auto max-w-[1100px] px-6">
        <ScrollReveal className="text-center mb-14">
          <p className="caption text-[#4ade80] tracking-wider uppercase mb-3">
            Números reais
          </p>
          <h2 className="display-lg text-white">
            Consistência em escala.
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
          {stats.map((s, i) => (
            <ScrollReveal
              key={s.label}
              delay={i * 100}
              className="p-8 md:p-10 text-center"
              as="div"
            >
              <div
                className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-2"
                style={{ letterSpacing: '-0.03em' }}
              >
                <Counter to={s.to} suffix={s.suffix} decimals={s.decimals} />
              </div>
              <p className="body-sm text-[#999]">{s.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
