// Semua konten website ada di file ini. Ubah teks/harga di sini, komponen otomatis ikut.

export const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? '';

/** Link WhatsApp dengan pesan otomatis. Kalau nomor belum diisi, arahkan ke bagian kontak. */
export function waLink(message: string): string {
  if (!WA_NUMBER) return '#kontak';
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type IconName =
  | 'page' | 'user' | 'building' | 'store' | 'cap'
  | 'shield' | 'pin' | 'chart' | 'target' | 'report' | 'video' | 'key';

/* ---------- Testimoni ---------- */
// Isi HANYA dengan kutipan asli dari klien (minta izin untuk menampilkan nama mereka).
// Selama daftar ini kosong, section Testimoni dan menu "Testimoni" otomatis disembunyikan,
// supaya tidak ada testimoni karangan yang tampil ke pengunjung.
export const testimonials: { quote: string; name: string; project: string }[] = [
  // { quote: 'Websitenya cepat jadi dan ...', name: 'Budi, pemilik Bengkel X', project: 'Company Profile' },
];

export const navLinks = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#keunggulan', label: 'Layanan' },
  { href: '#rate-card', label: 'Rate Card' },
  { href: '#galeri', label: 'Portofolio' },
  ...(testimonials.length ? [{ href: '#testimoni', label: 'Testimoni' }] : []),
  { href: '#kontak', label: 'Kontak' },
];

/* ---------- Form konsultasi ---------- */
export const jenisJasa = [
  { id: 'UMKM', label: 'UMKM', rec: 'Website UMKM, mulai Rp2.490.000' },
  { id: 'Company Profile', label: 'Company Profile', rec: 'Company Profile, mulai Rp1.990.000' },
  { id: 'Landing Page', label: 'Landing Page', rec: 'Landing Page, mulai Rp990.000' },
  { id: 'Portfolio', label: 'Portfolio', rec: 'Portfolio, mulai Rp1.490.000' },
  { id: 'Tugas Kuliah', label: 'Tugas Kuliah', rec: 'Website Tugas Kuliah, mulai [HARGA]' },
  { id: 'Lainnya', label: 'Lainnya (ketik sendiri)', rec: '' },
];

export const bantuanJasa = [
  { id: 'Local SEO', rec: 'Local SEO mulai Rp750rb/bln' },
  { id: 'SEM / Google Ads', rec: 'Google Ads Rp750rb/bln' },
  { id: 'Maintenance', rec: 'Maintenance Rp150rb/bln' },
];

/* ---------- Keunggulan ---------- */
export const features: { icon: IconName; title: string; desc: string; chips?: string[] }[] = [
  { icon: 'chart', title: 'Teknologi yang terukur', desc: 'Setiap hasil bisa dilacak, bukan kira-kira.', chips: ['GA4', 'Search Console', 'Meta Ads', 'Google Ads'] },
  { icon: 'report', title: 'Laporan untuk owner', desc: 'Tiap bulan: berapa kali tampil, diklik, minta rute, dan telepon. Bahasa sehari-hari, tanpa istilah ribet.' },
  { icon: 'video', title: 'Zoom meeting dulu', desc: 'Konsultasi gratis sebelum deal. Untuk area Semarang, bisa juga ketemu langsung.' },
  { icon: 'key', title: 'Full akses untuk client', desc: 'Domain, website, dan semua akun Google atas nama Anda. Kami hanya diberi akses.' },
];

/* ---------- Rate card website ---------- */
export const rates: {
  name: string; fit: string; price: string; time: string; icon: IconName; items: string[]; featured?: boolean;
}[] = [
  { name: 'Landing Page', fit: 'Promo, jasa lokal, iklan', price: 'Rp990rb', time: 'Selesai 1–3 hari', icon: 'page', items: ['1 halaman fokus jualan', 'CTA WhatsApp & form', 'Siap dipasang iklan'] },
  { name: 'Portfolio', fit: 'Fotografer, MUA, freelancer', price: 'Rp1,49jt', time: 'Selesai 3–5 hari', icon: 'user', items: ['Galeri karya', 'Paket & testimoni', 'Personal branding'] },
  { name: 'Company Profile', fit: 'Klinik, bengkel, kontraktor', price: 'Rp1,99jt', time: 'Selesai 5–7 hari', icon: 'building', items: ['5 halaman lengkap', 'Layanan, galeri, kontak', 'Terhubung Google Maps'], featured: true },
  { name: 'Website UMKM', fit: 'Toko kue, fashion, oleh-oleh', price: 'Rp2,49jt', time: 'Selesai 7–10 hari', icon: 'store', items: ['Katalog hingga 30 produk', 'Order via WhatsApp', 'Mudah tambah produk'] },
  { name: 'Tugas Kuliah', fit: 'Mahasiswa, tugas akhir', price: '[HARGA]', time: 'Waktu: [WAKTU]', icon: 'cap', items: ['Sesuai brief dosen', 'Source code diserahkan', 'Penjelasan alur kode'] },
];

