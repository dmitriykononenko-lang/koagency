'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { WidgetShot } from '@/data/widgetPages';

const btn =
  'grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-[#101010] bg-white transition-colors hover:bg-[#101010] hover:text-white disabled:cursor-default disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#101010] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#E60000]';

const pad = (n: number) => String(n).padStart(2, '0');

/** Лента реальных скриншотов виджета: scroll-snap, стрелки на md+, клик открывает кадр 2400 px. */
export function WidgetGallery({ slug, shots, head }: { slug: string; shots: WidgetShot[]; head: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(1);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const total = shots.length;
  const many = total > 1;

  const step = useCallback(() => {
    const c = track.current?.children;
    if (!c || c.length < 2) return 1;
    return (c[1] as HTMLElement).offsetLeft - (c[0] as HTMLElement).offsetLeft || 1;
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el || !many) return;
    let raf = 0;
    const sync = () => {
      raf = 0;
      setCur(Math.min(Math.round(el.scrollLeft / step()), total - 1) + 1);
      setAtStart(el.scrollLeft <= 2);
      setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 2);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };
    sync();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [many, step, total]);

  const go = (d: number) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.current?.scrollBy({ left: d * step(), behavior: reduce ? 'auto' : 'smooth' });
  };

  const id = `${slug}-gallery`;

  return (
    <>
      {head}
      {many && (
        <div className="-mt-4 mb-5 hidden items-center justify-end gap-3 md:flex">
          <span aria-hidden="true" className="min-w-14 text-right font-mono text-xs tracking-wider text-[#666]">
            <b className="font-medium text-[#101010]">{pad(cur)}</b> / {pad(total)}
          </span>
          <button type="button" aria-label="Предыдущий экран" aria-controls={id} disabled={atStart} onClick={() => go(-1)} className={btn}>
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Следующий экран" aria-controls={id} disabled={atEnd} onClick={() => go(1)} className={btn}>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
      <div
        id={id}
        ref={track}
        tabIndex={0}
        role="region"
        aria-label="Скриншоты виджета, листаются вбок"
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto overscroll-x-contain px-4 pt-1 pb-2 [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#E60000] sm:-mx-6 sm:scroll-px-6 sm:gap-6 sm:px-6 lg:-mx-8 lg:scroll-px-8 lg:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {shots.map((s, k) => {
          const base = `/widgets/${slug}/${s.file}`;
          return (
            <figure key={s.file} className={`m-0 shrink-0 snap-start ${many ? 'basis-[88%] md:basis-[78%]' : 'basis-full'}`}>
              <a
                href={`${base}.webp`}
                target="_blank"
                rel="noopener"
                aria-label={`Открыть экран «${s.title}» в полном размере`}
                className="block cursor-zoom-in overflow-hidden rounded-xl border border-[#101010]/12 bg-white shadow-[0_1px_2px_rgba(16,16,16,0.06),0_12px_32px_-16px_rgba(16,16,16,0.18)] transition-colors hover:border-[#101010]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#E60000]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- файлы уже WebP в двух ширинах */}
                <img
                  src={`${base}.webp`}
                  srcSet={`${base}-1200.webp 1200w, ${base}.webp 2400w`}
                  sizes="(min-width: 1216px) 899px, (min-width: 768px) 78vw, 88vw"
                  width={2400}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                  alt={s.alt}
                  className="block aspect-[3/2] h-auto w-full"
                />
              </a>
              <figcaption className="mt-4 max-w-[60ch]">
                <span className="font-mono text-[11px] tracking-wider text-[#666]">
                  <b className="font-medium text-[#E60000]">{pad(k + 1)}</b> / {pad(total)}
                </span>
                <span className="mt-1.5 mb-1 block text-[17px] font-semibold">{s.title}</span>
                <p className="text-sm leading-relaxed text-[#666]">{s.caption}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </>
  );
}
