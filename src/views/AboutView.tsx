'use client';
import { LangProvider, useLang } from '@/lib/i18n';
import type { Lang } from '@/lib/dict';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import FeatureGrid from '@/components/FeatureGrid';
import CtaBand from '@/components/CtaBand';

function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} />
      <section className="container-x grid gap-8 pb-16 pt-14 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <p className="text-lg leading-relaxed text-fg/75 sm:text-xl">{a.p1}</p>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-lg leading-relaxed text-fg/75 sm:text-xl">{a.p2}</p>
        </Reveal>
      </section>
      <section className="container-x grid gap-4 pb-16 md:grid-cols-2">
        {[a.vision, a.mission].map((item, i) => (
          <Reveal key={item.t} delay={i * 100}>
            <div className="card glow-card h-full p-8">
              <h2 className="h-display text-2xl text-brand">{item.t}</h2>
              <p className="mt-3 text-base leading-relaxed text-fg/65">{item.d}</p>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="container-x pb-20">
        <FeatureGrid items={a.values} cols={4} startIcon={5} />
      </section>
      <CtaBand />
    </>
  );
}

export default function AboutView({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <Shell>
        <About />
      </Shell>
    </LangProvider>
  );
}
