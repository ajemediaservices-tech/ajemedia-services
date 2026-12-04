import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import OrderDialog, { OrderButton } from '@/components/OrderDialog';
import { PromoPrice } from '@/components/Promo';
import { DemoCta, DemoToast } from '@/components/DemoCta';
import { rates, settings } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Contoh Landing Page (Laundry) | ajemedia services',
  description: 'Contoh landing page buatan ajemedia services untuk usaha laundry fiktif: harga, cara order, area layanan, FAQ, dan tombol WhatsApp.',
  alternates: { canonical: '/contoh/landing-page/' },
  // Usahanya fiktif, jadi halaman ini tidak perlu muncul di hasil pencarian
  robots: { index: false, follow: true },
};

/*
  Halaman contoh paket Landing Page. Semua isi di dalam .dl (usaha "Wangi Kilat Laundry", harga, area, FAQ) fiktif
  dan ditandai jelas lewat pita di atas. Warnanya sengaja hijau toska, beda dari biru ajemedia,
  untuk menunjukkan bahwa desain mengikuti merek klien. Bagian paling bawah kembali ke gaya ajemedia.
*/
const PRICES = [
  { name: 'Cuci, kering, setrika', price: 'Rp7.000', unit: '/kg', note: 'Selesai 2 hari' },
  { name: 'Express', price: 'Rp10.000', unit: '/kg', note: 'Selesai 1 hari' },
  { name: 'Bed cover & selimut', price: 'Rp25.000', unit: '/pcs', note: 'Selesai 3 hari' },
  { name: 'Cuci sepatu', price: 'Rp35.000', unit: '/pasang', note: 'Selesai 3 hari' },
];
const STEPS = [
  { t: 'Chat WhatsApp', d: 'Kirim alamat dan jam jemput yang kamu mau.' },
  { t: 'Kami jemput', d: 'Kurir datang, cucian ditimbang di depanmu.' },
  { t: 'Dicuci & disetrika', d: 'Cucianmu dicuci terpisah, tidak dicampur pelanggan lain.' },
  { t: 'Diantar kembali', d: 'Rapi terlipat, bayar transfer atau QRIS saat diterima.' },
];
const PERKS = [
  { icon: 'route' as const, t: 'Antar-jemput gratis', d: 'Minimal 3 kg untuk area layanan.' },
  { icon: 'shield' as const, t: 'Tidak dicampur', d: 'Satu mesin untuk satu pelanggan.' },
  { icon: 'chart' as const, t: 'Ditimbang terbuka', d: 'Berat ditulis di nota saat dijemput.' },
  { icon: 'phone' as const, t: 'Bayar mudah', d: 'Transfer bank atau QRIS.' },
];
const FAQ = [
  { q: 'Berapa minimal order untuk antar-jemput?', a: 'Minimal 3 kg. Di bawah itu, kamu tetap bisa antar sendiri ke outlet.' },
  { q: 'Bagaimana kalau pakaian luntur atau rusak?', a: 'Pakaian yang mudah luntur kami pisahkan sejak awal. Kalau terjadi kerusakan karena proses kami, ada ganti rugi sesuai ketentuan di nota.' },
  { q: 'Bisa pilih pewangi?', a: 'Bisa. Ada 4 pilihan aroma, atau tanpa pewangi untuk kulit sensitif.' },
  { q: 'Jam berapa kurir menjemput?', a: 'Setiap hari pukul 08.00 sampai 17.00. Pesan sebelum pukul 15.00 supaya bisa dijemput di hari yang sama.' },
];

