import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SubPage from '@/components/SubPage';
import { SITE_URL } from '@/lib/data';
import { formatDate, getArticle, getArticles } from '@/lib/content';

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

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const others = getArticles().filter((x) => x.slug !== a.slug).slice(0, 2);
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
    <SubPage>
      <nav aria-label="Breadcrumb" className="crumbs">
        <Link href="/">Beranda</Link> / <Link href="/artikel/">Artikel</Link>
      </nav>
      <article className="prose">
        <h1 className="sub-title">{a.title}</h1>
        <p className="article-meta">
          <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.minutes} menit baca · ajemedia services
        </p>
        <div dangerouslySetInnerHTML={{ __html: a.html }} />
      </article>
      <aside className="article-cta" aria-label="Konsultasi">
        <h2>Butuh bantuan untuk bisnismu?</h2>
        <p>Ceritakan kebutuhanmu, konsultasi lewat Zoom gratis.</p>
        <Link href="/#mulai" className="btn-white">Mulai konsultasi</Link>
      </aside>
      {others.length > 0 && (
        <section aria-labelledby="lainnya" className="article-others">
          <h2 id="lainnya">Artikel lainnya</h2>
          <ul className="article-list">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/artikel/${o.slug}/`} className="article-card">
                  <h3>{o.title}</h3>
                  <p>{o.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </SubPage>
  );
}
