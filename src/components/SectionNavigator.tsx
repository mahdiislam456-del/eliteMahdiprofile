import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { ArrowUp, ArrowDown, Command, Volume2, VolumeX, Mail } from 'lucide-react';
import { sound } from '../utils/audio';

export interface SectionMeta {
  id: string;
  label: string;
}

interface SectionNavigatorProps {
  sections: SectionMeta[];
  activeIndex: number;
  onJumpTo: (index: number) => void;
  onStep: (delta: -1 | 1) => void;
  onOpenHire: () => void;
  onOpenCommandPalette: () => void;
}

export default function SectionNavigator({
  sections,
  activeIndex,
  onJumpTo,
  onStep,
  onOpenHire,
  onOpenCommandPalette,
}: SectionNavigatorProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const scaleX = shouldReduceMotion ? scrollYProgress : smoothScaleX;

  const [muted, setMuted] = useState(() => sound.getMuted());
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [visibilityRatios, setVisibilityRatios] = useState<Record<string, number>>({});

  useEffect(() => {
    return sound.subscribe((isMuted) => setMuted(isMuted));
  }, []);

  // Track exact fraction (0..1) of each section currently visible in the viewport
  useEffect(() => {
    let rafId = 0;

    const measureVisibility = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;
      const next: Record<string, number> = {};

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (!el) {
          next[sec.id] = 0;
          continue;
        }
        const rect = el.getBoundingClientRect();
        const visibleHeight = Math.max(
          0,
          Math.min(rect.bottom, vh) - Math.max(rect.top, 0)
        );
        const targetHeight = Math.max(1, Math.min(rect.height, vh));
        const ratio = Math.max(0, Math.min(1, visibleHeight / targetHeight));
        next[sec.id] = ratio;
      }

      setVisibilityRatios(next);
    };

    const scheduleMeasure = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(measureVisibility);
    };

    measureVisibility();
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleMeasure);
      resizeObserver.observe(document.body);
    }

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      resizeObserver?.disconnect();
    };
  }, [sections]);

  const formattedIndex =
    activeIndex + 1 < 10 ? `0${activeIndex + 1}` : `${activeIndex + 1}`;
  const formattedTotal =
    sections.length < 10 ? `0${sections.length}` : `${sections.length}`;

  const ringRadius = 9.5;
  const ringCircumference = 2 * Math.PI * ringRadius;

  return (
    <>
      {/* Top Gold-Accent Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] bg-[rgba(245,196,81,0.08)] pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          style={{
            scaleX,
            backgroundImage:
              'linear-gradient(90deg, var(--theme-accent-deep, #D99B26), var(--theme-accent, #F5C451), var(--theme-accent-light, #FFD97D))',
            boxShadow: '0 0 12px var(--theme-accent-glow, rgba(245, 196, 81, 0.72))',
          }}
          className="h-full w-full origin-left"
        />
      </div>

      {/* Right-Edge Vertical Section Rail (XL Desktop) */}
      <aside
        aria-label="Section navigation"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2"
      >
        {sections.map((sec, idx) => {
          const isActive = idx === activeIndex;
          const isTooltipVisible = hoveredIndex === idx;
          const secNum = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
          const visibleRatio = visibilityRatios[sec.id] ?? 0;
          const visiblePercent = Math.round(visibleRatio * 100);
          const dashOffset = ringCircumference * (1 - visibleRatio);

          return (
            <div key={sec.id} className="relative flex items-center justify-center">
              {/* Subtle Animated Hover/Focus Tooltip */}
              <AnimatePresence>
                {isTooltipVisible && (
                  <motion.div
                    role="tooltip"
                    initial={{
                      opacity: 0,
                      x: shouldReduceMotion ? 0 : 8,
                      scale: shouldReduceMotion ? 1 : 0.95,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      x: shouldReduceMotion ? 0 : 6,
                      scale: shouldReduceMotion ? 1 : 0.96,
                    }}
                    transition={{
                      duration: shouldReduceMotion ? 0.01 : 0.16,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="pointer-events-none absolute right-full mr-3 flex items-center whitespace-nowrap"
                  >
                    <div
                      className={`relative px-2.5 py-1 rounded-md bg-[#0A1020]/95 backdrop-blur-md border shadow-[0_8px_24px_rgba(0,0,0,0.68)] flex items-center gap-2 text-[11px] font-mono tracking-wide ${
                        isActive
                          ? 'border-[rgba(245,196,81,0.45)] text-[#FFD97D]'
                          : 'border-[rgba(218,228,245,0.16)] text-[#F7F4EC]'
                      }`}
                    >
                      <span
                        className={`text-[10px] tabular-nums ${
                          isActive ? 'text-[#F5C451]' : 'text-[#71809A]'
                        }`}
                      >
                        {secNum}
                      </span>
                      <span aria-hidden="true" className="text-[#71809A]">·</span>
                      <span className="font-medium">{sec.label}</span>
                      {visiblePercent > 0 && (
                        <>
                          <span aria-hidden="true" className="text-[#71809A]">·</span>
                          <span className="text-[10px] text-[#A7B4C9] tabular-nums">
                            {visiblePercent}%
                          </span>
                        </>
                      )}

                      {/* Subtle pointer notch toward rail dot */}
                      <span
                        aria-hidden="true"
                        className={`absolute -right-[4px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#0A1020] border-t border-r ${
                          isActive
                            ? 'border-[rgba(245,196,81,0.45)]'
                            : 'border-[rgba(218,228,245,0.16)]'
                        }`}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Rail Dot Button with Circular Viewport-Visibility Progress Ring */}
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onJumpTo(idx);
                }}
                onMouseEnter={() => {
                  setHoveredIndex(idx);
                  sound.playHoverClick();
                }}
                onMouseLeave={() =>
                  setHoveredIndex((prev) => (prev === idx ? null : prev))
                }
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() =>
                  setHoveredIndex((prev) => (prev === idx ? null : prev))
                }
                aria-label={`Scroll to ${sec.label} (${visiblePercent}% visible)`}
                aria-current={isActive ? 'location' : undefined}
                className="group relative flex items-center justify-center w-6 h-6 rounded-full focus-visible:outline-2 focus-visible:outline-[#F5C451] cursor-pointer"
              >
                {/* Circular Progress Ring */}
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  className="absolute inset-0 -rotate-90 pointer-events-none"
                  aria-hidden="true"
                >
                  {/* Subtle circular track */}
                  <circle
                    cx="12"
                    cy="12"
                    r={ringRadius}
                    fill="none"
                    stroke={
                      isActive || isTooltipVisible
                        ? 'rgba(218, 228, 245, 0.2)'
                        : 'rgba(218, 228, 245, 0.1)'
                    }
                    strokeWidth="1.35"
                  />
                  {/* Dynamic viewport-visibility progress arc */}
                  {visibleRatio > 0.01 && (
                    <motion.circle
                      cx="12"
                      cy="12"
                      r={ringRadius}
                      fill="none"
                      stroke={
                        isActive
                          ? 'var(--theme-accent, #F5C451)'
                          : 'var(--theme-accent-light, #FFD97D)'
                      }
                      strokeOpacity={isActive ? 0.98 : 0.62}
                      strokeWidth={isActive ? 1.75 : 1.45}
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      initial={false}
                      animate={{ strokeDashoffset: dashOffset }}
                      transition={{
                        duration: shouldReduceMotion ? 0.01 : 0.12,
                        ease: 'easeOut',
                      }}
                      style={{
                        filter: isActive
                          ? 'drop-shadow(0 0 4px var(--theme-accent-glow, rgba(245, 196, 81, 0.65)))'
                          : undefined,
                      }}
                    />
                  )}
                </svg>

                {/* Center Dot */}
                <span
                  className={`relative z-10 block rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-2 h-2 bg-gradient-to-br from-[#FFD97D] to-[#F5C451] shadow-[0_0_10px_rgba(245,196,81,0.85)]'
                      : isTooltipVisible
                        ? 'w-1.5 h-1.5 bg-[#F7F4EC] shadow-[0_0_6px_rgba(247,244,236,0.45)]'
                        : 'w-1.5 h-1.5 bg-[rgba(218,228,245,0.34)] group-hover:bg-[#F7F4EC]'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </aside>

      {/* Bottom-Right Compact Keyboard & Utility Command Dock (Desktop md+) */}
      <div className="hidden md:flex fixed bottom-5 right-6 z-40 items-center gap-1.5 px-3 py-1.5 rounded-xl glass-panel border border-[rgba(218,228,245,0.14)] shadow-[0_12px_32px_rgba(0,0,0,0.65)] text-[11px] font-mono text-[#A7B4C9]">
        {/* Section Counter */}
        <span className="px-1.5 text-[#F7F4EC] tabular-nums font-semibold">
          <span className="text-[#FFD97D]">{formattedIndex}</span>
          <span className="text-[#71809A]">/{formattedTotal}</span>
        </span>

        <span className="h-3.5 w-px bg-[rgba(218,228,245,0.14)]" aria-hidden="true" />

        {/* Arrow Up / Down Section Steppers */}
        <button
          type="button"
          onClick={() => onStep(-1)}
          onMouseEnter={() => sound.playHoverClick()}
          disabled={activeIndex === 0}
          title="Previous section (Up Arrow)"
          aria-label="Previous section"
          className="p-1.5 rounded-md hover:bg-[rgba(218,228,245,0.08)] hover:text-[#F7F4EC] disabled:opacity-30 disabled:pointer-events-none transition-colors"
        >
          <ArrowUp size={13} />
        </button>
        <button
          type="button"
          onClick={() => onStep(1)}
          onMouseEnter={() => sound.playHoverClick()}
          disabled={activeIndex === sections.length - 1}
          title="Next section (Down Arrow)"
          aria-label="Next section"
          className="p-1.5 rounded-md hover:bg-[rgba(218,228,245,0.08)] hover:text-[#F7F4EC] disabled:opacity-30 disabled:pointer-events-none transition-colors"
        >
          <ArrowDown size={13} />
        </button>

        <span className="h-3.5 w-px bg-[rgba(218,228,245,0.14)]" aria-hidden="true" />

        {/* Contact Shortcut ('C') */}
        <button
          type="button"
          onClick={() => {
            sound.playSuccess();
            onOpenHire();
          }}
          onMouseEnter={() => sound.playHoverClick()}
          title="Open Contact Drawer (Shortcut: C)"
          className="px-2 py-1 rounded-md hover:bg-[rgba(245,196,81,0.16)] hover:text-[#FFD97D] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <Mail size={12} className="text-[#F5C451]" />
          <span className="text-[10px]">C</span>
        </button>

        {/* Command Palette Shortcut ('Cmd+K') */}
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onOpenCommandPalette();
          }}
          onMouseEnter={() => sound.playHoverClick()}
          title="Open Command Palette (Shortcut: Cmd/Ctrl + K)"
          className="px-2 py-1 rounded-md hover:bg-[rgba(56,189,248,0.16)] hover:text-[#38BDF8] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Command size={12} className="text-[#38BDF8]" />
          <span className="text-[10px]">⌘K</span>
        </button>

        {/* Sound Engine Toggle */}
        <button
          type="button"
          onClick={() => sound.toggleMute()}
          onMouseEnter={() => sound.playHoverClick()}
          title={muted ? 'Enable UI Audio' : 'Mute UI Audio'}
          aria-label={muted ? 'Enable UI Audio' : 'Mute UI Audio'}
          className={`p-1.5 rounded-md transition-colors ${
            muted
              ? 'text-[#71809A] hover:text-[#F7F4EC]'
              : 'text-[#34D399] bg-[rgba(52,211,153,0.12)]'
          }`}
        >
          {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
        </button>
      </div>
    </>
  );
}
