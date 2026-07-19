'use client';

import { BarChart3, TrendingUp, Calendar, CheckCircle2, Flame, Clock, Zap, BookOpen, Target } from 'lucide-react';
import { PageHeader, KpiCard, Card } from '@/components/dashboard/ui';
import { stats, monthData, weekData } from '@/lib/mock-data';

export default function StatsPage() {
  const maxMonth = Math.max(...monthData.map(d => d.value));
  const points = monthData.map((v, i) => `${(i / (monthData.length - 1)) * 100},${100 - v.value}`).join(' ');

  return (
    <>
      <PageHeader title="Estatísticas" subtitle="Acompanhe sua evolução em detalhes" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <KpiCard icon={CheckCircle2} label="Total de check-ins" value={stats.totalCheckins.toLocaleString('pt-BR')} color="#4ade80" />
        <KpiCard icon={Flame} label="Maior streak" value={`${stats.bestStreak}`} sub="dias" color="#f97316" />
        <KpiCard icon={TrendingUp} label="Adesão média" value={`${stats.avgAdherence}%`} color="#3b82f6" />
        <KpiCard icon={Clock} label="Pomodoro" value={`${stats.totalPomodoroMinutes}`} sub="min" color="#a855f7" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card title="Evolução mensal" subtitle="Taxa de adesão ao longo do ano">
          <div className="relative h-48">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="stat-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(74,222,128,0.3)" />
                  <stop offset="100%" stopColor="rgba(74,222,128,0)" />
                </linearGradient>
              </defs>
              <polyline points={points} fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <polygon points={`0,100 ${points} 100,100`} fill="url(#stat-grad)" />
            </svg>
          </div>
          <div className="flex justify-between text-[10px] text-[#555] mt-2">
            {monthData.map(m => <span key={m.month}>{m.month}</span>)}
          </div>
        </Card>

        <Card title="Distribuição semanal" subtitle="Hábitos concluídos por dia">
          <div className="space-y-3">
            {weekData.map((d) => (
              <div key={d.day} className="flex items-center gap-3">
                <span className="text-[11px] text-[#888] w-8">{d.day}</span>
                <div className="flex-1 h-6 rounded-md bg-white/5 overflow-hidden">
                  <div className="h-full rounded-md flex items-center justify-end px-2"
                    style={{ width: `${(d.habits / 7) * 100}%`, background: 'linear-gradient(90deg, rgba(74,222,128,0.3), rgba(74,222,128,0.6))' }}
                  >
                    <span className="text-[10px] text-white font-medium">{d.habits}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Por categoria" subtitle="Check-ins por categoria de hábito">
          <div className="space-y-3">
            {[
              { name: 'Saúde', value: 420, color: '#f97316' },
              { name: 'Mente', value: 380, color: '#a855f7' },
              { name: 'Foco', value: 240, color: '#3b82f6' },
              { name: 'Conhecimento', value: 207, color: '#eab308' },
            ].map(c => (
              <div key={c.name} className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: c.color }} />
                <span className="text-[12px] text-[#aaa] flex-1">{c.name}</span>
                <span className="text-[12px] text-white font-medium">{c.value}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Conquistas recentes" subtitle="Marcos alcançados">
          <div className="space-y-3">
            {[
              { icon: Flame, text: '47 dias de streak', color: '#f97316' },
              { icon: BookOpen, text: '432 páginas lidas', color: '#eab308' },
              { icon: Target, text: '5 metas em progresso', color: '#4ade80' },
              { icon: Zap, text: '1840 min de Pomodoro', color: '#a855f7' },
            ].map((a, i) => (
              <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-white/[0.02]">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${a.color}1a` }}>
                  <a.icon className="h-4 w-4" style={{ color: a.color }} />
                </div>
                <span className="text-[12px] text-white">{a.text}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
