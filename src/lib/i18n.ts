export const locales = ['en', 'pt'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getLocaleFromPathname(pathname: string): Locale {
  return pathname === '/pt' || pathname.startsWith('/pt/') ? 'pt' : 'en';
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === '/pt') {
    return '/';
  }

  if (pathname.startsWith('/pt/')) {
    return pathname.slice(3) || '/';
  }

  return pathname;
}

export function localizePath(pathname: string, locale: Locale): string {
  const basePath = stripLocalePrefix(pathname);

  if (locale === 'pt') {
    return basePath === '/' ? '/pt' : `/pt${basePath}`;
  }

  return basePath;
}
