'use client';

import { PageTemplate, InfoCard } from '@/components/landing/page-template';
import { Sparkles, BarChart3, Calendar, Target, Brain, Timer, BookOpen, Trophy } from 'lucide-react';

export default function FeaturesRoute() {
  const features = [
    { icon: Sparkles, title: 'IA Coach', desc: 'Sugestões de hábitos, planejamento semanal e insights personalizados com inteligência artificial.' },
    { icon: BarChart3, title: 'Estatísticas', desc: 'Gráficos de streak, adesão, evolução mensal e relatórios automáticos detalhados.' },
    { icon: Calendar, title: 'Calendário', desc: 'Heatmap anual de consistência, visualização mensal e navegação por qualquer data.' },
    { icon: Target, title: 'Metas', desc: 'Defina metas inteligentes com prazos, marcos e acompanhamento de progresso visual.' },
    { icon: Brain, title: 'Diário', desc: 'Registre reflexões diárias, acompanhe seu humor e conecte entradas a hábitos.' },
    { icon: Timer, title: 'Pomodoro', desc: 'Ciclos de foco integrados aos seus hábitos com timer visual e histórico de sessões.' },
    { icon: Trophy, title: 'Gamificação', desc: 'XP, níveis, conquistas, desafios e ranking pessoal para sustentar motivação.' },
    { icon: BookOpen, title: 'Biblioteca', desc: 'Mais de 200 hábitos prontos por categoria, com sugestões da IA baseadas no seu perfil.' },
  ];

  return (
    <PageTemplate
      eyebrow="Recursos"
      title="Tudo que você precisa para evoluir."
      subtitle="Um sistema completo de hábitos, rotinas, metas e evolução — pensado para quem leva consistência a sério."
      features={features}
      cta={{ primary: 'Começar grátis', secondary: 'Ver preços' }}
    />
  );
}
