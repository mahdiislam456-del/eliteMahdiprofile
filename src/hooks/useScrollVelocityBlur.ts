import {
  MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';

/**
 * Returns a GPU-composited CSS filter MotionValue (`blur(...)`) driven by
 * smoothed vertical scroll velocity. Remains crystal-sharp (`none`) during
 * rest or gentle reading scrolls, ramping subtly up to `maxBlurPx` during
 * rapid scrolling—and stays `'none'` when reduced motion is preferred.
 */
export function useScrollVelocityBlur(
  maxBlurPx = 3,
  deadzoneSpeed = 280,
  peakSpeed = 2400
): MotionValue<string> {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 280,
    damping: 38,
    mass: 0.35,
  });

  return useTransform(smoothVelocity, (v) => {
    if (shouldReduceMotion) return 'none';
    const speed = Math.abs(v);
    if (speed <= deadzoneSpeed) return 'none';
    const normalized = Math.min((speed - deadzoneSpeed) / peakSpeed, 1);
    const blurPx = (normalized * maxBlurPx).toFixed(2);
    return `blur(${blurPx}px)`;
  });
}
