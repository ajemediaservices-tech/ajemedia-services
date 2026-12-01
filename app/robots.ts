import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/data';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  // /admin dan /invoice tidak perlu muncul di Google
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin/', '/invoice/'] }], sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL };
}
