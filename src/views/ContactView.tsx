'use client';
import { LangProvider, useLang } from '@/lib/i18n';
import type { Lang } from '@/lib/dict';
import { SITE, localePath, mapHref } from '@/lib/site';
import Link from 'next/link';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';

function Contact() {
  const { t, lang } = useLang();
  const c = t.contact;

  const rows = [
    { label: c.cairo, value: SITE.phone, href: SITE.phoneHref, ltr: true },
    { label: c.dubai, value: SITE.dubaiPhone, href: SITE.dubaiPhoneHref, ltr: true },
    { label: c.email, value: SITE.email, href: `mailto:${SITE.email}`, ltr: true },
    { label: c.instagram, value: SITE.instagramHandle, href: SITE.instagram, ltr: true },
  ];

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} sub={c.sub} />
      <section className="container-x grid gap-12 pb-24 pt-14 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <Reveal>
            <div className="space-y-7">
              {rows.map((row) => (
                <div key={row.label}>
                  <div className="eyebrow mb-2">{row.label}</div>
                  <a href={row.href} className="text-lg transition hover:text-brand sm:text-xl" dir={row.ltr ? 'ltr' : undefined}>
                    {row.value}
                  </a>
                </div>
              ))}
              <div>
                <div className="eyebrow mb-2">{c.address}</div>
                <a href={mapHref} target="_blank" rel="noopener noreferrer" className="text-lg leading-snug transition hover:text-brand">
                  {lang === 'ar' ? SITE.addressAr : SITE.address}
                  <span className="mt-1 block text-sm text-brand">{c.map} ↗</span>
                </a>
              </div>
              <div>
                <div className="eyebrow mb-2">{c.hours}</div>
                <p className="text-base text-fg/70">{c.hoursValue}</p>
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={120} className="lg:col-span-3">
          <div className="card p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold">{c.direct}</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </section>
      <section className="container-x pb-20">
        <Reveal>
          <p className="text-sm text-fg/50">
            {lang === 'ar' ? 'بتدور على البيت الذكي أو المكتب الذكي؟' : 'Looking for smart home or smart office?'}{' '}
            <Link href={localePath('/smart-home', lang)} className="text-brand hover:underline">
              {t.nav.smartHome}
            </Link>{' '}
            ·{' '}
            <Link href={localePath('/smart-office', lang)} className="text-brand hover:underline">
              {t.nav.smartOffice}
            </Link>
          </p>
        </Reveal>
      </section>
    </>
  );
}

export default function ContactView({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <Shell>
        <Contact />
      </Shell>
    </LangProvider>
  );
}
