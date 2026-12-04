import type { Metadata } from 'next';
import { DemoToast } from '@/components/DemoCta';
import { DemoPack, DemoRibbon } from '@/components/DemoShell';
import IotDashboard from '@/components/demo/IotDashboard';
import StackTabs from '@/components/demo/StackTabs';

export const metadata: Metadata = {
  title: 'Contoh Website Tugas Kuliah (Coursework) | ajemedia services',
  description: 'Contoh website tugas kuliah buatan ajemedia services: laporan proyek IoT monitoring suhu ruang kelas, plus pilihan HTML & CSS, Python, React JS, Java, dan IoT.',
  alternates: { canonical: '/contoh/coursework/' },
  robots: { index: false, follow: true },
};

/*
  Contoh paket Coursework: tugas besar IoT "SmartRoom" (kelompok, kampus, dan dosen fiktif).
  Arah desain: halaman laporan proyek mahasiswa yang rapi, bukan landing page. Ada daftar isi, bab bernomor,
  tabel alat dan bahan, diagram blok, potongan kode, dan hasil berupa dashboard berdata simulasi.
*/
const TOC = [['latar', 'Latar belakang'], ['tujuan', 'Tujuan'], ['alat', 'Alat dan bahan'], ['diagram', 'Diagram sistem'], ['kode', 'Potongan kode'], ['hasil', 'Hasil'], ['kesimpulan', 'Kesimpulan']];
const PARTS = [
  ['ESP32 DevKit V1', '1', 'Mikrokontroler dan koneksi Wi-Fi'],
  ['Sensor DHT22', '1', 'Membaca suhu dan kelembapan'],
  ['Modul relay 1 channel', '1', 'Menyalakan dan mematikan kipas'],
  ['Kipas DC 12V', '1', 'Aktuator pendingin'],
  ['Breadboard & kabel jumper', '1 set', 'Merangkai komponen'],
];
const CODE = `#include <WiFi.h>
#include "DHT.h"

#define DHTPIN 4
#define RELAY 26
DHT dht(DHTPIN, DHT22);

void setup() {
  pinMode(RELAY, OUTPUT);
  dht.begin();
  WiFi.begin(SSID, PASS);
}

void loop() {
  float suhu = dht.readTemperature();
  float lembap = dht.readHumidity();
  // Kipas menyala saat suhu mencapai 29 derajat
  digitalWrite(RELAY, suhu >= 29.0 ? HIGH : LOW);
  kirimKeDashboard(suhu, lembap);
  delay(3000);
}`;

