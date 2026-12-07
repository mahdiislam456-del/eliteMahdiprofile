import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Search,
  Compass,
  Palette,
  Terminal,
  Mail,
  Volume2,
  VolumeX,
  ArrowUp,
  Check,
  X,
  CornerDownLeft,
  Languages,
} from 'lucide-react';
import { sound } from '../utils/audio';
import { SectionMeta } from './SectionNavigator';
import { PORTFOLIO_THEMES, PortfolioThemeId, THEME_LIST } from '../data/themes';
import { LanguageCode, TRANSLATIONS } from '../data/i18n';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  sections: SectionMeta[];
  activeSectionIndex: number;
  onJumpToSection: (index: number) => void;
  activeTheme: PortfolioThemeId;
  onSelectTheme: (theme: PortfolioThemeId) => void;
  language: LanguageCode;
  onSelectLanguage: (lang: LanguageCode) => void;
  onOpenHire: () => void;
  onOpenTerminal: () => void;
}

type CommandGroupKey = 'sections' | 'languages' | 'themes' | 'actions';

interface CommandItem {
  id: string;
  group: CommandGroupKey;
  label: string;
  detail: string;
  keywords: string;
  shortcut?: string;
  isActive?: boolean;
  swatch?: [string, string];
  icon: React.ReactNode;
  run: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  sections,
  activeSectionIndex,
  onJumpToSection,
  activeTheme,
  onSelectTheme,
  language,
  onSelectLanguage,
  onOpenHire,
  onOpenTerminal,
}: CommandPaletteProps) {
  const t = TRANSLATIONS[language];
  const shouldReduceMotion = useReducedMotion();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(() => sound.getMuted());
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return sound.subscribe((muted) => setIsMuted(muted));
  }, []);

  // Reset search & focus input on open
  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setSelectedIndex(0);
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(focusTimer);
  }, [isOpen]);

  // Build command list dynamically from sections, languages, themes, and quick actions
  const allCommands = useMemo<CommandItem[]>(() => {
    const pt = t.palette;

    const sectionCommands: CommandItem[] = sections.map((sec, idx) => {
      const secNum = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
      const isCurrent = idx === activeSectionIndex;
      const enLabel = TRANSLATIONS.en.sections[sec.id as keyof typeof TRANSLATIONS.en.sections] ?? sec.label;
      return {
        id: `sec-${sec.id}`,
        group: 'sections',
        label: `${pt.jumpToPrefix} ${sec.label}`,
        detail: isCurrent
          ? `${pt.sectionWord} ${secNum} · ${pt.inView}`
          : `${pt.sectionWord} ${secNum}`,
        keywords: `jump section scroll navigate ${sec.label} ${enLabel} ${sec.id}`,
        isActive: isCurrent,
        icon: <Compass size={15} className="text-[var(--theme-accent,#F5C451)]" />,
        run: () => {
          onJumpToSection(idx);
          onClose();
        },
      };
    });

    const languageCommands: CommandItem[] = [
      {
        id: 'lang-en',
        group: 'languages',
        label: pt.switchToEnglish,
        detail: pt.switchToEnglishDetail,
        keywords: 'language english en i18n translate ইংরেজি ভাষা',
        isActive: language === 'en',
        icon: <Languages size={15} className="text-[#38BDF8]" />,
        run: () => {
          sound.playSuccess();
          onSelectLanguage('en');
        },
      },
      {
        id: 'lang-bn',
        group: 'languages',
        label: pt.switchToBengali,
        detail: pt.switchToBengaliDetail,
        keywords: 'language bengali bangla bn বাংলা i18n translate ভাষা',
        isActive: language === 'bn',
        icon: <Languages size={15} className="text-[#34D399]" />,
        run: () => {
          sound.playSuccess();
          onSelectLanguage('bn');
        },
      },
    ];

    const themeCommands: CommandItem[] = THEME_LIST.map((theme) => {
      const isCurrent = theme.id === activeTheme;
      return {
        id: `theme-${theme.id}`,
        group: 'themes',
        label: theme.name,
        detail: theme.subtitle,
        keywords: `theme color palette style switch ${theme.name} ${theme.subtitle} ${theme.id}`,
        isActive: isCurrent,
        swatch: [theme.accent, theme.secondary],
        icon: <Palette size={15} style={{ color: theme.accent }} />,
        run: () => {
          sound.playSuccess();
          onSelectTheme(theme.id);
        },
      };
    });

    const actionCommands: CommandItem[] = [
      {
        id: 'action-toggle-lang',
        group: 'actions',
        label: pt.toggleLangLabel,
        detail: pt.toggleLangDetail,
        keywords: 'language toggle switch english bengali bangla বাংলা i18n ভাষা',
        icon: <Languages size={15} className="text-[var(--theme-accent,#F5C451)]" />,
        run: () => {
          sound.playSuccess();
          onSelectLanguage(language === 'en' ? 'bn' : 'en');
        },
      },
      {
        id: 'action-contact',
        group: 'actions',
        label: pt.openContact,
        detail: pt.openContactDetail,
        keywords: 'hire email contact message drawer যোগাযোগ ইমেইল',
        shortcut: 'C',
        icon: <Mail size={15} className="text-[var(--theme-accent,#F5C451)]" />,
        run: () => {
          sound.playSuccess();
          onClose();
          onOpenHire();
        },
      },
      {
        id: 'action-terminal',
        group: 'actions',
        label: pt.openTerminal,
        detail: pt.openTerminalDetail,
        keywords: 'terminal cli console shell whoami টার্মিনাল',
        icon: <Terminal size={15} className="text-[#38BDF8]" />,
        run: () => {
          sound.playClick();
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: 'action-sound',
        group: 'actions',
        label: isMuted ? pt.enableAudio : pt.muteAudio,
        detail: isMuted ? pt.currentlyMuted : pt.soundActive,
        keywords: 'audio sound mute unmute volume সাউন্ড মিউট',
        icon: isMuted ? (
          <VolumeX size={15} className="text-[#A7B4C9]" />
        ) : (
          <Volume2 size={15} className="text-[#34D399]" />
        ),
        run: () => {
          sound.toggleMute();
        },
      },
      {
        id: 'action-top',
        group: 'actions',
        label: pt.returnTop,
        detail: pt.returnTopDetail,
        keywords: 'top scroll hero start শীর্ষে শুরুতে',
        icon: <ArrowUp size={15} className="text-[#A7B4C9]" />,
        run: () => {
          onJumpToSection(0);
          onClose();
        },
      },
    ];

    return [
      ...sectionCommands,
      ...languageCommands,
      ...themeCommands,
      ...actionCommands,
    ];
  }, [
    sections,
    activeSectionIndex,
    activeTheme,
    language,
    isMuted,
    t,
    onJumpToSection,
    onSelectTheme,
    onSelectLanguage,
    onOpenHire,
    onOpenTerminal,
    onClose,
  ]);

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allCommands;
    return allCommands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        t.palette.groups[item.group].toLowerCase().includes(q)
    );
  }, [allCommands, query, t]);

  // Keep selected index within filtered range
  useEffect(() => {
    setSelectedIndex((prev) =>
      filteredCommands.length === 0 ? 0 : Math.min(prev, filteredCommands.length - 1)
    );
  }, [filteredCommands.length]);

  // Ensure active row scrolls smoothly inside the dock list
  useEffect(() => {
    const activeEl = listRef.current?.querySelector<HTMLElement>(
      `[data-cmd-idx="${selectedIndex}"]`
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      sound.playClick();
      onClose();
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredCommands.length > 0) {
        sound.playHoverClick();
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredCommands.length > 0) {
        sound.playHoverClick();
        setSelectedIndex(
          (prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length
        );
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = filteredCommands[selectedIndex];
      if (chosen) {
        chosen.run();
      }
    }
  };

  // Group filtered items for clean section headers while keeping global flat indices
  const groupedCommands = useMemo(() => {
    const groups: Array<{
      key: CommandGroupKey;
      name: string;
      items: Array<{ item: CommandItem; flatIndex: number }>;
    }> = [];
    const order: CommandGroupKey[] = [
      'languages',
      'sections',
      'themes',
      'actions',
    ];

    order.forEach((groupKey) => {
      const items: Array<{ item: CommandItem; flatIndex: number }> = [];
      filteredCommands.forEach((item, flatIndex) => {
        if (item.group === groupKey) {
          items.push({ item, flatIndex });
        }
      });
      if (items.length > 0) {
        groups.push({ key: groupKey, name: t.palette.groups[groupKey], items });
      }
    });

    return groups;
  }, [filteredCommands, t]);

  const currentThemeObj = PORTFOLIO_THEMES[activeTheme];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Ambient Click-Away Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.18 }}
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="fixed inset-0 z-[65] bg-[#060913]/50 backdrop-blur-[3px]"
            aria-hidden="true"
          />

          {/* Bottom-Center Command Palette Dock */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 28,
              scale: shouldReduceMotion ? 1 : 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 22,
              scale: shouldReduceMotion ? 1 : 0.97,
            }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.24,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[70] w-[calc(100vw-2rem)] max-w-2xl rounded-2xl glass-panel border border-[rgba(218,228,245,0.2)] shadow-[0_24px_75px_rgba(0,0,0,0.92)] overflow-hidden flex flex-col"
          >
            {/* Accent Top Hairline */}
            <div
              className="h-[2px] w-full"
              style={{
                background: `linear-gradient(90deg, ${currentThemeObj.accent}, ${currentThemeObj.secondary}, ${currentThemeObj.tertiary})`,
              }}
              aria-hidden="true"
            />

            {/* Search Input Header */}
            <div className="px-4 py-3.5 border-b border-[rgba(218,228,245,0.12)] flex items-center gap-3">
              <Search
                size={16}
                className="shrink-0"
                style={{ color: currentThemeObj.accent }}
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder={t.palette.placeholder}
                aria-label="Search commands"
                className="flex-1 bg-transparent text-sm text-[#F7F4EC] placeholder-[#71809A] outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onClose();
                }}
                onMouseEnter={() => sound.playHoverClick()}
                aria-label="Close command palette"
                className="p-1.5 rounded-md text-[#A7B4C9] hover:text-[#F7F4EC] hover:bg-[rgba(218,228,245,0.08)] transition-colors cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            {/* Scrollable Command Groups */}
            <div
              ref={listRef}
              className="max-h-[320px] overflow-y-auto p-2 space-y-3"
            >
              {groupedCommands.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-[#71809A]">
                  {t.palette.noResults} &ldquo;{query}&rdquo;
                </div>
              ) : (
                groupedCommands.map((group) => (
                  <div key={group.key} className="space-y-1">
                    <div className="px-3 pt-1 pb-0.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#71809A]">
                      {group.name}
                    </div>
                    {group.items.map(({ item, flatIndex }) => {
                      const isSelected = flatIndex === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          data-cmd-idx={flatIndex}
                          onClick={() => item.run()}
                          onMouseEnter={() => {
                            if (selectedIndex !== flatIndex) {
                              setSelectedIndex(flatIndex);
                              sound.playHoverClick();
                            }
                          }}
                          className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[rgba(218,228,245,0.1)] text-[#F7F4EC]'
                              : 'text-[#A7B4C9] hover:text-[#F7F4EC]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-7 h-7 rounded-lg bg-[#060913]/80 border border-[rgba(218,228,245,0.12)] flex items-center justify-center shrink-0">
                              {item.icon}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-medium text-[#F7F4EC] truncate flex items-center gap-2">
                                <span>{item.label}</span>
                                {item.swatch && (
                                  <span
                                    className="inline-flex items-center gap-1 shrink-0"
                                    aria-hidden="true"
                                  >
                                    <span
                                      className="w-2 h-2 rounded-full"
                                      style={{ backgroundColor: item.swatch[0] }}
                                    />
                                    <span
                                      className="w-2 h-2 rounded-full"
                                      style={{ backgroundColor: item.swatch[1] }}
                                    />
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] font-mono text-[#71809A] truncate">
                                {item.detail}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 text-[11px] font-mono">
                            {item.isActive && (
                              <span
                                className="flex items-center gap-1 font-medium"
                                style={{ color: currentThemeObj.accent }}
                              >
                                <Check size={12} />
                                <span>{t.palette.active}</span>
                              </span>
                            )}
                            {item.shortcut && (
                              <span className="text-[#A7B4C9]">
                                {item.shortcut}
                              </span>
                            )}
                            {isSelected && (
                              <CornerDownLeft
                                size={13}
                                className="text-[#A7B4C9]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Clean Keyboard Navigation Footer */}
            <div className="px-4 py-2.5 bg-[#060913]/75 border-t border-[rgba(218,228,245,0.1)] flex items-center justify-between gap-4 text-[11px] font-mono text-[#71809A]">
              <div className="flex items-center gap-2.5 truncate">
                <span>{t.palette.footerNavigate}</span>
                <span aria-hidden="true">·</span>
                <span>{t.palette.footerExecute}</span>
                <span aria-hidden="true">·</span>
                <span>{t.palette.footerClose}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0 text-[#A7B4C9]">
                <div className="flex items-center gap-1">
                  <span>{t.palette.languageLabel}</span>
                  <span className="text-[#34D399] font-semibold">
                    {language === 'en' ? 'EN' : 'বাংলা'}
                  </span>
                </div>
                <span aria-hidden="true" className="text-[#71809A]">·</span>
                <div className="flex items-center gap-1">
                  <span>{t.palette.themeLabel}</span>
                  <span style={{ color: currentThemeObj.accent }}>
                    {currentThemeObj.name}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
