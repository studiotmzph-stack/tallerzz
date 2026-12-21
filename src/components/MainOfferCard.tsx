import React, { useState, useRef } from 'react';
import { Camera, Video, Clock, CheckCircle2 } from 'lucide-react';
import {
  validateApplication,
  generateWhatsAppUrl,
  DEFAULT_WHATSAPP_NUMBER,
  CAL_SYSTEM_URL,
} from '../utils/retainer';

interface MainOfferCardProps {
  onApply: (clientInfo: string, sector: string, investment: string) => void;
}

const SECTORS = [
  'Arquitectura / Construcción',
  'Interiorismo / Paisajismo',
  'Marcas del construir/habitar',
  'Locales premium',
];

const INVESTMENT_OPTIONS = ['Menos de $300', '$300 – $800', 'Más de $800'];

export function MainOfferCard({ onApply }: MainOfferCardProps) {
  const [selectedSector, setSelectedSector] = useState<string>(SECTORS[0]);
  const [investment, setInvestment] = useState<string>('');
  const [clientInfo, setClientInfo] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [spotlightStyle, setSpotlightStyle] = useState<React.CSSProperties>({
    '--mouse-x': '50%',
    '--mouse-y': '50%',
    '--spotlight-opacity': 0,
  } as React.CSSProperties);

  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setSpotlightStyle({
      '--mouse-x': `${x}px`,
      '--mouse-y': `${y}px`,
      '--spotlight-opacity': 1,
    } as React.CSSProperties);
  };

  const handleMouseLeave = () => {
    setSpotlightStyle((prev) => ({
      ...prev,
      '--spotlight-opacity': 0,
    } as React.CSSProperties));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateApplication(clientInfo);
    if (!validation.valid) {
      setErrorMessage(validation.error || 'Ingresa tus datos');
      return;
    }
    setErrorMessage('');

    const whatsappUrl = generateWhatsAppUrl(
      clientInfo,
      selectedSector,
      DEFAULT_WHATSAPP_NUMBER,
      investment || undefined
    );
    try {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } catch {
      // Fallback handled by application modal
    }

    onApply(clientInfo, selectedSector, investment);
  };

  return (
    <div className="w-full max-w-[490px] mb-12 flex justify-center">
      <section
        ref={cardRef}
        id="mainOfferCard"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={spotlightStyle}
        className="spotlight-card w-full bg-[#121212] rounded-[24px] overflow-hidden border border-[rgba(255,255,255,0.12)] shadow-2xl relative"
      >
        <div className="p-[22px] sm:p-[24px] relative z-10 pt-6">
          <div className="flex items-center justify-between pb-3.5 border-b border-[rgba(255,255,255,0.09)] gap-3">
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.1em] uppercase text-white/60 font-medium">
              Aplicar al Sprint Imagen con proceso
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-white white-glow animate-pulse"></span>
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-white font-semibold">
                2 CUPOS ACTIVOS
              </span>
            </div>
          </div>

          <ul className="divide-y divide-[rgba(255,255,255,0.08)] py-1">
            <li
              className="card-row-interactive py-3.5 flex items-center justify-between group cursor-default"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-black/70 border border-white/10 flex items-center justify-center text-white/70 group-hover:border-white/30 group-hover:text-white transition-colors">
                  <Camera className="w-3.5 h-3.5" />
                </div>
                <span className="text-[14px] font-semibold tracking-[-0.01em] text-white">
                  20 piezas ordenadas
                </span>
              </div>
              <span className="font-mono text-[12px] text-white/50 group-hover:text-white/80 transition-colors text-right">
                _ desde tu archivo u obra
              </span>
            </li>

            <li
              className="card-row-interactive py-3.5 flex items-center justify-between group cursor-default"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-black/70 border border-white/10 flex items-center justify-center text-white/70 group-hover:border-white/30 group-hover:text-white transition-colors">
                  <Video className="w-3.5 h-3.5" />
                </div>
                <span className="text-[14px] font-semibold tracking-[-0.01em] text-white">
                  3 piezas de proceso
                </span>
              </div>
              <span className="font-mono text-[12px] text-white/50 group-hover:text-white/80 transition-colors text-right">
                _ guionadas, listas para publicar
              </span>
            </li>

            <li
              className="card-row-interactive py-3.5 flex items-center justify-between group cursor-default"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-black/70 border border-white/10 flex items-center justify-center text-white/70 group-hover:border-white/30 group-hover:text-white transition-colors">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                <span className="text-[14px] font-semibold tracking-[-0.01em] text-white">
                  14 días
                </span>
              </div>
              <span className="font-mono text-[12px] text-white/50 group-hover:text-white/80 transition-colors text-right">
                _ de ejecución, remoto o presencial
              </span>
            </li>

            <li
              className="card-row-interactive py-3.5 flex items-center justify-between group cursor-default"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-black/70 border border-white/10 flex items-center justify-center text-white/70 group-hover:border-white/30 group-hover:text-white transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span className="text-[14px] font-semibold tracking-[-0.01em] text-white">
                  Embudo + landing
                </span>
              </div>
              <span className="font-mono text-[12px] text-white/50 group-hover:text-white/80 transition-colors text-right">
                _ perfil → contacto → llamada, funcionando
              </span>
            </li>
          </ul>

          <div className="mt-5 pt-4 border-t border-[rgba(255,255,255,0.09)]">
            <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">
              SELECCIONA TU SECTOR:
            </label>
            <div className="grid grid-cols-2 gap-2" id="profileSelector">
              {SECTORS.map((sector) => {
                const isActive = selectedSector === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => setSelectedSector(sector)}
                    className={`sector-btn py-2.5 px-3 rounded-lg bg-black text-[12px] font-medium tracking-tight text-center transition-all flex items-center justify-center gap-1.5 ${
                      isActive
                        ? 'active text-white border border-white/80 shadow-[0_0_12px_rgba(255,255,255,0.08)]'
                        : 'text-white/60 border border-[rgba(255,255,255,0.1)] hover:text-white hover:border-white/30'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? 'bg-white white-glow' : 'bg-transparent'
                      }`}
                    ></span>
                    <span>{sector}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <form className="mt-4 space-y-3" id="applicationForm" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="clientInfo" className="sr-only">
                Tu nombre y WhatsApp
              </label>
              <input
                id="clientInfo"
                type="text"
                required
                value={clientInfo}
                onChange={(e) => {
                  setClientInfo(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="Tu nombre y WhatsApp"
                className="w-full h-12 bg-black border border-[rgba(255,255,255,0.12)] focus:border-white focus:ring-1 focus:ring-white rounded-[10px] px-4 text-[13px] text-white placeholder-white/35 font-normal tracking-tight outline-none transition-all"
              />
              {errorMessage && (
                <p className="mt-1 text-xs text-rose-400 font-mono tracking-tight">{errorMessage}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="investmentSelector"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2"
              >
                ¿Cuánto invertís hoy en contenido?
              </label>
              <select
                id="investmentSelector"
                value={investment}
                onChange={(e) => setInvestment(e.target.value)}
                className="w-full h-12 bg-black border border-[rgba(255,255,255,0.12)] focus:border-white focus:ring-1 focus:ring-white rounded-[10px] px-4 text-[13px] text-white/75 tracking-tight outline-none transition-all"
              >
                <option value="">Seleccioná una opción</option>
                {INVESTMENT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="shimmer-effect w-full h-[50px] bg-white hover:bg-neutral-100 text-black font-semibold text-[13px] sm:text-[14px] tracking-tight rounded-[10px] flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-[0.98] cursor-pointer"
            >
              <span>Aplicar por uno de los 2 cupos fundadores</span>
              <span className="text-black font-mono">→</span>
            </button>
          </form>

          <a
            href={CAL_SYSTEM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center font-mono text-[10px] text-white/45 hover:text-white/80 mt-3 tracking-[0.04em] underline decoration-white/20 underline-offset-4"
          >
            O agendar 15 min en el calendario →
          </a>

          <p className="font-mono text-[10px] text-center text-white/30 mt-3 tracking-normal leading-[1.7]">
            Sprint: respuesta por WhatsApp en menos de 2 horas hábiles.
            <br />
            Sprint: 15 minutos para evaluar encaje.
          </p>
        </div>
      </section>
    </div>
  );
}
