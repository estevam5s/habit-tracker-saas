'use client';

import { useState } from 'react';
import { Check, X, Sparkles, TrendingUp } from 'lucide-react';
import { BorderTrail } from '@/components/ui/border-trail';

const plans = [
  {
    name: 'Grátis',
    price: { monthly: 'R$0', annual: 'R$0' },
    tagline: 'Para começar sua jornada',
    features: [
      'Até 5 hábitos',
      'Cronograma Pomodoro',
      'Diário básico',
      'Estatísticas semanais',
      '1 meta ativa',
    ],
    cta: 'Começar grátis',
    highlight: false,
  },
  {
    name: 'Pro',
    price: { monthly: 'R$29', annual: 'R$19' },
    tagline: 'Para quem leva sério',
    features: [
      'Hábitos ilimitados',
      'IA pessoal dedicada',
      'Diário avançado com humor',
      'Metas e desafios ilimitados',
      'Estatísticas completas + heatmap',
      'Conquistas e troféus',
      'Sincronização entre dispositivos',
    ],
    cta: 'Assinar Pro',
    highlight: true,
  },
  {
    name: 'Team',
    price: { monthly: 'R$89', annual: 'R$59' },
    tagline: 'Para equipes e famílias',
    features: [
      'Tudo do Pro',
      'Até 10 membros',
      'Desafios em grupo',
      'Ranking e leaderboard',
      'Relatórios de equipe',
      'Integrações (Slack, Notion)',
      'Suporte prioritário',
    ],
    cta: 'Falar com vendas',
    highlight: false,
  },
];

const competitors = [
  {
    name: 'Rhythm',
    logo: Sparkles,
    features: { ia: true, habits: true, diary: true, goals: true, pomodoro: true, achievements: true, heatmap: true, team: true, evolution: true },
    isOurs: true,
  },
  {
    name: 'Habitica',
    features: { ia: false, habits: true, diary: false, goals: true, pomodoro: false, achievements: true, heatmap: false, team: true, evolution: false },
  },
  {
    name: 'Loop',
    features: { ia: false, habits: true, diary: false, goals: false, pomodoro: false, achievements: false, heatmap: true, team: false, evolution: false },
  },
  {
    name: 'Notion',
    features: { ia: true, habits: false, diary: true, goals: true, pomodoro: false, achievements: false, heatmap: false, team: true, evolution: false },
  },
  {
    name: 'Streaks',
    features: { ia: false, habits: true, diary: false, goals: false, pomodoro: false, achievements: true, heatmap: false, team: false, evolution: false },
  },
];

const featureLabels: { key: string; label: string }[] = [
  { key: 'ia', label: 'IA pessoal' },
  { key: 'habits', label: 'Hábitos' },
  { key: 'diary', label: 'Diário' },
  { key: 'goals', label: 'Metas' },
  { key: 'pomodoro', label: 'Pomodoro' },
  { key: 'achievements', label: 'Conquistas' },
  { key: 'heatmap', label: 'Heatmap' },
  { key: 'team', label: 'Modo time' },
  { key: 'evolution', label: 'Evolução' },
];

export function PricingComparison() {
  const [frequency, setFrequency] = useState<'monthly' | 'annual'>('annual');

  return (
    <section id="pricing" className="relative w-full bg-[#0a0a0a] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#999]">
            <Sparkles className="h-3 w-3 text-[#4ade80]" />
            Planos & Preços
          </div>
          <h2 className="font-sans text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Escolha seu ritmo
          </h2>
          <p className="mt-4 text-base text-[#999]">
            Mais completo que qualquer outro. Mais inteligente que qualquer concorrente.
          </p>

          {/* Frequency toggle */}
          <div className="mt-8 inline-flex items-center rounded-full border border-white/10 bg-white/5 p-1">
            <button
              onClick={() => setFrequency('monthly')}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${frequency === 'monthly' ? 'bg-white text-black' : 'text-[#999] hover:text-white'}`}
            >
              Mensal
            </button>
            <button
              onClick={() => setFrequency('annual')}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${frequency === 'annual' ? 'bg-white text-black' : 'text-[#999] hover:text-white'}`}
            >
              Anual <span className="text-[#4ade80]">-34%</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 ${plan.highlight ? 'border-[#4ade80]/30 bg-white/[0.04]' : 'border-white/10 bg-white/[0.02]'}`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#4ade80] px-3 py-1 text-xs font-semibold text-black">
                  Mais popular
                </div>
              )}
              {plan.highlight && (
                <BorderTrail
                  size={120}
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-[#4ade80]"
                />
              )}
              <div className="relative">
                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                <p className="mt-1 text-sm text-[#999]">{plan.tagline}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price[frequency]}</span>
                  <span className="text-sm text-[#999]">/mês</span>
                </div>
                <button
                  className={`mt-6 w-full rounded-full py-3 text-sm font-medium transition-all ${plan.highlight ? 'bg-[#4ade80] text-black hover:bg-[#4ade80]/90' : 'border border-white/15 text-white hover:bg-white/5'}`}
                >
                  {plan.cta}
                </button>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-[#ccc]">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#4ade80]" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Competitor comparison */}
        <div className="mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#999]">
              <TrendingUp className="h-3 w-3 text-[#4ade80]" />
              Comparativo
            </div>
            <h3 className="font-sans text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Por que Rhythm é mais completo
            </h3>
            <p className="mt-4 text-base text-[#999]">
              Comparamos recurso por recurso. Veja a diferença.
            </p>
          </div>

          <div className="mt-12 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-4 px-4 text-left text-sm font-medium text-[#999]">Recurso</th>
                  {competitors.map((c) => (
                    <th
                      key={c.name}
                      className={`py-4 px-4 text-center text-sm font-semibold ${c.isOurs ? 'text-[#4ade80]' : 'text-white'}`}
                    >
                      {c.isOurs && <Sparkles className="mx-auto mb-1 h-4 w-4 text-[#4ade80]" />}
                      {c.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {featureLabels.map((fl, i) => (
                  <tr
                    key={fl.key}
                    className={i % 2 === 0 ? 'bg-white/[0.02]' : ''}
                  >
                    <td className="py-4 px-4 text-sm text-[#ccc]">{fl.label}</td>
                    {competitors.map((c) => {
                      const hasFeature = c.features[fl.key as keyof typeof c.features];
                      return (
                        <td key={c.name} className="py-4 px-4 text-center">
                          {hasFeature ? (
                            <Check className={`mx-auto h-5 w-5 ${c.isOurs ? 'text-[#4ade80]' : 'text-white/40'}`} strokeWidth={2.5} />
                          ) : (
                            <X className="mx-auto h-5 w-5 text-white/15" strokeWidth={2} />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-[#999]">
              <span className="font-semibold text-white">9 de 9 recursos</span> — só o Rhythm oferece tudo isso num só lugar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
