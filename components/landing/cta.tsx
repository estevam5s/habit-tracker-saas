'use client';

import { ScrollReveal } from './scroll-reveal';
import { ArrowRight, Check } from 'lucide-react';

export function CTA() {
  return (
    <section id="cta" className="relative py-28 overflow-hidden" style={{ background: 'var(--canvas)' }}>
      {/* Spotlight gradient card (signature) */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse, rgba(74,222,128,0.18) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-[300px] h-[300px] pointer-events-none animate-pulse-glow"
        style={{
          background:
            'radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <ScrollReveal className="relative mx-auto max-w-3xl px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-7"
          style={{ background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.2)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse-glow" />
          <span className="caption text-[#4ade80] tracking-wider uppercase">Disponível agora</span>
        </div>

        <h2 className="display-xl text-white mb-6" style={{ letterSpacing: '-0.04em' }}>
          Comece a evoluir hoje.
        </h2>
        <p className="body-lg text-[#999] mb-9 max-w-xl mx-auto">
          Crie sua conta gratuita em 30 segundos e construa a consistência que
          transforma intenção em identidade. Sem cartão. Sem compromisso.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 items-center justify-center mb-7">
          <a
            href="#"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-medium text-black transition-transform duration-200 hover:scale-[1.04]"
            style={{
              background: 'linear-gradient(180deg, #ffffff 0%, #e5e5e5 100%)',
              boxShadow: '0 1px 0 rgba(255,255,255,0.4) inset, 0 4px 20px rgba(74,222,128,0.25)',
            }}
          >
            Começar grátis
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#features"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-medium text-white border border-white/15 bg-white/5 hover:bg-white/10 transition-colors"
          >
            Falar com vendas
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-[#777]">
          {['Plano gratuito para sempre', 'Sem cartão de crédito', 'Cancele quando quiser'].map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#4ade80]" />
              {t}
            </span>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
