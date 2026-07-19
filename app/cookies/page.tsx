import { PageTemplate, InfoCard } from '@/components/landing/page-template';

export const metadata = { title: 'Cookies — Rhythm', description: 'Política de cookies do Rhythm.' };

const sections = [
  { title: 'O que são cookies', desc: 'Pequenos arquivos que armazenam preferências e melhoram sua experiência.', items: ['Essenciais para o funcionamento', 'Preferências de tema', 'Sessão de login', 'Sem cookies de publicidade'] },
  { title: 'Tipos que usamos', desc: 'Apenas cookies essenciais e de desempenho.', items: ['Essenciais (login, sessão)', 'Preferências (tema, idioma)', 'Analíticos (anônimos)', 'Sem cookies de terceiros'] },
  { title: 'Como gerenciar', desc: 'Você controla quais cookies aceita.', items: ['Configurações do navegador', 'Banner de consentimento', 'Revogar consentimento', 'Funciona sem cookies opcionais'] },
  { title: 'Retenção', desc: 'Por quanto tempo mantemos cada tipo de cookie.', items: ['Sessão: até fechar o navegador', 'Preferências: 1 ano', 'Analíticos: 14 meses', 'Essenciais: enquanto logado'] },
];

export default function CookiesRoute() {
  return (
    <PageTemplate eyebrow="Legal" title="Política de Cookies." subtitle="Transparência total sobre como e por que usamos cookies.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((s) => (
          <InfoCard key={s.title} title={s.title} desc={s.desc} items={s.items} />
        ))}
      </div>
    </PageTemplate>
  );
}
