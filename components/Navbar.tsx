'use client';

import { useState } from 'react';
import { navLinks } from '@/lib/data';
import { RocketMark } from './Rocket';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav container">
      <a href="#beranda" className="brand" aria-label="ajemedia services, ke beranda">
        <span className="brand-mark"><RocketMark /></span>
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
          {navLinks.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} className={i === 0 ? 'is-active' : ''} onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#mulai" className="btn-outline-light" onClick={() => setOpen(false)}>Konsultasi Gratis</a>
      </div>
    </nav>
  );
}
