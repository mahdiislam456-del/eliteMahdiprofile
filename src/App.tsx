import { useState, useEffect, useCallback, useMemo } from 'react';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import InteractiveCanvas from './components/InteractiveCanvas';
import SplashPreloader from './components/SplashPreloader';
import Hero from './components/Hero';
import MarqueeRibbon from './components/MarqueeRibbon';
import ProjectDeck from './components/ProjectDeck';
import LiveCoverGenerator from './components/LiveCoverGenerator';
import SkillsMatrix from './components/SkillsMatrix';
import TimelineSection from './components/TimelineSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import ContactDrawer from './components/ContactDrawer';
import TerminalModal from './components/TerminalModal';
import CommandPalette from './components/CommandPalette';
import CursorTrail from './components/CursorTrail';
import BackToTopButton from './components/BackToTopButton';
import SectionNavigator, { SectionMeta } from './components/SectionNavigator';
import { PORTFOLIO_THEMES, PortfolioThemeId } from './data/themes';
import { LanguageCode, TRANSLATIONS } from './data/i18n';
import { LanguageProvider } from './context/LanguageContext';
import { sound } from './utils/audio';
import { startGlobalGlowObserver } from './utils/glowObserver';

const SECTION_IDS = [
  'hero',
  'projects',
  'playground',
  'expertise',
  'timeline',
  'about',
  'footer',
] as const;

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isContentRevealed, setIsContentRevealed] = useState(false);
  const [isHireOpen, setIsHireOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [activeTheme, setActiveTheme] = useState<PortfolioThemeId>(() => {
    try {
      const saved = window.localStorage.getItem('portfolio-theme') as PortfolioThemeId | null;
      if (saved && saved in PORTFOLIO_THEMES) return saved;
    } catch {
      // Ignore storage restrictions
    }
    return 'nocturne';
  });
  const [language, setLanguage] = useState<LanguageCode>(() => {
    try {
      const saved = window.localStorage.getItem('portfolio-lang');
      if (saved === 'en' || saved === 'bn') return saved;
    } catch {
      // Ignore storage restrictions
    }
    return 'en';
  });

  const sections: SectionMeta[] = useMemo(() => {
    const labels = TRANSLATIONS[language].sections;
    return SECTION_IDS.map((id) => ({ id, label: labels[id] }));
  }, [language]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme);
    try {
      window.localStorage.setItem('portfolio-theme', activeTheme);
    } catch {
      // Ignore storage restrictions
    }
  }, [activeTheme]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem('portfolio-lang', language);
    } catch {
      // Ignore storage restrictions
    }
  }, [language]);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
    setIsContentRevealed(true);
  }, []);

  // Trigger viewport-based glow-in observer on headings & paragraphs after preloader reveal
  useEffect(() => {
    if (!isContentRevealed) return;
    const observer = startGlobalGlowObserver();
    return () => observer.disconnect();
  }, [isContentRevealed]);

  // Scroll-spy to track active section index smoothly
  useEffect(() => {
    const updateActiveSection = () => {
      const viewportAnchor = window.scrollY + window.innerHeight * 0.32;
      let currentIdx = 0;

      for (let i = 0; i < SECTION_IDS.length; i++) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= viewportAnchor) {
          currentIdx = i;
        }
      }

      // Snap to last section when scrolled to bottom
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        currentIdx = SECTION_IDS.length - 1;
      }

      setActiveSectionIndex(currentIdx);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  const jumpToSection = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(SECTION_IDS.length - 1, index));
    const el = document.getElementById(SECTION_IDS[clamped]);
    if (el) {
      sound.playClick();
      el.scrollIntoView({
        behavior: 'smooth',
        block: clamped === SECTION_IDS.length - 1 ? 'end' : 'start',
      });
    }
  }, []);

  const stepSection = useCallback(
    (delta: -1 | 1) => {
      const targetIndex = Math.max(
        0,
        Math.min(SECTION_IDS.length - 1, activeSectionIndex + delta)
      );
      if (targetIndex !== activeSectionIndex) {
        jumpToSection(targetIndex);
      }
    },
    [activeSectionIndex, jumpToSection]
  );

  // Global keyboard navigation & shortcuts:
  // - Cmd/Ctrl + K: toggle Command Palette dock
  // - C / c: open Contact Drawer
  // - ArrowDown / PageDown & ArrowUp / PageUp: smoothly scroll through sections
  // - Escape: close open overlay
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showSplash) return;

      // 1. Command Palette shortcut (works even when typing unless modifier missing)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        sound.playClick();
        setIsCommandPaletteOpen((prev) => !prev);
        return;
      }

      // Ignore navigation/drawer shortcuts while typing in inputs, textareas, selects, or editable nodes
      const target = e.target as HTMLElement | null;
      const isEditing =
        !!target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (isEditing) return;

      // 2. Escape closes active palette/drawer/terminal
      if (e.key === 'Escape') {
        if (isCommandPaletteOpen) {
          e.preventDefault();
          sound.playClick();
          setIsCommandPaletteOpen(false);
          return;
        }
        if (isHireOpen) {
          e.preventDefault();
          sound.playClick();
          setIsHireOpen(false);
          return;
        }
        if (isTerminalOpen) {
          e.preventDefault();
          sound.playClick();
          setIsTerminalOpen(false);
          return;
        }
      }

      // Avoid intercepting keys when any modal/drawer/palette/lightbox is open
      if (isCommandPaletteOpen || isHireOpen || isTerminalOpen || isProjectModalOpen) {
        return;
      }

      // Ignore if modifier keys are held (so browser shortcuts like Cmd+Down still work)
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      // 3. 'C' key opens Contact Drawer
      if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        sound.playSuccess();
        setIsHireOpen(true);
        return;
      }

      // 4. ArrowUp / ArrowDown / PageUp / PageDown navigate main sections
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        stepSection(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepSection(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    showSplash,
    isCommandPaletteOpen,
    isHireOpen,
    isTerminalOpen,
    isProjectModalOpen,
    stepSection,
  ]);

  return (
    <LanguageProvider language={language} setLanguage={setLanguage}>
    <div className="relative min-h-screen bg-[var(--theme-ground,#060913)] text-[#F7F4EC] selection:bg-[var(--theme-accent,#F5C451)] selection:text-[#060913] font-sans antialiased overflow-x-clip transition-colors duration-300">
      {/* Animated Splash Preloader */}
      <AnimatePresence>
        {showSplash && (
          <SplashPreloader
            key="splash-preloader"
            onComplete={handleSplashComplete}
          />
        )}
      </AnimatePresence>

      {/* Background Interactive Constellation Canvas */}
      <InteractiveCanvas themeId={activeTheme} />

      {/* Subtle Motion Cursor Trail (Desktop Fine Pointers) */}
      {!showSplash && <CursorTrail themeId={activeTheme} />}

      {/* Main Navigation (Adheres strictly to Top Bar Contract) */}
      <Navbar
        onOpenHire={() => setIsHireOpen(true)}
        activeSectionId={sections[activeSectionIndex]?.id}
      />

      {/* Precision Scroll Progress Beam, Section Rail & Keyboard Command Dock */}
      <SectionNavigator
        sections={sections}
        activeIndex={activeSectionIndex}
        onJumpTo={jumpToSection}
        onStep={stepSection}
        onOpenHire={() => setIsHireOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* Minimalist Floating Back-to-Top Control (Appears past Hero) */}
      {!showSplash && <BackToTopButton />}

      {/* Main Page Flow */}
      <main className="relative z-10">
        <Hero
          isRevealed={isContentRevealed}
          onOpenHire={() => setIsHireOpen(true)}
          onOpenTerminal={() => setIsTerminalOpen(true)}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        <MarqueeRibbon />

        <ProjectDeck onModalStateChange={setIsProjectModalOpen} />

        <LiveCoverGenerator />

        <SkillsMatrix />

        <TimelineSection />

        <AboutSection onOpenHire={() => setIsHireOpen(true)} />
      </main>

      {/* Footer */}
      <Footer onOpenHire={() => setIsHireOpen(true)} />

      {/* Bottom-Center Command Palette Dock (Cmd/Ctrl + K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        sections={sections}
        activeSectionIndex={activeSectionIndex}
        onJumpToSection={jumpToSection}
        activeTheme={activeTheme}
        onSelectTheme={setActiveTheme}
        language={language}
        onSelectLanguage={setLanguage}
        onOpenHire={() => setIsHireOpen(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Interactive Overlays */}
      <ContactDrawer
        isOpen={isHireOpen}
        onClose={() => setIsHireOpen(false)}
      />

      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onOpenHire={() => setIsHireOpen(true)}
      />
    </div>
    </LanguageProvider>
  );
}
