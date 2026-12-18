import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Smartphone, HelpCircle, Search, Star, ExternalLink, ShieldCheck, CreditCard, ArrowRight } from 'lucide-react';
import { Eyebrow, SplitWords, TiltSurface } from './fx';
import appPhoto from '../assets/app-vyra-celular.webp';

interface ColaboradorAreaProps {
  onOpenLogin: () => void;
}

export const ColaboradorArea: React.FC<ColaboradorAreaProps> = ({ onOpenLogin }) => {
  return (
    <section id="beneficios" className="section-y bg-[#F5F2EE] text-[#17241F] relative overflow-hidden border-b border-[#17241F]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="head-block">
          <Eyebrow>Para colaboradores</Eyebrow>

          <h2 className="h-section text-[#17241F]">
            <SplitWords text="Tem Vyra na sua carteira?" />
          </h2>

          <p className="lead">
            Então essa parte é para você. Liberdade, autonomia e facilidade no seu dia a dia.
          </p>
        </div>

        {/* celular com o app + os dois atalhos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden rounded-[32px] aspect-[4/5] max-w-[460px] mx-auto shadow-[0_40px_80px_-40px_rgba(23,36,31,0.55)]">
              <img
                src={appPhoto}
                alt="Celular com o ícone do app Vyra na tela inicial"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <div className="lg:col-span-6 flex flex-col gap-6">
          
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group bg-white rounded-3xl p-8 border border-[#17241F]/8 shadow-[0_20px_50px_-30px_rgba(23,36,31,0.3)] flex flex-col justify-between hover:-translate-y-2 hover:shadow-[0_40px_70px_-30px_rgba(23,36,31,0.4)] hover:border-[#215CA6]/30 transition-all duration-500"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#215CA6]/10 flex items-center justify-center text-[#215CA6] group-hover:bg-[#215CA6] group-hover:text-white group-hover:-rotate-[8deg] transition-all duration-500">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#17241F]">
                Como usar e app
              </h3>
              <p className="text-sm text-[#4C5A54] leading-relaxed">
                Tudo o que você precisa saber, sem complicação: é só passar o cartão na maquininha e acompanhar saldo e extrato em tempo real no app.
              </p>
            </div>
            <button
              onClick={onOpenLogin}
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#215CA6] hover:text-[#184A88] hover:gap-3 transition-all text-left cursor-pointer"
            >
              <span>Acessar área do usuário</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Card 3: Preciso de ajuda */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group bg-white rounded-3xl p-8 border border-[#17241F]/8 shadow-[0_20px_50px_-30px_rgba(23,36,31,0.3)] flex flex-col justify-between hover:-translate-y-2 hover:shadow-[0_40px_70px_-30px_rgba(23,36,31,0.4)] hover:border-[#215CA6]/30 transition-all duration-500"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#215CA6]/10 flex items-center justify-center text-[#215CA6] group-hover:bg-[#215CA6] group-hover:text-white group-hover:-rotate-[8deg] transition-all duration-500">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#17241F]">
                Preciso de ajuda
              </h3>
              <p className="text-sm text-[#4C5A54] leading-relaxed">
                Esqueceu a senha, precisa de 2ª via ou tem alguma dúvida sobre o saldo? Nosso suporte humano resolve via WhatsApp em minutos.
              </p>
            </div>
            <a
              href="https://wa.me/5511999999999?text=Ol%C3%A1,%20preciso%20de%20ajuda%20com%20meu%20cart%C3%A3o%20Vyra"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#215CA6] hover:text-[#184A88] hover:gap-3 transition-all"
            >
              <span>Falar no WhatsApp oficial</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};
