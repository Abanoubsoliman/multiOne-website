'use client';
import { useEffect, useRef, ReactNode, CSSProperties } from 'react';

/**
 * Scroll reveal. Content is visible by default (see globals.css): the hidden state
 * only applies once the boot script has confirmed JS is running, so a no-JS or
 * failed-hydration visitor still reads the whole page.
 */
export default function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'li';
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('in');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.disconnect();
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    // Already on screen at mount (anchor jump, reload halfway down the page).
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add('in');
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref as never} className={`reveal ${className}`} style={{ '--d': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}
