'use client';

import { useEffect, useRef, useState } from 'react';
import { addons, hosting, plans, rates, waLink } from '@/lib/data';
import { priceFromLabel } from '@/lib/share';

/*
  Saat tombol "Pesan <paket>" di rate card diklik, panel ini muncul dan menawarkan add-on
  (halaman tambahan, domain & hosting, layanan bulanan), menghitung estimasi biaya,
  lalu meneruskan pilihan ke WhatsApp. Tanpa JavaScript, tombol tetap langsung membuka WhatsApp.
  Semua harga dibaca dari content/ (pricing.json & hosting.json), tidak ada harga yang ditulis di sini.
*/

const OPEN_EVENT = 'ajemedia:order';
const rp = (n: number) => 'Rp' + n.toLocaleString('id-ID');
const pageAddon = addons[0];
const pagePrice = pageAddon ? priceFromLabel(pageAddon.price) : 0;
const MAX_PAGES = 20;

/** Tombol "Pesan <paket>" di kartu harga: membuka panel add-on, atau WhatsApp kalau JS mati */
export function OrderButton({ rate, className }: { rate: string; className?: string }) {
  return (
    <a
      href={waLink(`Halo ajemedia, saya tertarik paket ${rate}.`)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-haspopup="dialog"
      onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: rate }));
      }}
    >
      Pesan {rate}
    </a>
  );
}

