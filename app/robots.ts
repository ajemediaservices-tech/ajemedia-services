import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/data';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  // Halaman admin, invoice, tagihan klien, dan brief tidak perlu muncul di Google
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin/', '/invoice/', '/tagihan/', '/brief/'] }], sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL };
}
