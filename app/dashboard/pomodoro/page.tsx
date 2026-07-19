'use client';

import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, SkipForward, Timer, Coffee, Brain } from 'lucide-react';
import { PageHeader, Card } from '@/components/dashboard/ui';
import { pomodoroSessions } from '@/lib/mock-data';
import { anime, easeOutExpo } from '@/components/landing/anime';

export default function PomodoroPage() {
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [cycles, setCycles] = useState(3);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const circleRef = useRef<SVGCircleElement>(null);

  const total = mode === 'focus' ? 25 * 60 : 5 * 60;

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => {
          if (s <= 1) {
            setRunning(false);
            if (mode === 'focus') setCycles(c => c - 1);
            return mode === 'focus' ? 5 * 60 : 25 * 60;
          }
          return s - 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, mode]);

  useEffect(() => {
    if (circleRef.current) {
      const progress = (total - seconds) / total;
      const circumference = 2 * Math.PI * 52;
      circleRef.current.style.strokeDashoffset = String(circumference * (1 - progress));
    }
  }, [seconds, total]);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const progress = (total - seconds) / total;

  const reset = () => {
    setRunning(false);
    setSeconds(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const switchMode = (m: 'focus' | 'break') => {
    setMode(m);
    setRunning(false);
    setSeconds(m === 'focus' ? 25 * 60 : 5 * 60);
  };

  return (
    <>
      <PageHeader title="Pomodoro" subtitle="Foque com ciclos de trabalho profundo" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Timer */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex justify-center gap-2 mb-8">
              <button onClick={() => switchMode('focus')}
                className={`px-4 py-2 rounded-full text-[12px] font-medium transition-all flex items-center gap-2 ${mode === 'focus' ? 'bg-[#4ade80]/15 text-[#4ade80] border border-[#4ade80]/30' : 'text-[#888] hover:text-white bg-white/5'}`}>
                <Brain className="h-3.5 w-3.5" /> Foco 25min
              </button>
              <button onClick={() => switchMode('break')}
                className={`px-4 py-2 rounded-full text-[12px] font-medium transition-all flex items-center gap-2 ${mode === 'break' ? 'bg-[#4ade80]/15 text-[#4ade80] border border-[#4ade80]/30' : 'text-[#888] hover:text-white bg-white/5'}`}>
                <Coffee className="h-3.5 w-3.5" /> Pausa 5min
              </button>
            </div>

            <div className="flex flex-col items-center">
              <div className="relative w-56 h-56">
                <svg className="w-56 h-56 -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                  <circle
                    ref={circleRef}
                    cx="60" cy="60" r="52" fill="none" stroke="#4ade80" strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 52}
                    strokeDashoffset={2 * Math.PI * 52}
                    style={{ transition: 'stroke-dashoffset 1s linear' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-medium text-white tracking-tight tabular-nums">
                    {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
                  </span>
                  <span className="text-[12px] text-[#666] mt-2">{mode === 'focus' ? 'Foco' : 'Pausa'} · Ciclo {cycles}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-8">
                <button onClick={reset} className="p-3 rounded-full text-[#888] hover:text-white bg-white/5 hover:bg-white/10 transition-colors">
                  <RotateCcw className="h-5 w-5" />
                </button>
                <button onClick={() => setRunning(!running)}
                  className="p-4 rounded-full text-black transition-transform hover:scale-105"
                  style={{ background: 'linear-gradient(180deg, #4ade80, #22c55e)' }}
                >
                  {running ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-0.5" />}
                </button>
                <button onClick={() => { setRunning(false); setSeconds(mode === 'focus' ? 5*60 : 25*60); setMode(mode === 'focus' ? 'break' : 'focus'); }}
                  className="p-3 rounded-full text-[#888] hover:text-white bg-white/5 hover:bg-white/10 transition-colors">
                  <SkipForward className="h-5 w-5" />
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* Sessions history */}
        <div>
          <Card title="Sessões recentes" subtitle={`${pomodoroSessions.length} sessões hoje`}>
            <div className="space-y-2.5">
              {pomodoroSessions.map(s => (
                <div key={s.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/[0.02]">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#4ade80]/10">
                    <Timer className="h-4 w-4 text-[#4ade80]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] text-white truncate">{s.habit}</p>
                    <p className="text-[10px] text-[#666]">{s.date}</p>
                  </div>
                  <span className="text-[11px] text-[#888]">{s.duration}min</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
