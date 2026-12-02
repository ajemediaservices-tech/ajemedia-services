'use client';

import { useRef, useState } from 'react';
import { hosting, waLink } from '@/lib/data';

const rp = (n: number) => 'Rp' + n.toLocaleString('id-ID');
const TABS = [
  { id: 'domain', label: 'Domain', sub: 'per tahun' },
  { id: 'hosting', label: 'Hosting', sub: 'per bulan' },
  { id: 'cloud', label: 'Cloud Hosting', sub: 'per bulan' },
] as const;
type Tab = (typeof TABS)[number]['id'];
const DOMAIN_LIMIT = 5;

/* Domain & hosting: tab bergaya ARIA tablist (panah kiri/kanan untuk pindah tab), filter kategori domain,
   tiap item punya tombol pesan lewat WhatsApp dengan pesan otomatis. */
export default function DomainHosting() {
  const [tab, setTab] = useState<Tab>('domain');
  const [cat, setCat] = useState('Semua');
  const [allDomains, setAllDomains] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cats = ['Semua', ...hosting.domainCategories.filter((c) => hosting.domains.some((d) => d.category === c))];
  const filtered = cat === 'Semua' ? hosting.domains : hosting.domains.filter((d) => d.category === cat);
  // Awalnya cukup satu baris domain (urutan di admin = urutan prioritas), sisanya lewat "Lihat selengkapnya"
  const domains = allDomains ? filtered : filtered.slice(0, DOMAIN_LIMIT);

  function onKey(e: React.KeyboardEvent, i: number) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length;
    setTab(TABS[n].id);
    tabRefs.current[n]?.focus();
  }

  return (
    <section id="domain-hosting" className="section" aria-labelledby="dh-title">
      <div className="section-head">
        <h2 id="dh-title" className="section-title">Harga domain &amp; hosting</h2>
        <p className="section-lead">Domain dan hosting dibayar terpisah dari jasa pembuatan website. Kami bantu daftarkan atas nama kamu.</p>
      </div>

      <div role="tablist" aria-label="Jenis layanan" className="dh-tabs">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { tabRefs.current[i] = el; }}
            role="tab"
            type="button"
            id={`dh-tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`dh-panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            className={`dh-tab${tab === t.id ? ' is-on' : ''}`}
            onClick={() => setTab(t.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t.label} <span>{t.sub}</span>
          </button>
        ))}
      </div>

      {tab === 'domain' && (
        <div role="tabpanel" id="dh-panel-domain" aria-labelledby="dh-tab-domain" className="dh-panel">
          <div className="chips dh-cats" role="group" aria-label="Kategori domain">
            {cats.map((c) => (
              <button key={c} type="button" className={`chip${cat === c ? ' is-on' : ''}`} aria-pressed={cat === c} onClick={() => { setCat(c); setAllDomains(false); }}>
                {c}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">{allDomains ? `Menampilkan semua ${filtered.length} domain` : `Menampilkan sebagian dari ${filtered.length} domain`}</p>
          <ul id="dh-domain-list" className={`dh-domains${allDomains ? '' : ' is-short'}`}>
            {domains.map((d) => (
              <li key={d.ext} className="dh-domain">
                <span className="dh-ext">{d.ext}</span>
                {d.desc && <span className="dh-desc">{d.desc}</span>}
                <span className="dh-price">
                  {d.normal ? <s aria-label={`harga normal ${rp(d.normal)}`}>{rp(d.normal)}</s> : null}
                  <strong>{rp(d.price)}</strong><small>/tahun</small>
                </span>
                <a className="dh-order" href={waLink(`Halo ajemedia, saya mau pesan domain ${d.ext}.`)} target="_blank" rel="noopener noreferrer" aria-label={`Pesan domain ${d.ext} lewat WhatsApp`}>
                  Pesan
                </a>
              </li>
            ))}
          </ul>
          {filtered.length > DOMAIN_LIMIT && (
            <div className="gallery-more">
              <button type="button" className="btn-outline" aria-expanded={allDomains} aria-controls="dh-domain-list" onClick={() => setAllDomains((v) => !v)}>
                {allDomains ? 'Tampilkan lebih sedikit' : `Lihat semua domain (${filtered.length})`}
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'hosting' && (
        <div role="tabpanel" id="dh-panel-hosting" aria-labelledby="dh-tab-hosting" className="dh-panel">
          <div className="dh-shared">
            {hosting.shared.map((h) => (
              <article key={h.name} className={`dh-plan${h.featured ? ' is-featured' : ''}`}>
                {h.featured && <span className="dh-flag">Rekomendasi kami</span>}
                <h3>{h.name}</h3>
                <p className="dh-fit">{h.fit}</p>
                <p className="dh-price">
                  {h.normal ? <s aria-label={`harga normal ${rp(h.normal)}`}>{rp(h.normal)}</s> : null}
                  <strong>{rp(h.price)}</strong><small>/bulan</small>
                </p>
                <ul>{h.items.map((it) => <li key={it}>{it}</li>)}</ul>
                <a className={h.featured ? 'btn-primary' : 'btn-outline'} href={waLink(`Halo ajemedia, saya mau pesan hosting ${h.name}.`)} target="_blank" rel="noopener noreferrer">
                  Pesan {h.name}
                </a>
              </article>
            ))}
          </div>
        </div>
      )}

      {tab === 'cloud' && (
        <div role="tabpanel" id="dh-panel-cloud" aria-labelledby="dh-tab-cloud" className="dh-panel">
          <p className="dh-cloud-lead">Untuk website dengan trafik tinggi, aplikasi, atau banyak website sekaligus. Semua paket termasuk: {hosting.cloudItems.join(', ')}.</p>
          <div className="dh-table-wrap">
            <table className="dh-table">
              <thead>
                <tr><th scope="col">Paket</th><th scope="col">Harga/bulan</th><th scope="col">vCPU</th><th scope="col">RAM</th><th scope="col">SSD</th><th scope="col"><span className="sr-only">Pesan</span></th></tr>
              </thead>
              <tbody>
                {hosting.cloud.map((c) => (
                  <tr key={c.name}>
                    <th scope="row">{c.name}</th><td className="dh-num">{rp(c.price)}</td><td>{c.cpu}</td><td>{c.ram}</td><td>{c.ssd}</td>
                    <td><a className="dh-order" href={waLink(`Halo ajemedia, saya mau tanya ${c.name}.`)} target="_blank" rel="noopener noreferrer" aria-label={`Tanya ${c.name} lewat WhatsApp`}>Tanya</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="dh-note">{hosting.note}</p>
    </section>
  );
}
