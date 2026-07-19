'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Check, Flame, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';
import { anime, cubicBezier, animeStagger, easeOutExpo, createTimeline } from './anime';

const ArrowGreenLeft = () => (
  <svg
    viewBox="0 0 100 100"
    className="w-full h-full text-[#4ade80] stroke-current overflow-visible"
    fill="none"
    strokeWidth="5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10,90 C 10,40 40,20 60,50 C 70,65 80,75 95,70" />
    <path d="M80,55 L95,70 L85,85" />
  </svg>
);

const ArrowGreenRight = () => (
  <svg
    viewBox="0 0 100 100"
    className="w-full h-full text-[#4ade80] stroke-current overflow-visible"
    fill="none"
    strokeWidth="5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M90,10 C 80,60 60,80 40,60 C 20,40 40,20 60,30 C 80,40 70,70 50,80" />
    <path d="M65,75 L50,80 L55,65" />
  </svg>
);

const CircularBadge = () => (
  <div className="relative w-28 h-28 md:w-36 md:h-36 bg-[#4ade80] rounded-full flex items-center justify-center shadow-xl rotate-12 hover:scale-105 transition-transform cursor-pointer border-[3px] border-black/5">
    <div className="absolute inset-1 animate-spin-slow">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path
          id="circlePath"
          d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          fill="none"
        />
        <text className="text-[11px] font-black tracking-[0.18em] uppercase" fill="black">
          <textPath href="#circlePath" startOffset="0%">
            COMECE GRÁTIS • COMECE GRÁTIS •
          </textPath>
        </text>
      </svg>
    </div>
    <div className="absolute inset-0 flex items-center justify-center">
      <svg
        viewBox="0 0 100 100"
        className="w-10 h-10 text-black stroke-current overflow-visible"
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20,80 Q 40,50 30,30 T 80,20" />
        <path d="M60,10 L80,20 L70,40" />
      </svg>
    </div>
  </div>
);

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Page-load orchestration
    const tl = createTimeline({ defaults: { ease: cubicBezier } });

    // 1. Background grid sweep
    tl.add('.hero-grid', {
      opacity: [0, 0.4],
      scale: [1.1, 1],
      duration: 1400,
    }, 0);

    // 2. Ambient glow bloom
    tl.add('.hero-glow', {
      opacity: [0, 1],
      scale: [0.6, 1],
      duration: 1600,
      ease: easeOutExpo,
    }, 100);

    // 3. Headlines — blur + translate + scale
    tl.add('.hero-headline', {
      opacity: [0, 1],
      translateY: [50, 0],
      scale: [0.96, 1],
      filter: ['blur(18px)', 'blur(0px)'],
      duration: 1200,
      delay: animeStagger(140, { start: 200 }),
    }, 200);

    // 4. Floating glass cards — pop in with rotation
    tl.add('.hero-card', {
      opacity: [0, 1],
      translateY: [40, 0],
      scale: [0.8, 1],
      duration: 900,
      delay: animeStagger(120, { start: 700 }),
      ease: easeOutExpo,
    }, 700);

    // 5. Decorative arrows draw in
    tl.add('.hero-arrow', {
      opacity: [0, 0.8],
      scale: [0.5, 1],
      rotate: [-20, 0],
      duration: 800,
      delay: animeStagger(100, { start: 900 }),
      ease: easeOutExpo,
    }, 900);

    // 6. Circular badge pop
    tl.add('.hero-badge', {
      opacity: [0, 1],
      scale: [0, 1],
      rotate: [-180, 12],
      duration: 1000,
      ease: easeOutExpo,
    }, 1100);

    // 7. Subhead + CTAs fade up
    tl.add('.hero-fade', {
      opacity: [0, 1],
      translateY: [24, 0],
      filter: ['blur(8px)', 'blur(0px)'],
      duration: 800,
      delay: animeStagger(100, { start: 1200 }),
      ease: easeOutExpo,
    }, 1200);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden pt-24 pb-32 px-4"
      style={{ background: 'var(--canvas)' }}
    >
      {/* Background grid */}
      <div
        className="hero-grid absolute inset-0 pointer-events-none z-0 opacity-40"
        style={{
          opacity: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '4rem 4rem',
          maskImage:
            'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />

      {/* Ambient glow */}
      <div
        className="hero-glow absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full pointer-events-none z-0 animate-pulse-glow"
        style={{
          opacity: 0,
          background:
            'radial-gradient(ellipse, rgba(34,197,94,0.12) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center mt-4 mb-12">
        {/* Massive typography stack */}
        <div className="w-full flex flex-col items-center relative z-10 space-y-2 md:space-y-3">
          {/* HÁBITOS */}
          <div className="w-full flex justify-start pl-[8%] md:pl-[22%] relative z-30">
            <h1
              className="hero-headline text-[clamp(3.5rem,11vw,150px)] font-medium leading-[0.85] tracking-tighter text-[#4ade80] m-0 p-0 uppercase"
              style={{
                letterSpacing: '-0.05em',
                textShadow:
                  '1px 1px 0 #052e16, 2px 2px 0 #052e16, 3px 3px 0 #052e16, 4px 4px 0 #052e16, 5px 5px 0 #052e16, 6px 6px 0 #052e16',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              HÁBITOS
            </h1>
          </div>

          {/* CONSISTENTES */}
          <div className="w-full flex justify-center relative z-20">
            <h1
              className="hero-headline text-[clamp(4rem,14vw,200px)] font-medium leading-[0.85] tracking-tighter text-white m-0 p-0 uppercase"
              style={{
                letterSpacing: '-0.055em',
                textShadow:
                  '1px 1px 0 #1a1a1a, 2px 2px 0 #1a1a1a, 3px 3px 0 #1a1a1a, 4px 4px 0 #1a1a1a, 5px 5px 0 #1a1a1a, 6px 6px 0 #1a1a1a',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              CONSISTENTES
            </h1>
          </div>

          {/* EVOLUÇÃO */}
          <div className="w-full flex justify-start pl-[14%] md:pl-[28%] relative z-10">
            <h1
              className="hero-headline text-[clamp(3.5rem,11vw,150px)] font-medium leading-[0.85] tracking-tighter text-white m-0 p-0 uppercase"
              style={{
                letterSpacing: '-0.05em',
                textShadow:
                  '1px 1px 0 #1a1a1a, 2px 2px 0 #1a1a1a, 3px 3px 0 #1a1a1a, 4px 4px 0 #1a1a1a, 5px 5px 0 #1a1a1a, 6px 6px 0 #1a1a1a',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              EVOLUÇÃO
            </h1>
          </div>
        </div>

        {/* Floating overlays */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          {/* Floating glass card 1 — streak */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="hero-card absolute bottom-[8%] left-[2%] md:left-[16%] z-30 pointer-events-auto"
            style={{ opacity: 0 }}
          >
            <div className="w-40 md:w-52 aspect-[3/3.5] bg-white/10 backdrop-blur-md border border-white/20 rounded-[2rem] p-5 flex flex-col items-center justify-center rotate-[-12deg] shadow-2xl hover:rotate-0 transition-transform duration-500">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mb-3 shadow-inner border-[3px] border-white/30">
                <Flame className="h-7 w-7 md:h-9 md:w-9 text-white" />
              </div>
              <div className="text-center mt-2">
                <p className="font-bold text-base md:text-lg text-white">47 dias</p>
                <p className="text-[10px] md:text-xs text-white/70 mt-1">streak atual</p>
              </div>
            </div>
          </motion.div>

          {/* Floating glass card 2 — progress */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
            className="hero-card absolute top-[12%] right-[2%] md:right-[18%] z-30 pointer-events-auto"
            style={{ opacity: 0 }}
          >
            <div className="w-40 md:w-52 aspect-[3/3.5] bg-white/10 backdrop-blur-md border border-white/20 rounded-[2rem] p-5 flex flex-col items-center justify-center rotate-[12deg] shadow-2xl hover:rotate-0 transition-transform duration-500">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mb-3 shadow-inner border-[3px] border-white/30">
                <TrendingUp className="h-7 w-7 md:h-9 md:w-9 text-white" />
              </div>
              <div className="text-center mt-2">
                <p className="font-bold text-base md:text-lg text-white">92%</p>
                <p className="text-[10px] md:text-xs text-white/70 mt-1">
                  meta semanal
                </p>
              </div>
            </div>
          </motion.div>

          {/* Decorative arrows */}
          <div className="hero-arrow absolute bottom-[2%] left-[0%] md:left-[8%] w-20 h-20 md:w-28 md:h-28 z-20" style={{ opacity: 0 }}>
            <ArrowGreenLeft />
          </div>
          <div className="hero-arrow absolute top-[4%] right-[0%] md:right-[8%] w-20 h-20 md:w-28 md:h-28 z-20" style={{ opacity: 0 }}>
            <ArrowGreenRight />
          </div>

          {/* Circular badge */}
          <div className="hero-badge absolute bottom-[-8%] right-[2%] md:right-[12%] z-40 pointer-events-auto" style={{ opacity: 0 }}>
            <CircularBadge />
          </div>
        </div>
      </div>

      {/* Subhead + CTAs */}
      <div className="relative z-10 flex flex-col items-center gap-5 max-w-2xl mx-auto text-center mt-8">
        <p className="hero-fade body-lg text-[#999] max-w-xl" style={{ opacity: 0 }}>
          O gerenciador de rotinas que transforma disciplina em sistema.
          Construa consistência, meça seu progresso e alcance cada meta —
          com inteligência artificial do seu lado.
        </p>
        <div className="hero-fade flex flex-col sm:flex-row gap-3 items-center" style={{ opacity: 0 }}>
          <a
            href="#cta"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-medium text-black transition-transform duration-200 hover:scale-[1.04]"
            style={{
              background: 'linear-gradient(180deg, #ffffff 0%, #e5e5e5 100%)',
              boxShadow:
                '0 1px 0 rgba(255,255,255,0.4) inset, 0 2px 8px rgba(0,0,0,0.3)',
            }}
          >
            Começar grátis
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-medium text-white border border-white/15 bg-white/5 hover:bg-white/10 transition-colors"
          >
            Ver demonstração
          </a>
        </div>
        <p className="hero-fade micro text-[#666] mt-2" style={{ opacity: 0 }}>
          Sem cartão de crédito · Plano gratuito para sempre
        </p>
      </div>
    </section>
  );
}
