import type { Metadata } from 'next';
import { DemoCta, DemoToast } from '@/components/DemoCta';
import { DemoPack, DemoRibbon } from '@/components/DemoShell';
import { DateCheck, MediaSlot, ShowreelPlayer } from '@/components/demo/McStage';

export const metadata: Metadata = {
  title: 'Contoh Website Portfolio MC / Pembawa Acara | ajemedia services',
  description: 'Contoh website portfolio buatan ajemedia services untuk MC fiktif: showreel, daftar acara, testimoni foto dan video, paket harga, dan cek tanggal lewat WhatsApp.',
  alternates: { canonical: '/contoh/mc/' },
  robots: { index: false, follow: true },
};

/*
  Contoh paket Portfolio untuk profesi MC / pembawa acara. Tokoh: "Nadia Larasati" (fiktif).

  Design Read: website portfolio untuk MC wedding & corporate, dibaca calon pengantin, WO/EO, dan HR,
  dengan bahasa visual panggung acara. Dial ENERGY 3 / RHYTHM 2 / MOTION 2.
  - Bagian atas menjual nilai diri MC: nama, apa yang membuatnya bisa dipercaya, dan suaranya (showreel).
  - Warna: biru-ungu gelap seperti panggung (hero), krem hangat untuk bagian yang dibaca, amber lampu sorot
    sebagai satu-satunya aksen. Merah kecil hanya untuk lampu ON AIR.
  - Huruf: Plus Jakarta Sans (huruf utama ajemedia), judul tebal 800 dengan skala ukuran tetap.
  - Testimoni berupa foto/video yang diunggah pemilik website. Di contoh ini slotnya kosong dan bisa dicoba
    diunggah dari perangkat pengunjung; kutipan tidak dikarang.
*/

const VALUES = [
  { h: 'Nama tidak salah sebut', d: 'Nama, gelar, dan urutan sambutan dicek bersama keluarga atau panitia sebelum acara.' },
  { h: 'Tiga bahasa', d: 'Indonesia, English, dan Jawa krama, berpindah sesuai tamu yang hadir.' },
  { h: 'Selesai tepat waktu', d: 'Rundown disusun bersama WO, tim sound, dan fotografer sejak gladi.' },
];

const EVENTS = [
  { cat: 'Wedding', kind: 'Wedding adat Jawa', venue: 'Gedung Pertemuan, Semarang', guests: '800 tamu', lang: 'Jawa krama' },
  { cat: 'Corporate', kind: 'Annual gathering', venue: 'Hotel, Semarang', guests: '350 karyawan', lang: 'Indonesia' },
  { cat: 'Corporate', kind: 'Product launching', venue: 'Mal, Semarang', guests: 'Terbuka untuk umum', lang: 'Indonesia, English' },
  { cat: 'Wedding', kind: 'Wedding internasional', venue: 'Resort, Ungaran', guests: '200 tamu', lang: 'English' },
  { cat: 'Keluarga', kind: 'Sweet seventeen', venue: 'Kafe, Semarang', guests: '120 tamu', lang: 'Indonesia' },
  { cat: 'Corporate', kind: 'Seminar nasional', venue: 'Kampus, Semarang', guests: '500 peserta', lang: 'Indonesia' },
];

const TESTIMONIALS = [
  { event: 'Wedding adat Jawa', who: 'Pengantin' },
  { event: 'Annual gathering', who: 'Panitia HR' },
  { event: 'Sweet seventeen', who: 'Orang tua' },
];

const PACKAGES = [
  { name: 'Akad', dur: 'Sampai 2 jam', price: 'Rp1.500.000', inc: ['Briefing keluarga', 'Susunan acara akad', 'Koordinasi dengan fotografer'] },
  { name: 'Resepsi', dur: 'Sampai 3 jam', price: 'Rp2.500.000', inc: ['Technical meeting', 'Gladi di venue', 'Rundown resepsi'] },
  { name: 'Akad + resepsi', dur: 'Satu hari, venue sama', price: 'Rp3.500.000', inc: ['Semua isi paket akad dan resepsi', 'Satu briefing untuk dua acara', 'Gladi di venue'] },
  { name: 'Corporate', dur: 'Setengah hari', price: 'Rp3.000.000', inc: ['Rundown bersama panitia', 'Cek teknis dan gladi', 'Indonesia atau English'] },
];

