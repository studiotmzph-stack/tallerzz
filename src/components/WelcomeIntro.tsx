import React, { useCallback, useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  color: string;
}

const COLORS = ['#ff2b1f', '#ff5a3c', '#d40000', '#ff8a70', '#ffffff'];

export function WelcomeIntro({ onComplete }: { onComplete?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const frameRef = useRef<number | null>(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const burst = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2 - 20;
    const next: Particle[] = [];
    for (let i = 0; i < 140; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 6.5;
      next.push({
        x: cx + (Math.random() - 0.5) * 150,
        y: cy + (Math.random() - 0.5) * 150,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        life: 1,
        decay: 0.012 + Math.random() * 0.02,
        size: 1 + Math.random() * 3.2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }
    particlesRef.current = next;

    const tick = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesRef.current = particlesRef.current.filter((p) => p.life > 0);
      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        p.vx *= 0.985;
        p.life -= p.decay;
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });
      ctx.globalAlpha = 1;
      if (particlesRef.current.length > 0) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };
    tick();
  }, []);

  const handleEnter = useCallback(() => {
    if (leaving) return;
    setLeaving(true);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) burst();
    window.setTimeout(() => onComplete?.(), reduced ? 80 : 780);
  }, [burst, leaving, onComplete]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center gap-7 cursor-pointer select-none"
      onClick={handleEnter}
      role="button"
      tabIndex={0}
      aria-label="Entrar a TALLER.ZZ"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleEnter();
        }
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" aria-hidden="true" />
      <img
        src="/logo-rojo.png"
        alt="TALLER.ZZ"
        className={`welcome-logo relative ${leaving ? 'is-leaving' : ''}`}
        draggable={false}
      />
      <span
        className={`font-mono text-[10px] tracking-[0.22em] uppercase text-white/45 transition-opacity duration-300 ${
          leaving ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Tocá para entrar
      </span>
    </div>
  );
}
