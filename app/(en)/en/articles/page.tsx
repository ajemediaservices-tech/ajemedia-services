import type { Metadata } from 'next';
import Link from 'next/link';
import EnShell, { Poly } from '@/components/en/EnShell';
import { formatDateEn, getEnArticles } from '@/lib/content';

export const metadata: Metadata = {
  title: { absolute: 'Articles on Websites, Speed and Local Search | ajemedia' },
  description: 'Short articles for small business owners and agencies, each built on published data or our own Google Search Console numbers, with every source linked.',
  alternates: { canonical: '/en/articles/' },
  openGraph: { type: 'website', url: '/en/articles/', title: 'Articles | ajemedia services' },
};

/*
  Daftar artikel bahasa Inggris. Satu artikel terbaru dibuat besar sebagai fokus,
  sisanya daftar baris bernomor (bukan grid kartu kembar), karena judulnya yang dibaca.
*/
export default function EnArticles() {
  const list = getEnArticles();
  const [first, ...rest] = list;
  return (
    <EnShell>
      <main className="enx">
        <section className="enx-hero enx-hero--compact" aria-labelledby="ena-title">
          <Poly />
          <div className="container enx-hero-in is-single">
            <div className="enx-hero-copy">
              <nav aria-label="Breadcrumb" className="ena-crumbs"><Link href="/en/">Home</Link> / Articles</nav>
              <h1 id="ena-title">Notes for small business websites, backed by data</h1>
              <p className="enx-lead">Every number in these articles links to where it came from: published research, StatCounter, or our own Google Search Console reports.</p>
            </div>
          </div>
        </section>

        <div className="container">
          {list.length === 0 ? (
            <p className="ena-empty">No articles yet. Check back soon.</p>
          ) : (
            <>
              {first && (
                <Link href={`/en/articles/${first.slug}/`} className="ena-lead">
                  <span className="enx-tag">{first.category} · Latest</span>
                  <span className="ena-lead-title">{first.title}</span>
                  <span className="ena-lead-desc">{first.description}</span>
                  <span className="ena-meta">{formatDateEn(first.date)} · {first.minutes} min read</span>
                </Link>
              )}
              {rest.length > 0 && (
                <ol className="enx-notes ena-list" start={2}>
                  {rest.map((a) => (
                    <li key={a.slug}>
                      <Link href={`/en/articles/${a.slug}/`}>
                        <span className="enx-notes-meta">{a.category} · {formatDateEn(a.date)} · {a.minutes} min read</span>
                        <span className="enx-notes-title">{a.title}</span>
                        <span className="ena-desc">{a.description}</span>
                      </Link>
                    </li>
                  ))}
                </ol>
              )}
            </>
          )}
        </div>
      </main>
    </EnShell>
  );
}
