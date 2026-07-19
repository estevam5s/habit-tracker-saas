'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircleIcon, StarIcon } from 'lucide-react';
import { Navbar } from '@/components/landing/navbar';
import { Footer } from '@/components/landing/footer';
import { ScrollReveal } from '@/components/landing/scroll-reveal';
import { BorderTrail } from '@/components/ui/border-trail';
import { cn } from '@/lib/utils';

type FREQUENCY = 'monthly' | 'yearly';
const frequencies: FREQUENCY[] = ['monthly', 'yearly'];

interface Plan {
  name: string;
  info: string;
  price: { monthly: number; yearly: number };
  features: { text: string; tooltip?: string }[];
  btn: { text: string; href: string };
  highlighted?: boolean;
}

const plans: Plan[] = [
  {
    name: 'Grátis',
    info: 'Para começar a construir consistência',
    price: { monthly: 0, yearly: 0 },
    features: [
      { text: 'Hábitos ilimitados' },
      { text: 'Check-in diário' },
      { text: 'Calendário básico' },
      { text: 'Estatísticas simples', tooltip: 'Visualize streak e adesão semanal' },
      { text: '1 dispositivo' },
    ],
    btn: { text: 'Começar grátis', href: '/login' },
  },
  {
    name: 'Pro',
    info: 'Para quem leva evolução a sério',
    price: { monthly: 29, yearly: Math.round(29 * 12 * (1 - 0.17)) },
    highlighted: true,
    features: [
      { text: 'Tudo do Grátis' },
      { text: 'IA Coach completo', tooltip: 'Sugestões, planejamento semanal e insights personalizados' },
      { text: 'Relatórios avançados' },
      { text: 'Desafios personalizados' },
      { text: 'Pomodoro integrado' },
      { text: 'Diário com humor' },
      { text: 'Dispositivos ilimitados' },
    ],
    btn: { text: 'Assinar Pro', href: '/login' },
  },
  {
    name: 'Team',
    info: 'Para equipes que constroem cultura',
    price: { monthly: 79, yearly: Math.round(79 * 12 * (1 - 0.17)) },
    features: [
      { text: 'Tudo do Pro' },
      { text: 'Desafios em equipe', tooltip: 'Crie desafios compartilhados com até 10 membros' },
      { text: 'Ranking interno' },
      { text: 'Relatórios de bem-estar' },
      { text: 'Até 10 membros' },
      { text: 'Métricas de time' },
    ],
    btn: { text: 'Assinar Team', href: '/login' },
  },
];

function PricingFrequencyToggle({
  frequency,
  setFrequency,
}: {
  frequency: FREQUENCY;
  setFrequency: React.Dispatch<React.SetStateAction<FREQUENCY>>;
}) {
  return (
    <div className="mx-auto flex w-fit rounded-full border border-white/10 p-1" style={{ background: 'var(--surface-1)' }}>
      {frequencies.map((freq) => (
        <button
          key={freq}
          onClick={() => setFrequency(freq)}
          className="relative px-5 py-1.5 text-[13px] capitalize"
        >
          <span className="relative z-10 text-[#999]">{freq === 'monthly' ? 'Mensal' : 'Anual'}</span>
          {frequency === freq && (
            <motion.span
              layoutId="frequency"
              transition={{ type: 'spring', duration: 0.4 }}
              className="bg-white absolute inset-0 z-10 rounded-full mix-blend-difference"
            />
          )}
        </button>
      ))}
    </div>
  );
}

