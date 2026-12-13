'use client';
import Image from 'next/image';
import Reveal from './Reveal';
import { useLang } from '@/lib/i18n';
import { BRANDS, FACTS, asset } from '@/lib/site';

/** Three facts under the hero, all of them published by the company (no invented metrics). */
export function Facts() {
  const { t } = useLang();
  return (
    <section className="border-b border-line bg-bg1" aria-label={t.facts.lines}>
      <div className="container-x grid gap-6 py-10 sm:grid-cols-3">
        {FACTS.map((f, i) => (
          <Reveal key={f.key} delay={i * 70}>
            <div className="flex items-baseline gap-3">
              <span className="h-display text-4xl text-brand sm:text-5xl" dir="ltr">
                {f.value}
              </span>
              <span className="text-sm leading-snug text-fg/60">{t.facts[f.key]}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** Manufacturer logos. Greyscale until hovered so the row stays calm. */
export function LogoStrip() {
  const { t } = useLang();
  return (
    <section className="container-x py-20 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-center">
        <div>
          <Reveal>
            <span className="eyebrow">{t.tech.eyebrow}</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h-display mt-5 max-w-md text-3xl sm:text-4xl">{t.tech.title}</h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-4 max-w-md text-fg/60">{t.tech.sub}</p>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {BRANDS.map((b, i) => (
            <Reveal key={b.name} delay={i * 60}>
              <div className="flex h-24 items-center justify-center rounded-2xl border border-line bg-white px-5 py-4">
                <Image
                  src={asset(b.src)}
                  alt={b.name}
                  width={b.w}
                  height={b.h}
                  className="max-h-10 w-auto max-w-full object-contain opacity-80 transition hover:opacity-100"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
