'use client';

import { ScrollReveal } from './scroll-reveal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    q: 'O Rhythm é gratuito?',
    a: 'Sim. O plano gratuito inclui hábitos ilimitados, check-in diário, calendário e estatísticas básicas — para sempre, sem cartão de crédito. Planos pagos liberam IA, relatórios avançados e desafios em equipe.',
  },
  {
    q: 'Como funciona a inteligência artificial?',
    a: 'A IA analisa seu padrão de check-ins, horários e taxa de adesão para sugerir hábitos, organizar rotinas, planejar sua semana e gerar resumos automáticos. Ela aprende com o tempo e fica mais precisa conforme você usa.',
  },
  {
    q: 'Funciona offline?',
    a: 'Sim. Você pode fazer check-ins offline e o Rhythm sincroniza automaticamente quando a conexão volta. Seus dados ficam sempre disponíveis no app.',
  },
  {
    q: 'Posso usar em equipe?',
    a: 'Sim. Os planos Team e Business permitem criar desafios compartilhados, ranking interno e relatórios de bem-estar para times — ideal para empresas focadas em cultura de consistência.',
  },
  {
    q: 'Meus dados estão seguros?',
    a: 'Totalmente. Usamos criptografia ponta a ponta, autenticação segura e nunca vendemos seus dados. Você pode exportar ou apagar tudo a qualquer momento.',
  },
  {
    q: 'Tem app mobile?',
    a: 'O Rhythm funciona em qualquer navegador (PWA instalável). Os apps nativos para iOS e Android chegam em breve — quem criar a conta agora recebe 3 meses do plano Pro grátis no lançamento.',
  },
  {
    q: 'Posso migrar de outro app?',
    a: 'Sim. Importamos hábitos e histórico dos principais apps (Notion, Habitica, Loop, Strides) via CSV. Em poucos cliques sua rotura já está dentro do Rhythm.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-28" style={{ background: 'var(--canvas)' }}>
      <div className="mx-auto max-w-[820px] px-6">
        <ScrollReveal className="text-center mb-14">
          <p className="caption text-[#4ade80] tracking-wider uppercase mb-4">
            FAQ
          </p>
          <h2 className="display-lg text-white mb-5">
            Perguntas frequentes.
          </h2>
        </ScrollReveal>

        <ScrollReveal>
          <Accordion type="single" collapsible className="flex flex-col gap-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-xl px-6 border border-white/5 data-[state=open]:border-[#4ade80]/20 transition-colors"
                style={{ background: 'var(--surface-1)' }}
              >
                <AccordionTrigger className="text-left text-[15px] font-medium text-white hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[14px] text-[#999] leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  );
}
