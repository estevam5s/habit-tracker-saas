'use client';

import { PageTemplate } from '@/components/landing/page-template';
import { Target, Users, Heart, TrendingUp } from 'lucide-react';

export default function AboutRoute() {
  const features = [
    { icon: Target, title: 'Nossa missão', desc: 'Transformar intenção em hábito e hábito em identidade. Acreditamos que consistência é a maior alavanca de crescimento pessoal.' },
    { icon: Users, title: 'Nossa equipe', desc: 'Produtores, designers e engenheiros obcecados por disciplina. Construímos o que nós mesmos usamos todos os dias.' },
    { icon: Heart, title: 'Nossos valores', desc: 'Clareza acima de recursos. Simplicidade acima de novidade. Consistência acima de intensidade.' },
    { icon: TrendingUp, title: 'Nossa trajetória', desc: 'Nascido em 2024, o Rhythm já ajudou mais de 40 mil pessoas a construírem rotinas que duram.' },
  ];

  return (
    <PageTemplate
      eyebrow="Sobre"
      title="Construímos o sistema que queríamos usar."
      subtitle="O Rhythm nasceu de uma frustração pessoal: apps de hábitos que não sustentavam a consistência. Criamos o que faltava."
      features={features}
      cta={{ primary: 'Começar grátis', secondary: 'Conhecer recursos' }}
    />
  );
}
