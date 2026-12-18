import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MessageSquare, Sliders, CreditCard, Sparkles, ArrowRight, UserCheck } from 'lucide-react';
import { Eyebrow, Magnetic, SplitWords, TiltSurface } from './fx';

interface HowItWorksProps {
  onOpenForm: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onOpenForm }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const steps = [
    { step: '01', title: 'Você conversa com a gente.', desc: 'Entendemos a realidade da sua empresa, a quantidade de colaboradores e o que você gostaria de oferecer.', icon: MessageSquare },
    { step: '02', title: 'Escolhemos juntos.', desc: 'Encontramos o mix certo de benefícios (alimentação, mobilidade, premiação) que faz sentido para seu orçamento.', icon: Sliders },
    { step: '03', title: 'Sua equipe recebe.', desc: 'Os cartões chegam com rapidez e cada pessoa passa a contar com seus benefícios no mesmo instante.', icon: CreditCard },
    { step: '04', title: 'Todo mundo sente a diferença.', desc: 'Sua empresa organiza melhor a rotina financeira. Sua equipe percebe o cuidado e a valorização no dia a dia.', icon: Sparkles },
  ];

  return (
    <section className="section-y bg-[#FAF8F5] text-[#17241F] relative overflow-hidden border-b border-[#17241F]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="head-block">
          <Eyebrow>Como funciona</Eyebrow>
          <h2 className="h-section text-[#17241F]">
            <SplitWords text="Começar é mais simples do que você imagina." />
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="lead"
          >
            Um processo desenhado para poupar o tempo do empresário e encantar quem recebe.
          </motion.p>
        </div>

        <div ref={ref} className="relative mb-16">
          {/* trilho que se preenche com o scroll */}
          <div className="hidden lg:block absolute top-[46px] left-[12%] right-[12%] h-[2px] bg-[#17241F]/8 rounded-full overflow-hidden">
            <motion.div className="h-full bg-[#215CA6] origin-left" style={{ scaleX: lineScale }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 40, rotate: idx % 2 ? 1.5 : -1.5 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: idx * 0.12, ease: [0.2, 0.9, 0.2, 1] }}
                >
                  <TiltSurface className="h-full rounded-3xl" max={5}>
                    <div className="h-full bg-[#F5F2EE] rounded-3xl p-8 border border-[#17241F]/8 flex flex-col justify-between hover:shadow-[0_30px_60px_-30px_rgba(23,36,31,0.35)] hover:border-[#215CA6]/30 transition-all duration-500 group">
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <span className="font-display text-4xl font-bold text-[#215CA6] tabular-nums">{item.step}</span>
                          <div className="relative p-3 bg-white rounded-2xl shadow-xs group-hover:-rotate-6 group-hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(.2,.9,.2,1.4)]">
                            <Icon className="w-6 h-6 text-[#215CA6]" />
                            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#B0CBE8] scale-0 group-hover:scale-100 transition-transform duration-300 delay-100" />
                          </div>
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#17241F] mb-3">{item.title}</h3>
                        <p className="text-[#4C5A54] text-sm leading-relaxed">{item.desc}</p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-[#17241F]/8 flex items-center justify-between text-xs font-semibold text-[#215CA6]">
                        <span>Etapa {idx + 1} de 4</span>
                        <div className="flex gap-1">
                          {[0, 1, 2, 3].map((d) => (
                            <span
                              key={d}
                              className={`h-1.5 rounded-full skew-x-[-29deg] transition-all duration-500 ${d <= idx ? 'bg-[#215CA6] w-4' : 'bg-[#17241F]/10 w-2'}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </TiltSurface>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center space-y-3">
          <Magnetic>
            <button
              onClick={onOpenForm}
              className="shine px-10 py-4 rounded-full text-base sm:text-lg font-bold bg-[#215CA6] text-[#F5F2EE] hover:bg-[#184A88] transition-colors shadow-[0_18px_40px_-14px_rgba(33,92,166,0.7)] flex items-center gap-3 cursor-pointer group"
            >
              <span>Quero começar</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </Magnetic>
          <p className="text-sm font-semibold text-[#17241F] flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-[#215CA6]" />
            <span>Fale com uma pessoa de verdade.</span>
          </p>
        </div>
      </div>
    </section>
  );
};
