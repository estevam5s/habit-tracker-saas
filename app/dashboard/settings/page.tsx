'use client';

import { User, Mail, Bell, Lock, Globe, Palette, Check } from 'lucide-react';
import { PageHeader, Card } from '@/components/dashboard/ui';
import { user } from '@/lib/mock-data';

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Configurações" subtitle="Gerencie sua conta e preferências" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Profile */}
        <div className="lg:col-span-2 space-y-5">
          <Card title="Perfil" subtitle="Suas informações pessoais">
            <div className="flex items-center gap-4 mb-6">
              <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full object-cover" />
              <div>
                <p className="text-[15px] font-semibold text-white">{user.name}</p>
                <p className="text-[12px] text-[#666]">{user.email}</p>
                <button className="mt-1 text-[11px] text-[#4ade80] hover:underline">Alterar foto</button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] text-[#666] mb-1.5 block">Nome</label>
                <input defaultValue={user.name} className="w-full px-3 py-2 rounded-lg text-[13px] text-white bg-white/5 border border-white/5 focus:border-[#4ade80]/30 focus:outline-none" />
              </div>
              <div>
                <label className="text-[11px] text-[#666] mb-1.5 block">E-mail</label>
                <input defaultValue={user.email} className="w-full px-3 py-2 rounded-lg text-[13px] text-white bg-white/5 border border-white/5 focus:border-[#4ade80]/30 focus:outline-none" />
              </div>
            </div>
            <button className="mt-4 px-4 py-2 rounded-lg text-[12px] font-medium text-black" style={{ background: '#4ade80' }}>
              Salvar alterações
            </button>
          </Card>

          <Card title="Notificações" subtitle="Como você quer ser lembrado">
            <div className="space-y-3">
              {[
                { label: 'Lembretes de hábitos', desc: 'Notificações no horário de cada hábito', on: true },
                { label: 'Resumo diário', desc: 'Relatório ao final do dia', on: true },
                { label: 'Streak em risco', desc: 'Aviso quando o streak está prestes a quebrar', on: true },
                { label: 'Conquistas', desc: 'Notificar ao desbloquear conquistas', on: false },
                { label: 'Resumo semanal da IA', desc: 'Análise da semana toda segunda', on: true },
              ].map(n => (
                <div key={n.label} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02]">
                  <div>
                    <p className="text-[13px] text-white font-medium">{n.label}</p>
                    <p className="text-[11px] text-[#666]">{n.desc}</p>
                  </div>
                  <button className={`w-10 h-6 rounded-full transition-colors relative ${n.on ? 'bg-[#4ade80]' : 'bg-white/10'}`}>
                    <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${n.on ? 'translate-x-4' : 'translate-x-0.5'}`} />
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <Card title="Plano atual">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-[#4ade80]/15 text-[#4ade80] border border-[#4ade80]/30">
                {user.plan}
              </span>
              <span className="text-[12px] text-[#666]">R$ 29/mês</span>
            </div>
            <div className="space-y-2 mb-4">
              {['Hábitos ilimitados', 'IA Coach', 'Relatórios avançados', 'Desafios em equipe'].map(f => (
                <div key={f} className="flex items-center gap-2 text-[12px] text-[#aaa]">
                  <Check className="h-3.5 w-3.5 text-[#4ade80]" /> {f}
                </div>
              ))}
            </div>
            <button className="w-full py-2 rounded-lg text-[12px] font-medium text-white bg-white/5 hover:bg-white/10 transition-colors">
              Gerenciar plano
            </button>
          </Card>

          <Card title="Preferências">
            <div className="space-y-2">
              {[
                { icon: Globe, label: 'Idioma', value: 'Português' },
                { icon: Palette, label: 'Tema', value: 'Escuro' },
                { icon: Bell, label: 'Som', value: 'Ativado' },
              ].map(p => (
                <div key={p.label} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-white/[0.02] cursor-pointer">
                  <div className="flex items-center gap-2">
                    <p.icon className="h-4 w-4 text-[#666]" />
                    <span className="text-[12px] text-white">{p.label}</span>
                  </div>
                  <span className="text-[11px] text-[#888]">{p.value}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Segurança">
            <div className="space-y-2">
              <button className="w-full flex items-center gap-2 p-2.5 rounded-lg hover:bg-white/[0.02] text-left">
                <Lock className="h-4 w-4 text-[#666]" />
                <span className="text-[12px] text-white">Alterar senha</span>
              </button>
              <button className="w-full flex items-center gap-2 p-2.5 rounded-lg hover:bg-white/[0.02] text-left">
                <Mail className="h-4 w-4 text-[#666]" />
                <span className="text-[12px] text-white">Verificar e-mail</span>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
