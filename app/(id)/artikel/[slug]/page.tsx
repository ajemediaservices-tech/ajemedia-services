import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SubPage from '@/components/SubPage';
import { CtaBanner, IconCard, PageBanner, Toc } from '@/components/PageParts';
import { SITE_URL } from '@/lib/data';
import { formatDate, getArticle, getArticles, getRelatedArticles, slugify } from '@/lib/content';
import { safeJsonLd } from '@/lib/share';

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArticle(params.slug);
  if (!a) return {};
  return {
    title: `${a.title} | ajemedia services`,
    description: a.description,
    alternates: { canonical: `/artikel/${a.slug}/` },
    openGraph: { type: 'article', title: a.title, description: a.description, url: `/artikel/${a.slug}/`, publishedTime: a.date },
  };
}

/* Artikel: banner biru dengan tanggal & lama baca, isi di panel putih, daftar isi di samping (desktop) */
export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const others = getRelatedArticles(a, 3);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    inLanguage: 'id-ID',
    mainEntityOfPage: `${SITE_URL}/artikel/${a.slug}/`,
    author: { '@type': 'Organization', name: 'ajemedia services', url: SITE_URL },
    publisher: { '@id': `${SITE_URL}/#business` },
  };
  return (
    <SubPage wide>
      <nav aria-label="Breadcrumb" className="crumbs">
        <Link href="/">Beranda</Link> / <Link href="/artikel/">Artikel</Link>
        {a.city && <> / <Link href={`/artikel/kota/${slugify(a.city)}/`}>{a.city}</Link></>}
        {!a.city && a.category && <> / <Link href={`/artikel/kategori/${slugify(a.category)}/`}>{a.category}</Link></>}
      </nav>
      <PageBanner eyebrow="Artikel" title={a.title} lead={a.description} art={null} compact
        meta={[a.city, a.category, formatDate(a.date), `${a.minutes} menit baca`].filter(Boolean)} />

      <div className={`ab-two${a.toc.length >= 3 ? '' : ' is-single'}`}>
        <article className="ab-panel prose" dangerouslySetInnerHTML={{ __html: a.html }} />
        {a.toc.length >= 3 && (
          <aside className="ab-aside" aria-label="Navigasi artikel"><Toc items={a.toc} /></aside>
        )}
      </div>

      <CtaBanner title="Butuh bantuan untuk bisnismu?" />

      {others.length > 0 && (
        <section aria-labelledby="lainnya" className="ab-section">
          <h2 id="lainnya" className="svc-h2">Artikel lainnya</h2>
          <ul className="ab-services">
            {others.map((o) => (
              <li key={o.slug}><IconCard href={`/artikel/${o.slug}/`} icon={o.city ? 'pin' : 'page'} meta={[o.city, `${o.minutes} menit baca`].filter(Boolean).join(' · ')} title={o.title} desc={o.description} /></li>
            ))}
          </ul>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(ld) }} />
    </SubPage>
  );
}
