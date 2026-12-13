'use client';
import { LangProvider, useLang } from '@/lib/i18n';
import type { Lang } from '@/lib/dict';
import { LEGAL_UPDATED, SITE } from '@/lib/site';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const { t, lang } = useLang();
  const doc = t.legal[kind];
  const date = new Date(`${LEGAL_UPDATED}T00:00:00Z`).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <>
      <PageHero eyebrow={t.footer[kind === 'privacy' ? 'privacy' : 'terms']} title={doc.title} />
      <article className="container-x max-w-3xl pb-24 pt-12">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-fg/40">
            {t.common.updated}: {date}
          </p>
          <p className="mt-5 text-lg leading-relaxed text-fg/75">{doc.intro}</p>
        </Reveal>
        <div className="mt-10 space-y-9">
          {doc.sections.map((section, i) => (
            <Reveal key={section.h} delay={i * 40}>
              <section>
                <h2 className="font-display text-xl font-semibold">{section.h}</h2>
                {section.p.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-base leading-relaxed text-fg/70">
                    {paragraph}
                  </p>
                ))}
              </section>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-12 border-t border-line pt-6 text-sm text-fg/60">
            <a href={`mailto:${SITE.email}`} className="text-brand hover:underline" dir="ltr">
              {SITE.email}
            </a>
            {' · '}
            <a href={SITE.phoneHref} className="text-brand hover:underline" dir="ltr">
              {SITE.phone}
            </a>
          </p>
        </Reveal>
      </article>
    </>
  );
}

export default function LegalView({ lang, kind }: { lang: Lang; kind: 'privacy' | 'terms' }) {
  return (
    <LangProvider lang={lang}>
      <Shell>
        <Legal kind={kind} />
      </Shell>
    </LangProvider>
  );
}
