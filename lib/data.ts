// Isi website ada di folder content/*.json dan bisa diedit lewat /admin (Sveltia CMS).
// File ini hanya membaca JSON tersebut dan memberi tipe, supaya komponen tetap aman dipakai.

import settingsJson from '@/content/settings.json';
import galleryJson from '@/content/gallery.json';
import pricingJson from '@/content/pricing.json';
import formJson from '@/content/form.json';
import featuresJson from '@/content/features.json';
import stepsJson from '@/content/steps.json';
import testimonialsJson from '@/content/testimonials.json';
import hostingJson from '@/content/hosting.json';

export type IconName =
  | 'page' | 'user' | 'building' | 'store' | 'cap'
  | 'shield' | 'pin' | 'chart' | 'target' | 'report' | 'video' | 'key'
  | 'eye' | 'cursor' | 'route' | 'phone' | 'globe' | 'layout' | 'server' | 'mobile' | 'calendar' | 'cart';

export const settings: {
  waNumber: string; rateExcl: string; rateNoticeTitle: string; rateNoticeBody: string; rateExtraNote: string;
  gaId?: string; gscVerification?: string; gtmId?: string; googleTagId?: string;
} = settingsJson;

export const SITE_URL = 'https://ajemediaservices.com';

// GA4 hanya dipasang kalau format ID-nya benar (G-XXXXXXX), supaya salah ketik di admin tidak memuat script rusak.
export const GA_ID = /^G-[A-Z0-9]{4,}$/i.test((settings.gaId || '').trim()) ? settings.gaId!.trim().toUpperCase() : '';

// GTM hanya dipasang kalau formatnya benar (GTM-XXXXXXX). Admin boleh menempel seluruh snippet, ID-nya diambil.
export const GTM_ID = ((settings.gtmId || '').match(/GTM-[A-Z0-9]{4,}/i)?.[0] ?? '').toUpperCase();
// Google tag tambahan (snippet gtm.js + gtag('js')), dimuat terpisah dari container GTM utama
const tagRaw = ((settings.googleTagId || '').match(/(GTM|G|AW)-[A-Z0-9]{4,}/i)?.[0] ?? '').toUpperCase();
export const GOOGLE_TAG_ID = tagRaw && tagRaw !== GTM_ID ? tagRaw : '';

// Admin boleh menempel seluruh tag <meta name="google-site-verification" content="..."> atau kodenya saja.
const gsc = (settings.gscVerification || '').trim();
export const GSC_CODE = (gsc.match(/content=["']([^"']+)["']/)?.[1] ?? gsc).trim();

// Nomor dari admin dipakai lebih dulu; variabel build NEXT_PUBLIC_WA_NUMBER sebagai cadangan.
// Format disamakan ke 62xxxx supaya admin boleh menulis 0812..., +62 812..., atau 62812...
const rawWa = settings.waNumber || process.env.NEXT_PUBLIC_WA_NUMBER || '';
const digits = rawWa.replace(/\D/g, '');
export const WA_NUMBER = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;

