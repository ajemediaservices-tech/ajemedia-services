import type { Metadata } from 'next';
import Link from 'next/link';
import SubPage from '@/components/SubPage';
import { PageBanner, Toc } from '@/components/PageParts';
import { formatDate, getPage } from '@/lib/content';

const page = getPage('ketentuan');

export const metadata: Metadata = {
  title: `${page.title} | ajemedia services`,
  description: page.description,
  alternates: { canonical: '/ketentuan/' },
};

/* Dokumen panjang: banner ringkas, daftar isi di samping (desktop) supaya mudah melompat ke bagian tertentu */
export default function Ketentuan() {
  return (
    <SubPage wide>
      <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Beranda</Link></nav>
      <PageBanner eyebrow="Ketentuan" title={page.title} lead={page.description} art="report" compact
        meta={page.updated ? [`Berlaku sejak ${formatDate(page.updated)}`] : []} />
      <div className={`ab-two${page.toc.length >= 3 ? '' : ' is-single'}`}>
        <article className="ab-panel prose" dangerouslySetInnerHTML={{ __html: page.html }} />
        {page.toc.length >= 3 && <aside className="ab-aside" aria-label="Navigasi dokumen"><Toc items={page.toc} /></aside>}
      </div>
    </SubPage>
  );
}
