'use client';

import { PageTemplate, InfoCard } from '@/components/landing/page-template';
import { Shield, Lock, KeyRound, FileCheck } from 'lucide-react';

export default function SecurityRoute() {
  const features = [
    { icon: Lock, title: 'Criptografia em trânsito', desc: 'TLS 1.3 em todas as conexões. Seus dados nunca trafegam sem criptografia.' },
    { icon: Shield, title: 'Criptografia em repouso', desc: 'AES-256 para todos os dados armazenados. Chaves rotacionadas mensalmente.' },
    { icon: KeyRound, title: '2FA disponível', desc: 'Autenticação de dois fatores via app autenticador. Recomendamos fortemente.' },
    { icon: FileCheck, title: 'Auditoria contínua', desc: 'Logs de segurança, monitoramento 24/7 e testes de penetração trimestrais.' },
  ];

  const sections = [
    { title: 'Infraestrutura', desc: 'Onde e como seus dados são hospedados.', items: ['Data centers certificados SOC 2 Type II', 'ISO 27001', 'Backups criptografados diários', 'Replicação multi-região'] },
    { title: 'Acesso', desc: 'Quem pode acessar seus dados.', items: ['Acesso mínimo necessário', 'Auditoria de acessos', '2FA obrigatório para equipe', 'Sem acesso a conteúdo de hábitos'] },
    { title: 'Conformidade', desc: 'Normas que seguimos.', items: ['LGPD (Brasil)', 'GDPR (União Europeia)', 'CCPA (Califórnia)', 'SOC 2 Type II'] },
    { title: 'Resposta a incidentes', desc: 'Como agimos em caso de incidente.', items: ['Detecção em tempo real', 'Resposta em até 1h', 'Notificação em 72h', 'Postmortem público'] },
    { title: 'Programa de recompensas', desc: 'Reporte vulnerabilidades e ganhe.', items: ['Recompensa por vulnerabilidade', 'Divulgação responsável', 'Sem ações legais contra pesquisadores', 'Hall da fama'] },
    { title: 'Contato de segurança', desc: 'Para reportar problemas de segurança.', items: ['security@rhythm.app', 'PGP key disponível', 'Resposta em 24h', 'Programa de bug bounty'] },
  ];

  return (
    <PageTemplate eyebrow="Segurança" title="Segurança é não negociável." subtitle="Tratamos seus dados como nossos. Veja como protegemos cada byte." features={features}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((s) => (
          <InfoCard key={s.title} title={s.title} desc={s.desc} items={s.items} />
        ))}
      </div>
    </PageTemplate>
  );
}