export default function OrderDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [rateName, setRateName] = useState('');
  const [pages, setPages] = useState(0);
  const [wantDomain, setWantDomain] = useState(false);
  const [domainExt, setDomainExt] = useState('.com');
  const [hostingName, setHostingName] = useState('');
  const [monthly, setMonthly] = useState<string[]>([]);
  const [closing, setClosing] = useState(false);

  const rate = rates.find((r) => r.name === rateName);
  const defaultHosting = (hosting.shared.find((h) => h.featured) ?? hosting.shared[0])?.name ?? '';

  useEffect(() => {
    const open = (e: Event) => {
      setRateName((e as CustomEvent<string>).detail);
      setPages(0); setWantDomain(false); setDomainExt(hosting.domains.some((d) => d.ext === '.com') ? '.com' : hosting.domains[0]?.ext ?? '');
      setHostingName(defaultHosting); setMonthly([]); setClosing(false);
      ref.current?.showModal();
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, [defaultHosting]);

  // Tutup dengan animasi keluar; Escape dari browser juga diarahkan ke sini
  function close() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { ref.current?.close(); return; }
    setClosing(true);
    window.setTimeout(() => { ref.current?.close(); setClosing(false); }, 180);
  }

  if (!rates.length) return null;

  const domain = hosting.domains.find((d) => d.ext === domainExt);
  const host = hosting.shared.find((h) => h.name === hostingName);
  const chosenPlans = plans.filter((p) => monthly.includes(p.name));

  const oneTime = (rate ? priceFromLabel(rate.price) : 0) + pages * pagePrice;
  const yearly = wantDomain && domain ? domain.price : 0;
  const perMonth = (wantDomain && host ? host.price : 0) + chosenPlans.reduce((s, p) => s + priceFromLabel(p.price), 0);

  const lines: string[] = [];
  if (pages > 0 && pageAddon) lines.push(`- ${pageAddon.name}: ${pages} halaman (mulai ${pageAddon.price}${pageAddon.unit})`);
  if (wantDomain && domain) lines.push(`- Domain ${domain.ext} (${rp(domain.price)}/tahun)`);
  if (wantDomain && host) lines.push(`- Hosting ${host.name} (${rp(host.price)}/bulan)`);
  chosenPlans.forEach((p) => lines.push(`- ${p.name} (${p.price}/bulan)`));
  const message =
    `Halo ajemedia, saya mau pesan paket ${rateName}${rate ? ` (mulai ${rate.price})` : ''}.\n\n` +
    (lines.length ? `Add-on:\n${lines.join('\n')}\n\n` : 'Tanpa add-on.\n\n') +
    `Estimasi awal: pembuatan mulai ${rp(oneTime)}` +
    (yearly ? `, domain ${rp(yearly)}/tahun` : '') +
    (perMonth ? `, bulanan ${rp(perMonth)}` : '') +
    `.\nMohon info harga pastinya ya.`;

  const toggleMonthly = (name: string) =>
    setMonthly((m) => (m.includes(name) ? m.filter((x) => x !== name) : [...m, name]));

  return (
    <dialog
      ref={ref}
      className={`order${closing ? ' is-closing' : ''}`}
      aria-labelledby="order-title"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => { if (e.target === ref.current) close(); }}
    >
      <div className="order-panel">
        <header className="order-head">
          <div>
            <p className="order-kicker">Paket {rateName}{rate ? `, mulai ${rate.price}` : ''}</p>
            <h2 id="order-title" className="order-title">Mau tambah add-on?</h2>
          </div>
          <button type="button" className="order-x" aria-label="Tutup" onClick={close}>×</button>
        </header>

        <ol className="order-list">
          {pageAddon && (
            <li className={`order-opt${pages > 0 ? ' is-on' : ''}`} style={{ '--i': 0 } as React.CSSProperties}>
              <div className="order-opt-main">
                <p className="order-opt-name">{pageAddon.name}</p>
                <p className="order-opt-desc">mulai {pageAddon.price}{pageAddon.unit}, sesuai kesulitan dan fitur halaman</p>
              </div>
              <div className="order-stepper" role="group" aria-label={`Jumlah ${pageAddon.name.toLowerCase()}`}>
                <button type="button" aria-label="Kurangi halaman" disabled={pages === 0} onClick={() => setPages((n) => Math.max(0, n - 1))}>−</button>
                <output aria-live="polite">{pages}</output>
                <button type="button" aria-label="Tambah halaman" disabled={pages >= MAX_PAGES} onClick={() => setPages((n) => Math.min(MAX_PAGES, n + 1))}>+</button>
              </div>
            </li>
          )}

          {hosting.domains.length > 0 && (
            <li className={`order-opt order-opt-col${wantDomain ? ' is-on' : ''}`} style={{ '--i': 1 } as React.CSSProperties}>
              <label className="order-check">
                <input type="checkbox" checked={wantDomain} onChange={(e) => setWantDomain(e.target.checked)} />
                <span className="order-opt-main">
                  <span className="order-opt-name">Domain &amp; hosting</span>
                  <span className="order-opt-desc">Kami daftarkan atas nama kamu dan pasang sampai online</span>
                </span>
              </label>
              <div className="order-reveal" aria-hidden={!wantDomain}>
                <div className="order-reveal-inner">
                  <label className="order-field">Domain
                    <select value={domainExt} onChange={(e) => setDomainExt(e.target.value)} tabIndex={wantDomain ? 0 : -1}>
                      {hosting.domains.map((d) => <option key={d.ext} value={d.ext}>{d.ext} · {rp(d.price)}/tahun</option>)}
                    </select>
                  </label>
                  <label className="order-field">Hosting
                    <select value={hostingName} onChange={(e) => setHostingName(e.target.value)} tabIndex={wantDomain ? 0 : -1}>
                      {hosting.shared.map((h) => <option key={h.name} value={h.name}>{h.name} · {rp(h.price)}/bulan</option>)}
                    </select>
                  </label>
                </div>
              </div>
            </li>
          )}

          {plans.map((p, i) => (
            <li key={p.name} className={`order-opt${monthly.includes(p.name) ? ' is-on' : ''}`} style={{ '--i': i + 2 } as React.CSSProperties}>
              <label className="order-check">
                <input type="checkbox" checked={monthly.includes(p.name)} onChange={() => toggleMonthly(p.name)} />
                <span className="order-opt-main">
                  <span className="order-opt-name">{p.name}</span>
                  <span className="order-opt-desc">{p.desc}</span>
                </span>
              </label>
              <span className="order-opt-price">{p.price}<small>/bulan</small></span>
            </li>
          ))}
        </ol>

        <footer className="order-foot">
          <dl className="order-sum" aria-live="polite">
            <div><dt>Pembuatan</dt><dd>mulai {rp(oneTime)}</dd></div>
            {yearly > 0 && <div><dt>Domain</dt><dd>{rp(yearly)}/tahun</dd></div>}
            {perMonth > 0 && <div><dt>Bulanan</dt><dd>{rp(perMonth)}/bulan</dd></div>}
          </dl>
          <p className="order-note">Estimasi awal. Harga pasti kami konfirmasi setelah melihat kebutuhanmu.</p>
          <div className="order-actions">
            <a className="btn-primary" href={waLink(message)} target="_blank" rel="noopener noreferrer" onClick={() => window.setTimeout(close, 300)}>
              Lanjut pesan lewat WhatsApp
            </a>
            <a className="btn-outline" href="/brief/">Isi brief lengkap dulu</a>
          </div>
        </footer>
      </div>
    </dialog>
  );
}
