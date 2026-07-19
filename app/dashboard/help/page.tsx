'use client';

import { HelpCircle, Search, BookOpen, MessageCircle, Mail, Video } from 'lucide-react';
import { PageHeader, Card } from '@/components/dashboard/ui';

const faqs = [
  { q: 'Como criar um novo hábito?', a: 'Vá em Hábitos > Novo hábito. Defina nome, categoria, frequência e horário.' },
  { q: 'Como funciona o streak?', a: 'O streak conta dias consecutivos em que você completa ao menos um hábito. Quebrar um dia reinicia o contador.' },
  { q: 'Posso usar em equipe?', a: 'Sim, nos planos Team e Business você cria desafios e rankings compartilhados.' },
  { q: 'Como a IA gera insights?', a: 'A IA analisa seu padrão de check-ins e horários para detectar gatilhos e sugerir ajustes.' },
  { q: 'Como exportar meus dados?', a: 'Em Configurações > Segurança > Exportar dados. Você recebe um arquivo CSV.' },
];

export default function HelpPage() {
  return (
    <>
      <PageHeader title="Ajuda" subtitle="Encontre respostas e suporte" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[
          { icon: BookOpen, title: 'Documentação', desc: 'Guias completos de uso' },
          { icon: MessageCircle, title: 'Comunidade', desc: 'Tire dúvidas com outros usuários' },
          { icon: Mail, title: 'Suporte', desc: 'Fale com nossa equipe' },
        ].map(c => (
          <Card key={c.title}>
            <c.icon className="h-6 w-6 text-[#4ade80] mb-3" />
            <h3 className="text-[14px] font-semibold text-white mb-1">{c.title}</h3>
            <p className="text-[12px] text-[#666]">{c.desc}</p>
          </Card>
        ))}
      </div>

      <Card title="Perguntas frequentes">
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="p-3 rounded-lg bg-white/[0.02]">
              <h3 className="text-[13px] font-semibold text-white mb-1 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-[#4ade80]" /> {f.q}
              </h3>
              <p className="text-[12px] text-[#999] pl-6">{f.a}</p>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
