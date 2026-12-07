import { useMemo } from 'react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { estimateReadingTime } from '../utils/readingTime';
import { ArrowUpRight, Compass, Clock } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem } from './ScrollReveal';
import MagneticButton from './MagneticButton';
import SpotlightCard from './SpotlightCard';
import { useLanguage } from '../context/LanguageContext';

interface AboutSectionProps {
  onOpenHire: () => void;
}

export default function AboutSection({ onOpenHire }: AboutSectionProps) {
  const { language, t } = useLanguage();

  const readingStats = useMemo(() => {
    const segments = [
      `${t.about.p1Prefix}${t.hero.ownerName}${t.about.p1Suffix}`,
      t.about.p2,
      t.about.p3,
      t.about.card1Body,
      t.about.card2Body,
      t.about.card3Body,
    ];
    return estimateReadingTime(segments, 175, language);
  }, [language, t]);

  return (
    <section
      id="about"
      className="snap-section py-24 px-6 md:px-12 lg:px-20 bg-[#060913] relative border-t border-[rgba(218,228,245,0.1)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Staggered Section Header */}
        <ScrollReveal staggerChildren={0.09} className="mb-8">
          <ScrollRevealItem>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#38BDF8] tracking-widest uppercase mb-4 font-semibold">
              <Compass size={14} />
              <span>{t.about.kickerOne}</span>
              <span aria-hidden="true" className="text-[#71809A]">·</span>
              <span className="text-[#FFD97D]">{t.about.kickerTwo}</span>
              <span aria-hidden="true" className="text-[#71809A]">·</span>
              <span
                title={readingStats.label}
                className="inline-flex items-center gap-1.5 text-[#34D399] tabular-nums"
              >
                <Clock size={12} aria-hidden="true" />
                <span>{readingStats.compactLabel}</span>
              </span>
            </div>
          </ScrollRevealItem>

          <ScrollRevealItem>
            <h2
              data-glow="heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gradient-ivory leading-[1.08] text-balance max-w-3xl"
            >
              {t.about.headingPrefix}
              <span className="text-gradient-luxe">{t.about.headingAccent}</span>
              {t.about.headingSuffix}
            </h2>
          </ScrollRevealItem>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Narrative: 7 Cols with ScrollReveal */}
          <ScrollReveal direction="up" delay={0.1} className="lg:col-span-7 space-y-6">
            <p
              data-glow="body"
              className="text-base md:text-lg text-[#F7F4EC]/92 leading-relaxed font-normal"
            >
              {t.about.p1Prefix}
              <strong className="text-gradient-gold font-semibold">
                {t.hero.ownerName}
              </strong>
              {t.about.p1Suffix}
            </p>

            <p
              data-glow="body"
              data-glow-delay="0.06s"
              className="text-sm md:text-base text-[#A7B4C9] leading-relaxed"
            >
              {t.about.p2}
            </p>

            <p
              data-glow="body"
              data-glow-delay="0.12s"
              className="text-sm md:text-base text-[#A7B4C9] leading-relaxed"
            >
              {t.about.p3}
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <MagneticButton
                onClick={() => {
                  sound.playSuccess();
                  onOpenHire();
                }}
                className="px-6 py-3.5 bg-gradient-to-r from-[#F5C451] to-[#FFD97D] hover:from-[#FFD97D] hover:to-[#34D399] text-[#060913] text-xs font-mono font-bold uppercase rounded-lg shadow-[0_4px_24px_rgba(245,196,81,0.28)] flex items-center gap-2 transition-all"
              >
                <span>{t.about.ctaHire}</span>
                <ArrowUpRight size={15} />
              </MagneticButton>

              <a
                href={PORTFOLIO_OWNER.github}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => sound.playHoverClick()}
                className="px-6 py-3.5 border border-[rgba(218,228,245,0.22)] hover:border-[#38BDF8] text-[#F7F4EC] text-xs font-mono font-medium rounded-lg transition-all"
              >
                {t.about.ctaGithub}
              </a>
            </div>
          </ScrollReveal>

          {/* Right Highlights: 5 Cols with ScrollReveal */}
          <ScrollReveal direction="up" delay={0.2} className="lg:col-span-5 space-y-6">
            <SpotlightCard
              spotlightColor="rgba(245, 196, 81, 0.16)"
              className="rounded-2xl p-6 bg-[#0F1629] border border-[rgba(218,228,245,0.14)] space-y-6"
            >
              <div>
                <span className="text-xs font-mono text-[#FFD97D] uppercase tracking-wider font-semibold block mb-2">
                  {t.about.card1Title}
                </span>
                <p className="text-sm text-[#A7B4C9] leading-relaxed">
                  {t.about.card1Body}
                </p>
              </div>

              <div className="pt-4 border-t border-[rgba(218,228,245,0.09)]">
                <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider font-semibold block mb-2">
                  {t.about.card2Title}
                </span>
                <p className="text-sm text-[#A7B4C9] leading-relaxed">
                  {t.about.card2Body}
                </p>
              </div>

              <div className="pt-4 border-t border-[rgba(218,228,245,0.09)]">
                <span className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider font-semibold block mb-2">
                  {t.about.card3Title}
                </span>
                <p className="text-sm text-[#A7B4C9] leading-relaxed">
                  {t.about.card3Body}
                </p>
              </div>
            </SpotlightCard>

            {/* Developer Specs Box */}
            <div className="rounded-xl p-5 bg-[#0A1020] border border-[rgba(218,228,245,0.12)] text-xs font-mono text-[#A7B4C9] space-y-2">
              <div className="flex justify-between gap-4">
                <span>{t.about.specLocationLabel}</span>
                <span className="text-[#F7F4EC] text-right">{t.about.specLocationVal}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>{t.about.specFocusLabel}</span>
                <span className="text-[#FFD97D] text-right">{t.about.specFocusVal}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>{t.about.specStatusLabel}</span>
                <span className="text-[#34D399] text-right">{t.about.specStatusVal}</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
