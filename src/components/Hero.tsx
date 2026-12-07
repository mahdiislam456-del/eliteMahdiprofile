import React, { useState, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { ArrowUpRight, Terminal, Cpu, MapPin } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem } from './ScrollReveal';
import MagneticButton from './MagneticButton';
import HeroBurstCanvas from './HeroBurstCanvas';
import AnimatedCounter from './AnimatedCounter';
import { useScrollVelocityBlur } from '../hooks/useScrollVelocityBlur';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onOpenHire: () => void;
  onOpenTerminal: () => void;
  onOpenCommandPalette?: () => void;
  isRevealed?: boolean;
}

export default function Hero({
  onOpenHire,
  onOpenTerminal,
  onOpenCommandPalette,
  isRevealed = true,
}: HeroProps) {
  const { t } = useLanguage();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const scrollBlurFilter = useScrollVelocityBlur(3);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Multi-speed compositor-only parallax depth layers
  const goldGlowY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -85]);
  const goldGlowX = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -24]);

  const skyGlowY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 115]);
  const skyGlowX = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 28]);

  const ringY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -52]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 22]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -11;
    const rotateY = ((x - centerX) / centerX) * 11;
    setTilt({ x: rotateX, y: rotateY });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50 });
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    sound.playHoverSwoosh();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.11,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.72,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="snap-section relative min-h-[92vh] pt-32 pb-16 px-6 md:px-12 lg:px-20 flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle architectural orbital ring behind portrait side */}
      <div
        className="hidden lg:block absolute top-[46%] right-[8%] -translate-y-1/2 pointer-events-none -z-15"
        aria-hidden="true"
      >
        <motion.div
          style={{ y: ringY, rotate: ringRotate }}
          className="w-[520px] h-[520px] rounded-full border border-[rgba(218,228,245,0.06)] flex items-center justify-center will-change-transform"
        >
          <div className="w-[380px] h-[380px] rounded-full border border-dashed border-[rgba(245,196,81,0.09)]" />
        </motion.div>
      </div>

      {/* Depth Plane 3: Gold/Coral atmospheric glow pool (upward/left counter-drift) */}
      <div
        className="absolute top-[20%] left-[26%] -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10"
        aria-hidden="true"
      >
        <motion.div
          style={{ x: goldGlowX, y: goldGlowY }}
          className="w-[640px] h-[640px] bg-[radial-gradient(circle,rgba(245,196,81,0.13)_0%,rgba(251,113,133,0.04)_44%,transparent_72%)] will-change-transform"
        />
      </div>

      {/* Depth Plane 4: Sky/Jade atmospheric glow pool (faster downward/right drift) */}
      <div
        className="absolute top-[55%] right-[10%] pointer-events-none -z-10"
        aria-hidden="true"
      >
        <motion.div
          style={{ x: skyGlowX, y: skyGlowY }}
          className="w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(56,189,248,0.12)_0%,rgba(16,185,129,0.05)_48%,transparent_74%)] will-change-transform"
        />
      </div>

      {/* One-Time Landing Particle Burst originating from Hero Center */}
      <HeroBurstCanvas trigger={isRevealed} />

      {/* Main Content Container with Scroll-Velocity Motion Blur */}
      <motion.div
        style={{ filter: scrollBlurFilter }}
        className="flex-1 flex flex-col justify-between relative z-10 will-change-[filter]"
      >
        {/* Main 2-Column Split: Typographic hierarchy on left, 3D portrait frame on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center flex-1 relative z-10">
        {/* Left Column: 7 Cols */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isRevealed ? 'visible' : 'hidden'}
          className="lg:col-span-7 flex flex-col justify-center space-y-8"
        >
          {/* Metadata Kicker: Clean unboxed text with rich typographic accents */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#A7B4C9]"
          >
            <span className="flex items-center gap-1.5 text-[#FFD97D] font-semibold">
              <MapPin size={13} className="text-[#F5C451]" />
              {t.hero.university}
            </span>
            <span aria-hidden="true" className="text-[#71809A]">·</span>
            <span>{t.hero.location}</span>
            <span aria-hidden="true" className="text-[#71809A]">·</span>
            <span className="text-[#34D399] font-semibold">{t.hero.department}</span>
          </motion.div>

          {/* Primary Display Headline with Rich Multi-Stop Gradient Typography */}
          <motion.h1
            variants={itemVariants}
            data-glow="heading"
            className="font-display text-[clamp(2.5rem,5.4vw,4.9rem)] font-extrabold tracking-[-0.035em] leading-[1.03] text-gradient-ivory text-balance"
          >
            {t.hero.headlinePrefix}
            <span className="text-gradient-luxe glow-gold">
              {t.hero.headlineAccentOne}
            </span>
            {t.hero.headlineMiddle}
            <span className="text-gradient-jade">
              {t.hero.headlineAccentTwo}
            </span>
            {t.hero.headlineSuffix}
          </motion.h1>

          {/* Lead Paragraph with luminous name highlight */}
          <motion.p
            variants={itemVariants}
            data-glow="body"
            data-glow-delay="0.08s"
            className="text-base md:text-lg text-[#A7B4C9] leading-relaxed max-w-2xl font-light"
          >
            {t.hero.leadPrefix}
            <strong className="text-gradient-gold font-semibold">
              {t.hero.ownerName}
            </strong>
            {t.hero.leadSuffix}
          </motion.p>

          {/* Action Button Row with Magnetic Pull */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <MagneticButton
              as="a"
              href="#projects"
              onClick={() => sound.playClick()}
              className="px-6 py-3.5 bg-gradient-to-r from-[#F5C451] via-[#FFD97D] to-[#F5C451] hover:from-[#FFD97D] hover:to-[#34D399] text-[#060913] text-xs font-mono font-bold uppercase tracking-wider rounded-lg shadow-[0_4px_26px_rgba(245,196,81,0.3)] hover:shadow-[0_8px_34px_rgba(52,211,153,0.42)] transition-all whitespace-nowrap shrink-0"
            >
              <span>{t.hero.ctaProjects}</span>
              <ArrowUpRight size={15} />
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#playground"
              onClick={() => sound.playClick()}
              className="px-6 py-3.5 border border-[rgba(218,228,245,0.2)] hover:border-[#34D399] bg-[#0F1629]/80 hover:bg-[rgba(16,185,129,0.14)] text-[#F7F4EC] text-xs font-mono font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Cpu size={15} className="text-[#34D399]" />
              <span>{t.hero.ctaLab}</span>
            </MagneticButton>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onOpenTerminal();
              }}
              onMouseEnter={() => sound.playHoverClick()}
              className="px-4 py-3.5 text-[#A7B4C9] hover:text-[#F7F4EC] border border-[rgba(218,228,245,0.14)] hover:border-[#38BDF8] bg-[#0F1629]/55 rounded-lg transition-all flex items-center gap-2 text-xs font-mono whitespace-nowrap shrink-0"
              title="Open Developer Terminal Console"
            >
              <Terminal size={15} className="text-[#38BDF8]" />
              <span>{t.hero.ctaTerminal}</span>
            </button>
          </motion.div>

          {/* Subtle keyboard hint line */}
          <motion.div
            variants={itemVariants}
            className="hidden md:flex items-center gap-3 text-[11px] font-mono text-[#71809A] pt-1"
          >
            <span>{t.hero.kbdLabel}</span>
            <span className="text-[#A7B4C9]">{t.hero.kbdNavigate}</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => {
                sound.playSuccess();
                onOpenHire();
              }}
              onMouseEnter={() => sound.playHoverClick()}
              className="text-[#A7B4C9] hover:text-[#FFD97D] transition-colors cursor-pointer"
            >
              {t.hero.kbdContact}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                if (onOpenCommandPalette) {
                  onOpenCommandPalette();
                } else {
                  onOpenTerminal();
                }
              }}
              onMouseEnter={() => sound.playHoverClick()}
              className="text-[#A7B4C9] hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              {t.hero.kbdPalette}
            </button>
          </motion.div>
        </motion.div>

        {/* Right Column: 5 Cols - 3D Tilt Portrait Frame with Dynamic Specular Glare */}
        <motion.div
          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.94 }}
          animate={
            isRevealed
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: shouldReduceMotion ? 1 : 0.94 }
          }
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.85,
            delay: isRevealed ? 0.25 : 0,
            ease: [0.16, 1, 0.3, 1] as const,
          }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: shouldReduceMotion
                ? 'none'
                : `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${
                    isHovered ? 1.025 : 1
                  }, ${isHovered ? 1.025 : 1}, 1)`,
              transition: isHovered
                ? 'transform 0.1s ease-out'
                : 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="relative w-full max-w-[420px] aspect-[4/5] rounded-2xl p-3 bg-gradient-to-b from-[rgba(245,196,81,0.22)] via-[rgba(56,189,248,0.08)] to-transparent border border-[rgba(218,228,245,0.16)] shadow-[0_24px_65px_rgba(0,0,0,0.82)] group cursor-pointer overflow-hidden"
          >
            {/* Specular Light Glare tracking mouse position */}
            <div
              className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
              style={{
                opacity: isHovered ? 0.45 : 0,
                background: `radial-gradient(320px circle at ${glare.x}% ${glare.y}%, rgba(255, 236, 180, 0.24), transparent 65%)`,
              }}
              aria-hidden="true"
            />

            {/* Interior image container */}
            <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#0A1020]">
              <img
                src={PORTFOLIO_OWNER.avatarUrl}
                alt="Mahdi Islam Chowdhury"
                className="w-full h-full object-cover object-[center_15%] filter contrast-105 brightness-95 group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />

              {/* Measured Scrim & Duotone Tint */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/35 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#38BDF8]/20 via-transparent to-[#F5C451]/18 mix-blend-color-dodge pointer-events-none" />

              {/* Top HUD Tag */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono tracking-wider text-[#F7F4EC]/90 bg-[#060913]/75 backdrop-blur-md px-3 py-1.5 rounded-md border border-[rgba(218,228,245,0.16)]">
                <span className="text-[#FFD97D] font-bold">{t.hero.cardHudLeft}</span>
                <span className="text-[#A7B4C9]">{t.hero.cardHudRight}</span>
              </div>

              {/* Bottom Card Identity Strip */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#060913]/88 backdrop-blur-md p-4 rounded-xl border border-[rgba(218,228,245,0.16)]">
                <div className="flex items-center justify-between mb-1.5 gap-2">
                  <span className="font-display font-bold text-sm tracking-wide text-gradient-ivory truncate">
                    {t.hero.ownerName.toUpperCase()}
                  </span>
                  <span className="font-mono text-[9px] text-[#34D399] shrink-0 tracking-wider font-semibold">
                    {t.hero.cardVerified}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#A7B4C9]">
                  <span className="text-[#FFD97D]">{t.hero.cardTag1}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#38BDF8]">{t.hero.cardTag2}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#34D399]">{t.hero.cardTag3}</span>
                </div>
              </div>
            </div>

            {/* Corner metallic brackets */}
            <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-[#F5C451]/80 rounded-tl" />
            <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-[#34D399]/80 rounded-br" />
          </div>
        </motion.div>
      </div>

      {/* Full-width Metric Strip below the split */}
      <ScrollReveal
        staggerChildren={0.1}
        delay={0.35}
        enabled={isRevealed}
        className="mt-16 pt-8 border-t border-[rgba(218,228,245,0.1)] grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 relative z-10"
      >
        <ScrollRevealItem className="flex flex-col">
          <span className="font-display text-3xl md:text-4xl font-extrabold text-gradient-ivory tabular-nums tracking-tight flex items-center gap-1">
            <AnimatedCounter target={3} padZero enabled={isRevealed} />
            <span className="text-[#F5C451] text-2xl">+</span>
          </span>
          <span className="text-xs font-mono text-[#A7B4C9] mt-1 tracking-wider uppercase">
            {t.hero.statArtifacts}
          </span>
        </ScrollRevealItem>

        <ScrollRevealItem className="flex flex-col">
          <span className="font-display text-3xl md:text-4xl font-extrabold text-gradient-ivory tabular-nums tracking-tight flex items-center gap-1">
            <AnimatedCounter target={10} enabled={isRevealed} />
            <span className="text-[#34D399] text-2xl">+</span>
          </span>
          <span className="text-xs font-mono text-[#A7B4C9] mt-1 tracking-wider uppercase">
            {t.hero.statFrameworks}
          </span>
        </ScrollRevealItem>

        <ScrollRevealItem className="flex flex-col">
          <span className="font-display text-3xl md:text-4xl font-extrabold text-gradient-ivory tabular-nums tracking-tight flex items-center gap-1">
            <AnimatedCounter target={100} enabled={isRevealed} />
            <span className="text-[#FB7185] text-2xl">%</span>
          </span>
          <span className="text-xs font-mono text-[#A7B4C9] mt-1 tracking-wider uppercase">
            {t.hero.statLogic}
          </span>
        </ScrollRevealItem>

        <ScrollRevealItem className="flex flex-col">
          <span className="font-display text-3xl md:text-4xl font-extrabold text-gradient-gold tracking-tight">
            {t.hero.statCity}
          </span>
          <span className="text-xs font-mono text-[#A7B4C9] mt-1 tracking-wider uppercase">
            {t.hero.statUniversity}
          </span>
        </ScrollRevealItem>
      </ScrollReveal>
      </motion.div>
    </section>
  );
}
