import type { Metadata } from 'next';
import Link from 'next/link';
import SubPage from '@/components/SubPage';
import { getServices } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Layanan: Website, SEO, Google Ads & Maintenance | ajemedia services',
  description: 'Daftar layanan ajemedia services: pembuatan website, SEO lokal dan Google Maps, Google Ads, website portfolio, dan maintenance website bulanan.',
  alternates: { canonical: '/layanan/' },
};

export default function LayananIndex() {
  const services = getServices();
  return (
    <SubPage>
      <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Beranda</Link></nav>
      <h1 className="sub-title">Layanan ajemedia services</h1>
      <p className="svc-lead">Dari website pertama sampai membuat bisnismu mudah ditemukan di Google. Pilih layanan untuk melihat paket, harga, dan cara kerjanya.</p>
      <ul className="article-list svc-index">
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={`/layanan/${s.slug}/`} className="article-card">
              <h2>{s.title}</h2>
              <p>{s.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </SubPage>
  );
}
