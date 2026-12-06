import type { Metadata } from 'next';
import '@fontsource/bricolage-grotesque/500.css';
import '@fontsource/bricolage-grotesque/700.css';
import '@fontsource/bricolage-grotesque/800.css';
import { DemoCta, DemoToast } from '@/components/DemoCta';
import { DemoPack, DemoRibbon } from '@/components/DemoShell';
import { DateCheck, ShowreelPlayer, VoiceSamples } from '@/components/demo/McStage';

export const metadata: Metadata = {
  title: 'Contoh Website Portfolio MC / Pembawa Acara | ajemedia services',
  description: 'Contoh website portfolio buatan ajemedia services untuk MC fiktif: showreel, contoh gaya membawakan tiga bahasa, rundown hari H, paket, dan cek tanggal lewat WhatsApp.',
  alternates: { canonical: '/contoh/mc/' },
  robots: { index: false, follow: true },
};

/*
  Contoh paket Portfolio untuk profesi MC / pembawa acara. Tokoh: "Nadia Larasati" (fiktif).

  Design Read: website portfolio untuk MC wedding & corporate, dibaca calon pengantin, WO/EO, dan HR,
  dengan bahasa visual panggung acara. Dial ENERGY 3 / RHYTHM 3 / MOTION 2.
  - Warna: biru-ungu gelap seperti panggung saat lampu dimatikan (hanya di hero & rundown), krem hangat
    untuk bagian yang dibaca, amber seperti lampu sorot sebagai satu-satunya aksen. Merah kecil hanya untuk lampu ON AIR.
  - Huruf: Bricolage Grotesque, tebal dan ramah seperti poster acara, cocok untuk profesi yang suaranya "besar".
  - Motif: gelombang suara (showreel, garis pemisah) karena yang dijual MC adalah suara dan cara bicara.
  - Motion hanya di tiga tempat: gelombang saat showreel diputar, kalimat contoh yang berganti,
    dan garis rundown yang terisi saat di-scroll. Semua berhenti dengan prefers-reduced-motion.
  - Testimoni dan logo klien sengaja dibiarkan sebagai slot berlabel, tidak diisi kutipan karangan.
*/

const RUNDOWN = [
  { t: '06.30', h: 'Tiba di venue', d: 'Cek mikrofon, posisi podium, dan urutan lagu bersama tim sound.' },
  { t: '07.15', h: 'Briefing keluarga', d: 'Memastikan nama yang dibacakan, gelar, dan urutan sambutan sudah benar.' },
  { t: '08.00', h: 'Akad nikah', d: 'Membuka acara, mengatur jeda doa, dan memberi aba-aba untuk fotografer.' },
  { t: '11.00', h: 'Resepsi', d: 'Kirab pengantin, sambutan, hiburan, dan sesi foto keluarga sesuai giliran.' },
  { t: '13.00', h: 'Penutupan', d: 'Menutup tepat waktu supaya venue bisa dipakai acara berikutnya.' },
];

const EVENTS = [
  { kind: 'Wedding adat Jawa', venue: 'Gedung Pertemuan, Semarang', guests: '800 tamu', lang: 'Jawa krama' },
  { kind: 'Annual gathering', venue: 'Hotel, Semarang', guests: '350 karyawan', lang: 'Indonesia' },
  { kind: 'Product launching', venue: 'Mal, Semarang', guests: 'Terbuka untuk umum', lang: 'Indonesia, English' },
  { kind: 'Wedding internasional', venue: 'Resort, Ungaran', guests: '200 tamu', lang: 'English' },
  { kind: 'Sweet seventeen', venue: 'Kafe, Semarang', guests: '120 tamu', lang: 'Indonesia' },
  { kind: 'Seminar nasional', venue: 'Kampus, Semarang', guests: '500 peserta', lang: 'Indonesia' },
];

const PACKAGES = [
  { name: 'Akad saja', inc: 'Sampai 2 jam, termasuk briefing keluarga', price: 'Rp1.500.000' },
  { name: 'Resepsi', inc: 'Sampai 3 jam, termasuk technical meeting dan gladi', price: 'Rp2.500.000' },
  { name: 'Akad + resepsi', inc: 'Satu hari penuh di venue yang sama', price: 'Rp3.500.000' },
  { name: 'Corporate', inc: 'Setengah hari, rundown disusun bersama panitia', price: 'Rp3.000.000' },
  { name: 'Bilingual', inc: 'Tambahan untuk acara dua bahasa', price: '+ Rp1.000.000' },
];

