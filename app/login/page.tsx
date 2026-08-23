'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { anime, easeOutExpo, animeStagger, cubicBezier } from '@/components/landing/anime';
import { loadTurnstile, ensureHuman, TURNSTILE_SITE_KEY } from "@/lib/turnstile-client";

const MOCK_EMAIL = 'usuario@usuario.com';
const MOCK_PASSWORD = 'usuario123';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);


  useEffect(() => { loadTurnstile(); }, []);
  useEffect(() => {
    anime('.login-element', {
      opacity: [0, 1],
      translateY: [24, 0],
      filter: ['blur(10px)', 'blur(0px)'],
      duration: 800,
      delay: animeStagger(100, { start: 200 }),
      ease: easeOutExpo,
    });
    anime('.login-glow', {
      opacity: [0, 1],
      scale: [0.6, 1],
      duration: 1600,
      ease: easeOutExpo,
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    if (typeof (e as any)?.preventDefault === "function") (e as any).preventDefault();
    const __h = await ensureHuman(); if (!__h.ok) { try { (setError as any)(__h.reason || "Verificação anti-robô falhou."); } catch {} return; }

    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (email === MOCK_EMAIL && password === MOCK_PASSWORD) {
        router.push('/dashboard');
      } else {
        setError('E-mail ou senha incorretos. Verifique suas credenciais.');
        setLoading(false);
        anime('.login-error', {
          translateX: [0, -8, 8, -4, 4, 0],
          duration: 400,
          ease: easeOutExpo,
        });
      }
    }, 700);
  };

  const fillDemo = () => {
    setEmail(MOCK_EMAIL);
    setPassword(MOCK_PASSWORD);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: 'var(--canvas)' }}>
      {/* Background grid */}
      <div className="login-glow absolute inset-0 pointer-events-none z-0 opacity-30"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '4rem 4rem',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          opacity: 0,
        }}
      />
      {/* Ambient glow */}
      <div className="login-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(74,222,128,0.12), transparent 70%)', filter: 'blur(60px)', opacity: 0 }}
      />

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Brand */}
        <a href="/" className="login-element flex items-center justify-center gap-2.5 mb-8" style={{ opacity: 0 }}>
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px]"
            style={{ background: 'linear-gradient(135deg, #4ade80, #22c55e 60%, #16a34a)', boxShadow: '0 0 24px rgba(34,197,94,0.35)' }}>
            <Check className="h-4 w-4 text-black" strokeWidth={3} />
          </span>
          <span className="text-[18px] font-semibold tracking-[-0.02em] text-white">Rhythm</span>
        </a>

        {/* Card */}
        <div className="login-element rounded-2xl p-8 border border-white/5" style={{ background: 'var(--surface-1)', opacity: 0 }}>
          <div className="mb-6">
            <h1 className="text-2xl font-medium text-white tracking-tight" style={{ letterSpacing: '-0.02em' }}>
              Bem-vindo de volta
            </h1>
            <p className="text-[13px] text-[#999] mt-1">Entre para continuar evoluindo.</p>
          </div>

          {/* Demo credentials banner */}
          <button onClick={fillDemo}
            className="login-element w-full flex items-center gap-2.5 p-3 rounded-xl mb-5 text-left transition-colors hover:bg-white/[0.04]"
            style={{ background: 'rgba(74,222,128,0.06)', border: '1px solid rgba(74,222,128,0.15)', opacity: 0 }}
          >
            <Sparkles className="h-4 w-4 text-[#4ade80] flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-semibold text-[#4ade80]">Credenciais de demonstração</p>
              <p className="text-[11px] text-[#888] truncate">usuario@usuario.com · usuario123</p>
            </div>
            <span className="text-[10px] text-[#4ade80] hover:underline">Preencher</span>
          </button>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[12px] text-[#999] mb-1.5 block">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#555]" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl text-[13px] text-white placeholder-[#555] bg-white/5 border border-white/5 focus:border-[#4ade80]/30 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-[12px] text-[#999] mb-1.5 block">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#555]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl text-[13px] text-white placeholder-[#555] bg-white/5 border border-white/5 focus:border-[#4ade80]/30 focus:outline-none transition-colors"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#555] hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-[12px] text-[#999] cursor-pointer">
                <input type="checkbox" className="rounded bg-white/5 border-white/10" />
                Lembrar de mim
              </label>
              <a href="#" className="text-[12px] text-[#4ade80] hover:underline">Esqueci a senha</a>
            </div>

            {error && (
              <div className="login-error flex items-center gap-2 p-3 rounded-xl text-[12px] text-[#f87171]"
                style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.2)' }}
              >
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                {error}
              </div>
            )}

            {TURNSTILE_SITE_KEY && (
              <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="auto" data-language="pt-br" data-size="flexible" />
            )}
            <button type="submit" disabled={loading}
              className="group w-full inline-flex items-center justify-center gap-2 py-3 rounded-full text-[14px] font-medium text-black transition-transform hover:scale-[1.02] disabled:opacity-50"
              style={{ background: 'linear-gradient(180deg, #ffffff, #e5e5e5)', boxShadow: '0 1px 0 rgba(255,255,255,0.4) inset' }}
            >
              {loading ? 'Entrando...' : 'Entrar'}
              {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
            </button>
          </form>

          <p className="text-center text-[12px] text-[#666] mt-5">
            Não tem conta? <a href="/login" className="text-[#4ade80] hover:underline">Criar conta grátis</a>
          </p>
        </div>

        <p className="login-element text-center text-[11px] text-[#555] mt-6" style={{ opacity: 0 }}>
          Ao entrar você concorda com os <a href="#" className="hover:text-white">Termos</a> e a <a href="#" className="hover:text-white">Privacidade</a>.
        </p>
      </div>
    </div>
  );
}
