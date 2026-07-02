'use client';

import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  getLocaleFromPathname,
  localizePath,
  type Locale
} from '@/lib/i18n';

const languages: Array<{ locale: Locale; label: string }> = [
  { locale: 'en', label: 'EN' },
  { locale: 'pt', label: 'PT' }
];

export function LanguageSwitcher({ ariaLabel = 'Language switcher' }: { ariaLabel?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = getLocaleFromPathname(pathname);

  const handleSwitch = (nextLocale: Locale) => {
    if (nextLocale === currentLocale) {
      return;
    }

    router.push(localizePath(pathname, nextLocale));
  };

  return (
    <div
      className="flex items-center gap-1 rounded-full border border-border bg-background/80 p-1"
      role="group"
      aria-label={ariaLabel}
    >
      {languages.map(({ locale, label }) => {
        const isActive = locale === currentLocale;

        return (
          <button
            key={locale}
            type="button"
            onClick={() => handleSwitch(locale)}
            aria-pressed={isActive}
            className={cn(
              'min-w-11 rounded-full px-3 py-1 text-xs font-semibold transition-colors',
              isActive
                ? 'bg-brand-secondary text-white shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
