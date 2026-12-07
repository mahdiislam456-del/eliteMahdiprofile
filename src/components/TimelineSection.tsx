import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { sound } from '../utils/audio';
import { ChevronDown, ChevronUp, MapPin, Milestone, CheckCircle } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem } from './ScrollReveal';
import { useLanguage } from '../context/LanguageContext';

export default function TimelineSection() {
  const { t } = useLanguage();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (idx: number) => {
    sound.playClick();
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section
      id="timeline"
      className="snap-section py-24 px-6 md:px-12 lg:px-20 bg-[#0A1020] relative border-t border-[rgba(218,228,245,0.1)]"
    >
      {/* Staggered Section Header */}
      <ScrollReveal
        staggerChildren={0.09}
        className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
      >
        <div>
          <ScrollRevealItem>
            <div className="flex items-center gap-2 text-xs font-mono text-[#FB7185] tracking-widest uppercase mb-3 font-semibold">
              <Milestone size={14} />
              <span>{t.timeline.kicker}</span>
            </div>
          </ScrollRevealItem>
          <ScrollRevealItem>
            <h2
              data-glow="heading"
              className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-gradient-ivory"
            >
              {t.timeline.headingPrefix}
              <span className="text-gradient-luxe">{t.timeline.headingAccent}</span>
            </h2>
          </ScrollRevealItem>
        </div>
        <ScrollRevealItem>
          <p
            data-glow="body"
            data-glow-delay="0.08s"
            className="text-xs font-mono text-[#A7B4C9] max-w-sm"
          >
            {t.timeline.lead}
          </p>
        </ScrollRevealItem>
      </ScrollReveal>

      {/* Modern Minimalist Timeline Table */}
      <ScrollReveal staggerChildren={0.12} delay={0.12}>
        <div className="rounded-2xl bg-[#0F1629] border border-[rgba(218,228,245,0.14)] overflow-hidden shadow-[0_16px_44px_rgba(0,0,0,0.55)]">
          <div className="divide-y divide-[rgba(218,228,245,0.09)]">
            {t.timeline.items.map((item, idx) => {
              const isExpanded = expandedIndex === idx;
              return (
                <ScrollRevealItem key={idx}>
                  <div className="transition-colors hover:bg-[rgba(218,228,245,0.03)]">
                    {/* Clickable Row */}
                    <div
                      onClick={() => toggleExpand(idx)}
                      onMouseEnter={() => sound.playHoverSwoosh()}
                      className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer select-none"
                    >
                      {/* Left Column: Period & Organization */}
                      <div className="md:w-1/3">
                        <span className="font-mono text-xs text-[#FFD97D] font-semibold tracking-wider block mb-1">
                          {item.period}
                        </span>
                        <h3 className="font-display text-xl md:text-2xl font-bold text-[#F7F4EC]">
                          {item.organization}
                        </h3>
                      </div>

                      {/* Center Column: Role & Location */}
                      <div className="md:w-1/3 space-y-1">
                        <span className="text-sm font-medium text-[#38BDF8]">
                          {item.role}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs font-mono text-[#A7B4C9]">
                          <MapPin size={12} className="text-[#34D399]" />
                          <span>{item.location}</span>
                        </div>
                      </div>

                      {/* Right Column: Status & Expander */}
                      <div className="md:w-1/3 flex items-center justify-between md:justify-end gap-4">
                        <span className="text-xs font-mono text-[#34D399]">
                          {item.status}
                        </span>
                        <button
                          type="button"
                          className="p-2 rounded-lg text-[#A7B4C9] hover:text-[#FFD97D] transition-colors"
                          aria-label={
                            isExpanded
                              ? 'Collapse milestone details'
                              : 'Expand milestone details'
                          }
                        >
                          {isExpanded ? (
                            <ChevronUp size={18} />
                          ) : (
                            <ChevronDown size={18} />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Smooth Animated Expanded Details Panel */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-8 md:px-8 border-t border-[rgba(218,228,245,0.08)] bg-[#060913]/60 pt-6">
                            <p className="text-sm text-[#F7F4EC] leading-relaxed mb-4 font-medium">
                              {item.highlight}
                            </p>
                            <div className="space-y-2.5">
                              {item.details.map((detail, dIdx) => (
                                <div
                                  key={dIdx}
                                  className="flex items-start gap-3 text-xs md:text-sm text-[#A7B4C9]"
                                >
                                  <CheckCircle
                                    size={15}
                                    className="text-[#34D399] shrink-0 mt-0.5"
                                  />
                                  <span>{detail}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollRevealItem>
              );
            })}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
