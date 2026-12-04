'use client';

import { useMemo, useState } from 'react';
import { DemoCta } from '../DemoCta';

/*
  Katalog contoh toko titip jual jam tua. Filter merek & sembunyikan yang terjual berjalan di browser,
  supaya calon klien merasakan cara kerja katalog. Gambar jam digambar dengan SVG (warna dial berbeda),
  bukan foto produk palsu.
*/
type Watch = { id: string; brand: string; model: string; era: string; dial: string; color: string; cond: string; price: number; sold?: boolean; pocket?: boolean };
const WATCHES: Watch[] = [
  { id: 'w1', brand: 'Seiko', model: '5 Automatic', era: '1970-an', dial: 'Dial biru', color: '#2f4f86', cond: 'Kondisi 8/10', price: 1850000 },
  { id: 'w2', brand: 'Citizen', model: 'Automatic 21 Jewels', era: '1970-an', dial: 'Dial perak', color: '#c9cdd3', cond: 'Kondisi 8/10', price: 1250000 },
  { id: 'w3', brand: 'Orient', model: 'Tri-Star', era: '1980-an', dial: 'Dial hitam', color: '#1e1e1e', cond: 'Kondisi 7/10', price: 950000, sold: true },
  { id: 'w4', brand: 'Seiko', model: 'Quartz Day-Date', era: '1980-an', dial: 'Dial champagne', color: '#d9c39a', cond: 'Kondisi 9/10', price: 1100000 },
  { id: 'w5', brand: 'Titoni', model: 'Airmaster', era: '1970-an', dial: 'Dial putih', color: '#f1ede4', cond: 'Kondisi 8/10', price: 2400000 },
  { id: 'w6', brand: 'Tanpa merek', model: 'Jam saku', era: '1960-an', dial: 'Dial putih, angka Romawi', color: '#f4efe2', cond: 'Kondisi 7/10', price: 1600000, pocket: true },
  { id: 'w7', brand: 'Citizen', model: 'Day-Date', era: '1980-an', dial: 'Dial hijau', color: '#2f5d45', cond: 'Kondisi 8/10', price: 1400000, sold: true },
  { id: 'w8', brand: 'Orient', model: 'Crystal 21 Jewels', era: '1970-an', dial: 'Dial emas', color: '#c79a4b', cond: 'Kondisi 8/10', price: 1050000 },
];
const BRANDS = ['Semua', 'Seiko', 'Citizen', 'Orient', 'Lainnya'];
const MAIN = ['Seiko', 'Citizen', 'Orient'];
const rp = (n: number) => 'Rp' + n.toLocaleString('id-ID');

function WatchArt({ w }: { w: Watch }) {
  const light = ['#c9cdd3', '#d9c39a', '#f1ede4', '#f4efe2', '#c79a4b'].includes(w.color);
  const hand = light ? '#1c1a17' : '#f3efe6';
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      {w.pocket
        ? <><circle cx="60" cy="14" r="7" fill="none" stroke="#b08d57" strokeWidth="4" /><rect x="55" y="18" width="10" height="10" rx="3" fill="#b08d57" /></>
        : <><rect x="44" y="4" width="32" height="26" rx="6" fill="#4a3f33" /><rect x="44" y="90" width="32" height="26" rx="6" fill="#4a3f33" /></>}
      <circle cx="60" cy="62" r="36" fill="#b08d57" />
      <circle cx="60" cy="62" r="30" fill={w.color} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
        const a = (i * Math.PI) / 6;
        return <line key={i} x1={60 + Math.sin(a) * 25} y1={62 - Math.cos(a) * 25} x2={60 + Math.sin(a) * 28} y2={62 - Math.cos(a) * 28} stroke={hand} strokeWidth={i % 3 === 0 ? 2.4 : 1.2} />;
      })}
      <line x1="60" y1="62" x2="60" y2="44" stroke={hand} strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="62" x2="74" y2="70" stroke={hand} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="60" cy="62" r="2.6" fill="#b08d57" />
    </svg>
  );
}

export default function WatchCatalog() {
  const [brand, setBrand] = useState('Semua');
  const [hideSold, setHideSold] = useState(false);
  const list = useMemo(
    () => WATCHES.filter((w) => (brand === 'Semua' || (brand === 'Lainnya' ? !MAIN.includes(w.brand) : w.brand === brand)) && (!hideSold || !w.sold)),
    [brand, hideSold],
  );
  return (
    <>
      <div className="ec-filters">
        <div className="ec-chips" role="group" aria-label="Filter merek">
          {BRANDS.map((b) => (
            <button key={b} type="button" className={`ec-chip${brand === b ? ' is-on' : ''}`} aria-pressed={brand === b} onClick={() => setBrand(b)}>{b}</button>
          ))}
        </div>
        <label className="ec-toggle"><input type="checkbox" checked={hideSold} onChange={(e) => setHideSold(e.target.checked)} /> Sembunyikan yang terjual</label>
      </div>
      <p className="sr-only" aria-live="polite">{list.length} jam ditampilkan</p>
      {list.length === 0 ? (
        <p className="dl-muted">Belum ada jam untuk filter ini. Coba pilih merek lain.</p>
      ) : (
        <ul className="ec-grid">
          {list.map((w) => (
            <li key={w.id} className={`ec-item${w.sold ? ' is-sold' : ''}`}>
              <div className="ec-art"><WatchArt w={w} />{w.sold && <span className="ec-sold">Terjual</span>}</div>
              <span className="ec-brand">{w.brand}</span>
              <strong className="ec-model">{w.model}</strong>
              <span className="ec-meta">{w.era} · {w.dial}</span>
              <span className="ec-cond">{w.cond}</span>
              <span className="ec-price">{rp(w.price)}</span>
              {w.sold
                ? <span className="ec-btn is-off">Sudah terjual</span>
                : <DemoCta className="ec-btn">Tanya via WhatsApp</DemoCta>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
