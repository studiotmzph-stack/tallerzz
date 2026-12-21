import React, { useState, useEffect, useRef } from 'react';

interface TypewriterHeroProps {
  onTypingComplete?: () => void;
  active?: boolean;
}

interface TextToken {
  text: string;
  isItalic?: boolean;
}

const HEADLINE_TOKENS: TextToken[] = [
  { text: 'Tu imagen está cobrando\n', isItalic: false },
  { text: 'menos', isItalic: true },
  { text: ' de lo que vale tu trabajo.', isItalic: false },
];

const TOTAL_HEADLINE_CHARS = HEADLINE_TOKENS.reduce((acc, t) => acc + t.text.length, 0);

export function TypewriterHero({
  onTypingComplete,
  active = true,
}: TypewriterHeroProps) {
  const [typedChars, setTypedChars] = useState<number>(0);
  const [isH1Finished, setIsH1Finished] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const onTypingCompleteRef = useRef(onTypingComplete);

  useEffect(() => {
    onTypingCompleteRef.current = onTypingComplete;
  }, [onTypingComplete]);

  useEffect(() => {
    // Si llega ?autostart=1, se salta la animación.
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        setTypedChars(TOTAL_HEADLINE_CHARS);
        setIsH1Finished(true);
        onTypingCompleteRef.current?.();
        return;
      }
    }

    if (!active) return;

    let current = 0;
    const intervalMs = 32;

    const step = () => {
      current += 1;
      if (current >= TOTAL_HEADLINE_CHARS) {
        setTypedChars(TOTAL_HEADLINE_CHARS);
        setIsH1Finished(true);
        onTypingCompleteRef.current?.();
        return;
      }
      setTypedChars(current);
      timerRef.current = setTimeout(step, intervalMs);
    };

    timerRef.current = setTimeout(step, 100);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [active]);

  const handleSkipTyping = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setTypedChars(TOTAL_HEADLINE_CHARS);
    setIsH1Finished(true);
    onTypingCompleteRef.current?.();
  };

  const isComplete = isH1Finished || typedChars >= TOTAL_HEADLINE_CHARS;

  const renderHeadline = () => {
    let cursorOffset = 0;
    return HEADLINE_TOKENS.map((token, idx) => {
      const tokenStart = cursorOffset;
      const tokenEnd = tokenStart + token.text.length;
      cursorOffset = tokenEnd;

      if (typedChars <= tokenStart) return null;

      const visibleSlice = token.text.slice(0, Math.max(0, typedChars - tokenStart));
      const isCurrentlyTypingThisToken =
        !isComplete && typedChars >= tokenStart && typedChars < tokenEnd;

      const cursorElement = isCurrentlyTypingThisToken ? (
        <span
          key={`cursor-${idx}`}
          className="inline-block w-[3px] h-[0.9em] bg-white animate-pulse ml-0.5 align-baseline"
          aria-hidden="true"
        />
      ) : null;

      const parts = visibleSlice.split('\n');
      const renderedText = parts.map((part, pIdx) => (
        <React.Fragment key={pIdx}>
          {part}
          {pIdx < parts.length - 1 && <br />}
        </React.Fragment>
      ));

      if (token.isItalic) {
        return (
          <React.Fragment key={idx}>
            <span className="italic-serif text-white/95">{renderedText}</span>
            {cursorElement}
          </React.Fragment>
        );
      }

      return (
        <React.Fragment key={idx}>
          {renderedText}
          {cursorElement}
        </React.Fragment>
      );
    });
  };

  return (
    <div onClick={handleSkipTyping} className="w-full flex flex-col items-center">
      <section className="w-full text-center px-2 mb-8 min-h-[140px] sm:min-h-[180px] flex items-center justify-center">
        <h1 className="text-[34px] sm:text-[44px] md:text-[54px] font-semibold leading-[1.08] tracking-[-0.035em] text-white text-balance">
          {renderHeadline()}
        </h1>
      </section>

      <section
        className={`w-full max-w-[530px] text-center px-4 mb-10 transition-all duration-1000 ease-out ${
          isComplete
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        <p className="text-[17px] sm:text-[18px] md:text-[19px] leading-[1.65] text-white/75 font-normal tracking-[-0.01em]">
          No es el producto: es lo que se ve antes de hablar con vos.
        </p>
        <p className="text-[17px] sm:text-[18px] md:text-[19px] leading-[1.65] text-white/75 font-normal tracking-[-0.01em] mt-5">
          <span className="text-white">Hacemos visible lo que justifica tu precio.</span>{' '}
          Trabajamos con estudios de arquitectura, interiorismo, marcas del construir/habitar y
          locales premium. Tu archivo de obras, convertido en consultas calificadas: ordenamos,
          producimos las piezas de proceso y dejamos el camino de contacto funcionando.
        </p>
      </section>
    </div>
  );
}
