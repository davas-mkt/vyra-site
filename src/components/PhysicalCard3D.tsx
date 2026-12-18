import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'motion/react';
import { CARD_SPECS, CardType as VyraCardType } from '../data/cards';

export type CardType = VyraCardType;

export interface PhysicalCardProps {
  type: CardType;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  interactive?: boolean;
  flippable?: boolean;
  flipped?: boolean;
  onFlip?: (v: boolean) => void;
  className?: string;
  onClick?: () => void;
  /** mantido por compatibilidade: as artes finais não têm foil animado */
  idleFoil?: boolean;
}

const WIDTH = { sm: 180, md: 230, lg: 270, xl: 310 };

/** Lado do cartão: a arte final, sem nada redesenhado por cima. */
const Face: React.FC<{ src: string; alt: string }> = ({ src, alt }) => (
  <img src={src} alt={alt} draggable={false} className="absolute inset-0 w-full h-full object-cover select-none" />
);

export const PhysicalCard3D: React.FC<PhysicalCardProps> = ({
  type = 'multicredito',
  size = 'md',
  interactive = true,
  flippable = false,
  flipped,
  onFlip,
  className = '',
  onClick,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [innerFlip, setInnerFlip] = useState(false);
  const isFlipped = flipped ?? innerFlip;
  const c = CARD_SPECS[type];

  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });
  const px = useMotionValue(50);
  const py = useMotionValue(50);
  const glareO = useSpring(0, { stiffness: 200, damping: 30 });
  const glare = useMotionTemplate`radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,${glareO}) 0%, transparent 60%)`;
  const shadowX = useTransform(ry, (v) => -v * 1.4);
  const shadowY = useTransform(rx, (v) => 26 + v * 1.4);
  const shadow = useMotionTemplate`${shadowX}px ${shadowY}px 50px -12px rgba(10,20,16,0.55)`;

  const handleMove = (e: React.PointerEvent) => {
    if (!interactive || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ry.set((x - 0.5) * 26);
    rx.set(-(y - 0.5) * 26);
    px.set(x * 100);
    py.set(y * 100);
    glareO.set(0.3);
  };
  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
    glareO.set(0);
  };

  const toggleFlip = () => {
    if (!flippable) return;
    const next = !isFlipped;
    if (onFlip) onFlip(next);
    else setInnerFlip(next);
  };

  const w = WIDTH[size];
  const radius = Math.round(w * 0.059);
  const name = `Cartão Vyra ${c.label} ${c.kind}`;

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={() => {
        toggleFlip();
        onClick?.();
      }}
      data-cursor={flippable ? (isFlipped ? 'desvirar' : 'virar') : undefined}
      className={`relative select-none ${interactive || onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{ width: w, rotateX: rx, rotateY: ry, transformPerspective: 1100, transformStyle: 'preserve-3d' }}
    >
      <motion.div
        className="vyra-card relative w-full"
        style={{ transformStyle: 'preserve-3d', borderRadius: radius }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 90, damping: 14, mass: 0.9 }}
      >
        <motion.div
          className="absolute inset-0 backface-hidden overflow-hidden"
          style={{ borderRadius: radius, boxShadow: interactive ? shadow : undefined }}
        >
          <Face src={c.front} alt={`${name} (frente)`} />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ borderRadius: 'inherit', boxShadow: c.light ? 'inset 0 0 0 1px rgba(23,36,31,0.10)' : 'inset 0 0 0 1px rgba(255,255,255,0.08)' }}
          />
          {interactive && <motion.div className="absolute inset-0 pointer-events-none mix-blend-soft-light" style={{ background: glare }} />}
        </motion.div>
        <motion.div
          className="absolute inset-0 backface-hidden overflow-hidden"
          style={{ borderRadius: radius, transform: 'rotateY(180deg)', boxShadow: interactive ? shadow : undefined }}
        >
          <Face src={c.back} alt={`${name} (verso)`} />
          {interactive && <motion.div className="absolute inset-0 pointer-events-none mix-blend-soft-light" style={{ background: glare }} />}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
