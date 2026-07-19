import { PageTemplate, InfoCard } from '@/components/landing/page-template';

export const metadata = { title: 'Modelos — Rhythm', description: 'Modelos de hábitos prontos para usar.' };

const templates = [
  { title: 'Rotina matinal', desc: 'Acorde cedo, medite, exercite-se e planeje o dia.', habits: ['Acordar 6h', 'Meditar 10min', 'Exercício 20min', 'Planejar o dia', 'Café sem celular'], tag: 'Manhã', uses: 12400 },
  { title: 'Saúde mental', desc: 'Hábitos para reduzir ansiedade e melhorar bem-estar.', habits: ['Meditação', 'Gratidão', 'Diário', 'Caminhada', 'Sem telas à noite'], tag: 'Mente', uses: 8900 },
  { title: 'Foco profundo', desc: 'Otimize para trabalho profundo e produtividade.', habits: ['Pomodoro 4x', 'Sem redes sociais', 'Bloquear notificações', 'Revisar metas', 'Planejar amanhã'], tag: 'Foco', uses: 15600 },
  { title: 'Leitura consistente', desc: 'Leia mais com um sistema sustentável.', habits: ['Ler 20 páginas', 'Anotar 3 insights', 'Resenha semanal', 'Trocar livro mensal'], tag: 'Conhecimento', uses: 6200 },
  { title: 'Atleta iniciante', desc: 'Construa o hábito de exercício do zero.', habits: ['Caminhada 30min', 'Alongamento', 'Beber 2L água', 'Refeição saudável', 'Dormir 7h+'], tag: 'Saúde', uses: 9800 },
  { title: 'Escritor diário', desc: 'Escreva todo dia, mesmo que pouco.', habits: ['Escrever 500 palavras', 'Diário matinal', 'Ler sobre escrita', 'Revisar semana'], tag: 'Criatividade', uses: 3400 },
];

export default function TemplatesRoute() {
  return (
    <PageTemplate
      eyebrow="Modelos"
      title="Comece com um modelo pronto."
      subtitle="Mais de 200 modelos de hábitos criados por especialistas e pela comunidade."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((t) => (
          <InfoCard key={t.title} title={t.title} desc={t.desc} items={[`Categoria: ${t.tag}`, `${t.uses.toLocaleString('pt-BR')} usuários usando`, ...t.habits.slice(0, 3).map(h => `✓ ${h}`)]} />
        ))}
      </div>
    </PageTemplate>
  );
}
