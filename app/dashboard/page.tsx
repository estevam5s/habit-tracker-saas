'use client';

import { useState } from 'react';
import { Check, Flame, Target, Trophy, TrendingUp, Plus, Clock, Zap, ArrowUpRight, Calendar } from 'lucide-react';
import { PageHeader, KpiCard, Card, Progress } from '@/components/dashboard/ui';
import { todayHabits, weekData, goals, heatmapData, stats, user } from '@/lib/mock-data';

export default function DashboardPage() {
  const [habits, setHabits] = useState(todayHabits);
  const completedCount = habits.filter(h => h.done).length;
  const completionRate = Math.round((completedCount / habits.length) * 100);

  const toggleHabit = (id: string) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, done: !h.done } : h));
  };

  const maxWeek = Math.max(...weekData.map(d => d.value));

  return (
    <>
      <PageHeader
        title="Bom dia, Marina"
        subtitle="Quinta, 19 de julho · Você está a 3 hábitos de completar o dia"
        action={
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-medium text-black transition-transform hover:scale-105"
            style={{ background: 'linear-gradient(180deg, #ffffff, #e5e5e5)', boxShadow: '0 1px 0 rgba(255,255,255,0.4) inset' }}
          >
            <Plus className="h-4 w-4" />
            Novo hábito
          </button>
        }
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <KpiCard icon={Flame} label="Streak atual" value={`${user.streak}`} sub="dias" color="#f97316" />
        <KpiCard icon={Check} label="Hoje" value={`${completedCount}/${habits.length}`} sub="concluídos" color="#4ade80" />
        <KpiCard icon={Target} label="Meta semanal" value="92%" sub="progresso" color="#3b82f6" />
        <KpiCard icon={Trophy} label="Nível" value={`${user.level}`} sub={`${user.xp} XP`} color="#eab308" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Today's habits */}
        <div className="lg:col-span-2 space-y-5">
          <Card
            title="Hábitos de hoje"
            subtitle={`${completedCount} de ${habits.length} concluídos · ${completionRate}%`}
            action={
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${completionRate}%`, background: 'linear-gradient(90deg, #4ade80, #22c55e)' }}
                  />
                </div>
                <span className="text-[12px] font-semibold text-[#4ade80]">{completionRate}%</span>
              </div>
            }
          >
            <div className="space-y-2">
              {habits.map((h) => (
                <button
                  key={h.id}
                  onClick={() => toggleHabit(h.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border border-white/5 hover:border-white/10 hover:bg-white/[0.02] transition-all group text-left"
                >
                  <div className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 transition-all ${h.done ? 'bg-[#4ade80] scale-100' : 'border-2 border-white/15 scale-90 group-hover:scale-100'}`}>
                    {h.done && <Check className="h-3.5 w-3.5 text-black" strokeWidth={3} />}
                  </div>
                  <span className="text-xl flex-shrink-0">{h.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-[13px] font-medium truncate ${h.done ? 'text-white' : 'text-[#aaa]'}`}>{h.name}</p>
                    <p className="text-[11px] text-[#666]">{h.category} · {h.time}</p>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-[#666]">
                    <Flame className="h-3 w-3 text-orange-400" />
                    {h.streak}
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Weekly chart */}
          <Card title="Evolução semanal" subtitle="Taxa de conclusão por dia" action={<ArrowUpRight className="h-4 w-4 text-[#4ade80]" />}>
            <div className="flex items-end justify-between gap-2 h-40">
              {weekData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end h-32">
                    <div
                      className="dash-bar w-full rounded-t-md origin-bottom"
                      style={{
                        height: `${(d.value / maxWeek) * 100}%`,
                        background: d.value === maxWeek
                          ? 'linear-gradient(180deg, #4ade80, #22c55e)'
                          : 'linear-gradient(180deg, rgba(74,222,128,0.4), rgba(34,197,94,0.15))',
                      }}
                    />
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] text-[#666] block">{d.day}</span>
                    <span className="text-[10px] text-[#999] font-medium">{d.habits}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          {/* Goals */}
          <Card title="Metas em andamento" subtitle={`${goals.length} metas ativas`}>
            <div className="space-y-4">
              {goals.slice(0, 3).map((g) => (
                <div key={g.id}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[12px] text-white font-medium">{g.title}</span>
                    <span className="text-[11px] text-[#666]">{g.current}/{g.target} {g.unit}</span>
                  </div>
                  <Progress value={g.progress} color={g.color} />
                  <p className="text-[10px] text-[#555] mt-1.5">Prazo: {g.deadline}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Heatmap */}
          <Card title="Consistência anual" subtitle="Últimas 20 semanas" action={<Calendar className="h-4 w-4 text-[#666]" />}>
            <div className="grid grid-rows-7 grid-flow-col gap-1">
              {heatmapData.map((lvl, i) => (
                <div
                  key={i}
                  className="w-2.5 h-2.5 rounded-sm"
                  style={{
                    background:
                      lvl === 0 ? 'rgba(255,255,255,0.04)'
                        : lvl === 1 ? 'rgba(74,222,128,0.2)'
                        : lvl === 2 ? 'rgba(74,222,128,0.4)'
                        : lvl === 3 ? 'rgba(74,222,128,0.7)'
                        : 'rgba(74,222,128,0.95)',
                  }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between mt-3 text-[10px] text-[#555]">
              <span>Menos</span>
              <div className="flex gap-1">
                {[0,1,2,3,4].map(l => (
                  <div key={l} className="w-2.5 h-2.5 rounded-sm"
                    style={{
                      background: l === 0 ? 'rgba(255,255,255,0.04)' : `rgba(74,222,128,${l*0.2 + 0.15})`,
                    }}
                  />
                ))}
              </div>
              <span>Mais</span>
            </div>
          </Card>

          {/* Quick stats */}
          <Card title="Resumo rápido">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-white/[0.02]">
                <Clock className="h-4 w-4 text-[#4ade80] mb-2" />
                <p className="text-[11px] text-[#666]">Pomodoro</p>
                <p className="text-[15px] font-semibold text-white">{stats.totalPomodoroMinutes}min</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02]">
                <Zap className="h-4 w-4 text-[#4ade80] mb-2" />
                <p className="text-[11px] text-[#666]">Check-ins</p>
                <p className="text-[15px] font-semibold text-white">{stats.totalCheckins}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
