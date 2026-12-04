import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/data';
import { getArticles, getCategories, getCities, getEnArticles, getServices } from '@/lib/content';

export const dynamic = 'force-static';

// Pasangan halaman Indonesia dan Inggris (hreflang) supaya Google menampilkan versi sesuai bahasa pencari
const LANGS = { 'id-ID': `${SITE_URL}/`, en: `${SITE_URL}/en/` };

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles();
  const services = getServices();
  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1, alternates: { languages: LANGS } },
    { url: `${SITE_URL}/en/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8, alternates: { languages: LANGS } },
    { url: `${SITE_URL}/en/articles/`, changeFrequency: 'weekly', priority: 0.6 },
    ...getEnArticles().map((a) => ({ url: `${SITE_URL}/en/articles/${a.slug}/`, lastModified: new Date(a.updated || a.date), changeFrequency: 'monthly' as const, priority: 0.6 })),
    { url: `${SITE_URL}/tentang/`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/layanan/`, changeFrequency: 'monthly', priority: 0.8 },
    ...services.map((s) => ({ url: `${SITE_URL}/layanan/${s.slug}/`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${SITE_URL}/artikel/`, changeFrequency: 'weekly', priority: 0.7 },
    ...getCategories().map((c) => ({ url: `${SITE_URL}/artikel/kategori/${c.slug}/`, changeFrequency: 'weekly' as const, priority: 0.5 })),
    ...getCities().map((c) => ({ url: `${SITE_URL}/artikel/kota/${c.slug}/`, changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...articles.map((a) => ({ url: `${SITE_URL}/artikel/${a.slug}/`, lastModified: a.date ? new Date(a.date) : undefined, changeFrequency: 'monthly' as const, priority: 0.6 })),
    { url: `${SITE_URL}/ketentuan/`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/privasi/`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
