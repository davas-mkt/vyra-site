import React from 'react';
import { motion } from 'motion/react';
import { Store, Users, DollarSign, Headset, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Eyebrow, Magnetic, TiltSurface } from './fx';
import { DrawnCardShape } from './fx';

interface EstablishmentsSectionProps {
  onOpenEstablishmentModal: () => void;
}

export const EstablishmentsSection: React.FC<EstablishmentsSectionProps> = ({
  onOpenEstablishmentModal,
}) => {
  const perks = [
    {
      title: 'Alcance novos clientes qualificados',
      desc: 'Milhares de colaboradores de empresas conveniadas na sua região recebem saldos mensais para consumir no seu estabelecimento.',
      icon: <Users className="w-6 h-6 text-[#215CA6]" />
    },
    {
      title: 'Taxas competitivas e repasse pontual',
      desc: 'Condições transparentes sem pegadinhas contratuais. Receba nas principais maquininhas do mercado com rapidez.',
      icon: <DollarSign className="w-6 h-6 text-[#215CA6]" />
    },
    {
      title: 'Processo de adesão 100% simplificado',
      desc: 'Sem burocracia: credenciamento online rápido com ativação em até 24 horas úteis para começar a faturar.',
      icon: <CheckCircle2 className="w-6 h-6 text-[#215CA6]" />
    },
    {
      title: 'Suporte dedicado e material de apoio',
      desc: 'Receba adesivos de sinalização "Aqui tem Vyra" e conte com atendimento rápido por especialistas.',
      icon: <Headset className="w-6 h-6 text-[#215CA6]" />
    }
  ];

  return (
    <section id="estabelecimentos" className="section-y bg-[#FAF8F5] text-[#17241F] relative overflow-hidden border-b border-[#17241F]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="relative overflow-hidden bg-[#F5F2EE] rounded-[36px] p-8 sm:p-14 lg:p-18 border border-[#17241F]/8 shadow-[0_40px_80px_-40px_rgba(23,36,31,0.35)]">
          <div className="absolute -right-16 -bottom-40 w-[360px] opacity-30 pointer-events-none"><DrawnCardShape color="#215CA6" strokeWidth={1} /></div>
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-6 flex flex-col items-start gap-5 text-left">
              <Eyebrow>Para lojistas</Eyebrow>

              <h2 className="h-section text-[#17241F]">
                <span className="whitespace-nowrap">Credenciar-se</span> na Vyra é ter{' '}
                <span className="text-[#215CA6]">mais pessoas e oportunidades.</span>
              </h2>

              <p className="lead !mx-0">
                Faça parte da rede que conecta empresas sólidas, colaboradores engajados e os melhores estabelecimentos comerciais do país.
              </p>

              {/* Action Button */}
              <div className="pt-4">
                <Magnetic><button
                  onClick={onOpenEstablishmentModal}
                  className="shine px-8 py-4 rounded-full text-base font-bold bg-[#215CA6] text-white hover:bg-[#184A88] transition-all shadow-lg hover:shadow-xl flex items-center gap-2 group cursor-pointer"
                >
                  <span>Quero fazer parte da rede</span>
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button></Magnetic>
              </div>
            </div>

            {/* Right Perks Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {perks.map((p, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24, rotate: idx % 2 ? 2 : -2 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6, ease: [0.2, 0.9, 0.2, 1] }}
                  whileHover={{ y: -6 }}
                  className="group p-6 rounded-2xl bg-white border border-[#17241F]/8 shadow-xs hover:border-[#215CA6]/30 hover:shadow-[0_30px_50px_-30px_rgba(33,92,166,0.5)] transition-[border-color,box-shadow] flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="p-3 bg-[#F5F2EE] rounded-xl w-fit group-hover:bg-[#215CA6] [&>svg]:transition-colors group-hover:[&>svg]:text-white transition-colors duration-300">
                      {p.icon}
                    </div>
                    <h4 className="font-display text-lg font-bold text-[#17241F] leading-snug">
                      {p.title}
                    </h4>
                    <p className="text-xs text-[#4C5A54] leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
