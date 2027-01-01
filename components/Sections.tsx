import Icon from './Icon';
import { RocketMark } from './Rocket';
import Swipe from './Swipe';
import OrderDialog, { OrderButton } from './OrderDialog';
import { PromoBanner, PromoPrice } from './Promo';
import {
  bundles, features, plans, settings, promises, rates, steps, testimonials, waLink, siapOnline, SIAP_MONTHS, apps, appsNote,
} from '@/lib/data';
import { safeUrl } from '@/lib/share';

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

/* Tombol nego di setiap kartu paket: membuka WhatsApp dengan pesan yang sudah menyebut paket dan harganya,
   plus satu baris tentang bagian paket yang bisa disesuaikan dengan budget */
function NegoLink({ name, price, nego }: { name: string; price: string; nego?: string }) {
  const msg = `Halo ajemedia, saya tertarik paket ${name} (mulai ${price}). Apakah harganya bisa dinego?\nKebutuhan saya: \nBudget saya: `;
  return (
    <div className="rate-nego">
      {nego && <p className="rate-nego-hint"><strong>Bisa disesuaikan:</strong> {nego}</p>}
      <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="rate-nego-btn"
        data-track="nego_request" data-track-label={name}>
        Nego harga paket ini
      </a>
    </div>
  );
}

/* Kartu paket website & kartu layanan bulanan, dipakai di beranda dan di halaman /layanan/ */
export function RateItem({ r }: { r: (typeof rates)[number] }) {
  return (
    <article className={`rate ${r.featured ? 'is-featured' : ''}`}>
      {r.featured && <span className="badge-top">Rekomendasi kami</span>}
      <span className="rate-icon"><Icon name={r.icon} size={24} /></span>
      <h3>{r.name}</h3>
      <p className="rate-fit">{r.fit}</p>
      <PromoPrice rate={r.name} price={r.price} />
      {settings.rateExcl && <p className="rate-excl">{settings.rateExcl}</p>}
      <p className="rate-time">{r.time}</p>
      <ul className="checklist">
        {r.items.map((it) => <li key={it}>{it}</li>)}
      </ul>
      <OrderButton rate={r.name} className="rate-btn" />
      {safeUrl(r.demo) && <a href={safeUrl(r.demo)} className="rate-demo">Lihat contoh {r.name.toLowerCase()}</a>}
      <NegoLink name={r.name} price={r.price} nego={r.nego} />
    </article>
  );
}

/* Paket aplikasi: kartu sama dengan rate card website supaya harga mudah dibandingkan,
   tapi tombolnya langsung ke WhatsApp karena pilihan domain & hosting di dialog pesan tidak berlaku */
