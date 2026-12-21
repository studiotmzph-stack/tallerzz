import React from 'react';
export function WelcomeIntro({ onComplete }: { onComplete?: () => void }) {
  return (<div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center gap-6" onClick={onComplete}><span className="font-mono text-[13px] tracking-[0.3em] uppercase text-white/80">TALLER.ZZ</span><span className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/40">Tocá para entrar</span></div>);
}
