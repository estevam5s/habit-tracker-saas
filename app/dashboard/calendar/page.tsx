'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { PageHeader, Card } from '@/components/dashboard/ui';

const monthNames = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const dayNames = ['D','S','T','Q','Q','S','S'];

export default function CalendarPage() {
  const [month, setMonth] = useState(6); // July
  const [year] = useState(2026);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    const r = Math.sin(d * 1.3) * 0.5 + 0.5;
    cells.push({ day: d, level: Math.floor(r * 4), completed: Math.floor(r * 7) });
  }

  return (
    <>
      <PageHeader title="Calendário" subtitle="Visualize sua consistência ao longo do tempo" />
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-[16px] font-semibold text-white">{monthNames[month]} {year}</h3>
          <div className="flex gap-1">
            <button onClick={() => setMonth(m => (m - 1 + 12) % 12)} className="p-1.5 rounded-md text-[#888] hover:text-white hover:bg-white/5">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={() => setMonth(m => (m + 1) % 12)} className="p-1.5 rounded-md text-[#888] hover:text-white hover:bg-white/5">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5 mb-2">
          {dayNames.map((d, i) => (
            <div key={i} className="text-center text-[11px] text-[#555] font-medium py-1">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {cells.map((c, i) => (
            <div
              key={i}
              className={`aspect-square rounded-lg flex flex-col items-center justify-center text-[12px] transition-all hover:scale-105 cursor-pointer ${
                c === null ? '' : 'border border-white/5'
              }`}
              style={c ? {
                background: c.level === 0 ? 'rgba(255,255,255,0.02)'
                  : `rgba(74,222,128,${c.level * 0.18 + 0.1})`,
              } : {}}
            >
              {c && (
                <>
                  <span className="text-[#999]">{c.day}</span>
                  {c.level >= 3 && <Check className="h-3 w-3 text-[#4ade80] mt-0.5" />}
                </>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
          <div className="flex items-center gap-2 text-[11px] text-[#666]">
            <span>Menos</span>
            {[0,1,2,3,4].map(l => (
              <div key={l} className="w-3 h-3 rounded-sm"
                style={{ background: l === 0 ? 'rgba(255,255,255,0.04)' : `rgba(74,222,128,${l*0.18+0.1})` }}
              />
            ))}
            <span>Mais</span>
          </div>
          <p className="text-[12px] text-[#888]">86% de adesão este mês</p>
        </div>
      </Card>
    </>
  );
}
