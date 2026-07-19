'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    text: "Depois de 8 anos tentando manter hábitos com apps diferentes, o Rhythm foi o primeiro que realmente grudou. A IA planeja minha semana e eu só executo.",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    name: "Marina Costa",
    role: "Product Designer · Lumen",
  },
  {
    text: "A consistência anual no heatmap é viciante. Ver os quadrados verdes crescerem me fez não querer quebrar o streak nem nos dias difíceis.",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    name: "Rafael Andrade",
    role: "Engenheiro de Software · Vertex",
  },
  {
    text: "Uso o Rhythm com minha equipe para rotinas de bem-estar. Os relatórios automáticos me economizam horas e a taxa de adesão subiu 60%.",
    image: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    name: "Beatriz Lima",
    role: "Head of People · Cobalt",
  },
  {
    text: "O pomodoro integrado aos hábitos foi genial. Foco e consistência viraram a mesma coisa na minha rotina — não consigo mais voltar.",
    image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    name: "Diego Martins",
    role: "Fundador · Apex Labs",
  },
  {
    text: "Migrei do Notion para o Rhythm e minha rotina finalmente parou de quebrar. Tudo no lugar certo, sem eu precisar montar nada.",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    name: "Camila Rocha",
    role: "Escritora · Monolith",
  },
  {
    text: "Os insights da IA são assustadoramente certeiros. Ela notou que eu falho mais quando durmo tarde — ajustei e minha adesão dobrou.",
    image: "https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    name: "Lucas Ferreira",
    role: "Investidor · Quanta",
  },
  {
    text: "47 dias de streak. Quando comecei achei que não ia durar uma semana. O segredo foi não tentar perfeição — foi tentar consistência.",
    image: "https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    name: "Juliana Reis",
    role: "Médica · Northwind",
  },
  {
    text: "Os desafios em equipe criaram uma cultura de bem-estar real na empresa. Pela primeira vez, bem-estar virou métrica, não slogan.",
    image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    name: "Pedro Vasconcelos",
    role: "CTO · Vertex",
  },
  {
    text: "A biblioteca de hábitos prontos me economizou horas de configuração. Comecei a usar em 2 minutos e já estava com 5 hábitos no primeiro dia.",
    image: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    name: "Sofia Mendes",
    role: "Researcher · Cobalt",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

function TestimonialsColumn(props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) {
  return (
    <div className={props.className}>
      <motion.ul
        animate={{ translateY: '-50%' }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        className="flex flex-col gap-6 pb-6 bg-transparent transition-colors duration-300 list-none m-0 p-0"
      >
        {[0, 1].map((index) => (
          <React.Fragment key={index}>
            {props.testimonials.map(({ text, image, name, role }, i) => (
              <motion.li
                key={`${index}-${i}`}
                aria-hidden={index === 1 ? 'true' : 'false'}
                tabIndex={index === 1 ? -1 : 0}
                whileHover={{
                  scale: 1.03,
                  y: -8,
                  boxShadow:
                    '0 25px 50px -12px rgba(0,0,0,0.4), 0 10px 10px -5px rgba(0,0,0,0.2), 0 0 0 1px rgba(74,222,128,0.15)',
                  transition: { type: 'spring', stiffness: 400, damping: 17 },
                }}
                whileFocus={{
                  scale: 1.03,
                  y: -8,
                  boxShadow:
                    '0 25px 50px -12px rgba(0,0,0,0.4), 0 10px 10px -5px rgba(0,0,0,0.2), 0 0 0 1px rgba(74,222,128,0.15)',
                  transition: { type: 'spring', stiffness: 400, damping: 17 },
                }}
                className="p-8 rounded-3xl border border-white/5 shadow-lg shadow-black/30 max-w-xs w-full transition-all duration-300 cursor-default select-none group focus:outline-none focus:ring-2 focus:ring-[#4ade80]/30"
                style={{ background: 'var(--surface-1)' }}
              >
                <blockquote className="m-0 p-0">
                  <p className="text-[#bbb] leading-relaxed font-normal m-0 transition-colors duration-300 text-[14px]">
                    {text}
                  </p>
                  <footer className="flex items-center gap-3 mt-6">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={`Avatar de ${name}`}
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-white/10 group-hover:ring-[#4ade80]/40 transition-all duration-300 ease-in-out"
                    />
                    <div className="flex flex-col">
                      <cite className="font-semibold not-italic tracking-tight leading-5 text-white transition-colors duration-300 text-[14px]">
                        {name}
                      </cite>
                      <span className="text-[12px] leading-5 tracking-tight text-[#777] mt-0.5 transition-colors duration-300">
                        {role}
                      </span>
                    </div>
                  </footer>
                </blockquote>
              </motion.li>
            ))}
          </React.Fragment>
        ))}
      </motion.ul>
    </div>
  );
}

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative py-28 overflow-hidden"
      style={{ background: 'var(--canvas)' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50, rotate: -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], opacity: { duration: 0.8 } }}
        className="container px-4 z-10 mx-auto max-w-[1200px]"
      >
        <div className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-16">
          <div className="flex justify-center">
            <div className="border border-white/10 py-1 px-4 rounded-full text-[11px] font-semibold tracking-wide uppercase text-[#999] bg-white/5 transition-colors">
              Depoimentos
            </div>
          </div>
          <h2
            id="testimonials-heading"
            className="display-lg text-white mt-6 text-center"
          >
            Quem usa, evolui.
          </h2>
          <p className="text-center mt-5 text-[#999] text-[16px] leading-relaxed max-w-sm">
            Descubra como milhares de pessoas transformaram suas rotinas com o Rhythm.
          </p>
        </div>

        <div
          className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[740px] overflow-hidden"
          role="region"
          aria-label="Depoimentos em rolagem"
        >
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </motion.div>
    </section>
  );
}
