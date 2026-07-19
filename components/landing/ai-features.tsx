'use client';

import { ScrollReveal } from './scroll-reveal';
import { TiltCard } from './tilt-card';
import { Sparkles, Brain, CalendarRange, Target, FileText, Lightbulb } from 'lucide-react';

const aiFeatures = [
  {
    icon: Lightbulb,
    title: 'Sugestão de hábitos',
    desc: 'A IA recomenda hábitos com base no seu perfil, objetivos e padrão de comportamento.',
  },
  {
    icon: Brain,
    title: 'Organização automática',
    desc: 'Ela agrupa hábitos em rotinas e define o melhor horário para cada um — sem você precisar pensar.',
  },
  {
    icon: CalendarRange,
    title: 'Planejamento semanal',
    desc: 'Recebe um plano da semana toda segunda, calibrado para maximizar sua taxa de adesão.',
  },
  {
    icon: Target,
    title: 'Metas inteligentes',
    desc: 'Quebra metas grandes em marcos alcançáveis e ajusta o ritmo conforme você evolui.',
  },
  {
    icon: FileText,
    title: 'Resumos automáticos',
    desc: 'Toda semana um relatório narrativo explica o que funcionou, o que caiu e o que ajustar.',
  },
  {
    icon: Sparkles,
    title: 'Insights personalizados',
    desc: 'Detecta padrões: "você cumpre 40% mais hábitos quando dorme antes das 23h".',
  },
];

export function AIFeatures() {
  return (
    <section id="ai" className="relative py-28 overflow-hidden" style={{ background: 'var(--canvas)' }}>
      {/* Spotlight gradient card (signature design device) */}
      <div
        data-glow-parallax
        data-speed="0.08"
        className="absolute top-20 right-0 w-[400px] h-[400px] rounded-[30px] pointer-events-none opacity-30"
        style={{
          background:
            'linear-gradient(135deg, rgba(74,222,128,0.3), rgba(34,197,94,0.05))',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative mx-auto max-w-[1200px] px-6">
        <ScrollReveal className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.2)' }}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#4ade80]" />
            <span className="caption text-[#4ade80] tracking-wider uppercase">Recursos inteligentes</span>
          </div>
          <h2 className="display-lg text-white mb-5">
            IA que pensa a sua rotina por você.
          </h2>
          <p className="body-lg text-[#999]">
            O Rhythm aprende seu padrão e age como um coach pessoal: planeja,
            sugere, ajusta e explica. Você só executa.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {aiFeatures.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 80}>
              <TiltCard intensity={5} className="h-full rounded-2xl p-7 border border-white/5 hover:border-[#4ade80]/20 transition-colors"
                style={{ background: 'var(--surface-1)' }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: 'linear-gradient(135deg, rgba(74,222,128,0.2), rgba(34,197,94,0.05))', border: '1px solid rgba(74,222,128,0.2)' }}
                >
                  <f.icon className="h-5 w-5 text-[#4ade80]" />
                </div>
                <h3 className="headline text-white mb-2">{f.title}</h3>
                <p className="body-text text-[#999]">{f.desc}</p>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
