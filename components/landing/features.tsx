'use client';

import { ScrollReveal } from './scroll-reveal';
import {
  CheckCircle2,
  Repeat,
  Target,
  Trophy,
  Calendar,
  Bell,
  BarChart3,
  FileText,
  Gamepad2,
  TrendingUp,
  Award,
  History,
  BookOpen,
  Timer,
  Moon,
  LayoutGrid,
} from 'lucide-react';

const features = [
  { icon: CheckCircle2, title: 'Hábitos diários', desc: 'Check-in em um toque com streaks automáticos.' },
  { icon: Repeat, title: 'Rotinas', desc: 'Agrupe hábitos por manhã, tarde e noite.' },
  { icon: Target, title: 'Metas', desc: 'Defina metas inteligentes com prazos e marcos.' },
  { icon: Trophy, title: 'Desafios', desc: 'Crie desafios de 7, 30 ou 90 dias.' },
  { icon: Calendar, title: 'Calendário', desc: 'Visualize sua consistência em heatmap anual.' },
  { icon: Bell, title: 'Lembretes', desc: 'Notificações contextuais no horário certo.' },
  { icon: BarChart3, title: 'Estatísticas', desc: 'Taxa de adesão, melhor dia e média semanal.' },
  { icon: FileText, title: 'Relatórios', desc: 'Resumos automáticos semanal e mensal.' },
  { icon: Gamepad2, title: 'Gamificação', desc: 'XP, níveis e recompensas por consistência.' },
  { icon: TrendingUp, title: 'Níveis', desc: 'Suba de nível ao manter hábitos por semanas.' },
  { icon: Award, title: 'Conquistas', desc: 'Desbloqueie selos por marcos importantes.' },
  { icon: History, title: 'Histórico', desc: 'Timeline completa de toda sua jornada.' },
  { icon: BookOpen, title: 'Diário', desc: 'Registre reflexões diárias vinculadas a hábitos.' },
  { icon: Timer, title: 'Pomodoro', desc: 'Ciclos de foco integrados aos seus hábitos.' },
  { icon: Moon, title: 'Modo escuro', desc: 'Interface escura nativa, fácil nos olhos.' },
  { icon: LayoutGrid, title: 'Widgets', desc: 'Atalhos na tela inicial do celular.' },
];

export function Features() {
  return (
    <section id="features" className="relative py-28" style={{ background: 'var(--canvas)' }}>
      <div className="mx-auto max-w-[1200px] px-6">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="caption text-[#4ade80] tracking-wider uppercase mb-4">
            Funcionalidades
          </p>
          <h2 className="display-lg text-white mb-5">
            Tudo que você precisa para evoluir.
          </h2>
          <p className="body-lg text-[#999]">
            Cada recurso foi pensado para sustentar consistência — não para
            encher sua tela de recursos que você nunca usa.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={(i % 4) * 70} translateY={16} blur={false}>
              <div className="group h-full rounded-xl p-5 border border-white/5 hover:border-[#4ade80]/20 transition-all duration-300 hover:bg-white/[0.02]"
                style={{ background: 'var(--surface-1)' }}
              >
                <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: 'rgba(74,222,128,0.08)' }}
                >
                  <f.icon className="h-4.5 w-4.5 text-[#4ade80]" />
                </div>
                <h3 className="text-[15px] font-semibold text-white mb-1 tracking-tight">
                  {f.title}
                </h3>
                <p className="text-[13px] text-[#777] leading-snug">{f.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
