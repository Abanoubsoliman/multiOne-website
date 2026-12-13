'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useLang, basePath } from '@/lib/i18n';
import { usePathname } from 'next/navigation';
import { LEGAL_ROUTES, ROUTES, SITE, asset, localePath, mapHref } from '@/lib/site';

export default function Footer() {
  const { t, lang } = useLang();
  const pathname = usePathname() || '/';
  const current = basePath(pathname);
  const year = new Date().getFullYear();

  return (
    <footer className="theme-dark relative overflow-hidden border-t border-line bg-bg0">
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Image
              src={asset('/images/logo-full-white.png')}
              alt={SITE.name}
              width={220}
              height={125}
              className="h-auto w-44"
            />
            <p className="mt-5 max-w-xs text-sm text-fg/60">{t.footer.tag}</p>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-fg/70 transition hover:text-volt"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
              </svg>
              {SITE.instagramHandle}
            </a>
          </div>

          <nav aria-label={t.footer.explore}>
            <h2 className="eyebrow mb-5">{t.footer.explore}</h2>
            <ul className="space-y-3 text-sm text-fg/70">
              {ROUTES.map((r) => (
                <li key={r.path}>
                  <Link href={localePath(r.path, lang)} className="transition hover:text-volt">
                    {t.nav[r.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.services}>
            <h2 className="eyebrow mb-5">{t.footer.services}</h2>
            <ul className="space-y-3 text-sm text-fg/70">
              {t.services.items.map((s) => (
                <li key={s.t}>
                  <Link href={localePath('/services', lang)} className="transition hover:text-volt">
                    {s.t}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow mb-5">{t.footer.contact}</h2>
            <ul className="space-y-3 text-sm text-fg/70">
              <li>
                <span className="block text-[11px] uppercase tracking-widest text-fg/40">{t.contact.cairo}</span>
                <a href={SITE.phoneHref} className="hover:text-volt" dir="ltr">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <span className="block text-[11px] uppercase tracking-widest text-fg/40">{t.contact.dubai}</span>
                <a href={SITE.dubaiPhoneHref} className="hover:text-volt" dir="ltr">
                  {SITE.dubaiPhone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-volt" dir="ltr">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={mapHref} target="_blank" rel="noopener noreferrer" className="hover:text-volt">
                  {lang === 'ar' ? SITE.addressAr : SITE.address}
                </a>
              </li>
              <li className="text-fg/50">{t.contact.hoursValue}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-7 text-xs text-fg/45 sm:flex-row sm:items-center">
          <span>
            © {year} {SITE.name}. {t.footer.rights}
          </span>
          <span className="flex flex-wrap items-center gap-5">
            {LEGAL_ROUTES.map((r) => (
              <Link key={r.path} href={localePath(r.path, lang)} className="transition hover:text-volt">
                {t.footer[r.key]}
              </Link>
            ))}
            <Link
              href={localePath(current, lang === 'en' ? 'ar' : 'en')}
              hrefLang={lang === 'en' ? 'ar' : 'en'}
              className="transition hover:text-volt"
            >
              {t.nav.switchTo}
            </Link>
          </span>
        </div>
      </div>
      <div
        className="pointer-events-none select-none overflow-hidden text-center font-display text-[20vw] font-bold leading-none text-outline opacity-30"
        aria-hidden
      >
        MULTIONE
      </div>
    </footer>
  );
}
