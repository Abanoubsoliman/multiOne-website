'use client';
import Reveal from './Reveal';

/**
 * Simple line icons, cycled by position. They are decorative, so they are hidden
 * from assistive tech and every card still reads correctly without them.
 */
const ICONS = [
  'M4 12a8 8 0 1116 0M4 12v5a2 2 0 002 2h1v-6H6a2 2 0 00-2 2zM20 12v5a2 2 0 01-2 2h-1v-6h1a2 2 0 012 2z',
  'M12 3v3M5.6 5.6l2.1 2.1M3 12h3M5.6 18.4l2.1-2.1M12 21v-3M18.4 18.4l-2.1-2.1M21 12h-3M18.4 5.6l-2.1 2.1M12 8a4 4 0 100 8 4 4 0 000-8z',
  'M4 6h16M4 12h16M4 18h10M17 16l3 2-3 2z',
  'M12 3l7 4v5c0 4.4-3 8.3-7 9-4-0.7-7-4.6-7-9V7l7-4zM9.5 12l1.8 1.8 3.4-3.6',
  'M3 20h18M6 20V9l6-4 6 4v11M10 20v-5h4v5',
  'M4 7h16v10H4zM9 7V4h6v3M4 12h16M12 12v2',
  'M4 17l4-5 3 3 5-7 4 4M4 20h16',
  'M12 21s7-5.2 7-11a7 7 0 10-14 0c0 5.8 7 11 7 11zM12 10.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

export default function FeatureGrid({
  items,
  cols = 3,
  startIcon = 0,
}: {
  items: { t: string; d: string }[];
  cols?: 2 | 3 | 4;
  startIcon?: number;
}) {
  const grid = cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : cols === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';
  return (
    <div className={`grid gap-5 ${grid}`}>
      {items.map((item, i) => (
        <Reveal key={item.t} delay={(i % 3) * 80} className="h-full">
          <article className="card glow-card h-full p-7" data-cursor>
            <div className="flex items-start justify-between">
              <span className="icon-chip">
                <Icon d={ICONS[(startIcon + i) % ICONS.length]} />
              </span>
              <span className="font-display text-xs tracking-[0.2em] text-fg/25">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="font-display mt-5 text-lg font-semibold leading-snug">{item.t}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-fg/60">{item.d}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
