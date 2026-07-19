'use client';

import { PageTemplate, InfoCard } from '@/components/landing/page-template';
import { Users, MessageCircle, Heart, Trophy } from 'lucide-react';

export default function CommunityRoute() {
  const features = [
    { icon: Users, title: '12 mil+ membros', desc: 'Uma comunidade ativa de pessoas construindo consistência juntos.' },
    { icon: MessageCircle, title: 'Suporte peer-to-peer', desc: 'Tire dúvidas, compartilhe rotinas e aprenda com quem já trilhou o caminho.' },
    { icon: Heart, title: 'Desafios compartilhados', desc: 'Participe de desafios coletivos e mantenha-se motivado com o grupo.' },
    { icon: Trophy, title: 'Ranking da comunidade', desc: 'Compare seu progresso e celebre conquistas com outros membros.' },
  ];

  return (
    <PageTemplate
      eyebrow="Comunidade"
      title="Consistência é contagiosa."
      subtitle="Junte-se a milhares de pessoas que estão transformando suas rotinas com o Rhythm."
      features={features}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InfoCard title="Discord" desc="Nosso servidor principal — suporte, desafios e conversas diárias." items={['12 mil+ membros', 'Canais por tema', 'Eventos semanais', 'Suporte da equipe']} />
        <InfoCard title="Grupos de desafios" desc="Crie ou entre em grupos temáticos: leitura, exercício, meditação e mais." items={['Desafio 30 dias', 'Grupo de leitura', 'Grupo de exercício', 'Grupo de meditação']} />
        <InfoCard title="Histórias de sucesso" desc="Veja como membros da comunidade transformaram suas rotinas." items={['+200 histórias', 'Depoimentos em vídeo', 'Casos de estudo', 'Inspiração diária']} />
        <InfoCard title="Embaixadores" desc="Membros que ajudam a comunidade a crescer e evoluir." items={['Programa de embaixadores', 'Mentoria 1:1', 'Conteúdo da comunidade', 'Eventos locais']} />
      </div>
    </PageTemplate>
  );
}
