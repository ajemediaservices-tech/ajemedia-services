import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import { DemoCta, DemoToast } from '@/components/DemoCta';
import { DemoPack, DemoRibbon } from '@/components/DemoShell';

export const metadata: Metadata = {
  title: 'Contoh Website Portfolio (Wedding Content Creator) | ajemedia services',
  description: 'Contoh website portfolio buatan ajemedia services untuk wedding content creator fiktif: galeri reels, paket jasa, cara booking, dan cek tanggal lewat WhatsApp.',
  alternates: { canonical: '/contoh/portfolio/' },
  robots: { index: false, follow: true },
};

/*
  Contoh paket Portfolio: "Gibran", wedding content creator fiktif. Palet krem dan cokelat hangat
  supaya terasa seperti undangan pernikahan. Kotak karya adalah tempat video (bukan video palsu),
  dan bagian testimoni dibiarkan sebagai tempat kosong berlabel, tanpa kutipan karangan.
*/
const WORKS = [
  { t: 'Akad di rumah', p: 'Ungaran', c: 'a' },
  { t: 'Resepsi outdoor', p: 'Bandungan', c: 'b' },
  { t: 'Same-day edit', p: 'Gedung, Semarang', c: 'c' },
  { t: 'Lamaran', p: 'Semarang', c: 'b' },
  { t: 'Prewedding pantai', p: 'Jepara', c: 'c' },
  { t: 'Behind the scene', p: 'Hari H', c: 'a' },
];
const PACKAGES = [
  { name: 'Reels Akad', price: 'Rp1.500.000', unit: '/acara', note: '1 reels 60 detik + 20 foto HP' },
  { name: 'Full Day Content', price: 'Rp3.000.000', unit: '/acara', note: 'Akad & resepsi, 3 reels + story live' },
  { name: 'Same-day Edit', price: 'Rp750.000', unit: ' tambahan', note: 'Reels jadi sebelum acara selesai' },
  { name: 'Prewedding Reels', price: 'Rp1.200.000', unit: '/sesi', note: '1 lokasi, 2 reels' },
];
const GEAR = ['HP dengan kamera 4K', 'Gimbal stabilizer', 'Mic wireless untuk ijab kabul', 'Lampu LED portabel'];
const STEPS = [
  { t: 'Cek tanggal', d: 'Chat tanggal dan lokasi acaramu.' },
  { t: 'DP kunci tanggal', d: 'Tanggal terkunci setelah DP diterima.' },
  { t: 'Briefing konsep', d: 'Kita bahas momen penting, lagu, dan gaya video.' },
  { t: 'Hari H & hasil', d: 'Reels dikirim lewat Google Drive, siap unggah.' },
];
const FAQ = [
  { q: 'Bisa untuk acara di luar Semarang?', a: 'Bisa. Untuk luar kota ada tambahan biaya transport yang disepakati di awal.' },
  { q: 'Kapan hasil video dikirim?', a: 'Paket same-day edit dikirim di hari acara. Paket lain paling lambat 3 hari setelah acara.' },
  { q: 'Boleh request lagu?', a: 'Boleh. Kirim pilihan lagumu saat briefing. Untuk diunggah di Instagram, pilih lagu yang tersedia di Instagram.' },
  { q: 'Berapa DP untuk kunci tanggal?', a: 'DP 30% dari harga paket. Sisanya dilunasi paling lambat H-3.' },
];

