'use client';
import Link from 'next/link';
import Image from 'next/image';
import { LangProvider, useLang } from '@/lib/i18n';
import type { Lang } from '@/lib/dict';
import { SITE, asset, localePath } from '@/lib/site';
import { businessJsonLd } from '@/lib/metadata';
import Shell from '@/components/Shell';
import Reveal from '@/components/Reveal';
import HeroMark from '@/components/HeroMark';
import Network from '@/components/Network';
import FeatureGrid from '@/components/FeatureGrid';
import Demo from '@/components/Demo';
import CtaBand from '@/components/CtaBand';
import { Facts, LogoStrip } from '@/components/Brand';
import JsonLd from '@/components/JsonLd';

function Home() {
  const { t, lang } = useLang();
  const marquee = [...t.marqueeWords, ...t.marqueeWords];

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <JsonLd data={businessJsonLd(lang)} />
      <JsonLd data={faqLd} />

      {/* HERO */}
      <section className="theme-dark relative flex items-start overflow-hidden bg-gradient-to-b from-bg0 to-bg1 noise sm:min-h-[92svh] sm:items-center">
        <div className="grid-bg absolute inset-0" aria-hidden />
        <Network />
        <HeroMark />
        <div className="absolute start-1/3 top-1/4 h-[520px] w-[520px] rounded-full bg-volt/10 blur-[140px]" aria-hidden />
        <div className="container-x relative pb-16 pt-28 sm:pb-20 lg:[&>*]:max-w-[58%]">
          <Reveal>
            <span className="eyebrow">{t.hero.eyebrow}</span>
          </Reveal>
          <h1 className="h-display mt-5 text-[clamp(2.3rem,6vw,5.6rem)] sm:mt-6">
            <Reveal delay={60}>
              <span className="block">{t.hero.l1}</span>
            </Reveal>
            <Reveal delay={140}>
              <span className="block text-volt">{t.hero.l2}</span>
            </Reveal>
          </h1>
          <Reveal delay={220}>
            <p className="mt-7 max-w-xl text-base text-fg/65 sm:text-lg">{t.hero.sub}</p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href={localePath('/contact', lang)} className="btn btn-primary w-full sm:w-auto">
                {t.hero.c1} <span aria-hidden>→</span>
              </Link>
              <a href="#demo" className="btn btn-ghost w-full sm:w-auto">
                {t.hero.c2}
              </a>
            </div>
          </Reveal>
        </div>
        <div className="absolute bottom-6 start-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-fg/40 sm:flex" aria-hidden>
          {t.hero.scroll}
          <span className="h-10 w-px animate-float bg-gradient-to-b from-volt to-transparent" />
        </div>
      </section>

      <Facts />

      {/* MARQUEE */}
      <section className="theme-dark overflow-hidden border-b border-line bg-brand-deep py-5" dir="ltr" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {marquee.map((word, i) => (
            <span key={i} className="font-display text-2xl font-bold text-outline sm:text-4xl">
              {word} <span className="text-volt">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* PROMISE */}
      <section className="container-x py-20 sm:py-24">
        <Reveal>
          <span className="eyebrow">{t.promise.eyebrow}</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="h-display mb-12 mt-5 max-w-3xl text-3xl sm:text-5xl">{t.promise.title}</h2>
        </Reveal>
        <FeatureGrid items={t.promise.items} cols={3} startIcon={3} />
      </section>

      {/* HOME / OFFICE */}
      <section className="container-x pb-20 sm:pb-24">
        <Reveal>
          <span className="eyebrow mb-8">{t.split.eyebrow}</span>
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-2">
          {(
            [
              ['/smart-home', '/images/stock/villa-night.jpg', t.split.home],
              ['/smart-office', '/images/stock/office.jpg', t.split.office],
            ] as const
          ).map(([href, img, copy], i) => (
            <Reveal key={href} delay={i * 120}>
              <Link href={localePath(href, lang)} data-cursor className="theme-dark group relative block h-[420px] overflow-hidden rounded-3xl sm:h-[500px]">
                <Image src={asset(img)} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg0 via-bg0/55 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                  <h3 className="h-display text-3xl sm:text-4xl">{copy.t}</h3>
                  <p className="mt-3 max-w-md text-sm text-fg/75 sm:text-base">{copy.d}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-volt transition-all group-hover:gap-3">
                    {copy.c} <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <LogoStrip />

      <Demo />

      {/* PROCESS */}
      <section className="container-x py-20 sm:py-24">
        <Reveal>
          <span className="eyebrow">{t.process.eyebrow}</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="h-display mb-12 mt-5 max-w-3xl text-3xl sm:text-5xl">{t.process.title}</h2>
        </Reveal>
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-5">
          {t.process.steps.map((step, i) => (
            <Reveal key={step.t} delay={i * 80} as="li" className="bg-bg1">
              <div className="h-full p-6 transition-colors hover:bg-bg2">
                <div className="font-display text-sm text-volt">0{i + 1}</div>
                <h3 className="font-display mt-4 text-base font-semibold">{step.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg/60">{step.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ABOUT CARDS */}
      <section className="container-x pb-20 sm:pb-24">
        <Reveal>
          <span className="eyebrow">{t.about2.eyebrow}</span>
        </Reveal>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.about2.cards.map((card, i) => (
            <Reveal key={`${card.k}-${card.t}`} delay={i * 80}>
              <div className="theme-dark group relative h-[340px] overflow-hidden rounded-3xl" data-cursor>
                <Image
                  src={asset(`/images/stock/${card.img}.jpg`)}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg0 via-bg0/55 to-bg0/10" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="text-[10px] uppercase tracking-widest text-volt">{card.k}</div>
                  <div className="font-display mt-2 text-xl font-semibold leading-tight">{card.t}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x pb-20 sm:pb-24">
        <Reveal>
          <span className="eyebrow">{t.faq.eyebrow}</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="h-display mb-8 mt-5 max-w-3xl text-3xl sm:text-4xl">{t.faq.title}</h2>
        </Reveal>
        <div className="divide-y divide-line border-y border-line">
          {t.faq.items.map((f) => (
            <Reveal key={f.q}>
              <details className="group py-5" data-cursor>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold sm:text-xl">
                  {f.q}
                  <span className="text-2xl text-volt transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-fg/65 sm:text-base">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
      <span className="sr-only">{SITE.name}</span>
    </>
  );
}

export default function HomeView({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <Shell>
        <Home />
      </Shell>
    </LangProvider>
  );
}
