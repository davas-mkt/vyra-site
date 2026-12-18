import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { User, Building, Users, Sparkles, Send, CheckCircle2, ArrowRight, ArrowLeft, Phone, Mail, MessageSquare } from 'lucide-react';
import { CardShape } from './BrandLogos';
import { CARD_SHAPE } from '../data/vyraPaths';
import { Magnetic, SplitWords, Eyebrow } from './fx';
import { LeadFormData } from '../types';

interface ConversationalFormProps {
  initialBenefit?: string;
  initialEmployees?: number;
  onSuccess?: () => void;
}

export const ConversationalForm: React.FC<ConversationalFormProps> = ({
  initialBenefit = 'Alimentação',
  initialEmployees,
}) => {
  const BENEFIT_OPTIONS = ['Multi Crédito', 'Multi Débito', 'Alimentação', 'Cesta Básica', 'Combustível', 'Presente'];
  const KEYS = ['multi cr', 'multi d', 'aliment', 'cesta', 'combust', 'presente'];
  const matchOption = (raw?: string) => {
    if (!raw) return '';
    const low = raw.toLowerCase();
    const k = KEYS.findIndex((key) => low.includes(key));
    return k >= 0 ? BENEFIT_OPTIONS[k] : '';
  };

  const [step, setStep] = useState(1);
  const [needPick, setNeedPick] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    company: '',
    employees: initialEmployees ? `${initialEmployees} colaboradores` : '11 a 50 pessoas',
    selectedBenefit: matchOption(initialBenefit),
    email: '',
    phone: '',
    notes: '',
  });

  useEffect(() => {
    if (initialBenefit) {
      const opt = matchOption(initialBenefit);
      if (opt) {
        setFormData((prev) => {
          const list = prev.selectedBenefit ? prev.selectedBenefit.split(', ') : [];
          return list.includes(opt) ? prev : { ...prev, selectedBenefit: [...list, opt].join(', ') };
        });
      }
    }
  }, [initialBenefit]);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 4 && !formData.selectedBenefit) {
      setNeedPick(true);
      setTimeout(() => setNeedPick(false), 1600);
      return;
    }
    if (step < 5) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // confete em forma de cartão Vyra
      let shapes: any[] = ['square'];
      try {
        const card = (confetti as any).shapeFromPath({ path: CARD_SHAPE });
        shapes = [card, card, 'circle'];
      } catch {}
      const fire = (ratio: number, opts: any) =>
        confetti({ origin: { y: 0.65 }, colors: ['#215CA6', '#B0CBE8', '#17241F', '#E4DFD6', '#6F9BCB'], shapes, scalar: 1.3, particleCount: Math.floor(160 * ratio), ...opts });
      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 1.1 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.6 });
      fire(0.1, { spread: 120, startVelocity: 45 });
    }, 800);
  };

  return (
    <section id="contato" className="section-y bg-[#F5F2EE] text-[#17241F] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Box Container */}
        <div className="bg-white rounded-[36px] p-8 sm:p-14 border border-[#17241F]/8 shadow-[0_50px_100px_-40px_rgba(23,36,31,0.4)] relative overflow-hidden">
          <div className="absolute -right-24 -top-24 w-72 opacity-[0.08] pointer-events-none"><CardShape color="#215CA6" className="w-full h-auto" /></div>
          
          {!submitted ? (
            <div>
              {/* Form Header */}
              <div className="text-center flex flex-col items-center gap-4 mb-10">
                <Eyebrow>Fale com a gente</Eyebrow>

                <h2 className="h-section text-[#17241F]">
                  <SplitWords text="Vamos valorizar?" />
                </h2>

                <p className="lead">
                  Leva menos de 1 minuto. Sem compromisso, com atendimento humanizado.
                </p>

                {/* Progress Bar */}
                <div className="flex items-center justify-center gap-1.5 mt-5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <motion.span
                      key={i}
                      className="h-2 rounded-[3px] skew-x-[-29deg]"
                      animate={{ width: i === step ? 44 : 22, backgroundColor: i <= step ? '#215CA6' : '#E4DFD6' }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-mono text-[#4C5A54]">
                  Etapa {step} de 5
                </span>
              </div>

              {/* Multi-step Form Content */}
              <form onSubmit={handleNext} className="space-y-6 max-w-xl mx-auto">
                <AnimatePresence mode="wait">
                  
                  {/* Step 1: Name */}
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 40, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, x: -40, filter: 'blur(6px)' }}
                      className="space-y-4"
                    >
                      <label className="block text-lg sm:text-xl font-bold text-[#17241F] text-center">
                        Como podemos chamar você?
                      </label>
                      <div className="relative">
                        <User className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#4C5A54]" />
                        <input
                          type="text"
                          required
                          placeholder="Digite seu nome completo..."
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#F5F2EE] border border-[#17241F]/15 text-base focus:outline-hidden focus:border-[#215CA6] focus:ring-4 focus:ring-[#215CA6]/10 transition-shadow text-[#17241F] font-medium"
                          autoFocus
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Company */}
                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 40, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, x: -40, filter: 'blur(6px)' }}
                      className="space-y-4"
                    >
                      <label className="block text-lg sm:text-xl font-bold text-[#17241F] text-center">
                        Qual é o nome da sua empresa?
                      </label>
                      <div className="relative">
                        <Building className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#4C5A54]" />
                        <input
                          type="text"
                          required
                          placeholder="Nome da sua empresa..."
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#F5F2EE] border border-[#17241F]/15 text-base focus:outline-hidden focus:border-[#215CA6] focus:ring-4 focus:ring-[#215CA6]/10 transition-shadow text-[#17241F] font-medium"
                          autoFocus
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Employees */}
                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 40, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, x: -40, filter: 'blur(6px)' }}
                      className="space-y-4"
                    >
                      <label className="block text-lg sm:text-xl font-bold text-[#17241F] text-center">
                        Quantas pessoas trabalham com você?
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          '1 a 10 pessoas',
                          '11 a 50 pessoas',
                          '51 a 150 pessoas',
                          'Mais de 150 pessoas',
                        ].map((opt) => (
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            whileHover={{ y: -2 }}
                            key={opt}
                            type="button"
                            onClick={() => setFormData({ ...formData, employees: opt })}
                            className={`p-4 rounded-2xl text-sm font-bold border transition-all text-center cursor-pointer ${
                              formData.employees === opt
                                ? 'bg-[#215CA6] text-white border-[#215CA6] shadow-md'
                                : 'bg-[#F5F2EE] border-[#17241F]/10 text-[#17241F] hover:border-[#215CA6]/40'
                            }`}
                          >
                            {opt}
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: What are you looking for */}
                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 40, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, x: -40, filter: 'blur(6px)' }}
                      className="space-y-4"
                    >
                      <label className="block text-lg sm:text-xl font-bold text-[#17241F] text-center">
                        O que você gostaria de contratar inicialmente?
                      </label>
                      <p className="text-center text-xs sm:text-sm text-[#4C5A54] -mt-2">Pode marcar mais de uma opção.</p>
                      <motion.div
                        animate={needPick ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
                        transition={{ duration: 0.4 }}
                        className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
                      >
                        {BENEFIT_OPTIONS.map((b) => {
                          const list = formData.selectedBenefit ? formData.selectedBenefit.split(', ') : [];
                          const on = list.includes(b);
                          return (
                            <motion.button
                              whileTap={{ scale: 0.95 }}
                              whileHover={{ y: -2 }}
                              key={b}
                              type="button"
                              aria-pressed={on}
                              onClick={() => {
                                const next = on ? list.filter((x) => x !== b) : [...list, b];
                                setFormData({ ...formData, selectedBenefit: BENEFIT_OPTIONS.filter((o) => next.includes(o)).join(', ') });
                              }}
                              className={`relative p-3 pl-9 rounded-2xl text-xs sm:text-sm font-bold border transition-all text-left cursor-pointer ${
                                on
                                  ? 'bg-[#215CA6] text-white border-[#215CA6] shadow-md'
                                  : 'bg-[#F5F2EE] border-[#17241F]/10 text-[#17241F] hover:border-[#215CA6]/40'
                              }`}
                            >
                              <span
                                className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 rounded-[5px] border-2 flex items-center justify-center transition-colors ${
                                  on ? 'bg-white border-white' : 'border-[#17241F]/25 bg-white'
                                }`}
                              >
                                <AnimatePresence>
                                  {on && (
                                    <motion.svg
                                      viewBox="0 0 12 12"
                                      className="w-2.5 h-2.5"
                                      initial={{ scale: 0 }}
                                      animate={{ scale: 1 }}
                                      exit={{ scale: 0 }}
                                    >
                                      <motion.path
                                        d="M2 6.5 L5 9 L10 3"
                                        fill="none"
                                        stroke="#215CA6"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 0.25 }}
                                      />
                                    </motion.svg>
                                  )}
                                </AnimatePresence>
                              </span>
                              {b}
                            </motion.button>
                          );
                        })}
                      </motion.div>
                      <AnimatePresence>
                        {needPick && (
                          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center text-xs font-semibold text-[#74222F]">
                            Escolha pelo menos uma opção para continuar.
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}

                  {/* Step 5: Contact details */}
                  {step === 5 && (
                    <motion.div
                      key="step5"
                      initial={{ opacity: 0, x: 40, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, x: -40, filter: 'blur(6px)' }}
                      className="space-y-4"
                    >
                      <label className="block text-lg sm:text-xl font-bold text-[#17241F] text-center">
                        Onde podemos enviar sua proposta?
                      </label>
                      
                      <div className="relative">
                        <Phone className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#4C5A54]" />
                        <input
                          type="tel"
                          required
                          placeholder="WhatsApp com DDD (ex: 11 99999-9999)..."
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#F5F2EE] border border-[#17241F]/15 text-base focus:outline-hidden focus:border-[#215CA6] focus:ring-4 focus:ring-[#215CA6]/10 transition-shadow text-[#17241F]"
                          autoFocus
                        />
                      </div>

                      <div className="relative">
                        <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#4C5A54]" />
                        <input
                          type="email"
                          required
                          placeholder="Seu melhor e-mail corporativo..."
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#F5F2EE] border border-[#17241F]/15 text-base focus:outline-hidden focus:border-[#215CA6] focus:ring-4 focus:ring-[#215CA6]/10 transition-shadow text-[#17241F]"
                        />
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>

                {/* Form Buttons */}
                <div className="flex items-center justify-between pt-6 border-t border-[#17241F]/10">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="px-4 py-2 text-sm font-semibold text-[#4C5A54] hover:text-[#17241F] flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Voltar</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="shine group px-8 py-3.5 rounded-full text-base font-bold bg-[#215CA6] text-white hover:bg-[#184A88] transition-all shadow-lg flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>{step === 5 ? (loading ? 'Enviando...' : 'Receber Proposta') : 'Avançar'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Submission Success State */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-6 max-w-lg mx-auto"
            >
              <motion.div
                initial={{ scale: 0, rotate: -120 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 12 }}
                className="w-20 h-20 rounded-full bg-[#215CA6] text-white mx-auto flex items-center justify-center shadow-[0_20px_40px_-12px_rgba(33,92,166,0.7)]"
              >
                <CheckCircle2 className="w-10 h-10" />
              </motion.div>

              <div className="space-y-3">
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#17241F] leading-tight">
                  Sua empresa acabou de dar o primeiro passo para valorizar mais.
                </h3>
                <p className="text-base text-[#4C5A54]">
                  Obrigado, <strong className="text-[#17241F]">{formData.name}</strong>! Nosso time de consultores entrará em contato com você em breve pelo WhatsApp <strong className="text-[#17241F]">{formData.phone}</strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F5F2EE] border border-[#17241F]/10 text-xs text-[#4C5A54]">
                Um consultor especialista já está preparando um estudo de economia fiscal e proposta de cartões para a <strong>{formData.company}</strong>.
              </div>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setStep(1);
                }}
                className="text-xs font-semibold text-[#215CA6] hover:underline"
              >
                Enviar nova solicitação
              </button>
            </motion.div>
          )}

        </div>

      </div>
    </section>
  );
};
