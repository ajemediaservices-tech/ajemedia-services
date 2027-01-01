import { plans, rates, SITE_URL, WA_NUMBER } from '@/lib/data';
import { priceFromLabel } from '@/lib/share';

function offer(name: string, description: string, price: string) {
  const value = priceFromLabel(price);
  return {
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name, description },
    ...(value > 0 ? { priceSpecification: { '@type': 'PriceSpecification', price: value, priceCurrency: 'IDR', minPrice: value } } : {}),
  };
}

/**
 * Data terstruktur schema.org untuk bisnis jasa.
 * Sengaja TIDAK memasukkan review/rating: Google tidak menampilkan ulasan yang ditulis bisnis tentang dirinya sendiri.
 */
export function structuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'ajemedia services',
        inLanguage: 'id-ID',
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#business`,
        name: 'ajemedia services',
        url: SITE_URL,
        logo: `${SITE_URL}/apple-icon.png`,
        image: `${SITE_URL}/opengraph-image.png`,
        slogan: 'Helped increase brand awareness and drive business revenue',
        description:
          'Jasa pembuatan website, Local SEO, Google Ads, dan maintenance website untuk UMKM, perusahaan, dan mahasiswa.',
        address: { '@type': 'PostalAddress', addressLocality: 'Semarang', addressRegion: 'Jawa Tengah', addressCountry: 'ID' },
        // Basis di Semarang, melayani seluruh Indonesia secara online
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        knowsLanguage: 'id',
        ...(WA_NUMBER ? { telephone: `+${WA_NUMBER}` } : {}),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Layanan ajemedia services',
          itemListElement: [
            ...rates.map((r) => offer(r.name, r.fit, r.price)),
            ...plans.map((p) => offer(p.name, p.desc, p.price)),
          ],
        },
      },
    ],
  };
}
