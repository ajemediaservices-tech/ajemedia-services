'use client';

import { useEffect, useRef, useState } from 'react';

/*
  Navigasi contoh website MC:
  - Header menempel di atas saat scroll, latar menjadi gelap transparan setelah melewati bagian atas.
  - Menu di kanan atas: di desktop berupa tautan, di HP tombol Menu yang membuka daftar tautan.
  - Tautan bagian yang sedang dibaca diberi tanda aktif (aria-current).
  - Tombol kembali ke atas muncul setelah scroll 600px.
*/

const LINKS = [
  { href: '#showreel', label: 'Showreel' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#paket-mc', label: 'Paket' },
  { href: '#booking', label: 'Booking' },
];

const smooth = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth') as ScrollBehavior;

export function McHeader({ name, nameField }: { name: string; nameField?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive('#' + e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    LINKS.forEach((l) => { const el = document.querySelector(l.href); if (el) io.observe(el); });
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); menuBtn.current?.focus(); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`mc-top${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="mc-top-in">
        <a href="#main" className="mc-name" data-tina-field={nameField}
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: smooth() }); }}>{name}</a>
        <nav aria-label="Menu" className="mc-nav" id="mc-nav">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} aria-current={active === l.href ? 'true' : undefined} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#booking" className="mc-top-cta" onClick={() => setOpen(false)}>Cek tanggal</a>
        </nav>
        <button ref={menuBtn} type="button" className="mc-menu-btn" aria-expanded={open} aria-controls="mc-nav" onClick={() => setOpen((o) => !o)}>
          <span>{open ? 'Tutup' : 'Menu'}</span>
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            {open
              ? <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              : <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
          </svg>
        </button>
      </div>
    </header>
  );
}

export function McScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button type="button" className={`mc-up${show ? ' is-visible' : ''}`} aria-label="Kembali ke atas" tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: smooth() })}>
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
}
