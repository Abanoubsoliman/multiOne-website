'use client';
import Link from 'next/link';
import Reveal from './Reveal';
import { useLang } from '@/lib/i18n';
import { SITE, localePath } from '@/lib/site';

export default function CtaBand() {
  const { t, lang } = useLang();
  return (
    <section className="container-x pb-24 sm:pb-28">
      <Reveal>
        <div className="theme-dark relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-deep via-bg1 to-brand p-8 text-fg sm:p-14">
          <div className="absolute -end-24 -top-24 h-80 w-80 rounded-full bg-white/10" aria-hidden />
          <h2 className="h-display max-w-2xl text-3xl sm:text-5xl">{t.cta.title}</h2>
          <p className="mt-4 max-w-lg text-base text-fg/75 sm:text-lg">{t.cta.sub}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href={localePath('/contact', lang)} className="btn bg-white text-brand-deep hover:bg-bg0">
              {t.cta.c} <span aria-hidden>→</span>
            </Link>
            <a href={SITE.phoneHref} className="btn btn-ghost" dir="ltr">
              {SITE.phone}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
