import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { PORTFOLIO_OWNER } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';
import {
  X,
  Mail,
  Send,
  Copy,
  Check,
  Instagram,
  Facebook,
  Github,
  MapPin,
} from 'lucide-react';

interface ContactDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactDrawer({ isOpen, onClose }: ContactDrawerProps) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectTypeIdx, setProjectTypeIdx] = useState<number>(0);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => {
      nameInputRef.current?.focus();
    }, 140);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        sound.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = () => {
    sound.playSuccess();
    navigator.clipboard.writeText(PORTFOLIO_OWNER.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playSuccess();

    try {
      confetti({
        particleCount: 65,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#F5C451', '#34D399', '#38BDF8', '#FB7185', '#F7F4EC'],
      });
    } catch {
      // Ignore
    }

    setSubmitted(true);

    const chosenType = t.contact.inquiryTypes[projectTypeIdx] ?? t.contact.inquiryTypes[0];

    // Also trigger mailto so message is never lost
    const subject = encodeURIComponent(
      `[Inquiry: ${chosenType}] from ${name || 'Portfolio Visitor'}`
    );
    const body = encodeURIComponent(
      `Hello Mahdi,\n\nMy name is ${name} (${email}).\nProject Type: ${chosenType}\n\nMessage:\n${message}\n\nSent via mahdi-portfolio.`
    );
    window.location.href = `mailto:${PORTFOLIO_OWNER.email}?subject=${subject}&body=${body}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-drawer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="fixed inset-0 z-50 flex justify-end bg-[#060913]/82 backdrop-blur-md"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg h-full bg-[#0F1629] border-l border-[rgba(218,228,245,0.16)] flex flex-col justify-between p-6 sm:p-8 overflow-y-auto shadow-[0_0_80px_rgba(0,0,0,0.92)]"
          >
            {/* Header */}
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[rgba(218,228,245,0.12)]">
                <div>
                  <span className="text-xs font-mono text-[#FFD97D] tracking-widest uppercase font-semibold block mb-1">
                    {t.contact.kicker}
                  </span>
                  <h3
                    id="contact-drawer-title"
                    className="font-display text-2xl font-extrabold text-gradient-ivory"
                  >
                    {t.contact.headingPrefix}
                    <span className="text-gradient-luxe">{t.contact.headingAccent}</span>
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onClose();
                  }}
                  onMouseEnter={() => sound.playHoverClick()}
                  aria-label="Close contact drawer"
                  className="p-2 rounded-lg bg-[rgba(218,228,245,0.06)] hover:bg-[rgba(245,196,81,0.18)] text-[#F7F4EC] transition-all"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Quick Copy Email Strip */}
              <div className="my-6 p-4 rounded-xl bg-[#060913] border border-[rgba(218,228,245,0.12)] flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={16} className="text-[#38BDF8] shrink-0" />
                  <span className="font-mono text-xs text-[#F7F4EC] select-all truncate">
                    {PORTFOLIO_OWNER.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  onMouseEnter={() => sound.playHoverClick()}
                  className="px-3 py-1.5 text-[11px] font-mono bg-[rgba(218,228,245,0.1)] hover:bg-[#F5C451] hover:text-[#060913] text-[#F7F4EC] rounded transition-all flex items-center gap-1.5 shrink-0"
                >
                  {copied ? (
                    <Check size={12} className="text-[#34D399]" />
                  ) : (
                    <Copy size={12} />
                  )}
                  <span>{copied ? t.contact.copied : t.contact.copy}</span>
                </button>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#34D399]/20 border border-[#34D399] flex items-center justify-center text-[#34D399]">
                    <Check size={24} />
                  </div>
                  <h4 className="font-display text-xl font-bold text-gradient-ivory">
                    {t.contact.submittedTitle}
                  </h4>
                  <p className="text-sm text-[#A7B4C9] max-w-sm mx-auto leading-relaxed">
                    {t.contact.submittedBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-mono text-[#FFD97D] hover:underline"
                  >
                    {t.contact.sendAnother}
                  </button>
                </div>
              ) : (
                /* Inquiry Form */
                <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                  <div>
                    <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      ref={nameInputRef}
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3.5 py-2.5 text-[#F7F4EC] outline-none font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                      {t.contact.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3.5 py-2.5 text-[#F7F4EC] outline-none font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                      {t.contact.inquiryTypeLabel}
                    </label>
                    <select
                      value={projectTypeIdx}
                      onChange={(e) => setProjectTypeIdx(Number(e.target.value))}
                      className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3.5 py-2.5 text-[#F7F4EC] outline-none font-sans"
                    >
                      {t.contact.inquiryTypes.map((label, idx) => (
                        <option key={idx} value={idx}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[#A7B4C9] mb-1.5 uppercase tracking-wider">
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full bg-[#060913] border border-[rgba(218,228,245,0.14)] focus:border-[#F5C451] rounded-lg px-3.5 py-2.5 text-[#F7F4EC] outline-none font-sans resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    onMouseEnter={() => sound.playHoverClick()}
                    className="w-full py-3.5 bg-gradient-to-r from-[#F5C451] to-[#FFD97D] hover:from-[#FFD97D] hover:to-[#34D399] text-[#060913] text-xs font-mono font-bold uppercase rounded-lg transition-all flex items-center justify-center gap-2 shadow-[0_4px_24px_rgba(245,196,81,0.28)] mt-2"
                  >
                    <Send size={14} />
                    <span>{t.contact.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Footer Socials */}
            <div className="pt-6 border-t border-[rgba(218,228,245,0.12)] space-y-4 mt-6">
              <div className="flex items-center justify-between text-xs font-mono text-[#A7B4C9]">
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} className="text-[#F5C451]" />
                  <span>{t.hero.location}</span>
                </span>
                <span>{t.hero.university}</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href={PORTFOLIO_OWNER.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => sound.playHoverClick()}
                  className="p-2.5 rounded-lg border border-[rgba(218,228,245,0.12)] hover:border-[#FB7185] hover:text-[#FB7185] text-[#A7B4C9] flex items-center justify-center gap-2 text-xs font-mono transition-all"
                >
                  <Instagram size={14} />
                  <span>Insta</span>
                </a>
                <a
                  href={PORTFOLIO_OWNER.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => sound.playHoverClick()}
                  className="p-2.5 rounded-lg border border-[rgba(218,228,245,0.12)] hover:border-[#38BDF8] hover:text-[#38BDF8] text-[#A7B4C9] flex items-center justify-center gap-2 text-xs font-mono transition-all"
                >
                  <Facebook size={14} />
                  <span>FB</span>
                </a>
                <a
                  href={PORTFOLIO_OWNER.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => sound.playHoverClick()}
                  className="p-2.5 rounded-lg border border-[rgba(218,228,245,0.12)] hover:border-[#FFD97D] hover:text-[#FFD97D] text-[#A7B4C9] flex items-center justify-center gap-2 text-xs font-mono transition-all"
                >
                  <Github size={14} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
