'use client';

import { TrendingUp, ArrowUpRight } from 'lucide-react';
import { PageHeader, Card } from '@/components/dashboard/ui';
import { monthData } from '@/lib/mock-data';

export default function EvolutionPage() {
  const points = monthData.map((v, i) => `${(i / (monthData.length - 1)) * 100},${100 - v.value}`).join(' ');

  return (
    <>
      <PageHeader title="Evolução" subtitle="Veja sua trajetória de consistência ao longo do tempo" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <Card title="Consistência mensal" subtitle="Taxa de adesão aos hábitos — últimos 12 meses"
            action={<span className="flex items-center gap-1 text-[#4ade80] text-[12px] font-medium"><ArrowUpRight className="h-3.5 w-3.5" /> +129%</span>}
          >
            <div className="relative h-64">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="evo-grad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(74,222,128,0.3)" />
                    <stop offset="100%" stopColor="rgba(74,222,128,0)" />
                  </linearGradient>
                </defs>
                {[20,40,60,80].map(y => (
                  <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
                ))}
                <polygon points={`0,100 ${points} 100,100`} fill="url(#evo-grad2)" />
                <polyline points={points} fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                {monthData.map((v, i) => {
                  const x = (i / (monthData.length - 1)) * 100;
                  const y = 100 - v.value;
                  return <circle key={i} cx={x} cy={y} r="1" fill="#4ade80" vectorEffect="non-scaling-stroke" />;
                })}
              </svg>
            </div>
            <div className="flex justify-between text-[10px] text-[#555] mt-2">
              {monthData.map(m => <span key={m.month}>{m.month}</span>)}
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          {[
            { label: 'Consistência média', value: '85%', change: '+12%' },
            { label: 'Melhor mês', value: 'Dez', change: '96%' },
            { label: 'Hábitos estáveis', value: '14', change: '+3' },
            { label: 'Streak recorde', value: '47', change: 'dias' },
          ].map(s => (
            <Card key={s.label}>
              <p className="text-[11px] text-[#666] mb-1">{s.label}</p>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-semibold text-white tracking-tight">{s.value}</span>
                <span className="text-[11px] text-[#4ade80] flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> {s.change}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
