'use client';

import { useMemo, useState } from 'react';
import { DemoCta } from '../DemoCta';

/*
  Katalog contoh toko jam tua. Filter di samping (merek, era, stok) berjalan di browser.
  Gambar jam digambar dengan SVG sederhana (warna dial berbeda), bukan foto produk palsu.
*/
type Watch = { id: string; brand: string; model: string; era: string; dial: string; color: string; cond: string; price: number; sold?: boolean; pocket?: boolean };
const WATCHES: Watch[] = [
  { id: 'w1', brand: 'Seiko', model: '5 Automatic', era: '1970-an', dial: 'Dial biru', color: '#2f4f86', cond: '8/10', price: 1850000 },
  { id: 'w2', brand: 'Citizen', model: 'Automatic 21 Jewels', era: '1970-an', dial: 'Dial perak', color: '#c9cdd3', cond: '8/10', price: 1250000 },
  { id: 'w3', brand: 'Orient', model: 'Tri-Star', era: '1980-an', dial: 'Dial hitam', color: '#1e1e1e', cond: '7/10', price: 950000, sold: true },
  { id: 'w4', brand: 'Seiko', model: 'Quartz Day-Date', era: '1980-an', dial: 'Dial champagne', color: '#d9c39a', cond: '9/10', price: 1100000 },
  { id: 'w5', brand: 'Titoni', model: 'Airmaster', era: '1970-an', dial: 'Dial putih', color: '#f1ede4', cond: '8/10', price: 2400000 },
  { id: 'w6', brand: 'Tanpa merek', model: 'Jam saku', era: '1960-an', dial: 'Angka Romawi', color: '#f4efe2', cond: '7/10', price: 1600000, pocket: true },
  { id: 'w7', brand: 'Citizen', model: 'Day-Date', era: '1980-an', dial: 'Dial hijau', color: '#2f5d45', cond: '8/10', price: 1400000, sold: true },
  { id: 'w8', brand: 'Orient', model: 'Crystal 21 Jewels', era: '1970-an', dial: 'Dial emas', color: '#c79a4b', cond: '8/10', price: 1050000 },
];
const BRANDS = ['Seiko', 'Citizen', 'Orient', 'Lainnya'];
const ERAS = ['1960-an', '1970-an', '1980-an'];
const MAIN = ['Seiko', 'Citizen', 'Orient'];
const rp = (n: number) => 'Rp' + n.toLocaleString('id-ID');
const brandOf = (w: Watch) => (MAIN.includes(w.brand) ? w.brand : 'Lainnya');

function WatchArt({ w }: { w: Watch }) {
  const light = ['#c9cdd3', '#d9c39a', '#f1ede4', '#f4efe2', '#c79a4b'].includes(w.color);
  const hand = light ? '#1c1a17' : '#f3efe6';
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      {w.pocket
        ? <><circle cx="60" cy="14" r="7" fill="none" stroke="#a8823f" strokeWidth="4" /><rect x="55" y="18" width="10" height="10" rx="3" fill="#a8823f" /></>
        : <><rect x="45" y="4" width="30" height="26" rx="5" fill="#3a332b" /><rect x="45" y="90" width="30" height="26" rx="5" fill="#3a332b" /></>}
      <circle cx="60" cy="62" r="35" fill="#a8823f" />
      <circle cx="60" cy="62" r="30" fill={w.color} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return <line key={i} x1={60 + Math.sin(a) * 25} y1={62 - Math.cos(a) * 25} x2={60 + Math.sin(a) * 28} y2={62 - Math.cos(a) * 28} stroke={hand} strokeWidth={i % 3 === 0 ? 2.4 : 1.2} />;
      })}
      <line x1="60" y1="62" x2="60" y2="44" stroke={hand} strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="62" x2="74" y2="70" stroke={hand} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="60" cy="62" r="2.6" fill="#a8823f" />
    </svg>
  );
}

export default function WatchCatalog() {
  const [brands, setBrands] = useState<string[]>([]);
  const [eras, setEras] = useState<string[]>([]);
  const [inStock, setInStock] = useState(false);
  const toggle = (list: string[], set: (v: string[]) => void, v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const list = useMemo(
    () => WATCHES.filter((w) => (!brands.length || brands.includes(brandOf(w))) && (!eras.length || eras.includes(w.era)) && (!inStock || !w.sold)),
    [brands, eras, inStock],
  );
  const count = (pred: (w: Watch) => boolean) => WATCHES.filter(pred).length;

  return (
    <div className="dw-shop">
      <aside className="dw-filter" aria-label="Filter katalog">
        <fieldset>
          <legend>Merek</legend>
          {BRANDS.map((b) => (
            <label key={b}><input type="checkbox" checked={brands.includes(b)} onChange={() => toggle(brands, setBrands, b)} /> {b} <small>{count((w) => brandOf(w) === b)}</small></label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Era</legend>
          {ERAS.map((e) => (
            <label key={e}><input type="checkbox" checked={eras.includes(e)} onChange={() => toggle(eras, setEras, e)} /> {e} <small>{count((w) => w.era === e)}</small></label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Stok</legend>
          <label><input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} /> Hanya yang tersedia</label>
        </fieldset>
        {(brands.length > 0 || eras.length > 0 || inStock) && (
          <button type="button" className="dw-reset" onClick={() => { setBrands([]); setEras([]); setInStock(false); }}>Hapus filter</button>
        )}
      </aside>

      <div>
        <p className="dw-count" aria-live="polite">{list.length} jam</p>
        {list.length === 0 ? (
          <p className="dw-empty">Tidak ada jam untuk filter ini. Hapus salah satu filter untuk melihat lebih banyak.</p>
        ) : (
          <ul className="dw-grid">
            {list.map((w) => (
              <li key={w.id} className={`dw-item${w.sold ? ' is-sold' : ''}`}>
                <div className="dw-art"><WatchArt w={w} /></div>
                <p className="dw-brand">{w.brand} · {w.era}</p>
                <h3>{w.model}</h3>
                <p className="dw-spec">{w.dial} · kondisi {w.cond}</p>
                <p className="dw-price">{rp(w.price)}</p>
                {w.sold
                  ? <span className="dw-state">Terjual</span>
                  : <DemoCta className="dw-ask">Tanya stok</DemoCta>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
