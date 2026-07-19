'use client';

import { ScrollReveal } from '@/components/landing/scroll-reveal';

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <ScrollReveal className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8" translateY={12} blur={false}>
      <div>
        <h1 className="text-2xl md:text-3xl font-medium text-white tracking-tight" style={{ letterSpacing: '-0.02em' }}>
          {title}
        </h1>
        {subtitle && <p className="text-[14px] text-[#999] mt-1">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </ScrollReveal>
  );
}

export function KpiCard({
  icon: Icon,
  label,
  value,
  sub,
  color = '#4ade80',
}: {
  icon: any;
  label: string;
  value: string;
  sub?: string;
  color?: string;
}) {
  return (
    <div className="dash-card rounded-2xl p-5 border border-white/5" style={{ background: 'var(--surface-1)' }}>
      <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
        style={{ background: `${color}1a`, border: `1px solid ${color}33` }}
      >
        <Icon className="h-4 w-4" style={{ color }} />
      </div>
      <p className="text-[11px] text-[#777] mb-1">{label}</p>
      <div className="flex items-baseline gap-1.5">
        <span className="text-2xl font-semibold text-white tracking-tight">{value}</span>
        {sub && <span className="text-[11px] text-[#666]">{sub}</span>}
      </div>
    </div>
  );
}

export function Card({
  children,
  className = '',
  title,
  subtitle,
  action,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className={`dash-card rounded-2xl p-5 border border-white/5 ${className}`} style={{ background: 'var(--surface-1)' }}>
      {(title || action) && (
        <div className="flex items-center justify-between mb-4">
          <div>
            {title && <h3 className="text-[14px] font-semibold text-white">{title}</h3>}
            {subtitle && <p className="text-[11px] text-[#666] mt-0.5">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function Progress({ value, color = '#4ade80' }: { value: number; color?: string }) {
  return (
    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: `${value}%`, background: `linear-gradient(90deg, ${color}, ${color}aa)` }}
      />
    </div>
  );
}
