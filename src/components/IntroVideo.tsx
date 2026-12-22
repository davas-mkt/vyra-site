import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import introWebm from '../assets/intro-vyra.webm';
import introMp4 from '../assets/intro-vyra.mp4';
import introPoster from '../assets/intro-vyra-poster.jpg';
import introVWebm from '../assets/intro-vyra-vertical.webm';
import introVMp4 from '../assets/intro-vyra-vertical.mp4';
import introVPoster from '../assets/intro-vyra-vertical-poster.jpg';

const PORTRAIT = '(max-aspect-ratio: 4/5)';
/** tela em pé (celular): usa a versão vertical do vídeo */
const usePortrait = () => {
  const [portrait, setPortrait] = useState(() => window.matchMedia(PORTRAIT).matches);
  useEffect(() => {
    const mq = window.matchMedia(PORTRAIT);
    const on = () => setPortrait(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return portrait;
};

/**
 * Convite para rolar: o "V" do símbolo da Vyra (dois paralelogramos) vira uma seta,
 * repetida em cascata, com a luz descendo de uma para a outra.
 */
const ScrollCue: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Descer para conhecer a Vyra"
    className="group absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5 px-5 py-2 cursor-pointer rounded-2xl focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white/70"
  >
    <span className="text-[13px] sm:text-sm font-semibold text-[#F5F2EE]/85 group-hover:text-[#F5F2EE] transition-colors whitespace-nowrap">
      Conheça a Vyra
    </span>
    <span className="vyra-cue flex flex-col items-center gap-[3px] sm:gap-1 transition-transform duration-300 group-hover:translate-y-1">
      {[0, 1, 2].map((i) => (
        <svg key={i} viewBox="0 0 40 16" className="w-7 sm:w-8 h-auto" fill="#F5F2EE" aria-hidden="true" style={{ animationDelay: `${i * 0.18}s` }}>
          <path d="M0 0H10L19 16H9Z" />
          <path d="M40 0H30L21 16H31Z" />
        </svg>
      ))}
    </span>
  </button>
);

/**
 * Primeira seção do site: vídeo "A Itacard agora é Vyra".
 * Começa do início quando a animação de entrada termina, roda em loop
 * e pausa quando sai da tela. Mudo (exigência dos navegadores para tocar sozinho).
 */
export const IntroVideoSection: React.FC<{ ready: boolean }> = ({ ready }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(sectionRef, { amount: 0.25 });
  const portrait = usePortrait();
  const started = useRef(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !ready) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (inView) {
      if (!started.current) {
        started.current = true;
        v.currentTime = 0;
      }
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [ready, inView, portrait]);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      aria-label="A Itacard agora é Vyra Benefícios"
      className={`relative overflow-hidden ${portrait ? 'h-[100svh]' : 'pt-[72px] sm:pt-20'}`}
      style={{ background: 'linear-gradient(180deg, #0F3E75 0%, #11437D 100%)' }}
    >
      <video
        ref={videoRef}
        key={portrait ? 'v' : 'h'}
        className={
          portrait
            ? 'absolute inset-0 w-full h-full object-cover'
            : 'block mx-auto w-full aspect-video object-contain max-h-[calc(100svh-72px)] sm:max-h-[calc(100svh-80px)]'
        }
        poster={portrait ? introVPoster : introPoster}
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={portrait ? introVWebm : introWebm} type="video/webm" />
        <source src={portrait ? introVMp4 : introMp4} type="video/mp4" />
      </video>

      <ScrollCue
        onClick={() => sectionRef.current?.nextElementSibling?.scrollIntoView({ behavior: 'smooth' })}
      />
    </section>
  );
};

/**
 * Vídeo de abertura ("A Itacard agora é Vyra"). Toca uma vez ao entrar no site,
 * depois segue para a animação de entrada. Mudo (exigência dos navegadores para tocar sozinho).
 * Se o navegador não tocar o vídeo, pula direto para a animação de entrada.
 */
/** velocidade da abertura em tela cheia (1 = normal) */
const INTRO_SPEED = 1.5;

export const IntroVideo: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const finished = useRef(false);
  // decide uma vez só: girar o celular no meio da abertura não reinicia o vídeo
  const [portrait] = useState(() => window.matchMedia(PORTRAIT).matches);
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
    v.defaultPlaybackRate = INTRO_SPEED;
    v.playbackRate = INTRO_SPEED;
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
        className={`w-full h-full ${portrait ? 'object-cover' : 'object-contain'}`}
        poster={portrait ? introVPoster : introPoster}
        muted
        playsInline
        autoPlay
        preload="auto"
        onPlaying={() => setStarted(true)}
        onLoadedMetadata={(e) => (e.currentTarget.playbackRate = INTRO_SPEED)}
        onEnded={finish}
        onError={finish}
        aria-label="A Itacard agora é Vyra Benefícios"
      >
        <source src={portrait ? introVWebm : introWebm} type="video/webm" />
        <source src={portrait ? introVMp4 : introMp4} type="video/mp4" />
      </video>

      <motion.button
        onClick={finish}
        initial={{ opacity: 0 }}
        animate={{ opacity: started ? 1 : 0 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        className="absolute bottom-6 right-6 sm:bottom-8 sm:right-10 px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-xs sm:text-sm font-semibold text-[#F5F2EE] hover:bg-white/20 transition-colors cursor-pointer"
      >
        Pular
      </motion.button>
    </motion.div>
  );
};
