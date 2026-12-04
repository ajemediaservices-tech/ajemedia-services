import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import { DemoCta, DemoToast } from '@/components/DemoCta';
import { DemoPack, DemoRibbon } from '@/components/DemoShell';
import type { IconName } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Contoh Website Company Profile (Konsultan Kafe) | ajemedia services',
  description: 'Contoh website company profile buatan ajemedia services untuk perusahaan konsultan grup kafe fiktif: layanan, proyek, alur kerja, tim, dan form konsultasi.',
  alternates: { canonical: '/contoh/company-profile/' },
  robots: { index: false, follow: true },
};

/*
  Contoh paket Company Profile: "Takar & Co.", konsultan operasional grup kafe (fiktif).
  Palet hijau kopi + karamel. Paket aslinya 5 halaman; di contoh ini kelimanya digabung dalam satu halaman
  dengan menu lengket supaya mudah dilihat, dan ada catatan jujur soal itu.
*/
const NAV = [['beranda', 'Beranda'], ['layanan', 'Layanan'], ['proyek', 'Proyek'], ['tentang', 'Tentang'], ['kontak', 'Kontak']];
const SERVICES: { icon: IconName; t: string; d: string; dur: string }[] = [
  { icon: 'page', t: 'Konsep & menu engineering', d: 'Menyusun menu yang laku dan menguntungkan, dari resep standar sampai harga jual.', dur: '4 sampai 6 minggu' },
  { icon: 'cap', t: 'SOP & pelatihan tim', d: 'SOP barista, kitchen, dan kasir, lalu pelatihan langsung di outlet.', dur: '3 sampai 4 minggu' },
  { icon: 'store', t: 'Pembukaan cabang baru', d: 'Pendampingan dari pemilihan lokasi, layout bar, sampai soft opening.', dur: '2 sampai 3 bulan' },
  { icon: 'chart', t: 'Audit performa outlet', d: 'Membaca laporan penjualan dan biaya, lalu menyusun rencana perbaikan per cabang.', dur: '2 minggu' },
];
const PROJECTS = [
  { tag: 'Grup kafe 3 cabang · Semarang', t: 'Menyeragamkan rasa di semua cabang', d: 'Resep standar dan SOP barista disusun ulang, lalu tim dari ketiga cabang dilatih bersama.' },
  { tag: 'Kafe & roastery · Yogyakarta', t: 'Menu baru untuk pasar mahasiswa', d: 'Menu dirampingkan dan disusun ulang harganya supaya cocok untuk pengunjung yang datang berlama-lama.' },
  { tag: 'Brand kopi susu · Surabaya', t: 'Persiapan buka cabang kedua', d: 'Pendampingan layout bar, rekrutmen, dan pelatihan sebelum cabang kedua dibuka.' },
];
const STEPS = [
  { t: 'Diagnosis', d: 'Kunjungan outlet dan wawancara pemilik serta tim.' },
  { t: 'Rencana kerja', d: 'Prioritas, target, dan jadwal disepakati tertulis.' },
  { t: 'Pendampingan', d: 'Kami turun langsung ke outlet sampai sistemnya berjalan.' },
  { t: 'Evaluasi', d: 'Laporan akhir dan rekomendasi langkah berikutnya.' },
];
const TEAM = [
  { n: 'Andini', r: 'Lead Consultant', d: 'Menu, konsep, dan strategi bisnis' },
  { n: 'Bayu', r: 'Operations', d: 'SOP, layout bar, dan pembukaan cabang' },
  { n: 'Citra', r: 'Training', d: 'Pelatihan barista dan layanan pelanggan' },
];

