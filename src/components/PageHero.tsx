'use client';
import Reveal from './Reveal';

export default function PageHero({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <section className="theme-dark relative overflow-hidden bg-gradient-to-b from-bg0 to-bg1 pb-16 pt-36 noise sm:pb-20 sm:pt-40">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="absolute -top-40 end-0 h-[500px] w-[500px] rounded-full bg-volt/20 blur-[120px]" aria-hidden />
      <div className="container-x relative">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="h-display mt-6 max-w-4xl text-4xl sm:text-6xl lg:text-7xl">{title}</h1>
        </Reveal>
        {sub && (
          <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-base text-fg/65 sm:text-lg">{sub}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
