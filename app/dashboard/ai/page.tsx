'use client';

import { Sparkles, TrendingUp, Lightbulb, Brain, CalendarRange, Target, FileText, Zap } from 'lucide-react';
import { PageHeader, Card } from '@/components/dashboard/ui';
import { aiInsights } from '@/lib/mock-data';

const impactColors: Record<string, string> = {
  alto: '#4ade80',
  médio: '#3b82f6',
  baixo: '#888',
};

export default function AICoachPage() {
  return (
    <>
      <PageHeader title="IA Coach" subtitle="Insights e sugestões personalizadas com inteligência artificial" />

      {/* Spotlight gradient card (signature) */}
      <div className="dash-card rounded-2xl p-8 mb-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(74,222,128,0.15), rgba(34,197,94,0.05))', border: '1px solid rgba(74,222,128,0.2)' }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(74,222,128,0.2), transparent 70%)', filter: 'blur(40px)' }}
        />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4 bg-white/10">
            <Sparkles className="h-3.5 w-3.5 text-[#4ade80]" />
            <span className="text-[11px] font-medium text-white uppercase tracking-wider">Análise semanal</span>
          </div>
          <h2 className="text-2xl font-medium text-white mb-3 tracking-tight" style={{ letterSpacing: '-0.02em' }}>
            Sua consistência subiu 129% em 6 meses.
          </h2>
          <p className="text-[14px] text-[#ccc] max-w-2xl leading-relaxed mb-5">
            A IA detectou que o hábito de gratidão noturna é o gatilho principal da sua
            melhora. Quando você o cumpre, sua taxa de adesão aos outros hábitos sobe 34%.
            Recomendo manter esse hábito como prioridade absoluta.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1.5 rounded-full text-[11px] bg-white/10 text-white">+129% adesão</span>
            <span className="px-3 py-1.5 rounded-full text-[11px] bg-white/10 text-white">47 dias de streak</span>
            <span className="px-3 py-1.5 rounded-full text-[11px] bg-white/10 text-white">92% meta semanal</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {aiInsights.map(i => (
          <Card key={i.id}>
            <div className="flex items-start gap-3">
              <div className="text-2xl flex-shrink-0">{i.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <h3 className="text-[13px] font-semibold text-white">{i.title}</h3>
                  <span className="px-1.5 py-0.5 text-[9px] rounded font-medium"
                    style={{ background: `${impactColors[i.impact]}22`, color: impactColors[i.impact] }}
                  >
                    {i.impact}
                  </span>
                </div>
                <p className="text-[12px] text-[#999] leading-relaxed">{i.desc}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