export default function ContohPortfolio() {
  return (
    <>
      <DemoRibbon label="website portfolio" />
      <main className="dl th-wedding" id="main">
        <header className="dl-top">
          <span className="dl-logo"><span className="dl-logo-mark is-script" aria-hidden="true">G</span>Gibran <small>Wedding Content Creator</small></span>
          <DemoCta className="dl-top-cta">Cek tanggal</DemoCta>
        </header>

        <section className="dl-hero">
          <div className="dl-hero-copy">
            <p className="dl-kicker">Wedding content creator · Semarang & sekitarnya</p>
            <h1>Cerita hari bahagiamu, siap tayang di hari yang sama.</h1>
            <p className="dl-lead">Saya Gibran. Saya merekam momen akad dan resepsi, lalu mengedit reels yang bisa kamu unggah sebelum tamu pulang.</p>
            <div className="dl-hero-actions">
              <DemoCta className="dl-btn">Cek tanggal kosong</DemoCta>
              <a href="#karya" className="dl-btn-ghost">Lihat karya</a>
            </div>
          </div>
          {/* Bingkai HP vertikal dengan tombol putar: menggambarkan format reels */}
          <div className="dl-hero-art" aria-hidden="true">
            <svg viewBox="0 0 320 300" width="100%" height="100%">
              <circle cx="70" cy="70" r="44" fill="#ffffff" opacity=".14" />
              <circle cx="262" cy="232" r="30" fill="#ffffff" opacity=".12" />
              <rect x="105" y="20" width="120" height="250" rx="22" fill="#2b1d17" />
              <rect x="114" y="34" width="102" height="222" rx="14" fill="#e9c9a6" />
              <circle cx="165" cy="140" r="28" fill="#2b1d17" opacity=".85" />
              <path d="M157 126l22 14-22 14z" fill="#e9c9a6" />
              <rect x="126" y="214" width="62" height="8" rx="4" fill="#2b1d17" opacity=".35" />
              <rect x="126" y="228" width="40" height="8" rx="4" fill="#2b1d17" opacity=".25" />
              <path d="M240 70c10-14 30-6 24 10-4 10-24 22-24 22s-20-12-24-22c-6-16 14-24 24-10z" fill="#ffffff" opacity=".7" />
            </svg>
          </div>
        </section>

        <section id="karya" className="dl-section" aria-labelledby="pf-karya">
          <h2 id="pf-karya">Karya terbaru</h2>
          <p className="dl-muted dl-note">Di website asli, setiap kotak berisi video reels asli yang bisa diputar.</p>
          <ul className="pf-works">
            {WORKS.map((w) => (
              <li key={w.t} className={`pf-work is-${w.c}`}>
                <span className="pf-play" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg></span>
                <span className="pf-work-t">{w.t}</span>
                <span className="pf-work-p">{w.p}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="dl-section" aria-labelledby="pf-paket">
          <h2 id="pf-paket">Paket</h2>
          <ul className="dl-prices">
            {PACKAGES.map((p) => (
              <li key={p.name} className="dl-price">
                <span className="dl-price-name">{p.name}</span>
                <span className="dl-price-val">{p.price}<small>{p.unit}</small></span>
                <span className="dl-price-note">{p.note}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="dl-section dl-area" aria-labelledby="pf-tentang">
          <div>
            <h2 id="pf-tentang">Tentang saya</h2>
            <p className="dl-muted">Saya mulai merekam pernikahan teman sendiri, lalu keterusan. Fokus saya momen yang sering terlewat: tangan ayah yang gemetar saat ijab kabul, tawa sahabat di belakang pelaminan, dan suasana dapur sebelum acara.</p>
          </div>
          <div className="pf-gear">
            <p className="pf-gear-t"><Icon name="video" size={20} /> Yang saya bawa di hari H</p>
            <ul>{GEAR.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
        </section>

        <section className="dl-section" aria-labelledby="pf-cara">
          <h2 id="pf-cara">Cara booking</h2>
          <ol className="dl-steps">
            {STEPS.map((s, i) => (
              <li key={s.t}><span className="dl-step-n" aria-hidden="true">{i + 1}</span><strong>{s.t}</strong><p>{s.d}</p></li>
            ))}
          </ol>
        </section>

        <section className="dl-section" aria-labelledby="pf-testi">
          <h2 id="pf-testi">Kata pasangan</h2>
          <div className="dl-map dl-slot">
            <span><Icon name="report" size={26} /></span>
            <p>Testimoni pasangan asli tampil di sini, lengkap dengan izin mereka.</p>
          </div>
        </section>

        <section className="dl-section" aria-labelledby="pf-faq">
          <h2 id="pf-faq">Pertanyaan yang sering ditanyakan</h2>
          <div className="dl-faq">{FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </section>

        <section className="dl-final">
          <h2>Tanggalmu masih kosong?</h2>
          <p>Tanggal di akhir pekan cepat penuh. Cek dulu sebelum terlambat.</p>
          <DemoCta className="dl-btn dl-btn-light">Cek tanggal lewat WhatsApp</DemoCta>
        </section>
        <p className="dl-foot">Gibran adalah tokoh fiktif untuk contoh.</p>
      </main>

      <DemoPack rateName="Portfolio" title="Mau website portfolio seperti ini?"
        lead="Satu alamat untuk menunjukkan karya, paket, dan cara booking. Cocok untuk content creator, fotografer, desainer, dan freelancer yang ingin terlihat lebih serius daripada sekadar link Instagram."
        extras={['Tampilan rapi di HP', 'Domain nama sendiri atas namamu', 'Revisi 2 kali']} />
      <DemoToast what="website portfolio wedding content creator" />
    </>
  );
}
