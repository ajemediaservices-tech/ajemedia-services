import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SubPage from '@/components/SubPage';
import { CtaBanner, PageBanner } from '@/components/PageParts';
import { ArticleFilters, ArticleGrid } from '@/components/ArticleList';
import { getArticles, getCategories } from '@/lib/content';

export const dynamicParams = false;
export function generateStaticParams() { return getCategories().map((c) => ({ slug: c.slug })); }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCategories().find((x) => x.slug === params.slug);
  if (!c) return {};
  return {
    title: `Artikel ${c.name} | ajemedia services`,
    description: `Kumpulan panduan ${c.name.toLowerCase()} untuk pemilik usaha, freelancer, dan mahasiswa dari ajemedia services.`,
    alternates: { canonical: `/artikel/kategori/${c.slug}/` },
  };
}

export default function KategoriPage({ params }: { params: { slug: string } }) {
  const c = getCategories().find((x) => x.slug === params.slug);
  if (!c) notFound();
  const list = getArticles().filter((a) => a.category === c.name);
  return (
    <SubPage wide>
      <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Beranda</Link> / <Link href="/artikel/">Artikel</Link></nav>
      <PageBanner eyebrow="Topik" title={c.name} lead={`${c.count} artikel tentang ${c.name.toLowerCase()}.`} art="page" compact />
      <section className="ab-section" aria-label={`Artikel ${c.name}`}>
        <ArticleFilters active={{ type: 'kategori', slug: c.slug }} />
        <ArticleGrid articles={list} />
      </section>
      <CtaBanner />
    </SubPage>
  );
}
