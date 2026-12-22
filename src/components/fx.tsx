import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useInView,
  animate,
  AnimatePresence,
  useReducedMotion,
  MotionValue,
} from 'motion/react';
import { VyraSymbol, VyraWordmark, CardShape } from './BrandLogos';
import { CARD_SHAPE } from '../data/vyraPaths';

const EASE = [0.2, 0.9, 0.2, 1] as const;

/* ---------------------------------------------------------------- Reveal */
export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'span' | 'li';
}> = ({ children, delay = 0, y = 28, className = '', as = 'div' }) => {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
};

/* ------------------------------------------------- Texto palavra por palavra */
export const SplitWords: React.FC<{
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  highlight?: Record<string, string>; // palavra -> classes extras
  immediate?: boolean;
}> = ({ text, className = '', wordClassName = '', delay = 0, stagger = 0.055, highlight = {}, immediate = false }) => {
  const words = text.split(' ');
  const anim = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '-40px' } };
  return (
    <motion.span className={className} initial="hidden" {...anim} aria-label={text}>
      {words.map((w, i) => (
        <React.Fragment key={i}><span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]" aria-hidden>
          <motion.span
            className={`inline-block ${wordClassName} ${highlight[w] || ''}`}
            variants={{
              hidden: { y: '110%', rotate: 4 },
              show: { y: '0%', rotate: 0, transition: { duration: 0.75, ease: EASE, delay: delay + i * stagger } },
            }}
          >
            {w}
          </motion.span>
        </span>{i < words.length - 1 && ' '}</React.Fragment>
      ))}
    </motion.span>
  );
};

