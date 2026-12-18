import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Phone, Globe, MapPin, ArrowUpRight, Copy, Check, Navigation } from 'lucide-react';
import { Eyebrow, SplitWords } from './fx';
import { VyraSymbol } from './BrandLogos';

/** Contatos oficiais (mesmos dos folders aprovados em 01/12). */
const PHONE_LABEL = '(31) 3835-2645';
const PHONE_TEL = 'tel:+553138352645';
const SITE_LABEL = 'vyrabeneficios.com.br';
const SITE_URL = 'https://vyrabeneficios.com.br';
const ADDRESS_1 = 'Av. João Soares Silva, 21, loja 1';
const ADDRESS_2 = 'Penha · Itabira/MG · 35900-062';
const MAPS_QUERY = encodeURIComponent('Av. João Soares Silva, 21 - Penha, Itabira - MG, 35900-062');
const EMBED = `https://maps.google.com/maps?q=${MAPS_QUERY}&z=17&hl=pt-BR&output=embed`;
const GOOGLE_MAPS = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
const WAZE = `https://waze.com/ul?q=${MAPS_QUERY}&navigate=yes`;

const Item: React.FC<{ icon: React.ReactNode; label: string; children: React.ReactNode; delay?: number }> = ({ icon, label, children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay, ease: [0.2, 0.9, 0.2, 1] }}
    className="flex items-start gap-3.5 py-5 border-b border-[#17241F]/10 last:border-b-0"
  >
    <span className="w-9 h-9 rounded-xl bg-[#215CA6]/8 text-[#215CA6] flex items-center justify-center shrink-0">{icon}</span>
    <div className="min-w-0 pt-0.5">
      <div className="text-xs font-medium text-[#4C5A54] mb-0.5">{label}</div>
      {children}
    </div>
  </motion.div>
);