export default function ContohLandingPage() {
  const lp = rates.find((r) => r.name === 'Landing Page');
  return (
    <>
      <div className="dl-ribbon" role="note">
        <p><strong>Contoh landing page</strong> buatan ajemedia services. Usaha, harga, dan isi di halaman ini fiktif.</p>
        <div className="dl-ribbon-actions">
          <Link href="/#rate-card" className="dl-ribbon-back">Kembali</Link>
          <a href="#paket" className="dl-ribbon-cta">Buat seperti ini</a>
        </div>
      </div>

      <main className="dl" id="main">
        <header className="dl-top">
          <span className="dl-logo"><span className="dl-logo-mark" aria-hidden="true">W</span>Wangi Kilat <small>Laundry</small></span>
          <DemoCta className="dl-top-cta">Chat WhatsApp</DemoCta>
        </header>

        <section className="dl-hero">
          <div className="dl-hero-copy">
            <p className="dl-kicker">Laundry kiloan antar-jemput</p>
            <h1>Cucian beres, kamu tinggal santai.</h1>
            <p className="dl-lead">Kami jemput ke rumah atau kos, cuci terpisah, setrika rapi, lalu antar kembali dalam 2 hari.</p>
            <div className="dl-hero-actions">
              <DemoCta className="dl-btn">Pesan antar-jemput</DemoCta>
              <a href="#harga" className="dl-btn-ghost">Lihat harga</a>
            </div>
            <ul className="dl-chips">
              <li>Mulai Rp7.000/kg</li><li>Gratis antar-jemput</li><li>Buka setiap hari</li>
            </ul>
          </div>
          {/* Ilustrasi tumpukan baju terlipat + gelembung sabun (SVG sendiri, bukan foto stok) */}
          <div className="dl-hero-art" aria-hidden="true">
            <svg viewBox="0 0 320 300" width="100%" height="100%">
              <circle cx="250" cy="60" r="22" fill="#ffffff" opacity=".55" />
              <circle cx="282" cy="104" r="12" fill="#ffffff" opacity=".45" />
              <circle cx="56" cy="70" r="16" fill="#ffffff" opacity=".5" />
              <rect x="40" y="200" width="240" height="56" rx="16" fill="#0b3a40" />
              <rect x="56" y="150" width="208" height="54" rx="14" fill="#ffd166" />
              <rect x="72" y="102" width="176" height="52" rx="14" fill="#ffffff" />
              <rect x="88" y="58" width="144" height="48" rx="13" fill="#7fd6cf" />
              <path d="M138 58c0 10 8 16 22 16s22-6 22-16" fill="none" stroke="#0b3a40" strokeWidth="5" strokeLinecap="round" />
              <path d="M120 128h80M100 178h120M80 228h160" stroke="#0b3a40" strokeOpacity=".25" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>
        </section>

        <section id="harga" className="dl-section" aria-labelledby="dl-harga">
          <h2 id="dl-harga">Daftar harga</h2>
          <ul className="dl-prices">
            {PRICES.map((p) => (
              <li key={p.name} className="dl-price">
                <span className="dl-price-name">{p.name}</span>
                <span className="dl-price-val">{p.price}<small>{p.unit}</small></span>
                <span className="dl-price-note">{p.note}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="dl-section" aria-labelledby="dl-cara">
          <h2 id="dl-cara">Cara order</h2>
          <ol className="dl-steps">
            {STEPS.map((s, i) => (
              <li key={s.t}><span className="dl-step-n" aria-hidden="true">{i + 1}</span><strong>{s.t}</strong><p>{s.d}</p></li>
            ))}
          </ol>
        </section>

        <section className="dl-section dl-perks" aria-label="Keunggulan">
          {PERKS.map((p) => (
            <div key={p.t} className="dl-perk">
              <span className="dl-perk-icon"><Icon name={p.icon} size={22} /></span>
              <strong>{p.t}</strong><p>{p.d}</p>
            </div>
          ))}
        </section>

        <section className="dl-section dl-area" aria-labelledby="dl-areah">
          <div>
            <h2 id="dl-areah">Area & jam layanan</h2>
            <p className="dl-muted">Antar-jemput untuk Banyumanik, Tembalang, Gedawang, dan Pudakpayung.</p>
            <dl className="dl-hours">
              <div><dt>Outlet</dt><dd>Setiap hari, 07.00 sampai 21.00</dd></div>
              <div><dt>Antar-jemput</dt><dd>Setiap hari, 08.00 sampai 17.00</dd></div>
            </dl>
          </div>
          <div className="dl-map" aria-label="Contoh tempat peta Google Maps">
            <span><Icon name="pin" size={28} /></span>
            <p>Peta Google Maps lokasi outlet tampil di sini</p>
          </div>
        </section>

        <section className="dl-section" aria-labelledby="dl-faq">
          <h2 id="dl-faq">Pertanyaan yang sering ditanyakan</h2>
          <div className="dl-faq">
            {FAQ.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </section>

        <section className="dl-final">
          <h2>Cucian numpuk? Biar kami yang urus.</h2>
          <p>Chat sekarang, kurir bisa jemput hari ini.</p>
          <DemoCta className="dl-btn dl-btn-light">Chat WhatsApp sekarang</DemoCta>
        </section>
        <p className="dl-foot">Wangi Kilat Laundry adalah usaha fiktif untuk contoh.</p>
      </main>

      {/* Kembali ke gaya ajemedia: apa yang didapat di paket Landing Page + tombol pesan */}
      <section id="paket" className="dl-pack" aria-labelledby="dl-pack-title">
        <div className="dl-pack-in">
          <div>
            <p className="dl-pack-kicker">Paket Landing Page ajemedia services</p>
            <h2 id="dl-pack-title">Mau landing page seperti ini untuk usahamu?</h2>
            <p className="dl-pack-lead">Satu halaman yang fokus mengajak pengunjung menghubungimu: harga, cara order, lokasi, FAQ, dan tombol WhatsApp di tempat yang mudah dijangkau jempol.</p>
            <ul className="checklist dl-pack-list">
              {(lp?.items ?? []).map((it) => <li key={it}>{it}</li>)}
              <li>Tampilan rapi di HP</li>
              <li>Setup Google Analytics 4 & Search Console</li>
              <li>Revisi 2 kali</li>
            </ul>
          </div>
          {lp && (
            <div className="dl-pack-card">
              <PromoPrice rate={lp.name} price={lp.price} />
              {settings.rateExcl && <p className="rate-excl">{settings.rateExcl}</p>}
              <p className="rate-time">{lp.time}</p>
              <OrderButton rate={lp.name} className="btn-primary block" />
              <Link href="/layanan/jasa-pembuatan-website/" className="btn-outline block">Lihat paket lainnya</Link>
            </div>
          )}
        </div>
        <OrderDialog />
      </section>

      <DemoToast />
    </>
  );
}
