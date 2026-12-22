import React, { useEffect, useRef } from 'react';
import { useInView } from 'motion/react';
import introWebm from '../assets/intro-vyra.webm';
import introMp4 from '../assets/intro-vyra.mp4';
import introPoster from '../assets/intro-vyra-poster.jpg';

/**
 * Primeira seção do site: vídeo "A Itacard agora é Vyra".
 * Começa do início quando a animação de entrada termina, roda em loop
 * e pausa quando sai da tela. Mudo (exigência dos navegadores para tocar sozinho).
 */
export const IntroVideoSection: React.FC<{ ready: boolean }> = ({ ready }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(sectionRef, { amount: 0.25 });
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
  }, [ready, inView]);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      aria-label="A Itacard agora é Vyra Benefícios"
      className="relative overflow-hidden pt-[72px] sm:pt-20"
      style={{ background: 'linear-gradient(180deg, #0F3E75 0%, #11437D 100%)' }}
    >
      <video
        ref={videoRef}
        className="block mx-auto w-full aspect-video object-contain max-h-[calc(100svh-72px)] sm:max-h-[calc(100svh-80px)]"
        poster={introPoster}
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={introWebm} type="video/webm" />
        <source src={introMp4} type="video/mp4" />
      </video>
    </section>
  );
};
