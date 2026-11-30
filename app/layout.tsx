import type { Metadata, Viewport } from 'next';
// Font di-host sendiri (tanpa request ke Google saat halaman dibuka):
// Plus Jakarta Sans dirancang untuk identitas kota Jakarta, cocok untuk brand jasa lokal Indonesia.
// Caveat dipakai hanya untuk satu baris tulisan tangan di hero, mengikuti referensi desain.
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/caveat/600.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'ajemedia services | Jasa Website, SEO Lokal & Google Ads Semarang',
  description:
    'Helped increase brand awareness and drive business revenue. Jasa pembuatan website, Local SEO, Google Ads, dan maintenance untuk UMKM, perusahaan, dan mahasiswa.',
  openGraph: {
    title: 'ajemedia services',
    description: 'Jasa website, SEO lokal, dan iklan digital. Siap SEO sejak awal, laporan untuk owner tiap bulan.',
    locale: 'id_ID',
    type: 'website',
  },
};

export const viewport: Viewport = { themeColor: '#0B4FB8' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