export default function ContohMc() {
  return (
    <>
      <DemoRibbon label="website portfolio MC" />
      <main className="mc" id="main">
        {/* ---------- Panggung (hero): nilai diri MC ---------- */}
        <section className="mc-stage" aria-labelledby="mc-title">
          <header className="mc-top">
            <span className="mc-name">Nadia Larasati</span>
            <nav aria-label="Menu contoh">
              <a href="#acara">Acara</a><a href="#testimoni">Testimoni</a><a href="#paket-mc">Paket</a><a href="#booking">Booking</a>
            </nav>
            <DemoCta className="mc-top-cta">Cek tanggal</DemoCta>
          </header>

          <div className="mc-hero">
            <div className="mc-hero-copy">
              <p className="mc-role">MC wedding &amp; corporate · Semarang</p>
              <h1 id="mc-title">Nadia Larasati</h1>
              <p className="mc-lead">Membawakan acara dengan tenang, menyebut setiap nama dengan benar, dan menutupnya tepat waktu.</p>
              <div className="mc-hero-actions">
                <a href="#booking" className="mc-btn">Cek tanggal acara</a>
                <a href="#testimoni" className="mc-btn-ghost">Lihat testimoni</a>
              </div>
            </div>
            <ShowreelPlayer />
          </div>

          <ol className="mc-values">
            {VALUES.map((v, i) => (
              <li key={v.h}>
                <span aria-hidden="true">0{i + 1}</span>
                <h2>{v.h}</h2>
                <p>{v.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Acara yang pernah dibawakan ---------- */}
        <section id="acara" className="mc-sec" aria-labelledby="mc-jejak">
          <div className="mc-head">
            <h2 id="mc-jejak">Jejak acara</h2>
            <p>Di website asli, setiap kartu memakai foto dari acara tersebut.</p>
          </div>
          <ul className="mc-events" aria-label="Daftar acara">
            {EVENTS.map((e, i) => (
              <li key={e.kind} className="mc-event">
                <div className="mc-event-media">
                  <span className="mc-chip">{e.cat}</span>
                  <span className="mc-event-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mc-event-ph">[Foto acara]</span>
                </div>
                <div className="mc-event-body">
                  <h3>{e.kind}</h3>
                  <p>{e.venue}</p>
                  <ul className="mc-event-meta">
                    <li>{e.guests}</li>
                    <li>{e.lang}</li>
                  </ul>
                </div>
              </li>
            ))}
          </ul>
          <p className="mc-slot">Logo WO, EO, venue, dan perusahaan yang pernah bekerja sama tampil di sini, dengan izin mereka.</p>
        </section>

        {/* ---------- Testimoni foto / video ---------- */}
        <section id="testimoni" className="mc-sec" aria-labelledby="mc-testi">
          <div className="mc-head">
            <h2 id="mc-testi">Testimoni</h2>
            <p>Nadia mengunggah foto atau video dari tiap acara lewat halaman admin. Coba unggah dari HP-mu untuk melihat tampilannya; file hanya tampil di perangkatmu.</p>
          </div>
          <ul className="mc-testis">
            {TESTIMONIALS.map((t) => (
              <li key={t.event} className="mc-testi">
                <MediaSlot label={t.event} />
                <div className="mc-testi-body">
                  <p className="mc-testi-quote">[Kutipan asli dari klien, dengan izin]</p>
                  <p className="mc-testi-who"><strong>[Nama klien]</strong> {t.who} · {t.event}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Paket ---------- */}
        <section id="paket-mc" className="mc-sec" aria-labelledby="mc-paket">
          <div className="mc-head">
            <h2 id="mc-paket">Paket</h2>
            <p>Harga mulai, area Semarang. Luar kota ditambah transport dan akomodasi.</p>
          </div>
          <ul className="mc-packs">
            {PACKAGES.map((p) => (
              <li key={p.name} className="mc-pack">
                <p className="mc-pack-dur">{p.dur}</p>
                <h3>{p.name}</h3>
                <p className="mc-pack-price">{p.price}</p>
                <ul>{p.inc.map((x) => <li key={x}>{x}</li>)}</ul>
                <a href="#booking" className="mc-pack-cta">Cek tanggal</a>
              </li>
            ))}
          </ul>
          <div className="mc-addon">
            <div><strong>Bilingual</strong><span>Tambahan untuk acara dua bahasa</span></div>
            <b>+ Rp1.000.000</b>
          </div>
          <p className="mc-note">Semua paket sudah termasuk technical meeting dan penyusunan rundown. Lembur dihitung per jam setelah durasi paket.</p>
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

        <footer className="mc-end">
          <p>Nadia Larasati · MC &amp; pembawa acara</p>
          <p className="mc-end-small">@nadia.onstage · tokoh fiktif untuk contoh</p>
        </footer>
      </main>

      <DemoPack rateName="Portfolio" title="Mau website portfolio MC seperti ini?"
        lead="Satu alamat untuk menunjukkan suara, acara yang pernah dibawakan, testimoni foto dan video, paket, dan tanggal kosong. Untuk MC, pembawa acara, penyiar, dan voice over yang ingin terlihat lebih profesional daripada sekadar highlight Instagram."
        extras={['Showreel dan audio dari video asli', 'Unggah foto dan video testimoni sendiri lewat admin', 'Form cek tanggal langsung ke WhatsApp', 'Domain nama sendiri atas namamu']} />
      <DemoToast what="website portfolio MC" />
    </>
  );
}
