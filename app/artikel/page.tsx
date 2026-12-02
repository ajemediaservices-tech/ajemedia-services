import type { Metadata } from 'next';
import Link from 'next/link';
import SubPage from '@/components/SubPage';
import { CtaBanner, IconCard, PageBanner } from '@/components/PageParts';
import { formatDate, getArticles } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Artikel Website, SEO & Google Ads | ajemedia services',
  description: 'Panduan praktis seputar website, SEO, Google Maps, dan iklan digital untuk pemilik usaha.',
  alternates: { canonical: '/artikel/' },
};

export default function ArtikelIndex() {
  const articles = getArticles();
  return (
    <SubPage wide>
      <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Beranda</Link></nav>
      <PageBanner
        eyebrow="Artikel"
        title="Panduan website & SEO untuk pemilik usaha"
        lead="Penjelasan singkat tanpa istilah ribet, supaya kamu bisa mengambil keputusan dengan tenang."
        art="page"
      />
      <section className="ab-section" aria-label="Daftar artikel">
        {articles.length === 0 ? (
          <p className="muted">Belum ada artikel.</p>
        ) : (
          <ul className="ab-services ab-articles">
            {articles.map((a) => (
              <li key={a.slug}>
                <IconCard href={`/artikel/${a.slug}/`} icon="page" meta={`${formatDate(a.date)} · ${a.minutes} menit baca`} title={a.title} desc={a.description} headingLevel={2} />
              </li>
            ))}
          </ul>
        )}
      </section>
      <CtaBanner />
    </SubPage>
  );
}