/* ---------- Layanan bulanan ---------- */
export const plans: {
  name: string; desc: string; price: string; hook: string; icon: IconName; items: string[];
}[] = [
  { name: 'Maintenance', desc: 'Website tetap aman & cepat', price: 'Rp150rb', hook: 'Cuma Rp5rb per hari', icon: 'shield', items: ['Hosting & backup rutin', 'Update keamanan', 'Edit kecil 2x/bulan', 'Cek website down'] },
  { name: 'Local SEO Starter', desc: 'Muncul di Google Maps', price: 'Rp750rb', hook: 'Kontrak min. 3 bulan', icon: 'pin', items: ['Kelola Google Business', '4 posting/bulan', 'Strategi ulasan', 'Laporan untuk owner'] },
  { name: 'Local SEO Plus', desc: 'Maps + website naik', price: 'Rp1,5jt', hook: 'Kontrak min. 3 bulan', icon: 'chart', items: ['Semua di Starter', 'Perbaikan SEO website', 'Riset kata kunci', '2 artikel/bulan'] },
  { name: 'SEM / Google Ads', desc: 'Hasil cepat dari iklan', price: 'Rp750rb', hook: 'Budget iklan < Rp5jt', icon: 'target', items: ['Setup kampanye', 'Pelacakan konversi GA4', 'Optimasi rutin', 'Di atas Rp5jt: 15% budget'] },
];

/* ---------- Bundling ---------- */
export const bundles = [
  { name: 'Mulai Online', desc: 'Landing Page + 3 bulan Local SEO Starter', price: 'Rp2.700.000', normal: 'Rp3.240.000', save: 'Rp540rb' },
  { name: 'Bisnis Lokal', desc: 'Company Profile + 3 bulan Local SEO Starter', price: 'Rp3.500.000', normal: 'Rp4.240.000', save: 'Rp740rb' },
  { name: 'Iklan Cepat', desc: 'Landing Page + 1 bulan Google Ads', price: 'Rp1.500.000', normal: 'Rp1.740.000', save: 'Rp240rb' },
  { name: 'Tenang Setahun', desc: 'Maintenance 12 bulan, bayar di muka', price: 'Rp1.500.000', normal: 'Rp1.800.000', save: '2 bulan gratis' },
];

/* ---------- Galeri ---------- */
// Taruh screenshot di folder public/gallery/ lalu isi `image`, contoh: '/gallery/wfc-hunters.jpg'
export const galleryCategories = ['Website', 'Aplikasi', 'SEO', 'Konten & Iklan'] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export const gallery: { title: string; tag: string; category: GalleryCategory; desc: string; image?: string; url?: string; mono?: string }[] = [
  { title: 'WFC Hunters', category: 'Aplikasi', tag: 'WEB APP · PWA', desc: 'Kurasi kafe ramah kerja di kota-kota Pulau Jawa.', image: '/gallery/wfc-hunters.webp' },
  { title: 'tumbasmalih.com', category: 'Website', tag: 'TOKO ONLINE', desc: 'Etalase produk dengan checkout sendiri.', image: '/gallery/tumbasmalih.webp' },
  { title: 'Landing Page Iconnet', category: 'Website', tag: 'LANDING PAGE', desc: 'Halaman promo pemasangan internet.', image: '/gallery/iconnet-landing-page.webp' },
  { title: 'SEO WFC Hunters', category: 'SEO', tag: 'SEO · GOOGLE SEARCH CONSOLE', desc: '24.167 tayangan dan 135 klik dari Google dalam 36 hari, posisi rata-rata 7,6. Tayangan mingguan naik dari 2.679 ke 6.576.', image: '/gallery/wfchunters-seo.webp', url: '/gallery/wfchunters-seo-studi-kasus.jpg' },
  { title: 'Branding @iconnet.jatengdiy', category: 'Konten & Iklan', tag: 'KONTEN & META ADS', desc: 'Konten reels & feed Instagram Iconnet Jateng-DIY (13,5rb pengikut) dan pengelolaan iklan.', image: '/gallery/branding-iconnet-jatengdiy.webp' },
  { title: 'Portfolio Ajee', category: 'Website', tag: 'WEBSITE PORTFOLIO', desc: 'Website personal branding untuk digital marketer dan content creator, bergaya buku catatan yang playful.', image: '/gallery/portfolio-ajee.webp', url: 'https://ajewebsiteportfolio.netlify.app' },
  // Proyek Ryan (sumber: ryanafri22.github.io/Portofolio). Tambahkan `image` setelah screenshot masuk ke public/gallery/.
  { title: 'Lumajang Tulen', category: 'Website', tag: 'MARKETPLACE UMKM', desc: 'Marketplace lokal Lumajang untuk jual beli produk UMKM secara online. Laravel.' },
  { title: 'Aplikasi Toko Roti', category: 'Aplikasi', tag: 'WEB APP · KASIR & STOK', desc: 'Transaksi penjualan, stok produk, dan data pelanggan untuk usaha bakery. Laravel & MySQL.' },
  { title: 'InsurancePro', category: 'Aplikasi', mono: 'IP', tag: 'WEB APP · MULTI USER', desc: 'Kelola polis, saldo, dan klaim asuransi dengan login sesuai peran. Laravel & MySQL.' },
  { title: 'Smart Farming App', category: 'Aplikasi', tag: 'APLIKASI MOBILE · IOT', desc: 'Pantau sensor, jadwal pakan, kondisi kandang, dan air dari HP. Firebase & IoT.' },
];

/* ---------- Cara kerja ---------- */
export const steps = [
  { title: 'Zoom konsultasi gratis', desc: 'Ceritakan kebutuhanmu, kami cek website & profil Google-mu.' },
  { title: 'Pilih paket & DP 50%', desc: 'Sepakati paket, harga, dan ruang lingkup kerja.' },
  { title: 'Website dibuat', desc: 'Landing page selesai 1–3 hari, revisi 2x.' },
  { title: 'Meluncur & laporan', desc: 'Website live siap SEO, laporan untuk owner tiap bulan.' },
];

export const promises = [
  { value: '1–3 hari', label: 'landing page jadi' },
  { value: '2x', label: 'revisi termasuk' },
  { value: '100%', label: 'akun milik klien' },
  { value: 'Gratis', label: 'Zoom konsultasi' },
];
