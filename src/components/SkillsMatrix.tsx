import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { Cpu, Terminal, Database, Globe, Sparkles } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem } from './ScrollReveal';
import SpotlightCard from './SpotlightCard';
import { useLanguage } from '../context/LanguageContext';

export default function SkillsMatrix() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'low-level':
        return <Cpu size={16} className="text-[#F5C451]" />;
      case 'apps-ml':
        return <Terminal size={16} className="text-[#34D399]" />;
      case 'web-stack':
        return <Globe size={16} className="text-[#FB7185]" />;
      case 'database':
        return <Database size={16} className="text-[#38BDF8]" />;
      default:
        return <Cpu size={16} />;
    }
  };

  return (
    <section
      id="expertise"
      className="snap-section py-24 px-6 md:px-12 lg:px-20 bg-[#060913] relative border-t border-[rgba(218,228,245,0.1)]"
    >
      {/* Staggered Section Header */}
      <ScrollReveal
        staggerChildren={0.09}
        className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
      >
        <div>
          <ScrollRevealItem>
            <div className="flex items-center gap-2 text-xs font-mono text-[#34D399] tracking-widest uppercase mb-3 font-semibold">
              <span>{t.skills.kickerOne}</span>
              <span aria-hidden="true" className="text-[#71809A]">·</span>
              <span className="text-[#FFD97D]">{t.skills.kickerTwo}</span>
            </div>
          </ScrollRevealItem>
          <ScrollRevealItem>
            <h2
              data-glow="heading"
              className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-gradient-ivory"
            >
              {t.skills.headingPrefix}
              <span className="text-gradient-gold">{t.skills.headingAccent}</span>
            </h2>
          </ScrollRevealItem>
        </div>

        {/* Filter Tabs with Animated layoutId Indicator */}
        <ScrollRevealItem>
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#0F1629] rounded-lg border border-[rgba(218,228,245,0.12)]">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setSelectedCategory('all');
              }}
              onMouseEnter={() => sound.playHoverClick()}
              className={`relative z-10 px-3.5 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'text-[#060913] font-bold'
                  : 'text-[#A7B4C9] hover:text-[#F7F4EC]'
              }`}
            >
              {selectedCategory === 'all' && (
                <motion.span
                  layoutId="skillsFilterIndicator"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 bg-gradient-to-r from-[#F5C451] to-[#FFD97D] rounded-md -z-10 shadow-sm"
                />
              )}
              {t.skills.allDisciplines}
            </button>
            {SKILL_CATEGORIES.map((cat) => {
              const catTitle = t.skills.categories[cat.id]?.title ?? cat.title;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setSelectedCategory(cat.id);
                  }}
                  onMouseEnter={() => sound.playHoverClick()}
                  className={`relative z-10 px-3.5 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === cat.id
                      ? 'text-[#060913] font-bold'
                      : 'text-[#A7B4C9] hover:text-[#F7F4EC]'
                  }`}
                >
                  {selectedCategory === cat.id && (
                    <motion.span
                      layoutId="skillsFilterIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-gradient-to-r from-[#F5C451] to-[#FFD97D] rounded-md -z-10 shadow-sm"
                    />
                  )}
                  {catTitle}
                </button>
              );
            })}
          </div>
        </ScrollRevealItem>
      </ScrollReveal>

      {/* Categories Grid */}
      <ScrollReveal
        key={selectedCategory}
        staggerChildren={0.08}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {filteredCategories.map((category, categoryIdx) => {
          const skillListVariants = {
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.08,
                delayChildren: shouldReduceMotion
                  ? 0
                  : 0.12 + (selectedCategory === 'all' ? categoryIdx * 0.07 : 0),
              },
            },
          };

          const skillBadgeVariants = {
            hidden: {
              opacity: 0,
              scale: shouldReduceMotion ? 1 : 0.9,
              y: shouldReduceMotion ? 0 : 12,
            },
            visible: {
              opacity: 1,
              scale: 1,
              y: 0,
              transition: {
                duration: shouldReduceMotion ? 0.01 : 0.46,
                ease: [0.16, 1, 0.3, 1] as const,
              },
            },
          };

          return (
            <ScrollRevealItem key={category.id} className="h-full">
              <SpotlightCard
                spotlightColor={`${category.color}24`}
                className="rounded-2xl p-6 bg-[#0F1629] border border-[rgba(218,228,245,0.12)] hover:border-[rgba(218,228,245,0.26)] transition-colors shadow-[0_12px_32px_rgba(0,0,0,0.48)] h-full flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-[rgba(218,228,245,0.1)]">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#F7F4EC]">
                      {getCategoryIcon(category.id)}
                      <span>{t.skills.categories[category.id]?.title ?? category.title}</span>
                    </div>
                  </div>

                  <p
                    data-glow="body"
                    className="text-xs text-[#A7B4C9] mb-5 leading-relaxed"
                  >
                    {t.skills.categories[category.id]?.description ?? category.description}
                  </p>

                  {/* Staggered Individual Skill Badges */}
                  <motion.div
                    variants={skillListVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    className="space-y-3"
                  >
                    {category.skills.map((skill, skillIdx) => {
                      const locSkill = t.skills.categories[category.id]?.skills[skill.name];
                      const skillExp = locSkill?.experience ?? skill.experience;
                      const skillDesc = locSkill?.description ?? skill.description;
                      const isExpanded = activeSkill === skill.name;
                      return (
                        <motion.div
                          key={skill.name}
                          variants={skillBadgeVariants}
                          onClick={() => {
                            sound.playClick();
                            setActiveSkill(isExpanded ? null : skill.name);
                          }}
                          onMouseEnter={() => sound.playHoverClick()}
                          role="button"
                          tabIndex={0}
                          aria-expanded={isExpanded}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              sound.playClick();
                              setActiveSkill(isExpanded ? null : skill.name);
                            }
                          }}
                          className={`p-2.5 -mx-2.5 rounded-xl border transition-colors cursor-pointer group ${
                            isExpanded
                              ? 'bg-[#060913]/75 border-[rgba(218,228,245,0.16)]'
                              : 'border-transparent hover:bg-[#060913]/45 hover:border-[rgba(218,228,245,0.1)]'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-mono mb-1.5 gap-2">
                            <span className="text-[#F7F4EC] font-semibold group-hover:text-[#FFD97D] transition-colors truncate">
                              {skill.name}
                            </span>
                            <span className="text-[#A7B4C9] text-[11px] tabular-nums shrink-0">
                              {skillExp}
                            </span>
                          </div>

                          {/* Compositor-Only Animated Progress Meter */}
                          <div className="w-full h-1.5 bg-[#060913] rounded-full overflow-hidden border border-[rgba(218,228,245,0.1)]">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: skill.level / 100 }}
                              viewport={{ once: true, amount: 0.12 }}
                              transition={{
                                duration: shouldReduceMotion ? 0.01 : 0.85,
                                delay: shouldReduceMotion
                                  ? 0
                                  : 0.16 + skillIdx * 0.07,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              style={{
                                backgroundColor: category.color,
                                transformOrigin: 'left',
                              }}
                              className="h-full w-full rounded-full"
                            />
                          </div>

                          {/* Smooth Accordion Details */}
                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{
                                  duration: shouldReduceMotion ? 0.01 : 0.25,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="overflow-hidden"
                              >
                                <div className="mt-3 p-3 rounded-lg bg-[#060913] border border-[rgba(218,228,245,0.1)] text-xs text-[#A7B4C9] space-y-2">
                                  <p className="leading-relaxed">
                                    {skillDesc}
                                  </p>
                                  <div
                                    className="text-[10px] font-mono pt-1 flex flex-wrap items-center gap-1.5"
                                    style={{ color: category.color }}
                                  >
                                    {skill.tags.map((tag, tagIdx) => (
                                      <motion.span
                                        key={tag}
                                        initial={{
                                          opacity: 0,
                                          scale: shouldReduceMotion ? 1 : 0.9,
                                        }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                          duration: shouldReduceMotion ? 0.01 : 0.22,
                                          delay: shouldReduceMotion
                                            ? 0
                                            : tagIdx * 0.04,
                                        }}
                                        className="inline-flex items-center gap-1.5"
                                      >
                                        {tagIdx > 0 && (
                                          <span
                                            aria-hidden="true"
                                            className="text-[#71809A]"
                                          >
                                            ·
                                          </span>
                                        )}
                                        <span>{tag}</span>
                                      </motion.span>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </div>

                <div className="pt-5 mt-5 border-t border-[rgba(218,228,245,0.08)] text-[11px] font-mono text-[#71809A] flex items-center justify-between">
                  <span>{t.skills.clickToInspect}</span>
                  <Sparkles size={12} style={{ color: category.color }} />
                </div>
              </SpotlightCard>
            </ScrollRevealItem>
          );
        })}
      </ScrollReveal>

      {/* Engineering Philosophy Strip */}
      <ScrollReveal
        staggerChildren={0.1}
        delay={0.2}
        className="mt-12 p-6 md:p-8 rounded-2xl bg-[#0F1629] border border-[rgba(218,228,245,0.12)] grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        <ScrollRevealItem>
          <span className="text-xs font-mono text-[#FFD97D] uppercase tracking-wider font-semibold block mb-2">
            {t.skills.philosophy[0].title}
          </span>
          <p data-glow="body" className="text-sm text-[#A7B4C9] leading-relaxed">
            {t.skills.philosophy[0].body}
          </p>
        </ScrollRevealItem>

        <ScrollRevealItem>
          <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider font-semibold block mb-2">
            {t.skills.philosophy[1].title}
          </span>
          <p
            data-glow="body"
            data-glow-delay="0.06s"
            className="text-sm text-[#A7B4C9] leading-relaxed"
          >
            {t.skills.philosophy[1].body}
          </p>
        </ScrollRevealItem>

        <ScrollRevealItem>
          <span className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider font-semibold block mb-2">
            {t.skills.philosophy[2].title}
          </span>
          <p
            data-glow="body"
            data-glow-delay="0.12s"
            className="text-sm text-[#A7B4C9] leading-relaxed"
          >
            {t.skills.philosophy[2].body}
          </p>
        </ScrollRevealItem>
      </ScrollReveal>
    </section>
  );
}
