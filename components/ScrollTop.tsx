'use client';

import { useEffect, useState } from 'react';
import { RocketMark } from './Rocket';

/** Tombol kembali ke atas, muncul setelah scroll melewati hero. */
export default function ScrollTop({ label = 'Kembali ke atas' }: { label?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`scroll-top ${show ? 'is-visible' : ''}`}
      aria-label={label}
      tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
    >
      <RocketMark size={30} />
    </button>
  );
}
