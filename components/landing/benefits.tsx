'use client';

import { ScrollReveal } from './scroll-reveal';
import { TiltCard } from './tilt-card';
import { Compass, LineChart, ShieldCheck, Layers, Clock, Infinity as InfinityIcon } from 'lucide-react';

const benefits = [
  {
    icon: Compass,
    title: 'Foco no que importa',
    desc: 'Organize hábitos por prioridade e período. O Rhythm destaca sempre o próximo passo — sem ruído, sem distração.',
  },
  {
    icon: LineChart,
    title: 'Evolução mensurável',
    desc: 'Cada check-in alimenta gráficos de streak, consistência e desempenho. Você vê o progresso acontecer em tempo real.',
  },
  {
    icon: ShieldCheck,
    title: 'Disciplina estruturada',
    desc: 'Rotinas, metas e lembretes formam um sistema que sustenta a consistência — mesmo nos dias mais caóticos.',
  },
  {
    icon: Layers,
    title: 'Tudo em um só lugar',
    desc: 'Hábitos, calendário, diário, pomodoro e relatórios integrados. Uma única tela para gerenciar sua vida.',
  },
  {
    icon: Clock,
    title: 'Menos esforço, mais resultado',
    desc: 'A IA planeja sua semana, sugere ajustes e resume sua evolução. Você executa — o sistema pensa por você.',
  },
  {
    icon: InfinityIcon,
    title: 'Hábitos que duram',
    desc: 'Gamificação, níveis e conquistas transformam disciplina em hábito de longo prazo — sem parecer uma tarefa.',
  },
];

export function Benefits() {
  return (
    <section className="relative py-28" style={{ background: 'var(--canvas)' }}>
      <div className="mx-auto max-w-[1200px] px-6">
        <ScrollReveal className="max-w-2xl mb-16">
          <p className="caption text-[#4ade80] tracking-wider uppercase mb-4">
            Por que Rhythm
          </p>
          <h2 className="display-lg text-white mb-5">
            Um sistema que sustenta sua consistência.
          </h2>
          <p className="body-lg text-[#999]">
            Não é mais uma lista de tarefas. É a infraestrutura que transforma
            intenção em hábito — e hábito em identidade.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((b, i) => (
            <ScrollReveal key={b.title} delay={i * 80}>
              <TiltCard
                intensity={4}
                className="h-full rounded-2xl p-7 border border-white/5 hover:border-white/10 transition-colors"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(74,222,128,0.15), rgba(34,197,94,0.05))',
                    border: '1px solid rgba(74,222,128,0.2)',
                  }}
                >
                  <b.icon className="h-5 w-5 text-[#4ade80]" />
                </div>
                <h3 className="headline text-white mb-2">{b.title}</h3>
                <p className="body-text text-[#999]">{b.desc}</p>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
