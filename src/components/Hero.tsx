import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll, useInView } from 'motion/react';
import { CardStack3D } from './CardStack3D';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import { Magnetic, SplitWords, DrawnCardShape } from './fx';
import { CardShape } from './BrandLogos';

interface HeroProps {
  ready?: boolean;
  onOpenForm?: () => void;
  onOpenLeadForm?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ ready: siteReady = true, onOpenForm, onOpenLeadForm }) => {
  const handleOpenForm = onOpenForm || onOpenLeadForm || (() => {});
  const ref = useRef<HTMLElement>(null);
  // agora é a 2ª seção (depois do vídeo): as animações de entrada rodam quando ela aparece na tela
  const heroInView = useInView(ref, { once: true, amount: 0.3 });
  const ready = siteReady && heroInView;

  // parallax do mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 18 });
  const smy = useSpring(my, { stiffness: 60, damping: 18 });
  const layer1x = useTransform(smx, (v) => v * 30);
  const layer1y = useTransform(smy, (v) => v * 20);
  const layer2x = useTransform(smx, (v) => v * -18);
  const layer2y = useTransform(smy, (v) => v * -12);
  const glowX = useTransform(smx, (v) => v * 260);
  const glowY = useTransform(smy, (v) => v * 160);

  // scroll: conteúdo sobe e esmaece
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentO = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  // segmentos (substitui logos de terceiros do protótipo)
  const segments = ['Indústria', 'Varejo', 'Saúde', 'Logística', 'Construção', 'Serviços', 'Agro', 'Educação', 'Comércio local'];

  const start = ready ? 0 : 99;

  return (
    <section
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      className="relative min-h-[92vh] lg:min-h-screen bg-[#215CA6] text-[#F5F2EE] pt-28 sm:pt-36 lg:pt-40 pb-10 sm:pb-14 overflow-hidden flex flex-col justify-between grain"
    >
      {/* luz azul que acompanha o mouse */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(160deg, #2865B0 0%, #215CA6 50%, #1B5299 100%)' }} />
      {/* luz suave que acompanha o mouse: só move (transform), não redesenha a tela */}
      <motion.div
        className="absolute left-1/2 top-[40%] w-[1100px] h-[1100px] -ml-[550px] -mt-[550px] rounded-full pointer-events-none will-change-transform"
        style={{ x: glowX, y: glowY, background: 'radial-gradient(closest-side, rgba(255,255,255,0.14), transparent)' }}
      />
      <div className="absolute inset-0 dot-grid-light opacity-70 pointer-events-none" />

      {/* grafismo Linha em camadas */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ x: layer1x, y: layer1y }} aria-hidden>
        <div className="absolute right-[2%] top-[14%] w-[44vw] max-w-[640px] opacity-[0.1]">
          {ready && <DrawnCardShape color="#B0CBE8" strokeWidth={1} delay={0.2} />}
        </div>
        <div className="absolute left-[3%] bottom-[6%] w-[16vw] max-w-[220px] opacity-[0.06]">
          {ready && <DrawnCardShape color="#B0CBE8" strokeWidth={1} delay={0.6} />}
        </div>
      </motion.div>
      <motion.div className="absolute inset-0 pointer-events-none" style={{ x: layer2x, y: layer2y }} aria-hidden>
        <div className="absolute right-[6%] bottom-[8%] w-[22vw] max-w-[300px] opacity-[0.07]">
          <CardShape color="#F5F2EE" className="w-full h-auto" />
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-16 lg:gap-20 xl:gap-24 items-center">
          <motion.div style={{ y: contentY, opacity: contentO }} className="lg:col-span-6 space-y-7 sm:space-y-9 text-left px-2 sm:px-4 lg:pl-16 xl:pl-24 lg:pr-2">
            <h1 className="font-display text-[34px] sm:text-5xl md:text-[50px] xl:text-[54px] font-bold tracking-tight leading-[1.1] text-[#F5F2EE] [text-wrap:balance]">
              {ready && <SplitWords text="Empresas crescem quando pessoas se sentem" immediate delay={0.15 + start} />}{' '}
              {ready && <SplitWords text="valorizadas." immediate delay={0.6} wordClassName="whitespace-nowrap" />}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="text-base sm:text-lg md:text-xl text-[#F5F2EE]/75 font-medium max-w-xl leading-relaxed"
            >
              Benefícios que ajudam sua empresa a cuidar de quem faz ela crescer todos os dias.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              className="space-y-8 pt-3"
            >
              <div>
                <Magnetic strength={0.18}>
                  <button
                    onClick={handleOpenForm}
                    className="group shine inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F5F2EE] text-[#215CA6] text-[15px] font-bold shadow-[0_14px_30px_-12px_rgba(0,0,0,0.4)] hover:bg-white transition-colors cursor-pointer"
                  >
                    <span>Quero valorizar minha equipe</span>
                    <span className="relative w-4 h-4 overflow-hidden">
                      <ArrowRight className="absolute inset-0 w-4 h-4 transition-transform duration-300 group-hover:translate-x-5" />
                      <ArrowRight className="absolute inset-0 w-4 h-4 -translate-x-5 transition-transform duration-300 group-hover:translate-x-0" />
                    </span>
                  </button>
                </Magnetic>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={ready ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.15 }}
                className="flex items-center gap-2 text-sm text-[#F5F2EE]/80 font-medium pt-7 border-t border-white/10"
              >
                <HeartHandshake className="w-4 h-4 text-[#B0CBE8] shrink-0" />
                Melhor para o colaborador, extraordinário para a empresa
              </motion.p>
            </motion.div>
          </motion.div>

          <motion.div style={{ y: cardsY }} className="order-first lg:order-last lg:col-span-6 flex flex-col items-center justify-center relative lg:py-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 1.1, delay: 0.3, ease: [0.2, 0.9, 0.2, 1] }}
              className="w-full flex justify-center relative"
            >
              <CardStack3D ready={ready} />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.4 }}
        className="mt-14 sm:mt-28 pt-7 border-t border-[#F5F2EE]/10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 overflow-hidden">
          <p className="font-medium text-xs sm:text-sm text-[#F5F2EE]/70 shrink-0">Benefícios para empresas de todos os portes e setores:</p>
          <div className="relative w-full md:max-w-2xl overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="flex items-center gap-8 sm:gap-10 w-max font-display text-sm text-[#F5F2EE]/80"
            >
              {[...segments, ...segments].map((s, idx) => (
                <span key={`${s}-${idx}`} className="flex items-center gap-8 sm:gap-10 font-semibold whitespace-nowrap">
                  {s}
                  <CardShape className="w-3 h-2.5" color="#B0CBE8" />
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
