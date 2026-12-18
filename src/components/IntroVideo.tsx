import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import introWebm from '../assets/intro-vyra.webm';
import introMp4 from '../assets/intro-vyra.mp4';
import introPoster from '../assets/intro-vyra-poster.jpg';

/**
 * Vídeo de abertura ("A Itacard agora é Vyra"). Toca uma vez ao entrar no site,
 * depois segue para a animação de entrada. Mudo (exigência dos navegadores para tocar sozinho).
 * Se o navegador não tocar o vídeo, pula direto para a animação de entrada.
 */
export const IntroVideo: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const finished = useRef(false);
  const [started, setStarted] = useState(false);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    onDone();
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    const v = ref.current;
    if (!v) return finish();
    v.play().catch(() => finish());
    // rede lenta ou vídeo travado: não deixa a pessoa presa na abertura
    const guard = setTimeout(() => v.currentTime === 0 && finish(), 4000);
    return () => clearTimeout(guard);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[400] flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0F3E75 0%, #11437D 100%)' }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeOut' } }}
    >
      <video
        ref={ref}
        className="w-full h-full object-contain"
        poster={introPoster}
        muted
        playsInline
        autoPlay
        preload="auto"
        onPlaying={() => setStarted(true)}
        onEnded={finish}
        onError={finish}
        aria-label="A Itacard agora é Vyra Benefícios"
      >
        <source src={introWebm} type="video/webm" />
        <source src={introMp4} type="video/mp4" />
      </video>

      <motion.button
        onClick={finish}
        initial={{ opacity: 0 }}
        animate={{ opacity: started ? 1 : 0 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        className="absolute bottom-6 right-6 sm:bottom-8 sm:right-10 px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-xs sm:text-sm font-semibold text-[#F5F2EE] hover:bg-white/20 transition-colors cursor-pointer"
      >
        Pular
      </motion.button>
    </motion.div>
  );
};
