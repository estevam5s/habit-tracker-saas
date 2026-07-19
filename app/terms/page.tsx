import { PageTemplate, InfoCard } from '@/components/landing/page-template';

export const metadata = { title: 'Termos — Rhythm', description: 'Termos de uso do Rhythm.' };

const sections = [
  { title: 'Aceitação dos termos', desc: 'Ao usar o Rhythm você concorda com estes termos.', items: ['Uso para maiores de 16 anos', 'Conta única por pessoa', 'Responsabilidade pelas informações', 'Uso em conformidade com a lei'] },
  { title: 'Planos e cobrança', desc: 'Regras sobre assinaturas e pagamentos.', items: ['Cobrança mensal ou anual', 'Cancelamento a qualquer momento', 'Reembolso em 7 dias', 'Atualização automática de preço com aviso'] },
  { title: 'Uso aceitável', desc: 'O que você pode e não pode fazer com o serviço.', items: ['Uso pessoal ou comercial', 'Proibido revender', 'Proibido automatizar sem API', 'Proibido contornar limites'] },
  { title: 'Propriedade intelectual', desc: 'O Rhythm e seu conteúdo pertencem à Rhythm Labs.', items: ['Marca e logos', 'Código e design', 'Conteúdo gerado por você é seu', 'Licença de uso do serviço'] },
  { title: 'Limitação de responsabilidade', desc: 'O Rhythm é fornecido "como está".', items: ['Sem garantia de resultados', 'Indisponibilidade temporária possível', 'Sem danos indiretos', 'Responsabilidade limitada ao valor pago'] },
  { title: 'Encerramento', desc: 'Podemos encerrar contas em caso de violação.', items: ['Aviso prévio de 30 dias', 'Direito de exportar dados', 'Violação grave sem aviso', 'Recurso disponível'] },
];

export default function TermsRoute() {
  return (
    <PageTemplate eyebrow="Legal" title="Termos de Uso." subtitle="Regras claras para um uso justo do Rhythm.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((s) => (
          <InfoCard key={s.title} title={s.title} desc={s.desc} items={s.items} />
        ))}
      </div>
    </PageTemplate>
  );
}
