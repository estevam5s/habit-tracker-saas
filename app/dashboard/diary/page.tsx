'use client';

import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { PageHeader, Card } from '@/components/dashboard/ui';
import { diaryEntries } from '@/lib/mock-data';

type Entry = {
  id: string;
  date: string;
  mood: string;
  title: string;
  content: string;
  tags: string[];
};

const moods = ['😊', '😌', '😐', '😤', '😢'];

export default function DiaryPage() {
  const [entries, setEntries] = useState<Entry[]>(diaryEntries);
  const [title, setTitle] = useState('');
  const [newEntry, setNewEntry] = useState('');
  const [tags, setTags] = useState('');
  const [mood, setMood] = useState('😊');
  const [showComposer, setShowComposer] = useState(false);

  const addEntry = () => {
    if (!newEntry.trim()) return;
    const tagArr = tags.split(',').map(t => t.trim().toLowerCase()).filter(Boolean);
    setEntries(prev => [
      {
        id: `d${Date.now()}`,
        date: 'Hoje',
        mood,
        title: title.trim() || 'Nova entrada',
        content: newEntry,
        tags: tagArr.length ? tagArr : ['novo'],
      },
      ...prev,
    ]);
    setTitle('');
    setNewEntry('');
    setTags('');
    setMood('😊');
    setShowComposer(false);
  };

  const remove = (id: string) => setEntries(prev => prev.filter(e => e.id !== id));

  return (
    <>
      <PageHeader
        title="Diário"
        subtitle="Registre suas reflexões e acompanhe seu humor"
        action={
          <button
            onClick={() => setShowComposer(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-medium text-black transition-transform hover:scale-105"
            style={{ background: 'linear-gradient(180deg, #ffffff, #e5e5e5)' }}
          >
            <Plus className="h-4 w-4" /> Nova entrada
          </button>
        }
      />

      {/* Inline composer */}
      <Card className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[12px] text-[#888] mr-2">Humor:</span>
          {moods.map(m => (
            <button key={m} onClick={() => setMood(m)}
              className={`text-xl p-1.5 rounded-lg transition-all ${mood === m ? 'bg-white/10 scale-110' : 'opacity-50 hover:opacity-100'}`}
            >
              {m}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Título (opcional)"
          className="w-full p-3 mb-2 rounded-xl text-[13px] text-white placeholder-[#555] bg-white/5 border border-white/5 focus:border-[#4ade80]/30 focus:outline-none"
        />
        <textarea
          value={newEntry}
          onChange={e => setNewEntry(e.target.value)}
          placeholder="Como foi seu dia? O que você aprendeu?"
          className="w-full p-3 rounded-xl text-[13px] text-white placeholder-[#555] bg-white/5 border border-white/5 focus:border-[#4ade80]/30 focus:outline-none resize-none"
          rows={3}
        />
        <input
          type="text"
          value={tags}
          onChange={e => setTags(e.target.value)}
          placeholder="Tags separadas por vírgula (ex: leitura, descanso)"
          className="w-full p-3 mt-2 rounded-xl text-[13px] text-white placeholder-[#555] bg-white/5 border border-white/5 focus:border-[#4ade80]/30 focus:outline-none"
        />
        <div className="flex justify-end mt-3">
          <button onClick={addEntry}
            className="px-4 py-2 rounded-lg text-[12px] font-medium text-black transition-transform hover:scale-105"
            style={{ background: '#4ade80' }}
          >
            Salvar entrada
          </button>
        </div>
      </Card>

      <div className="space-y-4">
        {entries.map(e => (
          <Card key={e.id}>
            <div className="flex items-start gap-4 group">
              <div className="text-3xl flex-shrink-0">{e.mood}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-[14px] font-semibold text-white">{e.title}</h3>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] text-[#666]">{e.date}</span>
                    <button
                      onClick={() => remove(e.id)}
                      className="opacity-0 group-hover:opacity-100 text-[#666] hover:text-red-400 transition-all"
                      aria-label="Excluir"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-[13px] text-[#aaa] leading-relaxed mb-3">{e.content}</p>
                <div className="flex flex-wrap gap-1.5">
                  {e.tags.map(t => (
                    <span key={t} className="px-2 py-0.5 text-[10px] rounded-md bg-white/5 text-[#888]">#{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {entries.length === 0 && (
        <div className="text-center py-16 text-[#666]">
          <p className="text-sm">Nenhuma entrada ainda. Comece a registrar seu dia.</p>
        </div>
      )}
    </>
  );
}
