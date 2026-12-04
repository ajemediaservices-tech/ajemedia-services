'use client';

import { useEffect, useState } from 'react';
import { waLink } from '@/lib/data';

/*
  Tombol di halaman contoh. Usahanya fiktif, jadi tombol tidak membuka WhatsApp siapa pun:
  muncul penjelasan bahwa di website asli tombol ini membuka WhatsApp pemilik usaha,
  plus pilihan untuk memesan landing page serupa ke ajemedia.
*/
const OPEN = 'ajemedia:demo-cta';

export function DemoCta({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN))}>
      {children}
    </button>
  );
}

export function DemoToast() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setOpen(true);
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener(OPEN, on);
    window.addEventListener('keydown', esc);
    return () => { window.removeEventListener(OPEN, on); window.removeEventListener('keydown', esc); };
  }, []);
  if (!open) return null;
  return (
    <div className="dl-toast" role="status" aria-live="polite">
      <p><strong>Ini hanya contoh.</strong> Di website asli, tombol ini langsung membuka chat WhatsApp pemilik usaha dengan pesan yang sudah terisi.</p>
      <div className="dl-toast-actions">
        <a className="dl-toast-cta" href={waLink('Halo ajemedia, saya sudah lihat contoh landing page laundry dan mau dibuatkan landing page seperti itu.')} target="_blank" rel="noopener noreferrer">
          Pesan landing page seperti ini
        </a>
        <button type="button" className="dl-toast-close" onClick={() => setOpen(false)}>Tutup</button>
      </div>
    </div>
  );
}
