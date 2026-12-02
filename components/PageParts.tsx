import Link from 'next/link';
import Icon from './Icon';
import { RocketHero, RocketMark } from './Rocket';
import { steps, type IconName } from '@/lib/data';

/*
  Potongan tampilan bersama untuk halaman turunan (gaya halaman Tentang Kami):
  banner biru low-poly, kotak fakta melayang, infografis alur pelayanan, dan banner ajakan konsultasi.
*/

function Poly() {
  return (
    <svg className="ab-poly" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <polygon points="0,0 260,0 120,140" />
      <polygon points="260,0 520,0 380,110" />
      <polygon points="120,140 380,110 230,300" />
      <polygon points="760,0 1000,0 900,120" />
      <polygon points="1000,0 1200,0 1200,160" />
      <polygon points="900,120 1200,160 1040,300" />
      <polygon className="ab-poly-mtn" points="0,420 0,330 180,260 360,340 560,250 760,345 960,270 1200,330 1200,420" />
    </svg>
  );
}

type Fact = { label: string; value: string };

/** Banner biru di atas halaman. art: 'rocket' = maskot besar, nama ikon = ikon besar dalam lingkaran, null = tanpa gambar */
export function PageBanner({
  eyebrow, title, lead, art = 'rocket', meta, facts = [], compact = false, brandTitle = false,
}: {
  eyebrow?: string; title: React.ReactNode; lead?: string; art?: 'rocket' | IconName | null;
  meta?: string[]; facts?: Fact[]; compact?: boolean; brandTitle?: boolean;
}) {
  return (
    <>
      <header className={`ab-hero${compact ? ' is-compact' : ''}${facts.length ? ' has-facts' : ''}`}>
        <Poly />
        <div className="ab-hero-copy">
          {eyebrow && <p className="ab-eyebrow">{eyebrow}</p>}
          <h1 className={brandTitle ? 'ab-title' : 'ab-title is-text'}>{title}</h1>
          {lead && <p className="ab-lead">{lead}</p>}
          {meta && meta.length > 0 && (
            <ul className="ab-meta">{meta.map((m) => <li key={m}>{m}</li>)}</ul>
          )}
        </div>
        {art === 'rocket' && <div className="ab-hero-art"><RocketHero /></div>}
        {art && art !== 'rocket' && (
          <div className="ab-hero-art is-icon" aria-hidden="true">
            <span className="ab-hero-badge"><Icon name={art} size={64} /></span>
          </div>
        )}
      </header>
      {facts.length > 0 && (
        <dl className="about-facts ab-facts">
          {facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
      )}
    </>
  );
}

/** Infografis alur pelayanan dari data route map (content/steps.json) */
export function FlowSteps({ title = 'Alur Pelayanan', id = 'ab-proses' }: { title?: string; id?: string }) {
  if (!steps.length) return null;
  return (
    <section className="ab-section" aria-labelledby={id}>
      <h2 id={id} className="svc-h2">{title}</h2>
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
  );
}

/** Banner ajakan konsultasi di bawah halaman */
export function CtaBanner({
  title = 'Belum yakin harus mulai dari mana?',
  text = 'Ceritakan kebutuhanmu. Konsultasi lewat Zoom atau WhatsApp tanpa biaya.',
  href = '/#mulai', label = 'Jadwalkan konsultasi',
}: { title?: string; text?: string; href?: string; label?: string }) {
  const external = href.startsWith('http');
  return (
    <aside className="ab-cta" aria-label="Konsultasi">
      <Poly />
      <span className="ab-cta-mark" aria-hidden="true"><RocketMark size={34} /></span>
      <div className="ab-cta-copy">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      {external
        ? <a href={href} target="_blank" rel="noopener noreferrer" className="btn-white">{label}</a>
        : <Link href={href} className="btn-white">{label}</Link>}
    </aside>
  );
}

/** Kartu berikon (layanan, artikel): ikon di kotak biru muda, judul, keterangan */
export function IconCard({ href, icon, title, desc, meta, headingLevel = 3 }: {
  href: string; icon: IconName; title: string; desc?: string; meta?: string; headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <Link href={href} className="ab-service">
      <span className="ab-service-icon"><Icon name={icon} size={26} /></span>
      {meta && <span className="ab-card-meta">{meta}</span>}
      <H className="ab-service-title">{title}</H>
      {desc && <span className="ab-service-desc">{desc}</span>}
    </Link>
  );
}

/** Daftar isi dari judul h2 dokumen panjang (ketentuan, privasi, artikel) */
export function Toc({ items, label = 'Daftar isi' }: { items: { id: string; text: string }[]; label?: string }) {
  if (items.length < 3) return null;
  return (
    <nav className="ab-toc" aria-label={label}>
      <p className="ab-toc-title">{label}</p>
      {/* Nomor sudah dari daftar; nomor bawaan judul ("1. Buat profil") dibuang supaya tidak dobel */}
      <ol>{items.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.text.replace(/^\d+[.)]\s*/, '')}</a></li>)}</ol>
    </nav>
  );
}
