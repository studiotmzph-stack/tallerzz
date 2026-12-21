import { useState, useEffect, useCallback } from 'react';
import { Navigation } from './components/Navigation';
import { TypewriterHero } from './components/TypewriterHero';
import { MainOfferCard } from './components/MainOfferCard';
import { SprintOffer } from './components/SprintOffer';
import { ApplicationModal } from './components/ApplicationModal';
import { WelcomeIntro } from './components/WelcomeIntro';
import { Footer } from './components/Footer';
import { createApplicationTicket, ApplicationRecord } from './utils/retainer';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [typingComplete, setTypingComplete] = useState<boolean>(false);
  const [submittedApplication, setSubmittedApplication] = useState<ApplicationRecord | null>(null);

  useEffect(() => {
    // If ?autostart=1 is present, bypass intro immediately
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        setShowIntro(false);
        setTypingComplete(true);
      }
    }
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleTypingComplete = useCallback(() => {
    setTypingComplete(true);
  }, []);

  const handleApply = (clientInfo: string, sector: string, investment: string) => {
    const ticket = createApplicationTicket(clientInfo, sector, undefined, investment);
    setSubmittedApplication(ticket);
  };

  return (
    <div className="bg-black text-white min-h-screen flex flex-col justify-between py-10 px-4 antialiased selection:bg-white selection:text-black relative overflow-x-hidden">
      {/* Pantalla previa minimalista con logo en blanco (estilo imagen adjunta) */}
      {showIntro && (
        <WelcomeIntro
          onComplete={handleIntroComplete}
        />
      )}

      {/* CONTENEDOR CENTRAL */}
      <main className="w-full max-w-[720px] mx-auto flex flex-col items-center flex-1">
        {/* Encabezado e Isotipo Oficial */}
        <Navigation
          onReplayIntro={() => {
            setShowIntro(true);
            setTypingComplete(false);
          }}
        />

        {/* Sección Principal: H1 con mecanografía exclusiva y manifiesto suave */}
        <div className="w-full flex flex-col items-center">
          <TypewriterHero
            active={!showIntro}
            onTypingComplete={handleTypingComplete}
          />

          {/* VSL + Sprint, con el mismo revelado que la tarjeta mensual */}
          <div
            className={`w-full flex justify-center transition-all duration-1000 ease-out delay-200 ${
              typingComplete
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-6 pointer-events-none'
            }`}
          >
            <SprintOffer />
          </div>

          {/* Tarjeta central de oferta con revelado suave tras finalizar el H1 */}
          <div
            className={`w-full flex justify-center transition-all duration-1000 ease-out delay-200 ${
              typingComplete
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-6 pointer-events-none'
            }`}
          >
            <MainOfferCard onApply={handleApply} />
          </div>
        </div>

        {/* Footer Oficial que aparece suavemente */}
        <div
          className={`w-full transition-opacity duration-1000 delay-300 ${
            typingComplete
              ? 'opacity-100 pointer-events-auto'
              : 'opacity-0 pointer-events-none'
          }`}
        >
          <Footer
            onReplayIntro={() => {
              setShowIntro(true);
              setTypingComplete(false);
            }}
          />
        </div>
      </main>

      {/* Modal de confirmación de postulación */}
      <ApplicationModal
        application={submittedApplication}
        onClose={() => setSubmittedApplication(null)}
      />
    </div>
  );
}
