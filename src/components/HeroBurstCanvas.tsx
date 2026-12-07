import { useEffect, useRef } from 'react';

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface ShockwaveRing {
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
  lineWidth: number;
}

interface HeroBurstCanvasProps {
  trigger?: boolean;
}

// Module-level guard so the landing particle burst strictly fires once per page landing
let hasLandedBurstPlayed = false;

export default function HeroBurstCanvas({ trigger = true }: HeroBurstCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!trigger || hasLandedBurstPlayed) return;

    // Respect user motion preference
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      hasLandedBurstPlayed = true;
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    hasLandedBurstPlayed = true;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = parent.getBoundingClientRect();
    const width = rect.width || window.innerWidth;
    const height = rect.height || window.innerHeight * 0.9;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    // Originate from the exact geometric center of the Hero section
    const originX = width / 2;
    const originY = height / 2;

    const palette = ['#F5C451', '#FFD97D', '#34D399', '#38BDF8', '#FB7185'];
    const particleCount = 68;

    const particles: BurstParticle[] = Array.from({ length: particleCount }, (_, i) => {
      // Distribute angles with slight organic jitter for an architectural radial burst
      const baseAngle = (i / particleCount) * Math.PI * 2;
      const angle = baseAngle + (Math.random() - 0.5) * 0.25;
      const speed = 1.6 + Math.random() * 5.8;

      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.1 + Math.random() * 2.1,
        alpha: 0.72 + Math.random() * 0.25,
        decay: 0.009 + Math.random() * 0.008,
        color: palette[Math.floor(Math.random() * palette.length)],
        trail: [],
      };
    });

    const rings: ShockwaveRing[] = [
      {
        radius: 6,
        maxRadius: Math.min(width, height) * 0.42,
        alpha: 0.28,
        color: '#F5C451',
        lineWidth: 1.25,
      },
      {
        radius: 2,
        maxRadius: Math.min(width, height) * 0.28,
        alpha: 0.22,
        color: '#34D399',
        lineWidth: 1,
      },
    ];

    let rafId: number;
    let frame = 0;

    // Slight delay (~140ms) so the burst aligns with the Hero headline entrance
    const startTimer = window.setTimeout(() => {
      const render = () => {
        frame++;
        ctx.clearRect(0, 0, width, height);

        let aliveCount = 0;

        // Subtle central flash for the first 18 frames
        if (frame < 18) {
          const flashAlpha = (1 - frame / 18) * 0.24;
          const grad = ctx.createRadialGradient(originX, originY, 0, originX, originY, 160);
          grad.addColorStop(0, `rgba(255, 217, 125, ${flashAlpha})`);
          grad.addColorStop(0.5, `rgba(52, 211, 153, ${flashAlpha * 0.45})`);
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.fillRect(originX - 160, originY - 160, 320, 320);
        }

        // Expanding shockwave rings
        for (const ring of rings) {
          if (ring.alpha > 0.005) {
            aliveCount++;
            ring.radius += (ring.maxRadius - ring.radius) * 0.065;
            ring.alpha *= 0.935;

            ctx.save();
            ctx.beginPath();
            ctx.arc(originX, originY, ring.radius, 0, Math.PI * 2);
            ctx.strokeStyle = ring.color;
            ctx.globalAlpha = ring.alpha;
            ctx.lineWidth = ring.lineWidth;
            ctx.stroke();
            ctx.restore();
          }
        }

        // Particles with micro-trails
        for (const p of particles) {
          if (p.alpha <= 0.008) continue;
          aliveCount++;

          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > 5) p.trail.shift();

          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.962;
          p.vy *= 0.962;
          p.alpha -= p.decay;

          // Draw subtle motion trail
          if (p.trail.length > 1) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(p.trail[0].x, p.trail[0].y);
            for (let t = 1; t < p.trail.length; t++) {
              ctx.lineTo(p.trail[t].x, p.trail[t].y);
            }
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = Math.max(0, p.alpha * 0.35);
            ctx.lineWidth = p.size * 0.7;
            ctx.stroke();
            ctx.restore();
          }

          // Draw crisp spark node
          ctx.save();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fill();
          ctx.restore();
        }

        if (aliveCount > 0 && frame < 200) {
          rafId = requestAnimationFrame(render);
        } else {
          ctx.clearRect(0, 0, width, height);
        }
      };

      rafId = requestAnimationFrame(render);
    }, 140);

    return () => {
      window.clearTimeout(startTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [trigger]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-20"
      aria-hidden="true"
    />
  );
}
