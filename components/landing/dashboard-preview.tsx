'use client';

import { useEffect, useRef } from 'react';
import { ScrollReveal } from './scroll-reveal';
import { TiltCard } from './tilt-card';
import {
  Check,
  Flame,
  Target,
  Trophy,
  TrendingUp,
  Calendar,
  Timer,
  ArrowUpRight,
  CircleDot,
} from 'lucide-react';
import { anime, easeOutExpo, animeStagger } from './anime';

const weekDays = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
const weekValues = [60, 75, 90, 80, 95, 70, 88];
const habits = [
  { name: 'Meditar 10min', done: true, streak: 47 },
  { name: 'Ler 20 páginas', done: true, streak: 23 },
  { name: 'Exercício físico', done: true, streak: 12 },
  { name: 'Beber 2L água', done: false, streak: 5 },
  { name: 'Escrever diário', done: true, streak: 31 },
];

const heatmap = Array.from({ length: 7 * 14 }, (_, i) => {
  const r = Math.sin(i * 1.3) * 0.5 + 0.5;
  return Math.floor(r * 4);
});

export function DashboardPreview() {
  const dashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dashRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          anime('.bar-fill', {
            scaleY: [0, 1],
            duration: 900,
            delay: animeStagger(80, { start: 400 }),
            easing: easeOutExpo,
          });
          anime('.heat-cell', {
            opacity: [0, 1],
            scale: [0.6, 1],
            duration: 600,
            delay: animeStagger(8, { start: 600 }),
            easing: easeOutExpo,
          });
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="dashboard" className="relative py-28 overflow-hidden" style={{ background: 'var(--canvas)' }}>
      {/* Ambient glow */}
      <div
        data-glow-parallax
        data-speed="0.12"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse, rgba(34,197,94,0.08) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative mx-auto max-w-[1200px] px-6">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="caption text-[#4ade80] tracking-wider uppercase mb-4">
            Dashboard
          </p>
          <h2 className="display-lg text-white mb-5">
            Sua evolução, em uma tela.
          </h2>
          <p className="body-lg text-[#999]">
            Tudo que importa: streak, progresso semanal, metas, desafios e
            produtividade — organizados com clareza cirúrgica.
          </p>
        </ScrollReveal>

        <ScrollReveal translateY={40} blur={true}>
          <TiltCard intensity={3} className="rounded-2xl overflow-hidden border border-white/10" >
            <div ref={dashRef} className="rounded-2xl p-2" style={{ background: 'var(--surface-1)' }}>
              {/* Browser chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="mx-auto px-4 py-1 rounded-md text-[11px] text-[#666] bg-white/5">
                  app.rhythm.com/dashboard
                </div>
              </div>

              {/* Dashboard body */}
              <div className="grid grid-cols-12 gap-3 p-3 md:p-4" style={{ background: 'var(--canvas)' }}>
                {/* Sidebar */}
                <aside className="hidden md:flex col-span-2 flex-col gap-1 p-3 rounded-xl" style={{ background: 'var(--surface-1)' }}>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#4ade80] to-[#16a34a] flex items-center justify-center">
                      <Check className="h-3.5 w-3.5 text-black" strokeWidth={3} />
                    </div>
                    <span className="text-[13px] font-semibold text-white">Rhythm</span>
                  </div>
                  {['Hoje', 'Hábitos', 'Calendário', 'Metas', 'Desafios', 'Estatísticas', 'Diário'].map((item, i) => (
                    <div
                      key={item}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] ${i === 0 ? 'bg-white/10 text-white' : 'text-[#777]'}`}
                    >
                      <CircleDot className="h-3 w-3" />
                      {item}
                    </div>
                  ))}
                </aside>

                {/* Main content */}
                <main className="col-span-12 md:col-span-10 flex flex-col gap-3">
                  {/* Top row — KPIs */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { icon: Flame, label: 'Streak atual', value: '47', sub: 'dias', color: 'from-orange-400 to-red-500' },
                      { icon: Check, label: 'Hoje', value: '4/5', sub: 'concluídos', color: 'from-green-400 to-emerald-600' },
                      { icon: Target, label: 'Meta semanal', value: '92%', sub: 'progresso', color: 'from-blue-400 to-cyan-500' },
                      { icon: Trophy, label: 'Nível', value: '12', sub: '2.340 XP', color: 'from-yellow-400 to-amber-500' },
                    ].map((k) => (
                      <div key={k.label} className="rounded-xl p-4 border border-white/5" style={{ background: 'var(--surface-1)' }}>
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${k.color} flex items-center justify-center mb-3`}>
                          <k.icon className="h-4 w-4 text-white" />
                        </div>
                        <p className="text-[11px] text-[#777] mb-1">{k.label}</p>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl font-semibold text-white tracking-tight">{k.value}</span>
                          <span className="text-[11px] text-[#666]">{k.sub}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Middle row — chart + habits */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                    {/* Weekly chart */}
                    <div className="lg:col-span-2 rounded-xl p-5 border border-white/5" style={{ background: 'var(--surface-1)' }}>
                      <div className="flex items-center justify-between mb-5">
                        <div>
                          <h3 className="text-[14px] font-semibold text-white">Evolução semanal</h3>
                          <p className="text-[11px] text-[#666]">Taxa de conclusão por dia</p>
                        </div>
                        <div className="flex items-center gap-1 text-[#4ade80] text-[12px] font-medium">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                          +14%
                        </div>
                      </div>
                      <div className="flex items-end justify-between gap-2 h-40">
                        {weekValues.map((v, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-2">
                            <div className="w-full flex items-end h-32">
                              <div
                                className="bar-fill w-full rounded-t-md origin-bottom"
                                style={{
                                  height: `${v}%`,
                                  background:
                                    i === 4
                                      ? 'linear-gradient(180deg, #4ade80, #22c55e)'
                                      : 'linear-gradient(180deg, rgba(74,222,128,0.4), rgba(34,197,94,0.15))',
                                  transform: 'scaleY(0)',
                                }}
                              />
                            </div>
                            <span className="text-[10px] text-[#666]">{weekDays[i]}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Today's habits */}
                    <div className="rounded-xl p-5 border border-white/5" style={{ background: 'var(--surface-1)' }}>
                      <h3 className="text-[14px] font-semibold text-white mb-1">Hábitos de hoje</h3>
                      <p className="text-[11px] text-[#666] mb-4">Quinta, 19 de julho</p>
                      <div className="flex flex-col gap-2.5">
                        {habits.map((h) => (
                          <div key={h.name} className="flex items-center gap-2.5">
                            <div
                              className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ${
                                h.done ? 'bg-[#4ade80]' : 'border border-white/20'
                              }`}
                            >
                              {h.done && <Check className="h-3 w-3 text-black" strokeWidth={3} />}
                            </div>
                            <span className={`text-[12px] flex-1 ${h.done ? 'text-white' : 'text-[#777]'}`}>
                              {h.name}
                            </span>
                            <span className="flex items-center gap-0.5 text-[10px] text-[#666]">
                              <Flame className="h-3 w-3 text-orange-400" />
                              {h.streak}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom row — heatmap + goals + pomodoro */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                    {/* Heatmap */}
                    <div className="lg:col-span-2 rounded-xl p-5 border border-white/5" style={{ background: 'var(--surface-1)' }}>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-[14px] font-semibold text-white">Consistência anual</h3>
                          <p className="text-[11px] text-[#666]">Últimas 14 semanas</p>
                        </div>
                        <Calendar className="h-4 w-4 text-[#666]" />
                      </div>
                      <div className="grid grid-rows-7 grid-flow-col gap-1">
                        {heatmap.map((lvl, i) => (
                          <div
                            key={i}
                            className="heat-cell w-3 h-3 rounded-sm"
                            style={{
                              background:
                                lvl === 0
                                  ? 'rgba(255,255,255,0.04)'
                                  : lvl === 1
                                    ? 'rgba(74,222,128,0.2)'
                                    : lvl === 2
                                      ? 'rgba(74,222,128,0.4)'
                                      : lvl === 3
                                        ? 'rgba(74,222,128,0.7)'
                                        : 'rgba(74,222,128,0.95)',
                              opacity: 0,
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Goals + pomodoro */}
                    <div className="flex flex-col gap-3">
                      <div className="rounded-xl p-4 border border-white/5 flex-1" style={{ background: 'var(--surface-1)' }}>
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-[13px] font-semibold text-white">Meta do mês</h3>
                          <Target className="h-3.5 w-3.5 text-[#4ade80]" />
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] text-[#777]">Ler 600 páginas</span>
                          <span className="text-[11px] text-white font-medium">432/600</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: '72%', background: 'linear-gradient(90deg, #4ade80, #22c55e)' }} />
                        </div>
                      </div>
                      <div className="rounded-xl p-4 border border-white/5" style={{ background: 'var(--surface-1)' }}>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-[13px] font-semibold text-white">Pomodoro</h3>
                          <Timer className="h-3.5 w-3.5 text-[#4ade80]" />
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="relative w-14 h-14">
                            <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                              <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
                              <circle
                                cx="28" cy="28" r="24" fill="none" stroke="#4ade80" strokeWidth="4"
                                strokeDasharray="150" strokeDashoffset="45" strokeLinecap="round"
                              />
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold text-white">18:42</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[11px] text-[#777]">Ciclo 3 de 4</span>
                            <span className="text-[11px] text-[#4ade80] font-medium">Foco ativo</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </main>
              </div>
            </div>
          </TiltCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
