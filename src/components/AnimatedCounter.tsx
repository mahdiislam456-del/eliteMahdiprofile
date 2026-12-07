import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

interface AnimatedCounterProps {
  target: number;
  padZero?: boolean;
  duration?: number;
  enabled?: boolean;
}

export default function AnimatedCounter({
  target,
  padZero = false,
  duration = 1100,
  enabled = true,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const shouldReduceMotion = useReducedMotion();
  const [value, setValue] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (!enabled || !isInView) return;
    if (shouldReduceMotion) {
      setValue(target);
      return;
    }

    let startTime: number | null = null;
    let rafId: number;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [enabled, isInView, target, duration, shouldReduceMotion]);

  const formatted = padZero && value < 10 ? `0${value}` : `${value}`;

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
    </span>
  );
}
