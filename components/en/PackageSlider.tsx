'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import type { IconName } from '@/lib/data';

type Pkg = { name: string; icon: IconName; price: string; time: string; fit: string; items: string[]; featured?: boolean };

/*
  Paket website sebagai kartu geser (permintaan owner), di semua ukuran layar.
  - Geser: scroll-snap bawaan browser, jadi tetap jalan dengan sentuh, trackpad, dan tombol panah keyboard.
  - Kartu snap ke tengah. Motion: kartu di tengah penuh, kartu di kiri-kanan mengecil dan memudar
    (CSS animation-timeline: view(inline)), supaya jelas paket mana yang sedang dibaca. Mati kalau prefers-reduced-motion.
  - Saat halaman dibuka, kartu unggulan langsung ditaruh di tengah.
  - Tombol sebelumnya/berikutnya + titik: navigasi yang terlihat untuk mouse dan pembaca layar.
*/
export default function PackageSlider({ packages, email }: { packages: Pkg[]; email: string }) {
  const quoteHref = (name: string) => `mailto:${email}?subject=${encodeURIComponent(`${name}: quote request`)}`;
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    // Kartu aktif = kartu yang titik tengahnya paling dekat dengan tengah area geser (kartu snap ke tengah)
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let dist = Infinity;
    cards.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < dist) { dist = d; best = i; }
    });
    setActive(best);
    setAtStart(best === 0);
    setAtEnd(best === cards.length - 1);
  }, []);

  useEffect(() => {
    // Mulai dari kartu unggulan (rekomendasi kita), tanpa animasi
    const el = track.current;
    const start = Math.max(0, packages.findIndex((p) => p.featured));
    const card = el?.children[start] as HTMLElement | undefined;
    if (el && card) el.scrollLeft = card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2;
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [update]);

  const goTo = (i: number) => {
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2, behavior: smooth ? 'smooth' : 'auto' });
  };

  return (
    <div className="pk">
      <div className="pk-controls">
        <p className="pk-count" aria-live="polite">
          <span className="sr-only">Showing package </span>
          <strong>{String(active + 1).padStart(2, '0')}</strong> / {String(packages.length).padStart(2, '0')}
          <span className="sr-only">: {packages[active]?.name}</span>
        </p>
        <div className="pk-arrows">
          <button type="button" className="pk-arrow" onClick={() => goTo(Math.max(0, active - 1))} disabled={atStart} aria-label="Previous package">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className="pk-arrow" onClick={() => goTo(Math.min(packages.length - 1, active + 1))} disabled={atEnd} aria-label="Next package">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>

      <ul ref={track} className="pk-track" onScroll={update} tabIndex={0} aria-label="Website packages, scroll sideways">
        {packages.map((p, i) => (
          <li key={p.name} className={`pk-card${p.featured ? ' is-featured' : ''}`} aria-label={`${p.name}, ${p.price}`}>
            <div className="pk-top">
              <span className="pk-icon" aria-hidden="true"><Icon name={p.icon} size={22} /></span>
              <span className="pk-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </div>
            {p.featured && <p className="pk-pick">Our recommendation</p>}
            <h3 className="pk-name">{p.name}</h3>
            <p className="pk-fit">{p.fit}</p>
            <p className="pk-price">{p.price}</p>
            <p className="pk-time">Ready in {p.time}</p>
            <ul className="pk-items">{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
            <a href={quoteHref(p.name)} className="pk-cta" data-track="quote_request" data-track-label={p.name}>Ask for {/^[aeiou]/i.test(p.name) ? 'an' : 'a'} {p.name.toLowerCase()} quote</a>
          </li>
        ))}
      </ul>

      <div className="pk-dots">
        {packages.map((p, i) => (
          <button key={p.name} type="button" className={i === active ? 'is-on' : ''} onClick={() => goTo(i)} aria-label={`Show ${p.name}`} aria-current={i === active ? 'true' : undefined} />
        ))}
      </div>
    </div>
  );
}
