import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BENEFIT_PRODUCTS } from '../data/brandData';
import { PhysicalCard3D, CardType } from './PhysicalCard3D';
import { Check, ArrowRight, MousePointerClick, X } from 'lucide-react';
import { Eyebrow, Magnetic, SplitWords } from './fx';
import { CARD_SPECS } from '../data/cards';
import { CardShape } from './BrandLogos';

interface ProductsShowcaseProps {
  onSelectProductForLead: (productName: string) => void;
}

const SHOWCASE_CARDS: { id: CardType; name: string; subtitle: string }[] = [
  { id: 'multicredito', name: 'Multi Crédito', subtitle: 'O principal' },
  { id: 'multidebito', name: 'Multi Débito', subtitle: 'Multibenefícios' },
  { id: 'alimentacao', name: 'Alimentação', subtitle: 'PAT e supermercados' },
  { id: 'cesta', name: 'Cesta Básica', subtitle: 'Compra do mês' },
  { id: 'combustivel', name: 'Combustível', subtitle: 'Mobilidade' },
  { id: 'presente', name: 'Presente', subtitle: 'Premiação e metas' },
];

/** Celular: carrossel infinito. Três cópias da lista; ao chegar perto das pontas, volta para a cópia do meio sem animação. */
const MobileCarousel: React.FC<{ selectedId: CardType | null; onSelect: (id: CardType, goToPanel?: boolean) => void }> = ({ selectedId, onSelect }) => {
  const track = useRef<HTMLDivElement>(null);
  const [center, setCenter] = useState(0);
  const pausedUntil = useRef(0);
  const items = [...SHOWCASE_CARDS, ...SHOWCASE_CARDS, ...SHOWCASE_CARDS];
  const n = SHOWCASE_CARDS.length;

  const itemW = () => {
    const el = track.current?.children[0] as HTMLElement | undefined;
    return el ? el.offsetWidth + 16 : 1;
  };
  const centerIndex = () => {
    const t = track.current;
    if (!t) return 0;
    return Math.round((t.scrollLeft + t.clientWidth / 2 - itemW() / 2 - 24) / itemW());
  };

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    t.scrollLeft = n * itemW(); // começa na cópia do meio
    setCenter(n);
    let idle: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      setCenter(centerIndex());
      clearTimeout(idle);
      idle = setTimeout(() => {
        const w = itemW();
        if (t.scrollLeft < n * w * 0.5) t.scrollLeft += n * w;
        else if (t.scrollLeft > n * w * 1.5) t.scrollLeft -= n * w;
      }, 140);
    };
    const pause = () => (pausedUntil.current = Date.now() + 6000);
    t.addEventListener('scroll', onScroll, { passive: true });
    t.addEventListener('touchstart', pause, { passive: true });
    // anda sozinho devagar até a pessoa tocar
    const auto = setInterval(() => {
      if (Date.now() < pausedUntil.current || document.hidden) return;
      t.scrollBy({ left: itemW(), behavior: 'smooth' });
    }, 3200);
    return () => {
      t.removeEventListener('scroll', onScroll);
      t.removeEventListener('touchstart', pause);
      clearInterval(auto);
      clearTimeout(idle);
    };
  }, []);

  return (
    <div className="lg:hidden -mx-4 sm:-mx-6">
      <div
        ref={track}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-6 pt-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((card, i) => {
          const isSelected = selectedId === card.id;
          const isCenter = i === center;
          return (
            <button
              key={`${card.id}-${i}`}
              onClick={(e) => {
                pausedUntil.current = Date.now() + 10000;
                const t = track.current;
                if (!isCenter && t) {
                  // cartão do lado: desliza até o meio e já vira o selecionado
                  const r = e.currentTarget.getBoundingClientRect();
                  const tr = t.getBoundingClientRect();
                  t.scrollTo({ left: t.scrollLeft + (r.left + r.width / 2) - (tr.left + tr.width / 2), behavior: 'smooth' });
                  onSelect(card.id, false);
                  return;
                }
                onSelect(card.id);
              }}
              className="snap-center shrink-0 w-[44%] sm:w-[30%] flex flex-col items-center text-center outline-none"
              aria-pressed={isSelected}
            >
              <motion.div
                animate={{ scale: isCenter ? 1 : 0.88, opacity: isCenter ? 1 : 0.6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="relative w-full flex justify-center"
              >
                {isSelected && <span className="absolute -inset-2 rounded-[16px] border-2 border-[#215CA6]" />}
                <PhysicalCard3D type={card.id} size="sm" interactive={false} className="!w-full max-w-[170px]" />
              </motion.div>
              <div className="mt-4 w-full">
                <div className={`font-display text-sm font-bold tracking-tight ${isSelected ? 'text-[#215CA6]' : 'text-[#17241F]'}`}>{card.name}</div>
                <div className="text-[11px] text-[#4C5A54] font-medium truncate mt-0.5">{card.subtitle}</div>
              </div>
            </button>
          );
        })}
      </div>
      <p className="text-center text-xs text-[#4C5A54] mt-1">Deslize para ver todos e toque para saber mais</p>
    </div>
  );
};