export default function ContohMc() {
  return (
    <>
      <DemoRibbon label="website portfolio MC" />
      <main className="mc" id="main">
        {/* ---------- Panggung (hero) ---------- */}
        <section className="mc-stage" aria-labelledby="mc-title">
          <header className="mc-top">
            <span className="mc-name">Nadia Larasati</span>
            <nav aria-label="Menu contoh">
              <a href="#gaya">Gaya</a><a href="#hari-h">Hari H</a><a href="#paket-mc">Paket</a><a href="#booking">Booking</a>
            </nav>
            <DemoCta className="mc-top-cta">Cek tanggal</DemoCta>
          </header>

          <div className="mc-hero">
            <div className="mc-hero-copy">
              <p className="mc-role">MC wedding &amp; corporate, Semarang</p>
              <h1 id="mc-title">Acara berjalan tepat waktu, <span>tamu tetap merasa disambut.</span></h1>
              <p className="mc-lead">Membawakan akad, resepsi, gathering, dan launching dalam bahasa Indonesia, English, dan Jawa krama. Rundown dijaga dari briefing pagi sampai penutupan.</p>
              <div className="mc-hero-actions">
                <a href="#booking" className="mc-btn">Cek tanggal acara</a>
                <a href="#gaya" className="mc-btn-ghost">Dengar gaya membawakan</a>
              </div>
            </div>
            <ShowreelPlayer />
          </div>

          <dl className="mc-facts">
            <div><dt>Bahasa</dt><dd>Indonesia · English · Jawa krama</dd></div>
            <div><dt>Acara</dt><dd>Wedding, corporate, keluarga</dd></div>
            <div><dt>Wilayah</dt><dd>Semarang dan Jawa Tengah</dd></div>
          </dl>
        </section>

        {/* ---------- Gaya membawakan ---------- */}
        <section id="gaya" className="mc-sec" aria-labelledby="mc-gaya">
          <div className="mc-head">
            <h2 id="mc-gaya">Satu MC, tiga suasana</h2>
            <p>Pilih jenis acara dan bahasanya. Di website asli, setiap contoh bisa disertai potongan audio.</p>
          </div>
          <VoiceSamples />
        </section>

        {/* ---------- Rundown hari H (garis terisi saat di-scroll) ---------- */}
        <section id="hari-h" className="mc-run" aria-labelledby="mc-run">
          <div className="mc-run-in">
            <div className="mc-run-head">
              <h2 id="mc-run">Yang dikerjakan di hari H</h2>
              <p>Contoh rundown wedding akad dan resepsi. Pekerjaan MC dimulai jauh sebelum mikrofon menyala.</p>
            </div>
            <ol className="mc-timeline">
              {RUNDOWN.map((r) => (
                <li key={r.t}>
                  <time>{r.t}</time>
                  <div><h3>{r.h}</h3><p>{r.d}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Jejak acara: tiket ---------- */}
        <section className="mc-sec" aria-labelledby="mc-jejak">
          <div className="mc-head">
            <h2 id="mc-jejak">Jejak acara</h2>
            <p>Di website asli, setiap tiket membuka foto dan klip dari acara tersebut.</p>
          </div>
          <ul className="mc-tickets">
            {EVENTS.map((e, i) => (
              <li key={e.kind} className="mc-ticket">
                <span className="mc-ticket-no">No. {String(i + 1).padStart(3, '0')}</span>
                <h3>{e.kind}</h3>
                <p>{e.venue}</p>
                <dl>
                  <div><dt>Tamu</dt><dd>{e.guests}</dd></div>
                  <div><dt>Bahasa</dt><dd>{e.lang}</dd></div>
                </dl>
              </li>
            ))}
          </ul>
          <p className="mc-slot">Logo WO, EO, venue, dan perusahaan yang pernah bekerja sama tampil di sini, dengan izin mereka.</p>
        </section>

        {/* ---------- Paket ---------- */}
        <section id="paket-mc" className="mc-sec" aria-labelledby="mc-paket">
          <div className="mc-head">
            <h2 id="mc-paket">Paket</h2>
            <p>Harga mulai, area Semarang. Luar kota ditambah transport dan akomodasi.</p>
          </div>
          <ol className="mc-packs">
            {PACKAGES.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.inc}</p>
                <span>{p.price}</span>
              </li>
            ))}
          </ol>
          <p className="mc-note">Sudah termasuk technical meeting, penyusunan rundown, dan gladi. Lembur dihitung per jam setelah durasi paket.</p>
        </section>

        {/* ---------- Booking ---------- */}
        <section id="booking" className="mc-sec mc-booking" aria-labelledby="mc-book">
          <div className="mc-book-copy">
            <h2 id="mc-book">Cek tanggal</h2>
            <ol className="mc-steps">
              <li><b>01</b> Kirim tanggal dan jenis acara lewat WhatsApp.</li>
              <li><b>02</b> DP 30% untuk mengunci tanggal.</li>
              <li><b>03</b> Technical meeting dengan keluarga atau panitia, H-7.</li>
              <li><b>04</b> Gladi di venue, lalu hari H.</li>
            </ol>
            <div className="mc-press">
              <p><strong>Untuk WO, EO, dan venue</strong> Profil PDF berisi foto, daftar acara, paket, dan rider teknis.</p>
              <DemoCta className="mc-btn-ghost dark">Unduh profil PDF</DemoCta>
            </div>
          </div>
          <DateCheck />
        </section>

        <section className="mc-sec" aria-label="Testimoni">
          <p className="mc-slot is-wide">Kata pengantin, panitia, dan HR yang pernah bekerja dengan Nadia tampil di sini, lengkap dengan nama asli dan izin mereka.</p>
        </section>

        <footer className="mc-end">
          <p>Nadia Larasati · MC &amp; pembawa acara</p>
          <p className="mc-end-small">@nadia.onstage · tokoh fiktif untuk contoh</p>
        </footer>
      </main>

      <DemoPack rateName="Portfolio" title="Mau website portfolio MC seperti ini?"
        lead="Satu alamat untuk menunjukkan suara, gaya membawakan, paket, dan tanggal kosong. Untuk MC, pembawa acara, penyiar, dan voice over yang ingin terlihat lebih profesional daripada sekadar highlight Instagram."
        extras={['Showreel dan audio dari video asli', 'Form cek tanggal langsung ke WhatsApp', 'Domain nama sendiri atas namamu', 'Revisi 2 kali']} />
      <DemoToast what="website portfolio MC" />
    </>
  );
}
