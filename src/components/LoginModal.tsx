import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Building2, User, Store, ArrowRight, Lock, ShieldCheck, ExternalLink } from 'lucide-react';
import logoHorizontal from '../assets/vyra-logo-horizontal.png';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'empresa' | 'colaborador' | 'estabelecimento'>('empresa');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setLoginSuccess(true);
    }, 800);
  };

  const getTabDetails = () => {
    switch (activeTab) {
      case 'empresa':
        return {
          title: 'Portal do RH e gestor',
          placeholderId: 'CNPJ da Empresa ou E-mail',
          desc: 'Gerencie pedidos, saldos, admissões e relatórios fiscais do PAT.',
          icon: <Building2 className="w-5 h-5 text-[#215CA6]" />,
        };
      case 'colaborador':
        return {
          title: 'Área do usuário Vyra',
          placeholderId: 'CPF do Titular',
          desc: 'Consulte seu saldo e extrato detalhado, ou bloqueie seu cartão.',
          icon: <User className="w-5 h-5 text-[#215CA6]" />,
        };
      case 'estabelecimento':
        return {
          title: 'Portal do credenciado',
          placeholderId: 'CNPJ do Estabelecimento',
          desc: 'Acompanhe vendas, comprovantes, taxas e previsão de repasses.',
          icon: <Store className="w-5 h-5 text-[#215CA6]" />,
        };
    }
  };

  const current = getTabDetails();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(e) => e.target === e.currentTarget && onClose()} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E1714]/75 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 40, rotateX: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-[32px] max-w-lg w-full p-6 sm:p-10 shadow-2xl border border-[#17241F]/15 relative overflow-hidden"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#F5F2EE] text-[#17241F] hover:bg-[#215CA6] hover:text-white hover:rotate-90 transition-all duration-300 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="text-center space-y-3 mb-8">
          <div className="flex justify-center">
            <span
              role="img"
              aria-label="Vyra Benefícios"
              className="block h-[38px] aspect-[640/176]"
              style={{
                backgroundColor: '#215CA6',
                WebkitMaskImage: `url(${logoHorizontal})`,
                maskImage: `url(${logoHorizontal})`,
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
              }}
            />
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#17241F]">
            Acesso ao sistema
          </h3>
          <p className="text-xs sm:text-sm text-[#4C5A54]">
            Escolha seu perfil de acesso e entre com suas credenciais seguras.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex gap-1 p-1 bg-[#F5F2EE] rounded-2xl mb-6">
          <button
            type="button"
            onClick={() => {
              setActiveTab('empresa');
              setLoginSuccess(false);
            }}
            className={`relative flex-auto basis-0 min-w-0 py-2 px-1.5 sm:px-2 rounded-xl text-[11px] min-[360px]:text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${activeTab === 'empresa' ? 'text-[#17241F]' : 'text-[#4C5A54] hover:text-[#17241F]'}`}
          >
            {activeTab === 'empresa' && <motion.span layoutId="login-tab" className="absolute inset-0 rounded-xl bg-white shadow-sm" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
            <span className="relative">Empresa</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('colaborador');
              setLoginSuccess(false);
            }}
            className={`relative flex-auto basis-0 min-w-0 py-2 px-1.5 sm:px-2 rounded-xl text-[11px] min-[360px]:text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${activeTab === 'colaborador' ? 'text-[#17241F]' : 'text-[#4C5A54] hover:text-[#17241F]'}`}
          >
            {activeTab === 'colaborador' && <motion.span layoutId="login-tab" className="absolute inset-0 rounded-xl bg-white shadow-sm" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
            <span className="relative">Colaborador</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('estabelecimento');
              setLoginSuccess(false);
            }}
            className={`relative flex-auto basis-0 min-w-0 py-2 px-1.5 sm:px-2 rounded-xl text-[11px] min-[360px]:text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${activeTab === 'estabelecimento' ? 'text-[#17241F]' : 'text-[#4C5A54] hover:text-[#17241F]'}`}
          >
            {activeTab === 'estabelecimento' && <motion.span layoutId="login-tab" className="absolute inset-0 rounded-xl bg-white shadow-sm" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
            <span className="relative">Credenciado</span>
          </button>
        </div>

        {!loginSuccess ? (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div className="p-3.5 rounded-2xl bg-[#F5F2EE]/60 border border-[#17241F]/10 flex items-center gap-3">
              <div className="p-2 bg-white rounded-xl shadow-2xs">
                {current.icon}
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#17241F]">
                  {current.title}
                </h4>
                <p className="text-[11px] text-[#4C5A54]">
                  {current.desc}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#17241F]  mb-1">
                Identificação
              </label>
              <input
                type="text"
                required
                placeholder={current.placeholderId}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#F5F2EE] border border-[#17241F]/15 text-sm font-medium focus:outline-hidden focus:border-[#215CA6] focus:ring-4 focus:ring-[#215CA6]/10 transition-shadow text-[#17241F]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-[#17241F] ">
                  Senha
                </label>
                <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" className="text-[11px] font-semibold text-[#215CA6] hover:underline">
                  Esqueci minha senha
                </a>
              </div>
              <input
                type="password"
                required
                placeholder="Digite sua senha..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#F5F2EE] border border-[#17241F]/15 text-sm font-medium focus:outline-hidden focus:border-[#215CA6] focus:ring-4 focus:ring-[#215CA6]/10 transition-shadow text-[#17241F]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-full text-sm font-bold bg-[#215CA6] text-white hover:bg-[#184A88] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Autenticando...' : 'Entrar no sistema'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-3 text-center">
              <span className="text-xs text-[#4C5A54]">
                Ainda não tem acesso?{' '}
                <a href="#contato" onClick={onClose} className="font-bold text-[#215CA6] hover:underline">
                  Fale com a gente
                </a>
              </span>
            </div>
          </form>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#215CA6]/12 text-[#215CA6] mx-auto flex items-center justify-center shadow-md">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h4 className="font-display text-2xl font-bold text-[#17241F]">
              Acesso autorizado!
            </h4>
            <p className="text-xs sm:text-sm text-[#4C5A54]">
              Redirecionando com segurança para a central de gestão do <strong>{current.title}</strong>...
            </p>
            <div className="pt-2">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#215CA6] text-white text-xs font-bold cursor-pointer"
              >
                Fechar janela
              </button>
            </div>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-[#17241F]/10 flex items-center justify-center gap-2 text-[11px] text-[#4C5A54]">
          <Lock className="w-3 h-3 text-[#215CA6]" />
          <span>Ambiente criptografado</span>
        </div>
      </motion.div>
    </motion.div>
  );
};
