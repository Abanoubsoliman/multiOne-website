'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { asset } from '@/lib/site';

/** The logo mark, drifting slightly with the pointer. Decorative: hidden from assistive tech. */
export default function HeroMark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 26;
        const y = (e.clientY / window.innerHeight - 0.5) * 26;
        el.style.transform = `translate3d(${-x}px, ${-y}px, 0) rotateY(${x / 2.5}deg) rotateX(${-y / 2.5}deg)`;
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute end-[2%] top-1/2 hidden w-[32vw] max-w-[520px] -translate-y-1/2 lg:block"
      style={{ perspective: 1000 }}
      aria-hidden
    >
      <div ref={ref} className="transition-transform duration-300 ease-out">
        <div className="animate-float opacity-95 drop-shadow-[0_30px_80px_rgba(10,117,187,0.5)]">
          <Image src={asset('/images/logo-mark-white.png')} alt="" width={1145} height={889} priority />
        </div>
      </div>
    </div>
  );
}
