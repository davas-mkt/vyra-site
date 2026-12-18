import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Store, Building, MapPin, Phone, Mail, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { VyraLogo, CardShape } from './BrandLogos';

interface EstablishmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EstablishmentModal: React.FC<EstablishmentModalProps> = ({ isOpen, onClose }) => {
  const [tradeName, setTradeName] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [segment, setSegment] = useState('Restaurante / Lanchonete');
  const [city, setCity] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(e) => e.target === e.currentTarget && onClose()} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E1714]/75 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 40, rotateX: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-[32px] max-w-xl w-full p-6 sm:p-10 shadow-2xl border border-[#17241F]/15 relative overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#F5F2EE] text-[#17241F] hover:bg-[#215CA6] hover:text-white hover:rotate-90 transition-all duration-300 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="text-left space-y-2 mb-6">
              <div className="inline-flex items-center gap-2 text-[#215CA6] text-xs font-bold">
                <CardShape className="w-[15px] h-[11px]" color="currentColor" />
                <span>Credenciamento de estabelecimento</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#17241F]">
                Comece a aceitar Vyra
              </h3>
              <p className="text-xs sm:text-sm text-[#4C5A54]">
                Atraia novos clientes e aumente suas vendas diárias com taxas competitivas e liberação rápida.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-[#17241F]  mb-1">
                  Nome fantasia do estabelecimento
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Restaurante Sabor & Arte"
                  value={tradeName}
                  onChange={(e) => setTradeName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#F5F2EE] border border-[#17241F]/15 text-sm font-medium focus:outline-hidden focus:border-[#215CA6] focus:ring-4 focus:ring-[#215CA6]/10 transition-shadow text-[#17241F]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#17241F]  mb-1">
                    CNPJ
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="00.000.000/0001-00"
                    value={cnpj}
                    onChange={(e) => setCnpj(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F2EE] border border-[#17241F]/15 text-sm font-medium focus:outline-hidden focus:border-[#215CA6] focus:ring-4 focus:ring-[#215CA6]/10 transition-shadow text-[#17241F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#17241F]  mb-1">
                    Segmento
                  </label>
                  <select
                    value={segment}
                    onChange={(e) => setSegment(e.target.value)}
                    className="w-full px-3 py-3 rounded-xl bg-[#F5F2EE] border border-[#17241F]/15 text-sm font-semibold text-[#17241F] focus:outline-hidden focus:border-[#215CA6]"
                  >
                    <option value="Restaurante / Lanchonete">Restaurante / Lanchonete</option>
                    <option value="Supermercado / Mercearia">Supermercado / Mercearia</option>
                    <option value="Posto de Combustível">Posto de Combustível</option>
                    <option value="Farmácia / Drogaria">Farmácia / Drogaria</option>
                    <option value="Loja de Conveniência">Loja de Conveniência</option>
                    <option value="Outros Serviços">Outros Serviços</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#17241F]  mb-1">
                    Cidade / UF
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: São Paulo / SP"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F2EE] border border-[#17241F]/15 text-sm font-medium focus:outline-hidden focus:border-[#215CA6] focus:ring-4 focus:ring-[#215CA6]/10 transition-shadow text-[#17241F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#17241F]  mb-1">
                    WhatsApp para contato
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(11) 99999-9999"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F2EE] border border-[#17241F]/15 text-sm font-medium focus:outline-hidden focus:border-[#215CA6] focus:ring-4 focus:ring-[#215CA6]/10 transition-shadow text-[#17241F]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-full text-base font-bold bg-[#215CA6] text-white hover:bg-[#184A88] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <span>{loading ? 'Enviando proposta...' : 'Cadastrar estabelecimento'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[11px] text-[#4C5A54] text-center">
                Você receberá contato de um consultor de credenciamento em até 24 horas úteis.
              </p>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#215CA6]/12 text-[#215CA6] mx-auto flex items-center justify-center shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-display text-2xl font-bold text-[#17241F]">
              Solicitação recebida!
            </h4>
            <p className="text-sm text-[#4C5A54]">
              Obrigado! Nossa equipe de credenciamento entrará em contato via WhatsApp no número <strong>{phone}</strong> para ativar as maquininhas do seu estabelecimento <strong>{tradeName}</strong>.
            </p>
            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#215CA6] text-white text-sm font-bold cursor-pointer"
              >
                Concluir
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};
