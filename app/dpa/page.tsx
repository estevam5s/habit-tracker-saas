import { PageTemplate, InfoCard } from '@/components/landing/page-template';

export const metadata = { title: 'DPA — Rhythm', description: 'Acordo de processamento de dados do Rhythm.' };

const sections = [
  { title: 'Escopo', desc: 'Este DPA aplica-se ao processamento de dados pessoais pelo Rhythm em nome de clientes Business.', items: ['Aplica-se a planos Business', 'Em conformidade com LGPD e GDPR', 'Processamento documentado', 'Subprocessadores autorizados'] },
  { title: 'Funções das partes', desc: 'Cliente é controlador, Rhythm é processador.', items: ['Cliente: controlador dos dados', 'Rhythm: processador dos dados', 'Instruções documentadas', 'Sem uso para outros fins'] },
  { title: 'Medidas técnicas', desc: 'Medidas de segurança implementadas.', items: ['Criptografia AES-256', 'TLS 1.3 em trânsito', '2FA para acesso', 'Backups criptografados'] },
  { title: 'Subprocessadores', desc: 'Terceiros que acessam dados, com aprovação prévia.', items: ['AWS (hospedagem)', 'SendGrid (e-mail)', 'Stripe (pagamentos)', 'Notificação 30 dias antes de mudanças'] },
  { title: 'Transferência internacional', desc: 'Regras para transferência de dados entre países.', items: ['Cláusulas contratuais padrão', 'Adequação LGPD', 'Países aprovados', 'Sem transferência para países não adequados'] },
  { title: 'Notificação de violação', desc: 'Como e quando notificamos o cliente em caso de incidente.', items: ['Notificação em até 48h', 'Detalhes do incidente', 'Medidas tomadas', 'Cooperação com investigação'] },
  { title: 'Direitos dos titulares', desc: 'Como ajudamos o cliente a responder aos titulares.', items: ['Acesso e exportação', 'Retificação', 'Apagamento', 'Portabilidade'] },
  { title: 'Auditoria', desc: 'Direitos de auditoria do cliente.', items: ['Relatórios SOC 2 disponíveis', 'Notificação prévia de auditoria', 'Auditoria anual', 'Confidencialidade mantida'] },
];

export default function DPARoute() {
  return (
    <PageTemplate eyebrow="Legal" title="Acordo de Processamento de Dados." subtitle="DPA em conformidade com LGPD e GDPR para clientes Business.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((s) => (
          <InfoCard key={s.title} title={s.title} desc={s.desc} items={s.items} />
        ))}
      </div>
    </PageTemplate>
  );
}