/** Link WhatsApp dengan pesan otomatis. Kalau nomor belum diisi, arahkan ke bagian kontak. */
export function waLink(message: string): string {
  if (!WA_NUMBER) return '#kontak';
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* ---------- Testimoni ---------- */
// Isi HANYA dengan kutipan asli dari klien. Selama kosong, section dan menu Testimoni disembunyikan.
export const testimonials: { quote: string; name: string; project: string }[] = testimonialsJson.items;

export const navLinks = [
  { href: '#beranda', label: 'Beranda' },
  { href: '/tentang/', label: 'Tentang Kami' },
  { href: '#rate-card', label: 'Rate Card' },
  { href: '#galeri', label: 'Portofolio' },
  ...(testimonials.length ? [{ href: '#testimoni', label: 'Testimoni' }] : []),
  { href: '#kontak', label: 'Kontak' },
];

/* ---------- Form konsultasi ---------- */
export const jenisJasa: { id: string; label: string; rec: string }[] = formJson.jenisJasa;
export const bantuanJasa: { id: string; rec: string }[] = formJson.bantuanJasa;

/* ---------- Keunggulan ---------- */
export const features = featuresJson.items as { icon: IconName; title: string; desc: string; chips?: string[] }[];

/* ---------- Rate card, layanan bulanan, bundling ---------- */
export const rates = pricingJson.rates as {
  name: string; fit: string; price: string; time: string; icon: IconName; items: string[]; featured?: boolean; demo?: string; nego?: string;
}[];
// Add-on yang bisa ditambahkan ke paket mana pun (contoh: halaman tambahan)
export const addons: { name: string; price: string; unit: string; desc: string }[] = pricingJson.addons ?? [];
/* Paket aplikasi: tampil di bagian sendiri, karena isi standar paket website (GA4, Search Console, revisi 2x) tidak berlaku */
export const apps = ((pricingJson as { apps?: unknown[] }).apps ?? []) as {
  name: string; fit: string; price: string; time: string; icon: IconName; items: string[]; nego?: string;
}[];
export const appsNote: string = (pricingJson as { appsNote?: string }).appsNote ?? '';
export const plans = pricingJson.plans as {
  name: string; desc: string; price: string; hook: string; icon: IconName; items: string[];
}[];
export const bundles: { name: string; desc: string; price: string; normal: string; save: string }[] = pricingJson.bundles;

/* ---------- Galeri ---------- */
// Urutan tombol filter. Pilihan kategori di admin (public/admin/config.yml) harus sama dengan daftar ini.
export const galleryCategories = ['Website', 'Aplikasi', 'SEO', 'Konten & Iklan'] as const;
export type GalleryCategory = (typeof galleryCategories)[number];
export const gallery = galleryJson.items as {
  title: string; tag: string; category: GalleryCategory; desc: string; image?: string; url?: string; mono?: string;
}[];

/* ---------- Cara kerja ---------- */
export const steps: { title: string; desc: string; badge?: string }[] = stepsJson.steps;
export const promises: { value: string; label: string }[] = stepsJson.promises;

/* ---------- Domain & hosting (harga penyedia, diedit di admin) ---------- */
export const hosting = hostingJson as {
  updated: string; note: string; domainCategories: string[];
  domains: { ext: string; category: string; price: number; normal?: number; desc?: string }[];
  shared: { name: string; fit: string; price: number; normal?: number; featured?: boolean; items: string[] }[];
  cloud: { name: string; cpu: string; ram: string; ssd: string; price: number }[];
  cloudItems: string[];
};

/*
  Paket Siap Online: paket website + domain 1 tahun + hosting 12 bulan dengan satu harga.
  Harga normal dihitung otomatis dari harga paket, domain, dan hosting saat ini.
  Pengaman "tidak rugi": domain & hosting tidak boleh dijual di bawah harga penyedia, jadi potongan hanya
  diambil dari jasa. Kalau sisa untuk jasa di bawah 70% harga paket, build memberi peringatan.
*/
type SiapItem = { name: string; rate: string; domain: string; hosting: string; price: number; featured?: boolean };
const siapRaw = (pricingJson as { siapOnline?: { title: string; lead: string; terms: string; items: SiapItem[] } }).siapOnline;
const toNum = (label: string) => {
  const s = label.toLowerCase().replace(/rp|\s/g, '');
  const n = parseFloat(s.replace(/\./g, '').replace(',', '.'));
  return s.endsWith('jt') ? Math.round(n * 1_000_000) : s.endsWith('rb') ? Math.round(n * 1_000) : Math.round(n);
};
export const SIAP_MONTHS = 12;
export const siapOnline = siapRaw
  ? {
      ...siapRaw,
      items: siapRaw.items
        .map((b) => {
          const rate = rates.find((r) => r.name === b.rate);
          const dom = hosting.domains.find((x) => x.ext === b.domain);
          const host = hosting.shared.find((x) => x.name === b.hosting);
          if (!rate || !dom || !host) return null;
          const jasa = toNum(rate.price);
          const hostYear = host.price * SIAP_MONTHS;
          const normal = jasa + dom.price + hostYear;
          const jasaLeft = b.price - dom.price - hostYear; // yang tersisa untuk jasa (anggap domain tidak gratis)
          if (jasaLeft < jasa * 0.7) console.warn(`[Siap Online] ${b.name}: sisa jasa ${jasaLeft} di bawah 70% harga paket (${jasa}). Cek harganya.`);
          return { ...b, rateObj: rate, dom, host, jasa, hostYear, normal, save: normal - b.price };
        })
        .filter((x): x is NonNullable<typeof x> => !!x && x.save > 0),
    }
  : null;
