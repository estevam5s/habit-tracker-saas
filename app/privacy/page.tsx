import { PageTemplate, InfoCard } from '@/components/landing/page-template';

export const metadata = { title: 'Privacidade — Rhythm', description: 'Política de privacidade do Rhythm.' };

const sections = [
  { title: 'Dados que coletamos', desc: 'Coletamos apenas o necessário para o funcionamento do serviço.', items: ['Nome e e-mail', 'Hábitos e check-ins', 'Preferências de uso', 'Dados de dispositivo'] },
  { title: 'Como usamos seus dados', desc: 'Seus dados servem para entregar e melhorar o serviço.', items: ['Funcionamento do app', 'Insights da IA', 'Relatórios de evolução', 'Melhoria do produto'] },
  { title: 'Compartilhamento', desc: 'Nunca vendemos seus dados. Compartilhamos apenas com provedores essenciais.', items: ['Provedor de infraestrutura', 'Serviço de e-mail', 'Análise agregada e anônima', 'Mediante ordem judicial'] },
  { title: 'Seus direitos', desc: 'Você tem controle total sobre seus dados.', items: ['Acessar seus dados', 'Exportar a qualquer momento', 'Apagar sua conta', 'Solicitar retificação'] },
  { title: 'Retenção', desc: 'Mantemos seus dados enquanto sua conta estiver ativa.', items: ['Dados ativos enquanto a conta existe', 'Exclusão em 30 dias após cancelamento', 'Backups criptografados por 90 dias', 'Logs de segurança por 1 ano'] },
  { title: 'Contato', desc: 'Para dúvidas sobre privacidade.', items: ['privacy@rhythm.app', 'Resposta em 48h', 'DPO dedicado', 'LGPD compliant'] },
];

export default function PrivacyRoute() {
  return (
    <PageTemplate eyebrow="Legal" title="Política de Privacidade." subtitle="Sua privacidade é prioridade. Saiba como tratamos seus dados.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((s) => (
          <InfoCard key={s.title} title={s.title} desc={s.desc} items={s.items} />
        ))}
      </div>
    </PageTemplate>
  );
}
