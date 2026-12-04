'use client';

import { useEffect, useState } from 'react';
import { navLinks } from '@/lib/data';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#beranda');

  // Navbar jadi solid setelah halaman di-scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Tandai menu sesuai section yang sedang terlihat
  useEffect(() => {
    // Hanya link ke section di halaman ini (#...); link halaman lain seperti /layanan/ dilewati
    const sections = navLinks
      .filter((l) => l.href.startsWith('#'))
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`nav-wrap ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="nav container">
        <a href="#beranda" className="brand" aria-label="ajemedia services, ke beranda">
          <span className="brand-text">
            <span className="brand-name">ajemedia</span>
            <span className="brand-sub">SERVICES</span>
          </span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setOpen(!open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <div id="nav-menu" className={`nav-menu ${open ? 'is-open' : ''}`}>
          <ul className="nav-links">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={active === l.href ? 'is-active' : ''}
                  aria-current={active === l.href ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="/en/" hrefLang="en" lang="en" className="nav-lang" aria-label="English version">EN</a>
          <a href="#mulai" className="btn-outline-light" onClick={() => setOpen(false)}>Konsultasi Gratis</a>
        </div>
      </nav>
    </div>
  );
}
