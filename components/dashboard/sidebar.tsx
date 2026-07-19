'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Check, LayoutDashboard, ListChecks, Calendar, Target, Trophy,
  BarChart3, BookOpen, Timer, Sparkles, Award, Settings, ChevronLeft,
  ChevronRight, Search, Bell, Flame, TrendingUp, Moon, Sun, LogOut,
  User, CreditCard, HelpCircle, Zap, X,
} from 'lucide-react';
import { user } from '@/lib/mock-data';
import { anime, easeOutExpo, animeStagger, cubicBezier } from '@/components/landing/anime';

type NavItem = { label: string; href: string; icon: any; badge?: string };
type NavSection = { title: string; items: NavItem[] };

const navSections: NavSection[] = [
  {
    title: 'Geral',
    items: [
      { label: 'Hoje', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Hábitos', href: '/dashboard/habits', icon: ListChecks, badge: '12' },
      { label: 'Calendário', href: '/dashboard/calendar', icon: Calendar },
      { label: 'Estatísticas', href: '/dashboard/stats', icon: BarChart3 },
    ],
  },
  {
    title: 'Crescimento',
    items: [
      { label: 'Metas', href: '/dashboard/goals', icon: Target, badge: '5' },
      { label: 'Desafios', href: '/dashboard/challenges', icon: Trophy, badge: '3' },
      { label: 'Conquistas', href: '/dashboard/achievements', icon: Award, badge: '6' },
      { label: 'Evolução', href: '/dashboard/evolution', icon: TrendingUp },
    ],
  },
  {
    title: 'Ferramentas',
    items: [
      { label: 'Pomodoro', href: '/dashboard/pomodoro', icon: Timer },
      { label: 'Diário', href: '/dashboard/diary', icon: BookOpen, badge: '5' },
      { label: 'IA Coach', href: '/dashboard/ai', icon: Sparkles },
    ],
  },
  {
    title: 'Conta',
    items: [
      { label: 'Perfil', href: '/dashboard/profile', icon: User },
      { label: 'Planos', href: '/pricing', icon: CreditCard },
      { label: 'Notificações', href: '/dashboard/notifications', icon: Bell, badge: '4' },
      { label: 'Configurações', href: '/dashboard/settings', icon: Settings },
      { label: 'Ajuda', href: '/dashboard/help', icon: HelpCircle },
    ],
  },
];

export function DashboardSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const asideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem('sidebar-collapsed');
    if (stored === 'true') setCollapsed(true);
  }, []);

  useEffect(() => {
    localStorage.setItem('sidebar-collapsed', String(collapsed));
  }, [collapsed]);

  // Animate nav items on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      anime('.sidebar-nav-item', {
        opacity: [0, 1],
        translateX: [-12, 0],
        duration: 500,
        delay: animeStagger(30, { start: 100 }),
        ease: cubicBezier,
      });
      anime('.sidebar-section-title', {
        opacity: [0, 1],
        duration: 400,
        delay: animeStagger(40, { start: 50 }),
        ease: easeOutExpo,
      });
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  const xpProgress = (user.xp / user.xpToNext) * 100;

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-white"
        aria-label="Abrir menu"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <aside
        ref={asideRef}
        className={`
          fixed lg:sticky top-0 z-40 h-screen flex flex-col
          transition-all duration-300 ease-out
          ${collapsed ? 'w-[72px]' : 'w-[264px]'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        style={{
          background: 'linear-gradient(180deg, var(--surface-1) 0%, var(--canvas) 100%)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Brand + collapse toggle */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-white/5 flex-shrink-0">
          <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden group">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-[10px] flex-shrink-0 transition-all duration-300 group-hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 60%, #16a34a 100%)',
                boxShadow: '0 0 20px rgba(34,197,94,0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
              }}
            >
              <Check className="h-4 w-4 text-black" strokeWidth={3} />
            </span>
            {!collapsed && (
              <span className="text-[16px] font-semibold tracking-[-0.02em] text-white whitespace-nowrap">
                Rhythm
              </span>
            )}
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex p-1.5 rounded-md text-[#666] hover:text-white hover:bg-white/5 transition-all duration-200 flex-shrink-0 hover:scale-105"
            aria-label={collapsed ? 'Expandir' : 'Recolher'}
            title={collapsed ? 'Expandir menu' : 'Recolher menu'}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
          {mobileOpen && (
            <button onClick={() => setMobileOpen(false)} className="lg:hidden p-1.5 rounded-md text-[#666] hover:text-white">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Search */}
        {!collapsed && (
          <div className="px-3 py-3 border-b border-white/5">
            <div className="relative group">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#555] group-focus-within:text-[#4ade80] transition-colors" />
              <input
                type="text"
                placeholder="Buscar..."
                className="w-full pl-8 pr-12 py-2 rounded-lg text-[13px] text-white placeholder-[#555] bg-white/5 border border-white/5 focus:border-[#4ade80]/30 focus:outline-none focus:bg-white/[0.07] focus:shadow-[0_0_0_3px_rgba(74,222,128,0.08)] transition-all"
              />
              <kbd className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-[#555] px-1.5 py-0.5 rounded bg-white/5 border border-white/5 font-mono">⌘K</kbd>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-5 dashboard-nav-scroll">
          {navSections.map((section) => (
            <div key={section.title}>
              {!collapsed && (
                <p className="sidebar-section-title px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#555]" style={{ opacity: 0 }}>
                  {section.title}
                </p>
              )}
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`sidebar-nav-item group relative flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-200
                        ${active ? 'text-white' : 'text-[#888] hover:text-white'}
                        ${collapsed ? 'justify-center' : ''}
                      `}
                      style={{
                        background: active ? 'linear-gradient(90deg, rgba(74,222,128,0.08), rgba(255,255,255,0.04))' : undefined,
                        opacity: 0,
                      }}
                      title={collapsed ? item.label : undefined}
                    >
                      {active && (
                        <span
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full"
                          style={{ background: '#4ade80', boxShadow: '0 0 8px rgba(74,222,128,0.6)' }}
                        />
                      )}
                      <item.icon
                        className={`h-4 w-4 flex-shrink-0 transition-all duration-200 group-hover:scale-110 ${active ? 'text-[#4ade80]' : ''}`}
                      />
                      {!collapsed && <span className="flex-1 whitespace-nowrap">{item.label}</span>}
                      {!collapsed && item.badge && (
                        <span className={`px-1.5 py-0.5 text-[10px] font-semibold rounded-md transition-colors ${active ? 'bg-[#4ade80]/15 text-[#4ade80]' : 'bg-white/5 text-[#999]'}`}>
                          {item.badge}
                        </span>
                      )}
                      {collapsed && item.badge && (
                        <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* XP progress (only when expanded) */}
        {!collapsed && (
          <div className="px-3 py-3 border-t border-white/5 flex-shrink-0">
            <div className="rounded-xl p-3" style={{ background: 'rgba(74,222,128,0.05)', border: '1px solid rgba(74,222,128,0.1)' }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-white">Nível {user.level}</span>
                <span className="text-[10px] text-[#888]">{user.xp}/{user.xpToNext} XP</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${xpProgress}%`, background: 'linear-gradient(90deg, #4ade80, #22c55e)' }}
                />
              </div>
              <p className="text-[10px] text-[#666] mt-1.5">{Math.round(user.xpToNext - user.xp)} XP para o nível {user.level + 1}</p>
            </div>
          </div>
        )}

        {/* User card */}
        <div className="border-t border-white/5 p-3 flex-shrink-0">
          <div className={`flex items-center gap-2.5 ${collapsed ? 'justify-center' : ''}`}>
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover flex-shrink-0 ring-2 ring-white/10"
            />
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-white truncate">{user.name}</p>
                <p className="text-[10px] text-[#666] truncate">Nível {user.level} · {user.plan}</p>
              </div>
            )}
            {!collapsed && (
              <Link
                href="/login"
                className="p-1.5 rounded-md text-[#666] hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Sair"
                title="Sair"
              >
                <LogOut className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

export function DashboardTopbar() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', next);
      document.documentElement.classList.toggle('light', next === 'light');
    }
  };

  return (
    <header
      className="sticky top-0 z-30 h-16 flex items-center justify-between px-6"
      style={{
        background: 'rgba(10,10,11,0.8)',
        backdropFilter: 'blur(20px) saturate(180%)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full transition-transform hover:scale-105"
          style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)' }}
        >
          <Flame className="h-3.5 w-3.5 text-orange-400" />
          <span className="text-[12px] font-semibold text-white">{user.streak} dias</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 transition-transform hover:scale-105">
          <Zap className="h-3.5 w-3.5 text-[#4ade80]" />
          <span className="text-[12px] font-semibold text-white">{user.xp} XP</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-[#888] hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Alternar tema"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        <button
          className="relative p-2 rounded-lg text-[#888] hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Notificações"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse" />
        </button>
        <div className="w-px h-6 bg-white/10 mx-1" />
        <Link href="/dashboard/profile" className="block">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-white/10 hover:ring-[#4ade80]/40 transition-all"
          />
        </Link>
      </div>
    </header>
  );
}
