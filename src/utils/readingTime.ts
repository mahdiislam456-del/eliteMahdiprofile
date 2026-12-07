import { Project } from '../types';
import { LanguageCode } from '../data/i18n';

export interface ReadingTimeStats {
  words: number;
  minutes: number;
  label: string;
  compactLabel: string;
}

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function toBengaliNumber(num: number): string {
  return String(num)
    .split('')
    .map((ch) => {
      const idx = Number(ch);
      return Number.isNaN(idx) ? ch : BENGALI_DIGITS[idx];
    })
    .join('');
}

/**
 * Dynamically computes estimated reading time from actual text segments.
 * Uses a measured technical-prose pace (175 words per minute) so short
 * architectural summaries and deeper breakdowns reflect real content length.
 */
export function estimateReadingTime(
  segments: string[],
  wordsPerMinute = 175,
  language: LanguageCode = 'en'
): ReadingTimeStats {
  const combined = segments
    .filter(Boolean)
    .join(' ')
    .trim();

  const words = combined ? combined.split(/\s+/).length : 0;
  const rawMinutes = words / wordsPerMinute;
  const minutes = Math.max(1, Math.round(rawMinutes));

  if (language === 'bn') {
    const bnMin = toBengaliNumber(minutes);
    const bnWords = toBengaliNumber(words);
    const compactLabel = rawMinutes < 0.75 ? '< ১ মিনিট পাঠ' : `${bnMin} মিনিট পাঠ`;
    const label = `${compactLabel} (${bnWords} শব্দ)`;
    return { words, minutes, label, compactLabel };
  }

  const compactLabel = rawMinutes < 0.75 ? '< 1 min read' : `${minutes} min read`;
  const label =
    rawMinutes < 0.75
      ? `< 1 min read (${words} words)`
      : `${minutes} min read (${words} words)`;

  return {
    words,
    minutes,
    label,
    compactLabel,
  };
}

export function getProjectReadingStats(
  project: Project,
  language: LanguageCode = 'en',
  localizedSegments?: string[]
): ReadingTimeStats {
  const segments = localizedSegments ?? [
    project.title,
    project.subtitle,
    project.description,
    project.impact,
    project.architecture,
    ...project.features,
  ];
  return estimateReadingTime(segments, 175, language);
}
