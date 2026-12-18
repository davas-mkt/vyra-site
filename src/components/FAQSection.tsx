import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS } from '../data/brandData';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Eyebrow, SplitWords } from './fx';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="section-y bg-[#FAF8F5] text-[#17241F] relative overflow-hidden border-b border-[#17241F]/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="head-block">
          <Eyebrow>Perguntas frequentes</Eyebrow>

          <h2 className="h-section text-[#17241F]">
            <SplitWords text="Antes de perguntar, talvez a resposta esteja aqui." />
          </h2>

          <p className="lead">
            Transparência e clareza sobre como a Vyra cuida da sua empresa e da sua equipe.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className={`rounded-2xl border overflow-hidden transition-colors duration-300 ${isOpen ? 'bg-white border-[#215CA6]/30 shadow-[0_20px_40px_-25px_rgba(33,92,166,0.45)]' : 'bg-[#F5F2EE] border-[#17241F]/8 hover:border-[#17241F]/15'}`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-[#17241F]">
                    {item.q}
                  </span>
                  <div className={`p-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(.2,.9,.2,1.4)] shrink-0 ${isOpen ? 'rotate-180 bg-[#215CA6] text-white' : 'bg-white text-[#215CA6]'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.2, 0.9, 0.2, 1] }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#4C5A54] leading-relaxed border-t border-[#17241F]/5">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
