import { PageTemplate, InfoCard } from '@/components/landing/page-template';
import { BookOpen } from 'lucide-react';

export const metadata = { title: 'Blog — Rhythm', description: 'Artigos sobre hábitos, produtividade, disciplina e crescimento pessoal.' };

const posts = [
  { title: 'A ciência da consistência', desc: 'Por que pequenos hábitos superam grandes motivações — e como estruturar seu sistema para durar.', date: '15 Jul 2026', tag: 'Mindset', read: '6 min' },
  { title: 'Como projetar um ambiente de foco', desc: 'O ambiente vence a força de vontade. Um guia prático para eliminar fricção dos seus hábitos.', date: '10 Jul 2026', tag: 'Produtividade', read: '8 min' },
  { title: 'Streaks: o poder do não-quebrar', desc: 'A psicologia por trás dos streaks e por que manter 1% é melhor que zerar.', date: '3 Jul 2026', tag: 'Hábitos', read: '5 min' },
  { title: 'IA e rotinas: o futuro do coaching pessoal', desc: 'Como a IA está transformando a forma como planejamos e ajustamos nossas rotinas.', date: '28 Jun 2026', tag: 'IA', read: '7 min' },
  { title: 'O método Pomodoro na prática', desc: 'Como integrar ciclos de foco aos seus hábitos sem cair em armadilhas comuns.', date: '20 Jun 2026', tag: 'Foco', read: '4 min' },
  { title: 'Metas inteligentes: do desejo ao sistema', desc: 'Um framework para transformar metas abstratas em marcos alcançáveis e mensuráveis.', date: '12 Jun 2026', tag: 'Metas', read: '9 min' },
];

export default function BlogRoute() {
  return (
    <PageTemplate
      eyebrow="Blog"
      title="Ideias para evoluir todo dia."
      subtitle="Artigos sobre hábitos, disciplina, produtividade e a ciência por trás da consistência."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.map((p) => (
          <InfoCard key={p.title} title={p.title} desc={p.desc} items={[`${p.date} · ${p.read} de leitura`, `Categoria: ${p.tag}`]} />
        ))}
      </div>
    </PageTemplate>
  );
}
