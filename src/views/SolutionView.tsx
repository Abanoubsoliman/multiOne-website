'use client';
import Image from 'next/image';
import { LangProvider, useLang } from '@/lib/i18n';
import type { Lang } from '@/lib/dict';
import { asset } from '@/lib/site';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import FeatureGrid from '@/components/FeatureGrid';
import CtaBand from '@/components/CtaBand';

function Solution({ variant, image }: { variant: 'home' | 'office'; image: string }) {
  const { t } = useLang();
  const copy = t[variant];
  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} sub={copy.sub} />
      <section className="container-x pb-16 pt-14">
        <Reveal>
          <div className="theme-dark relative h-[46vh] min-h-[280px] overflow-hidden rounded-3xl">
            <Image src={asset(image)} alt="" fill priority sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg0/60 to-transparent" />
          </div>
        </Reveal>
      </section>
      <section className="container-x pb-20">
        <FeatureGrid items={copy.features} startIcon={variant === 'home' ? 0 : 3} />
      </section>
      <section className="container-x pb-20">
        <Reveal>
          <h2 className="h-display mb-8 text-3xl sm:text-4xl">{copy.faqTitle}</h2>
        </Reveal>
        <div className="divide-y divide-line border-y border-line">
          {copy.faq.map((f) => (
            <Reveal key={f.q}>
              <details className="group py-5" data-cursor>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold">
                  {f.q}
                  <span className="text-2xl text-volt transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fg/65 sm:text-base">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export default function SolutionView({ lang, variant }: { lang: Lang; variant: 'home' | 'office' }) {
  return (
    <LangProvider lang={lang}>
      <Shell>
        <Solution
          variant={variant}
          image={variant === 'home' ? '/images/stock/living.jpg' : '/images/stock/office.jpg'}
        />
      </Shell>
    </LangProvider>
  );
}
