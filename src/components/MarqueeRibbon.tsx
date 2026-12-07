import { useLanguage } from '../context/LanguageContext';

export default function MarqueeRibbon() {
  const { t } = useLanguage();
  const ribbonItems = t.marquee;

  return (
    <div
      className="relative w-full py-3.5 bg-[#0A1020] border-y border-[rgba(218,228,245,0.1)] overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Side edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#060913] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#060913] to-transparent z-10" />

      <div className="animate-marquee flex items-center">
        {[0, 1].map((dupIdx) => (
          <div key={dupIdx} className="flex items-center shrink-0">
            {ribbonItems.map((item, idx) => {
              const accentClass =
                idx % 3 === 0
                  ? 'text-[#F5C451]'
                  : idx % 3 === 1
                  ? 'text-[#34D399]'
                  : 'text-[#38BDF8]';
              return (
                <div key={`${dupIdx}-${idx}`} className="flex items-center">
                  <span className="text-[11px] font-mono tracking-[0.22em] text-[#A7B4C9] hover:text-[#F7F4EC] transition-colors px-6 whitespace-nowrap">
                    {item}
                  </span>
                  <span className={`${accentClass} text-xs font-mono opacity-80`}>
                    ·
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
