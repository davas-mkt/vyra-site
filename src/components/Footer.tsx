import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { VyraLogo } from './BrandLogos';
import { ArrowRight, Instagram, Linkedin, Facebook } from 'lucide-react';
import { Magnetic, SplitWords } from './fx';

interface FooterProps {
  onOpenForm: () => void;
  onOpenLogin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenForm, onOpenLogin }) => {
  const ref = useRef<HTMLElement>(null);

  const link = 'relative w-fit text-[#F5F2EE]/80 hover:text-white transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:bg-white after:origin-right after:scale-x-0 hover:after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300';

  return (
    <footer ref={ref} className="bg-[#215CA6] text-[#F5F2EE] pt-16 pb-10 overflow-hidden relative grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-white/20 text-xs sm:text-sm">
          <div className="col-span-2 space-y-4">
            <VyraLogo color="papel" showTagline />
            <p className="text-white/80 max-w-sm leading-relaxed text-xs sm:text-sm">
              Benefícios corporativos inteligentes e humanos. Cuidando de pessoas, gerando economia tributária e fortalecendo empresas.
            </p>
            <div className="flex items-center gap-3 pt-2 text-white/80">
              {[
                { I: Instagram, l: 'Instagram' },
                { I: Linkedin, l: 'LinkedIn' },
                { I: Facebook, l: 'Facebook' },
              ].map(({ I, l }) => (
                <motion.a
                  key={l}
                  href="#"
                  whileHover={{ y: -3, rotate: -8 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2.5 rounded-full bg-white/12 hover:bg-white hover:text-[#215CA6] transition-colors"
                  aria-label={l}
                >
                  <I className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="font-display text-sm font-semibold text-white">Institucional</p>
            <ul className="space-y-2 flex flex-col">
              <li><a href="#empresas" className={link}>Vantagens para o RH</a></li>
                            <li><button onClick={onOpenLogin} className={`${link} text-left cursor-pointer`}>Portal do RH</button></li>
              <li><a href="#contato" className={link}>Solicitar proposta</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-display text-sm font-semibold text-white">Cartões e benefícios</p>
            <ul className="space-y-2 flex flex-col">
              <li><a href="#cartoes" className={link}>Multi Crédito</a></li>
              <li><a href="#cartoes" className={link}>Multi Débito</a></li>
              <li><a href="#cartoes" className={link}>Alimentação</a></li>
              <li><a href="#cartoes" className={link}>Cesta Básica</a></li>
              <li><a href="#cartoes" className={link}>Combustível</a></li>
              <li><a href="#cartoes" className={link}>Presente</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-display text-sm font-semibold text-white">Colaborador e rede</p>
            <ul className="space-y-2 flex flex-col">
                            <li><button onClick={onOpenLogin} className={`${link} text-left cursor-pointer`}>Área do usuário</button></li>
              <li><a href="#estabelecimentos" className={link}>Para estabelecimentos</a></li>
              <li><a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" className={link}>Suporte no WhatsApp</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white/70 text-[11px] font-support">
          <p>© 2026 Vyra Benefícios. Todos os direitos reservados.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>Em conformidade com o PAT • Lei 6.321</span>
            <span>•</span>
            <span>LGPD</span>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Termos de uso</a>
          </div>
        </div>
      </div>

    </footer>
  );
};
