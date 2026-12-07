import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_OWNER, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { X, CornerDownLeft } from 'lucide-react';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenHire: () => void;
}

interface LogEntry {
  type: 'input' | 'output' | 'system' | 'error';
  text: string;
}

export default function TerminalModal({
  isOpen,
  onClose,
  onOpenHire,
}: TerminalModalProps) {
  const [logs, setLogs] = useState<LogEntry[]>([
    { type: 'system', text: 'MAHDI_OS v2.4.0 (x86_64-sylhet-bd)' },
    {
      type: 'system',
      text: 'Type "help" for a list of commands, or click the shortcut buttons below.',
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 100);
    const handleGlobalEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        sound.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', handleGlobalEsc);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleGlobalEsc);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    sound.playClick();
    setHistory((prev) => [...prev, rawCmd]);
    setHistoryIdx(-1);

    const newLogs: LogEntry[] = [...logs, { type: 'input', text: `$ ${rawCmd}` }];

    switch (cmd) {
      case 'help':
        newLogs.push({
          type: 'output',
          text: `Available commands:
  whoami    - Developer profile summary
  projects  - Inspect production artifacts
  skills    - List core capabilities
  edu       - Metropolitan University details
  contact   - Display verified communication channels
  hire      - Launch direct inquiry drawer
  sound     - Toggle tactile audio synthesis
  clear     - Wipe console history
  exit      - Close terminal modal`,
        });
        break;

      case 'whoami':
        newLogs.push({
          type: 'output',
          text: `${PORTFOLIO_OWNER.name}
Role: ${PORTFOLIO_OWNER.tagline}
Campus: ${PORTFOLIO_OWNER.institution}, ${PORTFOLIO_OWNER.location}
Status: ${PORTFOLIO_OWNER.status}`,
        });
        break;

      case 'projects':
        newLogs.push({
          type: 'output',
          text: PROJECTS.map(
            (p) =>
              `[${p.artifactNumber}] ${p.title} (${p.category}) -> Tech: ${p.techStack.join(', ')}`
          ).join('\n'),
        });
        break;

      case 'skills':
        newLogs.push({
          type: 'output',
          text: SKILL_CATEGORIES.map(
            (c) => `${c.title.toUpperCase()}: ${c.skills.map((s) => s.name).join(', ')}`
          ).join('\n'),
        });
        break;

      case 'edu':
        newLogs.push({
          type: 'output',
          text: `METROPOLITAN UNIVERSITY (Sylhet, Bangladesh)
Discipline: B.Sc. in Computer Science & Engineering
Timeline: 2024 — Present
Focus: Systems Engineering, Algorithm Analysis, Database Architecture`,
        });
        break;

      case 'contact':
        newLogs.push({
          type: 'output',
          text: `Email: ${PORTFOLIO_OWNER.email}
Instagram: @mahdixoneshot
Facebook: Mahdi Islam Chowdhury
Location: Sylhet, Bangladesh`,
        });
        break;

      case 'hire':
        newLogs.push({ type: 'output', text: 'Opening inquiry drawer...' });
        setTimeout(() => {
          onClose();
          onOpenHire();
        }, 250);
        break;

      case 'sound': {
        const nextMute = sound.toggleMute();
        newLogs.push({
          type: 'output',
          text: `Tactile UI audio is now: ${nextMute ? 'MUTED' : 'ENABLED'}`,
        });
        break;
      }

      case 'clear':
        setLogs([]);
        setInputVal('');
        return;

      case 'exit':
      case 'quit':
        onClose();
        return;

      case 'sudo':
        newLogs.push({
          type: 'error',
          text: 'mahdi is not in the sudoers file. This incident will be reported to Metropolitan University sysadmin.',
        });
        break;

      default:
        newLogs.push({
          type: 'error',
          text: `command not found: "${rawCmd}". Type "help" for available commands.`,
        });
        break;
    }

    setLogs(newLogs);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIdx + 1;
        if (nextIdx < history.length) {
          setHistoryIdx(nextIdx);
          setInputVal(history[history.length - 1 - nextIdx]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInputVal('');
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Developer Terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060913]/88 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl h-[560px] rounded-2xl bg-[#060913] border border-[rgba(218,228,245,0.2)] flex flex-col overflow-hidden shadow-[0_24px_75px_rgba(0,0,0,0.95)]"
          >
            {/* Terminal Header Bar */}
            <div className="h-10 px-4 bg-[#0F1629] border-b border-[rgba(218,228,245,0.12)] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FB7185]/85" />
                <div className="w-3 h-3 rounded-full bg-[#F5C451]/85" />
                <div className="w-3 h-3 rounded-full bg-[#34D399]/85" />
                <span className="ml-2 font-mono text-xs text-[#A7B4C9]">
                  mahdi@metropolitan-mu: ~
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onClose();
                }}
                onMouseEnter={() => sound.playHoverClick()}
                aria-label="Close terminal modal"
                className="p-1 rounded text-[#A7B4C9] hover:text-[#F7F4EC] transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Terminal Output Area */}
            <div className="flex-1 p-5 overflow-y-auto font-mono text-xs text-[#F7F4EC] space-y-2 select-text">
              {logs.map((log, idx) => (
                <div key={idx} className="leading-relaxed">
                  {log.type === 'input' && (
                    <span className="text-[#38BDF8] font-bold">{log.text}</span>
                  )}
                  {log.type === 'system' && (
                    <span className="text-[#FFD97D]">{log.text}</span>
                  )}
                  {log.type === 'output' && (
                    <pre className="text-[#F7F4EC]/92 font-mono whitespace-pre-wrap font-sans">
                      {log.text}
                    </pre>
                  )}
                  {log.type === 'error' && (
                    <span className="text-[#FB7185]">{log.text}</span>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Quick Command Buttons */}
            <div className="px-4 py-2 bg-[#0F1629]/65 border-t border-[rgba(218,228,245,0.08)] flex flex-wrap gap-1.5 shrink-0">
              {['whoami', 'projects', 'skills', 'edu', 'contact', 'hire', 'clear'].map(
                (c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => handleCommand(c)}
                    onMouseEnter={() => sound.playHoverClick()}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-[rgba(218,228,245,0.08)] hover:bg-[#F5C451] hover:text-[#060913] text-[#A7B4C9] transition-all"
                  >
                    {c}
                  </button>
                )
              )}
            </div>

            {/* Terminal Input Bar */}
            <div className="p-3 bg-[#0F1629] border-t border-[rgba(218,228,245,0.12)] flex items-center gap-2 shrink-0">
              <span className="font-mono text-xs text-[#34D399]">$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type command (e.g. whoami, projects, hire)..."
                className="flex-1 bg-transparent text-xs font-mono text-[#F7F4EC] outline-none placeholder-[#71809A]"
              />
              <button
                type="button"
                onClick={() => handleCommand(inputVal)}
                onMouseEnter={() => sound.playHoverClick()}
                aria-label="Run command"
                className="p-1.5 rounded bg-[rgba(218,228,245,0.08)] text-[#A7B4C9] hover:text-[#FFD97D]"
              >
                <CornerDownLeft size={14} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
