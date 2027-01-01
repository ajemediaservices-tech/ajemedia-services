import Script from 'next/script';
import { GA_ID, GOOGLE_TAG_ID, GTM_ID } from '@/lib/data';
import { safeJsonLd } from '@/lib/share';
import ClickTracker from './ClickTracker';

/* GTM, GA4, dan data terstruktur dipakai sama oleh layout Indonesia (/) dan Inggris (/en/). */
export function GtmNoscript() {
  if (!GTM_ID) return null;
  // Cadangan GTM untuk browser tanpa JavaScript (snippet resmi Google)
  return (
    <noscript>
      <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="Google Tag Manager" />
    </noscript>
  );
}

export default function SiteScripts({ ld }: { ld: object }) {
  return (
    <>
      {/* Data terstruktur: membantu Google memahami jenis bisnis dan layanannya */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(ld) }} />
      {GTM_ID && (
        /* Google Tag Manager: dimuat setelah halaman interaktif supaya tidak memperlambat tampilan pertama */
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}
      {GOOGLE_TAG_ID && (
        /* Google tag tambahan, sesuai snippet dari Google: gtm.js async + inisialisasi gtag('js').
           dataLayer dipakai bersama dengan container GTM utama, jadi event klik juga terbaca di sini. */
        <>
          <Script id="google-tag-src" src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`} strategy="afterInteractive" />
          <Script id="google-tag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`}
          </Script>
        </>
      )}
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {/* Pencatatan klik WhatsApp, email, pesan paket, dll. Lewat GTM kalau ada; kalau hanya GA4 langsung, pakai gtag */}
      {(GTM_ID || GA_ID) && <ClickTracker direct={!GTM_ID && !!GA_ID} />}
    </>
  );
}
