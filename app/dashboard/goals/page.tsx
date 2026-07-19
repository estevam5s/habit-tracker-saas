'use client';

import { useState } from 'react';
import { Plus, Target, Calendar, TrendingUp, Trash2, X, Minus } from 'lucide-react';
import { PageHeader, Card, Progress } from '@/components/dashboard/ui';
import { goals as initialGoals } from '@/lib/mock-data';

type Goal = {
  id: string;
  title: string;
  current: number;
  target: number;
  unit: string;
  deadline: string;
  progress: number;
  category: string;
  color: string;
};

const colors = ['#4ade80', '#a855f7', '#f97316', '#3b82f6', '#eab308', '#ec4899'];

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: '', target: 100, unit: 'unidades', deadline: '31 Dez', category: 'Conhecimento' });

  const addGoal = () => {
    if (!form.title.trim()) return;
    const color = colors[goals.length % colors.length];
    setGoals(prev => [...prev, {
      id: `g${Date.now()}`,
      title: form.title,
      current: 0,
      target: form.target,
      unit: form.unit,
      deadline: form.deadline,
      progress: 0,
      category: form.category,
      color,
    }]);
    setForm({ title: '', target: 100, unit: 'unidades', deadline: '31 Dez', category: 'Conhecimento' });
    setShowAdd(false);
  };

  const increment = (id: string, delta: number) => {
    setGoals(prev => prev.map(g => {
      if (g.id !== id) return g;
      const next = Math.max(0, Math.min(g.target, g.current + delta));
      return { ...g, current: next, progress: Math.round((next / g.target) * 100) };
    }));
  };

  const remove = (id: string) => setGoals(prev => prev.filter(g => g.id !== id));

  return (
    <>
      <PageHeader
        title="Metas"
        subtitle="Defina e acompanhe seus objetivos de longo prazo"
        action={
          <button
            onClick={() => setShowAdd(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-medium text-black transition-transform hover:scale-105"
            style={{ background: 'linear-gradient(180deg, #ffffff, #e5e5e5)' }}
          >
            <Plus className="h-4 w-4" /> Nova meta
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map((g) => (
          <Card key={g.id}>
            <div className="flex items-start justify-between mb-4 group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${g.color}1a`, border: `1px solid ${g.color}33` }}
                >
                  <Target className="h-5 w-5" style={{ color: g.color }} />
                </div>
                <div>
                  <h3 className="text-[14px] font-semibold text-white">{g.title}</h3>
                  <p className="text-[11px] text-[#666]">{g.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 text-[10px] rounded-md bg-white/5 text-[#888] flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {g.deadline}
                </span>
                <button onClick={() => remove(g.id)} className="opacity-0 group-hover:opacity-100 text-[#666] hover:text-red-400 transition-all">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex items-baseline justify-between mb-2">
              <span className="text-2xl font-semibold text-white tracking-tight">{g.current}</span>
              <span className="text-[12px] text-[#666]">/ {g.target} {g.unit}</span>
            </div>
            <Progress value={g.progress} color={g.color} />
            <div className="flex items-center justify-between mt-3">
              <span className="text-[11px] text-[#666]">{g.progress}% concluído</span>
              <div className="flex items-center gap-2">
                <button onClick={() => increment(g.id, -1)} className="w-6 h-6 rounded-md bg-white/5 hover:bg-white/10 text-[#999] flex items-center justify-center transition-colors">
                  <Minus className="h-3 w-3" />
                </button>
                <button onClick={() => increment(g.id, 1)} className="w-6 h-6 rounded-md bg-white/5 hover:bg-white/10 text-[#999] flex items-center justify-center transition-colors">
                  <Plus className="h-3 w-3" />
                </button>
                <span className="flex items-center gap-1 text-[11px] text-[#4ade80] ml-1">
                  <TrendingUp className="h-3 w-3" /> No prazo
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowAdd(false)}>
          <div className="w-full max-w-md rounded-2xl border border-white/10 p-6" style={{ background: 'var(--surface-1)' }} onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Nova meta</h3>
              <button onClick={() => setShowAdd(false)} className="text-[#666] hover:text-white"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[#999] mb-1.5">Título</label>
                <input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Ex: Ler 600 páginas" autoFocus
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white bg-white/5 border border-white/10 focus:border-[#4ade80]/30 focus:outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#999] mb-1.5">Meta</label>
                  <input type="number" value={form.target} onChange={e => setForm({ ...form, target: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 rounded-lg text-sm text-white bg-white/5 border border-white/10 focus:border-[#4ade80]/30 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-[#999] mb-1.5">Unidade</label>
                  <input type="text" value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg text-sm text-white bg-white/5 border border-white/10 focus:border-[#4ade80]/30 focus:outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#999] mb-1.5">Prazo</label>
                  <input type="text" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg text-sm text-white bg-white/5 border border-white/10 focus:border-[#4ade80]/30 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-[#999] mb-1.5">Categoria</label>
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg text-sm text-white bg-white/5 border border-white/10 focus:border-[#4ade80]/30 focus:outline-none">
                    {['Conhecimento', 'Mente', 'Saúde', 'Foco'].map(c => <option key={c} value={c} className="bg-[#111]">{c}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAdd(false)} className="flex-1 px-4 py-2.5 rounded-full text-sm font-medium text-[#999] border border-white/10 hover:bg-white/5 transition-colors">Cancelar</button>
              <button onClick={addGoal} className="flex-1 px-4 py-2.5 rounded-full text-sm font-medium text-black bg-[#4ade80] hover:bg-[#4ade80]/90 transition-colors">Criar meta</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
