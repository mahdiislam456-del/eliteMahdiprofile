import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { sound } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export default function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();

  useEffect(() => {
    let rafId = 0;

    const checkScrollPastHero = () => {
      rafId = 0;
      const heroEl = document.getElementById('hero');
      const pastHero = heroEl
        ? heroEl.getBoundingClientRect().bottom <= 80
        : window.scrollY > window.innerHeight * 0.85;

      setIsVisible((prev) => (prev === pastHero ? prev : pastHero));
    };

    const scheduleCheck = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(checkScrollPastHero);
    };

    checkScrollPastHero();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, []);

  const handleScrollToTop = () => {
    sound.playClick();
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          key="back-to-top"
          type="button"
          onClick={handleScrollToTop}
          onMouseEnter={() => sound.playHoverClick()}
          title={t.palette.returnTop}
          aria-label={t.palette.returnTop}
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 12,
            scale: shouldReduceMotion ? 1 : 0.9,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 10,
            scale: shouldReduceMotion ? 1 : 0.92,
          }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.22,
            ease: [0.16, 1, 0.3, 1],
          }}
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
          className="group fixed bottom-5 right-5 md:bottom-[70px] md:right-6 z-40 w-10 h-10 rounded-full glass-panel border border-[rgba(218,228,245,0.18)] hover:border-[var(--theme-accent,#F5C451)] text-[#A7B4C9] hover:text-[var(--theme-accent-light,#FFD97D)] shadow-[0_12px_32px_rgba(0,0,0,0.68)] hover:shadow-[0_0_24px_var(--theme-accent-glow,rgba(245,196,81,0.32))] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5C451]"
        >
          <ArrowUp
            size={16}
            className="transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
