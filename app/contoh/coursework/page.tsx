import type { Metadata } from 'next';
import { DemoCta, DemoToast } from '@/components/DemoCta';
import { DemoPack, DemoRibbon } from '@/components/DemoShell';
import IotDashboard from '@/components/demo/IotDashboard';
import StackTabs from '@/components/demo/StackTabs';

export const metadata: Metadata = {
  title: 'Contoh Website Tugas Kuliah (Coursework) | ajemedia services',
  description: 'Contoh website tugas kuliah buatan ajemedia services: dashboard IoT monitoring suhu ruang kelas, plus pilihan HTML & CSS, Python, React JS, Java, dan IoT dengan source code dan penjelasan alur kode.',
  alternates: { canonical: '/contoh/coursework/' },
  robots: { index: false, follow: true },
};

/*
  Contoh paket Coursework: tugas besar mata kuliah IoT (kelompok & kampus fiktif).
  Palet biru gelap + biru langit ala dashboard teknik. Bagian kedua menjelaskan teknologi lain yang bisa dipilih.
*/
const FEATURES = [
  { t: 'Baca sensor', d: 'ESP32 membaca suhu dan kelembapan dari sensor DHT22 setiap 3 detik.' },
  { t: 'Kirim ke dashboard', d: 'Data dikirim lewat Wi-Fi dan tampil langsung di halaman web.' },
  { t: 'Kipas otomatis', d: 'Relay menyalakan kipas saat suhu melewati 29°C.' },
  { t: 'Riwayat data', d: 'Grafik suhu untuk melihat perubahan dalam satu menit terakhir.' },
];

export default function ContohCoursework() {
  return (
    <>
      <DemoRibbon label="website tugas kuliah" />
      <main className="dl th-course" id="main">
        <header className="dl-top">
          <span className="dl-logo"><span className="dl-logo-mark is-mono" aria-hidden="true">{'</>'}</span>SmartRoom <small>Tugas Besar IoT · Kelompok 4</small></span>
          <a href="#teknologi" className="dl-top-cta">Teknologi lain</a>
        </header>

        <section className="dl-hero ck-hero">
          <div className="dl-hero-copy">
            <p className="dl-kicker">Tugas besar mata kuliah Internet of Things</p>
            <h1>SmartRoom: monitoring suhu ruang kelas.</h1>
            <p className="dl-lead">Sensor di ruang kelas mengirim suhu dan kelembapan ke dashboard web, lalu menyalakan kipas otomatis saat ruangan terlalu panas.</p>
            <ul className="dl-chips"><li>ESP32</li><li>Sensor DHT22</li><li>HTML, CSS, JavaScript</li></ul>
          </div>
          <IotDashboard />
        </section>

        <section className="dl-section" aria-labelledby="ck-fitur">
          <h2 id="ck-fitur">Cara kerja sistem</h2>
          <ol className="dl-steps">
            {FEATURES.map((s, i) => <li key={s.t}><span className="dl-step-n" aria-hidden="true">{i + 1}</span><strong>{s.t}</strong><p>{s.d}</p></li>)}
          </ol>
        </section>

        <section id="teknologi" className="dl-section" aria-labelledby="ck-tek">
          <h2 id="ck-tek">Tugasmu pakai teknologi lain?</h2>
          <p className="dl-muted dl-note">Paket Coursework bisa dibuat sesuai brief dosen. Pilih teknologinya untuk melihat contoh tugas dan struktur foldernya.</p>
          <StackTabs />
        </section>

        <section className="dl-final">
          <h2>Deadline tugas sudah dekat?</h2>
          <p>Kirim brief dari dosen, kami bantu susun dan jelaskan alur kodenya.</p>
          <DemoCta className="dl-btn dl-btn-light">Kirim brief tugas</DemoCta>
        </section>
        <p className="dl-foot">SmartRoom, Kelompok 4, dan data di dashboard ini fiktif untuk contoh.</p>
      </main>

      <DemoPack rateName="Coursework" title="Butuh bantuan tugas website?"
        lead="Website tugas kuliah sesuai brief dosen, dengan source code yang diserahkan dan penjelasan alur kode, supaya kamu paham apa yang kamu kumpulkan dan siap saat presentasi."
        extras={['HTML & CSS, Python, React JS, Java, atau IoT', 'README cara menjalankan', 'Revisi 2 kali']} />
      <DemoToast what="website tugas kuliah" />
    </>
  );
}
