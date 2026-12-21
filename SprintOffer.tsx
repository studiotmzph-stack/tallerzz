import React, { useEffect, useState } from 'react';
import { CAL_SPRINT_URL } from '../utils/retainer';

/**
 * VSL + Sprint de Comunicación Visual.
 * El video se muestra solo si existe public/vsl.mp4.
 */
export function SprintOffer() {
  const [showVsl, setShowVsl] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetch('/vsl.mp4', { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (mounted && res.ok && contentType.includes('video/')) setShowVsl(true);
      })
      .catch(() => {
        // Sin video, la landing sigue funcionando.
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="w-full max-w-[490px] mb-6 flex justify-center">
      <div className="w-full flex flex-col gap-5">
        {showVsl && (
          <div className="w-full">
            <div className="w-full aspect-video bg-black rounded-[18px] overflow-hidden border border-[rgba(255,255,255,0.12)]">
              <video className="w-full h-full object-contain" controls playsInline preload="metadata">
                <source src="/vsl.mp4" type="video/mp4" />
              </video>
            </div>
            <p className="font-mono text-[10px] text-center text-white/35 mt-2 tracking-[0.14em] uppercase">
              60 segundos · el método TALLER.ZZ
            </p>
          </div>
        )}

        <section className="spotlight-card w-full bg-[#121212] rounded-[20px] overflow-hidden border border-[rgba(255,255,255,0.12)] p-[22px] sm:p-[24px]">
          <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.09)] gap-3">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-white/60 font-medium">
              Sprint Imagen con proceso
            </span>
            <span className="font-mono text-[13px] tracking-[0.06em] uppercase text-white font-semibold whitespace-nowrap">
              $750 fundadores
            </span>
          </div>
          <p className="text-[14px] leading-[1.6] text-white/70 mt-4 tracking-[-0.01em]">
            Ordenamos tu archivo en 20 piezas, producimos 3 piezas de proceso listas para publicar
            y armamos el embudo de tu perfil con su landing. De la sesión de registro sale tu banco
            de 20 fotos y 8 videos (vigencia: 12 meses). En 14 días, remoto o presencial.
          </p>
          <p className="font-mono text-[10px] leading-[1.7] text-white/45 mt-4 tracking-[0.04em]">
            INCLUYE: 20 PIEZAS + 3 DE PROCESO + EMBUDO Y LANDING
            <br />
            NO INCLUYE: VENTAS GARANTIZADAS, PAUTA, MANEJO DE TU CUENTA NI AUTOMATIZACIONES
          </p>
          <p className="font-mono text-[10px] text-white/45 mt-4 tracking-[0.04em]">
            15 minutos para ver si tu caso encaja · lunes y miércoles, 16:00–18:00 h
          </p>
          <a
            href={CAL_SPRINT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shimmer-effect w-full h-[48px] mt-4 bg-white hover:bg-neutral-100 text-black font-semibold text-[13px] tracking-tight rounded-[10px] flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-[0.98]"
          >
            <span>Reservar 15 minutos</span>
            <span className="text-black font-mono">→</span>
          </a>
        </section>
      </div>
    </div>
  );
}
