import React from 'react';
export function Navigation({ onReplayIntro }: { onReplayIntro?: () => void }) {
  return (<header className="w-full flex items-center justify-between pb-8"><span className="font-mono text-[11px] tracking-[0.16em] uppercase text-white/70 font-medium">TALLER.ZZ // DIRECCIÓN VISUAL</span><button type="button" onClick={onReplayIntro} className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40 hover:text-white">Replay intro</button></header>);
}
