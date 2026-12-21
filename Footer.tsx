import React from 'react';
export function Footer({ onReplayIntro }: { onReplayIntro?: () => void }) {
  return (<footer className="w-full flex items-center justify-between pt-8 border-t border-[rgba(255,255,255,0.09)] mt-4"><span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/35">TALLER.ZZ</span><button type="button" onClick={onReplayIntro} className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/35 hover:text-white">Replay intro</button></footer>);
}
