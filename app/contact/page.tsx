'use client';

import { useState } from 'react';
import { PageTemplate } from '@/components/landing/page-template';
import { Mail, MessageCircle, MapPin, Send } from 'lucide-react';
import { ScrollReveal } from '@/components/landing/scroll-reveal';

export default function ContactRoute() {
  const [sent, setSent] = useState(false);

  return (
    <PageTemplate
      eyebrow="Contato"
      title="Vamos conversar."
      subtitle="Dúvidas, parcerias, suporte ou só um oi — estamos aqui para ajudar."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {[
          { icon: Mail, title: 'E-mail', value: 'hello@rhythm.app', sub: 'Resposta em até 24h' },
          { icon: MessageCircle, title: 'Comunidade', value: 'discord.gg/rhythm', sub: 'Suporte pela comunidade' },
          { icon: MapPin, title: 'Endereço', value: 'São Paulo, Brasil', sub: 'Remoto primeiro' },
        ].map((c) => (
          <ScrollReveal key={c.title}>
            <div className="dash-card rounded-2xl p-6 border border-white/5 h-full" style={{ background: 'var(--surface-1)' }}>
              <c.icon className="h-5 w-5 text-[#4ade80] mb-3" />
              <h3 className="text-[14px] font-semibold text-white mb-1">{c.title}</h3>
              <p className="text-[13px] text-white">{c.value}</p>
              <p className="text-[11px] text-[#666] mt-0.5">{c.sub}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <div className="dash-card rounded-2xl p-8 border border-white/5" style={{ background: 'var(--surface-1)' }}>
          {sent ? (
            <div className="text-center py-10">
              <div className="w-14 h-14 rounded-full bg-[#4ade80]/15 flex items-center justify-center mx-auto mb-4">
                <Send className="h-6 w-6 text-[#4ade80]" />
              </div>
              <h3 className="text-[16px] font-semibold text-white mb-1">Mensagem enviada!</h3>
              <p className="text-[13px] text-[#999]">Respondemos em até 24h.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] text-[#999] mb-1.5 block">Nome</label>
                  <input required type="text" placeholder="Seu nome" className="w-full px-3 py-2.5 rounded-xl text-[13px] text-white placeholder-[#555] bg-white/5 border border-white/5 focus:border-[#4ade80]/30 focus:outline-none" />
                </div>
                <div>
                  <label className="text-[12px] text-[#999] mb-1.5 block">E-mail</label>
                  <input required type="email" placeholder="seu@email.com" className="w-full px-3 py-2.5 rounded-xl text-[13px] text-white placeholder-[#555] bg-white/5 border border-white/5 focus:border-[#4ade80]/30 focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="text-[12px] text-[#999] mb-1.5 block">Assunto</label>
                <input required type="text" placeholder="Como podemos ajudar?" className="w-full px-3 py-2.5 rounded-xl text-[13px] text-white placeholder-[#555] bg-white/5 border border-white/5 focus:border-[#4ade80]/30 focus:outline-none" />
              </div>
              <div>
                <label className="text-[12px] text-[#999] mb-1.5 block">Mensagem</label>
                <textarea required rows={4} placeholder="Escreva sua mensagem..." className="w-full px-3 py-2.5 rounded-xl text-[13px] text-white placeholder-[#555] bg-white/5 border border-white/5 focus:border-[#4ade80]/30 focus:outline-none resize-none" />
              </div>
              <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-medium text-black transition-transform hover:scale-105"
                style={{ background: 'linear-gradient(180deg, #ffffff, #e5e5e5)' }}>
                Enviar mensagem <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          )}
        </div>
      </ScrollReveal>
    </PageTemplate>
  );
}
