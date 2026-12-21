import { useState } from 'react';
import { X, CheckCircle2, MessageSquare, Copy, Check } from 'lucide-react';
import {
  generateWhatsAppUrl,
  ApplicationRecord,
  DEFAULT_WHATSAPP_DISPLAY,
  DEFAULT_WHATSAPP_NUMBER,
} from '../utils/retainer';

interface ApplicationModalProps {
  application: ApplicationRecord | null;
  onClose: () => void;
}

export function ApplicationModal({
  application,
  onClose,
}: ApplicationModalProps) {
  const [copied, setCopied] = useState(false);

  if (!application) return null;

  const whatsappUrl = generateWhatsAppUrl(
    application.clientInfo,
    application.sector,
    DEFAULT_WHATSAPP_NUMBER,
    application.investment
  );

  const handleCopyLink = () => {
    navigator.clipboard.writeText(whatsappUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[480px] bg-[#121212] border border-white/20 rounded-[24px] p-6 sm:p-7 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
          aria-label="Cerrar modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span className="font-mono text-[10px] tracking-widest uppercase text-white/60">
            TICKET {application.id} // CONFIRMACIÓN
          </span>
        </div>

        <h3 className="text-2xl font-semibold text-white tracking-tight">
          Postulación Registrada
        </h3>
        <p className="text-xs text-white/60 mt-1">
          Mensual: respuesta por WhatsApp en menos de 2 horas hábiles, sin llamadas.
          <br />
          Sprint: 15 minutos para evaluar encaje.
        </p>

        {/* Resumen del Sistema Mensual */}
        <div className="mt-5 p-4 rounded-xl bg-black/70 border border-white/10 space-y-2.5 font-mono text-xs">
          <div className="flex justify-between items-center text-white/60">
            <span>Cliente / WhatsApp:</span>
            <span className="text-white font-medium">{application.clientInfo}</span>
          </div>
          <div className="flex justify-between items-center text-white/60">
            <span>Sector Seleccionado:</span>
            <span className="text-white font-medium">{application.sector}</span>
          </div>
          {application.investment && (
            <div className="flex justify-between items-center text-white/60">
              <span>Inversión actual:</span>
              <span className="text-white font-medium">{application.investment}</span>
            </div>
          )}
          <div className="flex justify-between items-center text-white/60 border-t border-white/06 pt-2">
            <span>Entregables:</span>
            <span className="text-white font-medium">20 Fotos · 8 Videos</span>
          </div>
          <div className="flex justify-between items-center text-white/60">
            <span>Dedicación mensual:</span>
            <span className="text-white font-medium">3 horas de dedicación al mes</span>
          </div>
          <div className="flex justify-between items-center text-white/60">
            <span>Tiempo a Bóveda:</span>
            <span className="text-emerald-400 font-semibold">5 días hábiles</span>
          </div>
          <div className="flex justify-between items-center text-white/60 border-t border-white/06 pt-2">
            <span>Canal Oficial:</span>
            <span className="text-white font-medium">{DEFAULT_WHATSAPP_DISPLAY}</span>
          </div>
        </div>

        {/* Acciones */}
        <div className="mt-6 space-y-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shimmer-effect w-full h-[48px] bg-white hover:bg-neutral-100 text-black font-semibold text-xs tracking-wide uppercase font-mono rounded-xl flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-[0.98]"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Abrir Chat Directo en WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-[11px] rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copiado' : 'Copiar enlace'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
