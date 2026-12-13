'use client';
import { LangProvider, useLang } from '@/lib/i18n';
import type { Lang } from '@/lib/dict';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import FeatureGrid from '@/components/FeatureGrid';
import CtaBand from '@/components/CtaBand';

function Services() {
  const { t } = useLang();
  return (
    <>
      <PageHero eyebrow={t.services.eyebrow} title={t.services.title} sub={t.services.sub} />
      <section className="container-x pb-16 pt-14">
        <FeatureGrid items={t.services.items} startIcon={0} />
      </section>
      <section className="theme-dark bg-bg0 py-20">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">{t.process.eyebrow}</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h-display mb-10 mt-5 text-3xl sm:text-4xl">{t.process.title}</h2>
          </Reveal>
          <ol className="grid gap-6 md:grid-cols-5">
            {t.process.steps.map((step, i) => (
              <Reveal key={step.t} delay={i * 80} as="li">
                <div className="border-t-2 border-volt pt-4">
                  <div className="font-display text-sm text-volt">0{i + 1}</div>
                  <h3 className="font-display mt-2 text-base font-semibold">{step.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg/60">{step.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <div className="pt-20">
        <CtaBand />
      </div>
    </>
  );
}

export default function ServicesView({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <Shell>
        <Services />
      </Shell>
    </LangProvider>
  );
}
