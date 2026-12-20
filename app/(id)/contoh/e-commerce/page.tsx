import type { Metadata } from 'next';
import '@fontsource/dm-serif-display/400.css';
import { DemoCta, DemoToast } from '@/components/DemoCta';
import { DemoPack, DemoRibbon } from '@/components/DemoShell';
import WatchCatalog from '@/components/demo/WatchCatalog';

export const metadata: Metadata = {
  title: 'Contoh Website E-commerce (Titip Jual Jam Tua) | ajemedia services',
  description: 'Contoh website e-commerce buatan ajemedia services untuk usaha titip jual jam tua fiktif: katalog dengan filter, status stok, alur titip jual, dan pemesanan lewat WhatsApp.',
  alternates: { canonical: '/contoh/e-commerce/' },
  robots: { index: false, follow: true },
};

/*
  Contoh paket E-commerce: "Detik Lawas", jasa titip jual jam tua (fiktif).
  Arah desain: toko sungguhan, bukan landing page. Katalog langsung terlihat di layar pertama dengan filter
  di samping, kartu produk tenang (kertas, tinta hitam, aksen kuningan), dan serif DM Serif untuk nama toko
  supaya terasa seperti etalase jam lama.
*/
const STEPS = [
  { t: 'Kirim foto', d: 'Depan, belakang, dan mesin.' },
  { t: 'Dicek & ditaksir', d: 'Harga jual disepakati bersama.' },
  { t: 'Dipajang', d: 'Difoto ulang, tampil di katalog & Instagram.' },
  { t: 'Terjual', d: 'Uang ditransfer, dipotong komisi 10%.' },
];
const FAQ = [
  { q: 'Apakah jamnya asli?', a: 'Setiap jam dibuka dan dicek sebelum dipajang. Komponen yang sudah diganti ditulis di deskripsi.' },
  { q: 'Bisa lihat langsung?', a: 'Bisa di Semarang dengan janji temu. Untuk luar kota, kami kirim video kondisi sebelum kamu membayar.' },
  { q: 'Bagaimana kalau tidak sesuai deskripsi?', a: 'Bisa dikembalikan dalam 3 hari setelah diterima.' },
];

export default function ContohEcommerce() {
  return (
    <>
      <DemoRibbon label="website e-commerce" />
      <main className="dw" id="main">
        <p className="dw-announce">Video kondisi gratis sebelum bayar · Kirim ke seluruh Indonesia</p>
        <header className="dw-top">
          <nav aria-label="Menu contoh"><a href="#katalog">Katalog</a><a href="#titip">Titip jual</a></nav>
          <span className="dw-logo">Detik Lawas</span>
          <DemoCta className="dw-admin">Tanya admin</DemoCta>
        </header>

        <section id="katalog" className="dw-intro" aria-labelledby="dw-h1">
          <h1 id="dw-h1">Jam tua pilihan</h1>
          <p>Setiap jam dibuka dan dicek sebelum dipajang. Kondisi ditulis apa adanya, termasuk bagian yang sudah diganti.</p>
        </section>
        <WatchCatalog />

        <section id="titip" className="dw-consign" aria-labelledby="dw-titip">
          <div>
            <h2 id="dw-titip">Titip jual jam lamamu</h2>
            <p>Jam peninggalan atau koleksi yang tidak dipakai lagi bisa kami jualkan ke kolektor. Tidak ada biaya kalau belum laku.</p>
            <DemoCta className="dw-btn">Kirim foto jam</DemoCta>
          </div>
          <ol>{STEPS.map((s, i) => <li key={s.t}><span>{i + 1}</span><b>{s.t}</b><small>{s.d}</small></li>)}</ol>
        </section>

        <section className="dw-faq" aria-labelledby="dw-faqh">
          <h2 id="dw-faqh">Sebelum membeli</h2>
          <div>{FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </section>
        <p className="dw-foot">Detik Lawas, daftar jam, harga, dan ketentuan di halaman ini fiktif untuk contoh. Nama merek jam hanya ilustrasi katalog.</p>
      </main>

      <DemoPack rateName="Katalog Produk" title="Mau katalog produk seperti ini?"
        lead="Katalog produk yang bisa difilter, status stok yang jelas, dan pemesanan langsung lewat WhatsApp. Produk baru bisa kamu tambahkan sendiri tanpa menghubungi kami."
        extras={['Desain mengikuti karakter tokomu', 'Kelola produk sendiri', 'Revisi 2 kali']} />
      <DemoToast what="toko online titip jual jam tua" />
    </>
  );
}
