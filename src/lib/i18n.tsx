'use client';
import { createContext, useContext, ReactNode } from 'react';
import { dict, type Dict, type Lang } from './dict';

type Ctx = { lang: Lang; t: Dict };

const LangCtx = createContext<Ctx>({ lang: 'en', t: dict.en });

/**
 * Language comes from the route (/ is English, /ar is Arabic), so the first paint
 * already shows the right language. No stored preference, no flash of the wrong one.
 */
export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangCtx.Provider value={{ lang, t: dict[lang] }}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);

/** Current path with any /ar prefix removed, trailing slash stripped. */
export function basePath(pathname: string): string {
  const stripped = pathname.replace(/^\/ar(?=\/|$)/, '');
  const clean = stripped.replace(/\/+$/, '');
  return clean || '/';
}

export function langFromPath(pathname: string): Lang {
  return /^\/ar(\/|$)/.test(pathname) ? 'ar' : 'en';
}
