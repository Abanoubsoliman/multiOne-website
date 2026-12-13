'use client';
import Link from 'next/link';
import { LangProvider, useLang } from '@/lib/i18n';
import type { Lang } from '@/lib/dict';
import { localePath } from '@/lib/site';
import Shell from '@/components/Shell';

function NotFound() {
  const { t, lang } = useLang();
  return (
    <section className="theme-dark flex min-h-[70svh] items-center bg-gradient-to-b from-bg0 to-bg1 py-32">
      <div className="container-x">
        <span className="eyebrow">404</span>
        <h1 className="h-display mt-6 max-w-2xl text-4xl sm:text-6xl">{t.notFound.title}</h1>
        <p className="mt-5 max-w-xl text-fg/65">{t.notFound.sub}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href={localePath('/', lang)} className="btn btn-primary">
            {t.notFound.cta}
          </Link>
          <Link href={localePath('/contact', lang)} className="btn btn-ghost">
            {t.nav.contact}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function NotFoundView({ lang = 'en' }: { lang?: Lang }) {
  return (
    <LangProvider lang={lang}>
      <Shell>
        <NotFound />
      </Shell>
    </LangProvider>
  );
}
