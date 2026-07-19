'use client';

import { PageTemplate, InfoCard } from '@/components/landing/page-template';
import { Video, Calendar, Users, Zap } from 'lucide-react';

export default function WebinarsRoute() {
  const features = [
    { icon: Video, title: 'Ao vivo e gravado', desc: 'Participe ao vivo ou assista quando quiser — todos os webinars ficam disponíveis.' },
    { icon: Calendar, title: 'Mensais', desc: 'Todo mês um novo tema, com especialistas convidados.' },
    { icon: Users, title: 'Para todos os níveis', desc: 'Do iniciante ao avançado — conteúdo prático e acionável.' },
    { icon: Zap, title: 'Gratuito', desc: 'Webinars gratuitos para toda a comunidade Rhythm.' },
  ];

  return (
    <PageTemplate
      eyebrow="Webinars"
      title="Aprenda com especialistas."
      subtitle="Webinars mensais sobre hábitos, disciplina, produtividade e a ciência da consistência."
      features={features}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InfoCard title="A ciência da consistência" desc="Como o cérebro forma hábitos e por que pequenos passos superam grandes saltos." items={['15 Ago 2026 · 19h', 'Dra. Helena Martins', 'Neurociência do hábito', 'Ao vivo + Q&A']} />
        <InfoCard title="Construindo sua rotina matinal" desc="Um framework prático para criar uma rotina matinal que sustenta o dia todo." items={['22 Ago 2026 · 20h', 'Rafael Andrade', 'Framework passo a passo', 'Ao vivo + Q&A']} />
        <InfoCard title="Foco profundo no trabalho" desc='Como usar Pomodoro, bloquear distrações e entrar em estado de flow.' items={['5 Set 2026 · 19h', 'Beatriz Lima', 'Técnicas de foco', 'Ao vivo + Q&A']} />
        <InfoCard title="Metas que duram" desc="Por que 92% das metas falham — e como ser parte dos 8% que conseguem." items={['19 Set 2026 · 20h', 'Diego Martins', 'Sistema de metas', 'Ao vivo + Q&A']} />
      </div>
    </PageTemplate>
  );
}
