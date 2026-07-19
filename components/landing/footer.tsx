'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Check, Sun, Moon, ArrowUp, Heart, Mail, Twitter, Instagram, Linkedin, Github, Youtube, MessageCircle } from 'lucide-react';

const navigation = [
  {
    id: 'product',
    name: 'Produto',
    items: [
      { name: 'Recursos', href: '/features' },
      { name: 'Dashboard', href: '/dashboard' },
      { name: 'Preços', href: '/pricing' },
      { name: 'IA', href: '/#ai' },
      { name: 'Evolução', href: '/#evolution' },
    ],
  },
  {
    id: 'company',
    name: 'Empresa',
    items: [
      { name: 'Sobre', href: '/about' },
      { name: 'Blog', href: '/blog' },
      { name: 'Carreiras', href: '/careers' },
      { name: 'Imprensa', href: '/press' },
      { name: 'Contato', href: '/contact' },
    ],
  },
  {
    id: 'resources',
    name: 'Recursos',
    items: [
      { name: 'Documentação', href: '/docs' },
      { name: 'Comunidade', href: '/community' },
      { name: 'Modelos', href: '/templates' },
      { name: 'Webinars', href: '/webinars' },
      { name: 'Status', href: '/status' },
    ],
  },
  {
    id: 'legal',
    name: 'Legal',
    items: [
      { name: 'Privacidade', href: '/privacy' },
      { name: 'Termos', href: '/terms' },
      { name: 'Cookies', href: '/cookies' },
      { name: 'Segurança', href: '/security' },
      { name: 'DPA', href: '/dpa' },
    ],
  },
  {
    id: 'account',
    name: 'Conta',
    items: [
      { name: 'Entrar', href: '/login' },
      { name: 'Criar conta', href: '/login' },
      { name: 'Painel', href: '/dashboard' },
      { name: 'Planos', href: '/pricing' },
      { name: 'Suporte', href: '/support' },
    ],
  },
  {
    id: 'social',
    name: 'Social',
    items: [
      { name: 'Twitter', href: '#' },
      { name: 'Instagram', href: '#' },
      { name: 'LinkedIn', href: '#' },
      { name: 'GitHub', href: '#' },
      { name: 'YouTube', href: '#' },
    ],
  },
];

const socials = [
  { icon: Mail, label: 'E-mail', href: 'mailto:hello@rhythm.app' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
  { icon: MessageCircle, label: 'Comunidade', href: '#' },
];

function handleScrollTop() {
  window.scroll({ top: 0, behavior: 'smooth' });
}

export function Footer() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const stored = (typeof window !== 'undefined' && localStorage.getItem('theme')) as 'dark' | 'light' | null;
    if (stored) {
      setTheme(stored);
      document.documentElement.classList.toggle('light', stored === 'light');
    }
  }, []);

  const toggleTheme = (t: 'dark' | 'light') => {
    setTheme(t);
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', t);
      document.documentElement.classList.toggle('light', t === 'light');
    }
  };

  const underline = 'hover:-translate-y-1 border border-dotted rounded-xl p-2.5 transition-transform';

  return (
    <footer className="border-t border-dotted border-white/10 w-full">
      {/* Brand + description */}
      <div className="relative mx-auto grid max-w-7xl items-center justify-center gap-6 p-10 pb-0 md:flex">
        <Link href="/" aria-label="Rhythm">
          <span className="flex items-center justify-center rounded-full">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-[10px]"
              style={{
                background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 60%, #16a34a 100%)',
                boxShadow: '0 0 24px rgba(34,197,94,0.35)',
              }}
            >
              <Check className="h-4 w-4 text-black" strokeWidth={3} />
            </span>
          </span>
        </Link>
        <p className="bg-transparent text-center text-xs leading-4 text-[#999] md:text-left max-w-2xl">
          Bem-vindo ao Rhythm, onde disciplina encontra consistência. Transformamos
          intenção em hábito e hábito em identidade. Um sistema completo de rotinas,
          metas e evolução — pensado para quem leva crescimento pessoal a sério.
        </p>
      </div>

      {/* Dotted divider + link grid */}
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="border-b border-dotted border-white/10" />
        <div className="py-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 leading-6">
            {navigation.map((section) => (
              <div key={section.id}>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-white/40 mb-3">
                  {section.name}
                </h4>
                <ul role="list" className="flex flex-col space-y-2">
                  {section.items.map((item) => (
                    <li key={item.name} className="flow-root">
                      <Link
                        href={item.href}
                        className="text-xs text-[#777] hover:text-white transition-colors"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-b border-dotted border-white/10" />
      </div>

      {/* Social + theme toggle */}
      <div className="flex flex-wrap justify-center gap-y-6">
        <div className="flex flex-wrap items-center justify-center gap-6 gap-y-4 px-6">
          {socials.map((s) => (
            <Link
              key={s.label}
              aria-label={s.label}
              href={s.href}
              rel="noreferrer"
              target="_blank"
              className={underline + ' text-[#777] hover:text-white hover:border-[#4ade80]/40'}
            >
              <s.icon className="h-5 w-5" strokeWidth={1.5} />
            </Link>
          ))}
        </div>

        {/* Theme toggle — dotted pill */}
        <div className="flex items-center rounded-full border border-dotted border-white/15">
          <button
            onClick={() => toggleTheme('light')}
            className={`mr-3 rounded-full p-2 transition-all ${theme === 'light' ? 'text-black bg-[#4ade80]' : 'text-white bg-white/5 hover:bg-white/10'}`}
            aria-label="Tema claro"
            aria-pressed={theme === 'light'}
          >
            <Sun className="h-5 w-5" strokeWidth={1} />
            <span className="sr-only">Tema claro</span>
          </button>

          <button
            type="button"
            onClick={handleScrollTop}
            className="text-[#999] hover:text-white transition-colors"
            aria-label="Voltar ao topo"
          >
            <ArrowUp className="h-3 w-3" />
            <span className="sr-only">Topo</span>
          </button>

          <button
            onClick={() => toggleTheme('dark')}
            className={`ml-3 rounded-full p-2 transition-all ${theme === 'dark' ? 'text-black bg-[#4ade80]' : 'text-white bg-white/5 hover:bg-white/10'}`}
            aria-label="Tema escuro"
            aria-pressed={theme === 'dark'}
          >
            <Moon className="h-5 w-5" strokeWidth={1} />
            <span className="sr-only">Tema escuro</span>
          </button>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mb-10 mt-10 flex flex-col justify-between text-center text-xs md:max-w-7xl">
        <div className="flex flex-row items-center justify-center gap-1 text-[#777]">
          <span>©</span>
          <span>{new Date().getFullYear()}</span>
          <span>Feito com</span>
          <Heart className="text-[#4ade80] mx-1 h-4 w-4 animate-pulse" />
          <span>por</span>
          <span className="hover:text-[#4ade80] cursor-pointer text-white">
            <Link aria-label="Rhythm" className="font-bold" href="/">
              Rhythm Labs
            </Link>
          </span>
          <span>—</span>
          <span className="hover:text-[#4ade80] cursor-pointer text-[#777]">
            <Link aria-label="Rhythm" href="/">
              Disciplina · Consistência · Evolução
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
