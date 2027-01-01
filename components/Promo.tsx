'use client';

import { useEffect, useState } from 'react';
import { afterCut, discountFor, discountPromo, isActive, promoBannerTitle, promoTerms, referralPromo, shortDate } from '@/lib/promo';

const rp = (n: number) => 'Rp' + n.toLocaleString('id-ID');

/** Waktu sekarang, baru diisi setelah halaman tampil di browser (supaya HTML statis tetap sama untuk semua) */
export function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  return now;
}

/** Harga di kartu paket: harga normal, atau harga coret + harga diskon saat promo berjalan */
export function PromoPrice({ rate, price, className = 'rate-price' }: { rate: string; price: string; className?: string }) {
  const now = useNow();
  const d = discountFor(rate, now);
  if (!d) return <p className={className}><span className="rate-from">mulai</span>{price}</p>;
  return (
    <>
      <p className="promo-tag">{d.title} s.d. {shortDate(d.end)}</p>
      <p className={className}>
        <span className="rate-from">mulai <s>{price}</s></span>
        {rp(afterCut(price, d.percent))}
      </p>
    </>
  );
}

/** Pita info promo di atas rate card; tidak tampil kalau tidak ada promo yang berjalan */
export function PromoBanner() {
  const now = useNow();
  const disc = isActive(discountPromo, now) ? discountPromo : null;
  const ref = isActive(referralPromo, now) ? referralPromo : null;
  if (!disc && !ref) return null;
  return (
    <div className="promo-banner" role="note">
      <span className="promo-banner-icon" aria-hidden="true">%</span>
      <div>
        <p className="promo-banner-title">{promoBannerTitle}</p>
        <ul>
          {disc && <li><strong>{disc.title}</strong> untuk {disc.packages.join(' dan ')}, sampai {shortDate(disc.end)}.</li>}
          {ref && <li><strong>{ref.title}</strong> dengan kode referral untuk semua paket website, sampai {shortDate(ref.end)}.</li>}
        </ul>
        {promoTerms && <p className="promo-banner-terms">{promoTerms}</p>}
      </div>
    </div>
  );
}
