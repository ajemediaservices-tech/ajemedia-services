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
import { GA_ID, GSC_CODE, GTM_ID, SITE_URL } from '@/lib/data';
import { structuredData } from '@/lib/seo';

const description =
  'Jasa pembuatan website, SEO, dan Google Ads untuk UMKM dan perusahaan di seluruh Indonesia. Siap SEO sejak awal, konsultasi Zoom gratis.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Jasa Pembuatan Website, SEO & Google Ads | ajemedia services',
  description,
  applicationName: 'ajemedia services',
  alternates: { canonical: '/' },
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

export const viewport: Viewport = { themeColor: '#0B4FB8' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        {GTM_ID && (
          // Cadangan GTM untuk browser tanpa JavaScript (snippet resmi Google)
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="Google Tag Manager" />
          </noscript>
        )}
        {children}
        {/* Data terstruktur: membantu Google memahami jenis bisnis dan layanannya */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }} />
        {GTM_ID && (
          /* Google Tag Manager: dimuat setelah halaman interaktif supaya tidak memperlambat tampilan pertama */
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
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
