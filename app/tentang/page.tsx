import type { Metadata } from 'next';
import Link from 'next/link';
import SubPage from '@/components/SubPage';
import { SITE_URL, settings, waLink } from '@/lib/data';
import { getPage } from '@/lib/content';

const page = getPage('tentang');
type Member = { name: string; nickname?: string; role: string; desc?: string };
const team: Member[] = Array.isArray(page.data.team) ? (page.data.team as Member[]).filter((m) => m && m.name) : [];
const lead = String(page.data.lead ?? '');
type Fact = { label: string; value: string };
const facts: Fact[] = Array.isArray(page.data.facts) ? (page.data.facts as Fact[]).filter((f) => f && f.label && f.value) : [];

export const metadata: Metadata = {
  title: 'Tentang Kami | ajemedia services',
  description: page.description,
  alternates: { canonical: '/tentang/' },
};

/* Halaman Tentang Kami: cerita & prinsip dari markdown, tim dari daftar di admin (avatar inisial, tanpa foto karangan) */
export default function Tentang() {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: page.title,
    description: page.description,
    url: `${SITE_URL}/tentang/`,
    about: { '@id': `${SITE_URL}/#business` },
  };
  return (
    <SubPage>
      <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Beranda</Link></nav>
      <h1 className="sub-title">{page.title}</h1>
      {lead && <p className="svc-lead">{lead}</p>}
      {facts.length > 0 && (
        <dl className="about-facts">
          {facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
      )}

      <article className="prose about-body" dangerouslySetInnerHTML={{ __html: page.html }} />


      {team.length > 0 && (
        <section aria-labelledby="tim-title" className="about-team">
          <h2 id="tim-title" className="svc-h2">Tim</h2>
          <ul className="team-list">
            {team.map((m) => (
              <li key={m.name} className="team-card">
                <span className="team-avatar" aria-hidden="true">{m.name.trim()[0]?.toUpperCase()}</span>
                <div>
                  <p className="team-name">{m.name}{m.nickname ? <span className="muted"> ({m.nickname})</span> : null}</p>
                  <p className="team-role">{m.role}</p>
                  {m.desc && <p className="team-desc">{m.desc}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="kontak-title" className="about-contact">
        <h2 id="kontak-title" className="svc-h2">Kontak</h2>
        <dl className="about-facts">
          <div><dt>WhatsApp</dt><dd><a href={waLink('Halo ajemedia, saya ingin berkonsultasi.')} target="_blank" rel="noopener noreferrer">{settings.waNumber}</a></dd></div>
          <div><dt>Email</dt><dd><a href="mailto:ajemediaservices@gmail.com">ajemediaservices@gmail.com</a></dd></div>
          <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/ajemediaservices/" target="_blank" rel="noopener noreferrer">@ajemediaservices</a></dd></div>
        </dl>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </SubPage>
  );
}
