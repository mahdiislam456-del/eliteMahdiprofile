import { PORTFOLIO_OWNER } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { Mail, ArrowUp, Volume2, VolumeX } from 'lucide-react';
import { useState, useEffect } from 'react';
import ScrollReveal, { ScrollRevealItem } from './ScrollReveal';
import MagneticButton from './MagneticButton';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onOpenHire: () => void;
}

export default function Footer({ onOpenHire }: FooterProps) {
  const { t } = useLanguage();
  const [muted, setMuted] = useState(() => sound.getMuted());

  useEffect(() => {
    return sound.subscribe((isMuted) => {
      setMuted(isMuted);
    });
  }, []);

  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSound = () => {
    sound.toggleMute();
  };

  return (
    <footer
      id="footer"
      className="snap-section-end pt-24 pb-12 px-6 md:px-12 lg:px-20 bg-[#05070F] border-t border-[rgba(218,228,245,0.12)] relative overflow-hidden"
    >
      {/* Upper Footer CTA Strip with Staggered ScrollReveal */}
      <ScrollReveal
        staggerChildren={0.09}
        className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-10"
      >
        <div className="max-w-xl">
          <ScrollRevealItem>
            <div className="flex items-center gap-2 text-xs font-mono text-[#FFD97D] tracking-widest uppercase mb-3 font-semibold">
              <span>{t.footer.kickerOne}</span>
              <span aria-hidden="true" className="text-[#71809A]">·</span>
              <span className="text-[#34D399]">{t.footer.kickerTwo}</span>
            </div>
          </ScrollRevealItem>
          <ScrollRevealItem>
            <h2
              data-glow="heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gradient-ivory leading-[1.05] mb-4"
            >
              {t.footer.headingPrefix}
              <span className="text-gradient-luxe">{t.footer.headingAccent}</span>
            </h2>
          </ScrollRevealItem>
          <ScrollRevealItem>
            <p
              data-glow="body"
              data-glow-delay="0.08s"
              className="text-[#A7B4C9] text-base leading-relaxed"
            >
              {t.footer.lead}
            </p>
          </ScrollRevealItem>
        </div>

        {/* Action Button Strip with Magnetic Pull */}
        <ScrollRevealItem className="w-full lg:w-auto">
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <MagneticButton
              onClick={() => {
                sound.playSuccess();
                onOpenHire();
              }}
              className="flex-1 sm:flex-none px-7 py-4 bg-gradient-to-r from-[#F5C451] to-[#FFD97D] hover:from-[#FFD97D] hover:to-[#34D399] text-[#060913] text-xs font-mono font-bold uppercase tracking-wider rounded-lg shadow-[0_4px_26px_rgba(245,196,81,0.28)] text-center transition-all"
            >
              <span>{t.footer.ctaContact}</span>
            </MagneticButton>
            <a
              href={`mailto:${PORTFOLIO_OWNER.email}`}
              onMouseEnter={() => sound.playHoverClick()}
              className="flex-1 sm:flex-none px-6 py-4 border border-[rgba(218,228,245,0.22)] hover:border-[#38BDF8] text-[#F7F4EC] text-xs font-mono font-medium rounded-lg transition-all text-center flex items-center justify-center gap-2"
            >
              <Mail size={15} className="text-[#38BDF8]" />
              <span>{t.footer.ctaEmail}</span>
            </a>
          </div>
        </ScrollRevealItem>
      </ScrollReveal>

      {/* Social Links & Info Grid with Staggered ScrollReveal */}
      <ScrollReveal
        staggerChildren={0.1}
        delay={0.15}
        className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-[rgba(218,228,245,0.1)] text-xs font-mono"
      >
        <ScrollRevealItem>
          <span className="text-[#71809A] uppercase tracking-wider block mb-2">
            {t.footer.colLocation}
          </span>
          <span className="text-[#F7F4EC]">{t.hero.location}</span>
          <span className="block text-[#A7B4C9] mt-1">{t.hero.university}</span>
        </ScrollRevealItem>

        <ScrollRevealItem>
          <span className="text-[#71809A] uppercase tracking-wider block mb-2">
            {t.footer.colProfiles}
          </span>
          <div className="space-y-1.5">
            <a
              href={PORTFOLIO_OWNER.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sound.playHoverClick()}
              className="text-[#F7F4EC] hover:text-[#FB7185] transition-colors block"
            >
              Instagram @mahdixoneshot
            </a>
            <a
              href={PORTFOLIO_OWNER.facebook}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sound.playHoverClick()}
              className="text-[#F7F4EC] hover:text-[#38BDF8] transition-colors block"
            >
              Facebook Profile
            </a>
            <a
              href={PORTFOLIO_OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sound.playHoverClick()}
              className="text-[#F7F4EC] hover:text-[#FFD97D] transition-colors block"
            >
              GitHub Repository
            </a>
          </div>
        </ScrollRevealItem>

        <ScrollRevealItem>
          <span className="text-[#71809A] uppercase tracking-wider block mb-2">
            {t.footer.colFocus}
          </span>
          <span className="text-[#F7F4EC] block">{t.footer.focusLines[0]}</span>
          <span className="text-[#F7F4EC] block">{t.footer.focusLines[1]}</span>
          <span className="text-[#F7F4EC] block">{t.footer.focusLines[2]}</span>
        </ScrollRevealItem>

        <ScrollRevealItem className="flex flex-col justify-between items-start md:items-end">
          <span className="text-[#71809A] uppercase tracking-wider block mb-2">
            {t.footer.colPrefs}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSound}
              onMouseEnter={() => sound.playHoverClick()}
              className="p-2 rounded bg-[rgba(218,228,245,0.06)] hover:bg-[rgba(218,228,245,0.12)] text-[#A7B4C9] hover:text-[#F7F4EC] transition-all flex items-center gap-1.5"
              title="Toggle Audio Feedback"
            >
              {muted ? (
                <VolumeX size={14} />
              ) : (
                <Volume2 size={14} className="text-[#34D399]" />
              )}
              <span className="text-[10px]">{muted ? t.footer.muted : t.footer.audioOn}</span>
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              onMouseEnter={() => sound.playHoverClick()}
              className="p-2 rounded bg-[rgba(218,228,245,0.06)] hover:bg-[rgba(218,228,245,0.12)] text-[#A7B4C9] hover:text-[#FFD97D] transition-all flex items-center gap-1"
              title="Scroll to Top"
            >
              <ArrowUp size={14} />
              <span className="text-[10px]">{t.footer.top}</span>
            </button>
          </div>
        </ScrollRevealItem>
      </ScrollReveal>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between pt-8 text-[11px] font-mono text-[#71809A] gap-4">
        <div>
          &copy; {new Date().getFullYear()} {t.footer.copyright}
        </div>
        <div className="flex items-center gap-2">
          <span>{t.footer.engineeredWith}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#FFD97D]/80">{t.footer.craftedIn}</span>
        </div>
      </div>
    </footer>
  );
}
