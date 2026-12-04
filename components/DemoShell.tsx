import Link from 'next/link';
import OrderDialog, { OrderButton } from './OrderDialog';
import { PromoPrice } from './Promo';
import { rates, settings } from '@/lib/data';

/* Pita "ini contoh" di atas setiap halaman contoh */
export function DemoRibbon({ label }: { label: string }) {
  return (
    <div className="dl-ribbon" role="note">
      <p><strong>Contoh {label}</strong> buatan ajemedia services. Nama, harga, dan isi di halaman ini fiktif.</p>
      <div className="dl-ribbon-actions">
        <Link href="/#rate-card" className="dl-ribbon-back">Kembali</Link>
        <a href="#paket" className="dl-ribbon-cta">Buat seperti ini</a>
      </div>
    </div>
  );
}

/* Kembali ke gaya ajemedia: isi paket, harga (ikut promo), tombol pesan yang membuka panel add-on */
export function DemoPack({ rateName, title, lead, extras = [] }: { rateName: string; title: string; lead: string; extras?: string[] }) {
  const r = rates.find((x) => x.name === rateName);
  return (
    <section id="paket" className="dl-pack" aria-labelledby="dl-pack-title">
      <div className="dl-pack-in">
        <div>
          <p className="dl-pack-kicker">Paket {rateName} ajemedia services</p>
          <h2 id="dl-pack-title">{title}</h2>
          <p className="dl-pack-lead">{lead}</p>
          <ul className="checklist dl-pack-list">
            {(r?.items ?? []).map((it) => <li key={it}>{it}</li>)}
            {extras.map((it) => <li key={it}>{it}</li>)}
          </ul>
        </div>
        {r && (
          <div className="dl-pack-card">
            <PromoPrice rate={r.name} price={r.price} />
            {settings.rateExcl && <p className="rate-excl">{settings.rateExcl}</p>}
            <p className="rate-time">{r.time}</p>
            <OrderButton rate={r.name} className="btn-primary block" />
            <Link href="/#rate-card" className="btn-outline block">Lihat paket lainnya</Link>
          </div>
        )}
      </div>
      <OrderDialog />
    </section>
  );
}
