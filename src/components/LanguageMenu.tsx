import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, ChevronDown } from 'lucide-react';
import Flag from './Flag';

type Lang = { code: string; flag: string; native: string; english: string };

/** Language picker: round flag + code in the trigger, flag list in the panel. */
const LANGS: Lang[] = [
  { code: 'en', flag: 'gb', native: 'English', english: 'English' },
  { code: 'ru', flag: 'ru', native: 'Русский', english: 'Russian' },
  { code: 'hy', flag: 'am', native: 'Հայերեն', english: 'Armenian' },
];

const LanguageMenu = ({ scrolled }: { scrolled: boolean }) => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pendingFocus = useRef<number | null>(null);

  const current = LANGS.find((l) => l.code === i18n.language) ?? LANGS[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  useEffect(() => {
    if (open && pendingFocus.current !== null) {
      itemRefs.current[pendingFocus.current]?.focus();
      pendingFocus.current = null;
    }
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const pick = (code: string) => {
    i18n.changeLanguage(code);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const focusItem = (idx: number) => {
    const n = LANGS.length;
    itemRefs.current[((idx % n) + n) % n]?.focus();
  };

  const onTriggerKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) return;
    e.preventDefault();
    const active = LANGS.findIndex((l) => l.code === current.code);
    pendingFocus.current = e.key === 'ArrowUp' ? LANGS.length - 1 : active < 0 ? 0 : active;
    setOpen(true);
  };

  const onItemKey = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); focusItem(idx + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); focusItem(idx - 1); }
    else if (e.key === 'Home') { e.preventDefault(); focusItem(0); }
    else if (e.key === 'End') { e.preventDefault(); focusItem(LANGS.length - 1); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'Tab') { setOpen(false); }
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onTriggerKey}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('navNew.language')}
        className={`inline-flex items-center gap-2 h-10 md:h-11 pl-1.5 pr-3 rounded-full border text-sm font-semibold transition-all duration-200 ${
          scrolled
            ? 'border-border/80 bg-background/70 text-foreground hover:border-primary/40 hover:bg-muted/70'
            : 'border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
        } ${open ? (scrolled ? 'ring-2 ring-primary/25' : 'ring-2 ring-white/35') : ''}`}
      >
        <Flag country={current.flag} className="w-6 h-6" />
        <span className="uppercase tracking-wide">{current.code}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 opacity-70 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t('navNew.language')}
          className="silk-menu absolute right-0 top-[calc(100%+10px)] z-50 w-64 rounded-[22px] border border-border/70 bg-popover/95 p-1.5 text-popover-foreground shadow-elegant backdrop-blur-xl"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          />
          <p className="px-3 pb-1.5 pt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            {t('navNew.language')}
          </p>

          {LANGS.map((l, idx) => {
            const active = l.code === current.code;
            return (
              <button
                key={l.code}
                ref={(el) => { itemRefs.current[idx] = el; }}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => pick(l.code)}
                onKeyDown={(e) => onItemKey(e, idx)}
                className={`group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors duration-150 ${
                  active ? 'bg-primary/[0.08] ring-1 ring-inset ring-primary/20' : 'hover:bg-muted'
                }`}
              >
                <Flag
                  country={l.flag}
                  className={`w-7 h-7 transition-transform duration-200 ${active ? '' : 'group-hover:scale-105'}`}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold leading-tight">{l.native}</span>
                  <span className="block truncate text-[11px] leading-tight text-muted-foreground">
                    {l.english}
                  </span>
                </span>
                <Check
                  className={`h-4 w-4 shrink-0 text-primary transition-opacity duration-150 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguageMenu;
