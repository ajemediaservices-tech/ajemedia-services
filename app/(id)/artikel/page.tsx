import type { Metadata } from 'next';
import Link from 'next/link';
import SubPage from '@/components/SubPage';
import { CtaBanner, PageBanner } from '@/components/PageParts';
import { ArticleFilters, ArticleGrid } from '@/components/ArticleList';
import { getArticles } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Artikel Website, SEO & Google Ads | ajemedia services',
  description: 'Panduan praktis seputar website, SEO, Google Maps, dan iklan digital untuk pemilik usaha, termasuk panduan per kota.',
  alternates: { canonical: '/artikel/' },
};

export default function ArtikelIndex() {
  return (
    <SubPage wide>
      <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Beranda</Link></nav>
      <PageBanner eyebrow="Artikel" title="Panduan website & SEO untuk pemilik usaha"
        lead="Penjelasan singkat tanpa istilah ribet, supaya kamu bisa mengambil keputusan dengan tenang. Pilih topik atau kotamu." art="page" />
      <section className="ab-section" aria-label="Daftar artikel">
        <ArticleFilters />
        <ArticleGrid articles={getArticles()} />
      </section>
      <CtaBanner />
    </SubPage>
  );
}
