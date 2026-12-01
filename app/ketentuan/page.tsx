import type { Metadata } from 'next';
import SubPage from '@/components/SubPage';
import { formatDate, getPage } from '@/lib/content';

const page = getPage('ketentuan');

export const metadata: Metadata = {
  title: `${page.title} | ajemedia services`,
  description: page.description,
  alternates: { canonical: '/ketentuan/' },
};

export default function Ketentuan() {
  return (
    <SubPage>
      <article className="prose">
        <p className="eyebrow">Ketentuan</p>
        <h1 className="sub-title">{page.title}</h1>
        {page.updated && <p className="article-meta">Berlaku sejak {formatDate(page.updated)}</p>}
        <div dangerouslySetInnerHTML={{ __html: page.html }} />
      </article>
    </SubPage>
  );
}
