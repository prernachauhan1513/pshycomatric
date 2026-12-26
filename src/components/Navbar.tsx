import { Compass, Cloud, CloudOff, Languages } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../lib/i18n';
import { isSupabaseConfigured } from '../lib/supabase';
import { UI_TEXT } from '../lib/translations';

interface NavbarProps {
  offlineOverride?: boolean;
}

export function Navbar({ offlineOverride = false }: NavbarProps) {
  const isOffline = !isSupabaseConfigured || offlineOverride;
  const { lang, toggleLang } = useLanguage();
  const t = UI_TEXT[lang];

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm transition-transform group-hover:scale-105">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              PathFinder <span className="text-brand-600">AI</span>
            </span>
            <p className="hidden text-[11px] font-medium text-slate-500 sm:block">
              {t.subtitle}
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLang}
            data-testid="lang-toggle-btn"
            aria-label="Toggle language between English and Hindi"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
          >
            <Languages className="h-3.5 w-3.5 text-brand-600" />
            <span className={lang === 'en' ? 'text-brand-700' : 'text-slate-400'}>EN</span>
            <span className="text-slate-300">|</span>
            <span className={lang === 'hi' ? 'text-brand-700' : 'text-slate-400'}>हिं</span>
          </button>

          {isOffline ? (
            <span
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800"
              title={t.cloudOfflineTitle}
            >
              <CloudOff className="h-3.5 w-3.5 text-amber-600" />
              {t.cloudOffline}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
              <Cloud className="h-3.5 w-3.5 text-emerald-600" />
              {t.cloudOnline}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
