import type { Metadata } from 'next';
import SubPage from '@/components/SubPage';
import { formatDate, getPage } from '@/lib/content';

const page = getPage('privasi');

export const metadata: Metadata = {
  title: `${page.title} | ajemedia services`,
  description: page.description,
  alternates: { canonical: '/privasi/' },
};

export default function Privasi() {
  return (
    <SubPage>
      <article className="prose">
        <p className="eyebrow">Privasi</p>
        <h1 className="sub-title">{page.title}</h1>
        {page.updated && <p className="article-meta">Berlaku sejak {formatDate(page.updated)}</p>}
        <div dangerouslySetInnerHTML={{ __html: page.html }} />
      </article>
    </SubPage>
  );
}
