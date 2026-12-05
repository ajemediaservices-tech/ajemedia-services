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
import '../globals.css';
import { GSC_CODE, SITE_URL } from '@/lib/data';
import SiteScripts, { GtmNoscript } from '@/components/SiteScripts';
import { structuredData } from '@/lib/seo';

const description =
  'Jasa pembuatan website, SEO, dan Google Ads untuk UMKM dan perusahaan di seluruh Indonesia. Siap SEO sejak awal, konsultasi Zoom gratis.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Jasa Pembuatan Website, SEO & Google Ads | ajemedia services',
  description,
  applicationName: 'ajemedia services',
  alternates: { canonical: '/', languages: { 'id-ID': '/', en: '/en/', 'x-default': '/' } },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'ajemedia services: Jasa Website, SEO & Google Ads',
    description,
    url: '/',
    siteName: 'ajemedia services',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
  ...(GSC_CODE ? { verification: { google: GSC_CODE } } : {}),
};

/* minimumScale 1: mencegah iOS memperkecil halaman otomatis (shrink-to-fit). Zoom memperbesar tetap boleh. */
export const viewport: Viewport = { width: 'device-width', initialScale: 1, minimumScale: 1, themeColor: '#0B4FB8' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <GtmNoscript />
        {children}
        <SiteScripts ld={structuredData()} />
      </body>
    </html>
  );
}
