import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SubPage from '@/components/SubPage';
import Swipe from '@/components/Swipe';
import Icon from '@/components/Icon';
import OrderDialog from '@/components/OrderDialog';
import { PromoBanner } from '@/components/Promo';
import { PlanItem, RateItem } from '@/components/Sections';
import { CtaBanner, FlowSteps, IconCard, PageBanner } from '@/components/PageParts';
import { plans, rates, SITE_URL, waLink, type IconName } from '@/lib/data';
import { priceFromLabel, safeJsonLd } from '@/lib/share';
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
  Halaman satu layanan, gaya sama dengan Tentang Kami: banner biru + ikon layanan, fakta singkat (harga mulai dihitung
  dari paket yang ditampilkan), kartu harga, isi markdown di panel putih + kotak konsultasi, alur pelayanan, artikel terkait.
*/
export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) notFound();
  const myRates = rates.filter((r) => s.rates.includes(r.name));
  const myPlans = plans.filter((p) => s.plans.includes(p.name));
  const related = s.related.map((slug) => getArticle(slug)).filter((a): a is NonNullable<typeof a> => !!a);
  const others = getServices().filter((x) => x.slug !== s.slug);
  const url = `${SITE_URL}/layanan/${s.slug}/`;

  // "Mulai dari": harga terendah di antara paket yang tampil di halaman ini
  const prices = [
    ...myRates.map((r) => ({ label: r.price, n: priceFromLabel(r.price) })),
    ...myPlans.map((p) => ({ label: `${p.price}/bulan`, n: priceFromLabel(p.price) })),
  ].filter((x) => x.n > 0).sort((a, b) => a.n - b.n);
  const facts = [...(prices[0] ? [{ label: 'Mulai dari', value: prices[0].label }] : []), ...s.facts].slice(0, 4);

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', name: s.title, description: s.description, url, areaServed: { '@type': 'Country', name: 'Indonesia' }, provider: { '@id': `${SITE_URL}/#business` } },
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

      <PageBanner eyebrow="Layanan" title={s.title} lead={s.lead} art={s.icon as IconName} facts={facts} />

      {(myRates.length > 0 || myPlans.length > 0) && (
        <section className="ab-section" aria-labelledby="svc-harga">
          <h2 id="svc-harga" className="svc-h2">Paket dan harga</h2>
          {myRates.length > 0 && <PromoBanner />}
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

      <div className="ab-two">
        <article className="ab-panel prose" dangerouslySetInnerHTML={{ __html: s.html }} />
        <aside className="ab-aside" aria-label="Konsultasi dan layanan lain">
          <div className="ab-aside-card is-blue">
            <p className="ab-aside-title">Konsultasi gratis</p>
            <p className="ab-aside-text">Ceritakan kebutuhanmu, kami bantu pilihkan paket yang pas.</p>
            <a className="btn-white block" href={waLink(`Halo ajemedia, saya mau konsultasi soal ${s.short.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer">Chat WhatsApp</a>
            <Link className="btn-ghost-light block" href="/brief/">Isi brief proyek</Link>
          </div>
          {others.length > 0 && (
            <nav className="ab-aside-card" aria-label="Layanan lainnya">
              <p className="ab-aside-title">Layanan lainnya</p>
              <ul className="ab-aside-links">
                {others.map((o) => (
                  <li key={o.slug}><Link href={`/layanan/${o.slug}/`}><span className="ab-mini-icon"><Icon name={o.icon as IconName} size={18} /></span>{o.short}</Link></li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>

      <FlowSteps />

      {related.length > 0 && (
        <section aria-labelledby="svc-baca" className="ab-section">
          <h2 id="svc-baca" className="svc-h2">Baca juga</h2>
          <ul className="ab-services">
            {related.map((a) => (
              <li key={a.slug}><IconCard href={`/artikel/${a.slug}/`} icon="page" meta={`${a.minutes} menit baca`} title={a.title} desc={a.description} /></li>
            ))}
          </ul>
        </section>
      )}

      <CtaBanner title="Belum yakin paket mana yang cocok?" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(ld) }} />
    </SubPage>
  );
}
