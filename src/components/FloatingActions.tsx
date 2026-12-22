import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, ArrowUp, Sparkles, SlidersHorizontal } from 'lucide-react';


interface FloatingActionsProps {
  onOpenSimulator?: () => void;
  onOpenLeadForm: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({
  onOpenSimulator,
  onOpenLeadForm,
}) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      {/* WhatsApp Official Support Quick Chat */}
      <a
        href="https://wa.me/5511999999999?text=Ol%C3%A1,%20gostaria%20de%20saber%20mais%20sobre%20os%20cart%C3%B5es%20Vyra"
        target="_blank"
        rel="noreferrer"
        className="pointer-events-auto p-4 rounded-full bg-[#215CA6] text-white ring-2 ring-white/70 shadow-2xl hover:bg-[#184A88] transition-all hover:scale-110 flex items-center justify-center cursor-pointer group relative shadow-[0_15px_35px_-10px_rgba(33,92,166,0.8)]"
        aria-label="Fale conosco no WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#215CA6] animate-ping opacity-30" />
        <MessageCircle className="relative w-6 h-6" />
        <span className="hidden sm:block absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-[#215CA6] text-white ring-1 ring-white/40 text-xs font-bold whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shadow-lg pointer-events-none">
          Fale com uma pessoa de verdade
        </span>
      </a>

      {/* Back to top floating button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="pointer-events-auto p-3 rounded-full bg-white text-[#17241F] border border-[#17241F]/15 shadow-lg hover:bg-[#F5F2EE] hover:text-[#215CA6] transition-all cursor-pointer"
            aria-label="Voltar ao topo"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
