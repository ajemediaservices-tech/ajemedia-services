import Navbar from './Navbar';
import { Mountains, RocketHero } from './Rocket';

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-clouds" aria-hidden="true" />
      <Navbar />
      <div id="beranda" className="hero-body container">
        <div className="hero-copy">
          {/* H1 memuat nama brand lengkap; tampilannya tetap dua baris seperti desain */}
          <h1 className="hero-title">
            AJEMEDIA <span className="hero-sub">SERVICES</span>
          </h1>
          <p className="hero-script">Luncurkan bisnismu lebih tinggi.</p>
          <p className="hero-lead">
            Jasa pembuatan website, SEO, dan Google Ads untuk UMKM, perusahaan, dan mahasiswa
            di seluruh Indonesia. Helped increase brand awareness and drive business revenue.
          </p>
          <div className="hero-actions">
            <a href="#rate-card" className="btn-white">
              Lihat Rate Card
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a href="#mulai" className="btn-ghost-light">Zoom Meeting Gratis</a>
          </div>
        </div>
        <div className="hero-art">
          <RocketHero />
        </div>
      </div>
      <Mountains />
    </header>
  );
}
