import { PageTemplate, InfoCard } from '@/components/landing/page-template';

export const metadata = { title: 'Imprensa — Rhythm', description: 'Recursos para imprensa, logos, fatos e contato.' };

export default function PressRoute() {
  return (
    <PageTemplate
      eyebrow="Imprensa"
      title="Recursos para imprensa."
      subtitle="Tudo que você precisa para cobrir o Rhythm — logos, fatos e contato direto."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InfoCard title="Sobre o Rhythm" desc="Rhythm é um gerenciador de rotinas e hábitos com IA, gamificação e relatórios de evolução." items={['Fundado em 2024', 'Sediado no Brasil', 'Mais de 40 mil usuários ativos', 'Disponível em 60+ países']} />
        <InfoCard title="Logos e marca" desc="Use nossos logos oficiais. Disponíveis em PNG e SVG, modo claro e escuro." items={['Logo principal', 'Logo monocromática', 'Ícone do app', 'Paleta de cores']} />
        <InfoCard title="Fatos rápidos" desc="Números atualizados para citação em matérias." items={['250 mil+ hábitos concluídos', '40 mil+ usuários', '98% de satisfação', '5 milhões+ check-ins']} />
        <InfoCard title="Contato imprensa" desc="Para entrevistas, citações e parcerias de mídia." items={['press@rhythm.app', 'Resposta em até 48h', 'Disponibilidade para entrevistas', 'Materiais sobr demanda']} />
      </div>
    </PageTemplate>
  );
}