export const ProductsShowcase: React.FC<ProductsShowcaseProps> = ({ onSelectProductForLead }) => {
  const [selectedId, setSelectedId] = useState<CardType | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const activeProduct = selectedId ? BENEFIT_PRODUCTS.find((p) => p.id === selectedId) || null : null;

  const select = (id: CardType, goToPanel = true) => {
    setSelectedId(id);
    // no celular a explicação fica abaixo dos cartões: leva a pessoa até ela
    if (window.innerWidth < 1024) {
      if (!goToPanel) return;
      setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    } else {
      // no computador: se o card abrir cortado embaixo, rola só o necessário para ele caber na tela
      setTimeout(() => {
        const el = panelRef.current?.firstElementChild as HTMLElement | null;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const over = r.bottom - (window.innerHeight - 24);
        if (over > 0) window.scrollBy({ top: Math.min(over, r.top - 96), behavior: 'smooth' });
      }, 480);
    }
  };

  return (
    <section id="cartoes" className="section-y bg-[#FAF8F5] text-[#17241F] relative overflow-hidden border-b border-[#17241F]/8">
      <div className="absolute inset-0 dot-grid opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="head-block">
          <Eyebrow>Cartões</Eyebrow>
          <h2 className="h-section text-[#17241F]">
            <SplitWords text="Existe um cartão Vyra para cada momento." />
          </h2>
          <p className="lead">
            Conheça os seis cartões da família Vyra. Clique em um cartão para ver os detalhes e as vantagens.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* cartões à esquerda */}
          <MobileCarousel selectedId={selectedId} onSelect={select} />

          <div className="hidden lg:grid lg:col-span-5 grid-cols-3 gap-5">
            {SHOWCASE_CARDS.map((card, idx) => {
              const isSelected = selectedId === card.id;
              const dim = selectedId && !isSelected;
              return (
                <motion.button
                  key={card.id}
                  onClick={() => select(card.id)}
                  initial={{ opacity: 0, y: 40, rotate: idx % 2 ? 3 : -3 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: idx * 0.07, duration: 0.7, ease: [0.2, 0.9, 0.2, 1] }}
                  whileTap={{ scale: 0.95 }}
                  data-cursor={isSelected ? undefined : 'ver'}
                  className="group relative flex flex-col items-center text-center cursor-pointer outline-none"
                  aria-pressed={isSelected}
                >
                  <motion.div
                    animate={{ y: isSelected ? -14 : 0, scale: isSelected ? 1.06 : 1, opacity: dim ? 0.55 : 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="relative w-full flex justify-center group-hover:-translate-y-2 transition-transform duration-300"
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="showcase-ring"
                        className="absolute -inset-2 sm:-inset-3 rounded-[18px] border-2 border-[#215CA6]"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      />
                    )}
                    <PhysicalCard3D type={card.id} size="sm" interactive className="!w-full max-w-[150px]" />
                  </motion.div>
                  <div className="mt-4 sm:mt-5 w-full">
                    <div className={`font-display text-xs sm:text-sm font-bold tracking-tight transition-colors ${isSelected ? 'text-[#215CA6]' : 'text-[#17241F]'}`}>
                      {card.name}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-[#4C5A54] font-medium truncate mt-0.5">{card.subtitle}</div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* explicação à direita: só aparece depois do clique */}
          <div ref={panelRef} className="lg:col-span-7 lg:sticky lg:top-24 scroll-mt-24">
            <AnimatePresence mode="wait">
              {!activeProduct ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="relative hidden lg:flex flex-col items-center justify-center text-center min-h-[440px] rounded-[32px] border-2 border-dashed border-[#17241F]/12 bg-white/50 p-10 overflow-hidden"
                >
                  <motion.div
                    animate={{ x: [0, -14, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-14 h-14 rounded-2xl bg-[#215CA6] text-white flex items-center justify-center shadow-lg mb-5"
                  >
                    <MousePointerClick className="w-6 h-6" />
                  </motion.div>
                  <p className="font-display text-2xl font-bold text-[#17241F]">Escolha um cartão</p>
                  <p className="text-sm text-[#4C5A54] mt-2 max-w-xs">Clique em qualquer cartão à esquerda para ver para que ele serve, o que inclui e onde usar.</p>
                  <div className="absolute -right-10 -bottom-10 w-56 opacity-[0.07]">
                    <CardShape color="#215CA6" className="w-full h-auto" />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, x: 30, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: -20, filter: 'blur(6px)' }}
                  transition={{ duration: 0.45, ease: [0.2, 0.9, 0.2, 1] }}
                  className="relative bg-white rounded-[32px] border border-[#17241F]/8 shadow-[0_40px_80px_-40px_rgba(23,36,31,0.35)] overflow-hidden"
                >
                  {/* faixa com o degradê do cartão escolhido */}
                  <button
                    onClick={() => setSelectedId(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-[#F5F2EE] text-[#17241F] hover:bg-[#215CA6] hover:text-white hover:rotate-90 transition-all duration-300 cursor-pointer"
                    aria-label="Fechar detalhes"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="p-6 sm:p-7 lg:p-8 space-y-4 text-left">
                    <motion.div initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 }} className="flex flex-wrap items-center gap-x-5 gap-y-2 pr-10 text-[13px] font-semibold text-[#215CA6]">
                      <span className="inline-flex items-center gap-2">
                        <CardShape className="w-[15px] h-[11px]" color="currentColor" />
                        {activeProduct.category}
                      </span>
                      {activeProduct.patCompliant && (
                        <span className="inline-flex items-center gap-2">
                          <CardShape className="w-[15px] h-[11px]" color="currentColor" />
                          Isento de encargos (PAT)
                        </span>
                      )}
                    </motion.div>

                    <h3 className="font-display text-2xl sm:text-[28px] font-bold text-[#17241F] leading-tight">
                      <SplitWords text={activeProduct.headline} immediate stagger={0.04} />
                    </h3>

                    <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="text-sm sm:text-[15px] text-[#4C5A54] leading-relaxed">
                      {activeProduct.description}
                    </motion.p>

                    <div className="space-y-2.5">
                      <p className="text-xs sm:text-[13px] font-semibold text-[#17241F]/70">O que sua empresa e seus colaboradores ganham:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
                        {activeProduct.features.map((feat, i) => (
                          <motion.div
                            key={feat}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + i * 0.06 }}
                            className="flex items-start gap-2.5 text-[13px] text-[#17241F]"
                          >
                            <motion.span
                              initial={{ scale: 0, rotate: -90 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ type: 'spring', stiffness: 400, damping: 14, delay: 0.35 + i * 0.06 }}
                              className="w-[18px] h-[18px] rounded-full bg-[#215CA6] flex items-center justify-center shrink-0 mt-px"
                            >
                              <Check className="w-3 h-3 text-white stroke-[3.5]" />
                            </motion.span>
                            <span className="font-medium leading-snug">{feat}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="px-4 py-3 rounded-2xl bg-[#F5F2EE] border border-[#17241F]/8 text-xs text-[#4C5A54] leading-relaxed"
                    >
                      <strong className="text-[#17241F] font-semibold">Onde usar: </strong>
                      {activeProduct.idealFor}
                    </motion.div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                      <Magnetic strength={0.2}>
                        <button
                          onClick={() => onSelectProductForLead(activeProduct.name)}
                          className="shine w-full sm:w-auto px-6 py-3 rounded-full text-sm font-bold bg-[#215CA6] text-[#F5F2EE] hover:bg-[#184A88] transition-colors shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group cursor-pointer"
                        >
                          <span>Quero contratar {activeProduct.name}</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </Magnetic>
                      <span className="text-xs text-[#4C5A54] text-center sm:text-left font-medium">Ativação rápida, sem burocracia nem taxa de adesão</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
