import type { Metadata } from 'next';
import Link from 'next/link';
import SubPage from '@/components/SubPage';
import { CtaBanner, FlowSteps, IconCard, PageBanner } from '@/components/PageParts';
import type { IconName } from '@/lib/data';
import { getServices } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Layanan: Website, SEO, Google Ads & Maintenance | ajemedia services',
  description: 'Daftar layanan ajemedia services: pembuatan website, SEO lokal dan Google Maps, Google Ads, website portfolio, dan maintenance website bulanan.',
  alternates: { canonical: '/layanan/' },
};

export default function LayananIndex() {
  const services = getServices();
  return (
    <SubPage wide>
      <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Beranda</Link></nav>
      <PageBanner
        eyebrow="Layanan kami"
        title="Website, SEO, dan Google Ads dalam satu tim"
        lead="Dari website pertama sampai bisnismu mudah ditemukan di Google. Pilih layanan untuk melihat paket, harga, dan alur pengerjaannya."
      />
      <section className="ab-section" aria-label="Daftar layanan">
        <ul className="ab-services">
          {services.map((s) => (
            <li key={s.slug}><IconCard href={`/layanan/${s.slug}/`} icon={s.icon as IconName} title={s.short} desc={s.description} headingLevel={2} /></li>
          ))}
        </ul>
      </section>
      <FlowSteps />
      <CtaBanner />
    </SubPage>
  );
}
