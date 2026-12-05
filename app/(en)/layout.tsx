import type { Metadata, Viewport } from 'next';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/caveat/600.css';
import '../globals.css';
import { GSC_CODE, SITE_URL } from '@/lib/data';
import SiteScripts, { GtmNoscript } from '@/components/SiteScripts';
import { en } from '@/lib/en';

/*
  Root layout terpisah untuk halaman bahasa Inggris (/en/), supaya <html lang="en"> benar
  untuk pembaca layar dan mesin pencari. Isi teks dari content/en.json (bisa diedit di /admin).
*/
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: en.seoTitle,
  description: en.seoDescription,
  applicationName: 'ajemedia services',
  alternates: { canonical: '/en/', languages: { 'id-ID': '/', en: '/en/', 'x-default': '/' } },
  robots: { index: true, follow: true },
  openGraph: {
    title: en.seoTitle,
    description: en.seoDescription,
    url: '/en/',
    siteName: 'ajemedia services',
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
  ...(GSC_CODE ? { verification: { google: GSC_CODE } } : {}),
};

/* minimumScale 1: mencegah iOS memperkecil halaman otomatis (shrink-to-fit). Zoom memperbesar tetap boleh. */
export const viewport: Viewport = { width: 'device-width', initialScale: 1, minimumScale: 1, themeColor: '#0B4FB8' };

const ld = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}/en/#webpage`,
  url: `${SITE_URL}/en/`,
  name: en.seoTitle,
  description: en.seoDescription,
  inLanguage: 'en',
  about: { '@id': `${SITE_URL}/#business` },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <GtmNoscript />
        {children}
        <SiteScripts ld={ld} />
      </body>
    </html>
  );
}
