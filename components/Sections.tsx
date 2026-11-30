import Icon from './Icon';
import { RocketMark } from './Rocket';
import Swipe from './Swipe';
import {
  bundles, features, gallery, plans, promises, rates, steps, testimonials, waLink,
} from '@/lib/data';

function SectionHead({ eyebrow, title, lead, center = true }: { eyebrow: string; title: string; lead?: string; center?: boolean }) {
  return (
    <div className={center ? 'section-head center' : 'section-head'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}

export function Features() {
  return (
    <section id="keunggulan" className="section">
      <SectionHead eyebrow="KENAPA AJEMEDIA" title="Dikerjakan rapi, hasilnya terukur" />
      <div className="grid-4 features">
        {features.map((f) => (
          <div key={f.title} className="card feature">
            <div className="icon-box"><Icon name={f.icon} size={26} /></div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
            {f.chips && (
              <div className="tag-row">
                {f.chips.map((c) => <span key={c} className="tag">{c}</span>)}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function RateCard() {
  return (
    <section id="rate-card" className="section">
      <SectionHead
        eyebrow="RATE CARD WEBSITE"
        title="Satu harga, sudah siap meluncur"
        lead="Semua paket termasuk tampilan mobile, tombol WhatsApp, setup GA4 + Search Console + Google Business, SEO dasar, dan revisi 2x."
      />
      <Swipe className="grid-5" label="Rate card website, geser untuk melihat paket lain">
        {rates.map((r) => (
          <article key={r.name} className={`rate ${r.featured ? 'is-featured' : ''}`}>
            {r.featured && <span className="badge-top">Rekomendasi</span>}
            <div className="icon-box"><Icon name={r.icon} size={26} /></div>
            <h3>{r.name}</h3>
            <p className="rate-fit">{r.fit}</p>
            <p className="rate-from">mulai</p>
            <p className="rate-price">{r.price}</p>
            <span className="pill">{r.time}</span>
            <ul className="checklist">
              {r.items.map((it) => <li key={it}><span aria-hidden="true">✓</span>{it}</li>)}
            </ul>
            <a href={waLink(`Halo ajemedia, saya tertarik paket ${r.name}.`)} target="_blank" rel="noopener noreferrer" className="rate-btn">
              Pilih {r.name}
            </a>
          </article>
        ))}
      </Swipe>
      <p className="note center">
        Juga tersedia: Website Lembaga (sekolah, yayasan) Rp2.990.000 · Website custom (booking, dll.) mulai Rp4.000.000 ·
        Domain atas nama klien ±Rp150–250 ribu/tahun
      </p>
    </section>
  );
}

export function MonthlyPlans() {
  return (
    <section className="section monthly">
      <span className="monthly-deco" aria-hidden="true"><RocketMark size={180} /></span>
      <div className="monthly-head">
        <div>
          <p className="eyebrow light">SETELAH WEBSITE MELUNCUR</p>
          <h2 className="section-title light">Layanan bulanan</h2>
        </div>
        <p className="monthly-lead">Website jadi pintu masuk. Supaya terus ditemukan dan tetap aman, pilih layanan lanjutan.</p>
      </div>
      <Swipe className="grid-4 plans" label="Layanan bulanan, geser untuk melihat paket lain">
        {plans.map((p) => (
          <div key={p.name} className={`plan ${p.popular ? 'is-popular' : ''}`}>
            {p.popular && <span className="badge-corner">Paling Populer</span>}
            <div className="plan-head">
              <div className="icon-box small"><Icon name={p.icon} size={22} /></div>
              <div>
                <h3>{p.name}</h3>
                <p className="muted small">{p.desc}</p>
              </div>
            </div>
            <p className="plan-price">{p.price}<span> /bulan</span></p>
            <span className="tag">{p.hook}</span>
            <ul className="checklist round">
              {p.items.map((it) => <li key={it}><span aria-hidden="true">✓</span>{it}</li>)}
            </ul>
            <a href={waLink(`Halo ajemedia, saya tertarik layanan ${p.name}.`)} target="_blank" rel="noopener noreferrer"
              className={p.popular ? 'btn-primary block' : 'btn-outline block'}>
              Pilih Paket
            </a>
          </div>
        ))}
      </Swipe>
    </section>
  );
}

export function Bundles() {
  return (
    <section className="section">
      <div className="split-head">
        <SectionHead eyebrow="PAKET BUNDLING" title="Lebih hemat kalau sekalian" center={false} />
        <p className="muted">Ditawarkan saat serah terima website.</p>
      </div>
      <div className="grid-2">
        {bundles.map((b) => (
          <div key={b.name} className="ticket">
            <div className="ticket-stub">
              <span>HEMAT</span>
              <strong>{b.save}</strong>
            </div>
            <div className="ticket-body">
              <h3>{b.name}</h3>
              <p className="muted small">{b.desc}</p>
              <div className="ticket-prices">
                <span className="ticket-price">{b.price}</span>
                <s className="muted small">{b.normal}</s>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section id="galeri" className="section">
      <SectionHead eyebrow="GALERI KARYA" title="Yang sudah pernah kami kerjakan" />
      <Swipe className="grid-3" label="Galeri karya, geser untuk melihat proyek lain">
        {gallery.map((g, i) => (
          <figure key={g.title} className="card gallery-item">
            <div className={`gallery-cover tint-${i % 6}`}>
              <div className="browser">
                <div className="browser-bar" aria-hidden="true"><i /><i /><i /></div>
                {g.image
                  ? <img src={g.image} alt={`Tampilan ${g.title}`} loading="lazy" />
                  : <div className="browser-empty">[Screenshot {g.title}]</div>}
              </div>
            </div>
            <figcaption>
              <span className="eyebrow small">{g.tag}</span>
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

export function Testimonials() {
  return (
    <section id="testimoni" className="section">
      <SectionHead eyebrow="TESTIMONI" title="Kata mereka yang sudah bekerja sama" />
      <Swipe className="grid-3" label="Testimoni klien, geser untuk melihat lainnya">
        {testimonials.map((t, i) => (
          <blockquote key={i} className="card testimonial">
            <span className="quote-mark" aria-hidden="true">“</span>
            <p>{t.quote}</p>
            <footer>
              <span className="avatar" aria-hidden="true">{t.name.replace(/[^A-Za-z]/g, '').charAt(0) || '•'}</span>
              <span>
                <strong>{t.name}</strong>
                <span className="muted small block">{t.project}</span>
              </span>
            </footer>
          </blockquote>
        ))}
      </Swipe>
    </section>
  );
}

export function Steps() {
  return (
    <section className="section card-lg">
      <h2 className="section-title small center blue">CARA KERJA</h2>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="step-num">{i + 1}</span>
            <div>
              <p className="step-title">{s.title}</p>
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
    <section id="kontak" className="section contact">
      <div className="promises">
        {promises.map((p) => (
          <div key={p.label}>
            <p className="promise-value">{p.value}</p>
            <p className="promise-label">{p.label}</p>
          </div>
        ))}
      </div>
      <div className="contact-box">
        <p>
          Kami tidak menjanjikan ranking 1. Yang kami janjikan: bisnis Anda lebih mudah ditemukan, dan setiap bulan
          Anda tahu persis hasilnya.
        </p>
        <a href={waLink('Halo ajemedia, saya mau konsultasi.')} target="_blank" rel="noopener noreferrer" className="btn-white">
          Chat WhatsApp
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} ajemedia services · Semarang, Jawa Tengah</p>
      <p>Harga dapat berubah · Budget iklan dibayar langsung ke Google/Meta</p>
    </footer>
  );
}
