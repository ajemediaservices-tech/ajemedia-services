import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import { DemoCta, DemoToast } from '@/components/DemoCta';
import { DemoPack, DemoRibbon } from '@/components/DemoShell';
import WatchCatalog from '@/components/demo/WatchCatalog';
import type { IconName } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Contoh Website E-commerce (Titip Jual Jam Tua) | ajemedia services',
  description: 'Contoh website e-commerce buatan ajemedia services untuk usaha titip jual jam tua fiktif: katalog dengan filter, status terjual, alur titip jual, dan pemesanan lewat WhatsApp.',
  alternates: { canonical: '/contoh/e-commerce/' },
  robots: { index: false, follow: true },
};

/*
  Contoh paket E-commerce: "Detik Lawas", jasa titip jual jam tua (fiktif). Palet hitam + kuningan
  seperti etalase jam antik. Katalog bisa difilter; pemesanan lewat WhatsApp sesuai isi paket asli.
*/
const CONSIGN = [
  { t: 'Kirim foto jam', d: 'Foto depan, belakang, dan mesin, lewat WhatsApp.' },
  { t: 'Dicek & ditaksir', d: 'Kami cek kondisi dan sepakati harga jual bersama.' },
  { t: 'Dipajang', d: 'Jam difoto ulang dan tampil di katalog serta Instagram.' },
  { t: 'Terjual', d: 'Uang ditransfer setelah dipotong komisi 10%.' },
];
const POLICY: { icon: IconName; t: string; d: string }[] = [
  { icon: 'shield', t: 'Dicek sebelum dipajang', d: 'Mesin, kaca, dan keaslian komponen diperiksa.' },
  { icon: 'video', t: 'Video kondisi', d: 'Minta video jam berjalan sebelum membayar.' },
  { icon: 'route', t: 'Pengiriman diasuransikan', d: 'Dikemas berlapis, dikirim dengan asuransi.' },
  { icon: 'key', t: 'Retur 3 hari', d: 'Kalau kondisi tidak sesuai deskripsi.' },
];
const FAQ = [
  { q: 'Apakah jamnya asli?', a: 'Setiap jam dibuka dan dicek sebelum dipajang. Komponen yang sudah diganti kami tulis di deskripsi.' },
  { q: 'Bisa COD atau lihat langsung?', a: 'Bisa lihat langsung di Semarang dengan janji temu. Untuk luar kota, kami kirim video kondisi sebelum pembayaran.' },
  { q: 'Berapa komisi titip jual?', a: 'Komisi 10% dari harga terjual. Tidak ada biaya kalau jam belum laku.' },
  { q: 'Berapa lama jam dipajang?', a: 'Paling lama 60 hari. Setelah itu kita evaluasi harga atau jam dikembalikan.' },
];

export default function ContohEcommerce() {
  return (
    <>
      <DemoRibbon label="website e-commerce" />
      <main className="dl th-watch" id="main">
        <header className="dl-top">
          <span className="dl-logo"><span className="dl-logo-mark" aria-hidden="true">D</span>Detik Lawas <small>Titip jual jam tua</small></span>
          <DemoCta className="dl-top-cta">Titip jual jam</DemoCta>
        </header>

        <section className="dl-hero">
          <div className="dl-hero-copy">
            <p className="dl-kicker">Jam tangan & jam saku lawas</p>
            <h1>Jam tua pilihan, dicek dulu sebelum dipajang.</h1>
            <p className="dl-lead">Beli jam lawas dengan kondisi yang jelas, atau titipkan jam lamamu untuk kami jualkan ke kolektor.</p>
            <div className="dl-hero-actions">
              <a href="#katalog" className="dl-btn">Lihat katalog</a>
              <a href="#titip" className="dl-btn-ghost">Cara titip jual</a>
            </div>
          </div>
          <div className="dl-hero-art" aria-hidden="true">
            <svg viewBox="0 0 320 300" width="100%" height="100%">
              <circle cx="160" cy="150" r="118" fill="#ffffff" opacity=".05" />
              <rect x="138" y="20" width="44" height="52" rx="10" fill="#4a3f33" />
              <rect x="138" y="228" width="44" height="52" rx="10" fill="#4a3f33" />
              <circle cx="160" cy="150" r="82" fill="#c9a46a" />
              <circle cx="160" cy="150" r="70" fill="#f3efe6" />
              <line x1="160" y1="150" x2="160" y2="104" stroke="#1c1a17" strokeWidth="6" strokeLinecap="round" />
              <line x1="160" y1="150" x2="196" y2="170" stroke="#1c1a17" strokeWidth="5" strokeLinecap="round" />
              <line x1="160" y1="150" x2="130" y2="196" stroke="#a6402a" strokeWidth="2" strokeLinecap="round" />
              <circle cx="160" cy="150" r="6" fill="#c9a46a" />
              <rect x="242" y="142" width="12" height="16" rx="3" fill="#c9a46a" />
            </svg>
          </div>
        </section>

        <section id="katalog" className="dl-section" aria-labelledby="ec-katalog">
          <h2 id="ec-katalog">Katalog</h2>
          <WatchCatalog />
        </section>

        <section className="dl-section dl-perks" aria-label="Jaminan">
          {POLICY.map((p) => (
            <div key={p.t} className="dl-perk">
              <span className="dl-perk-icon"><Icon name={p.icon} size={22} /></span>
              <strong>{p.t}</strong><p>{p.d}</p>
            </div>
          ))}
        </section>

        <section id="titip" className="dl-section" aria-labelledby="ec-titip">
          <h2 id="ec-titip">Titip jual jam kamu</h2>
          <ol className="dl-steps">
            {CONSIGN.map((s, i) => <li key={s.t}><span className="dl-step-n" aria-hidden="true">{i + 1}</span><strong>{s.t}</strong><p>{s.d}</p></li>)}
          </ol>
        </section>

        <section className="dl-section" aria-labelledby="ec-faq">
          <h2 id="ec-faq">Pertanyaan yang sering ditanyakan</h2>
          <div className="dl-faq">{FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </section>

        <section className="dl-final">
          <h2>Punya jam lama yang tidak dipakai?</h2>
          <p>Kirim fotonya, kami bantu taksir harganya.</p>
          <DemoCta className="dl-btn dl-btn-light">Titip jual lewat WhatsApp</DemoCta>
        </section>
        <p className="dl-foot">Detik Lawas, daftar jam, harga, dan ketentuan di halaman ini fiktif untuk contoh. Nama merek jam hanya untuk ilustrasi katalog.</p>
      </main>

      <DemoPack rateName="E-commerce" title="Mau toko online seperti ini?"
        lead="Katalog produk yang bisa difilter, status stok yang jelas, dan pemesanan langsung lewat WhatsApp. Produk baru bisa kamu tambahkan sendiri tanpa menghubungi kami."
        extras={['Tampilan rapi di HP', 'Kelola produk sendiri', 'Revisi 2 kali']} />
      <DemoToast what="toko online titip jual jam tua" />
    </>
  );
}
