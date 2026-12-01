import Link from 'next/link';
import { RocketMark } from './Rocket';
import { Footer } from './Sections';

/* Kerangka halaman turunan (artikel, ketentuan, invoice): header ringkas + footer yang sama dengan beranda. */
export default function SubPage({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <>
      <header className="sub-header">
        <div className="container sub-header-in">
          <Link href="/" className="brand" aria-label="ajemedia services, ke beranda">
            <span className="brand-mark"><RocketMark /></span>
            <span className="brand-text">
              <span className="brand-name">ajemedia</span>
              <span className="brand-sub">SERVICES</span>
            </span>
          </Link>
          <nav aria-label="Navigasi halaman" className="sub-nav">
            <Link href="/artikel/">Artikel</Link>
            <Link href="/#rate-card">Harga</Link>
            <Link href="/#mulai" className="sub-cta">Konsultasi gratis</Link>
          </nav>
        </div>
      </header>
      <main className={`container sub-main${wide ? ' is-wide' : ''}`}>{children}</main>
      <Footer />
    </>
  );
}