export default function ContohCompanyProfile() {
  return (
    <>
      <DemoRibbon label="website company profile" />
      <main className="dl th-cafe" id="main">
        <header className="dl-top">
          <span className="dl-logo"><span className="dl-logo-mark" aria-hidden="true">T</span>Takar &amp; Co. <small>Cafe Consulting</small></span>
          <DemoCta className="dl-top-cta">Jadwalkan konsultasi</DemoCta>
        </header>
        <nav className="cp-nav" aria-label="Menu contoh">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <p className="dl-muted dl-note cp-note">Di paket Company Profile, kelima bagian ini menjadi 5 halaman terpisah. Di contoh ini digabung supaya mudah dilihat.</p>

        <section id="beranda" className="dl-hero">
          <div className="dl-hero-copy">
            <p className="dl-kicker">Konsultan operasional kafe</p>
            <h1>Kafe ramai itu bisa dirancang, bukan kebetulan.</h1>
            <p className="dl-lead">Kami membantu grup kafe menyusun menu, SOP, dan sistem operasional supaya setiap cabang punya kualitas yang sama.</p>
            <div className="dl-hero-actions">
              <DemoCta className="dl-btn">Jadwalkan konsultasi</DemoCta>
              <a href="#layanan" className="dl-btn-ghost">Lihat layanan</a>
            </div>
          </div>
          {/* Cangkir kopi + grafik naik: kafe yang dikelola dengan sistem */}
          <div className="dl-hero-art" aria-hidden="true">
            <svg viewBox="0 0 320 300" width="100%" height="100%">
              <rect x="40" y="40" width="240" height="150" rx="18" fill="#ffffff" opacity=".12" />
              <path d="M64 160l46-34 40 18 50-50 56 26" fill="none" stroke="#d39a4a" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="256" cy="120" r="9" fill="#d39a4a" />
              <path d="M96 196h120l-10 64a14 14 0 0 1-14 12h-72a14 14 0 0 1-14-12z" fill="#f6f1e7" />
              <path d="M216 212h14a18 18 0 0 1 0 36h-18" fill="none" stroke="#f6f1e7" strokeWidth="9" />
              <path d="M134 176c-8-10 8-14 0-26M160 176c-8-10 8-14 0-26M186 176c-8-10 8-14 0-26" fill="none" stroke="#f6f1e7" strokeWidth="5" strokeLinecap="round" opacity=".7" />
            </svg>
          </div>
        </section>

        <section id="layanan" className="dl-section" aria-labelledby="cp-layanan">
          <h2 id="cp-layanan">Layanan</h2>
          <ul className="cp-services">
            {SERVICES.map((s) => (
              <li key={s.t} className="cp-service">
                <span className="dl-perk-icon"><Icon name={s.icon} size={22} /></span>
                <strong>{s.t}</strong>
                <p>{s.d}</p>
                <span className="cp-dur">Durasi {s.dur}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="dl-section" aria-labelledby="cp-alur">
          <h2 id="cp-alur">Alur kerja</h2>
          <ol className="dl-steps">
            {STEPS.map((s, i) => <li key={s.t}><span className="dl-step-n" aria-hidden="true">{i + 1}</span><strong>{s.t}</strong><p>{s.d}</p></li>)}
          </ol>
        </section>

        <section id="proyek" className="dl-section" aria-labelledby="cp-proyek">
          <h2 id="cp-proyek">Proyek</h2>
          <ul className="cp-projects">
            {PROJECTS.map((p) => (
              <li key={p.t} className="cp-project">
                <span className="cp-tag">{p.tag}</span>
                <strong>{p.t}</strong>
                <p>{p.d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="tentang" className="dl-section dl-area" aria-labelledby="cp-tentang">
          <div>
            <h2 id="cp-tentang">Tentang kami</h2>
            <p className="dl-muted">Takar &amp; Co. berdiri dari pengalaman tim kami mengelola bar dan dapur kafe. Kami percaya kafe yang bertahan lama dibangun dari sistem yang rapi: resep yang terukur, tim yang terlatih, dan angka yang dibaca setiap minggu.</p>
            <dl className="dl-hours">
              <div><dt>Badan usaha</dt><dd>PT Takar Rasa Nusantara</dd></div>
              <div><dt>Kantor</dt><dd>Semarang, Jawa Tengah</dd></div>
            </dl>
          </div>
          <ul className="cp-team">
            {TEAM.map((m) => (
              <li key={m.n}><span className="cp-avatar" aria-hidden="true">{m.n[0]}</span><div><strong>{m.n}</strong><span className="cp-role">{m.r}</span><p>{m.d}</p></div></li>
            ))}
          </ul>
        </section>

        <section id="kontak" className="dl-section dl-area" aria-labelledby="cp-kontak">
          <form className="cp-form" aria-labelledby="cp-kontak">
            <h2 id="cp-kontak">Konsultasi awal</h2>
            <label>Nama<input name="nama" autoComplete="name" /></label>
            <label>Nama kafe atau grup<input name="kafe" /></label>
            <label>Jumlah cabang
              <select name="cabang" defaultValue="1"><option value="1">1 cabang</option><option value="2-3">2 sampai 3 cabang</option><option value="4+">4 cabang atau lebih</option></select>
            </label>
            <label>Yang ingin dibenahi<textarea name="kebutuhan" rows={3} /></label>
            <DemoCta type="submit" className="dl-btn">Kirim lewat WhatsApp</DemoCta>
          </form>
          <div className="dl-map" aria-label="Contoh tempat peta Google Maps">
            <span><Icon name="pin" size={28} /></span>
            <p>Peta Google Maps lokasi kantor tampil di sini</p>
          </div>
        </section>
        <p className="dl-foot">Takar &amp; Co., PT Takar Rasa Nusantara, tim, dan proyek di halaman ini fiktif untuk contoh.</p>
      </main>

      <DemoPack rateName="Company Profile" title="Mau company profile seperti ini?"
        lead="Website 5 halaman yang membuat calon klien yakin sebelum menghubungi: layanan yang jelas, proyek yang pernah dikerjakan, tim, legalitas, dan form konsultasi."
        extras={['Tampilan rapi di HP', 'Email & domain atas nama perusahaan', 'Revisi 2 kali']} />
      <DemoToast what="company profile konsultan kafe" />
    </>
  );
}
