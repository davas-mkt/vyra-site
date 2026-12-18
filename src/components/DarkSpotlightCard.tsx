import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { PhysicalCard3D } from './PhysicalCard3D';
import { SplitWords, useSpotlight } from './fx';

export const DarkSpotlightCard: React.FC = () => {
  const [selectedPill, setSelectedPill] = useState<string | null>(null);
  const [mobilePill, setMobilePill] = useState<string>('Alimentação');
  const spot = useSpotlight();
  const wordRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wordRef, offset: ['start end', 'end start'] });
  const wordScale = useTransform(scrollYProgress, [0, 0.5], [0.7, 1]);
  const wordSpacing = useTransform(scrollYProgress, [0, 0.5], ['0.2em', '-0.04em']);

  const orbitingConcepts = [
    { name: 'Alimentação', angle: 'top-4 left-6 sm:left-12', delay: 0.1, d: 'Comer bem todo dia, com liberdade de escolha.' },
    { name: 'Mobilidade', angle: 'top-10 right-6 sm:right-16', delay: 0.2, d: 'Ir e vir sem tirar do próprio bolso.' },
    { name: 'Presente e premiação', angle: 'bottom-28 left-4 sm:left-10', delay: 0.3, d: 'Meta batida vira reconhecimento de verdade.' },
    { name: 'Autonomia', angle: 'bottom-16 right-8 sm:right-20', delay: 0.4, d: 'A pessoa decide onde e como usar.' },
    { name: 'Reconhecimento', angle: 'top-1/2 -left-2 sm:left-4', delay: 0.5, d: 'Um jeito concreto de dizer "a gente vê você".' },
    { name: 'Liberdade', angle: 'top-1/2 -right-2 sm:right-4', delay: 0.6, d: 'Rede ampla para usar onde faz sentido.' },
    { name: 'Cuidado', angle: 'bottom-4 left-1/2 -translate-x-1/2', delay: 0.7, d: 'Bem-estar como parte da rotina.' },
  ];

  return (
    <section
      ref={spot as React.RefObject<HTMLElement>}
      className="relative section-y bg-[#215CA6] text-[#F5F2EE] overflow-hidden select-none grain"
      style={{ background: 'radial-gradient(700px circle at var(--sx, 50%) var(--sy, 40%), rgba(255,255,255,0.16), transparent 55%), linear-gradient(160deg, #2865B0 0%, #215CA6 50%, #1B5299 100%)' }}
    >
      <div className="absolute inset-0 dot-grid-light opacity-50 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="space-y-4 mb-6 max-w-2xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base sm:text-xl font-medium text-[#F5F2EE]/85"
          >
            Parece só um cartão...
          </motion.h3>
          <h2 className="h-section text-[#F5F2EE]">
            <SplitWords text="Até você perceber tudo o que existe dentro dele." delay={0.2} />
          </h2>
        </div>

        <div className="relative w-full max-w-3xl mx-auto min-h-[300px] sm:min-h-[460px] flex items-center justify-center my-6 sm:my-10">
          {/* órbitas */}
          <motion.div
            className="absolute w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] rounded-full border border-dashed border-white/25"
            animate={{ rotate: 360 }}
            transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute w-[204px] h-[204px] sm:w-[300px] sm:h-[300px] rounded-full border border-white/15"
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          >
            <span className="absolute -top-1 left-1/2 w-2 h-2 rounded-full bg-white" />
          </motion.div>

          {orbitingConcepts.map((pill, i) => {
            const on = selectedPill === pill.name;
            // o card abre para baixo a partir do próprio rótulo; à direita ele cresce para a esquerda
            const align = pill.angle.includes('left-1/2') ? 'left-1/2 -translate-x-1/2' : pill.angle.includes('right') ? 'right-0' : 'left-0';
            return (
              <motion.div
                key={pill.name}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 200, damping: 14, delay: pill.delay }}
                className={`absolute hidden sm:block ${pill.angle} ${on ? 'z-40' : 'z-20'}`}
              >
                {/* ocupa o lugar do rótulo fechado, para a posição não mudar */}
                <div aria-hidden className="invisible px-4 py-2 text-xs sm:text-sm font-semibold flex items-center gap-1.5 border">
                  <span className="w-1.5 h-1.5" />
                  <span>{pill.name}</span>
                </div>
                <motion.div
                  animate={{ y: on ? 0 : [0, i % 2 ? 6 : -6, 0] }}
                  transition={on ? { duration: 0.3, ease: 'easeOut' } : { duration: 4 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                  className={`absolute top-0 ${align}`}
                >
                  <motion.button
                    onMouseEnter={() => setSelectedPill(pill.name)}
                    onMouseLeave={() => setSelectedPill((cur) => (cur === pill.name ? null : cur))}
                    onClick={() => setSelectedPill(on ? null : pill.name)}
                    initial={false}
                    animate={{ width: on ? 248 : 'auto', borderRadius: on ? 20 : 999 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className={`block text-left px-4 py-2 backdrop-blur-md border shadow-lg cursor-pointer overflow-hidden text-[#F5F2EE] transition-colors duration-300 ${
                      on ? 'bg-white/[0.14] border-white/40' : 'bg-white/10 hover:bg-white/20 border-white/25'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap">
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      {pill.name}
                    </span>
                    <motion.span
                      initial={false}
                      animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }}
                      transition={{ height: { duration: 0.34, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: on ? 0.28 : 0.12, delay: on ? 0.08 : 0 } }}
                      className={`block overflow-hidden ${on ? 'w-[214px]' : 'w-0'}`}
                    >
                      <span className="block w-[214px] text-[13px] leading-snug font-medium text-[#F5F2EE]/85 pt-1.5 pb-1">{pill.d}</span>
                    </motion.span>
                  </motion.button>
                </motion.div>
              </motion.div>
            );
          })}

          <motion.div
            animate={{ y: [0, -14, 0], rotateY: [0, 8, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10"
          >
            <PhysicalCard3D type="multicredito" size="sm" interactive flippable className="!w-[132px] sm:!w-[176px]" />
          </motion.div>


          <div className="absolute bottom-10 w-56 h-10 bg-black/25 rounded-full blur-2xl pointer-events-none" />
        </div>

        {/* celular: etiquetas lado a lado e a explicação logo abaixo */}
        <div className="sm:hidden -mt-2">
          <div className="flex flex-wrap justify-center gap-2">
            {orbitingConcepts.map((pill, i) => {
              const on = mobilePill === pill.name;
              return (
                <motion.button
                  key={pill.name}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.05 * i }}
                  onClick={() => setMobilePill(pill.name)}
                  aria-pressed={on}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-[13px] font-semibold backdrop-blur-md transition-colors duration-300 ${
                    on ? 'bg-[#F5F2EE] text-[#215CA6] border-[#F5F2EE]' : 'bg-white/10 text-[#F5F2EE] border-white/25'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${on ? 'bg-[#215CA6]' : 'bg-white'}`} />
                  {pill.name}
                </motion.button>
              );
            })}
          </div>
          <div className="mt-4 mx-auto max-w-[320px] min-h-[64px] rounded-[20px] border border-white/40 bg-white/[0.14] backdrop-blur-md px-5 py-4 text-left">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={mobilePill}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="text-[15px] leading-snug font-medium text-[#F5F2EE]/90"
              >
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#F5F2EE]/60 mb-1">{mobilePill}</span>
                {orbitingConcepts.find((c) => c.name === mobilePill)?.d}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div ref={wordRef} className="mt-8 sm:mt-10">
          <p className="text-[#F5F2EE]/85 text-base sm:text-lg max-w-md mx-auto">Tudo isso em cada cartão Vyra.</p>
        </div>
      </div>
    </section>
  );
};
