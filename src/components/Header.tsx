import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import logoHorizontal from '../assets/vyra-logo-horizontal.png';
import { Menu, X, ArrowRight, UserCheck } from 'lucide-react';
import { Magnetic } from './fx';

interface HeaderProps {
  onOpenForm: () => void;
  onOpenLogin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenForm, onOpenLogin }) => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [active, setActive] = useState<string>('');
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 500 && y > prev && !mobileMenuOpen);
  });

  const navLinks = [
    { label: 'Para sua empresa', href: '#empresas' },
    { label: 'Para colaboradores', href: '#beneficios' },
    { label: 'Cartões', href: '#cartoes' },
    { label: 'Para lojistas', href: '#estabelecimentos' },
    { label: 'Fale conosco', href: '#onde-estamos' },
  ];

  // destaca o link da seção visível
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const dark = !scrolled; // por cima do hero floresta

  return (
    <motion.header
      animate={{ y: hidden ? -110 : 0 }}
      transition={{ duration: 0.45, ease: [0.2, 0.9, 0.2, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,padding,box-shadow,border-color] duration-500 ${
        scrolled
          ? 'bg-[#FAF8F5]/80 backdrop-blur-xl border-b border-[#17241F]/8 py-3 shadow-[0_8px_30px_-12px_rgba(23,36,31,0.18)]'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#" aria-label="Vyra Benefícios, início" className="rounded-lg focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#215CA6]">
            {/* logo horizontal oficial (arquivo enviado por José); cor aplicada por máscara: papel no fundo azul, azul no fundo claro */}
            <span
              role="img"
              aria-label="Vyra Benefícios"
              className="block h-[30px] sm:h-[34px] aspect-[640/176] transition-colors duration-300"
              style={{
                backgroundColor: dark ? '#FFFFFF' : '#215CA6',
                WebkitMaskImage: `url(${logoHorizontal})`,
                maskImage: `url(${logoHorizontal})`,
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'left center',
                maskPosition: 'left center',
              }}
            />
          </a>

          <nav className="hidden lg:flex items-center gap-1 relative" onMouseLeave={() => setHoverIdx(null)}>
            {navLinks.map((link, i) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  onMouseEnter={() => setHoverIdx(i)}
                  className={`relative px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap rounded-full transition-colors duration-200 ${
                    dark ? 'text-[#F5F2EE]/85 hover:text-[#F5F2EE]' : 'text-[#17241F]/80 hover:text-[#17241F]'
                  }`}
                >
                  {hoverIdx === i && (
                    <motion.span
                      layoutId="nav-pill"
                      className={`absolute inset-0 rounded-full ${dark ? 'bg-[#F5F2EE]/12' : 'bg-[#17241F]/6'}`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute left-1/2 -bottom-0.5 h-[3px] w-4 -translate-x-1/2 rounded-full bg-[#215CA6] skew-x-[-29deg]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={onOpenLogin}
              className={`px-3 xl:px-3.5 py-2 text-sm font-semibold whitespace-nowrap rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
                dark ? 'text-[#F5F2EE] hover:bg-[#F5F2EE]/12' : 'text-[#17241F] hover:bg-[#17241F]/5'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Entrar</span>
            </button>
            <Magnetic strength={0.25}>
              <button
                onClick={onOpenForm}
                className={`shine px-4 xl:px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap shadow-md hover:shadow-lg transition-colors flex items-center gap-2 group cursor-pointer ${
                  dark ? 'bg-[#F5F2EE] text-[#17241F] hover:bg-white' : 'bg-[#215CA6] text-[#F5F2EE] hover:bg-[#184A88]'
                }`}
              >
                <span>Pedir proposta</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </Magnetic>
          </div>

          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenForm}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold shadow-sm ${dark ? 'bg-[#F5F2EE] text-[#17241F]' : 'bg-[#215CA6] text-[#F5F2EE]'}`}
            >
              Pedir proposta
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${dark && !mobileMenuOpen ? 'text-[#F5F2EE]' : 'text-[#17241F]'}`}
              aria-label="Abrir menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileMenuOpen ? 'x' : 'm'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="block"
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ clipPath: 'polygon(0 0,100% 0,100% 0,0 0)' }}
            animate={{ clipPath: 'polygon(0 0,100% 0,100% 100%,0 100%)' }}
            exit={{ clipPath: 'polygon(0 0,100% 0,100% 0,0 0)' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="sm:hidden absolute top-0 left-0 right-0 -z-10 bg-[#F5F2EE] border-b border-[#17241F]/10 px-4 pt-20 pb-6 shadow-xl space-y-4"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.05 }}
                  className="px-3 py-2.5 text-2xl font-display font-semibold text-[#17241F] hover:text-[#215CA6] rounded-md transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
            <div className="pt-3 border-t border-[#17241F]/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="w-full py-2.5 rounded-xl text-sm font-semibold bg-[#17241F]/8 text-[#17241F] flex items-center justify-center gap-2"
              >
                <UserCheck className="w-4 h-4" />
                <span>Entrar</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenForm();
                }}
                className="w-full py-3 rounded-xl text-base font-bold bg-[#215CA6] text-[#F5F2EE] shadow-md flex items-center justify-center gap-2"
              >
                <span>Quero valorizar minha equipe</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