export function AppRateCard() {
  if (!apps.length) return null;
  return (
    <section id="paket-aplikasi" className="section" aria-labelledby="apps-title">
      <SectionHead
        id="apps-title"
        title="Harga website custom dan aplikasi"
        lead="Untuk sistem yang dibangun dari nol sesuai alur kerja usahamu, seperti member, e-learning, dashboard internal, atau aplikasi Android. Fitur dirinci dulu sebelum harga final."
      />
      <Swipe className="grid-apps" label="Paket aplikasi, geser untuk melihat paket lain">
        {apps.map((a) => (
          <article key={a.name} className="rate">
            <span className="rate-icon"><Icon name={a.icon} size={24} /></span>
            <h3>{a.name}</h3>
            <p className="rate-fit">{a.fit}</p>
            <p className="rate-price"><span className="rate-from">mulai</span>{a.price}</p>
            <p className="rate-time">{a.time}</p>
            <ul className="checklist">
              {a.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
            <a href={waLink(`Halo ajemedia, saya tertarik paket ${a.name}.`)} target="_blank" rel="noopener noreferrer"
              className="rate-btn" data-track="app_order" data-track-label={a.name}>
              Konsultasi paket ini
            </a>
            <NegoLink name={a.name} price={a.price} nego={a.nego} />
          </article>
        ))}
      </Swipe>
      {appsNote && (
        <div className="rate-notice" role="note">
          <span className="rate-notice-icon" aria-hidden="true">i</span>
          <p>{appsNote}</p>
        </div>
      )}
    </section>
  );
}

export function PlanItem({ p, onLight = false }: { p: (typeof plans)[number]; onLight?: boolean }) {
  return (
    <div className={`plan${onLight ? ' on-light' : ''}`}>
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
      <PromoBanner />
      <Swipe className="grid-5" label="Rate card website, geser untuk melihat paket lain">
        {rates.map((r) => <RateItem key={r.name} r={r} />)}
      </Swipe>
      {(settings.rateNoticeTitle || settings.rateNoticeBody) && (
        <div className="rate-notice" role="note">
          <span className="rate-notice-icon" aria-hidden="true">i</span>
          <p>
            {settings.rateNoticeTitle && <strong>{settings.rateNoticeTitle}</strong>} {settings.rateNoticeBody} <a href="#domain-hosting">Lihat harga domain &amp; hosting</a>
          </p>
        </div>
      )}
      {settings.rateExtraNote && <p className="note">{settings.rateExtraNote}</p>}
      <OrderDialog />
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
        {plans.map((p) => <PlanItem key={p.name} p={p} />)}
      </Swipe>
    </section>
  );
}

/* Paket Siap Online: website + domain + hosting 1 tahun. Rincian harga ditampilkan terbuka
   supaya pelanggan bisa menghitung sendiri bahwa harganya memang lebih hemat. */
const rpFull = (n: number) => 'Rp' + n.toLocaleString('id-ID');
export function SiapOnline() {
  if (!siapOnline || !siapOnline.items.length) return null;
  return (
    <section id="siap-online" className="section" aria-labelledby="siap-title">
      <SectionHead id="siap-title" title={siapOnline.title} lead={siapOnline.lead} />
      <Swipe className="siap-grid" label="Paket Siap Online, geser untuk melihat paket lain">
        {siapOnline.items.map((b) => {
          const pct = Math.round((b.save / b.normal) * 100);
          return (
            <article key={b.name} className={`siap${b.featured ? ' is-featured' : ''}`}>
              <div className="siap-head">
                {b.featured && <svg className="siap-poly" viewBox="0 0 300 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><polygon points="0,0 110,0 40,70" /><polygon points="190,0 300,0 300,90" /><polygon points="110,0 190,0 150,60" /><polygon points="0,160 0,110 90,80 170,130 250,90 300,120 300,160" /></svg>}
                <div className="siap-top">
                  {/* Isi paket digambar sebagai tumpukan ikon: website + domain + hosting */}
                  <span className="siap-stack" aria-hidden="true">
                    <span><Icon name={b.rateObj.icon} size={20} /></span>
                    <span><Icon name="globe" size={20} /></span>
                    <span><Icon name="server" size={20} /></span>
                  </span>
                  <span className="siap-pct">Hemat {pct}%</span>
                </div>
                <p className="siap-kicker">{b.featured ? 'Paling lengkap' : 'Siap online 1 tahun'}</p>
                <h3>{b.rate}</h3>
                <p className="siap-sub">+ domain {b.dom.ext} & hosting {b.host.name}</p>
              </div>
              <div className="siap-body">
                <p className="siap-was"><span className="sr-only">Kalau dibeli terpisah </span><s>{rpFull(b.normal)}</s></p>
                <p className="siap-price">{rpFull(b.price)}</p>
                <p className="siap-save">Kamu hemat {rpFull(b.save)}</p>
                <ul className="siap-lines" aria-label="Rincian harga normal">
                  <li><span className="siap-ic"><Icon name={b.rateObj.icon} size={15} /></span><span>Website</span><span>{rpFull(b.jasa)}</span></li>
                  <li><span className="siap-ic"><Icon name="globe" size={15} /></span><span>Domain {b.dom.ext}</span><span>{rpFull(b.dom.price)}</span></li>
                  <li><span className="siap-ic"><Icon name="server" size={15} /></span><span>Hosting {SIAP_MONTHS} bln</span><span>{rpFull(b.hostYear)}</span></li>
                </ul>
                <a href={waLink(`Halo ajemedia, saya mau ${b.name}: website ${b.rate} + domain ${b.dom.ext} + hosting ${b.host.name} 1 tahun, ${rpFull(b.price)}.`)}
                  target="_blank" rel="noopener noreferrer" className="siap-cta">
                  Pesan paket ini
                </a>
              </div>
            </article>
          );
        })}
      </Swipe>
      {siapOnline.terms && <p className="note">{siapOnline.terms}</p>}
    </section>
  );
}

export function Bundles() {
  return (
    <section id="paket-hemat" className="section" aria-labelledby="bundle-title">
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
      {/* 4 testimoni = 2x2 supaya tidak ada kartu yatim; selain itu grid 3 kolom */}
      <Swipe className={testimonials.length % 3 !== 0 && testimonials.length % 2 === 0 ? 'grid-3 is-2x2' : 'grid-3'} label="Testimoni klien, geser untuk melihat lainnya">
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

/* Footer: kartu putih berisi merek + kontak, tiga kelompok link, lalu baris hak cipta.
   Di HP link jadi 2 kolom rata kiri, dan ada ruang bawah supaya tidak tertutup bar tombol & tombol roket. */
const FOOTER_GROUPS: { title: string; links: [string, string][] }[] = [
  { title: 'Layanan', links: [['/#rate-card', 'Harga'], ['/layanan/', 'Semua layanan'], ['/brief/', 'Brief proyek']] },
  { title: 'Perusahaan', links: [['/tentang/', 'Tentang kami'], ['/artikel/', 'Artikel']] },
  { title: 'Legal', links: [['/ketentuan/', 'Ketentuan & Hak Cipta'], ['/privasi/', 'Kebijakan Privasi']] },
];

export function Footer() {
  return (
    <footer className="site-footer container">
      <div className="ft-card">
        <div className="ft-brand">
          <a href="/" className="ft-logo" aria-label="ajemedia services, ke beranda">ajemedia<span>SERVICES</span></a>
          <p className="ft-desc">Jasa website, SEO &amp; Google Ads untuk seluruh Indonesia, berbasis di Semarang.</p>
          <ul className="ft-contact">
            <li><span>WhatsApp</span><a href={waLink('Halo ajemedia, saya mau konsultasi.')} target="_blank" rel="noopener noreferrer">{settings.waNumber}</a></li>
            <li><span>Email</span><a href="mailto:ajemediaservices@gmail.com">ajemediaservices@gmail.com</a></li>
            <li><span>Instagram</span><a href="https://www.instagram.com/ajemediaservices/" target="_blank" rel="noopener noreferrer">@ajemediaservices</a></li>
          </ul>
        </div>
        <nav aria-label="Tautan footer" className="ft-nav">
          {FOOTER_GROUPS.map((g) => (
            <div key={g.title} className="ft-group">
              <p className="ft-title">{g.title}</p>
              <ul>{g.links.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="ft-bottom">
        <p>© {new Date().getFullYear()} ajemedia services. Hak cipta dilindungi.</p>
        <p>Harga dapat berubah. Budget iklan dibayar langsung ke Google/Meta.</p>
      </div>
    </footer>
  );
}
