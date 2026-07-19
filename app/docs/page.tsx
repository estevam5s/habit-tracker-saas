'use client';

import { PageTemplate, InfoCard } from '@/components/landing/page-template';
import { BookOpen, Code2, Zap, Shield } from 'lucide-react';

const docs = [
  { title: 'Primeiros passos', desc: 'Crie sua conta, adicione hábitos e faça seu primeiro check-in em 5 minutos.', items: ['Criar conta', 'Adicionar hábitos', 'Configurar rotinas', 'Primeiro check-in'] },
  { title: 'IA Coach', desc: 'Como a IA analisa seus padrões, sugere hábitos e planeja sua semana.', items: ['Como funciona', 'Sugestões de hábitos', 'Resumos automáticos', 'Insights'] },
  { title: 'API e integrações', desc: 'Integre o Rhythm com suas ferramentas via API REST e webhooks.', items: ['Autenticação', 'Endpoints', 'Webhooks', 'Rate limits'] },
  { title: 'Gamificação', desc: 'Entenda XP, níveis, conquistas e desafios.', items: ['Sistema de XP', 'Níveis', 'Conquistas', 'Desafios em equipe'] },
  { title: 'Importar dados', desc: 'Migre de outros apps (Notion, Habitica, Loop) para o Rhythm.', items: ['Importar CSV', 'Notion', 'Habitica', 'Loop Habit Tracker'] },
  { title: 'Segurança e privacidade', desc: 'Como protegemos seus dados e suas opções de privacidade.', items: ['Criptografia', '2FA', 'Exportar dados', 'Apagar conta'] },
];

export default function DocsRoute() {
  const features = [
    { icon: BookOpen, title: 'Guias completos', desc: 'Tudo que você precisa para dominar o Rhythm, do básico ao avançado.' },
    { icon: Code2, title: 'Referência de API', desc: 'Documentação completa de endpoints, autenticação e webhooks.' },
    { icon: Zap, title: 'Tutoriais rápidos', desc: 'Aprenda fluxos específicos em menos de 5 minutos.' },
    { icon: Shield, title: 'Segurança', desc: 'Boas práticas, 2FA e como manter sua conta protegida.' },
  ];

  return (
    <PageTemplate
      eyebrow="Documentação"
      title="Aprenda a dominar o Rhythm."
      subtitle="Guias, tutoriais e referências de API para tirar o máximo do sistema."
      features={features}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {docs.map((d) => (
          <InfoCard key={d.title} title={d.title} desc={d.desc} items={d.items} />
        ))}
      </div>
    </PageTemplate>
  );
}
