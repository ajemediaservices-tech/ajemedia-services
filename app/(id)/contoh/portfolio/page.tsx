import type { Metadata } from 'next';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/cormorant-garamond/600.css';
import { DemoCta, DemoToast } from '@/components/DemoCta';
import { DemoPack, DemoRibbon } from '@/components/DemoShell';

export const metadata: Metadata = {
  title: 'Contoh Website Portfolio (Wedding Content Creator) | ajemedia services',
  description: 'Contoh website portfolio buatan ajemedia services untuk wedding content creator fiktif: karya, paket, cara booking, dan cek tanggal lewat WhatsApp.',
  alternates: { canonical: '/contoh/portfolio/' },
  robots: { index: false, follow: true },
};

/*
  Contoh paket Portfolio: "Gibran", wedding content creator (fiktif).
  Arah desain: editorial majalah pernikahan. Serif Cormorant untuk judul karena dekat dengan undangan cetak,
  ruang kosong yang lega, garis tipis sebagai pemisah, dan karya disusun asimetris seperti spread majalah.
  Kotak karya adalah tempat video asli (berlabel), testimoni dibiarkan kosong tanpa kutipan karangan.
*/
const WORKS = [
  { n: '01', t: 'Akad di rumah', p: 'Ungaran', big: true },
  { n: '02', t: 'Resepsi taman', p: 'Bandungan' },
  { n: '03', t: 'Same-day edit', p: 'Semarang' },
  { n: '04', t: 'Lamaran', p: 'Salatiga' },
  { n: '05', t: 'Prewedding pantai', p: 'Jepara' },
];
const PACKAGES = [
  { name: 'Reels Akad', inc: '1 reels 60 detik, 20 foto HP, liputan sampai sesi foto keluarga', price: 'Rp1.500.000' },
  { name: 'Full Day', inc: 'Akad dan resepsi, 3 reels, story live selama acara', price: 'Rp3.000.000' },
  { name: 'Same-day Edit', inc: 'Tambahan: 1 reels jadi sebelum acara selesai', price: '+ Rp750.000' },
  { name: 'Prewedding', inc: '1 lokasi, 2 reels, konsep dibahas bersama', price: 'Rp1.200.000' },
];

export default function ContohPortfolio() {
  return (
    <>
      <DemoRibbon label="website portfolio" />
      <main className="pw" id="main">
        <header className="pw-top">
          <span className="pw-name">Gibran</span>
          <nav aria-label="Menu contoh">
            <a href="#karya">Karya</a><a href="#harga">Paket</a><a href="#booking">Booking</a>
          </nav>
          <DemoCta className="pw-link">Cek tanggal</DemoCta>
        </header>

        <section className="pw-hero">
          <h1>Saya merekam hari bahagiamu, <em>lalu menyuntingnya</em> sebelum tamu pulang.</h1>
          <dl className="pw-meta">
            <div><dt>Profesi</dt><dd>Wedding content creator</dd></div>
            <div><dt>Wilayah</dt><dd>Semarang dan sekitarnya</dd></div>
            <div><dt>Acara</dt><dd>Akad, resepsi, lamaran, prewedding</dd></div>
            <div><dt>Jadwal</dt><dd>Booking 2027 sudah dibuka</dd></div>
          </dl>
        </section>

        <section id="karya" className="pw-works" aria-labelledby="pw-karya">
          <div className="pw-head"><h2 id="pw-karya">Karya</h2><p>Di website asli, setiap bingkai berisi video reels asli yang bisa diputar.</p></div>
          <ul>
            {WORKS.map((w) => (
              <li key={w.n} className={w.big ? 'is-big' : undefined}>
                <div className="pw-frame">
                  <span className="pw-play" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg></span>
                </div>
                <p className="pw-cap"><span>{w.n}</span> {w.t}, <i>{w.p}</i></p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pw-quote">
          <p>Yang saya kejar bukan pose terbaik, tapi momen yang sering terlewat: tangan ayah yang gemetar saat ijab kabul, tawa sahabat di belakang pelaminan.</p>
          <span>Gibran</span>
        </section>

        <section id="harga" className="pw-pack" aria-labelledby="pw-paketh">
          <div className="pw-head"><h2 id="pw-paketh">Paket</h2><p>Harga per acara, area Semarang. Luar kota ada tambahan transport.</p></div>
          <ol>
            {PACKAGES.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.inc}</p>
                <span>{p.price}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="booking" className="pw-book" aria-labelledby="pw-bookh">
          <h2 id="pw-bookh">Booking</h2>
          <p className="pw-steps">
            <span><b>01</b> Cek tanggal lewat WhatsApp.</span>
            <span><b>02</b> DP 30% untuk mengunci tanggal.</span>
            <span><b>03</b> Briefing konsep dan lagu.</span>
            <span><b>04</b> Hari H, hasil dikirim lewat Google Drive.</span>
          </p>
          <div className="pw-slot">Kata pasangan yang pernah saya rekam tampil di sini, dengan izin mereka.</div>
        </section>

        <section className="pw-end">
          <p className="pw-end-k">Tanggalmu masih kosong?</p>
          <DemoCta className="pw-end-cta">Cek di WhatsApp</DemoCta>
          <p className="pw-foot">@gibran.weddingstories · tokoh fiktif untuk contoh</p>
        </section>
      </main>

      <DemoPack rateName="Portfolio" title="Mau website portfolio seperti ini?"
        lead="Satu alamat untuk menunjukkan karya, paket, dan cara booking. Untuk content creator, fotografer, desainer, dan freelancer yang ingin terlihat lebih serius daripada sekadar link Instagram."
        extras={['Desain mengikuti gaya karyamu', 'Domain nama sendiri atas namamu', 'Revisi 2 kali']} />
      <DemoToast what="website portfolio wedding content creator" />
    </>
  );
}