function PricingCard({ plan, frequency }: { plan: Plan; frequency: FREQUENCY }) {
  return (
    <div
      key={plan.name}
      className={cn(
        'relative flex w-full flex-col rounded-lg border transition-all duration-300 hover:-translate-y-1',
        plan.highlighted ? 'border-[#4ade80]/30' : 'border-white/8 hover:border-white/15',
      )}
      style={{ background: plan.highlighted ? 'var(--surface-2)' : 'var(--surface-1)' }}
    >
      {plan.highlighted && (
        <BorderTrail
          style={{
            boxShadow:
              '0px 0px 60px 30px rgba(74,222,128,0.25), 0 0 100px 60px rgba(0,0,0,0.5)',
          }}
          size={100}
        />
      )}

      <div
        className={cn(
          'rounded-t-lg border-b p-5',
          plan.highlighted ? 'bg-white/[0.04] border-white/10' : 'bg-white/[0.02] border-white/5',
        )}
      >
        <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
          {plan.highlighted && (
            <p className="flex items-center gap-1 rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-white" style={{ background: 'var(--canvas)' }}>
              <StarIcon className="h-3 w-3 fill-[#4ade80] text-[#4ade80]" />
              Popular
            </p>
          )}
          {frequency === 'yearly' && plan.price.monthly > 0 && (
            <p className="flex items-center gap-1 rounded-md border border-[#4ade80]/30 px-2 py-0.5 text-[11px] text-[#4ade80]" style={{ background: 'rgba(74,222,128,0.1)' }}>
              {Math.round(((plan.price.monthly * 12 - plan.price.yearly) / plan.price.monthly / 12) * 100)}% off
            </p>
          )}
        </div>

        <div className="text-[18px] font-medium text-white">{plan.name}</div>
        <p className="text-[13px] text-[#888] font-normal">{plan.info}</p>
        <h3 className="mt-3 flex items-end gap-1">
          <span className="text-3xl font-bold text-white tracking-tight">R$ {plan.price[frequency]}</span>
          <span className="text-[#666] text-[13px]">
            {plan.name !== 'Grátis' ? '/' + (frequency === 'monthly' ? 'mês' : 'ano') : ''}
          </span>
        </h3>
      </div>

      <div className="space-y-3.5 px-5 py-6 text-[13px] text-[#999]">
        {plan.features.map((feature, index) => (
          <div key={index} className="flex items-center gap-2">
            <CheckCircleIcon className="h-4 w-4 text-[#4ade80] flex-shrink-0" />
            <span className={cn(feature.tooltip && 'cursor-pointer border-b border-dashed border-white/20')}>
              {feature.text}
            </span>
          </div>
        ))}
      </div>

      <div className={cn('mt-auto w-full border-t p-3', plan.highlighted ? 'bg-white/[0.04] border-white/10' : 'border-white/5')}>
        <Link
          href={plan.btn.href}
          className={cn(
            'w-full inline-flex items-center justify-center rounded-md h-10 px-4 text-[13px] font-medium transition-all hover:scale-[1.02]',
            plan.highlighted
              ? 'text-black'
              : 'text-white border border-white/10 bg-white/5 hover:bg-white/10',
          )}
          style={plan.highlighted ? { background: 'linear-gradient(180deg, #4ade80, #22c55e)' } : {}}
        >
          {plan.btn.text}
        </Link>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const [frequency, setFrequency] = React.useState<FREQUENCY>('monthly');

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20" style={{ background: 'var(--canvas)' }}>
        <div className="mx-auto max-w-[1100px] px-6">
          <ScrollReveal className="mx-auto max-w-xl space-y-2 mb-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white" style={{ letterSpacing: '-0.02em' }}>
              Planos que crescem com você
            </h2>
            <p className="text-[#999] text-[15px] md:text-base">
              Seja para começar ou escalar, nossa precificação é flexível e sem custos escondidos.
            </p>
          </ScrollReveal>

          <div className="mb-10">
            <PricingFrequencyToggle frequency={frequency} setFrequency={setFrequency} />
          </div>

          <ScrollReveal>
            <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
              {plans.map((plan) => (
                <PricingCard key={plan.name} plan={plan} frequency={frequency} />
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal className="text-center mt-12">
            <p className="text-[13px] text-[#666]">
              Todos os planos incluem criptografia, backups automáticos e suporte por e-mail.
              Para empresas com necessidades específicas,{' '}
              <Link href="/contact" className="text-[#4ade80] hover:underline">fale com vendas</Link>.
            </p>
          </ScrollReveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
