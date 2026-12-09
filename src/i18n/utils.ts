import { ui, type Lang } from './ui';

export const languages: Record<Lang, string> = { es: 'Español', en: 'English' };
export const defaultLang: Lang = 'es';
export const htmlLang: Record<Lang, string> = { es: 'es-AR', en: 'en' };

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first === 'en' ? 'en' : 'es';
}

export function useTranslations(lang: Lang) {
  return ui[lang];
}

/** Base path for each locale ("" for es, "/en" for en). */
export const localeBase = (lang: Lang) => (lang === 'es' ? '' : '/en');

/** Route of the projects segment per locale. */
export const projectsSegment: Record<Lang, string> = { es: 'proyectos', en: 'projects' };

export const homePath = (lang: Lang) => (lang === 'es' ? '/' : '/en');
export const projectPath = (lang: Lang, slug: string) =>
  `${localeBase(lang)}/${projectsSegment[lang]}/${slug}`;

/** Equivalent path in the other language, for the language switcher and hreflang. */
export function alternatePath(pathname: string, target: Lang): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const m = clean.match(/^(?:\/en)?\/(proyectos|projects)\/([^/]+)$/);
  if (m) return projectPath(target, m[2]);
  return homePath(target);
}

/** Strip the "es/" | "en/" prefix of a collection entry id. */
export const slugFromId = (id: string) => id.split('/').slice(1).join('/');
