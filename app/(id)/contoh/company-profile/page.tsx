import type { Metadata } from 'next';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/700.css';
import { DemoCta, DemoToast } from '@/components/DemoCta';
import { DemoPack, DemoRibbon } from '@/components/DemoShell';

export const metadata: Metadata = {
  title: 'Contoh Website Company Profile (Konsultan Kafe) | ajemedia services',
  description: 'Contoh website company profile buatan ajemedia services untuk perusahaan konsultan grup kafe fiktif: layanan, pendekatan, proyek, tim, dan form konsultasi.',
  alternates: { canonical: '/contoh/company-profile/' },
  robots: { index: false, follow: true },
};

/*
  Contoh paket Company Profile: "Takar & Co.", konsultan operasional grup kafe (fiktif).
  Arah desain: profil firma konsultan. Serif Fraunces untuk judul memberi kesan matang, layanan ditulis
  sebagai daftar bernomor bergaris (bukan kartu), proyek sebagai baris studi kasus, dan ilustrasi utamanya
  denah bar kafe, karena merancang alur kerja bar memang pekerjaan mereka.
*/
const NAV = [['beranda', 'Beranda'], ['layanan', 'Layanan'], ['proyek', 'Proyek'], ['tentang', 'Tentang'], ['kontak', 'Kontak']];
const SERVICES = [
  { t: 'Konsep & menu engineering', d: 'Menyusun menu yang laku dan menguntungkan, dari resep standar sampai harga jual.', dur: '4 sampai 6 minggu' },
  { t: 'SOP & pelatihan tim', d: 'SOP barista, dapur, dan kasir, lalu pelatihan langsung di outlet.', dur: '3 sampai 4 minggu' },
  { t: 'Pembukaan cabang baru', d: 'Pendampingan dari pemilihan lokasi, layout bar, sampai soft opening.', dur: '2 sampai 3 bulan' },
  { t: 'Audit performa outlet', d: 'Membaca laporan penjualan dan biaya, lalu menyusun rencana perbaikan per cabang.', dur: '2 minggu' },
];
const PHASES = [
  { w: 'Minggu 1', t: 'Diagnosis', d: 'Kunjungan outlet, wawancara pemilik dan tim.' },
  { w: 'Minggu 2', t: 'Rencana kerja', d: 'Prioritas dan target disepakati tertulis.' },
  { w: 'Minggu 3 dst.', t: 'Pendampingan', d: 'Kami di outlet sampai sistemnya berjalan.' },
  { w: 'Akhir', t: 'Evaluasi', d: 'Laporan dan langkah berikutnya.' },
];
const CASES = [
  { who: 'Grup kafe, 3 cabang', city: 'Semarang', dur: '8 minggu', prob: 'Rasa minuman berbeda di tiap cabang.', did: 'Resep standar ditulis ulang dengan takaran gram, SOP barista disusun, tim tiga cabang dilatih bersama.' },
  { who: 'Kafe & roastery', city: 'Yogyakarta', dur: '5 minggu', prob: 'Menu terlalu banyak dan sulit dikerjakan saat ramai.', did: 'Menu dirampingkan, harga disusun ulang, dan bahan baku disatukan supaya stok lebih sederhana.' },
  { who: 'Brand kopi susu', city: 'Surabaya', dur: '10 minggu', prob: 'Akan membuka cabang kedua tanpa sistem tertulis.', did: 'Layout bar, alur rekrutmen, dan buku SOP disiapkan sebelum cabang kedua dibuka.' },
];
const TEAM = [
  { n: 'Andini Prameswari', r: 'Lead Consultant', d: 'Menu, konsep, strategi bisnis' },
  { n: 'Bayu Nugroho', r: 'Operations', d: 'SOP, layout bar, pembukaan cabang' },
  { n: 'Citra Lestari', r: 'Training', d: 'Pelatihan barista & layanan' },
];

