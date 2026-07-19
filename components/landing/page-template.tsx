'use client';

import { ScrollReveal } from '@/components/landing/scroll-reveal';
import { Navbar } from '@/components/landing/navbar';
import { Footer } from '@/components/landing/footer';
import { Check, ArrowRight, type LucideIcon } from 'lucide-react';

type Feature = { icon: LucideIcon; title: string; desc: string };

type PageTemplateProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  features?: Feature[];
  children?: React.ReactNode;
  cta?: { primary: string; secondary?: string };
};

export function PageTemplate({ eyebrow, title, subtitle, features, children, cta }: PageTemplateProps) {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20" style={{ background: 'var(--canvas)' }}>
        <div className="mx-auto max-w-[1000px] px-6">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="caption text-[#4ade80] tracking-wider uppercase mb-4">{eyebrow}</p>
            <h1 className="display-lg text-white mb-5">{title}</h1>
            <p className="body-lg text-[#999]">{subtitle}</p>
          </ScrollReveal>

          {features && features.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-14">
              {features.map((f, i) => (
                <ScrollReveal key={f.title} delay={i * 100}>
                  <div className="dash-card rounded-2xl p-6 border border-white/5 h-full" style={{ background: 'var(--surface-1)' }}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                      style={{ background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.2)' }}>
                      <f.icon className="h-5 w-5 text-[#4ade80]" />
                    </div>
                    <h3 className="text-[15px] font-semibold text-white mb-1.5">{f.title}</h3>
                    <p className="text-[13px] text-[#999] leading-relaxed">{f.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}

          {children}

          {cta && (
            <ScrollReveal className="text-center mt-16">
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
                <a href="/login" className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-medium text-black transition-transform hover:scale-[1.04]"
                  style={{ background: 'linear-gradient(180deg, #ffffff, #e5e5e5)', boxShadow: '0 1px 0 rgba(255,255,255,0.4) inset' }}>
                  {cta.primary}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                {cta.secondary && (
                  <a href="/pricing" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-medium text-white border border-white/15 bg-white/5 hover:bg-white/10 transition-colors">
                    {cta.secondary}
                  </a>
                )}
              </div>
            </ScrollReveal>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export function InfoCard({ title, desc, items }: { title: string; desc: string; items: string[] }) {
  return (
    <ScrollReveal>
      <div className="dash-card rounded-2xl p-7 border border-white/5 mb-5" style={{ background: 'var(--surface-1)' }}>
        <h3 className="headline text-white mb-2">{title}</h3>
        <p className="body-text text-[#999] mb-4">{desc}</p>
        <ul className="space-y-2">
          {items.map((it) => (
            <li key={it} className="flex items-start gap-2 text-[13px] text-[#aaa]">
              <Check className="h-4 w-4 text-[#4ade80] flex-shrink-0 mt-0.5" />
              {it}
            </li>
          ))}
        </ul>
      </div>
    </ScrollReveal>
  );
}
