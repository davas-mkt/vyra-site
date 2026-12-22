import React, { useEffect, useCallback, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NarrativeScroll } from './components/NarrativeScroll';
import { ProductsShowcase } from './components/ProductsShowcase';
import { TwoSidesSection } from './components/TwoSidesSection';
import { DarkSpotlightCard } from './components/DarkSpotlightCard';
import { ColaboradorArea } from './components/ColaboradorArea';
import { EstablishmentsSection } from './components/EstablishmentsSection';
import { HowItWorks } from './components/HowItWorks';
import { ConversationalForm } from './components/ConversationalForm';
import { ContactSection } from './components/ContactSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';

import { LoginModal } from './components/LoginModal';
import { EstablishmentModal } from './components/EstablishmentModal';
import { FloatingActions } from './components/FloatingActions';
import { CustomCursor, Preloader, ScrollProgress } from './components/fx';
import { IntroVideo, IntroVideoSection } from './components/IntroVideo';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isEstablishmentOpen, setIsEstablishmentOpen] = useState(false);

  const [leadInitialBenefit, setLeadInitialBenefit] = useState<string>('');

  const done = useCallback(() => setLoaded(true), []);
  const introFinished = useCallback(() => setIntroDone(true), []);
  // enquanto a abertura roda, a página por baixo não rola
  useEffect(() => {
    document.documentElement.style.overflow = loaded ? '' : 'hidden';
    if (loaded && !location.hash) window.scrollTo(0, 0);
  }, [loaded]);

  const scrollToContact = () => {
    const el = document.getElementById('contato');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleProductSelect = (productName: string) => {
    setLeadInitialBenefit(productName);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#17241F] flex flex-col relative">
      {/* 1º vídeo de abertura (acelerado), 2º animação de entrada, depois o site */}
      <AnimatePresence>{!introDone && <IntroVideo key="intro" onDone={introFinished} />}</AnimatePresence>
      <AnimatePresence>{introDone && !loaded && <Preloader key="pre" onDone={done} />}</AnimatePresence>
      <CustomCursor />
      <ScrollProgress />

      <Header onOpenLogin={() => setIsLoginOpen(true)} onOpenForm={scrollToContact} />

      <main className="flex-grow">
        <IntroVideoSection ready={loaded} />
        <Hero ready={loaded} onOpenLeadForm={scrollToContact} />
        <TwoSidesSection onOpenForm={scrollToContact} />
        <ProductsShowcase onSelectProductForLead={handleProductSelect} />
        <HowItWorks onOpenForm={scrollToContact} />
        <DarkSpotlightCard />
        <NarrativeScroll />
        <ColaboradorArea onOpenLogin={() => setIsLoginOpen(true)} />
        <EstablishmentsSection onOpenEstablishmentModal={() => setIsEstablishmentOpen(true)} />
        <ConversationalForm initialBenefit={leadInitialBenefit} />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer onOpenForm={scrollToContact} onOpenLogin={() => setIsLoginOpen(true)} />

      <AnimatePresence>
        {isLoginOpen && <LoginModal key="login" isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />}
        {isEstablishmentOpen && (
          <EstablishmentModal key="estab" isOpen={isEstablishmentOpen} onClose={() => setIsEstablishmentOpen(false)} />
        )}
      </AnimatePresence>

      <FloatingActions onOpenLeadForm={scrollToContact} />
    </div>
  );
}
