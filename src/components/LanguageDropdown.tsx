import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';

interface LanguageDropdownProps {
  placement?: 'bottom' | 'top';
  align?: 'right' | 'left';
  compact?: boolean;
}

export function LanguageDropdown({
  placement = 'bottom',
  align = 'right',
  compact = false,
}: LanguageDropdownProps) {
  const { language, currentLanguageOption, languages, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code: Language) => {
    setLanguage(code);
    setOpen(false);
  };

  const positionClass =
    placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2.5';
  const alignClass = align === 'left' ? 'left-0' : 'right-0';

  return (
    <div ref={containerRef} className="relative inline-flex shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.languageMenuLabel}
        className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.04] font-medium text-zinc-200 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.08] hover:text-white whitespace-nowrap shrink-0 cursor-pointer ${
          compact ? 'min-h-[38px] px-3 text-xs' : 'min-h-[40px] px-3.5 text-xs'
        }`}
      >
        <Globe className="h-3.5 w-3.5 text-[#FDB415]" aria-hidden="true" />
        <span className="font-mono tracking-[0.02em]">{currentLanguageOption.shortCode}</span>
        {!compact && (
          <span className="hidden text-zinc-400 xl:inline">{currentLanguageOption.nativeName}</span>
        )}
        <ChevronDown
          className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 ${
            open ? 'rotate-180 text-[#FDB415]' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label={t.nav.languageMenuLabel}
            initial={{ opacity: 0, y: placement === 'top' ? 6 : -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: placement === 'top' ? 4 : -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute z-50 w-60 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#131317]/98 p-1.5 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl ${positionClass} ${alignClass}`}
          >
            <div className="px-3 py-2 text-[11px] font-medium text-zinc-500">
              {t.nav.languageMenuLabel}
            </div>
            <div className="flex flex-col gap-0.5">
              {languages.map((option) => {
                const isSelected = option.code === language;
                return (
                  <button
                    key={option.code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(option.code)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FDB415]/14 text-white'
                        : 'text-zinc-300 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-medium">{option.nativeName}</span>
                        <span className="font-mono text-[11px] text-zinc-500">
                          {option.shortCode}
                        </span>
                      </div>
                      <p className="truncate text-[11px] text-zinc-500">{option.region}</p>
                    </div>
                    {isSelected && (
                      <Check className="h-4 w-4 shrink-0 text-[#FDB415]" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
