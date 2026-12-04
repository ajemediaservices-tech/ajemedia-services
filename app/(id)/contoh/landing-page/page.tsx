import type { Metadata } from 'next';
import { DemoCta, DemoToast } from '@/components/DemoCta';
import { DemoPack, DemoRibbon } from '@/components/DemoShell';

export const metadata: Metadata = {
  title: 'Contoh Landing Page (Laundry) | ajemedia services',
  description: 'Contoh landing page buatan ajemedia services untuk usaha laundry fiktif: harga, cara order, area layanan, FAQ, dan tombol WhatsApp.',
  alternates: { canonical: '/contoh/landing-page/' },
  // Usahanya fiktif, jadi halaman ini tidak perlu muncul di hasil pencarian
  robots: { index: false, follow: true },
};

/*
  Contoh paket Landing Page: "Wangi Kilat Laundry" (fiktif).
  Arah desain: brosur usaha lokal yang jujur. Visual utama adalah nota laundry, benda yang dikenal semua pelanggan,
  daftar harga ditulis seperti papan menu di dinding outlet, dan cara order digambar sebagai rute kurir.
*/
const PRICES = [
  { name: 'Cuci, kering, setrika', note: '2 hari', price: 'Rp7.000', unit: 'kg' },
  { name: 'Express', note: '1 hari', price: 'Rp10.000', unit: 'kg' },
  { name: 'Setrika saja', note: '2 hari', price: 'Rp5.000', unit: 'kg' },
  { name: 'Bed cover & selimut', note: '3 hari', price: 'Rp25.000', unit: 'pcs' },
  { name: 'Cuci sepatu', note: '3 hari', price: 'Rp35.000', unit: 'pasang' },
];
const ROUTE = [
  { t: 'Chat', d: 'Kirim alamat & jam jemput' },
  { t: 'Dijemput', d: 'Ditimbang di depanmu' },
  { t: 'Dicuci', d: 'Satu mesin, satu pelanggan' },
  { t: 'Diantar', d: 'Bayar saat diterima' },
];
const AREAS = ['Banyumanik', 'Tembalang', 'Gedawang', 'Pudakpayung', 'Srondol', 'Sumurboto'];
const FAQ = [
  { q: 'Minimal order antar-jemput?', a: '3 kg. Di bawah itu, kamu tetap bisa antar sendiri ke outlet.' },
  { q: 'Kalau pakaian luntur atau rusak?', a: 'Pakaian yang mudah luntur dipisah sejak awal. Kerusakan karena proses kami diganti sesuai ketentuan di nota.' },
  { q: 'Bisa pilih pewangi?', a: 'Ada 4 aroma, atau tanpa pewangi untuk kulit sensitif.' },
  { q: 'Jam berapa kurir menjemput?', a: '08.00 sampai 17.00. Pesan sebelum 15.00 untuk jemput hari yang sama.' },
];

export default function ContohLandingPage() {
  return (
    <>
      <DemoRibbon label="landing page" />

      <main className="lx" id="main">
        <header className="lx-top">
          <span className="lx-logo">Wangi<b>Kilat</b></span>
          <span className="lx-open">Buka setiap hari 07.00 sampai 21.00</span>
          <DemoCta className="lx-wa">Chat WhatsApp</DemoCta>
        </header>

        <section className="lx-hero">
          <div>
            <h1>Cucian numpuk?<br /><em>Kami jemput.</em></h1>
            <p className="lx-lead">Laundry kiloan antar-jemput untuk rumah dan kos di Banyumanik dan Tembalang. Dicuci terpisah, disetrika rapi, kembali dalam 2 hari.</p>
            <DemoCta className="lx-btn">Pesan jemput lewat WhatsApp</DemoCta>
            <p className="lx-small">Antar-jemput gratis mulai 3 kg</p>
          </div>

          {/* Nota laundry: menunjukkan cara harga dihitung, lebih jujur daripada foto stok */}
          <figure className="lx-nota" aria-label="Contoh nota laundry">
            <div className="lx-nota-head"><b>WANGI KILAT</b><span>Nota #0412</span></div>
            <dl>
              <div><dt>Cuci, kering, setrika<br /><small>4,2 kg × Rp7.000</small></dt><dd>Rp29.400</dd></div>
              <div><dt>Pewangi lavender</dt><dd>Gratis</dd></div>
              <div><dt>Antar-jemput</dt><dd>Gratis</dd></div>
            </dl>
            <div className="lx-nota-total"><span>Total</span><b>Rp29.400</b></div>
            <p className="lx-nota-foot">Selesai Kamis, pukul 14.00</p>
            <span className="lx-stamp" aria-hidden="true">Dijemput</span>
          </figure>
        </section>

        <section className="lx-menu" aria-labelledby="lx-harga">
          <h2 id="lx-harga">Harga</h2>
          <ul>
            {PRICES.map((p) => (
              <li key={p.name}>
                <span className="lx-menu-name">{p.name} <small>{p.note}</small></span>
                <span className="lx-menu-dots" aria-hidden="true" />
                <span className="lx-menu-price">{p.price}<small>/{p.unit}</small></span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lx-route" aria-labelledby="lx-cara">
          <h2 id="lx-cara">Dari kamar kos ke lemari, tanpa kamu keluar rumah</h2>
          <ol>
            {ROUTE.map((r, i) => (
              <li key={r.t}><span className="lx-stop" aria-hidden="true">{i + 1}</span><b>{r.t}</b><span>{r.d}</span></li>
            ))}
          </ol>
        </section>

        <section className="lx-area" aria-labelledby="lx-areah">
          <div>
            <h2 id="lx-areah">Kurir kami lewat</h2>
            <ul className="lx-areas">{AREAS.map((a) => <li key={a}>{a}</li>)}</ul>
            <p className="lx-small">Di luar area ini? Tanya dulu, kadang masih bisa.</p>
          </div>
          <div className="lx-map" role="img" aria-label="Tempat peta Google Maps lokasi outlet">
            <span>Peta Google Maps outlet tampil di sini</span>
          </div>
        </section>

        <section className="lx-faq" aria-labelledby="lx-faqh">
          <h2 id="lx-faqh">Yang sering ditanyakan</h2>
          <dl>{FAQ.map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>)}</dl>
        </section>

        <footer className="lx-foot">
          <p><b>Wangi Kilat Laundry</b> · Jl. Contoh No. 12, Banyumanik · usaha fiktif untuk contoh</p>
          <DemoCta className="lx-btn lx-btn-sm">Chat WhatsApp</DemoCta>
        </footer>

        {/* Bar WhatsApp menempel di HP: aksi utama selalu terjangkau jempol */}
        <div className="lx-sticky"><DemoCta className="lx-btn">Pesan jemput lewat WhatsApp</DemoCta></div>
      </main>

      <DemoPack rateName="Landing Page" title="Mau landing page seperti ini untuk usahamu?"
        lead="Satu halaman yang fokus mengajak pengunjung menghubungimu: harga, cara order, area layanan, dan tombol WhatsApp di tempat yang mudah dijangkau jempol."
        extras={['Tampilan rapi di HP', 'Setup Google Analytics 4 & Search Console', 'Revisi 2 kali']} />
      <DemoToast what="landing page laundry" />
    </>
  );
}
