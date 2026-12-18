import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, MotionValue, useTransform, useMotionValue, AnimatePresence } from 'motion/react';
import { PhysicalCard3D, CardType } from './PhysicalCard3D';
import { CARD_SPECS } from '../data/cards';

interface CardStack3DProps {
  ready?: boolean;
  onSelectCard?: (cardId: string) => void;
  onOpenCustomizer?: () => void;
  parallaxX?: MotionValue<number>;
  parallaxY?: MotionValue<number>;
}

const HOLD_MS = 1000; // (desligado em 17/12: o cartão não vai mais para o início da fila)

/**
 * Leque do hero.
 * Entra com os cartões juntos e abre. O primeiro da fila (esquerda) é o maior.
 * Mouse sobre outro cartão: ele cresce e o primeiro diminui.
 * Mouse parado 1,2 s: o cartão desliza para a esquerda e vira o primeiro.
 */
export const CardStack3D: React.FC<CardStack3DProps> = ({ ready = true, onSelectCard, onOpenCustomizer, parallaxX, parallaxY }) => {
  const [order, setOrder] = useState<CardType[]>(['multicredito', 'multidebito', 'alimentacao', 'cesta', 'combustivel', 'presente']);
  const [fanned, setFanned] = useState(false);
  const [hovered, setHovered] = useState<CardType | null>(null);
  const [holding, setHolding] = useState<CardType | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [vw, setVw] = useState(1440);
  const [touch, setTouch] = useState(false);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lockUntil = useRef(0);
  const introDone = useRef(false);
  const lastPt = useRef({ x: 0, y: 0 });
  const promotedAt = useRef<{ x: number; y: number } | null>(null); // depois de trazer um cartão, só conta de novo se o mouse se mexer

  const zero = useMotionValue(0);
  const stackRotY = useTransform(parallaxX || zero, (v) => v * 14);
  const stackRotX = useTransform(parallaxY || zero, (v) => v * -8);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 640);
      setVw(window.innerWidth);
    };
    check();
    setTouch(!window.matchMedia('(pointer: fine)').matches);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // cartões juntos e depois abrindo
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => {
      setFanned(true);
      setTimeout(() => (introDone.current = true), 800);
    }, 1000);
    return () => clearTimeout(t);
  }, [ready]);

  const clearHold = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setHolding(null);
  }, []);

  const promote = useCallback(
    (id: CardType) => {
      clearHold();
      lockUntil.current = Date.now() + 750;
      promotedAt.current = { ...lastPt.current };
      setOrder((prev) => [id, ...prev.filter((c) => c !== id)]);
      onSelectCard?.(id);
    },
    [clearHold, onSelectCard]
  );

  const startHold = (id: CardType, e?: { clientX: number; clientY: number }) => {
    if (e) {
      lastPt.current = { x: e.clientX, y: e.clientY };
      const p = promotedAt.current;
      if (p) {
        if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < 28) return;
        promotedAt.current = null;
      }
    }
    if (!fanned || order[0] === id || Date.now() < lockUntil.current) return;
    if (holding === id && timer.current) return;
    clearHold();
    setHolding(id);
    timer.current = setTimeout(() => promote(id), HOLD_MS);
  };

  useEffect(() => () => clearHold(), [clearHold]);

  const n = order.length;
  const big = hovered && order.includes(hovered) ? hovered : order[0]; // o maior: o do mouse ou o primeiro da fila
  const bigIdx = order.indexOf(big);
  // tamanho acompanha a largura da tela, deixando respiro no canto direito
  const tier = isMobile ? 0 : vw < 1100 ? 1 : vw < 1380 ? 2 : 3;
  const step = [30, 50, 58, 64][tier];
  const base = [0.44, 0.5, 0.6, 0.68][tier];
  const bigScale = base * 1.3;

  // altura do cartão (tamanho md: 230 px de largura, proporção 54 × 85,6)
  const CARD_H = 230 * (85.6 / 54);
  // quanto o cartão grande precisa subir para a base dele ficar na mesma linha dos outros
  const lift = -(CARD_H * (bigScale - base)) / 2;

  const smallW = 230 * base;
  const bigW = 230 * bigScale;
  // centros dos cartões quando o cartão grande é o de índice b (layout centrado na área)
  const totalRest = bigW + (n - 2) * step + smallW;
  const centerFor = (b: number) => {
    const lefts: number[] = [];
    let L = 0;
    for (let k = 0; k < n; k++) {
      lefts.push(L);
      L += k === b ? bigW : step;
    }
    const widths = order.map((_, k) => (k === b ? bigW : smallW));
    // largura total fixa (a do leque em repouso): nada sai da área quando um cartão cresce
    return lefts.map((l, k) => l + widths[k] / 2 - totalRest / 2 + (isMobile ? 0 : -10));
  };

  const layoutFor = (i: number, id: CardType) => {
    const isBig = id === big;
    if (!fanned) {
      // juntos: empilhados retos, o primeiro na frente
      return {
        x: -20 + i * (isMobile ? 5 : 8),
        y: lift * (i === 0 ? 0.92 : 0) - i * 2,
        rotateZ: 0,
        rotateY: 0,
        scale: i === 0 ? bigScale * 0.92 : base,
        zIndex: 100 - i,
      };
    }
    // leque organizado: todos retos, base alinhada; cada cartão menor mostra a mesma faixa
    // e o cartão grande aparece inteiro. O cartão do mouse fica no lugar e só cresce.
    return {
      x: centerFor(bigIdx)[i],
      y: isBig ? lift : 0,
      rotateZ: 0,
      rotateY: 0,
      scale: isBig ? bigScale : base,
      zIndex: isBig ? 90 : 10 + i,
    };
  };

  return (
    <div className="relative w-full h-[320px] sm:h-[500px] flex items-center justify-center select-none overflow-visible">
      <div className="absolute bottom-6 sm:bottom-8 w-[300px] sm:w-[560px] h-[46px] bg-black/45 rounded-[100%] blur-2xl pointer-events-none" />

      <motion.div
        className="relative flex items-center justify-center w-full h-full"
        style={{ rotateY: stackRotY, rotateX: stackRotX, transformPerspective: 1600 }}
        onMouseLeave={() => {
          setHovered(null);
          clearHold();
        }}
      >
        {order.map((id, i) => {
          const t = layoutFor(i, id);
          const isFirst = i === 0;
          return (
            <motion.div
              key={id}
              initial={{ x: -24, y: 320, opacity: 0, rotateZ: -18, scale: base }}
              animate={ready ? { opacity: 1, ...t } : {}}
              transition={{
                type: 'spring',
                stiffness: 230,
                damping: 24,
                mass: 0.85,
                delay: ready && !introDone.current && !fanned ? 0.3 + (n - i) * 0.07 : 0,
                zIndex: { duration: 0 },
              }}
              style={{ zIndex: t.zIndex }}
              onMouseEnter={() => !touch && fanned && setHovered(id)}
              onMouseLeave={() => holding === id && clearHold()}
              onClick={() => {
                if (!fanned) return setFanned(true);
                if (touch) {
                  setHovered(id);
                }
              }}
              className="absolute will-change-transform cursor-pointer"
            >
              <div className="relative">
                <div
                  className={`rounded-[14px] transition-shadow duration-300 ${
                    id === big ? 'shadow-[0_34px_44px_-8px_rgba(0,0,0,0.55)]' : 'shadow-[0_16px_26px_-6px_rgba(0,0,0,0.4)]'
                  }`}
                >
                  <PhysicalCard3D type={id} size="md" interactive={false} />
                </div>

                <AnimatePresence>
                  {holding === id && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute left-0 right-0 -bottom-8 flex flex-col items-center gap-1.5 pointer-events-none"
                    >
                      <div className="w-3/4 h-2 rounded-full bg-white/20 overflow-hidden ring-1 ring-white/10">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: CARD_SPECS[id].line }}
                          initial={{ width: '0%' }}
                          animate={{ width: '100%' }}
                          transition={{ duration: HOLD_MS / 1000, ease: 'linear' }}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

    </div>
  );
};
