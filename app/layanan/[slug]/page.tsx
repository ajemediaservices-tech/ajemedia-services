import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SubPage from '@/components/SubPage';
import Swipe from '@/components/Swipe';
import OrderDialog from '@/components/OrderDialog';
import { PlanItem, RateItem } from '@/components/Sections';
import { plans, rates, SITE_URL, waLink } from '@/lib/data';
import { getArticle, getService, getServices } from '@/lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  if (!s) return {};
  return {
    title: s.seoTitle,
    description: s.description,
    alternates: { canonical: `/layanan/${s.slug}/` },
    openGraph: { type: 'website', title: s.seoTitle, description: s.description, url: `/layanan/${s.slug}/` },
  };
}

/*
  Halaman satu layanan: judul + ringkasan, isi dari markdown (content/layanan/<slug>.md),
  kartu harga yang sama dengan beranda (paket website membuka panel add-on), artikel terkait, dan ajakan konsultasi.
*/
export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) notFound();
  const myRates = rates.filter((r) => s.rates.includes(r.name));
  const myPlans = plans.filter((p) => s.plans.includes(p.name));
  const related = s.related.map((slug) => getArticle(slug)).filter((a): a is NonNullable<typeof a> => !!a);
  const others = getServices().filter((x) => x.slug !== s.slug);
  const url = `${SITE_URL}/layanan/${s.slug}/`;

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: s.title,
        description: s.description,
        url,
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        provider: { '@id': `${SITE_URL}/#business` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Layanan', item: `${SITE_URL}/layanan/` },
          { '@type': 'ListItem', position: 3, name: s.title, item: url },
        ],
      },
    ],
  };

  return (
    <SubPage wide>
      <nav aria-label="Breadcrumb" className="crumbs">
        <Link href="/">Beranda</Link> / <Link href="/layanan/">Layanan</Link>
      </nav>

      <header className="svc-hero">
        <h1 className="sub-title">{s.title}</h1>
        {s.lead && <p className="svc-lead">{s.lead}</p>}
        <div className="svc-actions">
          <a className="btn-primary" href={waLink(`Halo ajemedia, saya mau konsultasi soal ${s.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer">
            Konsultasi gratis lewat WhatsApp
          </a>
          <Link className="btn-outline" href="/brief/">Isi brief proyek</Link>
        </div>
      </header>

      {(myRates.length > 0 || myPlans.length > 0) && (
        <section className="svc-prices" aria-labelledby="svc-harga">
          <h2 id="svc-harga" className="svc-h2">Paket dan harga</h2>
          {myRates.length > 0 && (
            <Swipe className="grid-5 svc-grid" label="Paket website, geser untuk melihat paket lain">
              {myRates.map((r) => <RateItem key={r.name} r={r} />)}
            </Swipe>
          )}
          {myPlans.length > 0 && (
            <Swipe className="grid-4 svc-grid" label="Layanan bulanan, geser untuk melihat paket lain">
              {myPlans.map((p) => <PlanItem key={p.name} p={p} onLight />)}
            </Swipe>
          )}
          {myRates.length > 0 && <OrderDialog />}
        </section>
      )}

      <article className="prose svc-body" dangerouslySetInnerHTML={{ __html: s.html }} />

      {related.length > 0 && (
        <section aria-labelledby="svc-baca" className="article-others">
          <h2 id="svc-baca">Baca juga</h2>
          <ul className="article-list">
            {related.map((a) => (
              <li key={a.slug}>
                <Link href={`/artikel/${a.slug}/`} className="article-card">
                  <h3>{a.title}</h3>
                  <p>{a.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <aside className="article-cta" aria-label="Konsultasi">
        <h2>Belum yakin paket mana yang cocok?</h2>
        <p>Ceritakan bisnismu, konsultasi lewat Zoom gratis.</p>
        <Link href="/#mulai" className="btn-white">Mulai konsultasi</Link>
      </aside>

      {others.length > 0 && (
        <nav aria-label="Layanan lainnya" className="svc-others">
          <h2 className="svc-h2">Layanan lainnya</h2>
          <ul>
            {others.map((o) => <li key={o.slug}><Link href={`/layanan/${o.slug}/`}>{o.title}</Link></li>)}
          </ul>
        </nav>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </SubPage>
  );
}
