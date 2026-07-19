'use client';

import { PageTemplate, InfoCard } from '@/components/landing/page-template';
import { Briefcase, Heart, Zap, Globe } from 'lucide-react';

const positions = [
  { title: 'Engenheiro de Software Sênior', team: 'Engenharia', location: 'Remoto · Brasil', type: 'Tempo integral' },
  { title: 'Product Designer', team: 'Produto', location: 'Remoto · Brasil', type: 'Tempo integral' },
  { title: 'Especialista em IA', team: 'IA', location: 'Remoto · Global', type: 'Tempo integral' },
  { title: 'Gerente de Sucesso do Cliente', team: 'Customer Success', location: 'São Paulo · Híbrido', type: 'Tempo integral' },
  { title: 'Desenvolvedor Mobile (React Native)', team: 'Engenharia', location: 'Remoto · Brasil', type: 'Tempo integral' },
  { title: 'Estagiário de Marketing', team: 'Marketing', location: 'São Paulo · Presencial', type: 'Estágio' },
];

export default function CareersRoute() {
  const features = [
    { icon: Briefcase, title: 'Trabalhe com o melhor', desc: 'Time enxuto, sênior, com autonomia total e impacto direto no produto.' },
    { icon: Heart, title: 'Cuidamos do time', desc: 'Saúde mental, plano de saúde, VR e licença remunerada. Bem-estar é prioridade.' },
    { icon: Zap, title: 'Cresça rápido', desc: 'Cultura de feedback, mentoria e orçamento para cursos e conferências.' },
    { icon: Globe, title: 'Remoto primeiro', desc: 'Trabalhe de onde estiver. Encontros presenciais trimestrais opcionais.' },
  ];

  return (
    <PageTemplate
      eyebrow="Carreiras"
      title="Construa o futuro da consistência."
      subtitle="Procuramos pessoas obcecadas por disciplina, design e impacto. Se você usa o Rhythm, já é metade do caminho."
      features={features}
    >
      <div className="mt-10">
        <h2 className="headline text-white mb-6">Vagas abertas</h2>
        <div className="space-y-3">
          {positions.map((p) => (
            <InfoCard key={p.title} title={p.title} desc={`${p.team} · ${p.location}`} items={[p.type]} />
          ))}
        </div>
      </div>
    </PageTemplate>
  );
}
