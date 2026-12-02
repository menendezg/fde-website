import { siteConfig } from '../data/siteConfig';
import { siteConfigEs } from '../data/siteConfigEs';

export type Locale = 'en' | 'es';

export function getSiteData(lang: Locale = 'en') {
  return lang === 'es' ? siteConfigEs : siteConfig;
}

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed || '/';
}

export function getAlternatePaths(pathname: string): {
  enPath: string;
  esPath: string;
} {
  const clean = normalizePath(pathname);

  if (clean === '/es') {
    return { enPath: '/', esPath: '/es' };
  }

  if (clean.startsWith('/es/')) {
    const stripped = clean.slice(3) || '/';
    return { enPath: stripped, esPath: clean };
  }

  return {
    enPath: clean,
    esPath: clean === '/' ? '/es' : `/es${clean}`,
  };
}

export function localizePath(path: string, lang: Locale): string {
  const { enPath, esPath } = getAlternatePaths(path);
  return lang === 'es' ? esPath : enPath;
}
