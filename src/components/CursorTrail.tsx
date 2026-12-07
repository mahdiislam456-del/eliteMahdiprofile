import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { PORTFOLIO_THEMES, PortfolioThemeId } from '../data/themes';

interface TrailDot {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

interface CursorTrailProps {
  themeId?: PortfolioThemeId;
}

const MAX_DOTS = 12;
const MIN_SPAWN_DISTANCE = 18;
const MIN_SPAWN_INTERVAL_MS = 32;

export default function CursorTrail({ themeId = 'nocturne' }: CursorTrailProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isPointerVisible, setIsPointerVisible] = useState(false);
  const [dots, setDots] = useState<TrailDot[]>([]);

  const leadX = useMotionValue(-100);
  const leadY = useMotionValue(-100);
  const springX = useSpring(leadX, { stiffness: 460, damping: 32, mass: 0.25 });
  const springY = useSpring(leadY, { stiffness: 460, damping: 32, mass: 0.25 });

  const lastPosRef = useRef({ x: -100, y: -100, time: 0 });
  const idCounterRef = useRef(0);
  const themeRef = useRef(PORTFOLIO_THEMES[themeId]);

  useEffect(() => {
    themeRef.current = PORTFOLIO_THEMES[themeId];
  }, [themeId]);

  // Only enable on devices with a fine mouse/trackpad pointer
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isFinePointer || shouldReduceMotion) {
      setDots([]);
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }

      const { clientX: x, clientY: y } = e;
      leadX.set(x);
      leadY.set(y);
      setIsPointerVisible(true);

      const now = performance.now();
      const dx = x - lastPosRef.current.x;
      const dy = y - lastPosRef.current.y;
      const dist = Math.hypot(dx, dy);

      if (
        dist >= MIN_SPAWN_DISTANCE &&
        now - lastPosRef.current.time >= MIN_SPAWN_INTERVAL_MS
      ) {
        lastPosRef.current = { x, y, time: now };

        const activeTheme = themeRef.current;
        const palette = [
          activeTheme.accent,
          activeTheme.secondary,
          activeTheme.tertiary,
        ];
        const nextId = ++idCounterRef.current;
        const color = palette[nextId % palette.length];
        const size = 4 + (nextId % 3); // 4px - 6px subtle glow dot

        setDots((prev) => [
          ...prev.slice(-(MAX_DOTS - 1)),
          { id: nextId, x, y, size, color },
        ]);
      }
    };

    const handlePointerLeave = () => {
      setIsPointerVisible(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, [isFinePointer, shouldReduceMotion, leadX, leadY]);

  if (!isFinePointer || shouldReduceMotion) return null;

  const activeTheme = PORTFOLIO_THEMES[themeId];

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[80] overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle Spring-Following Lead Glow Dot */}
      <motion.span
        style={{
          x: springX,
          y: springY,
          backgroundColor: activeTheme.accent,
          boxShadow: `0 0 12px ${activeTheme.accent}`,
        }}
        animate={{ opacity: isPointerVisible ? 0.6 : 0, scale: isPointerVisible ? 1 : 0.5 }}
        transition={{ duration: 0.2 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full will-change-transform"
      />

      {/* Fading Glowing Trail Dots */}
      <AnimatePresence>
        {dots.map((dot) => (
          <motion.span
            key={dot.id}
            initial={{ opacity: 0.65, scale: 1 }}
            animate={{ opacity: 0, scale: 0.15 }}
            exit={{ opacity: 0, scale: 0.1 }}
            transition={{
              duration: 0.52,
              ease: [0.16, 1, 0.3, 1],
            }}
            onAnimationComplete={() => {
              setDots((prev) => prev.filter((item) => item.id !== dot.id));
            }}
            style={{
              left: dot.x,
              top: dot.y,
              width: dot.size,
              height: dot.size,
              backgroundColor: dot.color,
              boxShadow: `0 0 10px ${dot.color}`,
            }}
            className="fixed -translate-x-1/2 -translate-y-1/2 rounded-full will-change-[transform,opacity]"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
