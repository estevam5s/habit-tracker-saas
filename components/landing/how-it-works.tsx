'use client';

import { ScrollReveal } from './scroll-reveal';
import { UserPlus, Layers, CalendarCheck, TrendingUp } from 'lucide-react';

const steps = [
  {
    n: '01',
    icon: UserPlus,
    title: 'Crie sua conta',
    desc: 'Em 30 segundos você está dentro. Sem cartão, sem burocracia — só seu e-mail.',
  },
  {
    n: '02',
    icon: Layers,
    title: 'Defina seus hábitos',
    desc: 'Escolha hábitos prontos da biblioteca ou crie os seus. Agrupe em rotinas por período.',
  },
  {
    n: '03',
    icon: CalendarCheck,
    title: 'Faça check-in diário',
    desc: 'Um toque para concluir. O streak, as estatísticas e os relatórios se atualizam sozinhos.',
  },
  {
    n: '04',
    icon: TrendingUp,
    title: 'Evolua com a IA',
    desc: 'A IA analisa seu padrão, sugere ajustes e planeja sua semana para maximizar consistência.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28" style={{ background: 'var(--canvas)' }}>
      <div className="mx-auto max-w-[1200px] px-6">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="caption text-[#4ade80] tracking-wider uppercase mb-4">
            Como funciona
          </p>
          <h2 className="display-lg text-white mb-5">
            Do zero à consistência em 4 passos.
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {steps.map((s, i) => (
            <ScrollReveal key={s.n} delay={i * 120}>
              <div className="relative rounded-2xl p-7 border border-white/5 h-full" style={{ background: 'var(--surface-1)' }}>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.2)' }}
                  >
                    <s.icon className="h-5 w-5 text-[#4ade80]" />
                  </div>
                  <span className="text-3xl font-medium text-white/10 tracking-tighter">{s.n}</span>
                </div>
                <h3 className="headline text-white mb-2">{s.title}</h3>
                <p className="body-text text-[#999]">{s.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
