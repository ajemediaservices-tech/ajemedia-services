'use client';

import { Children, useRef, useState, type ReactNode } from 'react';

/**
 * Grid biasa di desktop, berubah jadi carousel geser (scroll-snap) di HP.
 * Titik indikator di bawahnya hanya tampil di HP.
 */
export default function Swipe({ className, label, children, id }: { className: string; label: string; children: ReactNode; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = Children.count(children);

  const onScroll = () => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0');
    setActive(Math.min(count - 1, Math.round(el.scrollLeft / step)));
  };

  const goTo = (i: number) => {
    const el = ref.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (el && child) el.scrollTo({ left: child.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div ref={ref} id={id} className={`${className} swipe`} onScroll={onScroll} aria-label={label} role="region" tabIndex={-1}>
        {children}
      </div>
      <div className="swipe-dots" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <button key={i} type="button" tabIndex={-1} className={i === active ? 'is-on' : ''} onClick={() => goTo(i)} />
        ))}
      </div>
    </>
  );
}
