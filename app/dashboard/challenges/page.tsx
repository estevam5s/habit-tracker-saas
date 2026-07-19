'use client';

import { Plus, Trophy, Users, Flame, CheckCircle2 } from 'lucide-react';
import { PageHeader, Card, Progress } from '@/components/dashboard/ui';
import { challenges } from '@/lib/mock-data';

export default function ChallengesPage() {
  return (
    <>
      <PageHeader
        title="Desafios"
        subtitle="Participe de desafios e mantenha-se motivado"
        action={
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-medium text-black"
            style={{ background: 'linear-gradient(180deg, #ffffff, #e5e5e5)' }}
          >
            <Plus className="h-4 w-4" /> Criar desafio
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {challenges.map((c) => (
          <Card key={c.id}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.status === 'completed' ? 'bg-[#4ade80]/10' : 'bg-white/5'}`}>
                  {c.status === 'completed'
                    ? <CheckCircle2 className="h-5 w-5 text-[#4ade80]" />
                    : <Trophy className="h-5 w-5 text-[#eab308]" />
                  }
                </div>
                <div>
                  <h3 className="text-[14px] font-semibold text-white">{c.title}</h3>
                  <p className="text-[11px] text-[#666]">{c.days} dias · {c.completed}/{c.days} concluídos</p>
                </div>
              </div>
              <span className={`px-2 py-1 text-[10px] rounded-md ${c.status === 'completed' ? 'bg-[#4ade80]/10 text-[#4ade80]' : 'bg-white/5 text-[#888]'}`}>
                {c.status === 'completed' ? 'Completo' : 'Ativo'}
              </span>
            </div>

            <Progress value={c.progress} color={c.status === 'completed' ? '#4ade80' : '#eab308'} />

            <div className="flex items-center justify-between mt-4">
              <span className="flex items-center gap-1 text-[11px] text-[#666]">
                <Users className="h-3 w-3" /> {c.participants.toLocaleString('pt-BR')} participantes
              </span>
              <span className="flex items-center gap-1 text-[11px] text-[#4ade80]">
                <Flame className="h-3 w-3" /> {c.reward}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
