'use client';

import { Lock, Unlock, Star } from 'lucide-react';
import { PageHeader, Card } from '@/components/dashboard/ui';
import { achievements } from '@/lib/mock-data';

const rarityColors: Record<string, string> = {
  comum: '#888',
  incomum: '#3b82f6',
  raro: '#a855f7',
  'épico': '#f97316',
  lendário: '#eab308',
};

export default function AchievementsPage() {
  const unlocked = achievements.filter(a => a.unlocked).length;
  return (
    <>
      <PageHeader title="Conquistas" subtitle={`${unlocked} de ${achievements.length} desbloqueadas`} />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {achievements.map(a => {
          const color = rarityColors[a.rarity];
          return (
            <Card key={a.id} className={a.unlocked ? '' : 'opacity-60'}>
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                    style={{
                      background: a.unlocked ? `${color}1a` : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${a.unlocked ? `${color}44` : 'rgba(255,255,255,0.06)'}`,
                    }}
                  >
                    {a.icon}
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ background: a.unlocked ? color : '#333' }}
                  >
                    {a.unlocked ? <Unlock className="h-3 w-3 text-black" /> : <Lock className="h-3 w-3 text-[#666]" />}
                  </div>
                </div>
                <h3 className="text-[13px] font-semibold text-white mb-1">{a.name}</h3>
                <p className="text-[11px] text-[#666] mb-2 leading-snug">{a.desc}</p>
                <span className="px-2 py-0.5 text-[10px] rounded-md font-medium uppercase tracking-wider"
                  style={{ background: `${color}1a`, color }}
                >
                  {a.rarity}
                </span>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