export default function ContohCompanyProfile() {
  return (
    <>
      <DemoRibbon label="website company profile" />
      <main className="tk" id="main">
        <div className="tk-util"><span>halo@takarco.id</span><span>Senin sampai Jumat, 09.00 sampai 17.00</span></div>
        <header className="tk-top">
          <span className="tk-logo">Takar<i>&amp;</i>Co.</span>
          <nav aria-label="Menu contoh">{NAV.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>
          <DemoCta className="tk-btn">Konsultasi</DemoCta>
        </header>
        <p className="tk-note">Di paket Company Profile, kelima menu ini menjadi 5 halaman terpisah. Di contoh ini digabung supaya mudah dilihat.</p>

        <section id="beranda" className="tk-hero">
          <div>
            <p className="tk-eyebrow">Konsultan operasional kafe</p>
            <h1>Kafe ramai itu bisa dirancang, bukan kebetulan.</h1>
            <p className="tk-lead">Kami membantu pemilik grup kafe menyusun menu, SOP, dan sistem kerja, supaya rasa dan layanan di setiap cabang sama baiknya.</p>
            <div className="tk-actions">
              <DemoCta className="tk-btn">Jadwalkan konsultasi</DemoCta>
              <a href="#proyek" className="tk-textlink">Lihat proyek kami</a>
            </div>
          </div>
          {/* Denah bar kafe (garis): pekerjaan inti mereka adalah merancang alur kerja bar */}
          <figure className="tk-plan">
            <svg viewBox="0 0 360 260" width="100%" height="100%" role="img" aria-label="Ilustrasi denah bar kafe">
              <rect x="10" y="10" width="340" height="240" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M10 70h210v40H60v140" fill="none" stroke="currentColor" strokeWidth="2" />
              <rect x="30" y="24" width="40" height="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <rect x="84" y="24" width="56" height="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <rect x="154" y="24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="270" cy="60" r="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="300" cy="140" r="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="200" cy="190" r="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="290" cy="215" r="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M50 40 C 110 46, 150 46, 170 40" fill="none" stroke="#b9772f" strokeWidth="2" strokeDasharray="5 5" />
              <path d="M120 54 V 90" fill="none" stroke="#b9772f" strokeWidth="2" strokeDasharray="5 5" />
              <text x="30" y="68" fontSize="10" fill="currentColor">mesin</text>
              <text x="88" y="68" fontSize="10" fill="currentColor">penyajian</text>
              <text x="150" y="68" fontSize="10" fill="currentColor">kasir</text>
              <text x="230" y="244" fontSize="10" fill="currentColor">area duduk</text>
            </svg>
            <figcaption>Alur kerja barista dirancang supaya langkahnya sependek mungkin saat jam ramai.</figcaption>
          </figure>
        </section>

        <section id="layanan" className="tk-sec" aria-labelledby="tk-lay">
          <h2 id="tk-lay">Layanan</h2>
          <ol className="tk-services">
            {SERVICES.map((s, i) => (
              <li key={s.t}>
                <span className="tk-num">{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{s.t}</h3><p>{s.d}</p></div>
                <span className="tk-dur">{s.dur}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="tk-sec tk-phases" aria-labelledby="tk-pend">
          <h2 id="tk-pend">Pendekatan</h2>
          <ol>
            {PHASES.map((p) => <li key={p.t}><span>{p.w}</span><b>{p.t}</b><p>{p.d}</p></li>)}
          </ol>
        </section>

        <section id="proyek" className="tk-sec" aria-labelledby="tk-proy">
          <h2 id="tk-proy">Proyek</h2>
          <div className="tk-cases">
            {CASES.map((c) => (
              <article key={c.who}>
                <dl className="tk-case-meta">
                  <div><dt>Klien</dt><dd>{c.who}</dd></div>
                  <div><dt>Kota</dt><dd>{c.city}</dd></div>
                  <div><dt>Durasi</dt><dd>{c.dur}</dd></div>
                </dl>
                <div className="tk-case-body">
                  <p className="tk-prob">{c.prob}</p>
                  <p>{c.did}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="tentang" className="tk-sec tk-about" aria-labelledby="tk-ttg">
          <div>
            <h2 id="tk-ttg">Tentang kami</h2>
            <p>Takar &amp; Co. didirikan oleh orang-orang yang pernah mengelola bar dan dapur kafe sendiri. Kami percaya kafe yang bertahan lama dibangun dari takaran yang terukur, tim yang terlatih, dan angka yang dibaca setiap minggu.</p>
            <p className="tk-legal">PT Takar Rasa Nusantara · Semarang, Jawa Tengah</p>
          </div>
          <ul className="tk-team">
            {TEAM.map((m) => <li key={m.n}><b>{m.n}</b><span>{m.r}</span><small>{m.d}</small></li>)}
          </ul>
        </section>

        <section id="kontak" className="tk-sec tk-contact" aria-labelledby="tk-kon">
          <div>
            <h2 id="tk-kon">Mulai dari satu percakapan</h2>
            <p>Ceritakan kondisi kafemu. Konsultasi awal 30 menit tanpa biaya, lewat Zoom atau datang ke kantor kami.</p>
            <address>Jl. Contoh Raya No. 8, Semarang<br />halo@takarco.id</address>
          </div>
          <form className="tk-form" aria-labelledby="tk-kon">
            <label>Nama<input name="nama" autoComplete="name" /></label>
            <label>Nama kafe atau grup<input name="kafe" /></label>
            <label>Jumlah cabang<select name="cabang" defaultValue="1"><option value="1">1 cabang</option><option value="2-3">2 sampai 3 cabang</option><option value="4+">4 cabang atau lebih</option></select></label>
            <label>Yang ingin dibenahi<textarea name="kebutuhan" rows={3} /></label>
            <DemoCta type="submit" className="tk-btn">Kirim</DemoCta>
          </form>
        </section>
        <p className="tk-foot">Takar &amp; Co., PT Takar Rasa Nusantara, tim, dan proyek di halaman ini fiktif untuk contoh.</p>
      </main>

      <DemoPack rateName="Company Profile" title="Mau company profile seperti ini?"
        lead="Website 5 halaman yang membuat calon klien yakin sebelum menghubungi: layanan yang jelas, proyek yang pernah dikerjakan, tim, legalitas, dan form konsultasi."
        extras={['Desain mengikuti karakter perusahaanmu', 'Email & domain atas nama perusahaan', 'Revisi 2 kali']} />
      <DemoToast what="company profile konsultan kafe" />
    </>
  );
}
