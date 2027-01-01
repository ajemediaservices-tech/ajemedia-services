import promoJson from '@/content/promo.json';
import { priceFromLabel } from './share';

/*
  Promo kampanye dari content/promo.json (bisa diedit di admin).
  Aktif/tidaknya dihitung di browser pengunjung dengan patokan WIB, jadi promo mulai dan berhenti
  sendiri sesuai tanggal tanpa perlu deploy ulang. Diskon dan voucher referral tidak bisa digabung.
*/
export type Period = { start: string; end: string };
export type DiscountPromo = Period & { title: string; percent: number; packages: string[] };
export type ReferralPromo = Period & { title: string; percent: number; codes?: string[] };

const p = promoJson as { bannerTitle?: string; discount?: DiscountPromo; referral?: ReferralPromo; terms?: string };
export const promoBannerTitle = (p.bannerTitle || '').trim() || 'Promo spesial';
export const discountPromo = p.discount && p.discount.percent > 0 ? p.discount : null;
export const referralPromo = p.referral && p.referral.percent > 0 ? p.referral : null;
export const promoTerms = p.terms ?? '';

// "2026-12-10" = sampai 10 Desember pukul 23.59 WIB
const startOf = (d: string) => new Date(`${d}T00:00:00+07:00`).getTime();
export function isActive(period: Period | null, now: Date | null): boolean {
  if (!period || !now) return false;
  const t = now.getTime();
  return t >= startOf(period.start) && t < startOf(period.end) + 86_400_000;
}

export function discountFor(rateName: string, now: Date | null) {
  return discountPromo && isActive(discountPromo, now) && discountPromo.packages.includes(rateName) ? discountPromo : null;
}

/** Potongan dibulatkan ke ribuan terdekat */
export function cut(price: number, percent: number) {
  return Math.round((price * percent) / 100 / 1000) * 1000;
}
export const afterCut = (label: string, percent: number) => {
  const n = priceFromLabel(label);
  return n - cut(n, percent);
};

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
export function shortDate(d: string) {
  const [, m, day] = d.split('-').map(Number);
  return `${day} ${BULAN[m - 1]}`;
}

/** Hanya kode yang terdaftar di promo.json yang mendapat potongan (huruf besar/kecil tidak berpengaruh) */
export function isValidReferral(code: string) {
  const c = code.trim().toUpperCase();
  return !!c && !!referralPromo?.codes?.some((x) => x.trim().toUpperCase() === c);
}
