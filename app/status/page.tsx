import { PageTemplate } from '@/components/landing/page-template';
import { CheckCircle2, Clock, Server, Activity } from 'lucide-react';
import { ScrollReveal } from '@/components/landing/scroll-reveal';

export const metadata = { title: 'Status — Rhythm', description: 'Status dos serviços do Rhythm.' };

const services = [
  { name: 'Aplicação Web', status: 'operacional', uptime: 99.98, latency: '42ms' },
  { name: 'API', status: 'operacional', uptime: 99.95, latency: '28ms' },
  { name: 'IA Coach', status: 'operacional', uptime: 99.92, latency: '120ms' },
  { name: 'Notificações', status: 'operacional', uptime: 99.99, latency: '15ms' },
  { name: 'Sincronização', status: 'operacional', uptime: 99.97, latency: '35ms' },
  { name: 'Relatórios', status: 'degradado', uptime: 98.50, latency: '450ms' },
];

const incidents = [
  { title: 'Latência elevada em relatórios', status: 'investigando', date: '19 Jul 2026', desc: 'Identificamos latência acima do normal na geração de relatórios. Equipe investigando.' },
  { title: 'Manutenção programada concluída', status: 'resolvido', date: '12 Jul 2026', desc: 'Manutenção de rotina concluída sem impacto para usuários.' },
  { title: 'Indisponibilidade temporária da API', status: 'resolvido', date: '3 Jul 2026', desc: 'Breve indisponibilidade de 8 minutos resolvida. Causa: deploy de infraestrutura.' },
];

export default function StatusRoute() {
  return (
    <PageTemplate
      eyebrow="Status"
      title="Todos os sistemas operacionais."
      subtitle="Monitoramento em tempo real de todos os serviços do Rhythm."
    >
      <ScrollReveal>
        <div className="dash-card rounded-2xl p-6 border border-white/5 mb-8" style={{ background: 'var(--surface-1)' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 rounded-full bg-[#4ade80] animate-pulse" />
            <span className="text-[14px] font-semibold text-white">Sistema operacional</span>
            <span className="text-[12px] text-[#666] ml-auto">Atualizado há 2 min</span>
          </div>
          <div className="space-y-3">
            {services.map((s) => (
              <div key={s.name} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className={`h-4 w-4 ${s.status === 'operacional' ? 'text-[#4ade80]' : 'text-[#eab308]'}`} />
                  <span className="text-[13px] text-white">{s.name}</span>
                </div>
                <div className="flex items-center gap-4 text-[11px] text-[#666]">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {s.uptime}%</span>
                  <span className="flex items-center gap-1"><Activity className="h-3 w-3" /> {s.latency}</span>
                  <span className={`px-2 py-0.5 rounded-md ${s.status === 'operacional' ? 'bg-[#4ade80]/10 text-[#4ade80]' : 'bg-[#eab308]/10 text-[#eab308]'}`}>
                    {s.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="headline text-white mb-4">Histórico de incidentes</h2>
        <div className="space-y-3">
          {incidents.map((inc) => (
            <div key={inc.title} className="dash-card rounded-2xl p-5 border border-white/5" style={{ background: 'var(--surface-1)' }}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[14px] font-semibold text-white">{inc.title}</h3>
                <span className="text-[11px] text-[#666]">{inc.date}</span>
              </div>
              <p className="text-[12px] text-[#999] mb-2">{inc.desc}</p>
              <span className={`px-2 py-0.5 text-[10px] rounded-md ${inc.status === 'resolvido' ? 'bg-[#4ade80]/10 text-[#4ade80]' : 'bg-[#eab308]/10 text-[#eab308]'}`}>
                {inc.status}
              </span>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </PageTemplate>
  );
}
