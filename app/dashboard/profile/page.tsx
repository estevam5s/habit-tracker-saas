'use client';

import { Flame, Zap, Trophy, Target, Check, TrendingUp, Calendar, BookOpen, Timer } from 'lucide-react';
import { PageHeader, Card, Progress } from '@/components/dashboard/ui';
import { user, stats, achievements, goals } from '@/lib/mock-data';

export default function ProfilePage() {
  const unlocked = achievements.filter(a => a.unlocked);
  return (
    <>
      <PageHeader title="Perfil" subtitle="Sua identidade no Rhythm" />

      {/* Profile header */}
      <div className="dash-card rounded-2xl p-8 mb-6 relative overflow-hidden border border-white/5"
        style={{ background: 'linear-gradient(135deg, rgba(74,222,128,0.1), rgba(34,197,94,0.02))' }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(74,222,128,0.15), transparent 70%)', filter: 'blur(40px)' }}
        />
        <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6">
          <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full object-cover border-2 border-[#4ade80]/30" />
          <div className="flex-1">
            <h2 className="text-2xl font-medium text-white tracking-tight">{user.name}</h2>
            <p className="text-[13px] text-[#999]">{user.email}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] bg-white/10 text-white">
                <Trophy className="h-3 w-3 text-[#eab308]" /> Nível {user.level}
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] bg-white/10 text-white">
                <Flame className="h-3 w-3 text-orange-400" /> {user.streak} dias
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] bg-[#4ade80]/15 text-[#4ade80]">
                {user.plan}
              </span>
            </div>
          </div>
        </div>

        {/* XP bar */}
        <div className="relative mt-6">
          <div className="flex justify-between text-[11px] text-[#999] mb-1.5">
            <span>{user.xp} XP</span>
            <span>{user.xpToNext} XP · Nível {user.level + 1}</span>
          </div>
          <Progress value={(user.xp / user.xpToNext) * 100} />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { icon: Check, label: 'Check-ins', value: stats.totalCheckins, color: '#4ade80' },
          { icon: Flame, label: 'Maior streak', value: stats.bestStreak, color: '#f97316' },
          { icon: Timer, label: 'Pomodoro (min)', value: stats.totalPomodoroMinutes, color: '#a855f7' },
          { icon: BookOpen, label: 'Páginas lidas', value: stats.totalReadingPages, color: '#eab308' },
        ].map(s => (
          <Card key={s.label}>
            <s.icon className="h-5 w-5 mb-2" style={{ color: s.color }} />
            <p className="text-2xl font-semibold text-white">{s.value.toLocaleString('pt-BR')}</p>
            <p className="text-[11px] text-[#666]">{s.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card title="Conquistas recentes" subtitle={`${unlocked.length} desbloqueadas`}>
          <div className="grid grid-cols-4 gap-3">
            {unlocked.slice(0, 8).map(a => (
              <div key={a.id} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-white/5 mb-1">{a.icon}</div>
                <span className="text-[9px] text-[#666] truncate w-full">{a.name}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Metas ativas" subtitle={`${goals.length} em andamento`}>
          <div className="space-y-3">
            {goals.slice(0, 4).map(g => (
              <div key={g.id}>
                <div className="flex justify-between text-[12px] mb-1">
                  <span className="text-white">{g.title}</span>
                  <span className="text-[#666]">{g.progress}%</span>
                </div>
                <Progress value={g.progress} color={g.color} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
