import React, { useEffect, useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface WeddingIntroOverlayProps {
  onComplete: () => void;
  isReplay?: boolean;
}

export const WeddingIntroOverlay: React.FC<WeddingIntroOverlayProps> = ({ onComplete, isReplay = false }) => {
  const [stage, setStage] = useState<number>(0); // 0: start, 1: wordmark, 2: line+sprig, 3: rings, 4: tagline, 5: dissolve
  const [isFadingOut, setIsFadingOut] = useState<boolean>(false);

  useEffect(() => {
    // Check prefers-reduced-motion
    if (!isReplay && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    const t1 = setTimeout(() => setStage(1), 200);   // Wordmark fades in
    const t2 = setTimeout(() => setStage(2), 1000);  // Botanical line draws
    const t3 = setTimeout(() => setStage(3), 1900);  // Rings glide and interlock
    const t4 = setTimeout(() => setStage(4), 2800);  // Tagline appears
    const t5 = setTimeout(() => {
      setIsFadingOut(true);
    }, 4200);                                       // Start dissolve
    const t6 = setTimeout(() => {
      onComplete();
    }, 4900);                                       // Fully finish

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
    };
  }, [onComplete, isReplay]);

  const handleSkip = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      onComplete();
    }, 400);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8F5EC] transition-opacity duration-700 select-none ${
        isFadingOut ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100'
      }`}
      style={{ transitionProperty: 'opacity, transform' }}
    >
      {/* Ambient background petals */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-45">
        {[...Array(14)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-amber-200/50 blur-[1px]"
            style={{
              width: `${14 + (i % 4) * 8}px`,
              height: `${18 + (i % 3) * 10}px`,
              left: `${(i * 17 + 5) % 100}%`,
              top: `-30px`,
              animation: `petalFall ${6 + (i % 5) * 2.2}s linear infinite`,
              animationDelay: `${i * 0.35}s`,
              borderRadius: '60% 40% 70% 30% / 40% 60% 40% 60%',
            }}
          />
        ))}
      </div>

      {/* Main Container - Scaled up to Medium-Big Cinematic Size */}
      <div className="relative z-10 flex flex-col items-center max-w-3xl px-8 text-center">
        {/* Step 3: Gold Wedding Rings (Scaled up to Medium-Big) */}
        <div
          className={`relative w-64 sm:w-72 h-36 sm:h-40 mb-6 flex items-center justify-center transition-all duration-1000 ${
            stage >= 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
        >
          {/* Radiant golden halo aura */}
          <div className="absolute w-56 sm:w-64 h-56 sm:h-64 bg-amber-300/25 rounded-full blur-2xl animate-pulse" />

          {/* Left Ring - Medium-Big with diamond */}
          <svg
            className={`w-24 h-24 sm:w-28 sm:h-28 absolute transition-all duration-1000 ${
              stage >= 3 ? 'translate-x-[-18px] sm:translate-x-[-22px] rotate-[-12deg]' : 'translate-x-[-70px] opacity-0'
            }`}
            viewBox="0 0 100 100"
            fill="none"
          >
            <defs>
              <linearGradient id="goldGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5DF9E" />
                <stop offset="35%" stopColor="#D4AF37" />
                <stop offset="70%" stopColor="#8A6F3B" />
                <stop offset="100%" stopColor="#C9A354" />
              </linearGradient>
            </defs>
            <circle
              cx="50"
              cy="50"
              r="38"
              stroke="url(#goldGrad1)"
              strokeWidth="7"
              className="drop-shadow-md"
            />
            {/* Diamond solitaire on left band */}
            <circle cx="50" cy="12" r="5" fill="#FFFFFF" stroke="#8A6F3B" strokeWidth="1.5" />
            <polygon points="50,7 54,12 50,17 46,12" fill="#EBF4F6" />
            <circle cx="50" cy="12" r="2" fill="#FFFFFF" />
          </svg>

          {/* Right Ring - Medium-Big */}
          <svg
            className={`w-24 h-24 sm:w-28 sm:h-28 absolute transition-all duration-1000 ${
              stage >= 3 ? 'translate-x-[18px] sm:translate-x-[22px] rotate-[14deg]' : 'translate-x-[70px] opacity-0'
            }`}
            viewBox="0 0 100 100"
            fill="none"
          >
            <defs>
              <linearGradient id="goldGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8A6F3B" />
                <stop offset="40%" stopColor="#E2C785" />
                <stop offset="80%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#9B7C3F" />
              </linearGradient>
            </defs>
            <circle
              cx="50"
              cy="50"
              r="38"
              stroke="url(#goldGrad2)"
              strokeWidth="7"
              className="drop-shadow-md"
            />
          </svg>

          {/* Sparkle burst at interlock */}
          {stage >= 3 && (
            <div className="absolute z-20 flex items-center justify-center animate-ping">
              <Sparkles className="w-8 h-8 text-amber-500 opacity-90" />
            </div>
          )}
        </div>

        {/* Step 1: Wordmark - Medium-Big, Regal Serif */}
        <h1
          className={`font-serif text-6xl sm:text-7xl md:text-8xl text-[#191F15] font-light tracking-wide transition-all duration-1000 ease-out ${
            stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          Hollis Hall
        </h1>

        <p
          className={`text-xs sm:text-sm md:text-base tracking-[0.35em] uppercase text-mutedGray mt-2.5 transition-all duration-1000 ${
            stage >= 1 ? 'opacity-85 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          Conservatory & Estate
        </p>

        {/* Step 2: SVG Botanical Hairline & Sprig - Medium-Big */}
        <div
          className={`w-80 sm:w-[460px] md:w-[540px] my-6 sm:my-8 flex items-center justify-center transition-all duration-1000 ${
            stage >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <svg className="w-full h-10" viewBox="0 0 360 40" fill="none">
            {/* Center line with animated draw effect */}
            <path
              d="M 10 20 H 155 M 205 20 H 350"
              stroke="#D8D1C4"
              strokeWidth="1.2"
              strokeDasharray="145"
              strokeDashoffset={stage >= 2 ? 0 : 145}
              style={{ transition: 'stroke-dashoffset 1s ease-out' }}
            />
            {/* Center botanical sprig */}
            <g transform="translate(168, 5)">
              <path
                d="M 12 28 C 12 15, 12 6, 12 0"
                stroke="#8A6F3B"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Botanical leaves */}
              <path
                d="M 12 20 C 18 17, 24 18, 26 12 C 20 11, 14 15, 12 20"
                fill="#8A6F3B"
                opacity="0.9"
              />
              <path
                d="M 12 14 C 6 11, 0 12, -2 6 C 4 5, 10 9, 12 14"
                fill="#8A6F3B"
                opacity="0.9"
              />
              <circle cx="12" cy="1" r="2" fill="#8A6F3B" />
            </g>
          </svg>
        </div>

        {/* Step 4: Tagline - Medium-Big Italic Serif */}
        <p
          className={`font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#191F15]/90 tracking-normal transition-all duration-1000 ${
            stage >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          “A lovely place to begin.”
        </p>
      </div>

      {/* Skip button bottom-right */}
      <button
        onClick={handleSkip}
        className="absolute bottom-8 right-8 z-20 flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm uppercase tracking-widest text-mutedGray hover:text-[#191F15] bg-white/80 hover:bg-white backdrop-blur-sm border border-hairline rounded-full transition-all duration-200 shadow-sm cursor-pointer"
      >
        <span>Skip intro</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
