import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/data';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  // Halaman admin, editor demo, invoice, tagihan klien, short-link, dan brief tidak perlu muncul di Google
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin/', '/mc-admin/', '/invoice/', '/tagihan/', '/t/', '/brief/'] }], sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL };
}
