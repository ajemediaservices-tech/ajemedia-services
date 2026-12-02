import Icon from './Icon';
import { RocketMark } from './Rocket';
import Swipe from './Swipe';
import {
  addons, bundles, features, plans, settings, promises, rates, steps, testimonials, waLink,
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
              {f.chips?.length ? (
                <ul className="tag-row" aria-label="Tools yang dipakai">
                  {f.chips.map((c) => <li key={c} className="tag">{c}</li>)}
                </ul>
              ) : null}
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
        title="Harga jasa pembuatan website"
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
            {settings.rateExcl && <p className="rate-excl">{settings.rateExcl}</p>}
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
      {addons.length > 0 && (
        <div className="addons" aria-labelledby="addons-title">
          <h3 id="addons-title" className="addons-title">Add-on</h3>
          <ul className="addons-list">
            {addons.map((a) => (
              <li key={a.name} className="addon">
                <div className="addon-main">
                  <p className="addon-name">{a.name}</p>
                  <p className="addon-desc">{a.desc}</p>
                </div>
                <p className="addon-price"><span className="rate-from">mulai</span>{a.price}{a.unit && <small>{a.unit}</small>}</p>
                <a className="btn-outline addon-btn" href={waLink(`Halo ajemedia, saya butuh ${a.name.toLowerCase()} untuk website saya. Bisa dibantu hitung harganya?`)} target="_blank" rel="noopener noreferrer">
                  Tanya harga {a.name.toLowerCase()}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {(settings.rateNoticeTitle || settings.rateNoticeBody) && (
        <div className="rate-notice" role="note">
          <span className="rate-notice-icon" aria-hidden="true">i</span>
          <p>
            {settings.rateNoticeTitle && <strong>{settings.rateNoticeTitle}</strong>} {settings.rateNoticeBody} <a href="#domain-hosting">Lihat harga domain &amp; hosting</a>
          </p>
        </div>
      )}
      {settings.rateExtraNote && <p className="note">{settings.rateExtraNote}</p>}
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

export { default as Gallery } from './Gallery';

/* Hanya tampil kalau sudah ada testimoni asli di lib/data.ts. */
export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section id="testimoni" className="section" aria-labelledby="testimoni-title">
      <SectionHead id="testimoni-title" title="Kata mereka yang sudah bekerja sama" />
      <Swipe className="grid-3" label="Testimoni klien, geser untuk melihat lainnya">
        {testimonials.map((t) => {
          const [person, ...biz] = t.name.split(',');
          return (
            <figure key={t.name + t.project} className="testimonial">
              <span className="testimonial-mark" aria-hidden="true">&ldquo;</span>
              <blockquote><p>{t.quote}</p></blockquote>
              <figcaption>
                <span className="testimonial-avatar" aria-hidden="true">{person.trim().charAt(0).toUpperCase()}</span>
                <span className="testimonial-who">
                  <strong>{person.trim()}</strong>
                  {biz.length > 0 && <span className="muted small">{biz.join(',').trim()}</span>}
                </span>
                {t.project && <span className="testimonial-tag">{t.project}</span>}
              </figcaption>
            </figure>
          );
        })}
      </Swipe>
    </section>
  );
}

/* Route map pelayanan: jalur bernomor dari konsultasi sampai klien bulanan.
   Desktop: dua baris berkelok (baris kedua dibaca dari kanan), HP: satu jalur vertikal. */
export function Steps() {
  const half = Math.ceil(steps.length / 2);
  return (
    <section id="alur" className="section" aria-labelledby="steps-title">
      <SectionHead
        id="steps-title"
        title="Route map pelayanan"
        lead="Dari obrolan pertama sampai website meluncur, kamu tahu sedang di titik mana."
      />
      <div className="route" style={{ ['--half' as string]: half, ['--n' as string]: steps.length }}>
        <ol className="route-list">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="route-stop"
              style={{
                gridRow: i < half ? 1 : 2,
                gridColumn: i < half ? i + 1 : half - (i - half),
              }}
            >
              <span className={`route-num${i === steps.length - 1 ? ' is-last' : ''}`} aria-hidden="true">
                {i === steps.length - 1 ? <RocketMark size={24} /> : i + 1}
              </span>
              <div className="route-card">
                {s.badge && <span className="route-badge">{s.badge}</span>}
                <h3 className="step-title">{s.title}</h3>
                <p className="muted small">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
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
        <div className="contact-ctas">
          <a href="/brief/" className="btn-white">Isi brief proyek</a>
          <a href={waLink('Halo ajemedia, saya mau konsultasi.')} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
            Chat WhatsApp
          </a>
        </div>
        <p className="contact-note">Sudah tahu kebutuhanmu? Isi brief 5 menit, kirim lewat WhatsApp, lalu kita jadwalkan Zoom.</p>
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
      <nav aria-label="Tautan footer" className="footer-links">
        <a href="/brief/">Brief proyek</a>
        <a href="/artikel/">Artikel</a>
        <a href="/ketentuan/">Ketentuan &amp; Hak Cipta</a>
        <a href="/#rate-card">Harga</a>
      </nav>
      <p>© {new Date().getFullYear()} ajemedia services. Hak cipta dilindungi. Jasa website, SEO &amp; Google Ads untuk seluruh Indonesia, berbasis di Semarang.</p>
      <p>Harga dapat berubah. Budget iklan dibayar langsung ke Google/Meta.</p>
    </footer>
  );
}
