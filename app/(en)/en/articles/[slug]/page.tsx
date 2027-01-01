import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import EnShell, { Poly } from '@/components/en/EnShell';
import { Toc } from '@/components/PageParts';
import { SITE_URL } from '@/lib/data';
import { formatDateEn, getEnArticle, getEnArticles } from '@/lib/content';
import { en, mailto } from '@/lib/en';
import { safeJsonLd } from '@/lib/share';

export const dynamicParams = false;

export function generateStaticParams() {
  return getEnArticles().map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getEnArticle(params.slug);
  if (!a) return {};
  const url = `/en/articles/${a.slug}/`;
  return {
    // Judul SEO sudah sekitar 60 karakter; nama brand tidak ditambahkan supaya tidak terpotong di Google
    title: { absolute: a.seoTitle },
    description: a.description,
    alternates: { canonical: url },
    openGraph: { type: 'article', title: a.seoTitle, description: a.description, url, publishedTime: a.date, modifiedTime: a.updated || a.date, locale: 'en_US' },
  };
}

/* Artikel: banner biru ringkas, isi di panel putih, daftar isi di samping (desktop), lalu ajakan kontak */
export default function EnArticlePage({ params }: { params: { slug: string } }) {
  const a = getEnArticle(params.slug);
  if (!a) notFound();
  const others = getEnArticles().filter((x) => x.slug !== a.slug).slice(0, 3);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.updated || a.date,
    inLanguage: 'en',
    mainEntityOfPage: `${SITE_URL}/en/articles/${a.slug}/`,
    author: { '@type': 'Organization', name: 'ajemedia services', url: `${SITE_URL}/en/` },
    publisher: { '@id': `${SITE_URL}/#business` },
  };
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/en/` },
      { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE_URL}/en/articles/` },
      { '@type': 'ListItem', position: 3, name: a.title, item: `${SITE_URL}/en/articles/${a.slug}/` },
    ],
  };

  return (
    <EnShell>
      <main className="enx">
        <header className="enx-hero enx-hero--compact">
          <Poly />
          <div className="container enx-hero-in is-single">
            <div className="enx-hero-copy">
              <nav aria-label="Breadcrumb" className="ena-crumbs">
                <Link href="/en/">Home</Link> / <Link href="/en/articles/">Articles</Link>
              </nav>
              <h1>{a.title}</h1>
              <p className="enx-lead">{a.description}</p>
              <p className="ena-hero-meta">
                {a.category} · {formatDateEn(a.date)}
                {a.updated && a.updated !== a.date && <> · Updated {formatDateEn(a.updated)}</>} · {a.minutes} min read
              </p>
            </div>
          </div>
        </header>

        <div className="container">
          <div className={`ab-two ena-body${a.toc.length >= 3 ? '' : ' is-single'}`}>
            <article className="ab-panel prose" dangerouslySetInnerHTML={{ __html: a.html }} />
            {a.toc.length >= 3 && (
              <aside className="ab-aside" aria-label="Article navigation"><Toc items={a.toc} label="In this article" /></aside>
            )}
          </div>

          <section className="ena-cta" aria-labelledby="ena-cta">
            <h2 id="ena-cta">Want a site built with these numbers in mind?</h2>
            <p>Fixed prices in US dollars, Search Console and GA4 set up from day one, everything registered in your name.</p>
            <div className="ena-cta-actions">
              <a href={mailto('Website project (from an article)')} className="btn-white">Email {en.contact.email}</a>
              <Link href="/en/#pricing" className="btn-ghost-light">See the packages</Link>
            </div>
          </section>

          {others.length > 0 && (
            <section className="enx-sec" aria-labelledby="ena-more">
              <div className="enx-sec-head">
                <h2 id="ena-more">More articles</h2>
                <Link href="/en/articles/" className="enx-link">All articles</Link>
              </div>
              <ol className="enx-notes">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/en/articles/${o.slug}/`}>
                      <span className="enx-notes-meta">{o.category} · {o.minutes} min read</span>
                      <span className="enx-notes-title">{o.title}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(ld) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(crumbs) }} />
    </EnShell>
  );
}
