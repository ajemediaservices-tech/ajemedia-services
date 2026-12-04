import Link from 'next/link';
import { RocketMark } from '@/components/Rocket';
import CityClocks from '@/components/en/CityClocks';
import ScrollTop from '@/components/ScrollTop';
import { settings, waLink } from '@/lib/data';
import { en, mailto } from '@/lib/en';

/*
  Halaman bahasa Inggris untuk klien luar negeri (Singapura, Malaysia, Australia, dan agensi white-label).

  Design Read: halaman penawaran untuk pemilik usaha dan agensi yang menilai tim web dari luar negeri,
  gaya brand biru langit + low-poly + roket, dibuat lebih editorial. Dial ENERGY 2 / RHYTHM 3 / MOTION 1.

  Alasan susunan (R-31):
  - Pembeli luar negeri ragu soal tiga hal: harga, bukti kerja, dan komunikasi lintas negara. Tiap bagian menjawab satu.
  - Hero: jam kota yang berjalan, karena selisih waktu kecil adalah alasan nyata memilih tim di Indonesia.
  - Harga: tabel, bukan 4 kartu kembar, supaya paket bisa dibandingkan per baris (isi, lama, harga).
  - Karya: satu studi kasus dengan angka asli dari Search Console jadi titik fokus; karya lain dibuat daftar ringkas.
  - Agensi: pembagian tugas "You / Us", karena pertanyaan utama agensi adalah siapa memegang apa.
  - Alur & ketentuan digabung jadi dua kolom teks, bukan grid kartu, karena isinya dibaca, bukan dipindai.
  - Kontak: alamat email dibuat besar sebagai satu-satunya fokus di akhir halaman.
*/

const NAV = [
  ['#pricing', 'Pricing'],
  ['#work', 'Work'],
  ['#agencies', 'Agencies'],
  ['#terms', 'Terms'],
] as const;

/* Pola low-poly yang sama dengan banner halaman lain: motif identitas brand */
function Poly() {
  return (
    <svg className="enx-poly" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <polygon points="0,0 260,0 120,140" />
      <polygon points="260,0 520,0 380,110" />
      <polygon points="120,140 380,110 230,300" />
      <polygon points="760,0 1000,0 900,120" />
      <polygon points="1000,0 1200,0 1200,160" />
      <polygon points="900,120 1200,160 1040,300" />
      <polygon className="enx-poly-mtn" points="0,420 0,330 180,260 360,340 560,250 760,345 960,270 1200,330 1200,420" />
    </svg>
  );
}

