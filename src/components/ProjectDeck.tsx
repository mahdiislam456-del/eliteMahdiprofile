import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'motion/react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { sound } from '../utils/audio';
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  LayoutGrid,
  Disc,
  CheckCircle2,
  X,
  Github,
  Maximize2,
  Sparkles,
  Clock,
} from 'lucide-react';
import { getProjectReadingStats } from '../utils/readingTime';
import { useScrollVelocityBlur } from '../hooks/useScrollVelocityBlur';
import { useLanguage } from '../context/LanguageContext';
import ScrollReveal, { ScrollRevealItem } from './ScrollReveal';
import SpotlightCard from './SpotlightCard';

type LocalizedProject = Omit<Project, 'status'> & { status: string };

interface ProjectDeckProps {
  onModalStateChange?: (isOpen: boolean) => void;
}

export default function ProjectDeck({ onModalStateChange }: ProjectDeckProps) {
  const { language, t } = useLanguage();
  const [deck, setDeck] = useState<Project[]>(PROJECTS);
  const [activeProject, setActiveProject] = useState<LocalizedProject | null>(null);
  const [viewMode, setViewMode] = useState<'deck' | 'bento'>('deck');
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hasInteractedWithDeck, setHasInteractedWithDeck] = useState(false);
  const deckStageRef = useRef<HTMLDivElement>(null);
  const isDeckInView = useInView(deckStageRef, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();
  const scrollBlurFilter = useScrollVelocityBlur(3);

  const getLocalizedProject = (project: Project | LocalizedProject): LocalizedProject => {
    const loc = t.projects.items[project.id];
    if (!loc) return project;
    return {
      ...project,
      title: loc.title,
      subtitle: loc.subtitle,
      category: loc.category,
      description: loc.description,
      impact: loc.impact,
      architecture: loc.architecture,
      features: loc.features,
      status: loc.status,
    };
  };

  const getLocalizedReadingStats = (project: Project | LocalizedProject) => {
    const loc = t.projects.items[project.id];
    const p = loc ? { ...project, ...loc } : project;
    return getProjectReadingStats(
      { ...p, status: 'Production' } as Project,
      language,
      [
        p.title,
        p.subtitle,
        p.description,
        p.impact,
        p.architecture,
        ...p.features,
      ]
    );
  };

  useEffect(() => {
    onModalStateChange?.(Boolean(activeProject));
  }, [activeProject, onModalStateChange]);

  // Keyboard navigation for deck (Left/Right) & modal Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (activeProject) {
        if (e.key === 'Escape') {
          sound.playClick();
          setActiveProject(null);
        }
        return;
      }
      if (viewMode !== 'deck') return;

      if (e.key === 'ArrowRight') {
        tossTopCard('right');
      } else if (e.key === 'ArrowLeft') {
        tossTopCard('left');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [deck, activeProject, viewMode]);

  const tossTopCard = (_direction: 'left' | 'right') => {
    if (deck.length <= 1) return;
    setHasInteractedWithDeck(true);
    sound.playSwipe();
    setDeck((prev) => {
      const top = prev[0];
      const rest = prev.slice(1);
      return [...rest, top];
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setHasInteractedWithDeck(true);
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    setDragOffset({ x: 0, y: 0 });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setDragOffset({ x: dx, y: dy });
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (Math.abs(dragOffset.x) > 110) {
      tossTopCard(dragOffset.x > 0 ? 'right' : 'left');
    }
    setDragOffset({ x: 0, y: 0 });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    setHasInteractedWithDeck(true);
    setIsDragging(true);
    setDragStart({ x: touch.clientX, y: touch.clientY });
    setDragOffset({ x: 0, y: 0 });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const dx = touch.clientX - dragStart.x;
    const dy = touch.clientY - dragStart.y;
    setDragOffset({ x: dx, y: dy });
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (Math.abs(dragOffset.x) > 80) {
      tossTopCard(dragOffset.x > 0 ? 'right' : 'left');
    }
    setDragOffset({ x: 0, y: 0 });
  };

  const currentTop = getLocalizedProject(deck[0]);
  const currentTopReadStats = getLocalizedReadingStats(deck[0]);
  const localizedActiveProject = activeProject
    ? getLocalizedProject(activeProject)
    : null;
  const localizedActiveReadStats = activeProject
    ? getLocalizedReadingStats(activeProject)
    : null;

  const bentoContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.13,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const bentoCardVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 32,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.65,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section
      id="projects"
      className="snap-section py-24 px-6 md:px-12 lg:px-20 bg-[#060913] relative border-t border-[rgba(218,228,245,0.1)]"
    >
      {/* Main Content Container with Scroll-Velocity Motion Blur */}
      <motion.div
        style={{ filter: scrollBlurFilter }}
        className="will-change-[filter]"
      >
      {/* Staggered Section Header */}
      <ScrollReveal
        staggerChildren={0.1}
        className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
      >
        <div>
          <ScrollRevealItem>
            <div className="flex items-center gap-2 text-xs font-mono text-[#FFD97D] tracking-widest uppercase mb-3 font-semibold">
              <span>{t.projects.kickerOne}</span>
              <span aria-hidden="true" className="text-[#71809A]">·</span>
              <span className="text-[#34D399]">{t.projects.kickerTwo}</span>
            </div>
          </ScrollRevealItem>
          <ScrollRevealItem>
            <h2
              data-glow="heading"
              className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-gradient-ivory"
            >
              {t.projects.headingPrefix}
              <span className="text-gradient-luxe">{t.projects.headingAccent}</span>
            </h2>
          </ScrollRevealItem>
        </div>

        {/* View Switcher with Animated Layout Indicator */}
        <ScrollRevealItem className="shrink-0 self-start md:self-auto">
          <div className="relative flex items-center p-1 bg-[#0F1629] rounded-lg border border-[rgba(218,228,245,0.12)]">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setViewMode('deck');
              }}
              onMouseEnter={() => sound.playHoverClick()}
              className={`relative z-10 px-4 py-2 text-xs font-mono font-medium rounded-md transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
                viewMode === 'deck'
                  ? 'text-[#060913] font-bold'
                  : 'text-[#A7B4C9] hover:text-[#F7F4EC]'
              }`}
            >
              {viewMode === 'deck' && (
                <motion.span
                  layoutId="projectViewPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 bg-gradient-to-r from-[#F5C451] to-[#FFD97D] rounded-md -z-10 shadow-sm"
                />
              )}
              <Disc size={14} />
              <span>{t.projects.viewDeck}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setViewMode('bento');
              }}
              onMouseEnter={() => sound.playHoverClick()}
              className={`relative z-10 px-4 py-2 text-xs font-mono font-medium rounded-md transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
                viewMode === 'bento'
                  ? 'text-[#060913] font-bold'
                  : 'text-[#A7B4C9] hover:text-[#F7F4EC]'
              }`}
            >
              {viewMode === 'bento' && (
                <motion.span
                  layoutId="projectViewPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 bg-gradient-to-r from-[#F5C451] to-[#FFD97D] rounded-md -z-10 shadow-sm"
                />
              )}
              <LayoutGrid size={14} />
              <span>{t.projects.viewBento}</span>
            </button>
          </div>
        </ScrollRevealItem>
      </ScrollReveal>

      <AnimatePresence mode="wait">
        {/* Mode 1: Interactive 3D Card Deck */}
        {viewMode === 'deck' && (
          <motion.div
            key="deck-view"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            {/* Left Summary Pane with staggered fade-in-up */}
            <ScrollReveal staggerChildren={0.1} delay={0.08} className="lg:col-span-5 space-y-6">
              <ScrollRevealItem>
                <SpotlightCard
                  spotlightColor={`${currentTop.accentColor}26`}
                  className="p-6 rounded-2xl bg-[#0F1629] border border-[rgba(218,228,245,0.14)]"
                >
                  {/* Image Preview Container */}
                  {currentTop.imageUrl && (
                    <div
                      onClick={() => {
                        sound.playClick();
                        setActiveProject(currentTop);
                      }}
                      className="relative w-full h-44 rounded-xl overflow-hidden mb-5 border border-[rgba(218,228,245,0.14)] group cursor-pointer bg-[#060913]"
                    >
                      <img
                        src={currentTop.imageUrl}
                        alt={currentTop.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-[#060913]/85 backdrop-blur-md text-[10px] font-mono text-[#F7F4EC] border border-[rgba(218,228,245,0.16)] flex items-center gap-1.5">
                        <Maximize2 size={11} className="text-[#F5C451]" />
                        <span>{t.projects.expandView}</span>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono tracking-wider uppercase font-semibold mb-2">
                    <span style={{ color: currentTop.accentColor }}>
                      {t.projects.artifactWord} {currentTop.artifactNumber}
                    </span>
                    <span aria-hidden="true" className="text-[#71809A]">·</span>
                    <span className="text-[#A7B4C9]">{currentTop.category}</span>
                    <span aria-hidden="true" className="text-[#71809A]">·</span>
                    <span
                      title={currentTopReadStats.label}
                      className="inline-flex items-center gap-1 text-[#FFD97D] tabular-nums"
                    >
                      <Clock size={11} aria-hidden="true" />
                      <span>{currentTopReadStats.compactLabel}</span>
                    </span>
                  </div>

                  <h3
                    data-glow="heading"
                    className="font-display text-2xl md:text-3xl font-bold text-gradient-ivory mb-2"
                  >
                    {currentTop.title}
                  </h3>
                  <p className="text-xs font-mono text-[#FFD97D] mb-4">
                    {currentTop.subtitle}
                  </p>
                  <p
                    data-glow="body"
                    data-glow-delay="0.06s"
                    className="text-sm text-[#A7B4C9] leading-relaxed mb-5"
                  >
                    {currentTop.description}
                  </p>

                  {/* Unboxed Clean Tech Stack Metadata */}
                  <div className="text-xs font-mono text-[#F7F4EC]/85 mb-6 flex flex-wrap items-center gap-x-2 gap-y-1">
                    {currentTop.techStack.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        <span>{tech}</span>
                        {idx < currentTop.techStack.length - 1 && (
                          <span aria-hidden="true" className="text-[#38BDF8]/70">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setActiveProject(currentTop);
                      }}
                      onMouseEnter={() => sound.playHoverClick()}
                      className="px-5 py-2.5 bg-gradient-to-r from-[#F5C451] to-[#FFD97D] hover:from-[#FFD97D] hover:to-[#34D399] text-[#060913] text-xs font-mono font-bold rounded-lg transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <Maximize2 size={13} />
                      <span>{t.projects.inspectBlueprint}</span>
                    </button>
                    <a
                      href={currentTop.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => sound.playHoverClick()}
                      className="px-4 py-2.5 border border-[rgba(218,228,245,0.22)] hover:border-[#38BDF8] text-[#F7F4EC] text-xs font-mono font-medium rounded-lg transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <Github size={14} className="text-[#38BDF8]" />
                      <span>{t.projects.repo}</span>
                    </a>
                  </div>
                </SpotlightCard>
              </ScrollRevealItem>

              {/* Deck Controls */}
              <ScrollRevealItem>
                <div className="flex items-center justify-between px-2 pt-2 text-xs font-mono text-[#A7B4C9]">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => tossTopCard('left')}
                      onMouseEnter={() => sound.playHoverClick()}
                      className="p-2.5 rounded-lg border border-[rgba(218,228,245,0.14)] hover:border-[#F5C451] hover:text-[#FFD97D] bg-[#0F1629] transition-all"
                      title={t.projects.prevCardTitle}
                      aria-label={t.projects.prevCardTitle}
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => tossTopCard('right')}
                      onMouseEnter={() => sound.playHoverClick()}
                      className="p-2.5 rounded-lg border border-[rgba(218,228,245,0.14)] hover:border-[#F5C451] hover:text-[#FFD97D] bg-[#0F1629] transition-all"
                      title={t.projects.nextCardTitle}
                      aria-label={t.projects.nextCardTitle}
                    >
                      <ArrowRight size={16} />
                    </button>
                    <span className="text-[11px] text-[#71809A]">{t.projects.deckHint}</span>
                  </div>

                  {/* Deck index indicators */}
                  <div className="flex items-center gap-1.5">
                    {PROJECTS.map((p) => (
                      <span
                        key={p.id}
                        className={`h-1.5 transition-all duration-300 rounded-full ${
                          currentTop.id === p.id
                            ? 'w-6 bg-gradient-to-r from-[#F5C451] to-[#34D399]'
                            : 'w-2 bg-[rgba(218,228,245,0.2)]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </ScrollRevealItem>
            </ScrollReveal>

            {/* Right 3D Interactive Card Deck with staggered fade-in-up on viewport entry */}
            <div
              ref={deckStageRef}
              className="lg:col-span-7 flex justify-center items-center py-8"
            >
              <div
                className="relative w-full max-w-[460px] h-[540px] perspective-1000 select-none cursor-grab active:cursor-grabbing"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {deck.map((rawProject, index) => {
                  const project = getLocalizedProject(rawProject);
                  const cardReadStats = getLocalizedReadingStats(rawProject);
                  const isTop = index === 0;
                  const rotateDeg = isTop
                    ? dragOffset.x * 0.08 - 1
                    : index === 1
                    ? 3.2
                    : index === 2
                    ? -2.8
                    : 0;

                  const translateX = isTop ? dragOffset.x : index * 14;
                  const translateY = isTop ? dragOffset.y * 0.5 : index * 14;
                  const scale = 1 - index * 0.04;
                  const targetOpacity = 1 - index * 0.14;
                  const entranceYOffset = shouldReduceMotion ? 0 : 42;

                  return (
                    <motion.div
                      key={project.id}
                      initial={{
                        opacity: 0,
                        y: translateY + entranceYOffset,
                        x: translateX,
                        rotate: rotateDeg,
                        scale: scale * 0.96,
                      }}
                      animate={
                        isDeckInView
                          ? {
                              opacity: targetOpacity,
                              x: translateX,
                              y: translateY,
                              rotate: rotateDeg,
                              scale,
                            }
                          : {
                              opacity: 0,
                              y: translateY + entranceYOffset,
                              x: translateX,
                              rotate: rotateDeg,
                              scale: scale * 0.96,
                            }
                      }
                      transition={
                        isDragging && isTop
                          ? { duration: 0 }
                          : {
                              duration: shouldReduceMotion ? 0.01 : 0.62,
                              delay:
                                hasInteractedWithDeck || shouldReduceMotion
                                  ? 0
                                  : index * 0.12,
                              ease: [0.16, 1, 0.3, 1],
                            }
                      }
                      style={{ zIndex: deck.length - index }}
                      onMouseEnter={isTop ? () => sound.playHoverSwoosh() : undefined}
                      className={`absolute inset-0 rounded-2xl p-6 md:p-7 bg-[#0F1629] border shadow-[0_24px_60px_rgba(0,0,0,0.88)] flex flex-col justify-between overflow-hidden ${
                        isTop
                          ? 'border-[#F5C451]/45'
                          : 'border-[rgba(218,228,245,0.14)]'
                      }`}
                    >
                      {/* Top Accent Stripe */}
                      <div
                        className="absolute top-0 left-0 right-0 h-1"
                        style={{ backgroundColor: project.accentColor }}
                      />

                      {/* Screenshot Frame */}
                      {project.imageUrl && (
                        <div className="relative w-full h-44 rounded-xl overflow-hidden mb-3 border border-[rgba(218,228,245,0.12)] shrink-0 bg-[#060913]">
                          <img
                            src={project.imageUrl}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1629] via-transparent to-transparent" />
                          <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between gap-2 text-[10px] font-mono text-[#F7F4EC]/90">
                            <span
                              className="font-bold tracking-widest uppercase truncate"
                              style={{ color: project.accentColor }}
                            >
                              {t.projects.artifactWord} {project.artifactNumber}
                            </span>
                            <span className="text-[#A7B4C9] inline-flex items-center gap-1.5 shrink-0 tabular-nums">
                              <Clock size={10} aria-hidden="true" />
                              <span>{cardReadStats.compactLabel}</span>
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Card Content */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-display text-2xl font-extrabold text-gradient-ivory tracking-tight mb-1">
                            {project.title}
                          </h4>
                          <p className="text-[11px] font-mono text-[#FFD97D] mb-2 line-clamp-1">
                            {project.subtitle}
                          </p>
                          <p className="text-xs text-[#F7F4EC]/80 leading-relaxed line-clamp-3 mb-3">
                            {project.description}
                          </p>
                        </div>

                        {/* Card Architecture Highlight */}
                        <div className="p-3 rounded-lg bg-[#060913]/85 border border-[rgba(218,228,245,0.1)] mb-3">
                          <span className="text-[10px] font-mono text-[#38BDF8] font-semibold uppercase block mb-0.5">
                            {t.projects.systemArch}
                          </span>
                          <p className="text-[11px] text-[#A7B4C9] leading-tight line-clamp-2">
                            {project.architecture}
                          </p>
                        </div>

                        {/* Card Footer */}
                        <div className="pt-3 border-t border-[rgba(218,228,245,0.1)] flex items-center justify-between gap-2">
                          <div className="text-[10px] font-mono text-[#A7B4C9] truncate">
                            {project.techStack.slice(0, 3).join(' · ')}
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              sound.playClick();
                              setActiveProject(project);
                            }}
                            onMouseEnter={() => sound.playHoverClick()}
                            className="text-xs font-mono font-medium text-[#FFD97D] hover:text-[#34D399] flex items-center gap-1 shrink-0 whitespace-nowrap transition-colors"
                          >
                            <span>{t.projects.details}</span>
                            <ArrowRight size={13} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Mode 2: Architectural Bento Grid with staggered fade-in-up cards */}
        {viewMode === 'bento' && (
          <motion.div
            key="bento-view"
            variants={bentoContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {PROJECTS.map((rawProject, idx) => {
              const project = getLocalizedProject(rawProject);
              const cardReadStats = getLocalizedReadingStats(rawProject);
              const isLarge = idx === 0;
              return (
                <motion.div
                  key={project.id}
                  variants={bentoCardVariants}
                  className={isLarge ? 'md:col-span-2' : ''}
                >
                  <SpotlightCard
                    spotlightColor={`${project.accentColor}26`}
                    onMouseEnter={() => sound.playHoverSwoosh()}
                    onClick={() => {
                      sound.playClick();
                      setActiveProject(project);
                    }}
                    className="group rounded-2xl p-6 bg-[#0F1629] hover:bg-[#151E36] border border-[rgba(218,228,245,0.14)] hover:border-[rgba(245,196,81,0.38)] transition-all duration-300 cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.55)] h-full"
                  >
                    <div>
                      {/* Image Banner */}
                      {project.imageUrl && (
                        <div className="relative w-full h-52 rounded-xl overflow-hidden mb-5 border border-[rgba(218,228,245,0.12)] bg-[#060913]">
                          <img
                            src={project.imageUrl}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1629] via-transparent to-transparent" />
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#A7B4C9] mb-2">
                        <span
                          className="font-bold uppercase tracking-wider"
                          style={{ color: project.accentColor }}
                        >
                          {t.projects.artifactWord} {project.artifactNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          title={cardReadStats.label}
                          className="inline-flex items-center gap-1 text-[#FFD97D] tabular-nums"
                        >
                          <Clock size={11} aria-hidden="true" />
                          <span>{cardReadStats.compactLabel}</span>
                        </span>
                      </div>

                      <h3
                        data-glow="heading"
                        className="font-display text-2xl font-bold text-[#F7F4EC] group-hover:text-[#FFD97D] transition-colors mb-1.5"
                      >
                        {project.title}
                      </h3>
                      <p className="text-xs font-mono text-[#38BDF8] mb-3">
                        {project.subtitle}
                      </p>
                      <p
                        data-glow="body"
                        data-glow-delay="0.06s"
                        className="text-sm text-[#A7B4C9] leading-relaxed mb-6"
                      >
                        {project.description}
                      </p>
                    </div>

                    <div>
                      <div className="text-[11px] font-mono text-[#F7F4EC]/80 mb-5">
                        {project.techStack.join(' · ')}
                      </div>

                      <div className="pt-4 border-t border-[rgba(218,228,245,0.1)] flex items-center justify-between text-xs font-mono text-[#A7B4C9]">
                        <span className="line-clamp-1 mr-2">{project.impact}</span>
                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-1 transition-transform text-[#F5C451] shrink-0"
                        />
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
      </motion.div>

      {/* Fullscreen Lightbox / Modal for Project Deep-Dive */}
      <AnimatePresence>
        {localizedActiveProject && localizedActiveReadStats && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => {
              sound.playClick();
              setActiveProject(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#060913]/92 backdrop-blur-xl"
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 0.96,
                y: shouldReduceMotion ? 0 : 14,
              }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 0.96,
                y: shouldReduceMotion ? 0 : 10,
              }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#0F1629] border border-[rgba(218,228,245,0.18)] p-6 md:p-10 shadow-[0_32px_80px_rgba(0,0,0,0.92)]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setActiveProject(null);
                }}
                aria-label="Close project blueprint"
                className="absolute top-6 right-6 p-2 rounded-lg bg-[rgba(218,228,245,0.08)] hover:bg-[rgba(245,196,81,0.2)] text-[#F7F4EC] transition-all z-10"
              >
                <X size={18} />
              </button>

              {/* Modal Header */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono mb-3">
                <span
                  className="font-bold tracking-widest uppercase"
                  style={{ color: localizedActiveProject.accentColor }}
                >
                  {t.projects.artifactWord} {localizedActiveProject.artifactNumber}
                </span>
                <span aria-hidden="true" className="text-[#71809A]">·</span>
                <span className="text-[#A7B4C9]">{localizedActiveProject.category}</span>
                <span aria-hidden="true" className="text-[#71809A]">·</span>
                <span className="text-[#34D399] font-semibold">
                  {localizedActiveProject.status}
                </span>
                <span aria-hidden="true" className="text-[#71809A]">·</span>
                <span className="inline-flex items-center gap-1.5 text-[#FFD97D] tabular-nums">
                  <Clock size={12} aria-hidden="true" />
                  <span>{localizedActiveReadStats.label}</span>
                </span>
              </div>

              <h3 className="font-display text-3xl md:text-4xl font-extrabold text-gradient-ivory mb-2 tracking-tight">
                {localizedActiveProject.title}
              </h3>
              <p className="text-sm font-mono text-[#FFD97D] mb-6">
                {localizedActiveProject.subtitle}
              </p>

              {/* Full-width Screenshot Frame */}
              {localizedActiveProject.imageUrl && (
                <div className="relative w-full rounded-xl overflow-hidden mb-8 border border-[rgba(218,228,245,0.16)] bg-[#060913] shadow-[0_16px_40px_rgba(0,0,0,0.75)]">
                  <img
                    src={localizedActiveProject.imageUrl}
                    alt={localizedActiveProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[460px] object-cover object-top"
                  />
                </div>
              )}

              <p className="text-base text-[#F7F4EC]/90 leading-relaxed mb-8">
                {localizedActiveProject.description}
              </p>

              {/* Architecture Box */}
              <div className="p-5 rounded-xl bg-[#060913] border border-[rgba(218,228,245,0.12)] mb-8">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#38BDF8] uppercase tracking-wider mb-2">
                  <Layers size={14} />
                  <span>{t.projects.systemArch}</span>
                </div>
                <p className="text-sm text-[#A7B4C9] leading-relaxed">
                  {localizedActiveProject.architecture}
                </p>
              </div>

              {/* Key Features List */}
              <div className="mb-8">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#F7F4EC] font-semibold mb-4">
                  {t.projects.coreCapabilities}
                </h4>
                <div className="space-y-3">
                  {localizedActiveProject.features.map((feature, fIdx) => (
                    <div
                      key={fIdx}
                      className="flex items-start gap-3 text-sm text-[#A7B4C9]"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-[#34D399] shrink-0 mt-0.5"
                      />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Clean List */}
              <div className="mb-8">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#F7F4EC] font-semibold mb-3">
                  {t.projects.techStackHeading}
                </h4>
                <p className="text-xs font-mono text-[#FFD97D]/90">
                  {localizedActiveProject.techStack.join(' · ')}
                </p>
              </div>

              {/* Modal Actions */}
              <div className="pt-6 border-t border-[rgba(218,228,245,0.12)] flex flex-wrap items-center justify-between gap-4">
                <a
                  href={localizedActiveProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => sound.playHoverClick()}
                  className="px-6 py-3 bg-gradient-to-r from-[#F5C451] to-[#FFD97D] hover:from-[#FFD97D] hover:to-[#34D399] text-[#060913] text-xs font-mono font-bold rounded-lg transition-all flex items-center gap-2"
                >
                  <Github size={15} />
                  <span>{t.projects.viewSourceRepo}</span>
                </a>

                <div className="flex items-center gap-2 text-xs font-mono text-[#A7B4C9]">
                  <Sparkles size={14} className="text-[#38BDF8]" />
                  <span>{t.projects.verifiedFooter}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
