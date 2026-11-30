import type { Metadata, Viewport } from 'next';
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

export const viewport: Viewport = { themeColor: '#1E6FE0' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Caveat:wght@600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
