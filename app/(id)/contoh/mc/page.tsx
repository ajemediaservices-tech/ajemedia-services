import type { Metadata } from 'next';
import { DemoToast } from '@/components/DemoCta';
import { DemoPack, DemoRibbon } from '@/components/DemoShell';
import { McPage, type McData } from '@/components/demo/McPage';
import content from '@/content/demo/mc.json';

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
  - Isi halaman ada di content/demo/mc.json dan bisa diedit klien lewat TinaCMS di /mc-admin/ (lihat tina/config.ts).
*/

export default function ContohMc() {
  return (
    <>
      <DemoRibbon label="website portfolio MC" />
      <McPage initial={content as McData} />

      <DemoPack rateName="Portfolio" title="Mau website portfolio MC seperti ini?"
        lead="Satu alamat untuk menunjukkan suara, acara yang pernah dibawakan, testimoni foto dan video, paket, dan tanggal kosong. Untuk MC, pembawa acara, penyiar, dan voice over yang ingin terlihat lebih profesional daripada sekadar highlight Instagram."
        extras={['Showreel dan audio dari video asli', 'Unggah foto dan video testimoni sendiri lewat admin', 'Form cek tanggal langsung ke WhatsApp', 'Domain nama sendiri atas namamu']} />
      <DemoToast what="website portfolio MC" />
    </>
  );
}
