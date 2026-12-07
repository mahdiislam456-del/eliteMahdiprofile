import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { sound } from '../utils/audio';

interface SplashPreloaderProps {
  onComplete: () => void;
}

export default function SplashPreloader({ onComplete }: SplashPreloaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(shouldReduceMotion ? 100 : 0);
  const completedRef = useRef(false);

  const triggerComplete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  // Lock page scroll while preloader covers the viewport
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Allow keyboard Escape / Enter / Space to skip immediately
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        sound.playClick();
        setProgress(100);
        triggerComplete();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [triggerComplete]);

  // Smooth eased progress progression (~1.45s) + brief 100% hold before reveal
  useEffect(() => {
    if (shouldReduceMotion) {
      setProgress(100);
      const timer = window.setTimeout(triggerComplete, 180);
      return () => window.clearTimeout(timer);
    }

    const totalDuration = 1450;
    let startTime: number | null = null;
    let rafId: number;
    let finishTimer: number | undefined;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const t = Math.min(elapsed / totalDuration, 1);

      // Quintic ease-out with subtle mid-stage pacing so 0 -> 100% feels organic
      const eased = 1 - Math.pow(1 - t, 3.2);
      const current = Math.min(100, Math.round(eased * 100));
      setProgress(current);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishTimer = window.setTimeout(() => {
          triggerComplete();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (finishTimer) window.clearTimeout(finishTimer);
    };
  }, [shouldReduceMotion, triggerComplete]);

  const handleSkip = () => {
    sound.playClick();
    setProgress(100);
    triggerComplete();
  };

  const formattedProgress = progress < 10 ? `0${progress}` : `${progress}`;

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        y: shouldReduceMotion ? 0 : -24,
        scale: shouldReduceMotion ? 1 : 1.02,
        transition: {
          duration: shouldReduceMotion ? 0.15 : 0.58,
          ease: [0.16, 1, 0.3, 1],
        },
      }}
      className="fixed inset-0 z-[100] bg-[#060913] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
    >
      {/* Ambient Nocturne Sapphire + Burnished Gold & Jade glow pools */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(245,196,81,0.12)_0%,rgba(56,189,248,0.06)_42%,transparent_72%)] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-[54%] left-[52%] -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-[radial-gradient(circle,rgba(52,211,153,0.08)_0%,transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* Centerpiece Emblem, Brand Wordmark & Precision Progress Bar */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
        {/* Precision Geometric Monogram Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative mb-8"
        >
          <svg
            width="76"
            height="76"
            viewBox="0 0 76 76"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="splash-gold-grad" x1="6" y1="6" x2="70" y2="70" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFD97D" />
                <stop offset="55%" stopColor="#F5C451" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>
              <linearGradient id="splash-sky-grad" x1="70" y1="6" x2="6" y2="70" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#FB7185" />
              </linearGradient>
            </defs>

            {/* Outer architectural diamond frame */}
            <motion.rect
              x="13"
              y="13"
              width="50"
              height="50"
              rx="10"
              transform="rotate(45 38 38)"
              stroke="url(#splash-gold-grad)"
              strokeWidth="1.5"
              initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.95,
                ease: [0.16, 1, 0.3, 1],
              }}
            />

            {/* Inner subtle ring */}
            <motion.circle
              cx="38"
              cy="38"
              r="21"
              stroke="rgba(218, 228, 245, 0.16)"
              strokeWidth="1"
              initial={{ scale: shouldReduceMotion ? 1 : 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.7,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            />

            {/* Monogram 'M' stroke */}
            <motion.path
              d="M26 47V29L38 41L50 29V47"
              stroke="#F7F4EC"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.75,
                delay: 0.18,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </svg>
        </motion.div>

        {/* Brand Wordmark Fade-In */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.65,
            delay: 0.14,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="space-y-2 mb-10"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-gradient-ivory">
            MAHDI ISLAM CHOWDHURY
          </h2>
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#A7B4C9] flex items-center justify-center gap-2.5">
            <span className="text-[#FFD97D]">Software</span>
            <span aria-hidden="true" className="text-[#71809A]">·</span>
            <span className="text-[#34D399]">Systems</span>
            <span aria-hidden="true" className="text-[#71809A]">·</span>
            <span>Sylhet</span>
          </p>
        </motion.div>

        {/* Sleek Progress Bar & Tabular Percentage */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.55,
            delay: 0.24,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="w-full max-w-[290px]"
        >
          {/* Compositor-only scaleX track */}
          <div className="relative h-[3px] w-full bg-[rgba(218,228,245,0.12)] rounded-full overflow-hidden">
            <div
              style={{ transform: `scaleX(${progress / 100})` }}
              className="origin-left h-full w-full bg-gradient-to-r from-[#F5C451] via-[#34D399] to-[#38BDF8] rounded-full transition-transform duration-75 ease-out"
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#A7B4C9] tracking-wider">
              {progress >= 100 ? 'Portfolio Ready' : 'Preparing Portfolio'}
            </span>
            <span className="text-[#FFD97D] font-semibold tabular-nums tracking-wider">
              {formattedProgress}%
            </span>
          </div>
        </motion.div>
      </div>

      {/* Subtle Skip Control at Bottom */}
      <motion.button
        type="button"
        onClick={handleSkip}
        onMouseEnter={() => sound.playHoverClick()}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ delay: 0.35, duration: 0.4 }}
        className="absolute bottom-8 px-4 py-2 text-[11px] font-mono tracking-wider uppercase text-[#A7B4C9] hover:text-[#FFD97D] transition-colors rounded-md cursor-pointer whitespace-nowrap shrink-0"
      >
        Skip Intro
      </motion.button>
    </motion.div>
  );
}
