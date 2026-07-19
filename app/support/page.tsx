'use client';

import { PageTemplate, InfoCard } from '@/components/landing/page-template';
import { MessageCircle, Mail, BookOpen, Clock } from 'lucide-react';

export default function SupportRoute() {
  const features = [
    { icon: MessageCircle, title: 'Chat ao vivo', desc: 'Atendimento em tempo real, das 9h às 18h (BRT).' },
    { icon: Mail, title: 'E-mail', desc: 'suporte@rhythm.app — resposta em até 24h.' },
    { icon: BookOpen, title: 'Base de conhecimento', desc: 'Mais de 200 artigos para resolver problemas comuns.' },
    { icon: Clock, title: 'Status', desc: 'Acompanhe a disponibilidade dos serviços em tempo real.' },
  ];

  const sections = [
    { title: 'Primeiros passos', desc: 'Artigos para começar a usar o Rhythm.', items: ['Criar conta', 'Adicionar hábitos', 'Configurar rotinas', 'Primeiro check-in'] },
    { title: 'Cobrança e planos', desc: 'Dúvidas sobre assinaturas e pagamentos.', items: ['Trocar de plano', 'Cancelar assinatura', 'Reembolso', 'Atualizar pagamento'] },
    { title: 'IA e insights', desc: 'Como funciona o IA Coach.', items: ['Sugestões de hábitos', 'Resumos automáticos', 'Insights de padrão', 'Ajustar sugestões'] },
    { title: 'Integrações', desc: 'Conectar com outras ferramentas.', items: ['API REST', 'Webhooks', 'Notion', 'Google Calendar'] },
    { title: 'Conta e dados', desc: 'Gerenciar sua conta.', items: ['Alterar e-mail', '2FA', 'Exportar dados', 'Apagar conta'] },
    { title: 'Problemas técnicos', desc: 'Resolução de bugs e erros.', items: ['App não carrega', 'Sincronização falha', 'Notificações não chegam', 'Relatórios lentos'] },
  ];

  return (
    <PageTemplate eyebrow="Suporte" title="Estamos aqui para ajudar." subtitle="Encontre respostas rápidas ou fale com nossa equipe de suporte." features={features}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((s) => (
          <InfoCard key={s.title} title={s.title} desc={s.desc} items={s.items} />
        ))}
      </div>
    </PageTemplate>
  );
}
