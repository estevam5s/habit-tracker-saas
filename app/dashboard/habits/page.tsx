'use client';

import { useState } from 'react';
import { Plus, Flame, Check, Trash2, X, Pencil } from 'lucide-react';
import { PageHeader, Card } from '@/components/dashboard/ui';
import { allHabits, categories } from '@/lib/mock-data';

type Habit = {
  id: string;
  name: string;
  category: string;
  done: boolean;
  streak: number;
  time: string;
  icon: string;
};

const catMap: Record<string, string[]> = {
  health: ['Saúde'],
  mind: ['Mente'],
  focus: ['Foco'],
  knowledge: ['Conhecimento'],
};

const icons = ['🧘', '📚', '💪', '💧', '✍️', '🚶', '🌙', '🇬🇧', '📋', '🤸', '🥗', '🙏', '🏃', '🎯', '☀️', '🧠'];

export default function HabitsPage() {
  const [habits, setHabits] = useState<Habit[]>(allHabits);
  const [activeCat, setActiveCat] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState<Habit | null>(null);
  const [form, setForm] = useState({ name: '', category: 'Mente', time: '08:00', icon: '🎯' });

  const filtered = activeCat === 'all' ? habits : habits.filter(h => catMap[activeCat]?.includes(h.category));

  const toggle = (id: string) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, done: !h.done, streak: !h.done ? h.streak + 1 : Math.max(0, h.streak - 1) } : h));
  };

  const remove = (id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', category: 'Mente', time: '08:00', icon: '🎯' });
    setShowAdd(true);
  };

  const openEdit = (h: Habit) => {
    setEditing(h);
    setForm({ name: h.name, category: h.category, time: h.time, icon: h.icon });
    setShowAdd(true);
  };

  const save = () => {
    if (!form.name.trim()) return;
    if (editing) {
      setHabits(prev => prev.map(h => h.id === editing.id ? { ...h, ...form } : h));
    } else {
      const newHabit: Habit = {
        id: `h${Date.now()}`,
        ...form,
        done: false,
        streak: 0,
      };
      setHabits(prev => [...prev, newHabit]);
    }
    setShowAdd(false);
    setEditing(null);
  };

  const completed = habits.filter(h => h.done).length;
  const total = habits.length;

  return (
    <>
      <PageHeader
        title="Hábitos"
        subtitle={`${completed} de ${total} concluídos hoje`}
        action={
          <button
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-medium text-black transition-transform hover:scale-105"
            style={{ background: 'linear-gradient(180deg, #ffffff, #e5e5e5)' }}
          >
            <Plus className="h-4 w-4" /> Novo hábito
          </button>
        }
      />

      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCat(c.id)}
            className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${
              activeCat === c.id ? 'text-white' : 'text-[#888] hover:text-white'
            }`}
            style={activeCat === c.id ? { background: `${c.color}22`, border: `1px solid ${c.color}55` } : { background: 'var(--surface-1)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((h) => (
          <Card key={h.id}>
            <div className="flex items-start gap-3 group">
              <button
                onClick={() => toggle(h.id)}
                className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${
                  h.done ? 'bg-[#4ade80] scale-100' : 'border-2 border-white/15 scale-90 hover:scale-100 hover:border-white/30'
                }`}
              >
                {h.done && <Check className="h-4 w-4 text-black" strokeWidth={3} />}
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{h.icon}</span>
                  <p className={`text-[14px] font-semibold ${h.done ? 'text-white' : 'text-[#aaa]'}`}>{h.name}</p>
                </div>
                <p className="text-[11px] text-[#666] mb-3">{h.category} · {h.time}</p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1 text-[11px] text-[#666]">
                    <Flame className="h-3 w-3 text-orange-400" /> {h.streak} dias
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 text-[10px] rounded-md ${h.done ? 'bg-[#4ade80]/10 text-[#4ade80]' : 'bg-white/5 text-[#666]'}`}>
                      {h.done ? 'Concluído' : 'Pendente'}
                    </span>
                    <button
                      onClick={() => openEdit(h)}
                      className="opacity-0 group-hover:opacity-100 text-[#666] hover:text-white transition-all"
                      aria-label="Editar"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => remove(h.id)}
                      className="opacity-0 group-hover:opacity-100 text-[#666] hover:text-red-400 transition-all"
                      aria-label="Excluir"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-[#666]">
          <p className="text-sm">Nenhum hábito nesta categoria ainda.</p>
        </div>
      )}

      {/* Add/Edit modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowAdd(false)}>
          <div
            className="w-full max-w-md rounded-2xl border border-white/10 p-6"
            style={{ background: 'var(--surface-1)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">{editing ? 'Editar hábito' : 'Novo hábito'}</h3>
              <button onClick={() => setShowAdd(false)} className="text-[#666] hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[#999] mb-1.5">Nome</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ex: Meditar 10min"
                  autoFocus
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white bg-white/5 border border-white/10 focus:border-[#4ade80]/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-[#999] mb-1.5">Categoria</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white bg-white/5 border border-white/10 focus:border-[#4ade80]/30 focus:outline-none"
                >
                  {['Saúde', 'Mente', 'Foco', 'Conhecimento'].map((c) => (
                    <option key={c} value={c} className="bg-[#111]">{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#999] mb-1.5">Horário</label>
                <input
                  type="text"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  placeholder="Ex: 08:00"
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white bg-white/5 border border-white/10 focus:border-[#4ade80]/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-[#999] mb-1.5">Ícone</label>
                <div className="flex flex-wrap gap-2">
                  {icons.map((ic) => (
                    <button
                      key={ic}
                      onClick={() => setForm({ ...form, icon: ic })}
                      className={`w-9 h-9 rounded-lg text-lg flex items-center justify-center transition-all ${
                        form.icon === ic ? 'bg-[#4ade80]/20 border border-[#4ade80]/50' : 'bg-white/5 border border-white/5 hover:bg-white/10'
                      }`}
                    >
                      {ic}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAdd(false)}
                className="flex-1 px-4 py-2.5 rounded-full text-sm font-medium text-[#999] border border-white/10 hover:bg-white/5 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={save}
                className="flex-1 px-4 py-2.5 rounded-full text-sm font-medium text-black bg-[#4ade80] hover:bg-[#4ade80]/90 transition-colors"
              >
                {editing ? 'Salvar' : 'Criar hábito'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
