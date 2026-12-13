'use client';
import { ReactNode, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useLang } from '@/lib/i18n';
import { SITE } from '@/lib/site';
import Cursor from './Cursor';
import Navbar from './Navbar';
import Footer from './Footer';

/**
 * Page frame: keeps <html lang/dir> in sync with the route (needed for client-side
 * navigation between / and /ar) and renders the shared chrome around the page body.
 */
export default function Shell({ children }: { children: ReactNode }) {
  const { lang } = useLang();
  const path = usePathname();

  useEffect(() => {
    const d = document.documentElement;
    d.lang = lang;
    d.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang, path]);

  return (
    <>
      <a href="#main" className="skip-link">
        {lang === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content'}
      </a>
      <Cursor />
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <span className="sr-only">{SITE.name}</span>
    </>
  );
}