export default function ContohCoursework() {
  return (
    <>
      <DemoRibbon label="website tugas kuliah" />
      <main className="sr" id="main">
        <header className="sr-head">
          <p className="sr-crumb">Tugas Besar · Internet of Things · Kelas B</p>
          <h1>SmartRoom</h1>
          <p className="sr-sub">Sistem monitoring suhu dan kelembapan ruang kelas berbasis ESP32 dengan kipas otomatis.</p>
          <dl className="sr-meta">
            <div><dt>Kelompok</dt><dd>4</dd></div>
            <div><dt>Anggota</dt><dd>Rafi A., Nadia P., Yoga S.</dd></div>
            <div><dt>Dosen pengampu</dt><dd>[Nama dosen]</dd></div>
            <div><dt>Repositori</dt><dd><span className="sr-code-inline">github.com/kelompok4/smartroom</span></dd></div>
          </dl>
        </header>

        <div className="sr-layout">
          <nav className="sr-toc" aria-label="Daftar isi laporan">
            <p>Daftar isi</p>
            <ol>{TOC.map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}</ol>
          </nav>

          <article className="sr-doc">
            <section id="latar"><h2><span>1</span> Latar belakang</h2>
              <p>Ruang kelas B-204 sering terasa panas pada siang hari, tetapi kipas baru dinyalakan setelah mahasiswa mengeluh. Kami ingin kondisi ruangan bisa dipantau dari mana saja, dan kipas menyala sendiri tanpa menunggu ada yang menyalakan.</p>
            </section>
            <section id="tujuan"><h2><span>2</span> Tujuan</h2>
              <ul><li>Membaca suhu dan kelembapan ruangan setiap 3 detik.</li><li>Menampilkan data di dashboard web secara langsung.</li><li>Menyalakan kipas otomatis saat suhu mencapai 29°C.</li></ul>
            </section>
            <section id="alat"><h2><span>3</span> Alat dan bahan</h2>
              <div className="sr-table-wrap">
                <table>
                  <thead><tr><th scope="col">Komponen</th><th scope="col">Jumlah</th><th scope="col">Fungsi</th></tr></thead>
                  <tbody>{PARTS.map(([a, b, c]) => <tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td></tr>)}</tbody>
                </table>
              </div>
            </section>
            <section id="diagram"><h2><span>4</span> Diagram sistem</h2>
              <figure className="sr-fig">
                <svg viewBox="0 0 560 190" width="100%" role="img" aria-label="Diagram blok: DHT22 ke ESP32, ESP32 ke relay dan kipas, ESP32 lewat Wi-Fi ke dashboard web">
                  <defs><marker id="sr-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#334155" /></marker></defs>
                  <g fontSize="13" fontFamily="inherit" fill="#0f172a">
                    <rect x="10" y="70" width="110" height="50" rx="6" fill="#fff" stroke="#334155" /><text x="65" y="100" textAnchor="middle">Sensor DHT22</text>
                    <rect x="200" y="70" width="110" height="50" rx="6" fill="#e0ecff" stroke="#1d4ed8" /><text x="255" y="100" textAnchor="middle" fontWeight="700">ESP32</text>
                    <rect x="400" y="10" width="140" height="50" rx="6" fill="#fff" stroke="#334155" /><text x="470" y="40" textAnchor="middle">Dashboard web</text>
                    <rect x="400" y="130" width="140" height="50" rx="6" fill="#fff" stroke="#334155" /><text x="470" y="160" textAnchor="middle">Relay → Kipas</text>
                  </g>
                  <g stroke="#334155" strokeWidth="1.6" fill="none" markerEnd="url(#sr-arr)">
                    <path d="M120 95H198" /><path d="M310 85C350 85 360 35 398 35" /><path d="M310 105C350 105 360 155 398 155" />
                  </g>
                  <g fontSize="11" fill="#475569"><text x="140" y="88">data</text><text x="335" y="48">Wi-Fi</text><text x="318" y="168">GPIO 26</text></g>
                </svg>
                <figcaption>Gambar 1. Diagram blok SmartRoom</figcaption>
              </figure>
            </section>
            <section id="kode"><h2><span>5</span> Potongan kode</h2>
              <pre className="sr-code"><code>{CODE}</code></pre>
              <p className="sr-cap">Kode lengkap dan penjelasan tiap fungsinya ada di repositori.</p>
            </section>
            <section id="hasil"><h2><span>6</span> Hasil</h2>
              <p>Dashboard menampilkan suhu, kelembapan, dan status kipas, diperbarui setiap 3 detik.</p>
              <IotDashboard />
            </section>
            <section id="kesimpulan"><h2><span>7</span> Kesimpulan</h2>
              <p>Sistem berhasil membaca kondisi ruangan dan menyalakan kipas secara otomatis. Pengembangan berikutnya: menyimpan riwayat data harian dan mengirim notifikasi ke Telegram.</p>
            </section>
          </article>
        </div>

        <section className="sr-other" aria-labelledby="sr-tek">
          <h2 id="sr-tek">Tugasmu pakai teknologi lain?</h2>
          <p>Paket Coursework dibuat sesuai brief dosen. Pilih teknologinya untuk melihat contoh tugas dan struktur folder yang diserahkan.</p>
          <StackTabs />
        </section>
        <p className="sr-foot">SmartRoom, kelompok, anggota, dan data di halaman ini fiktif untuk contoh.</p>
      </main>

      <DemoPack rateName="Coursework" title="Butuh bantuan tugas website?"
        lead="Website tugas kuliah sesuai brief dosen, dengan source code yang diserahkan dan penjelasan alur kode, supaya kamu paham apa yang kamu kumpulkan dan siap saat presentasi."
        extras={['HTML & CSS, Python, React JS, Java, atau IoT', 'README cara menjalankan', 'Revisi 2 kali']} />
      <DemoToast what="website tugas kuliah" />
    </>
  );
}