export default function EnglishHome() {
  const c = en.contact;
  const cs = en.caseStudy;
  const ag = en.agency;

  return (
    <>
      <header className="sub-header">
        <div className="container sub-header-in">
          <Link href="/en/" className="brand" aria-label="ajemedia services, home">
            <span className="brand-text">
              <span className="brand-name">ajemedia</span>
              <span className="brand-sub">SERVICES</span>
            </span>
          </Link>
          <nav aria-label="Page sections" className="sub-nav">
            {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            <Link href="/" hrefLang="id" lang="id" className="lang-switch" aria-label="Bahasa Indonesia">
              <span className="lang-long" aria-hidden="true">Bahasa Indonesia</span>
              <span className="lang-short" aria-hidden="true">ID</span>
            </Link>
            <a href="#contact" className="sub-cta">Contact us</a>
          </nav>
        </div>
      </header>

      <main className="enx">
        {/* ---------- Hero ---------- */}
        <section className="enx-hero" aria-labelledby="enx-title">
          <Poly />
          <div className="container enx-hero-in">
            <div className="enx-hero-copy">
              <h1 id="enx-title">{en.hero.title}</h1>
              <p className="enx-lead">{en.hero.lead}</p>
              <p className="enx-price">
                <strong>{en.hero.priceLine}</strong>
                <span className="enx-note">{en.hero.note}</span>
              </p>
              <div className="enx-hero-actions">
                <a href={mailto(c.emailSubject)} className="btn-white">Email us about your project</a>
                <a href="#pricing" className="btn-ghost-light">Compare the packages</a>
              </div>
              <ul className="enx-facts">
                {en.hero.facts.map((f) => <li key={f.label}><span>{f.label}</span> {f.value}</li>)}
              </ul>
            </div>
            <CityClocks title={en.clocks.title} home={en.clocks.home} cities={en.clocks.cities} />
          </div>
        </section>

        <div className="container">
          {/* ---------- Harga ---------- */}
          <section id="pricing" className="enx-sec" aria-labelledby="enx-pricing">
            <div className="enx-sec-head">
              <h2 id="enx-pricing">Four packages, fixed prices</h2>
              <p>{en.currencyNote}</p>
            </div>
            <table className="enx-table">
              <thead>
                <tr>
                  <th scope="col">Package</th>
                  <th scope="col">What you get</th>
                  <th scope="col">Ready in</th>
                  <th scope="col">Price</th>
                  <th scope="col"><span className="sr-only">Quote</span></th>
                </tr>
              </thead>
              <tbody>
                {en.packages.map((p) => (
                  <tr key={p.name} className={p.featured ? 'is-featured' : undefined}>
                    <th scope="row">
                      <span className="enx-pkg">{p.name}</span>
                      <span className="enx-fit">{p.fit}</span>
                    </th>
                    <td data-label="What you get"><ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul></td>
                    <td data-label="Ready in" className="enx-time">{p.time}</td>
                    <td data-label="Price" className="enx-amount">{p.price}</td>
                    <td className="enx-quote">
                      <a href={mailto(`${p.name}: quote request`)} className="enx-link" aria-label={`Ask for a ${p.name} quote by email`}>Ask for a quote</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="enx-included">
              <p><strong>Every package includes:</strong> {en.included.join(' · ')}.</p>
              {en.extraPage && <p className="enx-extra">{en.extraPage}</p>}
            </div>
          </section>

          {/* ---------- Studi kasus + karya ---------- */}
          <section id="work" className="enx-sec" aria-labelledby="enx-work">
            <div className="enx-sec-head">
              <h2 id="enx-work">Work we can show you</h2>
              <p>Real projects by our team, in Indonesia.</p>
            </div>

            <article className="enx-case">
              <a href={cs.url} target="_blank" rel="noopener noreferrer" className="enx-case-shot" aria-label={`${cs.title}: open the full Search Console report (new tab)`}>
                <img src={cs.image} alt="Google Search Console performance chart for WFC Hunters" width={1280} height={800} loading="lazy" decoding="async" />
              </a>
              <div className="enx-case-copy">
                <p className="enx-tag">{cs.tag}</p>
                <h3>{cs.title}</h3>
                <p className="enx-case-text">{cs.text}</p>
                <dl className="enx-stats">
                  {cs.stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
                </dl>
                {cs.growth && (
                  <p className="enx-growth">
                    <span>{cs.growth.label}</span>
                    <strong>{cs.growth.from}</strong>
                    <span aria-hidden="true" className="enx-growth-line" />
                    <span className="sr-only">grew to</span>
                    <strong className="is-to">{cs.growth.to}</strong>
                  </p>
                )}
                <a href={cs.url} target="_blank" rel="noopener noreferrer" className="enx-link">Open the full report</a>
              </div>
            </article>

            {en.work.length > 0 && (
              <ul className="enx-more" aria-label="More projects">
                {en.work.map((w) => {
                  const body = (
                    <>
                      <img src={w.image} alt="" width={160} height={100} loading="lazy" decoding="async" />
                      <span className="enx-more-copy">
                        <span className="enx-tag">{w.tag}</span>
                        <span className="enx-more-title">{w.title}</span>
                        <span className="enx-more-desc">{w.desc}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={w.title}>
                      {w.url
                        ? <a href={w.url} target="_blank" rel="noopener noreferrer" className="enx-more-item" aria-label={`${w.title} (opens in a new tab)`}>{body}</a>
                        : <div className="enx-more-item">{body}</div>}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* ---------- Layanan bulanan ---------- */}
          {en.plans.length > 0 && (
            <section className="enx-sec" aria-labelledby="enx-plans">
              <div className="enx-sec-head">
                <h2 id="enx-plans">After launch</h2>
                <p>Optional, month to month.</p>
              </div>
              <ul className="enx-plans">
                {en.plans.map((p) => (
                  <li key={p.name}>
                    <span className="enx-plan-name">{p.name}</span>
                    <span className="enx-plan-items">{p.items.join(' · ')}</span>
                    <span className="enx-plan-price">{p.price}<small>{p.unit}</small></span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* ---------- Agensi ---------- */}
        <section id="agencies" className="enx-agency" aria-labelledby="enx-agency">
          <div className="container enx-agency-in">
            <div className="enx-agency-head">
              <h2 id="enx-agency">{ag.title}</h2>
              <p>{ag.text}</p>
              <a href={mailto('White-label partnership')} className="btn-white">{ag.cta}</a>
            </div>
            <div className="enx-split">
              <div>
                <h3>You</h3>
                <ul>{ag.you.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div>
                <h3><span className="enx-split-mark" aria-hidden="true"><RocketMark size={16} /></span>Us</h3>
                <ul>{ag.us.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          {/* ---------- Alur + ketentuan ---------- */}
          <section id="terms" className="enx-sec enx-how" aria-labelledby="enx-how">
            <h2 id="enx-how">How we work together</h2>
            <div className="enx-how-grid">
              <ol className="enx-steps">
                {en.steps.map((s) => (
                  <li key={s.title}>
                    <strong>{s.title}</strong>
                    <span>{s.desc}</span>
                  </li>
                ))}
              </ol>
              <dl className="enx-terms">
                {en.terms.map((t) => (
                  <div key={t.title}>
                    <dt>{t.title}</dt>
                    <dd>{t.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* ---------- Kontak ---------- */}
          <section id="contact" className="enx-contact" aria-labelledby="enx-contact">
            <h2 id="enx-contact">{c.title}</h2>
            <p>{c.text}</p>
            <a href={mailto(c.emailSubject)} className="enx-mail">{c.email}</a>
            <p className="enx-alt">
              Prefer chat? <a href={waLink(c.waMessage)} target="_blank" rel="noopener noreferrer">WhatsApp {settings.waNumber.replace(/^0/, '+62 ')}</a>
            </p>
          </section>
        </div>
      </main>

      <footer className="site-footer container">
        <div className="ft-bottom en-footer">
          <p>© {new Date().getFullYear()} ajemedia services, Semarang, Indonesia.</p>
          <p>
            <Link href="/" hrefLang="id" lang="id">Bahasa Indonesia</Link>
            {' · '}
            <a href="https://www.instagram.com/ajemediaservices/" target="_blank" rel="noopener noreferrer">Instagram</a>
            {' · '}
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
      </footer>
      <ScrollTop label="Back to top" />
    </>
  );
}
