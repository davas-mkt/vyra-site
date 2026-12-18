import React from 'react';
import { motion } from 'motion/react';
import { CARD_SHAPE, SYMBOL_PATHS, WORDMARK_PATHS } from '../data/vyraPaths';

export type BrandColor = 'azul' | 'floresta' | 'papel' | 'ceu' | 'current';

const COLOR: Record<BrandColor, string> = {
  azul: '#215CA6',
  floresta: '#17241F',
  papel: '#F5F2EE',
  ceu: '#B0CBE8',
  current: 'currentColor',
};

/**
 * Símbolo Vyra: o Y formado por três cartões (empresa, colaborador, lojista).
 * Vetor oficial, arestas a 61°.
 * `animated` monta o Y peça por peça; `hoverSpread` afasta os cartões no hover do grupo.
 */
export const VyraSymbol: React.FC<{
  className?: string;
  color?: BrandColor;
  animated?: boolean;
  delay?: number;
  hoverSpread?: boolean;
  title?: string;
}> = ({ className = 'w-10 h-8', color = 'azul', animated = false, delay = 0, hoverSpread = false, title = 'Símbolo Vyra' }) => {
  const fill = COLOR[color];
  // ordem: cartão de baixo, braço direito, braço esquerdo
  const offsets = [
    { x: -18, y: 40, r: -10 },
    { x: 34, y: -30, r: 12 },
    { x: -34, y: -30, r: -12 },
  ];
  const spread = [
    'group-hover:translate-x-[-3px] group-hover:translate-y-[4px]',
    'group-hover:translate-x-[4px] group-hover:translate-y-[-3px]',
    'group-hover:translate-x-[-4px] group-hover:translate-y-[-3px]',
  ];
  return (
    <svg viewBox="0 0 151 122" className={className} role="img" aria-label={title} overflow="visible">
      {SYMBOL_PATHS.map((d, i) =>
        animated ? (
          <motion.path
            key={i}
            d={d}
            fill={fill}
            initial={{ opacity: 0, x: offsets[i].x, y: offsets[i].y, rotate: offsets[i].r }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 140, damping: 16, delay: delay + i * 0.12 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        ) : (
          <path
            key={i}
            d={d}
            fill={fill}
            className={hoverSpread ? `transition-transform duration-500 ease-[cubic-bezier(.2,.9,.2,1.3)] ${spread[i]}` : undefined}
          />
        )
      )}
    </svg>
  );
};

/** Logotipo VYRA desenhado (uma altura só, A = V invertido). */
export const VyraWordmark: React.FC<{ className?: string; color?: BrandColor; animated?: boolean; delay?: number }> = ({
  className = 'h-6 w-auto',
  color = 'azul',
  animated = false,
  delay = 0,
}) => {
  const fill = COLOR[color];
  return (
    <svg viewBox="0 0 285 72" className={className} role="img" aria-label="Vyra">
      {WORDMARK_PATHS.map((d, i) =>
        animated ? (
          <motion.path
            key={i}
            d={d}
            fill={fill}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.9, 0.2, 1], delay: delay + i * 0.04 }}
          />
        ) : (
          <path key={i} d={d} fill={fill} />
        )
      )}
    </svg>
  );
};

interface LogoProps {
  color?: BrandColor;
  symbolColor?: BrandColor;
  showTagline?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/** Assinatura horizontal: símbolo + logotipo (+ "benefícios"). */
export const VyraLogo: React.FC<LogoProps> = ({ color = 'floresta', symbolColor, showTagline = true, className = '', size = 'md' }) => {
  const s = {
    sm: { sym: 'h-6 w-auto', word: 'h-[15px] w-auto', tag: 'text-[9px]' },
    md: { sym: 'h-8 w-auto', word: 'h-[19px] w-auto', tag: 'text-[10.5px]' },
    lg: { sym: 'h-12 w-auto', word: 'h-[29px] w-auto', tag: 'text-sm' },
  }[size];
  const textColor = COLOR[color];
  return (
    <span className={`group inline-flex items-center gap-2.5 select-none ${className}`}>
      <VyraSymbol className={s.sym} color={symbolColor || (color === 'papel' ? 'papel' : 'azul')} hoverSpread />
      <span className="flex flex-col items-start leading-none">
        <VyraWordmark className={s.word} color={color} />
        {showTagline && (
          <span className={`${s.tag} font-medium tracking-[0.01em] mt-1`} style={{ color: textColor, opacity: 0.75 }}>
            benefícios
          </span>
        )}
      </span>
    </span>
  );
};

/** Forma-base dos grafismos: um cartão do símbolo (paralelogramo a 61°). */
export const CardShape: React.FC<
  React.SVGProps<SVGSVGElement> & { mode?: 'fill' | 'stroke'; color?: string; strokeWidth?: number }
> = ({ mode = 'fill', color = '#215CA6', strokeWidth = 0.6, className, ...rest }) => (
  <svg viewBox="-1 -1 72.5 54" className={className} overflow="visible" {...rest}>
    <path
      d={CARD_SHAPE}
      fill={mode === 'fill' ? color : 'none'}
      stroke={mode === 'stroke' ? color : 'none'}
      strokeWidth={mode === 'stroke' ? strokeWidth : 0}
      vectorEffect={mode === 'stroke' ? 'non-scaling-stroke' : undefined}
    />
  </svg>
);

// Compatibilidade com nomes antigos do protótipo
export const ItacardSymbol = VyraSymbol;
export const ItacardLogo = VyraLogo;
