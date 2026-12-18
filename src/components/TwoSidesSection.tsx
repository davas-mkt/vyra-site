import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { VyraSymbol, CardShape } from './BrandLogos';
import { SplitWords, Magnetic, DrawnCardShape, useSpotlight } from './fx';

interface TwoSidesProps {
  onOpenForm: () => void;
}

export const TwoSidesSection: React.FC<TwoSidesProps> = ({ onOpenForm }) => {
  const spot = useSpotlight();

  const companyPoints = [
    'Benefício sem burocracia',
    'Organização fiscal',
    'Isenção de encargos (PAT)',
    'Experiência que atrai e retém talentos',
    'Suporte com atendentes reais',
    'Solução flexível',
  ];

  const peoplePoints = [
    'Liberdade para escolher onde usar',
    'Passou na maquininha, pronto',
    'Rede de estabelecimentos parceiros',
    'Reconhecimento todo mês',
    'Saldo fácil de acompanhar',
    'Valorização que se sente no bolso',
  ];

  const Column: React.FC<{ side: 'empresa' | 'pessoas' }> = ({ side }) => {
    const isEmpresa = side === 'empresa';
    const points = isEmpresa ? companyPoints : peoplePoints;
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, delay: isEmpresa ? 0.1 : 0.25, ease: [0.2, 0.9, 0.2, 1] }}
        className="group relative rounded-[28px] p-6 sm:p-8 transition-colors duration-500 hover:bg-white/[0.04]"
      >

        <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight mb-2 [text-wrap:balance]">
          {isEmpresa ? 'Ser uma empresa melhor pode ser mais simples do que parece.' : (
            <>
              Receber um benefício é receber uma mensagem: <span className="text-[#D4E3F3]">“você tem valor aqui.”</span>
            </>
          )}
        </h3>

        <div className="space-y-3 pt-5 mt-5 border-t border-white/10">
          {points.map((pt, i) => (
            <motion.div
              key={pt}
              initial={{ opacity: 0, x: isEmpresa ? -12 : 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.07 }}
              className="group/item flex items-start gap-3 text-sm sm:text-[15px] text-white/90"
            >
              <motion.span
                initial={{ scale: 0, rotate: -61, opacity: 0 }}
                whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 380, damping: 15, delay: 0.35 + i * 0.07 }}
                className="shrink-0 mt-[5px] w-[19px] h-[14px] inline-block"
              >
                <motion.span
                  className="block w-full h-full"
                  whileHover={{ x: 3, rotate: -6 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                >
                  <CardShape
                    className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.18)] transition-transform duration-300 group-hover/item:translate-x-[3px]"
                    color={isEmpresa ? '#F5F2EE' : '#B0CBE8'}
                  />
                </motion.span>
              </motion.span>
              <span className="font-medium">{pt}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  };

  return (
    <section id="empresas" className="section-y bg-[#F5F2EE] text-[#17241F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={spot as React.RefObject<HTMLDivElement>}
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
          className="relative bg-[#215CA6] text-white rounded-[40px] border border-white/15 shadow-[0_60px_120px_-50px_rgba(33,92,166,0.8)] overflow-hidden grain"
          style={{
            backgroundImage:
              'radial-gradient(560px circle at var(--sx, 50%) var(--sy, 0%), rgba(255,255,255,0.14), transparent 60%), linear-gradient(160deg, #2865B0 0%, #215CA6 50%, #1B5299 100%)',
          }}
        >
          {/* grafismo Linha nos cantos */}
          <div className="absolute -right-10 -top-16 w-[300px] opacity-30 pointer-events-none" aria-hidden>
            <DrawnCardShape color="#B0CBE8" strokeWidth={1} />
          </div>
          <div className="absolute -left-16 bottom-24 w-[200px] opacity-20 pointer-events-none" aria-hidden>
            <DrawnCardShape color="#F5F2EE" strokeWidth={1} delay={0.5} />
          </div>

          {/* título */}
          <div className="relative text-center max-w-3xl mx-auto px-6 pt-16 sm:pt-20">
            <h2 className="h-section text-white max-w-[640px] mx-auto">
              <SplitWords text="O equilíbrio perfeito entre gestão e cuidado." />
            </h2>
          </div>

          {/* os dois lados dentro do mesmo retângulo */}
          <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-2 lg:gap-4 px-3 sm:px-6 lg:px-10 pt-10 pb-6">
            <Column side="empresa" />
            <div className="hidden lg:flex flex-col items-center py-8">
              <motion.div
                className="w-px flex-1 bg-gradient-to-b from-transparent via-white/20 to-transparent origin-top"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
              />
              <motion.div
                initial={{ rotate: -61, scale: 0 }}
                whileInView={{ rotate: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 160, damping: 12, delay: 0.5 }}
                className="my-4 p-3 rounded-2xl bg-white/10 border border-white/20"
              >
                <VyraSymbol className="w-8 h-7" color="papel" hoverSpread />
              </motion.div>
              <motion.div
                className="w-px flex-1 bg-gradient-to-b from-transparent via-white/20 to-transparent origin-bottom"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>
            <div className="lg:hidden h-px mx-6 bg-white/10" />
            <Column side="pessoas" />
          </div>

          {/* CTA */}
          <div className="relative flex justify-center px-6 pt-4 pb-14 sm:pb-16">
            <Magnetic strength={0.2}>
              <button
                onClick={onOpenForm}
                className="shine relative px-7 py-3.5 rounded-full text-[15px] font-bold bg-[#F5F2EE] text-[#215CA6] hover:bg-white transition-colors flex items-center gap-2 cursor-pointer group shadow-[0_14px_30px_-12px_rgba(0,0,0,0.4)]"
              >
                <span>Levar para minha empresa</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