/** Mapa ilustrado na identidade Vyra (a prévia não permite mapas externos); clicar abre o endereço real no Google Maps. */
const MapArt: React.FC = () => (
  <svg viewBox="0 0 640 440" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
    <rect width="640" height="440" fill="#E9EEF5" />
    {/* quarteirões */}
    {[
      [30, 30, 150, 110], [210, 20, 120, 90], [360, 40, 130, 80], [520, 20, 110, 120],
      [20, 180, 120, 120], [170, 150, 140, 100], [410, 160, 110, 110], [550, 190, 90, 110],
      [40, 340, 150, 90], [230, 300, 130, 120], [400, 320, 120, 110], [550, 340, 90, 100],
    ].map(([x, y, w, h], i) => (
      <rect key={i} x={x} y={y} width={w} height={h} rx="10" fill={i % 3 === 0 ? '#DCE4EE' : '#E2E8F1'} />
    ))}
    {/* área verde */}
    <path d="M440 300 q60 -30 110 10 q30 40 -20 90 q-70 30 -110 -10 q-20 -50 20 -90z" fill="#D5E6DA" opacity="0.9" />
    {/* ruas */}
    <g stroke="#FFFFFF" strokeLinecap="round" fill="none">
      <path d="M-20 140 L660 120" strokeWidth="16" />
      <path d="M-20 300 L660 280" strokeWidth="12" />
      <path d="M190 -20 L170 460" strokeWidth="12" />
      <path d="M380 -20 L350 460" strokeWidth="10" />
      <path d="M540 -20 L520 460" strokeWidth="10" />
      {/* avenida principal, na inclinação de 61° da marca */}
      <path d="M60 470 L330 -20" strokeWidth="26" />
    </g>
    <path d="M60 470 L330 -20" stroke="#B0CBE8" strokeWidth="2" strokeDasharray="10 12" fill="none" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  // mapa real do Google; se o navegador bloquear (como na prévia), mostra o ilustrado
  const [mapState, setMapState] = useState<'loading' | 'ok' | 'blocked'>('loading');
  const loaded = useRef(false);
  const mapRef = useRef<HTMLDivElement>(null);
  // o iframe é lazy: só começa a carregar quando o mapa chega perto da tela
  const mapInView = useInView(mapRef, { once: true, margin: '200px' });
  useEffect(() => {
    const onCsp = (e: SecurityPolicyViolationEvent) => {
      if (/google/.test(e.blockedURI || '') || e.effectiveDirective === 'frame-src' || e.violatedDirective?.startsWith('frame-src'))
        setMapState('blocked');
    };
    document.addEventListener('securitypolicyviolation', onCsp);
    return () => document.removeEventListener('securitypolicyviolation', onCsp);
  }, []);
  useEffect(() => {
    if (!mapInView) return;
    // margem generosa para conexões lentas; o tempo só conta depois que o mapa está visível
    const t = setTimeout(() => !loaded.current && setMapState('blocked'), 12000);
    return () => clearTimeout(t);
  }, [mapInView]);
  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_LABEL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* cópia bloqueada: o número continua visível */
    }
  };

  return (
    <section id="onde-estamos" className="py-20 sm:py-24 lg:py-28 bg-white relative overflow-hidden border-t border-[#17241F]/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="head-block !mb-10 sm:!mb-12">
          <Eyebrow>Contato</Eyebrow>
          <h2 className="font-display font-bold tracking-tight text-[30px] sm:text-[36px] leading-[1.1] text-[#17241F]">
            <SplitWords text="Fale com a Vyra." />
          </h2>
          <p className="text-base text-[#4C5A54] max-w-lg mx-auto [text-wrap:balance]">Passou aqui? Vyrou Benefício. Ligue ou venha até a nossa loja.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* contatos */}
          <div className="lg:col-span-6 flex flex-col">
            <Item icon={<Phone className="w-[18px] h-[18px]" />} label="Telefone">
              <div className="flex flex-wrap items-center gap-3">
                <a href={PHONE_TEL} className="text-[17px] font-semibold text-[#17241F] hover:text-[#215CA6] transition-colors tabular-nums">
                  {PHONE_LABEL}
                </a>
                <button
                  onClick={copyPhone}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#215CA6]/80 hover:text-[#215CA6] cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copiado' : 'Copiar'}
                </button>
              </div>
            </Item>
            <Item icon={<Globe className="w-[18px] h-[18px]" />} label="Site" delay={0.08}>
              <a
                href={SITE_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-[17px] font-semibold text-[#17241F] hover:text-[#215CA6] transition-colors"
              >
                {SITE_LABEL}
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Item>
            <Item icon={<MapPin className="w-[18px] h-[18px]" />} label="Endereço" delay={0.16}>
              <p className="text-[17px] font-semibold text-[#17241F] leading-snug">{ADDRESS_1}</p>
              <p className="text-sm text-[#4C5A54]">{ADDRESS_2}</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3 text-sm font-semibold text-[#215CA6]">
                <a href={GOOGLE_MAPS} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 hover:underline underline-offset-4">
                  <MapPin className="w-4 h-4" />
                  Google Maps
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a href={WAZE} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 hover:underline underline-offset-4">
                  <Navigation className="w-4 h-4" />
                  Waze
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Item>
          </div>

          {/* mapa */}
          <motion.div
            ref={mapRef}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.2, 0.9, 0.2, 1] }}
            className="group lg:col-span-6 relative block aspect-[3/2] sm:aspect-[16/10] w-full lg:max-w-[520px] lg:justify-self-end rounded-[28px] overflow-hidden border border-[#17241F]/8 shadow-[0_30px_60px_-40px_rgba(23,36,31,0.45)] bg-[#E9EEF5]"
          >
            {mapState !== 'blocked' ? (
              <iframe
                title="Mapa: Vyra Benefícios, Av. João Soares Silva, 21, Penha, Itabira/MG"
                src={EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => {
                  loaded.current = true;
                  setMapState((m) => (m === 'blocked' ? m : 'ok'));
                }}
                className="absolute inset-0 w-full h-full border-0 pointer-events-none transition-transform duration-700 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
                <MapArt />
              </div>
            )}

            {/* o mapa inteiro abre a rota no Google Maps (o pino fica sempre no endereço) */}
            <a
              href={GOOGLE_MAPS}
              target="_blank"
              rel="noreferrer"
              aria-label={`Abrir ${ADDRESS_1}, ${ADDRESS_2} no Google Maps`}
              className="absolute inset-0 z-10"
            />

            {/* pino */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full z-20 pointer-events-none flex flex-col items-center">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative flex flex-col items-center"
              >
                <div className="w-12 h-12 rounded-[15px] bg-[#215CA6] shadow-[0_12px_24px_-8px_rgba(33,92,166,0.7)] flex items-center justify-center">
                  <VyraSymbol className="w-7 h-[22px]" color="papel" />
                </div>
                <div className="w-3 h-3 bg-[#215CA6] rotate-45 -mt-1.5" />
              </motion.div>
              <span className="mt-1 w-6 h-2 rounded-full bg-[#17241F]/20 blur-[2px]" />
            </div>
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none w-16 h-16 rounded-full bg-[#215CA6]/15 animate-ping [animation-duration:2.6s]" />

            {/* atalho de rota (o endereço completo já está ao lado) */}
            <div className="absolute right-4 bottom-4 z-20 pointer-events-none inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-md pl-4 pr-3.5 py-2 text-sm font-semibold text-[#215CA6] shadow-md">
              Ver rota <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            {mapState === 'blocked' && <span className="absolute top-4 left-5 z-20 text-[11px] font-medium text-[#4C5A54]/80">Mapa ilustrativo</span>}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
