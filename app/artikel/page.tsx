import type { Metadata } from 'next';
import Link from 'next/link';
import SubPage from '@/components/SubPage';
import { formatDate, getArticles } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Artikel Website, SEO & Google Ads | ajemedia services',
  description: 'Panduan praktis seputar website, SEO, Google Maps, dan iklan digital untuk pemilik usaha.',
  alternates: { canonical: '/artikel/' },
};

export default function ArtikelIndex() {
  const articles = getArticles();
  return (
    <SubPage>
      <p className="eyebrow">Artikel</p>
      <h1 className="sub-title">Panduan website & SEO untuk pemilik usaha</h1>
      <p className="sub-lead">Penjelasan singkat tanpa istilah ribet, supaya kamu bisa mengambil keputusan dengan tenang.</p>
      {articles.length === 0 ? (
        <p className="muted">Belum ada artikel. Segera hadir.</p>
      ) : (
        <ul className="article-list">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/artikel/${a.slug}/`} className="article-card">
                <span className="article-meta">{formatDate(a.date)} · {a.minutes} menit baca</span>
                <h2>{a.title}</h2>
                <p>{a.description}</p>
                <span className="article-more">Baca artikel</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </SubPage>
  );
}
