import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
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
import { GA_ID, GSC_CODE, SITE_URL } from '@/lib/data';
import { structuredData } from '@/lib/seo';

const description =
  'Jasa pembuatan website, Local SEO, dan Google Ads di Semarang untuk UMKM, perusahaan, dan mahasiswa. Website siap SEO sejak awal, konsultasi Zoom gratis, laporan bulanan untuk owner.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Jasa Pembuatan Website & SEO Semarang | ajemedia services',
  description,
  applicationName: 'ajemedia services',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'ajemedia services: Jasa Website, SEO Lokal & Google Ads Semarang',
    description,
    url: '/',
    siteName: 'ajemedia services',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
  ...(GSC_CODE ? { verification: { google: GSC_CODE } } : {}),
};

export const viewport: Viewport = { themeColor: '#0B4FB8' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        {children}
        {/* Data terstruktur: membantu Google memahami bahwa ini bisnis jasa di Semarang beserta layanannya */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }} />
        {GA_ID && (
          <>
            {/* GA4 dimuat setelah halaman interaktif supaya tidak memperlambat tampilan pertama */}
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
