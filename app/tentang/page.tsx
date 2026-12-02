import type { Metadata } from 'next';
import Link from 'next/link';
import SubPage from '@/components/SubPage';
import Icon from '@/components/Icon';
import { RocketHero, RocketMark } from '@/components/Rocket';
import { SITE_URL, settings, steps, waLink, type IconName } from '@/lib/data';
import { getPage } from '@/lib/content';

const page = getPage('tentang');
const d = page.data as Record<string, unknown>;
const arr = <T,>(v: unknown, ok: (x: T) => boolean): T[] => (Array.isArray(v) ? (v as T[]).filter((x) => x && ok(x)) : []);

type Fact = { label: string; value: string };
type Svc = { icon: IconName; title: string; desc: string; href: string };
type Member = { name: string; nickname?: string; role: string; desc?: string };
const facts = arr<Fact>(d.facts, (f) => !!f.label && !!f.value);
const services = arr<Svc>(d.services, (s) => !!s.title);
const team = arr<Member>(d.team, (m) => !!m.name);
const lead = String(d.lead ?? '');
const ownership = String(d.ownership ?? '');
const reporting = String(d.reporting ?? '');

// Isi laporan bulanan (sama dengan yang tertulis di menu Keunggulan): hanya jenis datanya, tanpa angka contoh
const METRICS: { icon: IconName; label: string }[] = [
  { icon: 'eye', label: 'Tampil di Google' },
  { icon: 'cursor', label: 'Klik ke website' },
  { icon: 'route', label: 'Permintaan rute' },
  { icon: 'phone', label: 'Panggilan telepon' },
];

export const metadata: Metadata = {
  title: 'Tentang Kami | ajemedia services',
  description: page.description,
  alternates: { canonical: '/tentang/' },
};

/*
  Tentang Kami: banner biru + maskot roket (identitas yang sama dengan hero beranda), fakta singkat,
  kartu layanan, infografis cara kerja dari data route map (content/steps.json), diagram kepemilikan aset,
  contoh isi laporan bulanan, tim, dan kontak. Semua teks dari content/pages/tentang.md (bisa diedit di admin).
*/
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
    <SubPage wide>
      <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Beranda</Link></nav>

      <header className="ab-hero">
        <svg className="ab-poly" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <polygon points="0,0 260,0 120,140" />
          <polygon points="260,0 520,0 380,110" />
          <polygon points="120,140 380,110 230,300" />
          <polygon points="760,0 1000,0 900,120" />
          <polygon points="1000,0 1200,0 1200,160" />
          <polygon points="900,120 1200,160 1040,300" />
          <polygon className="ab-poly-mtn" points="0,420 0,330 180,260 360,340 560,250 760,345 960,270 1200,330 1200,420" />
        </svg>
        <div className="ab-hero-copy">
          <p className="ab-eyebrow">Tentang kami</p>
          <h1 className="ab-title">ajemedia <span>services</span></h1>
          {lead && <p className="ab-lead">{lead}</p>}
        </div>
        <div className="ab-hero-art"><RocketHero /></div>
      </header>

      {facts.length > 0 && (
        <dl className="about-facts ab-facts">
          {facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
      )}

      {services.length > 0 && (
        <section className="ab-section" aria-labelledby="ab-layanan">
          <h2 id="ab-layanan" className="svc-h2">Layanan</h2>
          <ul className="ab-services">
            {services.map((s) => (
              <li key={s.title}>
                <Link href={s.href || '/layanan/'} className="ab-service">
                  <span className="ab-service-icon"><Icon name={s.icon || 'page'} size={26} /></span>
                  <span className="ab-service-title">{s.title}</span>
                  <span className="ab-service-desc">{s.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {steps.length > 0 && (
        <section className="ab-section" aria-labelledby="ab-proses">
          <h2 id="ab-proses" className="svc-h2">Alur Pelayanan</h2>
          <ol className="ab-flow" style={{ '--n': steps.length } as React.CSSProperties}>
            {steps.map((s, i) => (
              <li key={s.title} className="ab-flow-step">
                <span className={`ab-flow-dot${i === steps.length - 1 ? ' is-last' : ''}`} aria-hidden="true">
                  {i === steps.length - 1 ? <RocketMark size={24} /> : i + 1}
                </span>
                <span className="ab-flow-title">{s.title}</span>
                {s.badge && <span className="ab-flow-badge">{s.badge}</span>}
              </li>
            ))}
          </ol>
        </section>
      )}

      <div className="ab-split">
        {ownership && (
          <section className="ab-panel" aria-labelledby="ab-aset">
            <h2 id="ab-aset" className="svc-h2">Kepemilikan aset</h2>
            <div className="ab-own" aria-hidden="true">
              <div className="ab-own-box is-client">
                <span className="ab-own-head"><Icon name="key" size={18} /> Milik klien</span>
                <span className="ab-own-item"><Icon name="globe" size={16} /> Domain</span>
                <span className="ab-own-item"><Icon name="layout" size={16} /> Website</span>
                <span className="ab-own-item"><Icon name="chart" size={16} /> Akun Google</span>
              </div>
              <div className="ab-own-arrow"><span>memberi akses</span></div>
              <div className="ab-own-box">
                <span className="ab-own-head"><span className="ab-own-mark"><RocketMark size={16} /></span> ajemedia</span>
                <span className="ab-own-note">Akses kerja, bisa dicabut kapan saja</span>
              </div>
            </div>
            <p className="ab-text">{ownership}</p>
          </section>
        )}

        {reporting && (
          <section className="ab-panel" aria-labelledby="ab-lapor">
            <h2 id="ab-lapor" className="svc-h2">Pelaporan bulanan</h2>
            <div className="ab-report" aria-label="Isi laporan bulanan">
              <p className="ab-report-head"><Icon name="report" size={18} /> Laporan untuk owner</p>
              <ul>
                {METRICS.map((m) => (
                  <li key={m.label}><span className="ab-report-icon"><Icon name={m.icon} size={20} /></span>{m.label}</li>
                ))}
              </ul>
            </div>
            <p className="ab-text">{reporting}</p>
          </section>
        )}
      </div>

      {page.html.trim() && <article className="prose about-body" dangerouslySetInnerHTML={{ __html: page.html }} />}

      {team.length > 0 && (
        <section aria-labelledby="tim-title" className="ab-section">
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

      <section aria-labelledby="kontak-title" className="ab-section about-contact">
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
