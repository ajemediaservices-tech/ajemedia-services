import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SubPage from '@/components/SubPage';
import { CtaBanner, PageBanner } from '@/components/PageParts';
import { ArticleFilters, ArticleGrid } from '@/components/ArticleList';
import { getArticles, getCities } from '@/lib/content';

export const dynamicParams = false;
export function generateStaticParams() { return getCities().map((c) => ({ slug: c.slug })); }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCities().find((x) => x.slug === params.slug);
  if (!c) return {};
  return {
    title: `Jasa Website & SEO ${c.name}: Panduan untuk Usaha Lokal | ajemedia services`,
    description: `Panduan website, Google Maps, dan iklan Google untuk usaha di ${c.name}. Dikerjakan online oleh ajemedia services, konsultasi lewat Zoom gratis.`,
    alternates: { canonical: `/artikel/kota/${c.slug}/` },
  };
}

/* Halaman kota: kumpulan artikel untuk satu kota, plus penjelasan jujur bahwa layanan dikerjakan online */
export default function KotaPage({ params }: { params: { slug: string } }) {
  const c = getCities().find((x) => x.slug === params.slug);
  if (!c) notFound();
  const list = getArticles().filter((a) => a.city === c.name);
  const isHome = c.slug === 'semarang';
  return (
    <SubPage wide>
      <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Beranda</Link> / <Link href="/artikel/">Artikel</Link></nav>
      <PageBanner eyebrow="Panduan kota" title={`Website & SEO untuk usaha di ${c.name}`} art="pin"
        lead={isHome
          ? `Kami berbasis di Semarang. Selain lewat Zoom dan WhatsApp, untuk area ${c.name} kita bisa bertemu langsung.`
          : `Kami melayani usaha di ${c.name} secara online: konsultasi lewat Zoom atau WhatsApp, invoice dan brief lewat link, serah terima akses tanpa perlu bertemu.`} />
      <section className="ab-section" aria-label={`Artikel untuk ${c.name}`}>
        <ArticleFilters active={{ type: 'kota', slug: c.slug }} />
        <ArticleGrid articles={list} />
      </section>
      <CtaBanner title={`Punya usaha di ${c.name}?`} text="Ceritakan kebutuhanmu. Konsultasi lewat Zoom atau WhatsApp tanpa biaya." />
    </SubPage>
  );
}
