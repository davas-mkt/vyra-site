import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SplitWords } from './fx';
import { VyraSymbol, CardShape } from './BrandLogos';

export const NarrativeScroll: React.FC = () => {
  const [activeWordIndex, setActiveWordIndex] = useState(0);

  const words = [
    { text: 'Cuidado.', desc: 'Garantir que as necessidades básicas e o bem-estar da sua equipe estão sempre em primeiro lugar.' },
    { text: 'Liberdade.', desc: 'O poder de escolher onde, quando e como desfrutar do fruto do próprio trabalho.' },
    { text: 'Autonomia.', desc: 'Dar às pessoas o protagonismo sobre suas próprias decisões de alimentação e estilo de vida.' },
    { text: 'Reconhecimento.', desc: 'Comprovar com atitudes práticas e mensais que a dedicação diária é verdadeiramente vista.' },
    { text: 'Praticidade.', desc: 'Zero complicação com recibos ou processos arcaicos: tudo na palma da mão.' },
    { text: 'Pertencimento.', desc: 'Construir um ambiente onde cada colaborador se sente parte essencial da jornada.' },
  ];

  return (
    <section className="relative section-y bg-[#F5F2EE] text-[#17241F] overflow-hidden border-b border-[#17241F]/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="head-block">
          <h2 className="h-section text-[#17241F]">
            <SplitWords text="Benefício parece uma palavra pequena." />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lead"
          >
            Até você perceber tudo o que cabe dentro dela:
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {words.map((item, idx) => {
            const on = activeWordIndex === idx;
            return (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.1, ease: [0.2, 0.9, 0.2, 1] }}
                onMouseEnter={() => setActiveWordIndex(idx)}
                onClick={() => setActiveWordIndex(idx)}
                className="relative p-8 rounded-3xl cursor-pointer overflow-hidden"
              >
                {on && (
                  <motion.div
                    layoutId="narrative-active"
                    className="absolute inset-0 rounded-3xl bg-white shadow-[0_30px_60px_-30px_rgba(23,36,31,0.35)] border border-[#215CA6]/30"
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  />
                )}
                {!on && <div className="absolute inset-0 rounded-3xl bg-[#FAF8F5] border border-[#17241F]/6" />}
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-support font-semibold text-[#215CA6] tabular-nums"><CardShape className="w-[13px] h-[10px]" color="currentColor" />0{idx + 1}</span>
                    <motion.span
                      animate={{ rotate: on ? 0 : -61, scale: on ? 1 : 0.7, opacity: on ? 1 : 0.35 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                    >
                      <VyraSymbol className="w-6 h-5" color={on ? 'azul' : 'floresta'} />
                    </motion.span>
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#17241F] mb-3 tracking-tight">
                    {item.text.split('').map((ch, i) => (
                      <motion.span
                        key={i}
                        className="inline-block"
                        animate={on ? { y: [0, -6, 0], color: ['#17241F', '#215CA6', '#17241F'] } : { y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.025 }}
                      >
                        {ch}
                      </motion.span>
                    ))}
                  </h3>
                  <p className="text-[#4C5A54] text-sm sm:text-base leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