/* -------------------------------------------------------- Botão magnético */
export const Magnetic: React.FC<{ children: React.ReactNode; strength?: number; className?: string }> = ({
  children,
  strength = 0.35,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className={`inline-flex ${className}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
};

/* ---------------------------------------------------------- Cursor próprio */
export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // o ponto acompanha a seta sem atraso; o anel vem logo atrás, bem mais rápido que antes
  const tx = useSpring(x, { stiffness: 900, damping: 50, mass: 0.25 });
  const ty = useSpring(y, { stiffness: 900, damping: 50, mass: 0.25 });
  const hovRef = useRef(false);
  const labelRef = useRef<string | null>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as HTMLElement)?.closest?.('a,button,input,select,textarea,[data-cursor]') as HTMLElement | null;
      const h = !!el;
      const l = el?.dataset?.cursor || null;
      // só re-renderiza quando muda de estado (antes era a cada movimento)
      if (h !== hovRef.current) { hovRef.current = h; setHovering(h); }
      if (l !== labelRef.current) { labelRef.current = l; setLabel(l); }
    };
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', dn);
    window.addEventListener('pointerup', up);
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', dn);
      window.removeEventListener('pointerup', up);
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <>
      {/* ponto: um cartão do símbolo */}
      <motion.div
        className="fixed top-0 left-0 z-[1000] pointer-events-none mix-blend-difference"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div animate={{ scale: down ? 0.6 : hovering ? 0 : 1, rotate: hovering ? 90 : 0 }} transition={{ duration: 0.25 }}>
          <CardShape className="w-[14px] h-[11px]" color="#F5F2EE" />
        </motion.div>
      </motion.div>
      {/* anel que segue com atraso */}
      <motion.div
        className="fixed top-0 left-0 z-[999] pointer-events-none will-change-transform"
        style={{ x: tx, y: ty, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          className="rounded-full border border-[#215CA6] flex items-center justify-center"
          animate={{
            width: label ? 86 : hovering ? 54 : 30,
            height: label ? 86 : hovering ? 54 : 30,
            backgroundColor: label ? 'rgba(33,92,166,0.92)' : hovering ? 'rgba(33,92,166,0.12)' : 'rgba(33,92,166,0)',
            borderColor: hovering ? 'rgba(33,92,166,0.9)' : 'rgba(33,92,166,0.45)',
            scale: down ? 0.85 : 1,
            boxShadow: label ? '0 0 0 1.5px rgba(255,255,255,0.55)' : '0 0 0 1px rgba(255,255,255,0.35)',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        >
          <AnimatePresence>
            {label && (
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                className="text-[11px] font-semibold text-[#F5F2EE] text-center leading-tight px-2"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </>
  );
};

/* ------------------------------------------------- Barra de progresso do scroll */
export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-[#215CA6] via-[#6F9BCB] to-[#B0CBE8]"
      style={{ scaleX }}
    />
  );
};

/* ----------------------------------------------------------- Preloader */
export const Preloader: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      onDone();
      return;
    }
    const c = animate(0, 100, { duration: 1.5, ease: [0.4, 0, 0.2, 1], onUpdate: (v) => setCount(Math.round(v)) });
    const t = setTimeout(onDone, 2150);
    return () => {
      c.stop();
      clearTimeout(t);
    };
  }, [onDone]);
  return (
    <motion.div
      className="fixed inset-0 z-[300] bg-[#17241F] flex flex-col items-center justify-center overflow-hidden"
      initial={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
      exit={{ clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
      onClick={onDone}
    >
      <div className="absolute inset-0 dot-grid-light opacity-60" />
      <div className="relative flex flex-col items-center gap-6">
        <VyraSymbol className="w-28 h-24" color="papel" animated delay={0.15} />
        <VyraWordmark className="h-8 w-auto" color="papel" animated delay={0.7} />
        <motion.p
          className="text-[#B0CBE8] text-sm font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          valorizar transforma.
        </motion.p>
      </div>
      <div className="absolute bottom-8 left-0 right-0 px-6 sm:px-10 flex items-end justify-between text-[#F5F2EE]/60 text-xs font-support">
        <span>empresa · colaborador · lojista</span>
      </div>
      <motion.div
        className="absolute bottom-0 left-0 h-1 bg-[#215CA6]"
        initial={{ width: '0%' }}
        animate={{ width: '100%' }}
        transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
      />
    </motion.div>
  );
};

/* --------------------------------------------------- Número animado */
export const AnimatedNumber: React.FC<{ value: number; format?: (n: number) => string; className?: string }> = ({
  value,
  format = (n) => Math.round(n).toLocaleString('pt-BR'),
  className,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(0);
  const inView = useInView(ref, { once: false });
  useEffect(() => {
    if (!inView) return;
    const controls = animate(prev.current, value, {
      duration: 0.9,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = format(v);
      },
    });
    prev.current = value;
    return () => controls.stop();
  }, [value, inView, format]);
  return <span ref={ref} className={className}>{format(0)}</span>;
};

/* ------------------------------------------------ Selo de seção (sem caixa alta) */
export const Eyebrow: React.FC<{ children: React.ReactNode; icon?: React.ReactNode; tone?: 'light' | 'dark' | 'azul'; className?: string }> = ({
  children,
  tone = 'light',
  className = '',
}) => {
  // sem cápsula nem ícone: só o cartão da Vyra + texto, no mesmo vocabulário do menu
  const color = tone === 'light' ? 'text-[#215CA6]' : 'text-[#F5F2EE]';
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: EASE }}
      className={`inline-flex items-center gap-2 text-sm font-semibold ${color} ${className}`}
    >
      <motion.span
        className="inline-block w-[17px] h-[13px]"
        initial={{ rotate: -61, scale: 0 }}
        whileInView={{ rotate: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 320, damping: 16, delay: 0.1 }}
      >
        <CardShape className="w-full h-full" color="currentColor" />
      </motion.span>
      <span>{children}</span>
    </motion.span>
  );
};

/* ----------------------------------------- Holofote que segue o mouse */
export const useSpotlight = () => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    // desligado por desempenho: redesenhar o fundo inteiro a cada movimento deixava o mouse lento
    if (!el || true) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--sx', `${e.clientX - r.left}px`);
      el.style.setProperty('--sy', `${e.clientY - r.top}px`);
    };
    el.addEventListener('pointermove', move);
    return () => el.removeEventListener('pointermove', move);
  }, []);
  return ref;
};

/* ------------------------------------------- Inclinação 3D genérica */
export const TiltSurface: React.FC<{ children: React.ReactNode; className?: string; max?: number }> = ({
  children,
  className = '',
  max = 6,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 200, damping: 20 });
  const ry = useSpring(0, { stiffness: 200, damping: 20 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useTransform([gx, gy] as MotionValue<number>[], ([a, b]) =>
    `radial-gradient(600px circle at ${a}% ${b}%, rgba(33,92,166,0.10), transparent 45%)`
  );
  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * max * 2);
        rx.set(-(py - 0.5) * max * 2);
        gx.set(px * 100);
        gy.set(py * 100);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      <motion.div className="pointer-events-none absolute inset-0 rounded-[inherit] z-10" style={{ background: glare }} />
      {children}
    </motion.div>
  );
};

/* ---------------------------------- Grafismo "Linha": contornos do cartão */
export const LinhaGrafismo: React.FC<{
  className?: string;
  color?: string;
  parallax?: MotionValue<number>;
  items?: { x: string; y: string; w: string; o?: number; r?: number }[];
}> = ({ className = '', color = '#B0CBE8', items }) => {
  const list = items || [
    { x: '70%', y: '8%', w: '24%', o: 0.45 },
    { x: '80%', y: '58%', w: '15%', o: 0.3 },
    { x: '5%', y: '62%', w: '17%', o: 0.25 },
  ];
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`} aria-hidden>
      {list.map((it, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: it.x, top: it.y, width: it.w, opacity: it.o ?? 0.5, rotate: it.r ?? 0 }}
          animate={{ y: [0, i % 2 ? 14 : -14, 0] }}
          transition={{ duration: 9 + i * 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <DrawnCardShape color={color} delay={0.2 + i * 0.25} />
        </motion.div>
      ))}
    </div>
  );
};

/** Contorno do cartão que se desenha quando entra na tela. */
export const DrawnCardShape: React.FC<{ color?: string; delay?: number; strokeWidth?: number; className?: string }> = ({
  color = '#B0CBE8',
  delay = 0,
  strokeWidth = 1.2,
  className = 'w-full h-auto',
}) => {
  return (
    <svg viewBox="-1 -1 72.5 54" className={className} overflow="visible">
      <motion.path
        d={CARD_SHAPE}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay }}
      />
    </svg>
  );
};

export { AnimatePresence, motion };
