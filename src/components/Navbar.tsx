'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useLang, basePath } from '@/lib/i18n';
import { ROUTES, asset, localePath } from '@/lib/site';

export default function Navbar() {
  const { t, lang } = useLang();
  const pathname = usePathname() || '/';
  const current = basePath(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu when the route changes.
  useEffect(() => setOpen(false), [pathname]);

  // Menu behaviour: Escape closes it, the page behind it does not scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Demo sits with the product pages; contact stays last, just before the call to action.
  const demo = { href: `${localePath('/', lang)}#demo`, label: t.nav.demo, match: '#demo' };
  const links = ROUTES.flatMap((r) => {
    const item = { href: localePath(r.path, lang), label: t.nav[r.key], match: r.path };
    return r.path === '/services' ? [item, demo] : [item];
  });

  return (
    <header
      className={`theme-dark fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line bg-bg0/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-4">
        <Link href={localePath('/', lang)} className="flex shrink-0 items-center gap-3" aria-label={t.nav.home}>
          <Image src={asset('/images/logo-mark-white.png')} alt="" width={44} height={34} className="h-8 w-auto" priority />
          <span className="font-display text-lg font-bold leading-none tracking-tight">
            THE MULTI<span className="font-light">ONE</span>
          </span>
        </Link>

        <nav aria-label={t.nav.menu} className="hidden items-center gap-7 lg:flex">
          {links.map((l) => {
            const active = current === l.match;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`nav-link ${active ? 'nav-link-active' : ''}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={localePath(current, lang === 'en' ? 'ar' : 'en')}
            hrefLang={lang === 'en' ? 'ar' : 'en'}
            aria-label={t.nav.switchLabel}
            className="rounded-full border border-fg/25 px-3 py-1.5 text-xs font-semibold text-fg/80 transition hover:border-volt hover:text-volt"
          >
            {t.nav.switchTo}
          </Link>
          <Link href={localePath('/contact', lang)} className="btn btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            {t.nav.cta}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-fg/20 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.close : t.nav.menu}
          >
            <span className={`h-0.5 w-5 bg-fg transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-5 bg-fg transition ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-5 bg-fg transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 start-0 h-[2px] bg-volt transition-[width] duration-150" style={{ width: `${progress * 100}%` }} aria-hidden />

      {open && (
        <div id="mobile-menu" ref={panelRef} className="container-x max-h-[calc(100dvh-5rem)] overflow-y-auto pb-8 lg:hidden">
          <nav aria-label={t.nav.menu} className="flex flex-col">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="border-b border-line py-4 font-display text-lg">
                {l.label}
              </Link>
            ))}
            <Link href={localePath('/contact', lang)} className="btn btn-primary mt-6">
              {t.nav.cta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
