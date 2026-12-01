import Icon from './Icon';
import Swipe from './Swipe';
import {
  bundles, features, gallery, plans, promises, rates, steps, testimonials, waLink,
} from '@/lib/data';

/* Judul section rata kiri dengan keterangan di kanan: memberi ritme berbeda dari hero yang besar. */
function SectionHead({ id, title, lead }: { id?: string; title: string; lead?: string }) {
  return (
    <div className="section-head">
      <h2 id={id} className="section-title">{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}

/* Empat janji layanan: dibaca, bukan dibandingkan, jadi tampil sebagai daftar, bukan kartu seragam. */
export function Features() {
  return (
    <section id="keunggulan" className="section" aria-labelledby="keunggulan-title">
      <SectionHead id="keunggulan-title" title="Yang kamu dapat dari ajemedia" />
      <ul className="promise-list">
        {features.map((f) => (
          <li key={f.title}>
            <span className="promise-icon"><Icon name={f.icon} size={24} /></span>
            <div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              {f.chips && (
                <ul className="tag-row" aria-label="Tools yang dipakai">
                  {f.chips.map((c) => <li key={c} className="tag">{c}</li>)}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RateCard() {
  return (
    <section id="rate-card" className="section" aria-labelledby="rate-title">
      <SectionHead
        id="rate-title"
        title="Rate card website"
        lead="Semua paket sudah termasuk tampilan mobile, tombol WhatsApp, setup GA4, Search Console, Google Business, SEO dasar, dan revisi 2x."
      />
      <Swipe className="grid-5" label="Rate card website, geser untuk melihat paket lain">
        {rates.map((r) => (
          <article key={r.name} className={`rate ${r.featured ? 'is-featured' : ''}`}>
            {r.featured && <span className="badge-top">Rekomendasi kami</span>}
            <span className="rate-icon"><Icon name={r.icon} size={24} /></span>
            <h3>{r.name}</h3>
            <p className="rate-fit">{r.fit}</p>
            <p className="rate-price"><span className="rate-from">mulai</span>{r.price}</p>
            <p className="rate-excl">belum termasuk hosting &amp; domain</p>
            <p className="rate-time">{r.time}</p>
            <ul className="checklist">
              {r.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
            <a href={waLink(`Halo ajemedia, saya tertarik paket ${r.name}.`)} target="_blank" rel="noopener noreferrer" className="rate-btn">
              Pesan {r.name}
            </a>
          </article>
        ))}
      </Swipe>
      <div className="rate-notice" role="note">
        <span className="rate-notice-icon" aria-hidden="true">i</span>
        <p>
          <strong>Harga belum termasuk hosting dan pembelian domain.</strong> Domain didaftarkan atas nama kamu
          (sekitar Rp150–250 ribu/tahun, tergantung ekstensi). Hosting bisa diambil lewat paket Maintenance.
        </p>
      </div>
      <p className="note">
        Juga tersedia: Website Lembaga (sekolah, yayasan) Rp2.990.000, website custom (booking, dll.) mulai Rp4.000.000.
      </p>
    </section>
  );
}

export function MonthlyPlans() {
  return (
    <section className="section monthly" aria-labelledby="monthly-title">
      <div className="monthly-head">
        <h2 id="monthly-title" className="section-title light">Setelah website meluncur</h2>
        <p className="monthly-lead">Website jadi pintu masuk. Supaya terus ditemukan dan tetap aman, pilih layanan bulanan.</p>
      </div>
      <Swipe className="grid-4" label="Layanan bulanan, geser untuk melihat paket lain">
        {plans.map((p) => (
          <div key={p.name} className="plan">
            <div className="plan-head">
              <span className="rate-icon"><Icon name={p.icon} size={22} /></span>
              <div>
                <h3>{p.name}</h3>
                <p className="muted small">{p.desc}</p>
              </div>
            </div>
            <p className="plan-price">{p.price}<span> /bulan</span></p>
            <p className="plan-hook">{p.hook}</p>
            <ul className="checklist">
              {p.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
            <a href={waLink(`Halo ajemedia, saya tertarik layanan ${p.name}.`)} target="_blank" rel="noopener noreferrer"
              className="btn-outline block">
              Ambil {p.name}
            </a>
          </div>
        ))}
      </Swipe>
    </section>
  );
}

export function Bundles() {
  return (
    <section className="section" aria-labelledby="bundle-title">
      <SectionHead id="bundle-title" title="Lebih hemat kalau sekalian" lead="Paket bundling ditawarkan saat serah terima website." />
      <div className="grid-2">
        {bundles.map((b) => (
          <div key={b.name} className="ticket">
            <div className="ticket-stub">
              <span>Hemat</span>
              <strong>{b.save}</strong>
            </div>
            <div className="ticket-body">
              <h3>{b.name}</h3>
              <p className="muted small">{b.desc}</p>
              <p className="ticket-prices">
                <span className="ticket-price">{b.price}</span>
                <s className="muted small"><span className="sr-only">harga normal </span>{b.normal}</s>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section id="galeri" className="section" aria-labelledby="galeri-title">
      <SectionHead id="galeri-title" title="Yang sudah pernah dikerjakan" />
      <Swipe className="gallery-grid" label="Galeri karya, geser untuk melihat proyek lain">
        {gallery.map((g) => (
          <figure key={g.title} className="gallery-item">
            <div className="gallery-cover">
              {g.image
                ? <img src={g.image} alt={`Tampilan ${g.title}`} width={640} height={400} loading="lazy" />
                : <div className="gallery-fallback" aria-hidden="true">{g.mono ?? g.title.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase()}</div>}
            </div>
            <figcaption>
              <span className="gallery-tag">{g.tag}</span>
              <p className="gallery-title">
                {g.url ? <a href={g.url} target="_blank" rel="noopener noreferrer">{g.title}</a> : g.title}
              </p>
              <p className="muted small">{g.desc}</p>
            </figcaption>
          </figure>
        ))}
      </Swipe>
    </section>
  );
}

/* Hanya tampil kalau sudah ada testimoni asli di lib/data.ts. */
export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section id="testimoni" className="section" aria-labelledby="testimoni-title">
      <SectionHead id="testimoni-title" title="Kata mereka yang sudah bekerja sama" />
      <Swipe className="grid-3" label="Testimoni klien, geser untuk melihat lainnya">
        {testimonials.map((t) => (
          <figure key={t.name + t.project} className="testimonial">
            <blockquote><p>{t.quote}</p></blockquote>
            <figcaption>
              <strong>{t.name}</strong>
              <span className="muted small">{t.project}</span>
            </figcaption>
          </figure>
        ))}
      </Swipe>
    </section>
  );
}

export function Steps() {
  return (
    <section className="section" aria-labelledby="steps-title">
      <SectionHead id="steps-title" title="Cara kerja" />
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="step-num" aria-hidden="true">{i + 1}</span>
            <div>
              <h3 className="step-title">{s.title}</h3>
              <p className="muted small">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Contact() {
  return (
    <section id="kontak" className="section contact" aria-labelledby="kontak-title">
      <div className="contact-copy">
        <h2 id="kontak-title" className="section-title light">Siap meluncur?</h2>
        <p>
          Kami tidak menjanjikan ranking 1. Yang kami janjikan: bisnismu lebih mudah ditemukan, dan setiap bulan
          kamu tahu persis hasilnya.
        </p>
        <a href={waLink('Halo ajemedia, saya mau konsultasi.')} target="_blank" rel="noopener noreferrer" className="btn-white">
          Chat WhatsApp
        </a>
      </div>
      <dl className="promises">
        {promises.map((p) => (
          <div key={p.label}>
            <dt>{p.label}</dt>
            <dd>{p.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer container">
      <p>© {new Date().getFullYear()} ajemedia services, Semarang, Jawa Tengah</p>
      <p>Harga dapat berubah. Budget iklan dibayar langsung ke Google/Meta.</p>
    </footer>
  );
}
