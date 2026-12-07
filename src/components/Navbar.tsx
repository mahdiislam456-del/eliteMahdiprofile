import { sound } from '../utils/audio';
import { Sparkles } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onOpenHire: () => void;
  activeSectionId?: string;
}

export default function Navbar({ onOpenHire, activeSectionId }: NavbarProps) {
  const { t } = useLanguage();

  const navLinks = [
    { href: '#projects', id: 'projects', label: t.sections.projects },
    { href: '#playground', id: 'playground', label: t.sections.playground },
    { href: '#expertise', id: 'expertise', label: t.sections.expertise },
    { href: '#timeline', id: 'timeline', label: t.sections.timeline },
    { href: '#about', id: 'about', label: t.sections.about },
  ];

  const handleNavClick = () => {
    sound.playClick();
  };

  return (
    <header className="fixed top-0 left-0 w-full h-[64px] z-50 glass-panel border-b border-[rgba(218,228,245,0.12)] px-6 md:px-12 flex items-center justify-between gap-8">
      {/* Zone 1: Single text element wordmark */}
      <a
        href="#hero"
        onClick={handleNavClick}
        onMouseEnter={() => sound.playHoverClick()}
        className="text-base md:text-lg font-extrabold tracking-tight font-display text-gradient-ivory hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
      >
        {t.nav.brand}
      </a>

      {/* Zone 2: 5 concise single-line text navigation links */}
      <nav
        aria-label="Primary"
        className="hidden md:flex items-center gap-7 text-xs font-mono font-medium tracking-wider text-[#A7B4C9]"
      >
        {navLinks.map((link) => {
          const isActive = activeSectionId === link.id;
          return (
            <a
              key={link.id}
              href={link.href}
              onClick={handleNavClick}
              onMouseEnter={() => sound.playHoverClick()}
              className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                isActive
                  ? 'text-[#FFD97D] border-[#F5C451]'
                  : 'border-transparent hover:text-[#F7F4EC] hover:border-[rgba(245,196,81,0.45)]'
              }`}
            >
              {link.label}
            </a>
          );
        })}
      </nav>

      {/* Zone 3: 1 primary action */}
      <div className="shrink-0">
        <MagneticButton
          onClick={() => {
            sound.playSuccess();
            onOpenHire();
          }}
          className="px-5 py-2 text-xs font-mono font-bold text-[#060913] bg-gradient-to-r from-[#F5C451] to-[#FFD97D] hover:from-[#FFD97D] hover:to-[#34D399] rounded-lg shadow-[0_0_24px_rgba(245,196,81,0.28)] hover:shadow-[0_0_28px_rgba(52,211,153,0.4)] whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-all"
        >
          <Sparkles size={13} className="text-[#060913]" />
          <span>{t.nav.hireCta}</span>
        </MagneticButton>
      </div>
    </header>
  );
}
