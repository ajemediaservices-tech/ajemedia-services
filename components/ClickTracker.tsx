'use client';

import { useEffect } from 'react';

/*
  Pencatatan konversi untuk GA4 (lewat Google Tag Manager).

  Satu listener klik untuk seluruh situs, jadi tombol baru otomatis ikut tercatat:
  - Elemen dengan data-track="nama_event" dikirim dengan nama itu (label dari data-track-label).
  - Link wa.me tanpa data-track  -> whatsapp_click
  - Link mailto: tanpa data-track -> email_click (label = subjek email)

  Data dikirim ke dataLayer sebagai custom event. Di GTM dibuat satu tag GA4 Event yang memakai
  nama event ini, jadi semua event masuk ke GA4 tanpa perlu satu tag per tombol.
  Halaman internal tim (invoice, lihat brief, admin, tagihan) tidak dicatat.
*/
const INTERNAL = /^\/(invoice|brief\/lihat|admin|mc-admin|tagihan|t)(\/|$)/;

type DL = Record<string, unknown>[];

function locationOf(el: Element): string {
  // Dialog dicek lebih dulu: tombol di dalam dialog pesan ada di <footer> milik dialog, bukan footer halaman
  if (el.closest('dialog, [role="dialog"]')) return 'dialog';
  const sec = el.closest('section[id], header, footer, nav');
  if (!sec) return 'page';
  return sec.id || sec.tagName.toLowerCase();
}

function subjectOf(href: string): string {
  try { return new URL(href).searchParams.get('subject') ?? ''; } catch { return ''; }
}

export default function ClickTracker({ direct = false }: { direct?: boolean }) {
  useEffect(() => {
    if (INTERNAL.test(window.location.pathname)) return;

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest('[data-track], a[href]');
      if (!el) return;
      const href = el.getAttribute('href') ?? '';
      let name = el.getAttribute('data-track') ?? '';
      let label = el.getAttribute('data-track-label') ?? '';
      if (!name) {
        if (/wa\.me\//.test(href)) name = 'whatsapp_click';
        else if (href.startsWith('mailto:')) { name = 'email_click'; label = label || subjectOf(href); }
        else return;
      }
      const params = {
        link_label: label || (el.textContent ?? '').trim().slice(0, 80),
        link_location: locationOf(el),
        page_language: document.documentElement.lang || 'id',
      };
      const w = window as unknown as { dataLayer?: DL; gtag?: (...a: unknown[]) => void };
      if (direct && typeof w.gtag === 'function') {
        w.gtag('event', name, params);
      } else {
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({ event: name, ...params });
      }
    };

    // capture: tercatat walau tombolnya membuka tab baru atau menutup dialog
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [direct]);

  return null;
}
