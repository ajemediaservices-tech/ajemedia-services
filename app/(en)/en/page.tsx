import Link from 'next/link';
import Icon from '@/components/Icon';
import { RocketMark } from '@/components/Rocket';
import { PageBanner } from '@/components/PageParts';
import { settings, waLink } from '@/lib/data';
import { en, mailto } from '@/lib/en';

/*
  Halaman bahasa Inggris untuk klien luar negeri (target awal: Singapura, Malaysia, Australia, dan agensi white-label).
  Memakai gaya visual yang sama dengan halaman Tentang Kami: banner biru low-poly, kartu bergaris, tanpa bayangan berlebih.
  Kontak utama email (klien luar jarang memakai WhatsApp untuk urusan kerja), WhatsApp sebagai pilihan kedua.
*/

const NAV = [
  ['#pricing', 'Pricing'],
  ['#work', 'Work'],
  ['#agencies', 'Agencies'],
  ['#terms', 'Terms'],
] as const;

export default function EnglishHome() {
  const c = en.contact;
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
          <nav aria-label="Page sections" className="sub-nav en-nav">
            {NAV.map(([href, label]) => <a key={href} href={href} className="en-nav-section">{label}</a>)}
            <Link href="/" hrefLang="id" lang="id" className="lang-switch" aria-label="Bahasa Indonesia">
              <span className="lang-long" aria-hidden="true">Bahasa Indonesia</span>
              <span className="lang-short" aria-hidden="true">ID</span>
            </Link>
            <a href="#contact" className="sub-cta">Contact us</a>
          </nav>
        </div>
      </header>

      <main className="container sub-main is-wide en-main">
        <PageBanner eyebrow={en.hero.eyebrow} title={en.hero.title} lead={en.hero.lead} facts={en.hero.facts} />

        <section id="pricing" className="ab-section" aria-labelledby="en-pricing">
          <div className="en-head">
            <h2 id="en-pricing" className="svc-h2">Website packages</h2>
            <p className="muted">{en.currencyNote}</p>
          </div>
          <ul className="en-rates">
            {en.packages.map((p) => (
              <li key={p.name} className={`rate${p.featured ? ' is-featured' : ''}`}>
                <span className="rate-icon"><Icon name={p.icon} size={24} /></span>
                <h3>{p.name}</h3>
                <p className="rate-fit">{p.fit}</p>
                <p className="rate-price">{p.price}</p>
                <p className="rate-time">Ready in {p.time}</p>
                <ul className="checklist">{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <a href={mailto(`${p.name}: quote request`)} className="rate-btn">Get a quote for {p.name.toLowerCase()}</a>
              </li>
            ))}
          </ul>

          <div className="en-included">
            <div>
              <h3 className="en-h3">Included in every package</h3>
              <ul className="checklist en-included-list">{en.included.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
            {en.extraPage && <p className="en-extra">{en.extraPage}</p>}
          </div>
        </section>

        {en.plans.length > 0 && (
          <section className="ab-section" aria-labelledby="en-plans">
            <h2 id="en-plans" className="svc-h2">Monthly services</h2>
            <ul className="en-plans">
              {en.plans.map((p) => (
                <li key={p.name} className="ab-panel en-plan">
                  <span className="rate-icon"><Icon name={p.icon} size={22} /></span>
                  <h3 className="en-h3">{p.name}</h3>
                  <p className="en-plan-price">{p.price}<span>{p.unit}</span></p>
                  <ul className="checklist">{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </li>
              ))}
            </ul>
          </section>
        )}

        {en.work.length > 0 && (
          <section id="work" className="ab-section" aria-labelledby="en-work">
            <h2 id="en-work" className="svc-h2">Selected work</h2>
            <p className="muted en-sub">Projects by our team for clients and for our own products in Indonesia.</p>
            <div className="gallery-grid en-work">
              {en.work.map((w) => {
                const inner = (
                  <>
                    <div className="gallery-cover">
                      <img src={w.image} alt={`${w.title} screenshot`} width={1280} height={800} loading="lazy" decoding="async" />
                    </div>
                    <figcaption>
                      <p className="gallery-tag">{w.tag}</p>
                      <p className="gallery-title">{w.title}</p>
                      <p className="muted small">{w.desc}</p>
                    </figcaption>
                  </>
                );
                return (
                  <figure key={w.title} className="gallery-item">
                    {w.url
                      ? <a href={w.url} target="_blank" rel="noopener noreferrer" className="en-work-link" aria-label={`${w.title} (opens in a new tab)`}>{inner}</a>
                      : inner}
                  </figure>
                );
              })}
            </div>
          </section>
        )}

        <section id="agencies" className="ab-section en-agency" aria-labelledby="en-agency">
          <div className="en-agency-copy">
            <h2 id="en-agency">{en.agency.title}</h2>
            <p>{en.agency.text}</p>
            <a href={mailto('White-label partnership')} className="btn-white">{en.agency.cta}</a>
          </div>
          <ul className="en-agency-points">
            {en.agency.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>

        <section className="ab-section" aria-labelledby="en-process">
          <h2 id="en-process" className="svc-h2">How a project runs</h2>
          <ol className="en-steps">
            {en.steps.map((s, i) => (
              <li key={s.title}>
                <span className="en-step-no" aria-hidden="true">{i === en.steps.length - 1 ? <RocketMark size={20} /> : i + 1}</span>
                <h3 className="en-h3">{s.title}</h3>
                <p className="muted">{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="terms" className="ab-section" aria-labelledby="en-terms">
          <h2 id="en-terms" className="svc-h2">Working terms</h2>
          <dl className="en-terms">
            {en.terms.map((t) => (
              <div key={t.title} className="ab-panel">
                <dt className="en-h3">{t.title}</dt>
                <dd className="ab-text">{t.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="ab-section en-contact" aria-labelledby="en-contact">
          <span className="ab-cta-mark" aria-hidden="true"><RocketMark size={34} /></span>
          <div className="en-contact-copy">
            <h2 id="en-contact">{c.title}</h2>
            <p>{c.text}</p>
          </div>
          <div className="en-contact-actions">
            <a href={mailto(c.emailSubject)} className="btn-white">Email {c.email}</a>
            <a href={waLink(c.waMessage)} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">WhatsApp {settings.waNumber.replace(/^0/, '+62 ')}</a>
          </div>
        </section>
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
    </>
  );
}
