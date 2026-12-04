import Link from 'next/link';
import ScrollTop from '@/components/ScrollTop';
import { en } from '@/lib/en';

/* Pola low-poly yang sama dengan banner halaman lain: motif identitas brand */
export function Poly() {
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

/*
  Header + footer halaman bahasa Inggris, dipakai beranda /en/ dan artikel /en/articles/.
  Di beranda menu memakai anchor (#pricing); di halaman lain anchor diarahkan ke /en/#pricing.
*/
export default function EnShell({ children, home = false }: { children: React.ReactNode; home?: boolean }) {
  const base = home ? '' : '/en/';
  const nav = [
    [`${base}#pricing`, 'Pricing'],
    [`${base}#work`, 'Work'],
    ['/en/articles/', 'Articles'],
    [`${base}#agencies`, 'Agencies'],
  ] as const;
  const email = en.contact.email;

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
          <nav aria-label="Main" className="sub-nav">
            {nav.map(([href, label]) => <a key={label} href={href}>{label}</a>)}
            <Link href="/" hrefLang="id" lang="id" className="lang-switch" aria-label="Bahasa Indonesia">
              <span className="lang-long" aria-hidden="true">Bahasa Indonesia</span>
              <span className="lang-short" aria-hidden="true">ID</span>
            </Link>
            <a href={`${base}#contact`} className="sub-cta">Contact us</a>
          </nav>
        </div>
      </header>

      {children}

      <footer className="site-footer container">
        <div className="ft-bottom en-footer">
          <p>© {new Date().getFullYear()} ajemedia services, Semarang, Indonesia.</p>
          <p>
            <Link href="/en/articles/">Articles</Link>
            {' · '}
            <Link href="/" hrefLang="id" lang="id">Bahasa Indonesia</Link>
            {' · '}
            <a href="https://www.instagram.com/ajemediaservices/" target="_blank" rel="noopener noreferrer">Instagram</a>
            {' · '}
            <a href={`mailto:${email}`}>{email}</a>
          </p>
        </div>
      </footer>
      <ScrollTop label="Back to top" />
    </>
  );
}
